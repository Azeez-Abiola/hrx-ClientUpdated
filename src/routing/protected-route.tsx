// import { Navigate, Outlet } from "react-router-dom";
// import { useAuthStore } from "@/store/auth";

// type ProtectedRouteProps = {
//   allowedRoles?: string[];
//   children?: React.ReactNode;
// };

// export const ProtectedRoute = ({ allowedRoles, children }: ProtectedRouteProps) => {
//   const { user } = useAuthStore();
  
//   if (!user) {
//     return <Navigate to="/auth/login" replace />;
//   }

//   if (allowedRoles && !allowedRoles.includes(user.user_type)) {
//     return <Navigate to="/unauthorized" replace />;
//   }

//   return children ? children : <Outlet />;
// };