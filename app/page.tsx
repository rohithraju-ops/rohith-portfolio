import { SlideProvider } from "@/context/SlideContext";
import { HorizontalTrack } from "@/components/layout/HorizontalTrack";
import { Slide } from "@/components/layout/Slide";
import { ProgressNav } from "@/components/layout/ProgressNav";
import { DarkModeToggle } from "@/components/layout/DarkModeToggle";
import { ScrollHint } from "@/components/layout/ScrollHint";
import { Cursor } from "@/components/ui/Cursor";
import { IdentitySlide } from "@/components/slides/IdentitySlide";
import { ManifestoSlide } from "@/components/slides/ManifestoSlide";
import { WorkSlide } from "@/components/slides/WorkSlide";
import { AboutSlide } from "@/components/slides/AboutSlide";
import { ContactSlide } from "@/components/slides/ContactSlide";
import { FieldNotesSlide } from "@/components/slides/FieldNotesSlide";

export default function Home() {
  return (
    <SlideProvider>
      <Cursor />
      <ProgressNav />
      <DarkModeToggle />

      <HorizontalTrack>
        <Slide index={0} label="Rohith Raju">
          <IdentitySlide />
        </Slide>

        <Slide
          index={1}
          label="Manifesto"
          cardStyle={{ background: "var(--yellow)" }}
        >
          <ManifestoSlide />
        </Slide>

        <Slide index={2} label="Selected Work">
          <WorkSlide />
        </Slide>

        <Slide index={3} label="About">
          <AboutSlide />
        </Slide>

        <Slide index={4} label="Contact">
          <ContactSlide />
        </Slide>

        <Slide index={5} label="Field Notes">
          <FieldNotesSlide />
        </Slide>
      </HorizontalTrack>

      <ScrollHint />
    </SlideProvider>
  );
}
