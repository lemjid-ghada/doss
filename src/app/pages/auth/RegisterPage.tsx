import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { User, Mail, Lock, Phone, AlertCircle, Loader, Eye, EyeOff, UserPlus, MapPin } from "lucide-react";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { ScrollToTop } from "../../components/ScrollToTop";
import { useAuth } from "../../contexts/AuthContext";

export function RegisterPage() {
  const navigate = useNavigate();
  const { register, loading, error: contextError } = useAuth();
  const [formData, setFormData] = useState({
    nom: "",           // Changed from last_name
    prenom: "",        // Changed from first_name
    email: "",
    telephone: "",     // Changed from phone
    password: "",
    confirmPassword: "",
    address: "",
  });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!formData.nom.trim()) {
      setError("Le nom est requis");
      return;
    }
    if (!formData.prenom.trim()) {
      setError("Le prénom est requis");
      return;
    }
    if (!formData.email.trim()) {
      setError("L'email est requis");
      return;
    }
    if (!formData.telephone.trim()) {
      setError("Le numéro de téléphone est requis");
      return;
    }
    if (!formData.password.trim()) {
      setError("Le mot de passe est requis");
      return;
    }
    if (formData.password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    // Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Email invalide");
      return;
    }

    try {
      // Envoyer les données au backend
      await register({
        nom: formData.nom,
        prenom: formData.prenom,
        email: formData.email,
        telephone: formData.telephone,
        password: formData.password,
        address: formData.address || "",
      });
      // Rediriger vers la page d'accueil après inscription réussie
      navigate("/");
    } catch (err: any) {
      setError(err.message || "Erreur lors de l'inscription");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#1a5f3f] to-[#155537] text-white pt-32 pb-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-4">✨</div>
          <h1 className="text-5xl font-bold mb-4">Créer un Compte</h1>
          <p className="text-xl text-gray-100">
            Rejoignez la communauté de Benna Tounsiya
          </p>
        </div>
      </section>

      {/* Register Form Section */}
      <section className="py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center gap-2">
              <UserPlus size={28} className="text-[#1a5f3f]" />
              Inscription
            </h2>

            {/* Error Alert */}
            {(error || contextError) && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                <div className="text-red-700 text-sm">{error || contextError}</div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nom and Prenom */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label htmlFor="nom" className="block text-gray-700 font-semibold mb-2 flex items-center">
                    <User size={18} className="mr-2 text-[#1a5f3f]" />
                    Nom
                  </label>
                  <input
                    type="text"
                    id="nom"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a5f3f] focus:border-transparent shadow-sm transition-all duration-200"
                    placeholder="Ben Ali"
                  />
                </div>
                <div>
                  <label htmlFor="prenom" className="block text-gray-700 font-semibold mb-2 flex items-center">
                    <User size={18} className="mr-2 text-[#1a5f3f]" />
                    Prénom
                  </label>
                  <input
                    type="text"
                    id="prenom"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a5f3f] focus:border-transparent shadow-sm transition-all duration-200"
                    placeholder="Mohamed"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-gray-700 font-semibold mb-2 flex items-center">
                  <Mail size={18} className="mr-2 text-[#1a5f3f]" />
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a5f3f] focus:border-transparent shadow-sm transition-all duration-200"
                  placeholder="mohamed@exemple.com"
                />
              </div>

              {/* Telephone */}
              <div>
                <label htmlFor="telephone" className="block text-gray-700 font-semibold mb-2 flex items-center">
                  <Phone size={18} className="mr-2 text-[#1a5f3f]" />
                  Téléphone
                </label>
                <input
                  type="tel"
                  id="telephone"
                  name="telephone"
                  value={formData.telephone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a5f3f] focus:border-transparent shadow-sm transition-all duration-200"
                  placeholder="99 888 777"
                />
              </div>

              {/* Address */}
              <div>
                <label htmlFor="address" className="block text-gray-700 font-semibold mb-2 flex items-center">
                  <MapPin size={18} className="mr-2 text-[#1a5f3f]" />
                  Adresse (optionnel)
                </label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a5f3f] focus:border-transparent shadow-sm transition-all duration-200"
                  placeholder="Tunis Centre, Tunisie"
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
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a5f3f] focus:border-transparent shadow-sm transition-all duration-200 pr-10"
                    placeholder="Minimum 6 caractères"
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

              {/* Confirm Password */}
              <div>
                <label htmlFor="confirmPassword" className="block text-gray-700 font-semibold mb-2 flex items-center">
                  <Lock size={18} className="mr-2 text-[#1a5f3f]" />
                  Confirmer le mot de passe
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a5f3f] focus:border-transparent shadow-sm transition-all duration-200 pr-10"
                    placeholder="Confirmer votre mot de passe"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1a5f3f] text-white py-3 rounded-xl hover:bg-[#155537] transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 font-semibold mt-8"
              >
                {loading ? (
                  <>
                    <Loader size={20} className="animate-spin" />
                    Création en cours...
                  </>
                ) : (
                  <>
                    <UserPlus size={20} />
                    Créer un Compte
                  </>
                )}
              </button>
            </form>

            {/* Login Link */}
            <div className="mt-6 text-center border-t border-gray-200 pt-6">
              <p className="text-gray-600 text-sm mb-2">
                Vous avez déjà un compte?
              </p>
              <Link
                to="/login"
                className="text-[#1a5f3f] hover:underline font-semibold"
              >
                Se Connecter
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}