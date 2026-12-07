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
        description="An independent, community-run guide to Davao City government services: what you need, where to go, and how much it costs, with links to official sources."
        keywords="Davao City, government services, permits, hotlines, community guide"
      />
      <div className="grow bg-white">
        {/* The lead: the question and search on the blue sheet, the task
            sheet beside it. */}
        <div className="site-container sm:pt-6 lg:pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] sm:border-t-[3px] sm:border-navy-900">
            <Hero />
            <TaskHub />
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
