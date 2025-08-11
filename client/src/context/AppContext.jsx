import React, { createContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
// Create a context for the application
export const AppContext = createContext();

export const AppContextProvider = ({children}) => {
    // Create state variables and functions to manage user and seller information
    // This will allow components to access and update user and seller data
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [isSeller, setIsSeller] = useState(null);
    // The value provided to the context will include the navigate function, user state, and functions to update user and seller states
    // This allows components that consume this context to navigate and manage user/seller state easily
    // Components can use this context to access the navigate function, user data, and functions to update user/seller state
    const value = {navigate, user, setUser, setIsSeller, isSeller}
    // Return the AppContext.Provider with the value, allowing child components to access the context
    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>;
}

export const useAppContext = () => {
    return useContext(AppContext)
}