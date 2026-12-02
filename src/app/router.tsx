import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
  type RouteObject,
} from 'react-router-dom';
import { Loading } from '@/components/common/loading';
import { ROUTE_PATH } from '@/constants/routes';
import { AuthGuard, GuestGuard } from '@/features/auth';
import { AuthLayout } from '@/layouts/auth-layout';
import { MainLayout } from '@/layouts/main-layout';

type PageModule = { default: React.ComponentType };

/** Code-split a route: the page module is loaded on first navigation. */
const page = (load: () => Promise<PageModule>): Pick<RouteObject, 'lazy'> => ({
  lazy: async () => ({ Component: (await load()).default }),
});

const router = createBrowserRouter([
  {
    element: <AuthGuard />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: ROUTE_PATH.HOME,
            ...page(() => import('@/features/home/pages/home-page')),
          },
          {
            path: ROUTE_PATH.REVENUE,
            ...page(
              () =>
                import('@/features/sale-invoice/pages/sale-invoice-list-page')
            ),
          },
          {
            path: ROUTE_PATH.SALE_INVOICE,
            ...page(
              () =>
                import('@/features/sale-invoice/pages/sale-invoice-detail-page')
            ),
          },
          {
            path: ROUTE_PATH.COST,
            ...page(
              () =>
                import(
                  '@/features/purchase-invoice/pages/purchase-invoice-list-page'
                )
            ),
          },
          {
            path: ROUTE_PATH.COST_INVOICE,
            ...page(
              () =>
                import(
                  '@/features/purchase-invoice/pages/purchase-invoice-detail-page'
                )
            ),
          },
          {
            path: ROUTE_PATH.TAX_DECLARATION,
            ...page(
              () =>
                import('@/features/tax-declaration/pages/tax-declaration-page')
            ),
          },
          {
            path: ROUTE_PATH.REPORT,
            ...page(() => import('@/features/report/pages/report-page')),
          },
          {
            path: ROUTE_PATH.BUSINESS_HOUSEHOLD,
            ...page(
              () =>
                import(
                  '@/features/business-household/pages/business-household-list-page'
                )
            ),
          },
          {
            path: ROUTE_PATH.SINGLE_BUSINESS_HOUSEHOLD,
            ...page(
              () =>
                import(
                  '@/features/business-household/pages/business-household-detail-page'
                )
            ),
          },
          {
            path: ROUTE_PATH.MATERIAL_LIST,
            element: <Navigate to={ROUTE_PATH.MATERIAL} replace />,
          },
          {
            path: ROUTE_PATH.MATERIAL,
            ...page(() => import('@/features/material/pages/material-page')),
          },
          {
            path: ROUTE_PATH.GROUP_MATERIAL,
            ...page(
              () => import('@/features/material/pages/material-group-page')
            ),
          },
          {
            path: ROUTE_PATH.UNIT,
            ...page(
              () => import('@/features/material/pages/material-unit-page')
            ),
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
          {
            path: ROUTE_PATH.SIGNIN,
            ...page(() => import('@/features/auth/pages/signin-page')),
          },
          {
            path: ROUTE_PATH.SIGNUP,
            ...page(() => import('@/features/auth/pages/signup-page')),
          },
        ],
      },
      {
        path: ROUTE_PATH.RESET_PASSWORD,
        ...page(() => import('@/features/auth/pages/reset-password-page')),
      },
      {
        path: ROUTE_PATH.VERIFY_CODE,
        ...page(() => import('@/features/auth/pages/verify-code-page')),
      },
      {
        path: ROUTE_PATH.CHANGE_PASSWORD,
        ...page(() => import('@/features/auth/pages/change-password-page')),
      },
    ],
  },
  {
    path: ROUTE_PATH.NOT_FOUND,
    ...page(() => import('@/pages/not-found-page')),
  },
]);

export function Router() {
  return <RouterProvider router={router} fallbackElement={<Loading />} />;
}
