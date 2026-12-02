import { Outlet } from 'react-router-dom';

export function AuthLayout() {
  return (
    <div className="flex h-screen max-h-screen flex-col">
      <div className="flex-grow">
        <Outlet />
      </div>
    </div>
  );
}
