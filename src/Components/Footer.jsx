"use client";
import Link from "next/link";
import { FaFacebook, FaTwitter, FaInstagram, FaGithub, FaLinkedin, FaGlobe } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-primary/20 to-secondary/20 py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Company Info */}
        <div>
          <h2 className="text-xl font-bold">Next Cart</h2>
          <p className="mt-2 text-sm">
            Fast and reliable parcel delivery across Bangladesh. 
            Safe, Secure, and On-Time.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold  mb-2">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/products" className="hover:text-white">Products</Link></li>
            <li><Link href="/dashboard/add-product" className="hover:text-white">Add Products</Link></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold  mb-2">Follow Us</h3>
          <div className="flex space-x-4">
            <Link href="https://www.facebook.com/mahfuj.mazid.2024" target="_blank" className="hover:text-blue-500">
              <FaFacebook size={22} />
            </Link>
            <Link href="https://www.linkedin.com/in/mahfujmazid/" target="_blank" className="hover:text-sky-600">
              <FaLinkedin size={22} />
            </Link>
            <Link href="https://mahfujmazid-porfolio.netlify.app/" target="_blank" className="hover:text-gray-400">
              <FaGlobe size={22} />
            </Link>
            <Link href="https://github.com/Mahfujmazid47" target="_blank" className="hover:text-gray-400">
              <FaGithub size={22} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center border-t mt-8 pt-4 text-sm">
        © {new Date().getFullYear()} Next Cart. All Rights Reserved.
      </div>
    </footer>
  );
}
