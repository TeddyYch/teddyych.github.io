import "@/portfolio-showcases.css";
import { useEffect, useRef, type PointerEvent } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import hkustLogo from "@/assets/logos/hkust-transparent.png";
import iveLogo from "@/assets/logos/ive-transparent.png";
import hkmuLogo from "@/assets/logos/hkmu-transparent.png";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Timeline from "@/components/Timeline";
import LikeMagazine from "@/components/LikeMagazine";
import FeaturedProjects from "@/components/FeaturedProjects";
import SelectedWorkBoard from "@/components/SelectedWorkBoard";
import CertificateGallery from "@/components/CertificateGallery";
import CyberBackground from "@/components/CyberBackground";
import HeroSystemVisual from "@/components/HeroSystemVisual";
import CapabilityReel from "@/components/CapabilityReel";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import InteractiveSkills from "@/components/InteractiveSkills";
import InteractiveMonogram from "@/components/InteractiveMonogram";
import { useRevealOnce } from "@/hooks/use-reveal-once";
import { portfolioLinks, siteUrl } from "@/config/portfolio";

const pageTitle = "Teddy Yiu — Business System Analyst";
const pageDescription = "Business System Analyst with a background in accounting, software engineering and computer science. Explore my software projects and systems analysis work.";

const Index = () => {
  const heroRef = useRef<HTMLElement>(null);
  const contactPanel = useRevealOnce<HTMLDivElement>();
  const motionQuery = useRef<MediaQueryList | null>(null);
  const motionFrame = useRef<number | null>(null);

  function resetHeroMotion() {
    if (motionFrame.current !== null) cancelAnimationFrame(motionFrame.current);
    motionFrame.current = null;
    const hero = heroRef.current;
    hero?.style.removeProperty("--hero-pointer-x");
    hero?.style.removeProperty("--hero-pointer-y");
  }

  useEffect(() => {
    const motion = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    motionQuery.current = motion;
    motion.addEventListener("change", resetHeroMotion);
    return () => {
      motion.removeEventListener("change", resetHeroMotion);
      resetHeroMotion();
    };
  }, []);

  function moveHero(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || !motionQuery.current?.matches) return;
    const { clientX, clientY, currentTarget } = event;
    if (motionFrame.current !== null) cancelAnimationFrame(motionFrame.current);
    motionFrame.current = requestAnimationFrame(() => {
      const bounds = currentTarget.getBoundingClientRect();
      const axis = (position: number, start: number, size: number) =>
        Math.max(-1, Math.min(1, ((position - start) / size) * 2 - 1));
      currentTarget.style.setProperty("--hero-pointer-x", axis(clientX, bounds.left, bounds.width).toFixed(3));
      currentTarget.style.setProperty("--hero-pointer-y", axis(clientY, bounds.top, bounds.height).toFixed(3));
      motionFrame.current = null;
    });
  }

  useEffect(() => {
    document.title = pageTitle;

    let canonical = document.querySelector("link[rel='canonical']") as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = siteUrl;

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.portfolioSchema = "person";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Teddy Yiu",
      url: siteUrl,
      email: "mailto:yiuchunh@gmail.com",
      jobTitle: "Business System Analyst",
      description: pageDescription,
      worksFor: { "@type": "Organization", name: "Recruit HK" },
      knowsAbout: [
        "Business and technical requirements analysis",
        "Accounting",
        "Software development",
        "Web development",
        "Workflow automation",
        "Security operations",
        "Cloud and security engineering",
      ],
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Hong Kong University of Science and Technology" },
        { "@type": "CollegeOrUniversity", name: "IVE (VTC)" },
        { "@type": "CollegeOrUniversity", name: "Hong Kong Metropolitan University" },
      ],
      affiliation: [
        { "@type": "Organization", name: "HKT" },
        { "@type": "Organization", name: "YMCA of Hong Kong" },
        { "@type": "Organization", name: "Kinetix Systems Holding Limited" },
        { "@type": "Organization", name: "Ask IT Limited" },
      ],
      sameAs: [portfolioLinks.github, portfolioLinks.linkedin].filter(Boolean),
    });
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div id="top">
      <Header />
      <main id="main-content" tabIndex={-1}>
        <CyberBackground />

        <section ref={heroRef} id="home" aria-labelledby="hero-title" onPointerMove={moveHero} onPointerLeave={resetHeroMotion} onPointerCancel={resetHeroMotion} className="hero-section section-grid relative flex flex-col overflow-hidden">
          <div className="section-glow section-glow--hero" aria-hidden="true" />
          <div className="hero-content container relative mx-auto px-4">
            <div className="hero-layout grid min-w-0 gap-7 lg:grid-cols-[.84fr_1.16fr] lg:gap-x-10">
              <div className="hero-intro min-w-0">
                <div>
                  <h1 id="hero-title" className="hero-signature">Teddy Yiu</h1>
                  <p className="hero-positioning mt-3 max-w-[24ch] text-balance text-3xl font-medium tracking-tight sm:text-4xl">
                    I work where business decisions become software.
                  </p>
                  <p className="hero-summary mt-5 max-w-[46ch] text-muted-foreground">
                    I’m a Business System Analyst in Hong Kong with a background in accounting and computer science. I map requirements, weigh trade-offs and define what teams can test.
                  </p>
                </div>
                <div className="hero-intro__links flex flex-wrap gap-3">
                  <Button asChild variant="hero"><a href="#recruit-hk">Current work</a></Button>
                  <Button asChild variant="outline"><a href="#product">Independent projects</a></Button>
                  <Button asChild variant="ghost">
                    <a href={portfolioLinks.github} target="_blank" rel="noreferrer"><Github aria-hidden="true" /> GitHub</a>
                  </Button>
                  <Button asChild variant="ghost">
                    <a href={portfolioLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" /> LinkedIn</a>
                  </Button>
                </div>
              </div>
              <HeroSystemVisual />
            </div>
          </div>
          <CapabilityReel />
        </section>

        <SelectedWorkBoard />
        <LikeMagazine />
        <FeaturedProjects />

        <InteractiveMonogram />

        <section id="experience" aria-labelledby="experience-title" className="section-grid relative scroll-mt-20 overflow-hidden border-y bg-muted/20 py-20 sm:py-24">
          <div className="section-glow section-glow--purple" aria-hidden="true" />
          <div className="container relative mx-auto px-4">
            <div id="experience-intro" className="mb-10 max-w-3xl">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-skillBlue">Experience</p>
              <h2 id="experience-title" tabIndex={-1} className="section-heading section-heading--experience text-3xl font-bold tracking-tight sm:text-4xl"><span className="heading-accent heading-accent--blue">Professional</span> Experience</h2>
              <p className="mt-3 text-muted-foreground">From accounting logic and workflow automation to enterprise systems analysis.</p>
            </div>
            <Timeline />
          </div>
        </section>

        <section id="skills" aria-labelledby="skills-title" className="relative overflow-hidden py-14 sm:py-16">
          <div className="section-glow section-glow--purple" aria-hidden="true" />
          <div className="container relative mx-auto px-4">
            <div className="mb-7 max-w-3xl">
              <p className="section-kicker text-skillPurple">Capabilities</p>
              <h2 id="skills-title" className="section-heading section-heading--skills mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Technical <span className="heading-accent heading-accent--purple">Skills</span></h2>
              <p className="mt-3 text-muted-foreground">Select a category to explore the tools and the work behind them.</p>
            </div>
            <InteractiveSkills />
          </div>
        </section>

        <section id="education" aria-labelledby="education-title" className="relative scroll-mt-20 overflow-hidden border-y bg-muted/20 py-20 sm:py-24">
          <div className="section-glow section-glow--green" aria-hidden="true" />
          <div className="container relative mx-auto px-4">
            <div className="mb-10 max-w-3xl">
              <p className="section-kicker text-skillGreen">Education</p>
              <h2 id="education-title" className="section-heading section-heading--education mt-3 text-3xl font-bold tracking-tight sm:text-4xl"><span className="heading-accent heading-accent--green">Education</span> and Certifications</h2>
            </div>

            <div className="education-grid">
              <Card className="education-feature">
                <CardContent className="relative flex h-full flex-col p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                    <div className="education-logo education-logo--featured">
                      <img src={hkustLogo} alt="Hong Kong University of Science and Technology logo" width="264" height="224" />
                    </div>
                    <div>
                      <p className="section-kicker text-skillBlue">Primary degree</p>
                      <h3 className="mt-3 text-2xl font-bold sm:text-3xl">Hong Kong University of Science and Technology</h3>
                      <p className="mt-3 text-lg font-semibold">BSc in Computer Science</p>
                      <p className="mt-2 text-muted-foreground">2024 – Expected 2027</p>
                    </div>
                  </div>
                  <p className="mt-auto border-t pt-6 text-sm font-medium leading-6 text-foreground sm:text-base">All taught coursework completed; Final Year Project remaining.</p>
                </CardContent>
              </Card>

              <div className="grid gap-4">
                <Card className="education-support">
                  <CardContent className="flex items-start gap-4 p-5 sm:p-6">
                    <div className="education-logo"><img src={iveLogo} alt="Institute of Vocational Education logo" width="568" height="455" /></div>
                    <div className="min-w-0"><h3 className="font-bold">Institute of Vocational Education</h3><p className="mt-1 text-sm font-medium">Higher Diploma in Software Engineering</p><p className="mt-2 text-sm text-muted-foreground">2022 – 2024</p></div>
                  </CardContent>
                </Card>
                <Card className="education-support">
                  <CardContent className="flex items-start gap-4 p-5 sm:p-6">
                    <div className="education-logo"><img src={hkmuLogo} alt="Hong Kong Metropolitan University logo" width="678" height="645" /></div>
                    <div className="min-w-0"><h3 className="font-bold">Hong Kong Metropolitan University</h3><p className="mt-1 text-sm font-medium">Bachelor of Business Administration in Accounting</p><p className="mt-2 text-sm text-muted-foreground">2013 – 2016</p></div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="mt-16 border-t pt-12">
              <div className="mb-8 max-w-3xl">
                <p className="section-kicker text-skillOrange">Credentials</p>
                <h3 className="section-heading section-heading--credentials mt-3 text-2xl font-bold sm:text-3xl"><span className="heading-accent heading-accent--orange">Professional</span> Certifications</h3>
                <p className="mt-3 text-muted-foreground">Full credential images with issuer and issue date for direct verification.</p>
              </div>
              <CertificateGallery />
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-24">
          <div className="section-glow section-glow--contact" aria-hidden="true" />
          <div className="container relative mx-auto px-4">
            <div ref={contactPanel} className="contact-panel">
              <div className="max-w-2xl">
                <p className="section-kicker text-skillTeal">Contact</p>
                <h2 id="contact-title" className="section-heading section-heading--contact mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Get in <span className="heading-accent heading-accent--teal">touch</span></h2>
                <p className="mt-4 leading-7 text-muted-foreground">For conversations about systems analysis, financial research tools or the software projects featured here.</p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Button variant="hero" asChild><a href="mailto:yiuchunh@gmail.com"><Mail aria-hidden="true" /> Email</a></Button>
                <Button variant="outline" asChild><a href={portfolioLinks.github} target="_blank" rel="noreferrer"><Github aria-hidden="true" /> GitHub</a></Button>
                <Button variant="outline" asChild><a href={portfolioLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" /> LinkedIn</a></Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
