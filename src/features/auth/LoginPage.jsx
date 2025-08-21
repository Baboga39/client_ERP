import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Shield,
  Headphones,
  Zap,
  BarChart3,
  Users,
  Globe,
} from "lucide-react";
import {  loginThunk } from "../../store/auth/authThunk";
import { loginSchema } from "../../validators/auth.schema";

const initialState = {
  email: "",
  password: "",
};

export default function LoginPage() {
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.auth.loading);
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const validateForm = async () => {
    try {
      await loginSchema.validate(formData, { abortEarly: false });
      setErrors({});
      return true;
    } catch (validationError) {
      const formErrors = {};
      validationError.inner.forEach((err) => {
        formErrors[err.path] = err.message;
      });
      setErrors(formErrors);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isValid = await validateForm();
    if (!isValid) return;

    try {
      const loginRes = await dispatch(loginThunk(formData));

      if (!loginThunk.fulfilled.match(loginRes)) {
        toast.error(loginRes.payload || "Login failed");
        return;
      }

      // const userRes = await dispatch(getUserThunk());

      // if (!getUserThunk.fulfilled.match(userRes)) {
      //   toast.error('Logged in but failed to load user info.');
      //   return;
      // }

      toast.success(loginRes.payload.message || "Login success!");
      window.location.href = "/dashboard";
    } catch (error) {
      toast.error("Unexpected error occurred.");
      console.error("Login error:", error);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <div className="max-w-4xl w-full grid lg:grid-cols-2 gap-8 lg:gap-0">
          {/* Left Panel - Illustration & Branding */}
          <div className="hidden lg:flex flex-col justify-center items-center bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 rounded-l-3xl p-12 text-white relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 left-10 w-32 h-32 border border-white/20 rounded-full animate-pulse"></div>
              <div className="absolute bottom-20 right-10 w-24 h-24 border border-white/20 rounded-full animate-pulse delay-1000"></div>
              <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-white/20 rounded-full animate-pulse delay-500"></div>
              <div className="absolute top-1/4 right-1/4 w-20 h-20 border border-white/20 rounded-full animate-pulse delay-700"></div>
            </div>

            <div className="relative z-10 text-center">
              {/* Custom Illustration */}
              <div className="mb-8">
                <div className="relative w-48 h-48 mx-auto">
                  {/* Main Circle */}
                  <div className="absolute inset-0 bg-white/20 rounded-full backdrop-blur-sm border border-white/30"></div>

                  {/* Inner Dashboard Mockup */}
                  <div className="absolute inset-6 bg-white/10 rounded-full backdrop-blur-sm border border-white/20 flex items-center justify-center">
                    <div className="grid grid-cols-2 gap-2 w-16 h-16">
                      <div className="bg-white/30 rounded-lg flex items-center justify-center">
                        <BarChart3 className="w-4 h-4" />
                      </div>
                      <div className="bg-white/30 rounded-lg flex items-center justify-center">
                        <Users className="w-4 h-4" />
                      </div>
                      <div className="bg-white/30 rounded-lg flex items-center justify-center">
                        <Globe className="w-4 h-4" />
                      </div>
                      <div className="bg-white/30 rounded-lg flex items-center justify-center">
                        <Zap className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Floating Elements */}
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center animate-bounce">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div className="absolute top-1/2 -right-2 transform -translate-y-1/2 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center animate-bounce delay-300">
                    <Headphones className="w-4 h-4" />
                  </div>
                  <div className="absolute -bottom-2 left-1/4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center animate-bounce delay-700">
                    <Zap className="w-4 h-4" />
                  </div>
                </div>
              </div>

              <h1 className="text-4xl font-bold mb-4">Welcome Back</h1>
              <p className="text-orange-100 text-lg leading-relaxed max-w-sm mb-8">
                Access your ERP dashboard and manage your business operations
                with ease.
              </p>

              {/* Feature List */}
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-3 text-orange-100">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <Shield className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium">Secure & Reliable</span>
                </div>
                <div className="flex items-center justify-center space-x-3 text-orange-100">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <Headphones className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium">24/7 Support</span>
                </div>
                <div className="flex items-center justify-center space-x-3 text-orange-100">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <Zap className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium">Enterprise Ready</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Login Form */}
          <div className="bg-white rounded-r-3xl lg:rounded-l-none rounded-3xl shadow-2xl p-8 lg:p-12">
            <div className="max-w-sm mx-auto">
              {/* Mobile Illustration */}
              <div className="lg:hidden text-center mb-8">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mb-4">
                  <BarChart3 className="w-8 h-8 text-white" />
                </div>
              </div>

              {/* Header */}
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  Sign In
                </h2>
                <p className="text-gray-600">
                  Enter your credentials to continue
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      className={`block w-full pl-10 pr-3 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 ${
                        errors.email
                          ? "border-red-300 bg-red-50"
                          : "border-gray-200 hover:border-gray-300 focus:border-orange-500"
                      }`}
                      placeholder="Enter your email"
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) =>
                        handleInputChange("password", e.target.value)
                      }
                      className={`block w-full pl-10 pr-12 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 ${
                        errors.password
                          ? "border-red-300 bg-red-50"
                          : "border-gray-200 hover:border-gray-300 focus:border-orange-500"
                      }`}
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      ) : (
                        <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-2 text-sm text-red-600">
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <label
                      htmlFor="remember-me"
                      className="ml-2 block text-sm text-gray-700"
                    ></label>
                  </div>
                  <div className="text-sm">
                    <button
                      type="button"
                      onClick={() =>
                        toast.info("Please contact the system administrator.", {
                          position: "top-center",
                          autoClose: 3000,
                        })
                      }
                      className="text-sm font-medium text-orange-600 hover:text-orange-500 hover:underline focus:outline-none"
                      title="This system does not support password reset via email."
                    >
                      Forgot password?
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] login-button"
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Signing in...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      Sign In
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  )}
                </button>
              </form>

              {/* Footer */}
              <div className="mt-8 text-center">
                <p className="text-xs text-gray-500">
                  © 2025 Sadesa ERP System. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
