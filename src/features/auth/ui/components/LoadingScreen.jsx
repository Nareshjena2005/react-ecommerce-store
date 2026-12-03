// components/LoadingScreen.jsx
const LoadingScreen = ({ label = 'Loading…' }) => (
  <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-gray-50">
    {/* soft radial glow behind the spinner */}
    <div className="absolute h-40 w-40 rounded-full bg-indigo-100 blur-3xl opacity-60" />

    {/* dual-ring spinner */}
    <div className="relative h-14 w-14">
      <div className="absolute inset-0 rounded-full border-4 border-gray-200" />
      <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-indigo-500 border-r-indigo-500" />
    </div>

    <p className="relative text-sm font-medium tracking-wide text-gray-500 animate-pulse">
      {label}
    </p>
  </div>
);

export default LoadingScreen;