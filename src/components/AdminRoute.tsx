import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminRoute = ({ children }: any) => {
  const { user, role, authLoading } = useAuth();

  if (authLoading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role !== "admin") {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <div className="bg-[#171717] border border-gray-800 p-10 rounded-3xl text-center">
          <h1 className="text-4xl font-bold mb-4">403</h1>

          <p className="text-gray-400">
            You don't have permission to access this page.
          </p>
        </div>
      </div>
    );
  }

  return children;
};

export default AdminRoute;