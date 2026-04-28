import { Link } from "react-router";
import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ScrollToTop } from "../components/ScrollToTop";
import { MapPin, Phone, Mail, Clock, Send, Facebook, Instagram, Twitter, AlertCircle, Check } from "lucide-react";
import { ApiService } from "../services/ApiService";

export function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(""); // Clear error on input change
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccessMessage("");

    try {
      // Validate required fields
      if (!form.name.trim()) {
        setError("Le nom est requis");
        setLoading(false);
        return;
      }
      if (!form.email.trim()) {
        setError("L'email est requis");
        setLoading(false);
        return;
      }
      if (!form.subject.trim()) {
        setError("Le sujet est requis");
        setLoading(false);
        return;
      }
      if (!form.message.trim()) {
        setError("Le message est requis");
        setLoading(false);
        return;
      }

      // Send contact message
      const response = await ApiService.sendContactMessage({
        name: form.name,
        email: form.email,
        phone: form.phone || null,
        subject: form.subject,
        message: form.message,
      });

      if (response.success) {
        setSubmitted(true);
        setSuccessMessage(response.data?.message || "Message envoyé avec succès!");
        setTimeout(() => {
          setSubmitted(false);
          setSuccessMessage("");
          setForm({ name: "", email: "", phone: "", subject: "", message: "" });
        }, 4000);
      } else {
        setError(response.message || "Erreur lors de l'envoi du message");
      }
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#1a5f3f] to-[#155537] text-white pt-32 pb-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-4">📞</div>
          <h1 className="text-5xl font-bold mb-4">Nous Contacter</h1>
          <p className="text-xl text-gray-100">
            Votre satisfaction est notre priorité
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {/* Phone */}
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300">
              <div className="flex justify-center mb-4">
                <Phone className="text-[#1a5f3f] w-12 h-12" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Téléphone</h3>
              <p className="text-[#1a5f3f] font-semibold">+216 71 123 456</p>
              <p className="text-gray-600 text-sm mt-2">Lun-Dim: 11h-22h</p>
            </div>

            {/* Email */}
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300">
              <div className="flex justify-center mb-4">
                <Mail className="text-[#1a5f3f] w-12 h-12" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Email</h3>
              <p className="text-[#1a5f3f] font-semibold break-words">contact@bennatounsiya.tn</p>
              <p className="text-gray-600 text-sm mt-2">Réponse en 24h</p>
            </div>

            {/* Address */}
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300">
              <div className="flex justify-center mb-4">
                <MapPin className="text-[#1a5f3f] w-12 h-12" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Localisation</h3>
              <p className="text-[#1a5f3f] font-semibold">Tunis, Medina</p>
              <p className="text-gray-600 text-sm mt-2">Centre-ville</p>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300">
              <div className="flex justify-center mb-4">
                <Clock className="text-[#1a5f3f] w-12 h-12" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Horaires</h3>
              <p className="text-gray-600 text-sm">
                Midi: 12h-15h<br/>
                Soir: 19h-22h
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <Send className="mr-3 text-[#1a5f3f]" />
              Envoyez-nous un Message
            </h2>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
                  <Check className="text-green-600" size={40} />
                </div>
                <h3 className="text-2xl font-bold text-green-900 mb-2">Message Envoyé!</h3>
                <p className="text-green-700">{successMessage || "Merci de nous avoir contacté. Nous vous répondrons bientôt."}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Error Alert */}
                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                    <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                    <div className="text-red-700">{error}</div>
                  </div>
                )}

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Votre Nom</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Entrez votre nom"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2ecc71] focus:border-transparent shadow-sm transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="votre.email@exemple.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2ecc71] focus:border-transparent shadow-sm transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Téléphone (optionnel)</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+216 98 123 456"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2ecc71] focus:border-transparent shadow-sm transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Sujet</label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Sujet de votre message"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2ecc71] focus:border-transparent shadow-sm transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Message</label>
                  <textarea
                    name="message"
                    placeholder="Votre message..."
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2ecc71] focus:border-transparent shadow-sm transition-all duration-200 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-[#1a5f3f] to-[#155537] text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  <Send className="mr-2 w-5 h-5" />
                  {loading ? "Envoi en cours..." : "Envoyer le Message"}
                </button>
              </form>
            )}
          </div>

          {/* Info & Social Media */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">À Propos de Benna Tounsiya</h3>
              <p className="text-gray-600 mb-4">
                Discover authentic Tunisian flavors and culinary tradition. Depuis 2010, nous proposons les meilleures recettes tunisiennes à nos clients.
              </p>
              <p className="text-gray-600">
                Notre équipe passionnée vous accueille dans une ambiance chaleureuse et authentique pour un moment mémorable.
              </p>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Suivez-nous</h3>
              <div className="flex gap-4">
                <a href="#" className="bg-gradient-to-r from-[#2ecc71] to-[#27ae60] text-white p-4 rounded-xl hover:shadow-lg transition-all duration-200">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="#" className="bg-gradient-to-r from-[#2ecc71] to-[#27ae60] text-white p-4 rounded-xl hover:shadow-lg transition-all duration-200">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="#" className="bg-gradient-to-r from-[#2ecc71] to-[#27ae60] text-white p-4 rounded-xl hover:shadow-lg transition-all duration-200">
                  <Twitter className="w-6 h-6" />
                </a>
              </div>
            </div>

            {/* Quick Contact */}
            <div className="bg-gradient-to-r from-[#1a5f3f] to-[#155537] text-white rounded-2xl shadow-2xl p-8">
              <h3 className="text-2xl font-bold mb-4">Réservation Rapide</h3>
              <p className="mb-6">Appelez-nous ou cliquez sur le bouton ci-dessous pour réserver</p>
              <Link
                to="/reservation"
                className="inline-block w-full bg-white text-[#2ecc71] py-3 rounded-xl font-semibold text-center hover:bg-gray-100 transition-all duration-200"
              >
                📅 Réserver Maintenant
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}  
