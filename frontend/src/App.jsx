import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from "./Home";
import Insert from "./Insert";
import DisplayProduct from "./DisplayProduct";
import UpdateProduct from "./UpdateProduct";
import Sales from "./Sales";
import DisplaySales from "./DispalySales"; 
import UpdateSales from "./UpdateSales";
import Expenses from "./Expenses";
import DisplayExpenses from "./DisplayExpenses";
import UpdateExpenses from "./UpdateExpenses";
import FinalReport from "./FinalReport";
import Login from "./Login";
import SignUp from "./SignUp";
import ForgotPasswor from './ForgotPassword'
import 'bootstrap/dist/css/bootstrap.min.css';
import ProtectedRoute from "./ProtectedRoute";


function App() { // Changed 'app' to 'App' for proper component naming convention
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Home" element={
                    <ProtectedRoute>
                        <Home />
                        </ProtectedRoute>
                } />
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/Insert" element={<ProtectedRoute><Insert /></ProtectedRoute>} />
        <Route path="/DisplayProduct" element={<ProtectedRoute><DisplayProduct /></ProtectedRoute>} />
        <Route path="/UpdateProduct/:id" element={<UpdateProduct />} />
        <Route path="/Sales" element={<Sales />} />
        <Route path="/DisplaySales" element={<DisplaySales />} />
        <Route path="/UpdateSales/:id" element={<UpdateSales />} />
        <Route path="/Expenses" element={<Expenses />} />
        <Route path="/DisplayExpenses" element={<DisplayExpenses />} />
        <Route path="/UpdateExpenses/:id" element={<UpdateExpenses />} />
        <Route path="/FinalReport" element={<FinalReport />} />
        <Route path="/ForgotPassword" element={<ForgotPasswor />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;