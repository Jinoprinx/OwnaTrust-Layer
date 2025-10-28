// components/Hero.js
import Image from 'next/image';
import { Handshake, Calendar, ShieldCheck, MapPin, ChevronDown, Search, Percent, Banknote, Users } from 'lucide-react';

const Hero = () => {
  return (
    // Root section matching the container class from the HTML snippet
    <section className="max-w-7xl sm:px-6 mt-8 mx-auto mb-8 px-4">
      {/* Glass-like container matching the HTML snippet */}
      <div className="relative sm:mt-12 overflow-hidden shadow-[0px_0px_0px_1px_rgba(255,255,255,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.3),0px_12px_24px_-12px_rgba(0,0,0,0.5)] bg-black/80 border-white/10 border rounded-[40px] backdrop-blur">
        {/* Inner gradient overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/5 to-transparent"></div>
        </div>
        {/* Relative container for content */}
        <div className="relative sm:p-8 pt-6 pr-6 pb-6 pl-6">
          {/* Grid for Hero Text (col 1) and Stats/Sponsors (col 2) on larger screens */}
          <div className="grid lg:grid-cols-4 gap-8 py-10">
            {/* Left Column: Hero text content */}
            <div className="lg:col-span-3">
              {/* Hero label with badge */}
              <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-300 bg-blue-500/10 border border-white/10 rounded-full px-3 py-1.5">
                {/* Badge Check Icon - Using raw SVG to match HTML exactly */}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" data-lucide="badge-check" className="lucide lucide-badge-check w-3.5 h-3.5 stroke-[1.5]">
                  <path d="M7.5 4.21 12 2l4.5 2.21L19 7l2 4.5L19 16l-2.5 2.5L12 21l-4.5-2.5L5 16l-2-4.5L5 7z"></path>
                  <path d="m9 12 2 2 4-4"></path>
                </svg>
                <span className="font-geist">Nationwide • Accredited Investors</span>
              </div>

              <h1 className="text-[9.5vw] sm:text-[8vw] md:text-[6.5vw] lg:text-[6vw] leading-[0.95] font-medium text-neutral-100 tracking-tighter font-geist mt-4">
                Get your real estate project funded
              </h1>

              <p className="mt-3 sm:mt-4 text-base sm:text-lg leading-relaxed text-neutral-400 font-geist">
                OwnaTrust Layer connects developers with accredited investors and institutions. Share your deal room, compare term sheets, and close with confidence.
              </p>
            </div>

            {/* Right Column: Sponsors info and Stats Grid - Hidden on small screens */}
            <div className="hidden lg:block lg:col-span-1 pt-6 space-y-4">
              {/* Sponsors info (Equity, Term sheets, KYC/AML) */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-neutral-400">
                  <Handshake size={16} className="w-4 h-4 stroke-[1.5]" /> {/* Use lucide icon, match size */}
                  <span className="font-geist">Equity • Debt • JV</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-neutral-400">
                  <Calendar size={16} className="w-4 h-4 stroke-[1.5]" />
                  <span className="font-geist">Term sheets in 7 days</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-neutral-400">
                  <ShieldCheck size={16} className="w-4 h-4 stroke-[1.5]" />
                  <span className="font-geist">KYC/AML &amp; document verification</span>
                </div>
                <p className="leading-relaxed text-sm text-neutral-400 font-geist">
                  OwnaTrust Layer aligns vetted sponsors with qualified capital. Create a deal room, invite investors, negotiate terms, and track commitments—end to end.
                </p>
              </div>
              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 max-w-2xl mt-6">
                <div className="rounded-xl bg-neutral-800 border border-white/10 p-3">
                  <div className="text-xl font-semibold tracking-tight text-neutral-100 font-geist">12K+</div>
                  <p className="text-[11px] text-neutral-400 mt-0.5 font-geist">Verified Investors</p>
                </div>
                <div className="rounded-xl bg-neutral-800 border border-white/10 p-3">
                  <div className="text-xl font-semibold tracking-tight text-neutral-100 font-geist">4.9</div>
                  <p className="text-[11px] text-neutral-400 mt-0.5 font-geist">Sponsor Rating</p>
                </div>
                <div className="rounded-xl bg-neutral-800 border border-white/10 p-3">
                  <div className="text-xl font-semibold tracking-tight text-neutral-100 font-geist">350+</div>
                  <p className="text-[11px] text-neutral-400 mt-0.5 font-geist">Active Projects</p>
                </div>
              </div>
            </div>
          </div>

          {/* New Row for Media Panel with Search Form Overlay - Full width */}
          <div className="mt-8 lg:mt-12"> {/* Add margin on top, especially for larger screens where it follows the grid row */}
            {/* Media panel container */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10">
              <Image
                src="https://hoirqrkdgbmvpwutwuwj-all.supabase.co/storage/v1/object/public/assets/assets/750d7ba1-048d-4db2-99e7-cff7b1f47d0d_1600w.jpg"
                alt="Developers pitching to investors at sunset"
                className="w-full h-[52vh] sm:h-[60vh] object-cover"
                width={1600}
                height={900}
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/80 via-transparent to-transparent pointer-events-none"></div>

              {/* Blurb text and Search Form overlay */}
              <div className="absolute inset-x-0 bottom-0 sm:p-8 pt-6 pr-6 pb-6 pl-6">
                <div className="max-w-4xl mx-auto"> {/* Use mx-auto and max-w-4xl like in the original search section */}
                  <h2 className="text-3xl sm:text-4xl lg:text-6xl text-white drop-shadow-md font-geist tracking-tighter font-medium">
                    Discover investor capital for your project
                  </h2>
                  <p className="mt-2 sm:mt-3 text-white/90 text-base sm:text-lg leading-relaxed drop-shadow-sm font-geist">
                    Filter by market, asset class, funding range, and project stage. Share data rooms and track interest in real time.
                  </p>

                  {/* Search Form - Placed directly inside the overlay div */}
                  <div className="w-full bg-black/10 border-white/10 border rounded-2xl p-4 backdrop-blur-xl mt-4">
                    <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                      {/* Market */}
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50">
                          <MapPin size={16} />
                        </div>
                        <input
                          type="text"
                          placeholder="Market, city"
                          className="w-full pl-9 pr-3 py-3 rounded-xl text-sm bg-black/10 text-white placeholder-white/40 border border-white/10 focus:outline-none focus:ring-1 focus:ring-white/20 focus:border-white/20 backdrop-blur-md"
                        />
                      </div>

                      {/* Asset Class */}
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-layers w-4 h-4 stroke-[1.5]">
                            <path d="M12.9 1.8 22 7l-9.1 5.2a2 2 0 0 1-1.8 0L2 7l9.1-5.2a2 2 0 0 1 1.8 0Z"></path>
                            <path d="m2 17 10 6 10-6"></path>
                            <path d="m2 12 10 6 10-6"></path>
                          </svg>
                        </div>
                        <select className="appearance-none w-full pl-9 pr-10 py-3 rounded-xl text-sm bg-black/10 text-white border border-white/10 focus:outline-none focus:ring-1 focus:ring-white/20 focus:border-white/20 backdrop-blur-md">
                          <option className="font-geist">Asset class</option>
                          <option className="font-geist">Multifamily</option>
                          <option className="font-geist">Mixed‑Use</option>
                          <option className="font-geist">Industrial</option>
                          <option className="font-geist">Hospitality</option>
                          <option className="font-geist">Office</option>
                          <option className="font-geist">Retail</option>
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none">
                          <ChevronDown size={16} />
                        </div>
                      </div>

                      {/* Funding Range */}
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down w-4 h-4 stroke-[1.5]">
                            <path d="m6 9 6 6 6-6"></path>
                          </svg>
                        </div>
                        <select className="appearance-none w-full pl-9 pr-10 py-3 rounded-xl text-sm bg-black/10 text-white border border-white/10 focus:outline-none focus:ring-1 focus:ring-white/20 focus:border-white/20 backdrop-blur-md">
                          <option className="font-geist">Funding range</option>
                          <option className="font-geist">$100K - $500K</option>
                          <option className="font-geist">$500K - $1M</option>
                          <option className="font-geist">$1M - $5M</option>
                          <option className="font-geist">$5M - $25M</option>
                          <option className="font-geist">$25M+</option>
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none">
                          <ChevronDown size={16} />
                        </div>
                      </div>

                      {/* Stage */}
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down w-4 h-4 stroke-[1.5]">
                            <path d="m6 9 6 6 6-6"></path>
                          </svg>
                        </div>
                        <select className="appearance-none w-full pl-9 pr-10 py-3 rounded-xl text-sm bg-black/10 text-white border border-white/10 focus:outline-none focus:ring-1 focus:ring-white/20 focus:border-white/20 backdrop-blur-md">
                          <option className="font-geist">Any stage</option>
                          <option className="font-geist">Land</option>
                          <option className="font-geist">Entitled</option>
                          <option className="font-geist">Under Construction</option>
                          <option className="font-geist">Stabilized</option>
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none">
                          <ChevronDown size={16} />
                        </div>
                      </div>

                      {/* Search Button */}
                      <div className="flex items-stretch">
                        <button type="button" className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium tracking-tight text-neutral-900 bg-white hover:bg-white/90 border-0 transition-all">
                          <Search size={16} />
                          <span className="font-geist">Find Investors</span>
                        </button>
                      </div>
                    </div>

                    {/* Quick filters */}
                    <div className="flex flex-wrap gap-2 mt-3 items-center">
                      <span className="text-xs text-white/50 font-geist">Quick filters:</span>
                      <button className="inline-flex items-center gap-1.5 text-xs font-medium tracking-tight bg-white/5 hover:bg-white/10 rounded-full px-3 py-1.5 border border-white/10 text-white/80 backdrop-blur-sm transition-all font-geist">
                        <Percent size={14} className="text-white/60" />
                        Equity
                      </button>
                      <button className="inline-flex items-center gap-1.5 text-xs font-medium tracking-tight bg-white/5 hover:bg-white/10 rounded-full px-3 py-1.5 border border-white/10 text-white/80 backdrop-blur-sm transition-all font-geist">
                        <Banknote size={14} className="text-white/60" />
                        Debt
                      </button>
                      <button className="inline-flex items-center gap-1.5 text-xs font-medium tracking-tight bg-white/5 hover:bg-white/10 rounded-full px-3 py-1.5 border border-white/10 text-white/80 backdrop-blur-sm transition-all font-geist">
                        <Users size={14} className="text-white/60" />
                        Co‑GP
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;