"use client";
import React from "react";
import { motion } from "framer-motion";

// ANIMATION PRESETS
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 1 } }
};

export default function RyvonSite() {
  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden">

      {/* HEADER — floating, smooth, luxury */}
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full px-10 py-6 flex justify-between items-center z-50 bg-black/40 backdrop-blur-2xl border-b border-white/10"
      >
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="text-3xl font-bold tracking-tight"
        >
          RYVON
        </motion.h1>

        <nav className="space-x-10 text-lg hidden md:flex">
          {['Gadgets','Gaming','LED','Merch','Contact'].map((item) => (
            <motion.a
              key={item}
              whileHover={{ opacity: 0.4 }}
              transition={{ duration: 0.2 }}
              href={`#${item.toLowerCase()}`}
              className="transition cursor-pointer"
            >
              {item}
            </motion.a>
          ))}
        </nav>
      </motion.header>


      {/* FULLSCREEN PARALLAX HERO — identical F1 style */}
      <section className="relative w-full h-screen overflow-hidden select-none">
        <motion.video
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.45 }}
          transition={{ duration: 2, ease: "easeOut" }}
          autoPlay
          muted
          loop
          className="absolute w-full h-full object-cover"
          src="https://cdn.pixabay.com/vimeo/458650730/gadgets-61217.mp4"
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.h2
            {...fadeUp}
            className="text-7xl font-extrabold tracking-tight drop-shadow-2xl"
          >
            Ryvon
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-2xl mt-6 text-white/80 max-w-2xl"
          >
            Premium Amazon selections.
          </motion.p>
        </div>
      </section>


      {/* PARALLAX DIVIDERS */}
      <div className="w-full h-48 bg-gradient-to-b from-black to-transparent" />


      {/* FEATURED SLIDER — luxury glossy card scroll */}
      <section className="px-10 py-24">
        <h3 className="text-5xl font-semibold mb-16 tracking-tight">Tendances</h3>

        <motion.div
          {...fade}
          className="flex gap-10 overflow-x-auto pb-4 snap-x snap-mandatory"
        >
          {[1,2,3,4,5].map((item) => (
            <motion.div
              key={item}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.3 }}
              className="min-w-[340px] h-[420px] bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 snap-start shadow-xl hover:shadow-2xl"
            >
              <div className="h-52 w-full bg-white/10 rounded-2xl mb-6" />
              <h4 className="text-3xl font-semibold mb-3">Produit {item}</h4>
              <p className="text-white/70 text-lg">Un produit ultra populaire, très recherché.</p>
            </motion.div>
          ))}
        </motion.div>
      </section>


      {/* MAIN SECTIONS with diagonal motion — like F1 site */}
      {[
        { id: "gadgets", title: "Top Gadgets 2025" },
        { id: "gaming", title: "Accessoires Gaming" },
        { id: "led", title: "LED & Setup" }
      ].map((section, index) => (
        <section
          id={section.id}
          key={section.id}
          className={`px-10 py-24 ${index % 2 === 1 ? 'bg-white/5 backdrop-blur-xl border-y border-white/10' : ''}`}
        >
          <h3 className="text-5xl font-semibold mb-16 tracking-tight">{section.title}</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-14">
            {[1,2,3].map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="bg-white/5 rounded-3xl border border-white/10 p-8 shadow-xl backdrop-blur-xl hover:scale-[1.03] hover:shadow-2xl transition-transform"
              >
                <div className="h-56 w-full bg-white/10 rounded-2xl mb-6" />
                <h4 className="text-3xl font-semibold mb-2">{section.title} {item}</h4>
                <p className="text-white/70 mb-6 text-lg">Sélection premium, testée et approuvée.</p>
                <button className="px-6 py-3 bg-white text-black rounded-xl font-semibold hover:bg-gray-200 transition">Voir</button>
              </motion.div>
            ))}
          </div>
        </section>
      ))}


      {/* MERCH — F1 style product cards */}
      <section id="merch" className="px-10 py-24 bg-white/5 backdrop-blur-xl border-y border-white/10">
        <h3 className="text-5xl font-semibold mb-16 tracking-tight">Merch Officiel</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14">
          {["Hoodie Black Edition","Casquette Minimal","T-shirt Premium"].map((item) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              whileHover={{ scale: 1.03 }}
              className="bg-white/5 rounded-3xl border border-white/10 p-8 shadow-xl backdrop-blur-xl"
            >
              <div className="h-56 w-full bg-white/10 rounded-2xl mb-6" />
              <h4 className="text-3xl font-semibold mb-2">{item}</h4>
              <p className="text-white/70 mb-6 text-lg">Collection premium inspirée du style LN4.</p>
              <button className="px-6 py-3 bg-white text-black rounded-xl font-semibold hover:bg-gray-200 transition">Voir produit</button>
            </motion.div>
          ))}
        </div>
      </section>


      {/* FOOTER — ultra clean */}
      <footer id="contact" className="px-10 py-20 text-center bg-black border-t border-white/10">
        <motion.h4 {...fadeUp} className="text-3xl font-semibold mb-6">Contact</motion.h4>
        <motion.p {...fade} className="text-white/60 text-lg">ryvon.contact@gmail.com</motion.p>
        <p className="text-white/20 mt-10 text-sm">© 2025 Ryvon — All rights reserved.</p>
      </footer>
    </div>
  );
}
