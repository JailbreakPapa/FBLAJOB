import React from "react";
import { Twitter, Instagram, Youtube } from "lucide-react";
import Link from "next/link";
export default function SiteFooter() {
  return (
    <footer className="max-w-full px-6 py-10 bg-white border-t shadow-lg dark:bg-gray-900">
      <div className="container mx-auto">
        <div className="flex flex-col justify-between md:flex-row">
          <div className="mb-8 md:mb-0">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <img src="/bear_ness_logo.png" alt="Logo" className="w-10 h-10 rounded-full" />
              <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-300">
                Bear Essentials
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <h3 className="mb-4 text-lg font-bold text-gray-800 dark:text-gray-100">Team</h3>
              <ul className="space-y-2">
                <li><a href="/about" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">About Us</a></li>
                <li><a href="/careers" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">Careers</a></li>
                <li><a href="/blog" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">Blog</a></li>
                <li><a href="/press" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">Press</a></li>
                <li><a href="/partners" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">Partners</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-lg font-bold text-gray-800 dark:text-gray-100">Resources</h3>
              <ul className="space-y-2">
                <li><a href="/community" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">Community</a></li>
                <li><a href="/contact" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">Contact</a></li>
                <li><a href="/support" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">Support</a></li>
                <li><a href="/status" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">Status</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-lg font-bold text-gray-800 dark:text-gray-100">Social</h3>
              <ul className="space-y-2">
                <li><a href="https://twitter.com" className="flex items-center text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400"><Twitter size={20} className="mr-2" /> Twitter</a></li>
                <li><a href="https://instagram.com" className="flex items-center text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400"><Instagram size={20} className="mr-2" /> Instagram</a></li>
                <li><a href="https://youtube.com" className="flex items-center text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400"><Youtube size={20} className="mr-2" /> Youtube</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between pt-8 mt-12 border-t md:flex-row">
          <p className="mb-4 text-sm text-gray-600 dark:text-gray-300 md:mb-0">
            Copyright © {new Date().getFullYear()} Bear Essentials (Mikael K. Aboagye & Rhett Davidson) All rights reserved.
          </p>
          <div className="flex space-x-4">
            <Link href="/" className="text-sm text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">This Site Uses Cookies Btw...</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
