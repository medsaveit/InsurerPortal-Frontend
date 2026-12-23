import { RouterProvider } from 'react-router/dom'
import { AuthProvider } from '@/core/auth'
import { ToastProvider } from '@/core/toast'
import { router } from './routes'

export function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ToastProvider>
  )
}
