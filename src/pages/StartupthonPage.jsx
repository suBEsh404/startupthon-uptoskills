import React, { useState, useEffect, useRef } from 'react';
import SlideIn from '../components/SlideIn'
import galleryRunner1 from '../../assets/2.0-gallery/runner1.png'
import galleryRunner2 from '../../assets/2.0-gallery/runner2.png'
import galleryWinner from '../../assets/2.0-gallery/winner.png'
import aboutImg from '../../assets/2.0-gallery/about.png'
import certificateImg from '../../assets/2.0-gallery/certificate.png'
import bannerImg from '../../assets/banner.png'
import communityImg from '../../assets/2.0-gallery/community.png'
import studentsImg from '../../assets/2.0-gallery/student.png'
import startupImg from '../../assets/2.0-gallery/startup.png'
import researcherImg from '../../assets/2.0-gallery/researcher.png'
import logoImg from '../../assets/logo.png'
import { Timeline } from '../components/ui/timeline'
import DecryptedText from '../components/ui/shadcn-io/decrypted-text'
import { BackgroundPaths } from '../components/ui/shadcn-io/background-paths'
import { PinContainer } from '../components/ui/3d-pin'
import { BorderBeam } from '../components/ui/border-beam'
import { ThemeSwitcher } from '../components/ui/shadcn-io/theme-switcher'
import seedImg from '../../assets/2.0-gallery/seed.png'
import longImg from '../../assets/2.0-gallery/long.png'
import marketImg from '../../assets/2.0-gallery/market.png'
import bootcampImg from '../../assets/2.0-gallery/bootcamp.png'
import mentorshipImg from '../../assets/2.0-gallery/mentorship.png'
import firstImg from '../../assets/2.0-gallery/first.png'
import secondImg from '../../assets/2.0-gallery/second.png'
import thirdImg from '../../assets/2.0-gallery/third.png'


export default function StartupthonPage() {
  const containerRef = useRef(null)
  const [lightbox, setLightbox] = React.useState({ open: false, src: null, index: 0 })

  useEffect(() => {
    const root = containerRef.current
    if (!root || typeof window === 'undefined') return

    const sections = root.querySelectorAll('section, footer')

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })

    sections.forEach((section) => {
      section.classList.add('slide-group')
      
      const els = section.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,button,span,blockquote,a')
      els.forEach((el, idx) => {
        if (!el.classList.contains('slide-in')) {
          el.classList.add('slide-in', 'slide-from-up')
          el.style.setProperty('--slide-index', idx)
        }
        observer.observe(el)
      })
    })

    return () => observer.disconnect()
  }, [])

 
  
  const offerItems = [
    { image: seedImg, icon: '💰', title: 'Seed Grants & Funding', description: 'Access to seed funding and investment opportunities', detail: 'Receive hands-on support preparing pitches and grant proposals to improve funding success.' },
    { image: longImg, icon: '📈', title: 'Long-Term Impact', description: 'Build sustainable solutions with lasting impact', detail: 'Work on scalable approaches that prioritise user value and long-term growth metrics.' },
    { image: marketImg, icon: '🤝', title: 'Market Access', description: 'Connect with industry partners and customers', detail: 'Get introductions to potential pilot partners and channels to reach early adopters.' },
    { image: bootcampImg, icon: '📚', title: 'Bootcamps', description: 'Intensive training and skill development', detail: 'Participate in focused workshops that teach practical product, design and growth techniques.' },
    { image: communityImg, icon: '🧑‍🤝‍🧑', title: 'Community', description: 'Join exclusive network of innovators', detail: 'Become part of a supportive alumni network for continued feedback, hiring and collaboration.' },
    { image: mentorshipImg, icon: '💡', title: 'Mentorship', description: 'Guidance from industry leaders', detail: 'Receive 1:1 mentor sessions to refine strategy, go-to-market plans and technical decisions.' },
  ];

  const whoCanParticipate = [
    { image: startupImg, icon: '🚀', title: 'Early Stage Startups', description: 'Teams with working prototypes or MVPs' },
    { image: studentsImg, icon: '🧑‍🎓', title: 'Student Teams', description: 'College students with innovative ideas' },
    { image: researcherImg, icon: '👨‍🔬', title: 'Researchers', description: 'Academic researchers with commercial potential' },
  ];

  const timelineEvents = [
    {
      date: '15 Nov',
      title: 'Registration',
      range: '2025-11-15 07:19 - 2025-11-30 23:59',
      details: 'Register now to secure your spot before the doors open to something unprecedented.'
    },
    {
      date: '1 Dec',
      title: 'Team Formation',
      range: '2025-12-01 00:00 - 2025-12-05 23:59',
      details: 'Team up with 2–3 members and build stronger ideas together.'
    },
    {
      date: '6 Dec',
      title: 'Idea Submission',
      range: '2025-12-06 00:00 - 2025-12-10 23:59',
      details: 'Submit your detailed plan.'
    },
    {
      date: '11 Dec',
      title: 'Prototype Submission',
      range: '2025-12-11 00:00 - 2025-12-15 23:59',
      details: 'Submit your prototype.'
    },
    {
      date: '16 Dec',
      title: 'Meeting',
      range: '2025-12-16 00:00 - 2025-12-16 23:59',
      details: 'Motivational session by Co‑Founder/CXO or invited speaker.'
    },
    {
      date: '17 Dec',
      title: 'Judgement',
      range: '2025-12-17 00:00 - 2025-12-20 23:59',
      details: 'Analysis of best ideas and evaluation.'
    },
    {
      date: '21 Dec',
      title: 'Final Result',
      range: '2025-12-21 00:00 - 2025-12-22 23:59',
      details: 'Final results announced and prizes awarded to winners.'
    },
  ];

  const timelineData = timelineEvents.map(ev => ({
    title: `${ev.date} — ${ev.title}`,
    content: (
      <div className="mb-6">
        <p className="text-sm text-gray-600">{ev.details}</p>
        <p className="text-xs text-gray-400 mt-2">{ev.range}</p>
      </div>
    )
  }))

  const prizes = [
    { position: '20000 Cash Prize and Winner Certificate', amount: '20000', bgColor: 'from-orange-500 to-pink-500' },
    { position: '15000 Cash Prize and 1st Runner-up Certificate', amount: '15000', bgColor: 'from-purple-500 to-indigo-500' },
    { position: '10000 Cash Prize and 2nd Runner-up Certificate', amount: '10000', bgColor: 'from-red-500 to-yellow-500' },
  ];

  const contactInfo = [
    { icon: '✉️', title: 'Email Us', detail: 'support@uptoskills.in' },
    { icon: '📞', title: 'Call Us', detail: '+91 93197 72294' },
  ];

  const challengeTracks = [
    {
      image: communityImg,
      title: 'Solve What Others Ignore',
      description: 'Real-world blindspots become your proving ground.',
      blurb: 'Hunt the overlooked problems everyone else skips — small, repetitive pains often hide big opportunities. Use observation, empathy, and lightweight experiments to validate ideas quickly.'
    },
    {
      image: studentsImg,
      title: 'Innovate Beyond Limits',
      description: 'Dig deep to break patterns and rewrite rules will thrive.',
      blurb: 'Push past constraints and prototype boldly — radical ideas succeed when refined through fast iteration. Focus on impact, not perfection, and iterate with user feedback.'
    },
  ];

  const champions = [
    { position: 'Winner', name: 'VisionV-Soft', affiliation: 'TIET & IIT Kanpur', amount: '50,000' },
    { position: '1st Runner-up', name: 'Okynus', affiliation: 'NFSU', amount: '30,000' },
    { position: '2nd Runner-up', name: 'Drowsey Drivers', affiliation: 'Sarvajnik College', amount: '20,000' },
  ];

  const galleryImages = [
    galleryWinner,
    galleryRunner1,
    galleryRunner2,
  ];

  
  const sectionTitleClasses = "text-3xl md:text-4xl font-extrabold text-slate-900 mb-10";
  const cardClasses = "bg-gray-800 p-6 rounded-xl shadow-lg transform hover:scale-[1.01] transition-all duration-300 text-slate-900";
  const buttonPrimaryClasses = "bg-[#FF5A00] hover:bg-[#E54F00] text-white font-bold py-3 px-8 rounded-lg shadow-xl text-lg ";

  return (
    <div ref={containerRef} className="theme-bg font-sans antialiased min-h-screen">

        
        <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <BackgroundPaths />
          </div>
          <div className="absolute top-6 right-6 z-30">
            <ThemeSwitcher defaultValue="system" />
          </div>
          <div className="relative z-20 p-4 flex flex-col items-center justify-center h-full">
          <img src={logoImg} alt="UptoSkills Logo" className="w-28 md:w-36 lg:w-44 mb-4" />
          <h2 className="hero-title text-[8rem] md:text-[14rem] lg:text-[18rem] xl:text-[22rem] 2xl:text-[26rem] font-extrabold leading-tight tracking-tight">
            <DecryptedText 
              text="HACKATHON" 
              animateOn="hover"
              speed={100}
              maxIterations={15}
              sequential={true}
              className="hero-title"
            />
          </h2>
          <p className="hero-subtitle text-md md:text-xl text-gray-900 mt-2 italic">Stop Dreaming. Start Doing.</p>

        </div>
      </section>

      
      <section className="section-divider bg-gray-900 py-6 md:py-8 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
                { label: 'Duration', value: 'Nov 15 - Dec 22', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg> },
                { label: 'Mode', value: 'Offline', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg> },
                { label: 'Team Size', value: '1-3', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg> },
                { label: 'Prize Pool', value: '20000', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
            ].map((item, index) => (
                <div key={index} className="flex flex-col sm:flex-row  items-start space-x-3 bg-gray-800 p-7 rounded-xl">
                    <div className="text-[#FF5A00]">{item.icon}</div>
                    <div className='text-start '>
                      <p className="text-xs text-gray-400">{item.label}</p>
                      <p className="font-semibold text-slate-900">{item.value}</p>
                    </div>
                </div>
            ))}
        </div>
        <div className="text-center py-6">
        <a
          href="https://uptoskills.com/events/55961477/register"
          target="_blank"
          rel="noopener noreferrer"
          className={`${buttonPrimaryClasses} text-base inline-block text-center`}
        >
          Register Now - FREE
        </a>
      </div>
      </section>
      
      
      <section className="section-divider py-16 md:py-24 about-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
            <h2 className={sectionTitleClasses}>About Hackathon</h2>
            <p className="text-lg md:text-xl italic leading-relaxed text-gray-300 mb-4">
              The UptoSkills Hackathon stands as a powerful platform where innovation meets opportunity. Designed to inspire young minds to think boldly and build fearlessly, this hackathon brings together passionate learners, creators, and problem-solvers from diverse domains. It encourages participants to push boundaries, experiment with new ideas, and transform challenges into impactful solutions. Through teamwork, creativity, and continuous learning, the UptoSkills Hackathon empowers individuals to grow their skills, showcase their talent, and contribute to real-world change. It isn’t just an event—it's a journey of discovery, growth, and limitless possibilities.
            </p>
          </div>
          <div className="flex justify-center md:justify-end">
            <img src={aboutImg} alt="About Startupthon" className="w-full max-w-xl rounded-lg shadow-xl object-cover h-64 md:h-96" />
          </div>
        </div>
      </section>
       
      <section className="section-divider py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center challenge-section">
        <h2 className={sectionTitleClasses}>Challenge Tracks</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {challengeTracks.map((track, index) => (
            <div key={index} className="rounded-xl overflow-hidden shadow-lg group bg-transparent">
              <div className="overflow-hidden">
                <img src={track.image} alt={track.title} className="w-full h-64 md:h-72 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>

                <div className="p-6 text-left bg-transparent">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{track.title}</h3>
                <p className="text-gray-300 mb-2">{track.description}</p>
                {track.blurb && (
                  <p className="text-gray-400 italic mt-2 max-w-lg font-d-semibold">{track.blurb}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
       
      <section className="section-divider py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center champions-section">
        <h2 className={sectionTitleClasses}>Startupthon 2.0 Champions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {champions.map((champion, index) => {
            const positionImages = [firstImg, secondImg, thirdImg];
            const beamColorsA = ['via-orange-400', 'via-blue-500', 'via-green-400'];
            const beamColorsB = ['via-pink-400', 'via-indigo-400', 'via-emerald-300'];
            const beamA = beamColorsA[index] || beamColorsA[0];
            const beamB = beamColorsB[index] || beamColorsB[0];
            const borderColorClass = index === 0 ? 'border-[#FF5A00]' : index === 1 ? 'border-[#3B82F6]' : 'border-[#22C55E]';
            const beamColorFrom = index === 0 ? '#ff5a00' : index === 1 ? '#3B82F6' : '#22C55E';
            const beamColorTo = index === 0 ? '#ff8a50' : index === 1 ? '#60A5FA' : '#86EFAC';
            return (
              <div key={index} className={`relative overflow-hidden p-4 bg-transparent champion-card ${borderColorClass} border-2 rounded-xl shadow-xl flex flex-col items-center text-center`}>
                <img 
                  src={positionImages[index]}
                  alt={champion.position}
                  className="w-20 h-20 object-contain mb-3"
                />
                <h4 className="text-xl font-bold text-slate-900 mb-1">{champion.name}</h4>
                <p className="text-sm text-gray-400 mb-1">{champion.affiliation}</p>
                <p className="text-2xl font-extrabold text-[#FFD700]">₹{champion.amount}</p>

                <BorderBeam
                  duration={8}
                  size={100}
                  borderWidth={2}
                  colorFrom={beamColorFrom}
                  colorTo={beamColorTo}
                />
              </div>
            );
          })}
        </div>
      </section>

      
      <section className="section-divider py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center gallery-section">
        <h2 className={sectionTitleClasses}>Startupthon 2.0 Gallery</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {galleryImages.map((src, index) => (
            <div key={index} className="p-1">
              <div
                role="button"
                tabIndex={0}
                onClick={() => setLightbox({ open: true, src, index })}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setLightbox({ open: true, src, index }) }}
                className="w-full h-56 bg-transparent rounded-lg shadow-md transition duration-300 cursor-pointer flex items-center justify-center overflow-hidden p-2"
              >
                <img
                  src={src}
                  alt={`Gallery 2.0 image ${index + 1}`}
                  className="max-w-full max-h-full object-contain rounded-md"
                />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-slate-600 max-w-7xl mx-auto leading-relaxed italic font-semibold px-4 sm:px-6 lg:px-8">
          Startupthon 2.0 by Uptoskills is an intensive, hands-on program where teams rapidly prototype real-world solutions with direct mentor support, focused workshops, and iterative user testing. Participants receive actionable feedback that accelerates learning and helps validate product-market fit quickly. Beyond prizes, the event creates pathways to pilots, partnerships, and early-stage funding—leaving teams with stronger prototypes and clear next steps.
        </p>
      </section>

      
      {lightbox.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox({ open: false, src: null, index: 0 })}
        >
          <div className="relative max-w-4xl w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <button
              className="absolute top-2 right-2 z-60 bg-white bg-opacity-90 rounded-full p-2 text-gray-800 hover:bg-opacity-100"
              onClick={() => setLightbox({ open: false, src: null, index: 0 })}
              aria-label="Close"
            >
              ✕
            </button>
            <img src={lightbox.src} alt="Expanded gallery" className="w-full h-auto max-h-[80vh] object-contain rounded-lg shadow-xl" />
            
            <button
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-2 text-gray-800 hover:bg-opacity-100"
              onClick={() => {
                const prev = (lightbox.index - 1 + galleryImages.length) % galleryImages.length
                setLightbox({ open: true, src: galleryImages[prev], index: prev })
              }}
              aria-label="Previous"
            >
              ‹
            </button>
            <button
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-2 text-gray-800 hover:bg-opacity-100"
              onClick={() => {
                const next = (lightbox.index + 1) % galleryImages.length
                setLightbox({ open: true, src: galleryImages[next], index: next })
              }}
              aria-label="Next"
            >
              ›
            </button>
          </div>
        </div>
      )}

      
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 perks-section">
        <h2 className={sectionTitleClasses}>Event Perks :</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className={`${cardClasses} certificate-card`}>
            <h3 className="text-xl font-semibold mb-4 text-slate-900">Certificate Preview</h3>
            <div className="overflow-hidden rounded-lg">
              <img src={certificateImg} alt="Certificate Preview" className="w-full h-auto object-contain" />
            </div>
            <p className="text-sm text-gray-700 mt-4 -mx-6 pl-[25px]">
              Participants will receive certificates and rewards. Winners will receive cash prize and mentorship opportunities.
            </p>
          </div>

          <div className="text-base font-normal text-gray-300 leading-9">
              <p className="italic">
                Winners receive a Winner certificate and cash prize (₹20,000); 1st and 2nd runner‑ups receive runner‑up certificates and cash. All participants receive a participation certificate. Top teams gain targeted 1:1 mentorship, business development support, and product/technical guidance, plus introductions to pilot partners and potential incubation with seed grants and cloud/tool credits for prototyping. Winners are invited to demo days, receive digital certificates and badges, and are given prioritized access to investor office hours and media exposure. Continued support includes structured follow‑up mentorship, tailored workshops (pitch practice, growth, and user research), introductions to partners and investors, and consideration for accelerator or pilot funding. Selected teams may also be eligible for short-term incubation support and technical credits to help turn prototypes into pilots; eligibility and next steps will be communicated after results are announced.
              </p>
          </div>
        </div>
      </section>

      
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center offer-section">
        <h2 className={sectionTitleClasses}>What We Offer</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {offerItems.map((item, index) => (
            <div key={index} className={cardClasses + ' offer-card'}>
              {item.image ? (
                <img src={item.image} alt={item.title} className="w-full h-40 object-cover rounded-xl mb-4" />
              ) : (
                <span className="text-5xl block mb-4">{item.icon}</span>
              )}
              <h4 className="text-xl font-semibold mb-2 text-slate-900">{item.title}</h4>
              <p className="text-sm text-gray-300">{item.description}</p>
              {item.detail && <p className="text-sm text-gray-400 mt-2">{item.detail}</p>}
            </div>
          ))}
        </div>
      </section>

      
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center who-section">
        <h2 className={sectionTitleClasses}>Who Can Participate</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whoCanParticipate.map((item, index) => (
            <div key={index} className={cardClasses + ' who-card'}>
              {item.image ? (
                <img src={item.image} alt={item.title} className="w-full h-40 object-cover rounded-xl mb-4" />
              ) : (
                <span className="text-5xl block mb-4">{item.icon}</span>
              )}
              <h4 className="text-xl font-semibold mb-2 text-slate-900">{item.title}</h4>
              <p className="text-sm text-gray-400">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
      
      <section className="py-16 md:py-24 bg-[#FF5A00] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-12">Prizes & Rewards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {prizes.map((prize, index) => {
              const positionImages = [firstImg, secondImg, thirdImg];
              const hoverTextColors = ['text-[#FF5A00]', 'text-[#3B82F6]', 'text-[#22C55E]'];
              return(
                <div key={index} className="h-80 w-full flex items-center justify-center">
                  <PinContainer title={prize.position} href="#" className={hoverTextColors[index]}>
                    <div className="flex basis-full flex-col p-3 tracking-tight text-white sm:basis-1/2 w-64 h-64">
                      <div className="flex justify-center mb-3">
                        <img 
                          src={positionImages[index]}
                          alt={prize.position}
                          className="w-20 h-20 object-contain"
                        />
                      </div>
                      <h3 className="text-center text-2xl font-bold mb-2 text-white">{prize.position}</h3>
                      <p className="text-center text-3xl font-extrabold text-yellow-300">₹{prize.amount}</p>
                    </div>
                  </PinContainer>
                </div>
              );
            })}
          </div>
        </div>
      </section>

     

      


      
      <section className="py-16 md:py-24 contact-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className={sectionTitleClasses}>Contact Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {contactInfo.map((item, index) => {
            if (item.title === 'Email Us') {
              const to = encodeURIComponent(item.detail)
              const subject = encodeURIComponent('Startupthon Inquiry')
              const body = encodeURIComponent('Hello Uptoskills,%0A%0AI have a question about Startupthon:')
              const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`
              const mailto = `mailto:${item.detail}?subject=Startupthon%20Inquiry&body=Hello%20Uptoskills,%0A%0AI%20have%20a%20question%20about%20Startupthon:`

              return (
                <a key={index} href={gmailUrl} target="_blank" rel="noopener noreferrer" className="p-8 bg-gray-800 rounded-xl shadow-lg flex flex-col items-center hover:bg-gray-700 transition duration-300 contact-card">
                  <span className="text-6xl block mb-4">{item.icon}</span>
                  <h4 className="text-xl font-semibold text-slate-900 mb-2">{item.title}</h4>
                  <p className="text-lg text-gray-300">{item.detail}</p>
                </a>
              )
            }

            return (
              <div key={index} className="p-8 bg-gray-800 rounded-xl shadow-lg flex flex-col items-center hover:bg-gray-700 transition duration-300 contact-card">
                <span className="text-6xl block mb-4">{item.icon}</span>
                <h4 className="text-xl font-semibold text-slate-900 mb-2">{item.title}</h4>
                <p className="text-lg text-gray-300">{item.detail}</p>
              </div>
            )
          })}
        </div>
      </section>

      
      <section className="section-divider py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Timeline data={timelineData} />
        </div>
      </section>


      <section className="py-16 md:py-24 cta-section from-[#FF5A00] to-[#FF9000] text-slate-900 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-slate-900">Ready to Build the Future?</h2>
          <h2 className="mt-6 text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight">
            <span
              className="bg-clip-text text-transparent"
              style={{
                background: 'linear-gradient(90deg, #FF5A00 0%, #FF4DA8 30%, #8B6BFF 65%, #14C2FF 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text'
              }}
            >
              STARTUPTHON 3.0 EVENT
            </span>
          </h2>
          <p className="text-xl text-slate-900 opacity-95 mb-8">
            Join 500+ innovators. Transform your idea into reality.
          </p>
          <a
            href="https://uptoskills.com/events/55961477/register"
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonPrimaryClasses} text-xl inline-block text-center`}
          >
            Register for Startupthon 3.0
          </a>
          <p className="text-sm text-slate-900 opacity-80 mt-4">Registration closes Nov 30</p>
        </div>
      </section>

      
      <footer className="bg-gray-900 py-16 text-gray-400 text-sm text-center">
       
          <p>&copy; {new Date().getFullYear()} Uptoskills. All rights reserved.</p>
        
      </footer>

      </div>)}