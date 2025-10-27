import { useLocation } from "react-router-dom";

export const useFromLogin = () => {
  const location = useLocation();
  return location.state?.from === '/auth/login';
};