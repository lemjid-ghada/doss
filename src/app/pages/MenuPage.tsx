import { useState, useEffect } from "react";
import { Search, ShoppingCart, Star, Flame, Clock } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ScrollToTop } from "../components/ScrollToTop";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ApiService } from "../services/ApiService";

type Plat = {
  id: number;
  nom: string;
  description: string;
  prix: string;
  prep_time: number;
  category_id: number;
  categorie_nom: string;
  image_url?: string;
};

type Category = {
  id: number;
  name: string;
};

export function MenuPage() {
  const [plats, setPlats] = useState<Plat[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadMenuData();
  }, []);

  const loadMenuData = async () => {
    setLoading(true);
    setError("");

    try {
      const [platsResult, categoriesResult] = await Promise.all([
        ApiService.getPlats(),
        ApiService.getCategories(),
      ]);

      if (platsResult.success && platsResult.data) {
        setPlats(platsResult.data);
      } else {
        setError(platsResult.message || "Erreur lors du chargement du menu");
      }

      if (categoriesResult.success && categoriesResult.data) {
        setCategories(categoriesResult.data);
      }
    } catch (err) {
      setError("Erreur de connexion au serveur");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Filtrer les plats
  const filteredPlats = plats.filter((plat) => {
    if (selectedCategory !== "all" && plat.category_id !== parseInt(selectedCategory)) {
      return false;
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        plat.nom.toLowerCase().includes(query) ||
        plat.description.toLowerCase().includes(query)
      );
    }
    return true;
  });

  // Grouper par catégorie
  const platsByCategory = categories
    .map((cat) => ({
      ...cat,
      plats: filteredPlats.filter((p) => p.category_id === cat.id),
    }))
    .filter((cat) => cat.plats.length > 0);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-spin">🍽️</div>
            <p className="text-gray-600">Chargement du menu...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <p className="text-red-600 text-xl mb-4">❌ {error}</p>
            <button
              onClick={loadMenuData}
              className="bg-[#1a5f3f] text-white px-6 py-2 rounded-lg hover:bg-[#155537]"
            >
              Réessayer
            </button>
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
      <section className="relative bg-[#1a5f3f] text-white pt-32 pb-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-4">🍽️</div>
          <h1 className="text-5xl font-bold mb-4">Notre Menu</h1>
          <p className="text-xl text-gray-100">
            Découvrez notre sélection de plats tunisiens authentiques
          </p>
        </div>
      </section>

      {/* Filter and Search Section */}
      <section className="bg-white shadow-md sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-3 mb-6 justify-center">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-6 py-2.5 rounded-full transition-all duration-200 ${
                selectedCategory === "all"
                  ? "bg-[#1a5f3f] text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Tous
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id.toString())}
                className={`px-6 py-2.5 rounded-full transition-all duration-200 ${
                  selectedCategory === category.id.toString()
                    ? "bg-[#1a5f3f] text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Rechercher des plats..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a5f3f] focus:border-transparent shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Menu Items Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPlats.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Aucun plat trouvé correspondant à votre recherche.</p>
            </div>
          ) : (
            <>
              {platsByCategory.map((category) => (
                <div key={category.id} className="mb-12">
                  <h2 className="text-2xl font-bold text-[#1a5f3f] mb-6 border-b-2 border-[#1a5f3f] pb-2">
                    {category.name}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {category.plats.map((plat) => (
                      <div
                        key={plat.id}
                        className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
                      >
                        <div className="relative h-64 overflow-hidden">
                          <ImageWithFallback
                            src={plat.image_url || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500"}
                            alt={plat.nom}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                          <div className="absolute bottom-3 left-3 bg-black/60 text-white px-2 py-1 rounded-lg text-xs flex items-center gap-1">
                            <Clock size={14} />
                            <span>{plat.prep_time} min</span>
                          </div>
                        </div>
                        <div className="p-6">
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">
                            {plat.nom}
                          </h3>
                          <p className="text-gray-600 mb-4 text-sm line-clamp-2">
                            {plat.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-2xl font-bold text-[#1a5f3f]">
                              {plat.prix} DT
                            </span>
                            <button className="bg-[#1a5f3f] text-white p-3 rounded-full hover:bg-[#155537] transition-colors duration-200 shadow-md hover:shadow-lg">
                              <ShoppingCart size={20} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}