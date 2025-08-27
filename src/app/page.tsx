import Image from "next/image";
import { Play, ArrowRight, Star, ShoppingBag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section with Video */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/videos/Nke-hero-video.mp4" type="video/mp4" />
            {/* Fallback image if video doesn't load */}
            <Image
              src="/hero-fallback.jpg"
              alt="Nike Hero"
              fill
              className="object-cover"
              priority
            />
          </video>
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            JUST DO IT
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Discover the latest in athletic performance and street style. From
            the court to the street, we've got you covered.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
              Shop Now
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2">
              <Play className="w-5 h-5" />
              Watch Story
            </button>
          </div>
        </div>
      </section>

      {/* Seasonal Campaigns */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Seasonal Collections
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Stay ahead of the game with our latest seasonal drops
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Summer Collection */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-400 to-pink-500">
              <div className="aspect-[4/5] relative flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-pink-500" />
                <div className="relative z-10 text-center text-white p-6">
                  <h3 className="text-2xl font-bold mb-2">Summer Vibes</h3>
                  <p className="text-lg mb-4">Lightweight performance gear</p>
                  <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                    Explore
                  </button>
                </div>
              </div>
            </div>

            {/* Fall Collection */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-600 to-red-700">
              <div className="aspect-[4/5] relative flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-600 to-red-700" />
                <div className="relative z-10 text-center text-white p-6">
                  <h3 className="text-2xl font-bold mb-2">Fall Forward</h3>
                  <p className="text-lg mb-4">Layered comfort & style</p>
                  <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                    Explore
                  </button>
                </div>
              </div>
            </div>

            {/* Winter Collection */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-purple-700">
              <div className="aspect-[4/5] relative flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-700" />
                <div className="relative z-10 text-center text-white p-6">
                  <h3 className="text-2xl font-bold mb-2">Winter Warriors</h3>
                  <p className="text-lg mb-4">Insulated performance wear</p>
                  <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                    Explore
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Featured Collections
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our most popular categories and latest innovations
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Running Collection */}
            <div className="group">
              <div className="relative overflow-hidden rounded-2xl mb-6 bg-gradient-to-br from-green-400 to-blue-500">
                <div className="h-[400px] flex items-center justify-center">
                  <div className="text-center text-white p-6">
                    <h3 className="text-3xl font-bold mb-4">Running Collection</h3>
                    <p className="text-lg mb-4">Break your personal records</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-black">
                  New
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-3xl font-bold text-gray-900 mb-3">
                  Running
                </h3>
                <p className="text-gray-600 mb-6 text-lg">
                  Break your personal records with our latest running technology
                </p>
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="ml-2 text-sm text-gray-600">
                      (2.4k reviews)
                    </span>
                  </div>
                </div>
                <button className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 mx-auto">
                  <ShoppingBag className="w-5 h-5" />
                  Shop Running
                </button>
              </div>
            </div>

            {/* Basketball Collection */}
            <div className="group">
              <div className="relative overflow-hidden rounded-2xl mb-6 bg-gradient-to-br from-red-500 to-orange-600">
                <div className="h-[400px] flex items-center justify-center">
                  <div className="text-center text-white p-6">
                    <h3 className="text-3xl font-bold mb-4">Basketball Collection</h3>
                    <p className="text-lg mb-4">Dominate the court</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Hot
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-3xl font-bold text-gray-900 mb-3">
                  Basketball
                </h3>
                <p className="text-gray-600 mb-6 text-lg">
                  Dominate the court with pro-level basketball gear
                </p>
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="ml-2 text-sm text-gray-600">
                      (1.8k reviews)
                    </span>
                  </div>
                </div>
                <button className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 mx-auto">
                  <ShoppingBag className="w-5 h-5" />
                  Shop Basketball
                </button>
              </div>
            </div>
          </div>

          {/* Lifestyle Collection */}
          <div className="mt-16">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-gray-900 to-gray-700">
              <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
                <div className="p-12 lg:p-16 text-white">
                  <h3 className="text-4xl font-bold mb-6">Lifestyle</h3>
                  <p className="text-xl mb-8 text-gray-300">
                    Street style meets comfort. From classic sneakers to modern
                    athleisure, express yourself with our lifestyle collection.
                  </p>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span className="ml-2 text-sm text-gray-300">
                        (3.2k reviews)
                      </span>
                    </div>
                  </div>
                  <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                    <ShoppingBag className="w-5 h-5" />
                    Shop Lifestyle
                  </button>
                </div>
                <div className="relative h-[500px] lg:h-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                  <div className="text-center text-white p-6">
                    <h3 className="text-3xl font-bold mb-4">Lifestyle Collection</h3>
                    <p className="text-lg">Street style meets comfort</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-4 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Stay in the Loop</h2>
          <p className="text-xl text-gray-300 mb-8">
            Get early access to new releases, exclusive offers, and athlete
            stories
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
