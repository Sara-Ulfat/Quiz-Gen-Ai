import { Navigate } from 'react-router-dom';
import { getAuth } from 'firebase/auth';

const AuthGuard = ({ children }) => {
  const auth = getAuth();
  const user = auth.currentUser;

  // Agar user login nahi hai, to login page par redirect kar dein
  if (!user) {
    return <Navigate to="/Auth" replace />;
  }

  // Agar user login hai, to protected page (children) dikhayein
  return children;
};

export default AuthGuard;