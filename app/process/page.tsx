// app/process/page.tsx
"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Process() {
  const steps = [
    {
      number: "01",
      icon: "fa-comments",
      title: "Consultation & Vehicle Selection",
      desc: "Our journey begins with a detailed consultation. We analyze your permit allowance (e.g., USD 40,000 or USD 65,000) and help you select the perfect vehicle from Japanese auctions or our existing pre-ordered inventory."
    },
    {
      number: "02",
      icon: "fa-file-invoice",
      title: "Proforma Invoice & L/C Opening",
      desc: "Once the vehicle is confirmed, we provide a transparent Proforma Invoice. Our financial experts will guide you through the Letter of Credit (L/C) opening process with your bank, ensuring all government permit regulations are strictly met."
    },
    {
      number: "03",
      icon: "fa-ship",
      title: "Shipping & Tracking",
      desc: "We handle all export documentation in Japan. Your vehicle is safely loaded onto a Ro-Ro vessel. We provide you with the Bill of Lading (BL) and real-time tracking information until the ship arrives at the Hambantota or Colombo port."
    },
    {
      number: "04",
      icon: "fa-building-shield",
      title: "Customs Clearance & Duty",
      desc: "Navigating Sri Lankan customs can be daunting. Our dedicated clearing agents will handle the entire clearance process, calculate the exact concessionary duty applicable to your permit, and facilitate the payments."
    },
    {
      number: "05",
      icon: "fa-key",
      title: "Delivery & Registration",
      desc: "After clearance, the vehicle undergoes a thorough detailing and inspection at our Malabe facility. Finally, we assist with the RMV registration process and hand over the keys to your brand-new vehicle."
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-permit-light min-h-screen">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="text-center mb-20">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-permit-accent tracking-[0.2em] uppercase text-xs mb-2 font-bold">
            How It Works
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-heading font-bold text-permit-navy mb-6">
            The Import Process
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-gray-600 leading-relaxed text-lg">
            We offer a seamless, end-to-end import service tailored exclusively for government permit holders. Sit back and relax while we handle the complexities.
          </motion.p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Vertical Line (Hidden on mobile, visible on md and up) */}
          <div className="hidden md:block absolute left-[50px] top-0 bottom-0 w-1 bg-permit-silver rounded-full"></div>

          <div className="space-y-12 md:space-y-16">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative flex flex-col md:flex-row gap-6 md:gap-12"
              >
                {/* Number & Icon Indicator */}
                <div className="flex-shrink-0 z-10 flex items-start">
                  <div className="w-16 h-16 md:w-24 md:h-24 bg-white border-4 border-permit-light shadow-xl rounded-full flex flex-col items-center justify-center text-permit-navy relative">
                    <span className="text-sm md:text-base font-bold text-gray-400 absolute top-2 md:top-3">{step.number}</span>
                    <i className={`fa-solid ${step.icon} text-xl md:text-3xl mt-4 md:mt-5 text-permit-accent`}></i>
                  </div>
                </div>

                {/* Content Card */}
                <div className="bg-white p-8 md:p-10 rounded-2xl border border-permit-silver shadow-lg hover:shadow-xl transition-shadow flex-grow">
                  <h3 className="text-2xl font-heading font-bold text-permit-navy mb-4">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-lg">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 text-center bg-white p-12 rounded-2xl border border-permit-silver shadow-xl"
        >
          <i className="fa-solid fa-file-signature text-5xl text-permit-accent mb-6"></i>
          <h2 className="text-3xl font-heading font-bold text-permit-navy mb-4">Ready to Start the Process?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto text-lg">
            Bring your permit documents to our office, or contact us online to get a free consultation on the best vehicles available within your allowance.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact" className="bg-permit-navy text-white px-8 py-4 font-semibold tracking-wide rounded-md hover:bg-gray-800 transition-colors shadow-lg">
              Contact Our Experts
            </Link>
            <Link href="/vehicles" className="bg-permit-light border border-permit-silver text-permit-navy px-8 py-4 font-semibold tracking-wide rounded-md hover:bg-gray-100 transition-colors">
              Browse Vehicles First
            </Link>
          </div>
        </motion.div>

      </div>
    </div>
  );
}