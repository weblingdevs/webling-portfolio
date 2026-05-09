export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f5f0] text-black overflow-x-hidden">
      <nav className="fixed top-0 left-0 w-full bg-[#f5f5f0]/90 backdrop-blur-md z-50 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">webling.</h1>

          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#about" className="hover:opacity-60 transition">About</a>
            <a href="#experience" className="hover:opacity-60 transition">Experience</a>
            <a href="#skills" className="hover:opacity-60 transition">Skills</a>
            <a href="#contact" className="hover:opacity-60 transition">Contact</a>
          </div>
        </div>
      </nav>

      <section className="pt-36 pb-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm mb-5 text-black/60">
              Future Technologies Enthusiast
            </p>

            <h1 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight mb-8">
              Chijioke <br /> Okonkwo
            </h1>

            <p className="text-lg md:text-xl leading-relaxed text-black/70 max-w-xl mb-10">
              IT Support Specialist, Graphic Designer, and Tech Creative with experience across telecom, startups, cybersecurity, digital design, and Microsoft 365 administration.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.linkedin.com/in/chijioke-okonkwo"
                target="_blank"
                className="px-6 py-3 bg-black text-white rounded-full hover:scale-105 transition"
              >
                LinkedIn
              </a>

              <a
                href="https://x.com/weblingdevsph"
                target="_blank"
                className="px-6 py-3 border border-black rounded-full hover:bg-black hover:text-white transition"
              >
                X / Twitter
              </a>

              <a
                href="https://instagram.com/weblingdevs"
                target="_blank"
                className="px-6 py-3 border border-black rounded-full hover:bg-black hover:text-white transition"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute w-72 h-72 md:w-96 md:h-96 bg-black/5 rounded-full blur-3xl"></div>

            <img
              src="/passport.png"
              alt="Chijioke Okonkwo"
              className="relative w-[340px] md:w-[460px] object-cover rounded-[2rem] shadow-2xl border border-black/10"
            />
          </div>
        </div>
      </section>

      <section id="about" className="py-24 px-6 border-t border-black/10 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <p className="uppercase tracking-[0.25em] text-sm text-black/50 mb-4">
              About
            </p>

            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
              Passionate about technology, support, and digital experiences.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-black/70">
            <p>
              I work at the intersection of IT support, cybersecurity awareness, Microsoft 365 administration, design, and emerging technologies.
            </p>

            <p>
              Over the years, I have supported users in telecom environments, managed Microsoft services, handled technical troubleshooting, contributed to startup ecosystems, and created digital designs for brands and events.
            </p>

            <p>
              I am also deeply interested in AI, IoT, and how future technologies can improve user experience, business operations, and security.
            </p>
          </div>
        </div>
      </section>

      <section id="skills" className="py-24 px-6 bg-black text-white">
        <div className="max-w-6xl mx-auto">
          <p className="uppercase tracking-[0.25em] text-sm text-white/50 mb-4">
            Skills
          </p>

          <h2 className="text-4xl md:text-5xl font-black mb-14">
            Tools & Expertise
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Microsoft 365',
              'IT Support',
              'Cybersecurity Awareness',
              'Office 365 Administration',
              'Graphic Design',
              'Active Directory',
              'Outlook & Teams',
              'Brand Identity Design',
              'Technical Troubleshooting',
              'Startup Community Support',
              'WordPress',
              'AI & IoT Enthusiasm'
            ].map((skill, index) => (
              <div
                key={index}
                className="border border-white/10 rounded-3xl px-6 py-8 text-lg hover:bg-white hover:text-black transition duration-300"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-black/10 py-8 px-6 bg-[#f5f5f0]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-black/60">
          <p>© 2026 Webling. Built by Chijioke Okonkwo.</p>

          <div className="flex gap-5">
            <a href="https://x.com/weblingdevsph" target="_blank">X</a>
            <a href="https://instagram.com/weblingdevs" target="_blank">Instagram</a>
            <a href="https://www.linkedin.com/in/chijioke-okonkwo" target="_blank">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
