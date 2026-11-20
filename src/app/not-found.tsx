import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-[#1b1b1b] p-6 text-center">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
      <p className="text-gray-600 mb-6">The page you are looking for does not exist.</p>
      <Link
        href="/"
        className="px-6 py-3 rounded-full bg-[#1b1b1b] text-white font-medium hover:bg-black transition-colors"
      >
        Return to BitDiff01 Home
      </Link>
    </div>
  );
}

