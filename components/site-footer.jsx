import React from "react";
import { Twitter, Instagram, Youtube } from "lucide-react";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="max-w-full px-6 py-10 bg-gray-900 border-t shadow-lg dark:bg-gray-900">
      <div className="container mx-auto">
        <div className="flex flex-col justify-between md:flex-row">
          <div className="mb-8 md:mb-0">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <img
                src="/bear_ness_logo.png"
                alt="Logo"
                className="w-10 h-10 rounded-full"
              />
              <span className="text-2xl font-bold text-indigo-300">
                Bear Essentials
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <h3 className="mb-4 text-lg font-bold text-white">Sources & Attributions</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://drive.google.com/file/d/1C7ZGiI8fOG_UMorAS9EKDo_sGC2Zzaun/view?usp=drive_link"
                    className="text-gray-400 hover:text-indigo-300"
                  >
                    Sources
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-lg font-bold text-white">Team</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="mailto:mike.amanfo12@gmail.com?subject=Bear Essentials - General Contact"
                    className="text-gray-400 hover:text-indigo-300"
                  >
                    Mikael K. Aboagye
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:rhettbdavidson@icloud.com?subject=Bear Essentials - General Contact"
                    className="text-gray-400 hover:text-indigo-300"
                  >
                    Rhett Davidson
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-lg font-bold text-white">Resources</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="/community"
                    className="text-gray-400 hover:text-indigo-300"
                  >
                    Community
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    className="text-gray-400 hover:text-indigo-300"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href="/support"
                    className="text-gray-400 hover:text-indigo-300"
                  >
                    Support
                  </a>
                </li>
                <li>
                  <a
                    href="/status"
                    className="text-gray-400 hover:text-indigo-300"
                  >
                    Status
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-lg font-bold text-white">Social</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://x.com/GABearNecess"
                    className="flex items-center text-gray-400 hover:text-indigo-300"
                  >
                    <Twitter size={20} className="mr-2" /> Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/bear_necessities_ga?igsh=Y2NsNm90ajViZWFw&utm_source=qr"
                    className="flex items-center text-gray-400 hover:text-indigo-300"
                  >
                    <Instagram size={20} className="mr-2" /> Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@BearEssential-FBLA"
                    className="flex items-center text-gray-400 hover:text-indigo-300"
                  >
                    <Youtube size={20} className="mr-2" /> Youtube
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between pt-8 mt-12 border-t border-gray-700 md:flex-row">
          <p className="mb-4 text-sm text-gray-400 md:mb-0">
            Copyright © {new Date().getFullYear()} Bear Essentials (Mikael K.
            Aboagye & Rhett Davidson) All rights reserved.
          </p>
          <div className="flex space-x-4">
            <Link
              href="/"
              className="text-sm text-gray-400 hover:text-indigo-300"
            >
              This Site Uses Cookies Btw...
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
