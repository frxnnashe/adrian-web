import { Reveal } from "@/components/reveal";
import { professionalExperience } from "@/lib/site";

export function BreathJourney() {
  return (
    <Reveal className="experience-narrative">
      <svg className="experience-motif" viewBox="0 0 32 168" aria-hidden="true">
        <path d="M16 12v144" />
        <circle cx="16" cy="12" r="7" />
        <circle className="experience-motif-middle" cx="16" cy="84" r="7" />
        <circle cx="16" cy="156" r="7" />
      </svg>
      <div className="experience-copy">
        {professionalExperience.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Reveal>
  );
}
