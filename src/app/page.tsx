import {
  Navbar,
  HeroSection,
  FeaturesSection,
  CommunitySection,
  TeamSection,
  CtaSection,
  Footer,
} from "@/components";
import { LangProvider } from "@/i18n";
import { ScrollToTop } from "@/components/atoms/ScrollToTop";

export default function Home() {
  return (
    <LangProvider>
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <CommunitySection />
        <TeamSection />
        <CtaSection />
      </main>
      <Footer />
    </LangProvider>
  );
}
