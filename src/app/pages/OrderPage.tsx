import { useState, useEffect } from "react";
import { ShoppingCart, Trash2, Plus, Minus, Check, MapPin, Phone, Mail, Clock, AlertCircle } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ScrollToTop } from "../components/ScrollToTop";
import ApiService from "../services/ApiService";

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface OrderFormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  deliveryDate: string;
  deliveryTime: string;
  specialRequests: string;
}

const availableDishes = [
  {
    id: 1,
    name: "Brik Tunisien",
    price: 7.99,
    image: "https://images.unsplash.com/photo-1592134004393-8580299fbb51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlrJTIwdHVuaXNpYW58ZW58MXx8fHwxNzcyNTcxNDUwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Brique fourrée à la viande hachée et œuf",
  },
  {
    id: 2,
    name: "Couscous Traditionnel",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VzY291cyUyMHdpdGglMjBtZWF0fGVufDF8fHx8MTc3MjU1ODAyN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Couscous avec légumes et viande",
  },
  {
    id: 3,
    name: "Méchoui Rôti",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1618857754843-f81f27e6ac38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2FzdCUyMGxhbWIlMjB0dW5pc2lhbiUyMHJvYXN0ZWR8ZW58MXx8fHwxNzcyNTcxNDQ5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Agneau rôti accompagné de harissa",
  },
  {
    id: 4,
    name: "Makroudh Miel",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWtyb3VkaCUyMGhvbmV5fGVufDF8fHx8MTc3MjU1ODAyN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Pâtisserie aux dattes trempée au miel",
  },
  {
    id: 5,
    name: "Salsa Tunisienne",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxhZCUyMHR1bmlzaWFufGVufDF8fHx8MTc3MjU1ODAyN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Salade fraîche de tomates et oignons",
  },
  {
    id: 6,
    name: "Jus Frais",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1575252217141-4a02a1a90119?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
    description: "Jus de fruits frais - Orange, Citron ou Fraise",
  },
];

export function OrderPage() {
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [formData, setFormData] = useState<OrderFormData>({
    name: "",
    email: "",
    phone: "",
    address: "",
    deliveryDate: "",
    deliveryTime: "",
    specialRequests: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Récupérer l'utilisateur depuis le localStorage
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      try {
        const userData = JSON.parse(user);
        setFormData((prev) => ({
          ...prev,
          name: userData.name || "",
          email: userData.email || "",
          phone: userData.phone || "",
        }));
      } catch (error) {
        console.error("Erreur parsing user:", error);
      }
    }
  }, []);

  const addToCart = (dish: (typeof availableDishes)[0]) => {
    const existingItem = cart.find((item) => item.id === dish.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          id: dish.id,
          name: dish.name,
          price: dish.price,
          quantity: 1,
          image: dish.image,
        },
      ]);
    }
  };

  const removeFromCart = (dishId: number) => {
    setCart(cart.filter((item) => item.id !== dishId));
  };

  const updateQuantity = (dishId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(dishId);
    } else {
      setCart(
        cart.map((item) =>
          item.id === dishId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (cart.length === 0) {
      setError("Veuillez ajouter au moins un plat à votre panier.");
      return;
    }

    try {
      setLoading(true);

      // Récupérer ou créer l'utilisateur
      const user = localStorage.getItem("user");
      let clientId = 1; // ID par défaut ou récupéré

      if (user) {
        try {
          const userData = JSON.parse(user);
          clientId = userData.id || 1;
        } catch (error) {
          console.error("Erreur parsing user:", error);
        }
      }

      // Préparer les données de la commande
      const orderData = {
        client_id: clientId,
        total_amount: total + 5, // Include delivery fee
        delivery_address: formData.address,
        delivery_date: formData.deliveryDate,
        delivery_time: formData.deliveryTime,
        status: "pending",
        payment_method: "cash",
        notes: formData.specialRequests,
        items: cart.map((item) => ({
          dish_id: item.id,
          quantity: item.quantity,
          unit_price: item.price,
          subtotal: item.price * item.quantity,
          special_instructions: formData.specialRequests,
        })),
      };

      // Envoyer la commande à l'API
      const response = await ApiService.createOrder(orderData);

      if (response.success) {
        setSubmitted(true);
        // Réinitialiser le formulaire après 3 secondes
        setTimeout(() => {
          setSubmitted(false);
          setFormData({
            name: "",
            email: "",
            phone: "",
            address: "",
            deliveryDate: "",
            deliveryTime: "",
            specialRequests: "",
          });
          setCart([]);
        }, 3000);
      } else {
        setError(response.message || "Erreur lors de la création de la commande");
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Une erreur s'est produite";
      setError(errorMessage);
      console.error("Erreur création commande:", err);
    } finally {
      setLoading(false);
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#1a5f3f] to-[#155537] text-white pt-32 pb-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-5xl font-bold mb-4">Commander en Ligne</h1>
          <p className="text-xl text-gray-100">Savourez nos spécialités 100% authentiques</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Menu Items */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Nos Plats</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {availableDishes.map((dish) => (
                  <div
                    key={dish.id}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                  >
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{dish.name}</h3>
                      <p className="text-gray-600 text-sm mb-4">{dish.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-[#1a5f3f]">
                          {dish.price.toFixed(2)} DT
                        </span>
                        <button
                          onClick={() => addToCart(dish)}
                          className="bg-[#1a5f3f] text-white px-4 py-2 rounded-full hover:bg-[#155537] transition-all duration-200 flex items-center gap-2"
                        >
                          <Plus size={18} />
                          Ajouter
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar - Cart Summary */}
            <div>
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <div className="flex items-center gap-2 mb-6">
                  <ShoppingCart className="text-[#1a5f3f]" size={24} />
                  <h3 className="text-2xl font-bold text-gray-900">
                    Panier ({cartCount})
                  </h3>
                </div>

                {cart.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">Votre panier est vide</p>
                ) : (
                  <>
                    <div className="space-y-4 mb-6 max-h-80 overflow-y-auto">
                      {cart.map((item) => (
                        <div key={item.id} className="border-b pb-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold text-gray-900">{item.name}</h4>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="bg-gray-200 p-1 rounded hover:bg-gray-300"
                              >
                                <Minus size={16} />
                              </button>
                              <span className="w-8 text-center font-semibold">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="bg-gray-200 p-1 rounded hover:bg-gray-300"
                              >
                                <Plus size={16} />
                              </button>
                            </div>
                            <span className="font-semibold text-[#1a5f3f]">
                              {(item.price * item.quantity).toFixed(2)} DT
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-600">Sous-total:</span>
                        <span className="font-semibold">{total.toFixed(2)} DT</span>
                      </div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-600">Livraison:</span>
                        <span className="font-semibold">5.00 DT</span>
                      </div>
                      <div className="border-t pt-2 flex justify-between">
                        <span className="font-bold text-gray-900">Total:</span>
                        <span className="text-xl font-bold text-[#1a5f3f]">
                          {(total + 5).toFixed(2)} DT
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Order Form Section */}
      {cart.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto">
            {/* Error Message */}
            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                <AlertCircle className="text-red-600 mt-1 flex-shrink-0" size={20} />
                <div>
                  <h3 className="font-semibold text-red-800">Erreur</h3>
                  <p className="text-red-700">{error}</p>
                </div>
              </div>
            )}

            {submitted ? (
              <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                  <Check className="text-green-600" size={40} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Commande Confirmée !</h2>
                <p className="text-gray-600 text-lg mb-2">Merci pour votre commande !</p>
                <p className="text-gray-600">
                  Un email de confirmation a été envoyé à {formData.email}
                </p>
                <p className="text-gray-500 text-sm mt-4">Livraison prévue: {formData.deliveryDate}</p>
              </div>
            ) : (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Finaliser Votre Commande</h2>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Personal Info */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Informations Personnelles</h3>

                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">Nom Complet</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleFormChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f3f]"
                        placeholder="Jean Dupont"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleFormChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f3f]"
                        placeholder="jean@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">Téléphone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleFormChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f3f]"
                        placeholder="+216 50 123 456"
                      />
                    </div>
                  </div>

                  {/* Delivery Info */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Informations de Livraison</h3>

                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">Adresse de Livraison</label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleFormChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f3f]"
                        placeholder="123 Rue de la Paix, Tunis"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">Date de Livraison</label>
                      <input
                        type="date"
                        name="deliveryDate"
                        value={formData.deliveryDate}
                        onChange={handleFormChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f3f]"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">Heure de Livraison</label>
                      <input
                        type="time"
                        name="deliveryTime"
                        value={formData.deliveryTime}
                        onChange={handleFormChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f3f]"
                      />
                    </div>
                  </div>
                </form>

                {/* Special Requests */}
                <div className="mt-8">
                  <label className="block text-gray-700 mb-2 font-medium">Demandes Spéciales (Optionnel)</label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f3f]"
                    placeholder="Ex: Sans oignons, sauce à part, etc."
                    rows={4}
                  />
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  disabled={loading || !formData.address || !formData.deliveryDate || !formData.deliveryTime}
                  className={`w-full mt-8 px-8 py-4 rounded-full transition-all duration-200 font-semibold text-lg ${
                    loading || !formData.address || !formData.deliveryDate || !formData.deliveryTime
                      ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                      : 'bg-[#1a5f3f] text-white hover:bg-[#155537]'
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                      Traitement...
                    </span>
                  ) : (
                    `Confirmer la Commande (${cartCount} plat${cartCount > 1 ? 's' : ''})`
                  )}
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
