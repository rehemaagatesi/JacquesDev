import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AutContext';
import ProtectedRoute from './context/ProtectedRoute';
import AdminLogin from './component/AdminLogin';
import AdminRegister from './component/AdminRegister';
import CandidateForm from './component/CandidateForm';
import CandidateList from './component/CandidateList';
import CandidateDetails from './component/CandidateDetails';
import CandidateEdit from './component/CandidateEdit';
import GradeForm from './component/GradeForm';
import GradeList from './component/GradeList';
import GradeDetails from './component/GradeDetails';
import GradeEdit from './component/GradeEdit';
import SupervisorForm from './component/SupervisorForm';
import SupervisorList from './component/SupervisorList';
import SupervisorDetails from './component/SupervisorDetails';
import SupervisorEdit from './component/SupervisorEdit';
import Home from './component/Home';
import FinalReport from './component/OverView';

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin-register" element={<AdminRegister />} />

          {/* Protected Routes */}
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/newcand/to/list" element={<ProtectedRoute><CandidateForm /></ProtectedRoute>} />
          <Route path="/candlist" element={<ProtectedRoute><CandidateList /></ProtectedRoute>} />
          <Route path="/cand/:id" element={<ProtectedRoute><CandidateDetails /></ProtectedRoute>} />
          <Route path="/cand/:id/edit" element={<ProtectedRoute><CandidateEdit /></ProtectedRoute>} />
          <Route path="/grades" element={<ProtectedRoute><GradeList /></ProtectedRoute>} />
          <Route path="/grades/new" element={<ProtectedRoute><GradeForm /></ProtectedRoute>} />
          <Route path="/grades/:id" element={<ProtectedRoute><GradeDetails /></ProtectedRoute>} />
          <Route path="/grades/:id/edit" element={<ProtectedRoute><GradeEdit /></ProtectedRoute>} />
          <Route path="/supervisors" element={<ProtectedRoute><SupervisorList /></ProtectedRoute>} />
          <Route path="/supervisors/new" element={<ProtectedRoute><SupervisorForm /></ProtectedRoute>} />
          <Route path="/supervisors/:id" element={<ProtectedRoute><SupervisorDetails /></ProtectedRoute>} />
          <Route path="/supervisors/:id/edit" element={<ProtectedRoute><SupervisorEdit /></ProtectedRoute>} />
          <Route path="/overview" element={<ProtectedRoute><FinalReport /></ProtectedRoute>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
