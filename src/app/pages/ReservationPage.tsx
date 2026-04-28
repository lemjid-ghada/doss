import { useState } from "react";
import { Calendar, Clock, Users, Mail, Phone, User, Check, AlertCircle } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ScrollToTop } from "../components/ScrollToTop";
import { ApiService } from "../services/ApiService";

export function ReservationPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    special_requests: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(""); // Clear error on input change
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccessMessage("");

    try {
      // Get user data from localStorage
      const userStr = localStorage.getItem("user");
      const user = userStr ? JSON.parse(userStr) : null;

      if (!user) {
        setError("Veuillez vous connecter pour faire une réservation");
        setLoading(false);
        return;
      }

      // Prepare data for API
      const reservationData = {
        client_id: user.id,
        reservation_date: formData.date,
        reservation_time: formData.time,
        number_of_guests: parseInt(formData.guests),
        special_requests: formData.special_requests || null,
      };

      // Create reservation
      const response = await ApiService.createReservation(reservationData);

      if (response.success) {
        setSubmitted(true);
        setSuccessMessage(response.data?.message || "Réservation créée avec succès!");
        setTimeout(() => {
          setSubmitted(false);
          setSuccessMessage("");
          setFormData({
            name: "",
            email: "",
            phone: "",
            date: "",
            time: "",
            guests: "2",
            special_requests: "",
          });
        }, 4000);
      } else {
        setError(response.message || "Erreur lors de la création de la réservation");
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
          <div className="text-6xl mb-4">📅</div>
          <h1 className="text-5xl font-bold mb-4">Réserver Votre Table</h1>
          <p className="text-xl text-gray-100">
            Vivez une expérience authentique chez Benna Tounsiya
          </p>
        </div>
      </section>

      {/* Reservation Form Section */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                <Check className="text-green-600" size={40} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Réservation Confirmée !
              </h2>
              <p className="text-gray-600 text-lg mb-2">
                Merci d'avoir choisi Benna Tounsiya !
              </p>
              <p className="text-gray-600">
                {successMessage}
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Faire une Réservation
              </h2>

              {/* Error Alert */}
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                  <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                  <div className="text-red-700">{error}</div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-gray-700 mb-2 flex items-center"
                  >
                    <User size={18} className="mr-2 text-[#1a5f3f]" />
                    Votre Nom Complet
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a5f3f] focus:border-transparent shadow-sm transition-all duration-200"
                    placeholder="Jean Dupont"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-gray-700 mb-2 flex items-center"
                  >
                    <Mail size={18} className="mr-2 text-[#1a5f3f]" />
                    Adresse Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a5f3f] focus:border-transparent shadow-sm transition-all duration-200"
                    placeholder="jean@exemple.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-gray-700 mb-2 flex items-center"
                  >
                    <Phone size={18} className="mr-2 text-[#1a5f3f]" />
                    Numéro de Téléphone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a5f3f] focus:border-transparent shadow-sm transition-all duration-200"
                    placeholder="+216 98 123 456"
                  />
                </div>

                {/* Date and Time Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Date */}
                  <div>
                    <label
                      htmlFor="date"
                      className="block text-gray-700 mb-2 flex items-center"
                    >
                      <Calendar size={18} className="mr-2 text-[#2d5016]" />
                      Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:border-transparent shadow-sm transition-all duration-200"
                    />
                  </div>

                  {/* Time */}
                  <div>
                    <label
                      htmlFor="time"
                      className="block text-gray-700 mb-2 flex items-center"
                    >
                      <Clock size={18} className="mr-2 text-[#2d5016]" />
                      Time
                    </label>
                    <select
                      id="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:border-transparent shadow-sm transition-all duration-200"
                    >
                      <option value="">Select time</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="11:30">11:30 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="12:30">12:30 PM</option>
                      <option value="13:00">1:00 PM</option>
                      <option value="13:30">1:30 PM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="14:30">2:30 PM</option>
                      <option value="17:00">5:00 PM</option>
                      <option value="17:30">5:30 PM</option>
                      <option value="18:00">6:00 PM</option>
                      <option value="18:30">6:30 PM</option>
                      <option value="19:00">7:00 PM</option>
                      <option value="19:30">7:30 PM</option>
                      <option value="20:00">8:00 PM</option>
                      <option value="20:30">8:30 PM</option>
                      <option value="21:00">9:00 PM</option>
                      <option value="21:30">9:30 PM</option>
                      <option value="22:00">10:00 PM</option>
                    </select>
                  </div>
                </div>

                {/* Number of Guests */}
                <div>
                  <label
                    htmlFor="guests"
                    className="block text-gray-700 mb-2 flex items-center"
                  >
                    <Users size={18} className="mr-2 text-[#2d5016]" />
                    Number of Guests
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:border-transparent shadow-sm transition-all duration-200"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Special Requests */}
                <div>
                  <label
                    htmlFor="special_requests"
                    className="block text-gray-700 mb-2"
                  >
                    Demandes spéciales (optionnel)
                  </label>
                  <textarea
                    id="special_requests"
                    name="special_requests"
                    value={formData.special_requests}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:border-transparent shadow-sm transition-all duration-200"
                    placeholder="Ex: régimes alimentaires, occasions spéciales, etc."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#2d5016] text-white py-4 rounded-xl hover:bg-[#234012] transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 mt-8 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {loading ? "Création en cours..." : "Confirmer la Réservation"}
                </button>
              </form>

              {/* Additional Info */}
              <div className="mt-8 p-6 bg-[#f5e6d3] rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Reservation Policy
                </h3>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li>• Reservations are held for 15 minutes past the booking time</li>
                  <li>• For parties of 8 or more, please call us directly</li>
                  <li>• Cancellations must be made at least 2 hours in advance</li>
                  <li>• Special dietary requirements can be discussed upon arrival</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}