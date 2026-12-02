import { Navigate, Outlet } from 'react-router-dom';
import { ROUTE_PATH } from '@/constants/routes';
import { hasAuthToken } from '../api/auth.queries';

/** Keeps signed-in users away from signin / signup pages. */
export function GuestGuard() {
  if (hasAuthToken()) return <Navigate to={ROUTE_PATH.HOME} replace />;
  return <Outlet />;
}
