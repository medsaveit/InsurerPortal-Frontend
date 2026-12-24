import { createBrowserRouter, Navigate } from 'react-router'
import { ChangePasswordPage } from '@/features/account'
import { LoginPage } from '@/features/auth'
import { ClaimAuditPage, ClaimMisPage, PreAuthStatusPage } from '@/features/claims'
import { DashboardPage } from '@/features/dashboard'
import { MainLayout } from '@/app/layouts/MainLayout'
import { ComingSoon } from '@/app/ComingSoon'
import { ProtectedRoute } from '@/app/ProtectedRoute'
import { RouteError } from '@/app/RouteError'

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage />, errorElement: <RouteError /> },
  {
    element: <ProtectedRoute />,
    errorElement: <RouteError />,
    children: [
      { path: '/account/change-password', element: <ChangePasswordPage /> },
      {
        element: <MainLayout />,
        children: [
          { path: '/dashboard', element: <DashboardPage /> },
          { path: '/pre-auth/status', element: <PreAuthStatusPage /> },
          { path: '/claims/mis', element: <ClaimMisPage /> },
          { path: '/claims/audit', element: <ClaimAuditPage /> },
          { path: '*', element: <ComingSoon /> },
        ],
      },
    ],
  },
  { path: '/', element: <Navigate to="/dashboard" replace />, errorElement: <RouteError /> },
])
