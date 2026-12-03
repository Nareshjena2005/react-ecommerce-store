import React from 'react'
import { Footprints, Target, Heart, ShieldCheck, Truck, RefreshCcw } from 'lucide-react'

const AboutPage = () => {
  return (
    <div className="bg-white">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-24 text-center text-white">
        <div className="relative z-10 mx-auto max-w-3xl">
          <Footprints className="mx-auto mb-6 h-16 w-16 text-white/80" />
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Our Story
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-orange-50 sm:text-xl">
            We believe that the right pair of shoes doesn't just complete your outfit—it empowers your step. Welcome to Jaggi Footwear.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        
        {/* 2. STORY SECTION */}
        <section className="mb-24 grid items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Crafting Comfort Since 2018
            </h2>
            <div className="mb-6 h-1.5 w-20 rounded-full bg-orange-500"></div>
            <p className="mb-4 text-lg leading-relaxed text-gray-600">
              What started as a small family-owned shop in Jalandhar has grown into a trusted destination for footwear lovers across the country. 
            </p>
            <p className="mb-6 text-lg leading-relaxed text-gray-600">
              We blend traditional craftsmanship with modern trends, ensuring that every shoe we sell offers unmatched durability, style, and all-day comfort. Whether you're hitting the gym, going to the office, or stepping out for a casual evening, we have the perfect fit for you.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-500">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-800">Our Mission</h4>
                <p className="text-sm text-gray-500">To provide premium footwear that doesn't break the bank.</p>
              </div>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="relative">
            <div className="absolute inset-0 -translate-x-4 -translate-y-4 rounded-3xl bg-orange-200"></div>
            <img
              src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop"
              alt="Shoe craftsmanship"
              className="relative z-10 h-[450px] w-full rounded-3xl object-cover shadow-xl"
            />
          </div>
        </section>

        {/* 3. WHY CHOOSE US (FEATURES) */}
        <section className="mb-24">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Why Choose Us?</h2>
            <p className="mt-4 text-gray-500">We go the extra mile to ensure you get the best experience.</p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Feature 1 */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition hover:shadow-md">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <h3 className="mb-2 font-bold text-gray-800">Premium Quality</h3>
              <p className="text-sm text-gray-500">Crafted with the finest materials for maximum durability.</p>
            </div>
            
            {/* Feature 2 */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition hover:shadow-md">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                <Truck className="h-7 w-7" />
              </div>
              <h3 className="mb-2 font-bold text-gray-800">Fast Delivery</h3>
              <p className="text-sm text-gray-500">Free shipping on all orders over $50 across India.</p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition hover:shadow-md">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                <Heart className="h-7 w-7" />
              </div>
              <h3 className="mb-2 font-bold text-gray-800">Made with Love</h3>
              <p className="text-sm text-gray-500">Designed with care to ensure ultimate comfort for your feet.</p>
            </div>

            {/* Feature 4 */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition hover:shadow-md">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                <RefreshCcw className="h-7 w-7" />
              </div>
              <h3 className="mb-2 font-bold text-gray-800">Easy Returns</h3>
              <p className="text-sm text-gray-500">Not the right fit? Return it within 7 days, no questions asked.</p>
            </div>
          </div>
        </section>

        {/* 4. CALL TO ACTION */}
        <section className="overflow-hidden rounded-3xl bg-gray-900 px-6 py-16 text-center shadow-2xl sm:px-12">
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            Ready to find your perfect pair?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-400">
            Explore our latest collection and step into comfort today.
          </p>
          <button className="rounded-full bg-orange-500 px-8 py-3.5 text-base font-bold text-white shadow-lg transition hover:scale-105 hover:bg-orange-600 active:scale-95">
            Shop the Collection
          </button>
        </section>

      </div>
    </div>
  )
}

export default AboutPage