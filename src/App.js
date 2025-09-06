import React, { useContext } from 'react';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Login from './components/Login';
import Exam from './components/Exam';

function Main() {
  const { auth, toggleRole } = useContext(AuthContext);

  return (
    <div>
      <button
        onClick={toggleRole}
        disabled={!auth.user}
        style={{ margin: '20px' }}
      >
        Switch Role (Current: {auth.role})
      </button>
      {!auth.user ? (
        <Login />
      ) : auth.role === 'student' ? (
        <Exam />
      ) : (
        <p>Welcome Teacher/Admin {auth.user}</p>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Main />
    </AuthProvider>
  );
}
