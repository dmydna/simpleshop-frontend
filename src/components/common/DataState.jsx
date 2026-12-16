import FallbackEmpty from '@/features/fallback/components/FallbackEmpty.jsx';
import FallbackError from '@/features/fallback/components/FallbackError';
import FallbackNotSearchResults from "@features/fallback/components/FallbackNotSearchResults.jsx"
import PageLoading from '@/features/fallback/pages/PageLoading';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';



export default function DataState({
  children,
  data,
  error,
  onRetry,
  loading,
  emptyComponent, // Puede ser un <FallbackEmpty ... /> o una función () => <FallbackEmpty ... />
}) {
  const [searchParams] = useSearchParams();
  const hasFilters = Boolean(searchParams.toString());

  if (loading) return <PageLoading />;

  if (error) {
    return <FallbackError fixes error={error} handle={() => onRetry?.()} />;
  }

  const isEmpty = !data || data.length === 0;

  if (isEmpty && hasFilters) {
    return (
      <div className="py-5">
        <FallbackNotSearchResults />
      </div>
    );
  }

  if (isEmpty) {
    const content = typeof emptyComponent === 'function'
      ? emptyComponent()
      : emptyComponent;

    return (
      <div className="py-5 h-100">
        {content ?? (
          <FallbackEmpty fixes message="No hay elementos para mostrar" />
        )}
      </div>
    );
  }

  return <>{children}</>;
}