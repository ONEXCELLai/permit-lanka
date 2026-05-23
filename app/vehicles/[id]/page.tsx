// app/vehicles/[id]/page.tsx
"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { permitVehicles } from '@/data/permit-vehicles';

export default function VehicleDetails() {
  const params = useParams();
  const carId = params.id as string;
  
  const car = permitVehicles.find(c => c.id === carId);
  const [activeImage, setActiveImage] = useState(car?.gallery[0] || car?.image || "");

  if (!car) {
    return <div className="pt-40 text-center font-bold text-permit-navy h-screen">Vehicle not found.</div>;
  }

  return (
    <div className="pt-32 pb-24 bg-permit-light min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Back Navigation */}
        <Link href="/vehicles" className="text-gray-500 hover:text-permit-accent transition-colors mb-8 inline-flex items-center gap-2 uppercase tracking-wide text-xs font-bold">
          <i className="fa-solid fa-arrow-left"></i> Back to Eligible Vehicles
        </Link>
        
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 lg:gap-16 bg-white p-6 md:p-10 rounded-2xl border border-permit-silver shadow-xl">
          
          {/* Left Column: Image Gallery */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            {/* Main Active Image */}
            <div className="w-full h-80 md:h-[450px] relative rounded-xl overflow-hidden mb-4 border border-permit-silver shadow-sm">
              <Image src={activeImage || ""} alt={car.model} fill className="object-cover" priority />
            </div>
            
            {/* Thumbnails */}
            <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
              {car.gallery.map((img, idx) => (
                <div 
                  key={idx} 
                  onClick={() => setActiveImage(img)}
                  className={`relative w-28 h-20 shrink-0 rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${activeImage === img ? 'border-permit-accent shadow-md' : 'border-transparent opacity-70 hover:opacity-100'}`}
                >
                  <Image src={img} alt={`${car.model} view ${idx + 1}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Corporate Details */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="flex flex-col justify-center">
            
            <div className="flex gap-3 mb-4">
              <span className="bg-permit-navy text-white px-3 py-1 text-xs font-bold rounded-md uppercase tracking-wider">
                {car.year}
              </span>
              <span className="bg-blue-100 text-permit-accent px-3 py-1 text-xs font-bold rounded-md border border-blue-200">
                {car.permitCategory}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-heading font-bold text-permit-navy mb-2">{car.model}</h1>
            <p className="text-xl font-medium text-gray-500 mb-6">{car.brand} • {car.type}</p>
            
            <div className="bg-permit-light border border-permit-silver p-5 rounded-xl mb-8">
              <p className="text-sm text-gray-500 uppercase tracking-widest font-semibold mb-1">Estimated Value</p>
              <p className="text-3xl font-bold text-permit-accent">{car.cifValue}</p>
              <p className="text-xs text-gray-400 mt-2">* Final duty concessions will be calculated based on this CIF value.</p>
            </div>
            
            <p className="text-gray-600 leading-relaxed mb-10 text-lg">
              {car.desc}
            </p>

            {/* Specifications Grid */}
            <div className="grid grid-cols-2 gap-y-6 gap-x-8 py-6 border-t border-b border-permit-silver mb-10">
              <div>
                <span className="flex items-center gap-2 text-xs uppercase tracking-widest text-gray-500 font-bold mb-1">
                  <i className="fa-solid fa-gears text-permit-accent"></i> Engine
                </span>
                <span className="text-sm text-permit-navy font-semibold">{car.engine}</span>
              </div>
              <div>
                <span className="flex items-center gap-2 text-xs uppercase tracking-widest text-gray-500 font-bold mb-1">
                  <i className="fa-solid fa-gas-pump text-permit-accent"></i> Fuel Type
                </span>
                <span className="text-sm text-permit-navy font-semibold">{car.fuelType}</span>
              </div>
              <div>
                <span className="flex items-center gap-2 text-xs uppercase tracking-widest text-gray-500 font-bold mb-1">
                  <i className="fa-solid fa-code-branch text-permit-accent"></i> Transmission
                </span>
                <span className="text-sm text-permit-navy font-semibold">{car.transmission}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="bg-permit-accent text-white px-8 py-4 font-bold tracking-wide rounded-lg hover:bg-permit-accenthover transition-colors shadow-lg shadow-blue-500/30 text-center flex-1">
                Request L/C Calculation
              </Link>
            </div>
            
          </motion.div>
        </div>
      </div>
    </div>
  );
}