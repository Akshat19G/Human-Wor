import { HeroWarrior } from "@/components/HeroWarrior";
import { HumanizerWorkspace } from "@/components/HumanizerWorkspace";
import { LoadingScreen } from "@/components/LoadingScreen";
import { DeveloperSection, FeaturesSection, HowItWorksSection } from "@/components/Sections";

export default function Home() {
  return (
    <main className="noise">
      <LoadingScreen />
      <div className="page-shell">
        <header className="hero-frame">
          <nav className="nav-blur fixed left-0 right-0 top-0 z-20 flex h-[74px] items-center justify-between px-[max(20px,6vw)]">
            <a className="text-[15px] font-bold tracking-[0.08em]" href="#">
              HumanWor
            </a>
            <div className="hidden items-center gap-7 text-sm text-white/60 md:flex">
              <a href="#features">Features</a>
              <a href="#how-it-works">How It Works</a>
              <a href="#developer">Developer</a>
            </div>
            <a className="cta !m-0 !min-h-[38px] !px-4 !text-sm" href="#workspace">
              Get Started
            </a>
          </nav>
          <HeroWarrior />
        </header>
        <FeaturesSection />
        <HowItWorksSection />
        <HumanizerWorkspace />
        <DeveloperSection />
        <footer className="footer">
          <span>HumanWor - Make AI sound human.</span>
          <span>Free. No login. No templates.</span>
        </footer>
      </div>
    </main>
  );
}
