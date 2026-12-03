import React from "react";
import { useAuth } from "../../hooks/useAuthHook";

const LoginPage = () => {
  const {
    navigate,
    register,
    handleSubmit,
    formState: { errors },
    loginData
  } = useAuth();
  return (
    // Full screen background with shoe image
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat p-4 font-sans relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      {/* Dark Overlay so the white box stands out */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

      {/* Login Box / Card */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 sm:p-10">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold text-[#FACC15] tracking-tight font-sans">
            ਜੱਗੀ ਫੁੱਟਪਾਇੰਟ
          </h2>
          <h3 className="text-xl font-bold text-slate-900 tracking-wide mt-1">
            Jaggi FootPoint
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Please sign in to your account to continue shopping.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(loginData)}
          className="space-y-5"
          action="#"
          method="POST"
        >
          {/* Username Input */}
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              required
              className="appearance-none block w-full px-4 py-3 border border-slate-300 rounded-xl shadow-sm placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:border-[#FACC15] sm:text-sm transition-all"
              placeholder="emilys"
              {...register("username", {
                required: "Please enter a valid username",
              })}
            />
            {errors.username && (
              <p className="mt-1.5 text-sm text-red-500 font-medium flex items-center gap-1">
                {/* Warning Icon (Optional) */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z"
                    clipRule="evenodd"
                  />
                </svg>
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Password Input */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="appearance-none block w-full px-4 py-3 border border-slate-300 rounded-xl shadow-sm placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:border-[#FACC15] sm:text-sm transition-all"
              placeholder="••••••••"
              {...register("password", {
                required: "Please enter a valid password",
              })}
            />
            {errors.password && (
              <p className="mt-1.5 text-sm text-red-500 font-medium flex items-center gap-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z"
                    clipRule="evenodd"
                  />
                </svg>
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-[#FACC15] focus:ring-[#FACC15] border-slate-300 rounded cursor-pointer"
              />
              <label
                htmlFor="remember-me"
                className="ml-2 block text-sm text-slate-700 cursor-pointer"
              >
                Remember me
              </label>
            </div>
            <div className="text-sm">
              <a
                href="#"
                className="font-bold text-slate-900 hover:text-[#FACC15] transition-colors"
              >
                Forgot password?
              </a>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-slate-900 bg-[#FACC15] hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FACC15] transition-all duration-200"
            >
              Sign In
            </button>
          </div>
        </form>

        {/* Divider */}
        <div className="mt-8 mb-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-white text-slate-500">
                New to Jaggi FootPoint?
              </span>
            </div>
          </div>
        </div>

        {/* Create Account Button */}
        <div>
          <button
            onClick={() => navigate("/register")}
            className="w-full flex justify-center py-3 px-4 border-2 border-slate-900 rounded-xl shadow-sm text-sm font-bold text-slate-900 bg-transparent hover:bg-slate-900 hover:text-white focus:outline-none transition-all duration-200"
          >
            Create an Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;