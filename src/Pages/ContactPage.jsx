
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  ArrowRight
} from 'lucide-react';

import Footer from "../components/Footer";

const ContactPage = () => {
  const [formState, setFormState] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('sending');
    setTimeout(() => setFormState('success'), 2000);
  };

  return (
    <div className="bg-[#F5F2ED] dark:bg-[#0a0a0a] transition-colors duration-700 font-sans text-stone-900 dark:text-stone-100 selection:bg-orange-600 selection:text-white min-h-screen overflow-hidden">

      {/* --- SECTION 1: CINEMATIC COVER HERO --- */}
      <header className="relative h-screen min-h-[750px] flex items-end pb-32 overflow-hidden bg-zinc-900">

        <div className="absolute inset-0 z-0">

          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 15, ease: "linear" }}
            className="w-full h-full object-cover"
            alt="Studio Contact Foundation"
          />

          <div className="absolute inset-0 bg-stone-950/40 mix-blend-multiply" />

          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />

        </div>

        <div className="max-w-[1400px] mx-auto w-full px-6 md:px-12 relative z-10">

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >

            <div className="flex items-center gap-6 mb-12">

              <span className="w-16 h-[1px] bg-orange-600"></span>

              <p className="text-[10px] uppercase tracking-[0.5em] font-black text-white/80">
                Collaborative Dialogue
              </p>

            </div>

            <h1 className="text-[14vw] md:text-[8rem] lg:text-[11rem] font-serif leading-[0.8] tracking-tighter mb-12 text-white">

              Initiate the <br />

              <span className="italic text-stone-400 font-light">
                Conversation.
              </span>

            </h1>

            <p className="text-xl md:text-3xl font-serif text-stone-300 leading-tight max-w-3xl italic">
              "Every built legacy begins with a single moment of shared intent. Let's define your spatial future."
            </p>

          </motion.div>

        </div>

      </header>


      {/* --- SECTION 2: CONTACT FORM --- */}
      <section className="py-40 px-6 md:px-12 relative">

        {/* Decorative Background Number */}
        <div className="absolute top-20 right-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]">

          <span className="text-[25vw] font-serif leading-none">
            01
          </span>

        </div>


        {/* Centered Full Width Form */}
        <div className="max-w-[1000px] mx-auto relative z-10">

          <div className="w-full">

            <div className="bg-white dark:bg-[#111] p-10 md:p-20 rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border border-stone-100 dark:border-white/5 relative overflow-hidden">

              <h2 className="text-5xl md:text-7xl font-serif mb-16 leading-tight">

                Tell us about <br />

                <span className="italic text-stone-400">
                  the vision.
                </span>

              </h2>


              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-12">

                {/* Name and Email */}
                <div className="grid md:grid-cols-2 gap-12">

                  <div className="group relative">

                    <label className="text-[10px] uppercase tracking-widest font-black text-stone-400 group-focus-within:text-orange-600 transition-colors">
                      Full Name
                    </label>

                    <input
                      type="text"
                      required
                      className="w-full bg-transparent border-b border-stone-200 dark:border-stone-800 py-6 outline-none focus:border-orange-600 transition-colors font-serif text-2xl"
                      placeholder="A. Architect"
                    />

                  </div>


                  <div className="group relative">

                    <label className="text-[10px] uppercase tracking-widest font-black text-stone-400 group-focus-within:text-orange-600 transition-colors">
                      Email Address
                    </label>

                    <input
                      type="email"
                      required
                      className="w-full bg-transparent border-b border-stone-200 dark:border-stone-800 py-6 outline-none focus:border-orange-600 transition-colors font-serif text-2xl"
                      placeholder="contact@domain.com"
                    />

                  </div>

                </div>


                {/* Inquiry Focus */}
                <div className="group relative">

                  <label className="text-[10px] uppercase tracking-widest font-black text-stone-400 group-focus-within:text-orange-600 transition-colors">
                    Inquiry Focus
                  </label>

                  <select className="w-full bg-transparent border-b border-stone-200 dark:border-stone-800 py-6 outline-none focus:border-orange-600 transition-colors font-serif text-2xl appearance-none cursor-pointer">

                    <option>Residential Sanctuary</option>

                    <option>Institutional Design</option>

                    <option>Sustainable Consulting</option>

                    <option>Press & Exhibition</option>

                  </select>

                </div>


                {/* Message */}
                <div className="group relative">

                  <label className="text-[10px] uppercase tracking-widest font-black text-stone-400 group-focus-within:text-orange-600 transition-colors">
                    Your Message
                  </label>

                  <textarea
                    rows="4"
                    required
                    className="w-full bg-transparent border-b border-stone-200 dark:border-stone-800 py-6 outline-none focus:border-orange-600 transition-colors font-serif text-2xl resize-none"
                    placeholder="Briefly describe the site and scope..."
                  />

                </div>


                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={formState !== 'idle'}
                  className="group/btn relative w-full md:w-auto px-16 py-8 bg-stone-900 dark:bg-stone-100 text-stone-100 dark:text-stone-900 rounded-full font-black uppercase text-xs tracking-widest overflow-hidden transition-all disabled:opacity-50"
                >

                  <span className="relative z-10 flex items-center justify-center gap-6">

                    {formState === 'idle' && (
                      <>
                        Transmitting Intent

                        <ArrowRight
                          size={20}
                          className="text-orange-600 group-hover/btn:translate-x-2 transition-transform"
                        />
                      </>
                    )}

                    {formState === 'sending' && "Processing..."}

                    {formState === 'success' && "Sent"}

                  </span>

                  <div className="absolute inset-0 bg-orange-600 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />

                </button>

              </form>


              {/* Success Overlay */}
              <AnimatePresence>

                {formState === 'success' && (

                  <motion.div
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-orange-600 flex flex-col items-center justify-center text-white text-center p-12 z-20"
                  >

                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="w-24 h-24 rounded-full border-2 border-white flex items-center justify-center mb-10"
                    >

                      <MessageSquare size={40} />

                    </motion.div>


                    <h3 className="text-5xl md:text-7xl font-serif mb-6 tracking-tighter leading-none">
                      Inquiry <br /> Logged.
                    </h3>


                    <p className="text-white/80 text-lg max-w-xs mb-12 font-serif italic">
                      We will respond within 48 studio hours.
                    </p>


                    <button
                      onClick={() => setFormState('idle')}
                      className="group flex items-center gap-4 text-[10px] uppercase tracking-widest font-black border border-white/30 px-8 py-4 rounded-full hover:bg-white hover:text-orange-600 transition-all"
                    >
                      Log another inquiry
                    </button>

                  </motion.div>

                )}

              </AnimatePresence>

            </div>

          </div>

        </div>

      </section>


      {/* --- SECTION 3: GLOBAL FOOTPRINT ---
      <section className="py-40 px-6 md:px-12 bg-white dark:bg-stone-900/10">
        ...
      </section>
      */}


      {/* --- SECTION 4: CUSTOM FOOTER COMPONENT --- */}
      <Footer />


    </div>
  );
};

export default ContactPage;
