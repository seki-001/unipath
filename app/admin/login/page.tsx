import type { Metadata } from 'next'
import LoginForm from './LoginForm'

export const metadata: Metadata = {
  title: 'Admin Login — UniPathAfrica',
  robots: { index: false, follow: false },
}

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FB] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="heading-display text-3xl text-[#1E3A5F] mb-1">
            UniPath<span className="text-[#F59E0B]">Africa</span>
          </h1>
          <p className="text-sm text-[#9CA3AF]">Admin Dashboard</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
