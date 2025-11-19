// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="w-full bg-[#0b0b0b] text-white border-t border-white/10 mt-20">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 flex flex-col gap-8">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Left - Name + Tagline */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-semibold">Rakesh Roy</h3>
            <p className="text-gray-400 text-sm">Frontend Developer</p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {/* Instagram */}
            <a
              href="https://instagram.com/"
              target="_blank"
              className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-gray-300 hover:bg-gray-700 transition"
            >
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10zm-5 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm4.5-3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/"
              target="_blank"
              className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-gray-300 hover:bg-gray-700 transition"
            >
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v15H0V8zm7.5 0H12v2.09h.07C12.67 8.81 14.06 8 15.82 8 20 8 21 10.92 21 15.14V23h-5v-6.42c0-1.53-.03-3.49-2.13-3.49-2.13 0-2.46 1.66-2.46 3.38V23h-5V8z" />
              </svg>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/"
              target="_blank"
              className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-gray-300 hover:bg-gray-700 transition"
            >
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.29 9.43 7.86 10.96.57.1.78-.25.78-.55v-2.1c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.76 2.67 1.25 3.32.96.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.3 1.18-3.12-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18A11 11 0 0 1 12 6.8a11 11 0 0 1 2.9.39c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.73.82 1.18 1.86 1.18 3.12 0 4.43-2.69 5.41-5.25 5.69.41.36.77 1.08.77 2.18v3.23c0 .31.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
              </svg>
            </a>

            {/* LeetCode */}
            <a
              href="https://leetcode.com/"
              target="_blank"
              className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-gray-300 hover:bg-gray-700 transition"
            >
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.86 17.17a1 1 0 0 1-.11 1.41l-2.07 1.8a1 1 0 0 1-1.41-.11L7.64 12l6.63-8.27a1 1 0 0 1 1.41-.11l2.07 1.8a1 1 0 0 1 .11 1.41L12 12l5.86 5.17z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10" />

        {/* Bottom Section */}
        <div className="text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Rakesh Roy — All rights reserved.
          <p className="text-xs mt-2 opacity-80">Designed and developed with ❤️</p>
        </div>
      </div>
    </footer>
  );
}
