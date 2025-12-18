import NavbarRefined from '../components/layout/NavbarRefined';
import FooterRefined from '../components/layout/FooterRefined';
import HeroRefined from '../components/sections/HeroRefined';
import AboutRefined from '../components/sections/AboutRefined';
import ServicesRefined from '../components/sections/ServicesRefined';
import ToolboxPreview from '../components/sections/ToolboxPreview';
import TestimonialsRefined from '../components/sections/TestimonialsRefined';
import ContactRefined from '../components/sections/ContactRefined';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <NavbarRefined />
      <main>
        <HeroRefined />
        <AboutRefined />
        <ServicesRefined />
        <ToolboxPreview />
        <TestimonialsRefined />
        <ContactRefined />
      </main>
      <FooterRefined />
    </div>
  );
}
