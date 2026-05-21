import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Public Pages
import Home from './pages/public/Home';
import About from './pages/public/About';
import Admissions from './pages/public/Admissions';

// Auth
import Login from './pages/auth/Login';
import CreateAdmin from './pages/auth/CreateAdmin';

// Admin
import AdminDashboard from './pages/admin/Dashboard';
import ManageStudents from './pages/admin/ManageStudents';
import ManageStaff from './pages/admin/ManageStaff';
import ManageFees from './pages/admin/ManageFees';
import ManageCourses from './pages/admin/ManageCourses';
import LMSAdmin from './pages/admin/LMSAdmin';

// Student Portal
import StudentDashboard from './pages/student/Dashboard';
import MyCourses from './pages/student/MyCourses';
import ParentDashboard from './pages/parent/Dashboard';
import StakeholderDashboard from './pages/stakeholder/Dashboard';

// LMS
import CoursePage from './pages/lms/CoursePage';

const PrivateRoute = ({ children, role }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-admin" element={<CreateAdmin />} />

        {/* Admin */}
        <Route path="/admin" element={<PrivateRoute role="admin"><AdminDashboard /></PrivateRoute>} />
        <Route path="/admin/students" element={<PrivateRoute role="admin"><ManageStudents /></PrivateRoute>} />
        <Route path="/admin/staff" element={<PrivateRoute role="admin"><ManageStaff /></PrivateRoute>} />
        <Route path="/admin/courses" element={<PrivateRoute role="admin"><ManageCourses /></PrivateRoute>} />
        <Route path="/admin/fees" element={<PrivateRoute role="admin"><ManageFees /></PrivateRoute>} />
        <Route path="/admin/lms" element={<PrivateRoute role="admin"><LMSAdmin /></PrivateRoute>} />

        {/* Student */}
        <Route path="/student" element={<PrivateRoute role="student"><StudentDashboard /></PrivateRoute>} />
        <Route path="/student/courses" element={<PrivateRoute role="student"><MyCourses /></PrivateRoute>} />
        <Route path="/parent" element={<PrivateRoute role="parent"><ParentDashboard /></PrivateRoute>} />
        <Route path="/stakeholder" element={<PrivateRoute role="stakeholder"><StakeholderDashboard /></PrivateRoute>} />

        {/* LMS */}
        <Route path="/course/:id" element={<PrivateRoute><CoursePage /></PrivateRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
