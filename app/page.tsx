import Section from '@/src/components/Section';
import RotatingCube from '@/src/components/RotatingCube';

export default function Home() {
  return (
    <main>
      <RotatingCube />

      <Section
        title="MODERN"
        description="Cinematic scroll animation experience."
      />

      <Section
        title="DESIGN"
        description="3D motion with immersive transitions."
      />

      <Section
        title="MOTION"
        description="Built using Next.js and GSAP."
      />

      <Section
        title="FUTURE"
        description="Premium modern website interactions."
      />

      <Section
        title="EXPERIENCE"
        description="Creative developer portfolio animations."
      />
    </main>
  );
}