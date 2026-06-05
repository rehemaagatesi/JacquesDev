import {createContext, useCallback, useContext, useEffect, useState } from "react";

 const AuthContext = createContext()
 export const AuthProvider = ({children})=>{
    const [user , setUser] = useState(null)
    const [token , setToken] = useState(null)
    const [isAuthenticated , setIsAuthenticated] = useState(false)
    const [loading , setLoading] = useState(true)

    useEffect(()=>{
        const storedUser = localStorage.getItem('user')
        const storedToken = localStorage.getItem('token')
            if(storedToken && storedUser) {
                setToken(storedToken)
                setUser(JSON.parse(storedUser))
                setIsAuthenticated(true)
            }
            setLoading(false)
    },[])

    const login = useCallback((userData , authToken)=>{
        localStorage.setItem('token' , authToken)
        localStorage.setItem('user',JSON.stringify(userData))
        setUser(userData)
        setToken(authToken)
        setIsAuthenticated(true)
    },[])

    const logout = useCallback(()=>{
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setUser(null)
        setToken(null)
        setIsAuthenticated(false)
    },[])

    const values = {
        login,
        logout,
        isAuthenticated,
        loading,
        token,
        user
    }
    return(
        <AuthContext.Provider value={values}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = ()=>{
    const context = useContext(AuthContext)
    if(!context) {
        throw new Error ("Not used in AuthProvider")
    }
    return context
}