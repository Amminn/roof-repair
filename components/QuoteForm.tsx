"use client";

import { useState } from "react";

export default function QuoteForm() {
  return (
    <div className="bg-white/95 backdrop-blur-md p-8 rounded-2xl shadow-2xl border border-white/20 relative overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-teal-400"></div>

      <div className="mb-6 text-center">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          Get Your Free Quote
        </h3>
        <p className="text-slate-500 text-sm">Fast response within 24 hours</p>
      </div>

      <form className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-semibold text-slate-700 mb-1"
          >
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-slate-50/50"
            placeholder="John Doe"
            required
          />
        </div>

        <div>
          <label
            htmlFor="address"
            className="block text-sm font-semibold text-slate-700 mb-1"
          >
            Address <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="address"
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-slate-50/50"
            placeholder="123 Street Name, City"
            required
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-semibold text-slate-700 mb-1"
          >
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-slate-50/50"
            placeholder="0778 1100 300"
            required
          />
        </div>

        <div>
          <label
            htmlFor="note"
            className="block text-sm font-semibold text-slate-700 mb-1"
          >
            Note <span className="text-red-500">*</span>
          </label>
          <textarea
            id="note"
            rows={3}
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-slate-50/50 resize-none"
            placeholder="Briefly describe your roofing issue..."
            required
          ></textarea>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">
            Profile Images (Max 2)
          </label>
          <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center hover:bg-slate-50 transition-colors cursor-pointer group">
            <div className="text-slate-400 group-hover:text-blue-500 transition-colors">
              <span className="text-sm font-medium">Choose files</span>
              <span className="text-xs ml-2">or drag & drop</span>
            </div>
            <input type="file" className="hidden" multiple accept="image/*" />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-[#1e4d40] hover:bg-[#163a30] text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 text-lg mt-2"
        >
          Get Free Quote
        </button>
      </form>

      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
        </svg>
        <span>Your information is safe with us</span>
      </div>
    </div>
  );
}
