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
    name: "Margherita Pizza",
    price: "$16.99",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1680405620826-83b0f0f61b28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwcGl6emElMjBtYXJnaGVyaXRhfGVufDF8fHx8MTc3MjUyNDA3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    name: "Pasta Carbonara",
    price: "$18.99",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1627207644206-a2040d60ecad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGNhcmJvbmFyYSUyMGRpc2h8ZW58MXx8fHwxNzcyNTUzMjE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    name: "Grilled Salmon",
    price: "$24.99",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1557499305-0af888c3d8ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc2FsbW9uJTIwcGxhdGV8ZW58MXx8fHwxNzcyNTQzMTkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 4,
    name: "Chocolate Cake",
    price: "$8.99",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1736840334919-aac2d5af73e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBkZXNzZXJ0JTIwY2FrZXxlbnwxfHx8fDE3NzI0NzA5Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    comment: "The best Italian food I've ever had! The atmosphere is amazing and the service is impeccable.",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    comment: "Absolutely wonderful experience. Every dish was perfectly prepared and beautifully presented.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emma Davis",
    comment: "A hidden gem! The pasta carbonara is to die for. Will definitely be coming back.",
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
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Welcome to Savoria
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Where Every Meal is a Masterpiece
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu"
              className="bg-[#2d5016] text-white px-8 py-4 rounded-full hover:bg-[#234012] transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              Order Now
            </Link>
            <Link
              to="/reservation"
              className="bg-[#f5e6d3] text-[#2d5016] px-8 py-4 rounded-full hover:bg-white transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              Book a Table
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Featured Dishes
            </h2>
            <p className="text-gray-600 text-lg">
              Discover our chef's special selections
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
                    <span className="text-2xl font-bold text-[#2d5016]">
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
              className="inline-block bg-[#2d5016] text-white px-8 py-3 rounded-full hover:bg-[#234012] transition-colors duration-200"
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-[#f5e6d3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-gray-700 text-lg mb-4">
                At Savoria, we believe that dining is more than just eating—it's
                an experience. Since 2015, we've been dedicated to crafting
                exceptional dishes using only the finest, locally-sourced
                ingredients.
              </p>
              <p className="text-gray-700 text-lg mb-6">
                Our talented chefs combine traditional techniques with modern
                innovation to create a menu that celebrates flavor, quality, and
                creativity. Every dish tells a story, and we're honored to share
                ours with you.
              </p>
              <Link
                to="/menu"
                className="inline-block bg-[#2d5016] text-white px-8 py-3 rounded-full hover:bg-[#234012] transition-colors duration-200"
              >
                Discover More
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1768697358705-c1b60333da35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcmVzdGF1cmFudCUyMGludGVyaW9yfGVufDF8fHx8MTc3MjUzMDkxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Restaurant interior"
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
              What Our Guests Say
            </h2>
            <p className="text-gray-600 text-lg">
              Don't just take our word for it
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