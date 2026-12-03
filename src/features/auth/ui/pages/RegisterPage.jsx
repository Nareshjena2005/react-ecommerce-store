import React from "react";
import { useAuth } from "../../hooks/useAuthHook";

const RegisterPage = () => {
  const {
    navigate,
    formState: { errors },
    handleSubmit,
    register,
    registerData,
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

      {/* Register Box / Card */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 sm:p-10">
        {/* Brand Header */}
        <div className="mb-8 text-center sm:text-left">
          <h2
            className="text-4xl font-extrabold text-[#FACC15] tracking-tight mb-1 drop-shadow-sm"
            style={{ fontFamily: "sans-serif" }}
          >
            ਜੱਗੀ ਫੁੱਟਪਾਇੰਟ
          </h2>
          <h3 className="text-2xl font-bold text-slate-900 tracking-wide uppercase">
            Jaggi FootPoint
          </h3>
          <p className="mt-3 text-sm text-slate-600">
            Create an account to start stepping up your game.
          </p>
        </div>

        <form 
        onSubmit={handleSubmit(registerData)}
        className="space-y-4" action="#" method="POST">
          {/* Full Name Input */}
          <div>
            <label
              htmlFor="full-name"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Full Name
            </label>
            <input
              id="full-name"
              name="full-name"
              type="text"
              autoComplete="name"
              required
              className="appearance-none block w-full px-4 py-3 border border-slate-300 rounded-xl shadow-sm placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:border-[#FACC15] sm:text-sm transition-all"
              placeholder="John Doe"
              {...register("name", {
                required: "Please enter a valid name", // Typo fix kiya (vaild -> valid)
                minLength: {
                  value: 3,
                  message: "Name must be at least 3 characters long",
                },
              })}
            />
            {errors.name && (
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
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email Input */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="appearance-none block w-full px-4 py-3 border border-slate-300 rounded-xl shadow-sm placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:border-[#FACC15] sm:text-sm transition-all"
              placeholder="you@example.com"
              {...register("email", {
                required: "Please enter the vail email",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Please enter a valid email address",
                },
              })}
            />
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
              autoComplete="new-password"
              required
              className="appearance-none block w-full px-4 py-3 border border-slate-300 rounded-xl shadow-sm placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:border-[#FACC15] sm:text-sm transition-all"
              placeholder="••••••••"
            />
            {errors.email && (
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
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Confirm Password Input */}
          <div>
            <label
              htmlFor="confirm-password"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Confirm Password
            </label>
            <input
              id="confirm-password"
              name="confirm-password"
              type="password"
              autoComplete="new-password"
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

          {/* Terms & Conditions Checkbox */}
          <div className="flex items-start pt-2">
            <div className="flex items-center h-5">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                required
                className="h-4 w-4 text-[#FACC15] focus:ring-[#FACC15] border-slate-300 rounded cursor-pointer mt-0.5"
              />
            </div>
            <div className="ml-2 text-sm">
              <label htmlFor="terms" className="text-slate-700 cursor-pointer">
                I agree to the{" "}
                <a
                  href="#"
                  className="font-bold text-slate-900 hover:text-[#FACC15] transition-colors"
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href="#"
                  className="font-bold text-slate-900 hover:text-[#FACC15] transition-colors"
                >
                  Privacy Policy
                </a>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-slate-900 bg-[#FACC15] hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FACC15] transition-all duration-200"
            >
              Create Account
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
                Already have an account?
              </span>
            </div>
          </div>
        </div>

        {/* Link to Login */}
        <div>
          <button
            onClick={() => navigate("/")}
            className="w-full flex justify-center py-3 px-4 border-2 border-slate-900 rounded-xl shadow-sm text-sm font-bold text-slate-900 bg-transparent hover:bg-slate-900 hover:text-white focus:outline-none transition-all duration-200"
          >
            Sign in instead
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
