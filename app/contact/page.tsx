// app/contact/page.tsx
"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form submit animation logic
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      setTimeout(() => {
        setIsSubmitted(false);
      }, 4000);
    }, 1500);
  };

  return (
    <div className="pt-32 pb-24 bg-permit-light min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="text-permit-accent tracking-[0.2em] uppercase text-xs mb-2 font-bold"
          >
            Get In Touch
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-permit-navy"
          >
            Expert Permit Consultation
          </motion.h1>
          <div className="w-16 h-1 bg-permit-accent mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
          
          {/* Left Column: Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
            className="lg:col-span-1 space-y-12"
          >
            <div>
              <h4 className="font-heading text-xl mb-4 text-permit-navy font-bold flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-permit-accent flex items-center justify-center">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                Corporate Office
              </h4>
              <p className="text-gray-600 leading-relaxed pl-13">
                No. 508/10,<br />
                Thalangama North,<br />
                Thalahena, Malabe.
              </p>
            </div>
            
            <div>
              <h4 className="font-heading text-xl mb-4 text-permit-navy font-bold flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-permit-accent flex items-center justify-center">
                  <i className="fa-solid fa-phone"></i>
                </div>
                Direct Lines
              </h4>
              <p className="text-gray-600 leading-relaxed pl-13">
                Office: 077 742 0421<br />
                Mobile: 077 755 9696<br />
                <span className="text-sm mt-2 block text-permit-accent font-medium">permits@chithrasumanamotors.com</span>
              </p>
            </div>
            
            <div>
              <h4 className="font-heading text-xl mb-4 text-permit-navy font-bold flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-permit-accent flex items-center justify-center">
                  <i className="fa-solid fa-clock"></i>
                </div>
                Consultation Hours
              </h4>
              <p className="text-gray-600 leading-relaxed pl-13">
                Monday – Saturday: 9:00 AM – 6:00 PM<br />
                <span className="text-sm mt-1 block text-gray-400">Prior appointments recommended for L/C processing.</span>
              </p>
            </div>
          </motion.div>

          {/* Right Column: Corporate Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 bg-white p-8 md:p-12 border border-permit-silver shadow-xl rounded-2xl relative overflow-hidden"
          >
            {/* Success Overlay */}
            {isSubmitted && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-white z-20 text-center px-6"
              >
                <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center border-2 border-green-200 mb-6 shadow-lg shadow-green-100">
                  <i className="fa-solid fa-check text-3xl text-green-500"></i>
                </div>
                <h3 className="text-3xl font-heading font-bold text-permit-navy mb-3">Request Received</h3>
                <p className="text-gray-600 max-w-md">
                  Thank you for your inquiry. A Permit Lanka specialist will contact you shortly to arrange your consultation.
                </p>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">First Name</label>
                  <input type="text" required className="w-full bg-permit-light border border-permit-silver text-permit-navy px-4 py-3 rounded-lg focus:outline-none focus:border-permit-accent focus:ring-1 focus:ring-permit-accent transition-all" placeholder="John" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Last Name</label>
                  <input type="text" required className="w-full bg-permit-light border border-permit-silver text-permit-navy px-4 py-3 rounded-lg focus:outline-none focus:border-permit-accent focus:ring-1 focus:ring-permit-accent transition-all" placeholder="Doe" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Official Email</label>
                  <input type="email" required className="w-full bg-permit-light border border-permit-silver text-permit-navy px-4 py-3 rounded-lg focus:outline-none focus:border-permit-accent focus:ring-1 focus:ring-permit-accent transition-all" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Contact Number</label>
                  <input type="tel" required className="w-full bg-permit-light border border-permit-silver text-permit-navy px-4 py-3 rounded-lg focus:outline-none focus:border-permit-accent focus:ring-1 focus:ring-permit-accent transition-all" placeholder="07X XXX XXXX" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Permit Category</label>
                <div className="relative">
                  {/* මම මෙතන defaultValue="" එක දැම්මා */}
                  <select defaultValue="" className="w-full appearance-none bg-permit-light border border-permit-silver text-permit-navy px-4 py-3 rounded-lg focus:outline-none focus:border-permit-accent focus:ring-1 focus:ring-permit-accent transition-all cursor-pointer">
                    {/* මෙතනින් selected කියන එක අයින් කළා */}
                    <option value="" disabled>Select your permit allowance...</option>
                    <option value="40k">USD 40,000 Permit</option>
                    <option value="50k_ev">USD 50,000 EV Permit</option>
                    <option value="65k">USD 65,000 Permit</option>
                    <option value="other">Other / Not Sure</option>
                  </select>
                  <i className="fa-solid fa-chevron-down absolute right-4 top-4 text-gray-400 text-xs pointer-events-none"></i>
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Additional Requirements</label>
                <textarea rows={4} className="w-full bg-permit-light border border-permit-silver text-permit-navy px-4 py-3 rounded-lg focus:outline-none focus:border-permit-accent focus:ring-1 focus:ring-permit-accent transition-all resize-none" placeholder="Let us know if you have a specific vehicle in mind..."></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="bg-permit-accent text-white px-8 py-4 font-bold tracking-wide rounded-lg hover:bg-permit-accenthover transition-all duration-300 w-full md:w-auto flex items-center justify-center gap-3 shadow-lg shadow-blue-500/30 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
              >
                {isSubmitting ? (
                  <>
                    <i className="fa-solid fa-circle-notch fa-spin"></i> Processing...
                  </>
                ) : (
                  <>Request Consultation <i className="fa-solid fa-arrow-right"></i></>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
}