import {
  getCertificates,
  getEducation,
  getExperience,
  getProfile,
  getProjects,
  getSkills,
} from "@/lib/content";
import { CertificateCard } from "@/components/certificate-card";
import { ContactCta, FooterDark } from "@/components/contact-footer";
import { AboutCard, StatusCard } from "@/components/content-cards";
import { HeroDark } from "@/components/hero-dark";
import { NavBar, type NavLink } from "@/components/nav-bar";
import { SkillPill } from "@/components/pills";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { TimelineItem } from "@/components/timeline-item";

/* Structural anchors only — every content string on this page comes from
   /content via lib/content.ts (Master Prompt §9). */
const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  const profile = getProfile();
  const skills = getSkills();
  const projects = getProjects();
  const experience = getExperience();
  const certificates = getCertificates();
  const education = getEducation();

  return (
    <div id="top">
      <NavBar brand={profile.brand || profile.name} links={NAV_LINKS} resumeUrl={profile.resumeUrl} />

      <main id="main">
        <HeroDark
          name={profile.name}
          tagline={profile.tagline}
          intro={profile.bio}
          resumeUrl={profile.resumeUrl}
          terminal={profile.terminal}
        />

        <Section id="about" label="About">
          <SectionHeading eyebrow="About" title="Profile summary" />
          <div className="grid items-start gap-6 lg:grid-cols-[1.6fr_1fr]">
            <AboutCard paragraphs={profile.bio} />
            <StatusCard text={profile.status} />
          </div>
        </Section>

        <Section id="skills" label="Skills" band>
          <SectionHeading eyebrow="Skills" title="Technical skills" />
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <SkillPill key={skill}>{skill}</SkillPill>
            ))}
          </div>
        </Section>

        <Section id="projects" label="Projects">
          <SectionHeading
            eyebrow="Projects"
            title="Selected projects"
            lede="Machine learning work taken end to end — from raw data and feature engineering to deployed, interactive applications."
          />
          <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </Section>

        {experience.length > 0 ? (
          <Section id="experience" label="Experience" band>
            <SectionHeading eyebrow="Experience" title="Work experience" />
            <div className="max-w-[720px]">
              {experience.map((entry, i) => (
                <TimelineItem
                  key={`${entry.role}-${entry.company}`}
                  title={entry.role}
                  subtitle={entry.company}
                  period={entry.period}
                  detail={entry.detail}
                  isLast={i === experience.length - 1}
                />
              ))}
            </div>
          </Section>
        ) : null}

        <Section id="certificates" label="Certificates">
          <SectionHeading eyebrow="Certificates" title="Certifications" />
          <div className="grid items-stretch gap-6 md:grid-cols-2">
            {certificates.map((certificate) => (
              <CertificateCard key={certificate.title} certificate={certificate} />
            ))}
          </div>
        </Section>

        <Section id="education" label="Education" band>
          <SectionHeading eyebrow="Education" title="Academic background" />
          <div className="max-w-[720px]">
            {education.map((entry, i) => (
              <TimelineItem
                key={entry.degree}
                title={entry.degree}
                subtitle={entry.institution}
                period={entry.period}
                detail={entry.detail}
                isLast={i === education.length - 1}
              />
            ))}
          </div>
        </Section>

        <ContactCta profile={profile} />
      </main>

      <FooterDark profile={profile} links={NAV_LINKS} />
    </div>
  );
}
