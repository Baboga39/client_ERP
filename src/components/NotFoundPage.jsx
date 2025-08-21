import { Link } from "react-router-dom"
import { Home, ArrowLeft, Search, RefreshCw, AlertTriangle } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 overflow-hidden">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-64 h-64 border border-orange-300 rounded-full"></div>
        <div className="absolute bottom-32 right-32 w-48 h-48 border border-red-300 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 border border-orange-400 rounded-full"></div>
        <div className="absolute top-1/4 right-1/4 w-40 h-40 border border-red-400 rounded-full"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-orange-400 rounded-full animate-bounce opacity-60"></div>
        <div className="absolute top-3/4 right-1/4 w-3 h-3 bg-red-400 rounded-full animate-bounce delay-300 opacity-60"></div>
        <div className="absolute bottom-1/4 left-1/4 w-5 h-5 bg-orange-500 rounded-full animate-bounce delay-700 opacity-60"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        
        {/* 404 Illustration */}
        <div className="mb-8">
          <div className="relative">
            {/* Main Circle */}
            <div className="w-64 h-64 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center shadow-2xl">
              <div className="w-48 h-48 bg-white/20 rounded-full backdrop-blur-sm border border-white/30 flex items-center justify-center">
                <div className="text-center">
                  <AlertTriangle className="w-16 h-16 text-white mb-4 mx-auto animate-pulse" />
                  <div className="text-white font-bold text-2xl">404</div>
                </div>
              </div>
            </div>
            
            {/* Floating Icons */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center animate-bounce">
              <Search className="w-6 h-6 text-orange-500" />
            </div>
            <div className="absolute top-1/2 -right-6 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center animate-bounce delay-300">
              <RefreshCw className="w-6 h-6 text-red-500" />
            </div>
            <div className="absolute -bottom-4 left-1/4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center animate-bounce delay-700">
              <Home className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Error Message */}
        <div className="mb-8">
          <h1 className="text-6xl font-extrabold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent drop-shadow-sm mb-4">
            404
          </h1>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops! Page Not Found</h2>
          <p className="text-lg text-gray-600 max-w-md mb-4">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <p className="text-sm text-gray-500 max-w-lg">
            Don't worry, it happens to the best of us. Let's get you back on track.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Link
            to="/"
            className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
          >
            <Home className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="group inline-flex items-center justify-center px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border-2 border-gray-200 hover:border-orange-300 hover:bg-orange-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
          >
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            Go Back
          </button>
        </div>

        {/* Help Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-orange-100 max-w-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Need Help?</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
              <span>Check the URL for typos</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
              <span>Try refreshing the page</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
              <span>Contact support if issue persists</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-xs text-gray-400">
            © 2025 Sadesa ERP System. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}