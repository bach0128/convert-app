import { useEffect } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Loading } from '@/components/common/loading';
import { ROUTE_PATH } from '@/constants/routes';
import { hasAuthToken, useLogout, useMeQuery } from '../api/auth.queries';

/** Renders child routes only for an authenticated user. */
export function AuthGuard() {
  const location = useLocation();
  const logout = useLogout();
  const isAuthenticated = hasAuthToken();
  const { isPending, isError } = useMeQuery();

  // The session is unusable (e.g. refresh failed): clear it and go to signin.
  useEffect(() => {
    if (isError) logout();
  }, [isError, logout]);

  if (!isAuthenticated) {
    return (
      <Navigate to={ROUTE_PATH.SIGNIN} replace state={{ from: location }} />
    );
  }
  if (isPending || isError) return <Loading />;

  return <Outlet />;
}
