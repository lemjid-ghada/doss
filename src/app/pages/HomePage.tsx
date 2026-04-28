import { Link } from "react-router";
import { Star, ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ScrollToTop } from "../components/ScrollToTop";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const featuredDishes = [
  {
    id: 1,
    name: "Brik Tunisien",
    price: "7.99 DT",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1592134004393-8580299fbb51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlrJTIwdHVuaXNpYW58ZW58MXx8fHwxNzcyNTcxNDUwfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    name: "Couscous Traditionnel",
    price: "12.99 DT",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VzY291cyUyMHdpdGglMjBtZWF0fGVufDF8fHx8MTc3MjU1ODAyN3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    name: "Méchoui Rôti",
    price: "14.99 DT",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1618857754843-f81f27e6ac38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2FzdCUyMGxhbWIlMjB0dW5pc2lhbiUyMHJvYXN0ZWR8ZW58MXx8fHwxNzcyNTcxNDQ5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 4,
    name: "Makroudh Miel",
    price: "4.99 DT",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWtyb3VkaCUyMGhvbmV5fGVufDF8fHx8MTc3MjU1ODAyN3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Ahmed Saïdi",
    comment: "La meilleure Brik que j'ai jamais mangée ! L'atmosphère est magnifique et le service impeccable.",
    rating: 5,
  },
  {
    id: 2,
    name: "Lea Martinez",
    comment: "Une expérience absolument merveilleuse. Chaque plat était parfaitement préparé et magnifiquement présenté.",
    rating: 5,
  },
  {
    id: 3,
    name: "Fatima Ben Salah",
    comment: "Un véritable joyau ! Le couscous tunisien est délicieux. Je reviendrai définitivement.",
    rating: 5,
  },
];

export function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center mt-20">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1643757343278-5d50309dfa44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwcmVzdGF1cmFudCUyMGZvb2QlMjBwbGF0ZXxlbnwxfHx8fDE3NzI0ODczNzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <div className="mb-6 text-7xl md:text-8xl animate-bounce">🍽️</div>
          <h1 className="text-5xl md:text-7xl font-bold mb-2">
            Benna Tounsiya
          </h1>
          <p className="text-2xl md:text-3xl mb-2 text-yellow-300 font-semibold">بنّة تونسية</p>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Saveurs Authentiques de la Tunisie
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu"
              className="bg-[#1a5f3f] text-white px-8 py-4 rounded-full hover:bg-[#155537] transition-all duration-200 transform hover:scale-105 shadow-lg font-semibold"
            >
              🍽️ Commander Maintenant
            </Link>
            <Link
              to="/reservation"
              className="bg-white text-[#1a5f3f] px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-200 transform hover:scale-105 shadow-lg font-semibold border-2 border-[#1a5f3f]"
            >
              📅 Réserver une Table
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nos Spécialités 🌿
            </h2>
            <p className="text-gray-600 text-lg">
              Découvrez les saveurs authentiques tunisiennes
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredDishes.map((dish) => (
              <div
                key={dish.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-64">
                  <ImageWithFallback
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {dish.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-[#1a5f3f]">
                      {dish.price}
                    </span>
                    <div className="flex items-center">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="text-gray-700">{dish.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/menu"
              className="inline-block bg-[#1a5f3f] text-white px-8 py-3 rounded-full hover:bg-[#155537] transition-colors duration-200 font-semibold"
            >
              👁️ Voir le Menu Complet
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gradient-to-br from-[#f5e6d3] to-[#ede0c9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                🏛️ Notre Histoire
              </h2>
              <p className="text-gray-700 text-lg mb-4">
                <strong>Benna Tounsiya</strong> est un restaurant authentique dédié à la gastronomie tunisienne. Depuis notre ouverture, nous célébrons les saveurs traditionnelles du cœur de la Tunisie avec passion et fierté.
              </p>
              <p className="text-gray-700 text-lg mb-4">
                Chaque plat est préparé avec des ingrédients frais et locaux, selon les recettes transmises de génération en génération par nos familles tunisiennes. Notre mission est de vous offrir une véritable expérience culinaire tunisienne.
              </p>
              <p className="text-gray-700 text-lg mb-6">
                Du Brik croustillant au Couscous parfumé, en passant par les pâtisseries sucrées, nous vous invitons à découvrir la richesse et l'hospitalité tunisienne à travers chaque bouchée.
              </p>
              <Link
                to="/menu"
                className="inline-block bg-[#1a5f3f] text-white px-8 py-3 rounded-full hover:bg-[#155537] transition-colors duration-200 font-semibold"
              >
                🍽️ Découvrez Nos Plats
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dW5pc2lhbiUyMHJlc3RhdXJhbnQlMjBpbnRlcmlvcnwwMDB8ZW58MXx8fHwxNzcyNTMwOTEyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Interior Benna Tounsiya"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ce Que Disent Nos Clients 😊
            </h2>
            <p className="text-gray-600 text-lg">
              Les avis authentiques de nos clients heureux
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-[#f5e6d3] p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "{testimonial.comment}"
                </p>
                <p className="font-semibold text-gray-900">
                  - {testimonial.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}