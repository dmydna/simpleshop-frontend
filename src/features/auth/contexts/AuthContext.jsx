import 'nprogress/nprogress.css';

import { useAuth } from "@features/auth/hooks/useAuth.js";
import { createContext, useContext } from "react";
import SessionContext from '../components/SessionContext';


/*function setUrlSessionExpired() {
  const url = new URL(window.location.href);
  url.searchParams.set('modal', 'expired');
  window.history.replaceState({}, '', url.toString());
}
*/

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {


    const authHook = useAuth();

    return (

        <AuthContext.Provider value={{ 
            ...authHook,
        }}>
            {children}
            <SessionContext logout={authHook.logout} />
        </AuthContext.Provider>

    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuthContext = () => useContext(AuthContext);
