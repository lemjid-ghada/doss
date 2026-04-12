import { Link } from "react-router";
import { Home } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 flex items-center justify-center px-4 mt-20">
        <div className="text-center max-w-md">
          <h1 className="text-9xl font-bold text-[#2d5016] mb-4">404</h1>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Page Not Found
          </h2>
          <p className="text-gray-600 mb-8">
            Oops! The page you're looking for doesn't exist. Let's get you back to
            delicious food!
          </p>
          <Link
            to="/"
            className="inline-flex items-center bg-[#2d5016] text-white px-8 py-3 rounded-full hover:bg-[#234012] transition-colors duration-200"
          >
            <Home className="mr-2" size={20} />
            Back to Home
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
