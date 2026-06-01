import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";

// import Register from './components/Register';
// import Login from './components/Login';

import Homepage from './pages/Homepage'
import RegistMember from './post/RegistMember'
import ListofMember from './get/ListofMember'
import EditMember from './put/EditMember'
import RegistSupplier from './post/RegistSupplier'
import ListofSupplier from './get/ListofSupplier'
import Editsupplier from './put/EditSupplier'
import AddBooks from './post/AddBooks'
import GetBooks from './get/GetBooks'
import EditBooks from './put/EditBooks'
import FinalReport from './get/FinalReport'
import AddUser from './post/AddUser'
import Login from './pages/Login'

const AuthContext = createContext({}); 
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext); //  Protect with Outlet for proffessional use... 
const Protected = () => {   
  const { isAuthenticated, loading } = useAuth();  
   if (loading) 
    return <div>Loading...</div>;  
    return isAuthenticated ? <Outlet /> : <Navigate to="/login" />; 
}; 


const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);   
  const [user, setUser] = useState(null);   
  const [loading, setLoading] = useState(true); 

 
  const setAuthToken = (token) => {     if (token) { 
      axios.defaults.headers.common["x-auth-token"] = token;       
      localStorage.setItem("token", token); 
    } else { 
      delete axios.defaults.headers.common["x-auth-token"];       
      localStorage.removeItem("token"); 
    } 
  }; 
 
  useEffect(() => {    
     const checkAuth = async () => {       
      const token = localStorage.getItem("token");       
      if (token) {         
        setAuthToken(token);        
         try { 
          const res = await axios.get(`http://localhost:1111/api/auth/user`);           
          setUser(res.data);           
          setIsAuthenticated(true); 
        } catch {          
           setAuthToken(null); 
        } 
      } 
      setLoading(false); 
    }; 
 
    checkAuth(); 
  }, []); 
 
  // use loginUser function  
   const loginUser = async (token) => {    
     setAuthToken(token); 
    try { 
      const res = await axios.get(`http://localhost:1111/api/auth/user`);       
      setUser(res.data);       
      setIsAuthenticated(true);      
       return true;     
      } catch {       
        setAuthToken(null);       
        return false; 
    } 
  }; 
 
  const logoutUser = () => {   
      setAuthToken(null);     
      setIsAuthenticated(false);   
        setUser(null); 
  }; 
 
  const authContextValue = {    
     isAuthenticated, 
    user,    
     loading,    
      loginUser,
      logoutUser,
  }; 

  return (
    <AuthContext.Provider value={authContextValue}>
      <BrowserRouter>
        <Routes>
          <Route path='/user' element={<AddUser />}/>
          <Route path='/login' element={<Login />} />
          <Route element={<Protected />}> 
          <Route path='/homepage'  element={<Homepage />} /> 
          <Route path='/member'  element={<RegistMember />} />
          <Route path='/member-list'  element={<ListofMember />} />
          <Route path='/edit-member/:id'  element={<EditMember />} />
          <Route path='/supplier'  element={<RegistSupplier />} />
          <Route path='/supplier-list'  element={<ListofSupplier />} />
          <Route path='/edit-supplier/:id'  element={<Editsupplier />} />
          <Route path='/addnewbook'  element={<AddBooks />} />
          <Route path='/books'  element={<GetBooks />} />
          <Route path='/edit-book/:id'  element={<EditBooks />} />
          <Route path='/report'  element={<FinalReport />} />
          <Route path='*' element={<Navigate to="/login" replace />} /> 
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider> 
  )
}

export default App
