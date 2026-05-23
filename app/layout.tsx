// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Permit Lanka | Expert Government Vehicle Permits",
  description: "Sri Lanka's most trusted partner for government vehicle permits. A sister company of Chithrasumana Motors. We handle L/C opening to customs clearance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className="antialiased font-sans bg-permit-light text-permit-dark flex flex-col min-h-screen">
        
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Corporate Footer */}
        <footer className="bg-permit-navy pt-16 pb-8 mt-auto border-t-[6px] border-permit-accent">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-gray-700/50 pb-12">
              
              {/* Brand Info */}
              <div className="md:col-span-1">
                <Link href="/" className="text-xl font-heading font-bold text-white flex items-center gap-2 mb-4">
                  <i className="fa-solid fa-file-shield text-permit-accent"></i>
                  PERMIT LANKA
                </Link>
                <p className="text-blue-100/70 text-sm leading-relaxed mb-4">
                  Sri Lanka&apos;s premier import service for government permit holders. Handling all documentation with absolute transparency.
                </p>
                <div className="inline-block py-1 px-3 rounded-md bg-white/10 border border-white/20 text-blue-100 text-[10px] font-semibold tracking-wider uppercase">
                  A Sister Company of Chithrasumana Motors
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-white font-heading font-bold tracking-wide mb-6">Quick Navigation</h4>
                <ul className="space-y-3 text-sm text-blue-100/70">
                  <li><Link href="/" className="hover:text-permit-accent transition-colors">Home</Link></li>
                  <li><Link href="/vehicles" className="hover:text-permit-accent transition-colors">Eligible Vehicles</Link></li>
                  <li><Link href="/process" className="hover:text-permit-accent transition-colors">Import Process</Link></li>
                  <li><Link href="/contact" className="hover:text-permit-accent transition-colors">Consultation</Link></li>
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="text-white font-heading font-bold tracking-wide mb-6">Contact Details</h4>
                <ul className="space-y-4 text-sm text-blue-100/70">
                  <li className="flex gap-3">
                    <i className="fa-solid fa-location-dot mt-1 text-permit-accent"></i>
                    <span>No. 508/10, Thalangama North,<br/>Thalahena, Malabe.</span>
                  </li>
                  <li className="flex gap-3">
                    <i className="fa-solid fa-phone mt-1 text-permit-accent"></i>
                    <span>077 742 0421 <br/> 077 755 9696</span>
                  </li>
                  <li className="flex gap-3">
                    <i className="fa-solid fa-envelope mt-1 text-permit-accent"></i>
                    <span>permits@chithrasumanamotors.com</span>
                  </li>
                </ul>
              </div>

              {/* Business Hours */}
              <div>
                <h4 className="text-white font-heading font-bold tracking-wide mb-6">Office Hours</h4>
                <ul className="space-y-3 text-sm text-blue-100/70">
                  <li className="flex justify-between border-b border-gray-700/50 pb-2">
                    <span>Mon - Sat:</span>
                    <span className="font-medium text-white">9:00 AM - 6:00 PM</span>
                  </li>
                  <li className="flex justify-between pt-1 text-permit-accent">
                    <span>Sunday:</span>
                    <span className="font-medium">Closed</span>
                  </li>
                </ul>
                <div className="flex space-x-4 mt-6">
                  <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-permit-accent transition-colors"><i className="fa-brands fa-facebook-f text-sm"></i></a>
                  <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-permit-accent transition-colors"><i className="fa-brands fa-linkedin-in text-sm"></i></a>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-center text-xs text-blue-100/50">
              <p>&copy; {new Date().getFullYear()} Permit Lanka. All rights reserved.</p>
              <div className="flex space-x-4 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}