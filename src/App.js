import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login'; 
import Register from './pages/Register'; 
import Dashboard from './pages/Dashboard'; 
import Skills from './pages/Hiring/Skills'; 
import Qualifications from './pages/Hiring/Qualifications'; 
import JobOpenings from './pages/Hiring/JobOpenings'; 
import JobStatistics from './pages/Hiring/JobStatistics';
import PostJobOpenings from './pages/Hiring/PostJobOpenings'; 
import UpdatePostJobOpenings from './pages/Hiring/UpdatePostJobOpenings';
import PostCandidateJobOpening from './pages/Hiring/PostCandidateJobOpening';
import Interviews from './pages/Hiring/Interviews'; 
import Candidates from './pages/Hiring/Candidates';
import Calendar from './pages/Hiring/Calendar';  
import { AuthProvider, AuthContext } from './context/AuthContext'; 

function App() {
  
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <Dashboard />
              </RequireAuth>
            }
          />
          <Route
            path="/skills"
            element={
              <RequireAuth>
                <Skills />
              </RequireAuth>
            }
          />
          <Route
            path="/qualifications"
            element={
              <RequireAuth>
                <Qualifications />
              </RequireAuth>
            }
          />
          <Route
            path="/jobopenings"
            element={
              <RequireAuth>
                <JobOpenings />
              </RequireAuth>
            }
          />
          <Route
            path="/jobstatistics"
            element={
              <RequireAuth>
                <JobStatistics />
              </RequireAuth>
            }
          />
          <Route
            path="/postjobopenings"
            element={
              <RequireAuth>
                <PostJobOpenings />
              </RequireAuth>
            }
          />
          <Route
            path="/updatepostjobopenings"
            element={
              <RequireAuth>
                <UpdatePostJobOpenings />
              </RequireAuth>
            }
          />
          <Route
            path="/postcandidatejobopening"
            element={
              <RequireAuth>
                <PostCandidateJobOpening />
              </RequireAuth>
            }
          />
          <Route
            path="/interviews"
            element={
              <RequireAuth>
                <Interviews />
              </RequireAuth>
            }
          />
          <Route
            path="/candidates"
            element={
              <RequireAuth>
                <Candidates />
              </RequireAuth>
            }
          />
          <Route
            path="/calendar"
            element={
              <RequireAuth>
                <Calendar />
              </RequireAuth>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

function RequireAuth({ children }) {
  const { user } = React.useContext(AuthContext);
  return user ? children : <Navigate to="/" />;
}

export default App;
