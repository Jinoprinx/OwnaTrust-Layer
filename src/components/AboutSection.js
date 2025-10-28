// components/AboutSection.js
import Image from 'next/image';
import Link from 'next/link';

const AboutSection = () => {
  return (
    // Section container matching HTML
    <section className="max-w-7xl sm:px-6 mt-10 mx-auto mb-8 px-4">
      {/* Glass-like container matching HTML */}
      <div className="relative sm:mt-12 overflow-hidden shadow-[0px_0px_0px_1px_rgba(255,255,255,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.3),0px_12px_24px_-12px_rgba(0,0,0,0.5)] bg-black/80 border-white/10 border rounded-[40px] backdrop-blur">
        {/* Inner gradient overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/5 to-transparent"></div>
        </div>
        {/* Relative container for content */}
        <div className="relative sm:p-8 pt-6 pr-6 pb-6 pl-6">
          {/* Grid layout matching HTML (3 columns on large screens) */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column: Media + Story copy (takes 2 columns on large screens) */}
            <div className="lg:col-span-2 space-y-6">
              {/* Media container */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10">
              <Image
                  src="https://hoirqrkdgbmvpwutwuwj-all.supabase.co/storage/v1/object/public/assets/assets/da666542-bfa8-493a-af68-db5a713dc548_1600w.jpg"
                  alt="Developers and investors touring a project"
                  className="w-full h-[260px] sm:h-[360px] object-cover"
                  width={1600}
                  height={900}
                />
                {/* Gradient overlay on image */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
              </div>

              {/* Story content */}
              <div className="max-w-2xl">
                {/* Label with separator */}
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-white/20"></span>
                  <span className="text-sm text-neutral-300 font-geist">About OwnaTrust Layer</span>
                </div>
                <h2 className="mt-2 text-2xl sm:text-3xl text-neutral-100 font-geist tracking-tight font-medium">Our Story</h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-400 font-geist">
                  OwnaTrust Layer started to streamline how real estate capital is raised. By uniting vetted sponsors and accredited investors, we make funding faster, clearer, and more collaborative—without sacrificing diligence.
                </p>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-400 font-geist">
                  From data rooms and NDAs to compliant investor onboarding, we equip teams with the tools to share, evaluate, and close great deals—end to end.
                </p>

                {/* Link with arrow */}
                <Link href="#" className="mt-4 inline-flex items-center gap-2 text-sm font-medium tracking-tight text-neutral-200 bg-white/5 hover:bg-white/10 rounded-full px-3 py-1.5 border border-white/10">
                  <span className="font-geist">See details</span>
                  {/* Arrow icon matching HTML structure */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" data-lucide="arrow-right" className="lucide lucide-arrow-right w-4 h-4 stroke-[1.5]">
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </Link>
              </div>
            </div>

            {/* Right Column: Key stats + secondary card (takes 1 column on large screens) */}
            <div className="lg:col-span-1">
              {/* Stats list */}
              <ul className="space-y-6 sm:space-y-8">
                <li>
                  <div className="text-4xl sm:text-5xl text-neutral-100 font-geist tracking-tight font-medium">12,000+</div>
                  <p className="text-[11px] tracking-wider uppercase text-neutral-400 mt-1 font-geist">Verified Investors</p>
                </li>
                <li>
                  <div className="text-4xl sm:text-5xl text-neutral-100 font-geist tracking-tight font-medium">28</div>
                  <p className="text-[11px] tracking-wider uppercase text-neutral-400 mt-1 font-geist">Markets</p>
                </li>
                <li>
                  <div className="text-4xl sm:text-5xl text-neutral-100 font-geist tracking-tight font-medium">350+</div>
                  <p className="text-[11px] tracking-wider uppercase text-neutral-400 mt-1 font-geist">Active Projects</p>
                </li>
                <li>
                  <div className="text-4xl sm:text-5xl text-neutral-100 font-geist tracking-tight font-medium">4.9</div>
                  <p className="text-[11px] tracking-wider uppercase text-neutral-400 mt-1 font-geist">Avg. Sponsor Rating</p>
                </li>
              </ul>

              {/* Capital Desk section */}
              <div className="mt-8 pt-8 border-t border-white/10">
                <h3 className="text-xl text-neutral-100 font-geist tracking-tight font-medium">OwnaTrust Layer Capital Desk</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400 font-geist">
                  Get white‑glove support: investor outreach, diligence checklists, SPV coordination, and closing workflows tailored to your raise.
                </p>
                {/* Link with arrow for Capital Desk */}
                <Link href="#" className="mt-4 inline-flex items-center gap-2 text-sm font-medium tracking-tight text-neutral-200 bg-white/5 hover:bg-white/10 rounded-full px-3 py-1.5 border border-white/10">
                  <span className="font-geist">Explore more</span>
                  {/* Arrow icon matching HTML structure */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" data-lucide="arrow-right" className="lucide lucide-arrow-right w-4 h-4 stroke-[1.5]">
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;