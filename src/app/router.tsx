import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ROUTE_PATH } from '@/constants/routes';
import NotFoundPage from '@/pages/NotFound/NotFoundPage';
import { Loading } from '@/components/common/loading';
import HomePage from '@/pages/Home/index';
import SignupPage from '@/features/auth/pages/signup-page';
import SigninPage from '@/features/auth/pages/signin-page';
import ResetPasswordPage from '@/features/auth/pages/reset-password-page';
import VerifyCodePage from '@/features/auth/pages/verify-code-page';
import ChangePasswordPage from '@/features/auth/pages/change-password-page';
import { AuthLayout } from '@/layouts/auth-layout';
import RevenuePage from '@/pages/RevenueM';
import CostPage from '@/pages/CostM/CostM';
import TaxDeclarationPage from '@/pages/TaxDeclaration';
import ReportPage from '@/pages/Report';
import BusinessHousehold from '@/pages/BusinessHousehold';
import SingleBusinessHousehold from '@/pages/BusinessHousehold/SingleBusinessHousehold';
import UnitMaterial from '@/pages/Material/UnitMaterial';
import GroupMaterial from '@/pages/Material/GroupMaterial';
import Material from '@/pages/Material/Material';
import MaterialList from '@/pages/Material';
import { AuthGuard, GuestGuard } from '@/features/auth';
import { MainLayout } from '@/layouts/main-layout';
import SingleCostInvoice from '@/pages/CostM/SingleCostInvoice';
import SingleSaleInvoice from '@/pages/RevenueM/SingleSaleInvoice';

const router = createBrowserRouter([
  {
    element: <AuthGuard />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            element: <HomePage />,
            path: ROUTE_PATH.HOME,
          },
          {
            element: <RevenuePage />,
            path: ROUTE_PATH.REVENUE,
          },
          {
            path: ROUTE_PATH.SALE_INVOICE,
            element: <SingleSaleInvoice />,
          },
          {
            element: <CostPage />,
            path: ROUTE_PATH.COST,
          },
          {
            path: ROUTE_PATH.COST_INVOICE,
            element: <SingleCostInvoice />,
          },
          {
            element: <TaxDeclarationPage />,
            path: ROUTE_PATH.TAX_DECLARATION,
          },
          {
            element: <ReportPage />,
            path: ROUTE_PATH.REPORT,
          },
          {
            path: ROUTE_PATH.BUSINESS_HOUSEHOLD,
            element: <BusinessHousehold />,
          },
          {
            path: ROUTE_PATH.SINGLE_BUSINESS_HOUSEHOLD,
            element: <SingleBusinessHousehold />,
          },
          {
            element: <GroupMaterial />,
            path: ROUTE_PATH.GROUP_MATERIAL,
          },
          {
            element: <Material />,
            path: ROUTE_PATH.MATERIAL,
          },
          {
            element: <UnitMaterial />,
            path: ROUTE_PATH.UNIT,
          },
          {
            element: <MaterialList />,
            path: ROUTE_PATH.MATERIAL_LIST,
          },
        ],
      },
    ],
  },

  {
    element: <AuthLayout />,
    children: [
      {
        element: <GuestGuard />,
        children: [
          { path: ROUTE_PATH.SIGNIN, element: <SigninPage /> },
          { path: ROUTE_PATH.SIGNUP, element: <SignupPage /> },
        ],
      },
      { path: ROUTE_PATH.RESET_PASSWORD, element: <ResetPasswordPage /> },
      { path: ROUTE_PATH.VERIFY_CODE, element: <VerifyCodePage /> },
      { path: ROUTE_PATH.CHANGE_PASSWORD, element: <ChangePasswordPage /> },
    ],
  },
  {
    path: ROUTE_PATH.NOT_FOUND,
    element: <NotFoundPage />,
  },
]);

export function Router() {
  return <RouterProvider router={router} fallbackElement={<Loading />} />;
}
