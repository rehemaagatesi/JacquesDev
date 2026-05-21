import Subject from './components/post/Subject'
import {BrowserRouter , Routes , Route} from 'react-router-dom'
import Home from './components/pages/Home'
import Available_Subject from './components/get/Available_Subject'
import UpdateSubject from './components/put/UpdateSubject'
import Teachers from './components/post/Teachers'
import Teacher from './components/get/Teacher'
import UpdateTeacher from './components/put/UpdateTeacher'
import Class from './components/post/Class'
import ClassRoom from './components/get/ClassRoom'
import UpdateClass from './components/put/UpdateClass'
import Parent_School_Overview from './components/pages/Parent_School_Overview'
import Register from './components/pages/Register'
import Login from './components/pages/Login'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
      <Routes>
        {/* auth route */}
        <Route path="/" element={<Login />}/>
        <Route path='/register' element={<Register />}/>
        
        {/* protected routes */}
        <Route path='/home' element={<ProtectedRoute><Home /></ProtectedRoute>}/>
        <Route path="/new-subject" element={<ProtectedRoute><Subject /></ProtectedRoute>}/>
        <Route path='/available-subject' element={<ProtectedRoute><Available_Subject /></ProtectedRoute>}/>
        <Route path='/edit-subject/:id' element={<ProtectedRoute><UpdateSubject /></ProtectedRoute>}/>
        
        {/* teachers route */}
        <Route path='/teachers-list' element={<ProtectedRoute><Teacher /></ProtectedRoute>}/>
        <Route path='/add-teacher' element={<ProtectedRoute><Teachers /></ProtectedRoute>}/>
        <Route path='/edit-teacher/:id' element={<ProtectedRoute><UpdateTeacher /></ProtectedRoute>}/>
        
        {/* class route */}
        <Route path='/new-class' element={<ProtectedRoute><Class /></ProtectedRoute>}/>
        <Route path='/class-room' element={<ProtectedRoute><ClassRoom /></ProtectedRoute>}/>
        <Route path='/edit-class/:id' element={<ProtectedRoute><UpdateClass /></ProtectedRoute>}/>
        
        {/* report route */}
        <Route path='/report' element={<ProtectedRoute><Parent_School_Overview /></ProtectedRoute>}/>
      </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
