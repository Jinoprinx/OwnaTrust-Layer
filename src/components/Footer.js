// components/Footer.js
import { ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    // Container matching original HTML's max-w-7xl, px-4, mx-auto, mt-10, mb-12
    <footer className="max-w-7xl sm:px-6 mt-10 mr-auto mb-12 ml-auto pr-4 pl-4">
      {/* Glass-like container matching original HTML */}
      <div className="relative sm:mt-12 overflow-hidden shadow-[0px_0px_0px_1px_rgba(255,255,255,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.3),0px_12px_24px_-12px_rgba(0,0,0,0.5)] bg-black/80 border-white/10 border rounded-[40px] backdrop-blur">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/5 to-transparent"></div>
        </div>
        <div className="relative p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand + blurb */}
            <div className="space-y-4">
              {/* Custom SVG Logo */}
              <div className="flex items-center gap-2">
                <svg width="92" height="36" viewBox="0 0 92 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="OwnaTrust Layer" className="text-white">
                  <path d="M18.8834 4.66666C17.4168 4.66666 16.2168 5.86666 16.2168 7.33332V11.56L18.8834 14.2267L21.5501 11.56V7.33332C21.5501 6.59999 21.2568 5.93332 20.7634 5.43999C20.2834 4.95999 19.6168 4.66666 18.8834 4.66666Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" stroke-linejoin="round"></path>
                  <path d="M16.2168 24.44V28.6666C16.2168 30.1333 17.4168 31.3333 18.8834 31.3333C20.3501 31.3333 21.5501 30.1333 21.5501 28.6666V24.44L18.8834 21.7733L16.2168 24.44Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" stroke-linejoin="round"></path>
                  <path d="M12.4434 15.3333H8.21675C6.75008 15.3333 5.55008 16.5333 5.55008 18C5.55008 19.4667 6.75008 20.6667 8.21675 20.6667H12.4434L15.1101 18L12.4434 15.3333Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" stroke-linejoin="round"></path>
                  <path d="M29.5502 15.3333H25.3235L22.6569 18L25.3235 20.6667H29.5502C30.2835 20.6667 30.9502 20.3733 31.4302 19.88C31.9235 19.4 32.2169 18.7333 32.2169 18C32.2169 16.5333 31.0169 15.3333 29.5502 15.3333Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" stroke-linejoin="round"></path>
                  <path d="M28.3101 23.6533L22.6568 18L18.8834 21.7733L24.5368 27.4267C25.5768 28.4667 27.2701 28.4667 28.3101 27.4267C29.3501 26.3867 29.3501 24.6933 28.3101 23.6533Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" stroke-linejoin="round"></path>
                  <path d="M13.2301 8.57329C12.7101 8.05329 12.0301 7.78662 11.3367 7.78662C10.6567 7.78662 9.97673 8.05329 9.45673 8.57329C8.41673 9.61329 8.41673 11.3066 9.45673 12.3466L15.1101 18L18.8834 14.2266L13.2301 8.57329Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" stroke-linejoin="round"></path>
                  <path d="M9.45673 27.4266C8.41673 26.3866 8.41673 24.6933 9.45673 23.6533L24.5367 8.5733C25.5767 7.5333 27.2701 7.5333 28.3101 8.5733C29.3501 9.6133 29.3501 11.3066 28.3101 12.3466L13.2301 27.4266C12.1901 28.4666 10.4967 28.4666 9.45673 27.4266Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" stroke-linejoin="round"></path>
                </svg>
              </div>
              <p className="text-sm text-neutral-400 leading-relaxed font-geist">
                OwnaTrust Layer connects vetted developers with accredited investors to fund real estate projects nationwide. Create a deal room, compare term sheets, and close with confidence.
              </p>
              {/* Tags */}
              <div className="flex gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-neutral-300 bg-white/5 border border-white/10 rounded-full px-2.5 py-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path d="m9 12 2 2 4-4"></path>
                  </svg>
                  KYC/AML
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-neutral-300 bg-white/5 border border-white/10 rounded-full px-2.5 py-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 18l-2-2 4-4 5 5 4-4 3 3"></path>
                  </svg>
                  Equity • Debt • JV
                </span>
              </div>
              {/* Submit Project Button */}
              <a href="#" className="inline-flex items-center gap-2 text-sm font-medium tracking-tight text-neutral-900 bg-white hover:bg-indigo-100 rounded-full px-4 py-2 border border-white/10">
                <span className="font-geist">Submit Project</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </a>
            </div>

            {/* For Developers */}
            <div>
              <h4 className="text-sm font-semibold text-neutral-200 tracking-tight font-geist">For Developers</h4>
              <ul className="mt-3 space-y-2">
                <li><a href="#" className="text-sm text-neutral-400 hover:text-white transition font-geist">Create a deal room</a></li>
                <li><a href="#" className="text-sm text-neutral-400 hover:text-white transition font-geist">Capital matching</a></li>
                <li><a href="#" className="text-sm text-neutral-400 hover:text-white transition font-geist">Diligence checklist</a></li>
                <li><a href="#" className="text-sm text-neutral-400 hover:text-white transition font-geist">Fees & pricing</a></li>
                <li><a href="#" className="text-sm text-neutral-400 hover:text-white transition font-geist">Sponsor guidelines</a></li>
              </ul>
            </div>

            {/* For Investors */}
            <div>
              <h4 className="text-sm font-semibold text-neutral-200 tracking-tight font-geist">For Investors</h4>
              <ul className="mt-3 space-y-2">
                <li><a href="#" className="text-sm text-neutral-400 hover:text-white transition font-geist">Browse projects</a></li>
                <li><a href="#" className="text-sm text-neutral-400 hover:text-white transition font-geist">Accreditation</a></li>
                <li><a href="#" className="text-sm text-neutral-400 hover:text-white transition font-geist">Risk disclosures</a></li>
                <li><a href="#" className="text-sm text-neutral-400 hover:text-white transition font-geist">Tax documents</a></li>
                <li><a href="#" className="text-sm text-neutral-400 hover:text-white transition font-geist">Support</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-sm font-semibold text-neutral-200 tracking-tight font-geist">Stay in the loop</h4>
              <p className="mt-3 text-sm text-neutral-400 font-geist">Get fresh projects and platform updates.</p>
              <form className="mt-4" onSubmit={(e) => { e.preventDefault(); /* Reset form after submit if needed */ }}>
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <div className="flex items-center gap-2">
                  <input
                    type="email"
                    id="newsletter-email"
                    required // Added required
                    placeholder="you@company.com" // Updated placeholder
                    className="w-full rounded-xl bg-black/20 border border-white/10 focus:border-white/20 focus:ring-1 focus:ring-white/20 text-sm text-white placeholder-white/40 px-3 py-2.5" // Updated classes
                  />
                  <button type="submit" className="inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium tracking-tight text-neutral-900 bg-white hover:bg-white/90 transition"> {/* Updated classes */}
                    Subscribe
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"> {/* Updated arrow icon */}
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </button>
                </div>
                {/* Terms agreement paragraph */}
                <p className="mt-2 text-[11px] text-neutral-500 font-geist">
                  By subscribing, you agree to our <a href="#" className="underline hover:text-neutral-300">Terms</a> and <a href="#" className="underline hover:text-neutral-300">Privacy Policy</a>.
                </p>
              </form>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="space-y-2">
                <p className="text-[12px] leading-relaxed text-neutral-400 font-geist">
                  OwnaTrust Layer is a technology platform, not a broker‑dealer, investment adviser, or crowdfunding portal. No communication should be construed as an offer to sell or a solicitation of an offer to buy any security. All investments involve risk, including loss of principal.
                </p>
                <p className="text-[12px] text-neutral-500 font-geist">© <span id="year"></span> OwnaTrust Layer. All rights reserved.</p>
              </div>
              <div className="flex items-center gap-5">
                <nav className="flex items-center gap-4 text-sm">
                  <a href="#" className="text-neutral-400 hover:text-white font-geist">Privacy</a>
                  <a href="#" className="text-neutral-400 hover:text-white font-geist">Terms</a>
                  <a href="#" className="text-neutral-400 hover:text-white font-geist">Disclosures</a> {/* Added Disclosures link */}
                </nav>
                <div className="hidden md:flex items-center gap-2">
                  {/* LinkedIn */}
                  <a href="#" aria-label="LinkedIn" className="inline-flex w-9 h-9 items-center justify-center rounded-full border border-white/10 text-neutral-300 hover:bg-white/10">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.1c.5-1 1.8-2.2 3.7-2.2C20.1 8 22 10 22 13.7V24h-4v-8.9c0-2.1-.8-3.5-2.7-3.5-1.5 0-2.3 1-2.7 2-.1.3-.1.7-.1 1.1V24h-4c.1-10.4 0-16 0-16z" />
                    </svg>
                  </a>
                  {/* Twitter */}
                  <a href="#" aria-label="Twitter" className="inline-flex w-9 h-9 items-center justify-center rounded-full border border-white/10 text-neutral-300 hover:bg-white/10">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.633 7.997c.013.18.013.36.013.54 0 5.49-4.18 11.82-11.82 11.82-2.35 0-4.53-.69-6.37-1.88.33.04.65.05.99.05 1.95 0 3.75-.66 5.18-1.77a4.18 4.18 0 0 1-3.9-2.9c.26.04.53.07.8.07.39 0 .78-.05 1.14-.15a4.18 4.18 0 0 1-3.35-4.1v-.05c.56.31 1.2.5 1.88.52a4.17 4.17 0 0 1-1.86-3.47c0-.77.21-1.48.58-2.1a11.85 11.85 0 0 0 8.6 4.36 4.71 4.71 0 0 1-.1-.96 4.18 4.18 0 0 1 7.23-2.86 8.2 8.2 0 0 0 2.65-1.01 4.2 4.2 0 0 1-1.84 2.31 8.35 8.35 0 0 0 2.4-.65 9 9 0 0 1-2.08 2.16z" />
                    </svg>
                  </a>
                  {/* Email */}
                  <a href="#" aria-label="Email" className="inline-flex w-9 h-9 items-center justify-center rounded-full border border-white/10 text-neutral-300 hover:bg-white/10">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="m22 6-10 7L2 6"></path>
                      <rect x="2" y="6" width="20" height="12" rx="2"></rect>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;