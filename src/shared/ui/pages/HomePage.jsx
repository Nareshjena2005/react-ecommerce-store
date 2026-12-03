import React from 'react'
import { MapPin, Clock, Phone, Footprints, ShieldCheck, Heart, Sparkles } from 'lucide-react'
import { NavLink } from 'react-router-dom';

const HomePage = () => {
  // You can replace this with dynamic data later: const { user } = useSelector(...)
  const username = "Jaggi"; 

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      
      {/* 1. WELCOME HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-20 text-center text-white sm:py-24">
        <div className="relative z-10 mx-auto max-w-3xl">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold tracking-wide backdrop-blur-sm">
            <Sparkles className="h-4 w-4" /> Jaggi Footwear
          </span>
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Step Into Style & Comfort
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-orange-50 sm:text-xl">
            Discover the perfect blend of premium quality, modern design, and unmatched comfort. Your journey to the perfect pair starts here.
          </p>
          <NavLink 
          to={"/main/product"}
          className="rounded-full bg-white px-8 py-3.5 text-base font-bold text-orange-500 shadow-xl transition hover:scale-105 hover:bg-gray-50 active:scale-95">
            Shop the Collection
          </NavLink>
        </div>
        
        {/* Decorative background circles */}
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl"></div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* 🌟 NEW: PERSONALIZED WELCOME BANNER 🌟 */}
        <div className="relative z-20 -mt-8 mb-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-md sm:flex-row sm:p-8">
          <div className="flex items-center gap-4">
            {/* User Avatar Circle */}
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xl font-bold text-orange-500">
              {username.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">
                Welcome back, {username}!
              </h2>
              <p className="text-sm text-gray-500">
                We're glad to see you. Ready to find your next favorite pair?
              </p>
            </div>
          </div>
          <button className="w-full rounded-full border-2 border-orange-500 px-6 py-2 text-sm font-bold text-orange-500 transition hover:bg-orange-50 sm:w-auto">
            View My Orders
          </button>
        </div>

        {/* 2. SHOP HISTORY SECTION */}
        <section className="py-8 sm:py-12">
          <div className="grid items-center gap-12 md:grid-cols-2">
            
            {/* Text Content */}
            <div>
              <h2 className="mb-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Our History & Heritage
              </h2>
              <div className="h-1.5 w-20 rounded-full bg-orange-500 mb-6"></div>
              
              <p className="mb-4 text-lg text-gray-600 leading-relaxed">
                Founded with a simple vision, <strong className="text-gray-900">Jaggi Footwear</strong> began as a small family-owned shop with a passion for delivering high-quality shoes to our local community. 
              </p>
              <p className="mb-6 text-lg text-gray-600 leading-relaxed">
                Over the years, we have grown into a trusted destination for footwear lovers, blending traditional craftsmanship with modern trends. We believe that the right pair of shoes doesn't just complete your outfit—it empowers your step.
              </p>

              {/* Feature Badges */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm border border-gray-100">
                  <ShieldCheck className="h-8 w-8 text-orange-500" />
                  <div>
                    <h4 className="font-bold text-gray-800">Premium Quality</h4>
                    <p className="text-xs text-gray-500">Durable materials</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm border border-gray-100">
                  <Heart className="h-8 w-8 text-orange-500" />
                  <div>
                    <h4 className="font-bold text-gray-800">Made with Love</h4>
                    <p className="text-xs text-gray-500">Crafted for comfort</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Image Placeholder */}
            <div className="relative">
              <div className="absolute inset-0 -translate-x-4 -translate-y-4 rounded-3xl bg-orange-200"></div>
              <img
                src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop"
                alt="Crafting Shoes"
                className="relative z-10 h-[400px] w-full rounded-3xl object-cover shadow-lg"
              />
            </div>
          </div>
        </section>

        {/* 3. LOCATION SECTION */}
        <section className="py-10">
          <div className="overflow-hidden rounded-3xl bg-gray-900 shadow-2xl flex flex-col md:flex-row">
            
            {/* Location Details */}
            <div className="flex flex-col justify-center p-8 md:w-1/2 sm:p-12 lg:p-16">
              <span className="mb-2 flex items-center gap-2 text-sm font-bold tracking-widest text-orange-400 uppercase">
                <MapPin className="h-4 w-4" /> Visit Our Store
              </span>
              <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
                Come Try Them On
              </h2>
              <p className="mb-8 text-gray-400">
                Experience the comfort in person. Visit our flagship store to explore our latest collection and get expert fitting advice.
              </p>

              <div className="space-y-4 text-gray-300">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 text-orange-500 shrink-0" />
                  <div>
                    <p className="font-semibold text-white">Jaggi Footwear</p>
                    <p>Gallino 6, Jalandhar</p>
                    <p>Punjab, India</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Clock className="h-5 w-5 text-orange-500 shrink-0" />
                  <p>Open Daily: 10:00 AM – 9:00 PM</p>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="h-5 w-5 text-orange-500 shrink-0" />
                  <p>+91 98765 43210</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder Image */}
            <div className="relative h-64 md:h-auto md:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop"
                alt="Store Location Map"
                className="absolute inset-0 h-full w-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent md:bg-gradient-to-r md:from-gray-900 md:to-transparent"></div>
              
              {/* Pin Drop visual */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-white shadow-xl animate-bounce">
                  <Footprints className="h-8 w-8" />
                </div>
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  )
}

export default HomePage