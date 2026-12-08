import Hero from '../components/sections/Hero';
import TaskHub from '../components/home/TaskHub';
import MeltingPotSection from '../components/home/MeltingPotSection';
import AtAGlanceSection from '../components/home/AtAGlanceSection';
import ServicesSection from '../components/home/ServicesSection';
import TrustSection from '../components/home/TrustSection';
import SEO from '../components/SEO';

const Home: React.FC = () => {
  return (
    <>
      <SEO
        title="Home"
        description="An independent, community-run portal to Davao City government services: what you need, where to go, and how much it costs, with links to official sources."
        keywords="Davao City, government services, permits, hotlines, community portal"
      />
      <div className="grow bg-white">
        {/* The lead: a full-bleed royal-blue band holding the question and
            search, with the task panel on white beside it (below it on
            narrower screens). */}
        {/* data-dark-surface (white focus rings) sits on Hero alone: the
            task panel beside it is white. */}
        <div className="overflow-hidden bg-primary-600">
          <div className="site-container py-8 md:py-10 lg:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] items-start lg:items-stretch gap-8 lg:gap-12">
              <Hero />
              <TaskHub />
            </div>
          </div>
        </div>
        <AtAGlanceSection />
        <ServicesSection />
        <MeltingPotSection />
        <TrustSection />
      </div>
    </>
  );
};

export default Home;
