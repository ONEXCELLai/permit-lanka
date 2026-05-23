"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-permit-light">
      
      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1920" 
            alt="Corporate Cars" 
            fill
            className="object-cover"
            priority
          />
          {/* Blue overlay for corporate look */}
          <div className="absolute inset-0 bg-permit-navy/70 mix-blend-multiply" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-block py-1 px-3 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-100 text-xs font-semibold tracking-wider uppercase mb-6"
          >
            A Sister Company of Chithrasumana Motors
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl font-heading font-bold text-white mb-6 leading-tight"
          >
            Unlock Your Dream Vehicle with <span className="text-permit-accent text-blue-400">Permit Lanka</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-200 font-light text-lg md:text-xl mb-10 max-w-2xl mx-auto"
          >
            Sri Lanka&apos;s most trusted partner for government vehicle permits. We handle the entire import process with 100% transparency.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link href="/vehicles" className="bg-permit-accent text-white px-8 py-4 font-semibold tracking-wide rounded-md hover:bg-permit-accenthover transition-colors shadow-lg shadow-blue-500/30">
              Browse Permit Vehicles
            </Link>
            <Link href="/process" className="bg-white text-permit-navy px-8 py-4 font-semibold tracking-wide rounded-md hover:bg-gray-100 transition-colors">
              How It Works
            </Link>
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-permit-navy">Why Choose Permit Lanka?</h2>
            <div className="w-20 h-1 bg-permit-accent mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: 'fa-shield-halved', title: 'Trusted Legacy', desc: 'Backed by Chithrasumana Motors, we bring over 20 years of direct import experience.' },
              { icon: 'fa-file-invoice-dollar', title: 'Hassle-Free Clearing', desc: 'From L/C opening to customs clearance, our team manages all permit documentation.' },
              { icon: 'fa-car-side', title: 'Verified Quality', desc: '100% genuine auction sheets provided. We only import vehicles of the highest grade.' }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.2 }}
                className="bg-permit-light p-8 rounded-xl border border-permit-silver hover:shadow-xl transition-shadow text-center"
              >
                <div className="w-16 h-16 mx-auto bg-blue-100 text-permit-accent rounded-full flex items-center justify-center text-2xl mb-6">
                  <i className={`fa-solid ${feature.icon}`}></i>
                </div>
                <h3 className="text-xl font-heading font-bold text-permit-navy mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}