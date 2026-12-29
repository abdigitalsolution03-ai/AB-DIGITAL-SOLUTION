import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import PageTransition from '@/components/PageTransition'
import AnimatedSection from '@/components/AnimatedSection'
import YoutubeEmbed from '@/components/YoutubeEmbed'

const hardcodedTeam = [
  { name: 'Avnish Yadav', role: 'Founder', bio: 'Visionary founder driving digital strategy and brand growth for every client.', color: '#60A5FA', image: '/team/avnish-founder.svg?v=4', photoStyle: { width: '153.2%', left: '-26.4%', top: '-48.5%' } },
  { name: 'Boby Singh', role: 'Founder', bio: 'Founder managing operations and making sure every client project succeeds.', color: '#FF4D4D', image: '/team/page_2.png', photoStyle: { width: '157.4%', left: '-28.7%', top: '-48.4%' } },
  { name: 'Ansh', role: 'Business Head', bio: 'Plans and shoots high converting business ad campaigns for growing brands.', color: '#EC4899', image: '/team/page_4.png', photoStyle: { width: '157.4%', left: '-28.7%', top: '-48.4%' } },
  { name: 'Ansh', role: 'Social Media Manager', bio: 'Manages social media growth, content calendars and daily engagement.', color: '#8B5CF6', image: '/team/ansh_smm.png', photoStyle: { width: '157.4%', left: '-28.7%', top: '-48.4%' } },
  { name: 'Abhay Sharma', role: 'Video Editor', bio: 'Edits reels and long form videos focused on retention and growth.', color: '#10B981', image: '/team/abhay-sharma.svg?v=3', photoStyle: { width: '100%', left: '0%', top: '0%' } },
  { name: 'Subham', role: 'Performance Marketer', bio: 'Runs data driven Meta and Google Ads campaigns for maximum ROI.', color: '#EF4444', image: '/team/page_6.png', photoStyle: { width: '157.4%', left: '-28.7%', top: '-48.4%' } },
  { name: 'Shubham', role: 'Software Engineer', bio: 'Builds scalable web applications and robust backend systems with clean code.', color: '#10B981', image: '/team/subham.png', photoStyle: { width: '157.4%', left: '-28.7%', top: '-26.3%' } },
  { name: 'Pooja', role: 'Graphic Designer', bio: 'Designs thumbnails, social creatives and premium brand visuals daily.', color: '#F59E0B', image: '/team/page_8.png', photoStyle: { width: '157.4%', left: '-28.7%', top: '-48.4%' } },
]

export default function Team() {
  const [teamMembers] = useState(hardcodedTeam)
  return (
    <PageTransition>
      <Helmet>
        <title>Our Team | AB DIGITAL SOLUTION</title>
        <meta name="description" content="Meet the creative minds behind AB DIGITAL SOLUTION. Our team of experts delivers digital marketing excellence." />
      </Helmet>

      <section className="pt-32 pb-20 px-6" style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f5f9ff 100%)' }}>
        <div className="max-w-[1280px] mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold tracking-[0.2em] uppercase"
              style={{ backgroundColor: '#e8f1fe', color: '#2563EB' }}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#2563EB' }} />
              Our Team
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mt-6 tracking-tight" style={{ color: '#0f1e3d' }}>
              Meet <span style={{ color: '#2563EB' }}>Our Team</span>
            </h1>
            <p className="mt-5 max-w-2xl mx-auto text-lg" style={{ color: '#4b5563' }}>
              A powerhouse of creative strategists, tech wizards, and marketing mavericks — we don't just follow trends, we set them.
            </p>
            <div className="mx-auto mt-6 h-1 w-16 rounded-full" style={{ backgroundColor: '#2563EB' }} />
          </AnimatedSection>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
            {teamMembers.map((member, i) => (
              <div key={`${member.name}-${member.role}-${i}`} className="text-center group px-2">
                {member.image ? (
                  <div
                    className="relative overflow-hidden w-[min(40vw,10rem)] h-[min(40vw,10rem)] sm:w-48 sm:h-48 lg:w-56 lg:h-56 mx-auto rounded-full group-hover:scale-105 transition-transform"
                    style={{ boxShadow: '0 0 0 6px #ffffff, 0 0 0 8px #dbeafe, 0 18px 36px rgba(37, 99, 235, 0.18)' }}
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      className="absolute max-w-none"
                      style={member.photoStyle}
                    />
                  </div>
                ) : (
                  <div
                    className="w-[min(40vw,10rem)] h-[min(40vw,10rem)] sm:w-48 sm:h-48 lg:w-56 lg:h-56 mx-auto rounded-full flex items-center justify-center text-4xl font-bold text-white"
                    style={{ backgroundColor: member.color, boxShadow: '0 0 0 6px #ffffff, 0 0 0 8px #dbeafe, 0 18px 36px rgba(37, 99, 235, 0.18)' }}
                  >
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                )}
                <h3 className="text-xl font-bold mt-6 mb-1" style={{ color: '#0f1e3d' }}>{member.name}</h3>
                <p className="text-sm font-semibold mb-3" style={{ color: '#2563EB' }}>{member.role}</p>
                <p className="text-sm leading-relaxed max-w-[260px] mx-auto" style={{ color: '#6b7280' }}>{member.bio}</p>
                {member.videoUrl && (
                  <div className="mt-5">
                    <YoutubeEmbed url={member.videoUrl} title={`${member.name} video`} />
                  </div>
                )}
              </div>
            ))}
          </div>

          <AnimatedSection className="mt-20">
            <div
              className="rounded-3xl px-8 py-10 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6"
              style={{ background: 'linear-gradient(90deg, #eef4ff 0%, #e0ecff 100%)' }}
            >
              <div className="text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold" style={{ color: '#0f1e3d' }}>Want to work with us?</h2>
                <p className="mt-1" style={{ color: '#4b5563' }}>Let's build something great together.</p>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  to="/careers"
                  className="rounded-full px-7 py-3 font-semibold text-white transition-transform hover:scale-105"
                  style={{ backgroundColor: '#2563EB' }}
                >
                  Join Our Team →
                </Link>
                <Link
                  to="/services"
                  className="rounded-full px-7 py-3 font-semibold transition-transform hover:scale-105"
                  style={{ backgroundColor: '#ffffff', color: '#0f1e3d', border: '1px solid #c7d7f5' }}
                >
                  Explore Our Services →
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  )
}
