import { RouterProvider } from 'react-router-dom'
import { QueryProvider } from '@/app/providers/QueryProvider'
import { AuthProvider } from '@/features/auth/components/AuthProvider'
import { router } from '@/app/routes'
import { Toaster } from '@/components/ui/sonner'

function App() {
  return (
    <AuthProvider>
      <QueryProvider>
        <RouterProvider router={router} />
        <Toaster position="top-right" richColors />
      </QueryProvider>
    </AuthProvider>
  )
}

export default App
