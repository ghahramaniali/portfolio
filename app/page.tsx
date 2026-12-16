import { SvgComponent } from '@/components/SvgComponent';
import { SvgName } from '@/assets/svgs/svgName';

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-4 sm:px-8 py-4 sm:py-6">
        <a href="#" className="text-base sm:text-lg font-medium">Portfolio</a>
        <div className="flex gap-4 sm:gap-8">
          <a href="#work" className="text-xs sm:text-sm hover:opacity-60 transition-opacity">Work</a>
          <a href="#contact" className="text-xs sm:text-sm hover:opacity-60 transition-opacity">Contact</a>
        </div>
      </nav>

      <section className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-8 text-center">
        <p className="text-xs sm:text-sm mb-4 sm:mb-6 opacity-60 tracking-wide">SWIPE TO SEE WORK</p>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-3 sm:mb-4">Your Name</h1>
        <p className="text-lg sm:text-xl md:text-2xl opacity-80 mb-3 sm:mb-4">Your Title</p>
        <p className="text-sm sm:text-base opacity-60 max-w-md sm:max-w-lg leading-relaxed px-4">
          Your tagline or brief description here. Based in Your City.
        </p>
      </section>

      <section id="work" className="px-4 sm:px-8 py-16 sm:py-32 max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-16">Selected Work</h2>
        <div className="grid gap-8 sm:gap-12 md:grid-cols-2 lg:grid-cols-3">
          <ProjectCard
            title="Project One"
            company="Company Name"
            year="2024"
            description="Brief description of your first project goes here."
            imageSrc="/images/project-1.jpg"
          />
          <ProjectCard
            title="Project Two"
            company="Company Name"
            year="2024"
            description="Brief description of your second project goes here."
            imageSrc="/images/project-2.jpg"
          />
          <ProjectCard
            title="Project Three"
            company="Company Name"
            year="2024"
            description="Brief description of your third project goes here."
            imageSrc="/images/project-3.jpg"
          />
        </div>
      </section>

      <section id="contact" className="px-4 sm:px-8 py-16 sm:py-32 border-t border-black/10 dark:border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-xl sm:text-2xl font-bold mb-2">Let's Connect</h2>
            <p className="opacity-60 text-sm sm:text-base">Open to opportunities and collaborations</p>
          </div>
          <div className="flex gap-4 sm:gap-8 items-center flex-wrap justify-center">
            <a href="#" className="flex items-center gap-2 text-xs sm:text-sm hover:opacity-60 transition-opacity">
              <SvgComponent type={SvgName.LinkedIn} width={18} height={18} />
              LinkedIn
            </a>
            <a href="#" className="flex items-center gap-2 text-xs sm:text-sm hover:opacity-60 transition-opacity">
              <SvgComponent type={SvgName.Mail} width={18} height={18} />
              Email
            </a>
            <a href="#" className="flex items-center gap-2 text-xs sm:text-sm hover:opacity-60 transition-opacity">
              <SvgComponent type={SvgName.ExternalLink} width={18} height={18} />
              Resume
            </a>
          </div>
        </div>
      </section>

      <footer className="px-4 sm:px-8 py-8 sm:py-12 text-center text-xs sm:text-sm opacity-40">
        <p>© 2025 Your Name. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

function ProjectCard({ title, company, year, description, imageSrc }: { title: string; company: string; year: string; description: string; imageSrc?: string }) {
  return (
    <a href="#" className="group block">
      <div className="aspect-[4/3] bg-zinc-100 dark:bg-zinc-900 mb-4 sm:mb-5 overflow-hidden relative">
        {imageSrc ? (
          <img src={imageSrc} alt={title} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center opacity-30 group-hover:opacity-40 transition-opacity">
            <span className="text-xs sm:text-sm">Project Image</span>
          </div>
        )}
      </div>
      <h3 className="text-lg sm:text-xl font-medium mb-1 sm:mb-2 group-hover:opacity-60 transition-opacity">{title}</h3>
      <p className="text-xs sm:text-sm opacity-50 mb-2 sm:mb-3">{company}, '{year.slice(-2)}</p>
      <p className="text-xs sm:text-sm opacity-80 leading-relaxed">{description}</p>
    </a>
  );
}
