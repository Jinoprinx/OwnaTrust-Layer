// components/ProjectCards.js
import Image from 'next/image';

const ProjectCards = () => {
  const projects = [
    {
      id: 1,
      title: "Downtown Tower Redevelopment",
      location: "Austin, TX",
      funding: "Seeking $1.15M",
      status: "Premium",
      statusColor: "bg-indigo-900/90 text-white", // Default for Premium
      image: "https://hoirqrkdgbmvpwutwuwj-all.supabase.co/storage/v1/object/public/assets/assets/50eb2e09-7421-4468-b850-e7d07311523d_800w.jpg"
    },
    {
      id: 2,
      title: "Contemporary Multifamily Concept",
      location: "Austin, TX",
      funding: "Seeking $1.15M",
      status: "Open",
      statusColor: "bg-white/90 text-indigo-900", // Specific for Open
      image: "https://hoirqrkdgbmvpwutwuwj-all.supabase.co/storage/v1/object/public/assets/assets/c493dcb7-d70e-440e-92e9-4b752945750e_800w.jpg"
    },
    {
      id: 3,
      title: "Hillside Modern Development",
      location: "Malibu, CA",
      funding: "Seeking $2.8M",
      status: "New",
      statusColor: "bg-cyan-600/90 text-white", // Default for New
      image: "https://hoirqrkdgbmvpwutwuwj-all.supabase.co/storage/v1/object/public/assets/assets/26b3f294-2885-4440-ae74-eda7506cca9e_800w.jpg"
    }
  ];

  return (
    <section className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured listings section container (glass-like) */}
        <div className="max-w-7xl sm:px-6 mx-auto mt-10 mb-8 px-4">
          <div className="relative sm:mt-12 overflow-hidden shadow-[0px_0px_0px_1px_rgba(255,255,255,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.3),0px_12px_24px_-12px_rgba(0,0,0,0.5)] bg-black/80 border-white/10 border rounded-[40px] backdrop-blur">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/5 to-transparent"></div>
            </div>
            <div className="relative sm:p-8 pt-6 pr-6 pb-6 pl-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white font-geist">Featured Listings</h2>
                <a href="#" className="text-sm text-white/60 hover:text-white font-geist">See all</a>
              </div>
              {/* Grid of project cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {projects.map((project) => (
                  <article key={project.id} className="group overflow-hidden bg-neutral-900/90 border border-white/10 rounded-xl">
                    <div className="relative aspect-[16/10]">
                      <div className="relative w-full h-full">
                        <Image
                          src={project.image}
                          alt={`${project.title} rendering`}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          width={800}
                          height={500}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                        {/* Status badge with glass-like styling */}
                        <div className={`absolute top-3 left-3 text-[11px] font-medium ${project.statusColor} backdrop-blur-sm rounded-full px-2.5 py-1 border border-white/20 font-geist`}>
                          {project.status}
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-base font-semibold tracking-tight text-neutral-100 font-geist">{project.title}</h3>
                          <p className="text-xs text-neutral-400 mt-1 flex items-center gap-1 font-geist">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin w-3.5 h-3.5 stroke-[1.5]">
                              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                              <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            {project.location}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-semibold text-neutral-100 font-geist">{project.funding}</div>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <button className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/10 text-neutral-200 hover:bg-white/10">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-folder-closed w-3.5 h-3.5 stroke-[1.5]">
                            <path d="M3 7a2 2 0 0 1 2-2h3.17a2 2 0 0 1 1.41.59L11 6h6a2 2 0 0 1 2 2v2H3Z"></path>
                            <path d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8"></path>
                          </svg>
                        </button>
                        <button className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/10 text-neutral-200 hover:bg-white/10">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-text w-3.5 h-3.5 stroke-[1.5]">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"></path>
                            <path d="M14 2v6h6"></path>
                            <path d="M16 13H8"></path>
                            <path d="M16 17H8"></path>
                            <path d="M10 9H8"></path>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectCards;