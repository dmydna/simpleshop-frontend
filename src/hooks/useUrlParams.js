import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { URL_PARAMS } from '@utils/urlConstants';
import { check } from 'zod';

export const useUrlParams = () => {
  const [searchParams] = useSearchParams();

  return useMemo(() => {
    const get = (key) => searchParams.get(key);
    const allParams = searchParams.toString()

    return {
      availability: get(URL_PARAMS.AVAILABILITY),
      allParams: allParams,
      mode: get(URL_PARAMS.MODE),
      modal: get(URL_PARAMS.MODAL),
      id: get(URL_PARAMS.ID),
      sku: get(URL_PARAMS.SKU),
      hash: get(URL_PARAMS.HASH),
      itemId: get(URL_PARAMS.HASH) || get(URL_PARAMS.ID),
      page: get(URL_PARAMS.PAGE),
      search: get(URL_PARAMS.SEARCH),
      query: get(URL_PARAMS.QUERY),
      category: get(URL_PARAMS.CATEGORY),
      status: get(URL_PARAMS.STATUS),
      role: get(URL_PARAMS.ROLE),
      sort: get(URL_PARAMS.SORT),
      type: get(URL_PARAMS.TYPE),
      filter: get(URL_PARAMS.FILTER),
      show: get(URL_PARAMS.SHOW),
      min$: get(URL_PARAMS.MIN_$),
      max$: get(URL_PARAMS.MAX_$),
      action: get(URL_PARAMS.ACTION),
      pageVersion: get(URL_PARAMS.PAGE_VERSION),
      tableVersion: get(URL_PARAMS.TABLE_VERSION),
      redirectUrl: get(URL_PARAMS.REDIRECT_URL),
      tags: get(URL_PARAMS.TAGS),
      viewport: get(URL_PARAMS.VIEWPORT), 
      source: get(URL_PARAMS.SOURCE),
      checkout: get(URL_PARAMS.CHECKOUT),
    };
  }, [searchParams]);
};