
import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex bg-slate-50">

      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-indigo-700 text-white p-12 flex-col justify-between">

        <div className="absolute w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-30 -top-20 -right-20" />
        <div className="absolute w-96 h-96 bg-blue-400 rounded-full blur-3xl opacity-20 -bottom-20 -left-20" />

        <div className="relative z-10">
          <h1 className="text-3xl font-bold tracking-tight">
            My<span className="text-indigo-200">App.</span>
          </h1>
        </div>

        <div className="relative z-10 max-w-lg">
          <h2 className="text-5xl font-bold leading-tight mb-6">
            Welcome to your next chapter.
          </h2>

          <p className="text-indigo-100 text-lg leading-relaxed">
            Manage your account, explore new possibilities,
            and enjoy a seamless experience with us.
          </p>

          <div className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full bg-orange-300 border-2 border-indigo-700" />
              <div className="w-10 h-10 rounded-full bg-pink-300 border-2 border-indigo-700" />
              <div className="w-10 h-10 rounded-full bg-cyan-300 border-2 border-indigo-700" />
            </div>
            <span className="text-sm text-indigo-100">
              Join our growing community
            </span>
          </div>
        </div>

        <div className="relative z-10 text-sm text-indigo-200">
          © 2026 MyApp. All rights reserved.
        </div>
      </div>

      {/* Right Side - Authentication */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10">

        <div className="w-full max-w-md">

          <div className="lg:hidden text-center mb-10">
            <h1 className="text-3xl font-bold text-indigo-700">
              MyApp.
            </h1>
          </div>

          <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100">

            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900">
                Welcome back!
              </h2>
              <p className="text-slate-500 mt-2">
                Please enter your details to continue.
              </p>
            </div>

            <Outlet />

          </div>

          <p className="text-center text-sm text-slate-400 mt-8">
            By continuing, you agree to our{' '}
            <a href="#" className="text-indigo-600 hover:underline">
              Terms
            </a>{' '}
            and{' '}
            <a href="#" className="text-indigo-600 hover:underline">
              Privacy Policy
            </a>.
          </p>

        </div>
      </div>
    </div>
  )
}

