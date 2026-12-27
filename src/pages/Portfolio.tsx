import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import SocialIcon from '@/components/SocialIcon';

const categories = ["All", "Education", "Media & Creators", "Hospitality & Travel", "Jewellery & Lifestyle", "Legal & Finance", "Real Estate"];

interface Project {
  title: string;
  category: string;
  industry: string;
  description: string;
  color: string;
  image?: string;
  videoUrl?: string;
  videoThumb?: string;
  channelAvatar?: string;
  instagramUrl?: string;
  metrics: string[];
}

const hardcodedProjects: Project[] = [
  { title: "Mehrunisa by Shamitta", category: "Jewellery", industry: "Jewellery & Lifestyle", description: "Instagram management and brand content for Mehrunisa by Shamitta, a heritage jewellery brand.", color: "#8B5CF6", image: "/portfolio-covers/mehrunisa-cover.svg", instagramUrl: "https://www.instagram.com/mehrunisa_byshamitta", metrics: ["Instagram Management", "Brand Content", "Post Design"] },
  { title: "Devsha Jungle Resort", category: "Resort", industry: "Hospitality & Travel", description: "Instagram management and brand content for Devsha Jungle Resort, a luxury jungle resort in Jim Corbett.", color: "#4D7AFF", image: "/portfolio-covers/devsha-jungle-resort-cover.svg", instagramUrl: "https://www.instagram.com/devshajungleresort", metrics: ["Instagram Management", "Brand Content", "Reels"] },
  { title: "Vanasthali Public School", category: "School", industry: "Education", description: "Instagram management and brand content for Vanasthali Public School, Vasundhara, Ghaziabad.", color: "#8B5CF6", image: "/portfolio-covers/vanasthali-public-school-cover.svg", instagramUrl: "https://www.instagram.com/vanasthalipublicschool_3", metrics: ["Instagram Management", "Brand Content", "Reels"] },
  { title: "Aapka Travel Sathi", category: "Travel", industry: "Hospitality & Travel", description: "Instagram management and travel content for Aapka Travel Sathi.", color: "#60A5FA", image: "/portfolio-covers/aapka-travel-sathi-cover.svg", instagramUrl: "https://www.instagram.com/aapka_travel_sathi1", metrics: ["Instagram Management", "Travel Content", "Reels"] },
  { title: "Lawfine Care", category: "Legal", industry: "Legal & Finance", description: "Instagram posts, paid ads & video editing for a legal services brand.", color: "#FF4D4D", image: "/portfolio-covers/lawfine-care-cover.svg", instagramUrl: "https://www.instagram.com/lawyerpanelexpert", metrics: ["Instagram Marketing", "Meta Ads", "Video Editing"] },
  { title: "Charru Gupta", category: "Creator", industry: "Media & Creators", description: "YouTube video editing for content creator Charru Gupta.", color: "#4D7AFF", image: "/portfolio-covers/charru-gupta-cover.svg", videoUrl: "https://youtu.be/AzxXnDwudjs", videoThumb: "https://i.ytimg.com/vi/AzxXnDwudjs/hqdefault.jpg", metrics: ["Video Editing", "Reels"] },
  { title: "RP Physics", category: "Education", industry: "Education", description: "YouTube video editing for RP Physics by Rakesh Pandey — Class 11-12 physics made simple.", color: "#8B5CF6", image: "/portfolio-covers/rp-physics-cover.svg", videoUrl: "https://www.youtube.com/@RPPhysics", metrics: ["Video Editing", "YouTube", "Education"] },
  { title: "ATV News Bihar", category: "News Media", industry: "Media & Creators", description: "Logo and banner design for the ATV Bihar news channel.", color: "#FF4D4D", image: "/portfolio-covers/atv-bihar-cover.svg", videoUrl: "https://www.youtube.com/@AtvBihar", videoThumb: "https://i.ytimg.com/vi/50oa9NjCKxg/hqdefault.jpg", channelAvatar: "https://yt3.googleusercontent.com/LHmvmQ-K6O9t3ZgTrl0-V2rTRWnA1MnW4YrRSzUD8kIn6bt8SXi94IsZWf8VaK4oCUVNumt1THo=s200-c-k-c0x00ffffff-no-rj", metrics: ["Logo Design", "Banner Design", "Channel Branding"] },
  { title: "Anytime Impressions", category: "Creator", industry: "Media & Creators", description: "YouTube & Instagram handling — editing and everything for Anytime Impressions.", color: "#4D7AFF", image: "/portfolio-covers/anytime-impressions-cover.svg", videoUrl: "https://www.youtube.com/@Anytimeimpressions", videoThumb: "https://i.ytimg.com/vi/pBA2zZfg_Uo/hqdefault.jpg", channelAvatar: "https://yt3.googleusercontent.com/xHJ4KySUi9WmidIsJ8fbjhSAoX8R_Qb8T2X1mCubm6UlKIZYUrEPDRCdz2rtixx3ExHPS4mTb-Y=s200-c-k-c0x00ffffff-no-rj", metrics: ["YouTube + Instagram", "Editing", "Content"] },
  { title: "Suraj Paul", category: "Finance", industry: "Legal & Finance", description: "Instagram, LinkedIn & Facebook management, paid ads, Google My Business and video editing.", color: "#8B5CF6", image: "/portfolio-covers/gmd-thrivex-cover.svg", instagramUrl: "https://www.instagram.com/surajpaulprosperity", metrics: ["Instagram / LinkedIn / Facebook", "Paid Ads", "Google My Business", "Video Editing"] },
  { title: "MS Tutorials Vaishali", category: "Education", industry: "Education", description: "Post management, Google My Business, YouTube & Facebook handling with video editing.", color: "#60A5FA", image: "/portfolio-covers/ms-tutorials-cover.svg", instagramUrl: "https://www.instagram.com/m.s_tutorials_vaishali", metrics: ["Google My Business", "YouTube & Facebook", "Video Editing"] },
  { title: "Vidya Vibe Academy", category: "Education", industry: "Education", description: "Instagram management — posts & editing for VVA Vasundhara.", color: "#FF4D4D", image: "/portfolio-covers/vidya-vibe-cover.svg", instagramUrl: "https://www.instagram.com/vva_vasundhara", metrics: ["Instagram Management", "Posts", "Editing"] },
  { title: "Earthwell Infrabuild", category: "Real Estate", industry: "Real Estate", description: "Social media management and brand content for Earthwell Infrabuild Private Limited.", color: "#4D7AFF", image: "/portfolio-covers/earthwell-infrabuild-cover.svg", metrics: ["Social Media", "Brand Content", "Post Design"] },
  { title: "Prediction", category: "Astrology", industry: "Jewellery & Lifestyle", description: "Thumbnail and content design for Prediction, an astrology content brand.", color: "#8B5CF6", image: "/portfolio-covers/prediction-cover.svg", metrics: ["Thumbnail Design", "Content Design"] },
];

export default function Portfolio() {
  const [projects] = useState(hardcodedProjects);
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = projects.filter(
    (p) => activeCategory === "All" || p.industry === activeCategory
  );

  return (
    <>
      <Helmet>
        <title>Our Work | AB DIGITAL SOLUTION</title>
        <meta name="description" content="Explore our portfolio of successful digital marketing and web development projects. See how we've helped businesses achieve remarkable results." />
      </Helmet>

      <section className="bg-white pt-36 pb-24">
        <div className="max-w-[1280px] mx-auto px-6">
          <AnimatedSection className="text-center mb-10">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#60A5FA]/15 text-[#2563EB] text-xs font-bold tracking-[0.2em] uppercase">
              • Portfolio
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-[#0B1F4A] mt-5 tracking-tight">
              Our Work
            </h1>
            <div className="w-16 h-1 bg-[#60A5FA] rounded-full mx-auto mt-5" />
            <p className="text-slate-600 mt-5 max-w-2xl mx-auto text-base md:text-lg">
              We help brands grow with creativity, strategy and results.
              <br className="hidden md:block" />
              Explore some of our recent projects across industries.
            </p>
          </AnimatedSection>

          <AnimatedSection>
            <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                    activeCategory === cat
                      ? "bg-[#2563EB] border-[#2563EB] text-white shadow-lg shadow-blue-500/30"
                      : "bg-white border-slate-300 text-[#0B1F4A] hover:border-[#60A5FA] hover:text-[#2563EB]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </AnimatedSection>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => {
                const link = project.instagramUrl || project.videoUrl;
                const cover = project.videoThumb || project.image;
                return (
                  <motion.article
                    key={project.title}
                    layout
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ duration: 0.35, delay: i * 0.04, ease: "easeOut" }}
                    className="bg-white rounded-2xl overflow-hidden shadow-[0_10px_40px_rgba(11,31,74,0.10)] hover:shadow-[0_18px_50px_rgba(11,31,74,0.16)] transition-shadow duration-300 group flex flex-col"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden" style={{ backgroundColor: project.color }}>
                      {cover ? (
                        <img
                          src={cover}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-6xl font-black text-white/90 select-none">
                            {project.title.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      )}
                      {project.channelAvatar && (
                        <img
                          src={project.channelAvatar}
                          alt={`${project.title} channel`}
                          className="absolute bottom-3 left-3 w-9 h-9 rounded-full border-2 border-white bg-white object-cover shadow"
                        />
                      )}
                      {link && (
                        <a
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title}`}
                          className="absolute bottom-3 right-3 w-10 h-10 flex items-center justify-center rounded-full bg-white text-[#0B1F4A] shadow-lg hover:bg-[#2563EB] hover:text-white transition-colors duration-300"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
                          </svg>
                        </a>
                      )}
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <span className="text-[#2563EB] text-xs tracking-[0.18em] uppercase font-bold">
                        {project.category}
                      </span>
                      <h3 className="text-[#0B1F4A] text-xl font-extrabold mt-1.5">
                        {link ? (
                          <a href={link} target="_blank" rel="noopener noreferrer" className="hover:text-[#2563EB] transition-colors">
                            {project.title}
                          </a>
                        ) : (
                          project.title
                        )}
                      </h3>
                      <p className="text-slate-500 text-sm mt-2 flex-1">{project.description}</p>
                      <p className="text-slate-600 text-[13px] font-medium mt-4">
                        {project.metrics.join("  •  ")}
                      </p>
                      {(project.instagramUrl || project.videoUrl) && (
                        <div className="flex items-center gap-2 mt-4">
                          {project.instagramUrl && (
                            <a
                              href={project.instagramUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} on Instagram`}
                              className="w-9 h-9 flex items-center justify-center rounded-full border border-slate-200 text-[#0B1F4A] hover:bg-[#60A5FA] hover:border-[#60A5FA] transition-colors"
                            >
                              <SocialIcon platform="Instagram" className="w-4 h-4" />
                            </a>
                          )}
                          {project.videoUrl && (
                            <a
                              href={project.videoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} on YouTube`}
                              className="w-9 h-9 flex items-center justify-center rounded-full border border-slate-200 text-[#0B1F4A] hover:bg-[#FF4D4D] hover:border-[#FF4D4D] hover:text-white transition-colors"
                            >
                              <SocialIcon platform="YouTube" className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <p className="text-center text-slate-500 py-16">No projects in this category yet.</p>
          )}
        </div>
      </section>
    </>
  );
}
