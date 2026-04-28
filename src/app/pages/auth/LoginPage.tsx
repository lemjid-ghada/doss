import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Mail, Lock, Loader, AlertCircle, Eye, EyeOff, LogIn } from "lucide-react";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { ScrollToTop } from "../../components/ScrollToTop";
import { useAuth } from "../../contexts/AuthContext";

export function LoginPage() {
  const navigate = useNavigate();
  const { login, loading, error: contextError } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setError("");

  try {
    await login(email, password);
    
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    
if (user?.role === 'admin') {
  // Utiliser la bonne URL avec base /DashboardKit
  window.location.href = `http://localhost:3000/DashboardKit/admin/dashboard?userId=${user.id}&role=${user.role}`;
} else {
  navigate("/");
}
  } catch (err: any) {
    setError(err.message || "Erreur de connexion");
  }
};

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#1a5f3f] to-[#155537] text-white pt-32 pb-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-4">🔐</div>
          <h1 className="text-5xl font-bold mb-4">Connexion</h1>
          <p className="text-xl text-gray-100">
            Connectez-vous à votre compte Benna Tounsiya
          </p>
        </div>
      </section>

      {/* Login Form Section */}
      <section className="py-16">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center gap-2">
              <LogIn size={28} className="text-[#1a5f3f]" />
              Connexion
            </h2>

            {/* Error Alert */}
            {(error || contextError) && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                <div className="text-red-700 text-sm">{error || contextError}</div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-gray-700 font-semibold mb-2 flex items-center">
                  <Mail size={18} className="mr-2 text-[#1a5f3f]" />
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a5f3f] focus:border-transparent shadow-sm transition-all duration-200"
                  placeholder="votreemail@exemple.com"
                />
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="block text-gray-700 font-semibold mb-2 flex items-center">
                  <Lock size={18} className="mr-2 text-[#1a5f3f]" />
                  Mot de passe
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a5f3f] focus:border-transparent shadow-sm transition-all duration-200 pr-10"
                    placeholder="Entrez votre mot de passe"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1a5f3f] text-white py-3 rounded-xl hover:bg-[#155537] transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 font-semibold"
              >
                {loading ? (
                  <>
                    <Loader size={20} className="animate-spin" />
                    Connexion en cours...
                  </>
                ) : (
                  <>
                    <LogIn size={20} />
                    Se Connecter
                  </>
                )}
              </button>
            </form>

            {/* Forgot Password Link */}
            <div className="mt-6 text-center">
              <Link to="#" className="text-[#1a5f3f] hover:underline text-sm font-semibold">
                Mot de passe oublié?
              </Link>
            </div>

            {/* Register Link */}
            <div className="mt-6 pt-6 border-t border-gray-200 text-center">
              <p className="text-gray-600 text-sm mb-2">
                Vous n'avez pas de compte?
              </p>
              <Link
                to="/register"
                className="text-[#1a5f3f] hover:underline font-semibold"
              >
                Créer un compte
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
