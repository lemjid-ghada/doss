import { useState, useEffect } from "react";
import { Calendar, Clock, Users, Check, AlertCircle, Utensils } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ScrollToTop } from "../components/ScrollToTop";
import { ApiService } from "../services/ApiService";

export function ReservationPage() {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    couverts: "2",
    notes: "",
  });
  const [availableTables, setAvailableTables] = useState<any[]>([]);
  const [selectedTables, setSelectedTables] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState<any>(null);

  // Récupérer l'utilisateur connecté
  useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      try {
        setUser(JSON.parse(userStr));
      } catch (e) {
        console.error("Erreur parsing user");
      }
    }
  }, []);

  // Vérifier la disponibilité quand date/heure/couverts changent
  useEffect(() => {
    if (formData.date && formData.time && formData.couverts) {
      checkAvailability();
    }
  }, [formData.date, formData.time, formData.couverts]);

  const checkAvailability = async () => {
    try {
      console.log("🔍 Vérification disponibilité:", {
        date: formData.date,
        time: formData.time,
        couverts: parseInt(formData.couverts)
      });
      
      const response = await ApiService.checkAvailability(
        formData.date,
        formData.time,
        parseInt(formData.couverts)
      );
      
      console.log("📥 Réponse API:", response);
      
      if (response.success) {
        setAvailableTables(response.data || []);
        setSelectedTables([]);
        console.log("✅ Tables disponibles:", response.data?.length);
      } else {
        setAvailableTables([]);
        console.log("❌ Aucune table disponible");
      }
    } catch (err) {
      console.error("Erreur vérification disponibilité:", err);
      setAvailableTables([]);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const toggleTableSelection = (tableId: number) => {
    if (selectedTables.includes(tableId)) {
      setSelectedTables(selectedTables.filter(id => id !== tableId));
    } else {
      setSelectedTables([...selectedTables, tableId]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!user) {
      setError("Veuillez vous connecter pour faire une réservation");
      setLoading(false);
      return;
    }

    if (selectedTables.length === 0) {
      setError("Veuillez sélectionner au moins une table");
      setLoading(false);
      return;
    }

    // Vérifier la capacité totale
    const totalCapacity = selectedTables.reduce((sum, tableId) => {
      const table = availableTables.find(t => t.id === tableId);
      return sum + (table?.capacite || 0);
    }, 0);

    if (totalCapacity < parseInt(formData.couverts)) {
      setError(`Les tables sélectionnées ne peuvent accueillir que ${totalCapacity} personnes. Veuillez ajouter plus de tables.`);
      setLoading(false);
      return;
    }

    try {
      const reservationData = {
        date_reservation: formData.date,
        heure_reservation: formData.time,
        couverts: parseInt(formData.couverts),
        table_ids: selectedTables,
        notes: formData.notes || null,
      };

      console.log("📤 Création réservation:", reservationData);
      
      const response = await ApiService.createReservation(reservationData);

      if (response.success) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setFormData({ date: "", time: "", couverts: "2", notes: "" });
          setSelectedTables([]);
          setAvailableTables([]);
        }, 3000);
      } else {
        setError(response.message || "Erreur lors de la création de la réservation");
      }
    } catch (err: any) {
      console.error("Erreur création:", err);
      setError(err.message || "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  // Si l'utilisateur n'est pas connecté
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <ScrollToTop />
        <div className="pt-40 text-center">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 max-w-md mx-auto">
            <AlertCircle className="text-yellow-600 mx-auto mb-3" size={40} />
            <h3 className="text-xl font-semibold text-yellow-800">Connectez-vous pour réserver</h3>
            <p className="text-yellow-700 mt-2">Vous devez être connecté pour faire une réservation.</p>
            <a href="/login" className="inline-block mt-4 bg-[#1a5f3f] text-white px-6 py-2 rounded-lg hover:bg-[#155537]">
              Se connecter
            </a>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#1a5f3f] to-[#155537] text-white pt-32 pb-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-4">📅</div>
          <h1 className="text-5xl font-bold mb-4">Réserver Votre Table</h1>
          <p className="text-xl text-gray-100">Vivez une expérience authentique chez Benna Tounsiya</p>
        </div>
      </section>

      {/* Reservation Form Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                <Check className="text-green-600" size={40} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Réservation Confirmée !</h2>
              <p className="text-gray-600 text-lg">Merci d'avoir choisi Benna Tounsiya !</p>
              <p className="text-gray-500 mt-2">Vous recevrez un email de confirmation.</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Faire une Réservation</h2>

              {/* Infos client */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Vos informations</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div><span className="text-gray-500">Nom:</span> {user.nom} {user.prenom}</div>
                  <div><span className="text-gray-500">Email:</span> {user.email}</div>
                  <div><span className="text-gray-500">Téléphone:</span> {user.phone || 'Non renseigné'}</div>
                </div>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                  <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                  <div className="text-red-700">{error}</div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Date */}
                  <div>
                    <label className="block text-gray-700 mb-2 flex items-center gap-2">
                      <Calendar size={18} className="text-[#1a5f3f]" />
                      Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1a5f3f]"
                    />
                  </div>

                  {/* Heure */}
                  <div>
                    <label className="block text-gray-700 mb-2 flex items-center gap-2">
                      <Clock size={18} className="text-[#1a5f3f]" />
                      Heure
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1a5f3f]"
                    >
                      <option value="">Sélectionner une heure</option>
                      <option value="11:00:00">11:00</option>
                      <option value="11:30:00">11:30</option>
                      <option value="12:00:00">12:00</option>
                      <option value="12:30:00">12:30</option>
                      <option value="13:00:00">13:00</option>
                      <option value="13:30:00">13:30</option>
                      <option value="14:00:00">14:00</option>
                      <option value="14:30:00">14:30</option>
                      <option value="17:00:00">17:00</option>
                      <option value="17:30:00">17:30</option>
                      <option value="18:00:00">18:00</option>
                      <option value="18:30:00">18:30</option>
                      <option value="19:00:00">19:00</option>
                      <option value="19:30:00">19:30</option>
                      <option value="20:00:00">20:00</option>
                      <option value="20:30:00">20:30</option>
                      <option value="21:00:00">21:00</option>
                      <option value="21:30:00">21:30</option>
                      <option value="22:00:00">22:00</option>
                    </select>
                  </div>
                </div>

                {/* Nombre de couverts */}
                <div>
                  <label className="block text-gray-700 mb-2 flex items-center gap-2">
                    <Users size={18} className="text-[#1a5f3f]" />
                    Nombre de couverts
                  </label>
                  <select
                    name="couverts"
                    value={formData.couverts}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1a5f3f]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(num => (
                      <option key={num} value={num}>{num} personne{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>

                {/* Tables disponibles */}
                {availableTables.length > 0 && (
                  <div>
                    <label className="block text-gray-700 mb-3 flex items-center gap-2">
                      <Utensils size={18} className="text-[#1a5f3f]" />
                      Tables disponibles ({availableTables.length})
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {availableTables.map((table) => (
                        <button
                          key={table.id}
                          type="button"
                          onClick={() => toggleTableSelection(table.id)}
                          className={`p-3 border rounded-lg text-center transition-all ${
                            selectedTables.includes(table.id)
                              ? 'bg-[#1a5f3f] text-white border-[#1a5f3f]'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-[#1a5f3f]'
                          }`}
                        >
                          <div className="font-bold">Table {table.numero}</div>
                          <div className="text-sm">{table.capacite} places</div>
                        </button>
                      ))}
                    </div>
                    {selectedTables.length > 0 && (
                      <p className="text-sm text-green-600 mt-2">
                        ✓ {selectedTables.length} table(s) sélectionnée(s)
                      </p>
                    )}
                  </div>
                )}

                {availableTables.length === 0 && formData.date && formData.time && (
                  <div className="p-4 bg-yellow-50 rounded-lg text-yellow-800 text-center">
                    ⚠️ Aucune table disponible pour ce créneau
                  </div>
                )}

                {/* Demandes spéciales */}
                <div>
                  <label className="block text-gray-700 mb-2">Demandes spéciales (optionnel)</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1a5f3f]"
                    placeholder="Ex: allergies, occasion spéciale, etc."
                  />
                </div>

                {/* Bouton de validation */}
                <button
                  type="submit"
                  disabled={loading || selectedTables.length === 0 || availableTables.length === 0}
                  className="w-full bg-[#1a5f3f] text-white py-4 rounded-xl hover:bg-[#155537] transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Réservation en cours..." : "Confirmer la Réservation"}
                </button>
              </form>

              {/* Conditions */}
              <div className="mt-8 p-6 bg-[#f5e6d3] rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-3">📋 Conditions de réservation</h3>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li>• Les réservations sont maintenues 15 minutes après l'heure prévue</li>
                  <li>• Pour les groupes de 8 personnes ou plus, merci de nous contacter directement</li>
                  <li>• Les annulations doivent être faites au moins 2 heures à l'avance</li>
                  <li>• Les régimes alimentaires particuliers peuvent être pris en charge sur demande</li>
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