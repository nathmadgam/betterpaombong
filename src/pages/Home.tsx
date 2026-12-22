import BarangayMap from '../components/home/BarangayMap';
import OfficialsSection from '../components/home/OfficialsSection';
import ServicesSection from '../components/home/ServicesSection';
import VinegarStory from '../components/home/VinegarStory';
import ClosingCall from '../components/sections/ClosingCall';
import Hero from '../components/sections/Hero';
import SEO from '../components/SEO';

export default function Home() {
  return (
    <>
      <SEO keywords="government, local government, services, public services, civic services" />
      <Hero />
      <ServicesSection />
      <BarangayMap />
      <OfficialsSection />
      <VinegarStory />
      <ClosingCall
        lang="fil"
        title="Sama-sama nating buuin ang gabay ng bayan."
        links={[
          { label: 'Paano tumulong', href: '/get-involved' },
          { label: 'Sumulat sa amin', href: '/about#contact' },
        ]}
      >
        Gawa ng mga boluntaryo ang Better Paombong. Kung may mali o kulang,
        sabihin mo sa amin para maitama.
      </ClosingCall>
    </>
  );
}
