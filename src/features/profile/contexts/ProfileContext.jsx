/* eslint-disable react-refresh/only-export-components */
import 'nprogress/nprogress.css';
import { createContext, useContext } from "react";
import { useProfile } from '@features/profile/hooks/useProfile';

const ProfileContext = createContext();

export function ProfileProvider({ children }) {

    const profile = useProfile()

    return (
        <ProfileContext.Provider
            value={profile}>
            {children}
        </ProfileContext.Provider>
    );
}

export const useProfileContext = () => useContext(ProfileContext);
