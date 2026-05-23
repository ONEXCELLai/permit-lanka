// app/vehicles/page.tsx
"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { permitVehicles } from '@/data/permit-vehicles';

export default function Vehicles() {
  const [typeFilter, setTypeFilter] = useState('All');

  // Filter Logic
  const filteredVehicles = permitVehicles.filter(car => {
    if (typeFilter === 'All') return true;
    return car.type === typeFilter;
  });

  return (
    <div className="pt-32 pb-24 bg-permit-light min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-permit-accent tracking-[0.2em] uppercase text-xs mb-2 font-bold">
            Eligible Vehicles
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-heading font-bold text-permit-navy">
            Permit Vehicle Selection
          </motion.h1>
          <div className="w-16 h-1 bg-permit-accent mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Filter Section */}
        <div className="flex flex-col md:flex-row gap-6 justify-center mb-16">
          {['All', 'SUV', 'Sedan', 'Electric (EV)'].map((type) => (
            <button
              key={type}
              onClick={() => setTypeFilter(type)}
              className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 border ${
                typeFilter === type 
                  ? 'bg-permit-navy text-white border-permit-navy shadow-md' 
                  : 'bg-white text-gray-600 border-permit-silver hover:border-permit-accent hover:text-permit-accent'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredVehicles.map((car, index) => (
            <motion.div 
              key={car.id}
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl border border-permit-silver overflow-hidden hover:shadow-xl transition-shadow flex flex-col"
            >
              {/* Image Click goes to Details */}
              <Link href={`/vehicles/${car.id}`} className="relative w-full h-60 block cursor-pointer group">
                <Image src={car.image} alt={car.model} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute top-4 right-4 bg-permit-accent text-white px-3 py-1 text-xs font-bold rounded-full shadow-md z-10">
                  {car.permitCategory}
                </div>
              </Link>
              
              <div className="p-6 flex flex-col grow">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-sm text-gray-500 font-medium mb-1">{car.brand}</p>
                    <h3 className="text-xl font-heading font-bold text-permit-navy hover:text-permit-accent transition-colors">
                      <Link href={`/vehicles/${car.id}`}>{car.model}</Link>
                    </h3>
                  </div>
                </div>
                
                <p className="text-permit-accent font-semibold mb-4 text-sm">{car.cifValue}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-2">{car.desc}</p>
                
                <div className="grid grid-cols-2 gap-4 text-xs text-gray-500 mb-6 bg-permit-light p-4 rounded-lg mt-auto">
                  <div className="flex flex-col gap-1">
                    <span className="uppercase tracking-wider font-semibold text-gray-400">Engine</span>
                    <span className="font-medium text-permit-dark">{car.engine}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="uppercase tracking-wider font-semibold text-gray-400">Fuel</span>
                    <span className="font-medium text-permit-dark">{car.fuelType}</span>
                  </div>
                </div>
                
                {/* Button Click goes to Details */}
                <Link href={`/vehicles/${car.id}`} className="block text-center w-full bg-white border-2 border-permit-navy text-permit-navy hover:bg-permit-navy hover:text-white transition-colors py-3 rounded-lg font-semibold text-sm">
                  View Permit Details
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Banner */}
        <div className="mt-20 bg-permit-navy rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-permit-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl font-heading font-bold text-white mb-4">Need Help Choosing?</h2>
            <p className="text-blue-100 mb-8 leading-relaxed">
              Our experts can help you match your permit allowance with the perfect vehicle, handling all L/C (Letter of Credit) calculations and customs documentation.
            </p>
            <Link href="/contact" className="inline-block bg-permit-accent hover:bg-permit-accenthover text-white font-semibold py-3 px-8 rounded-lg transition-colors shadow-lg shadow-blue-500/30">
              Speak to a Permit Specialist
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}