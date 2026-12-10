import Hero from '../components/sections/Hero';
import TaskHub from '../components/home/TaskHub';
import MeltingPotSection from '../components/home/MeltingPotSection';
import AtAGlanceSection from '../components/home/AtAGlanceSection';
import ServicesSection from '../components/home/ServicesSection';
import TrustSection from '../components/home/TrustSection';
import SEO from '../components/SEO';
import Skyline from '../components/layout/Skyline';

const Home: React.FC = () => {
  return (
    <>
      <SEO
        title="Home"
        description="An independent, community-run portal to Davao City government services: what you need, where to go, and how much it costs, with links to official sources."
        keywords="Davao City, government services, permits, hotlines, community portal"
      />
      <div className="grow bg-white">
        {/* The lead: a full-bleed Navy Wash band holding the question and
            search, with the task panel beside it (below it on narrower
            screens), closed by the Mount Apo skyline. */}
        <div className="relative overflow-hidden bg-navy-50">
          {/* Davao City's 182 barangays (scripts/davao-barangays.js) as one
              faint civic map, north-up. It is anchored to the bottom of the
              band, so the city's coast sits behind the Coastal Road skyline
              and its rural north runs up behind the question. */}
          <img
            src="/davao-barangays.svg"
            alt=""
            width="1000"
            height="1343"
            decoding="async"
            fetchPriority="low"
            className="pointer-events-none absolute bottom-0 left-[7%] h-[118%] w-auto max-w-none"
          />
          <div className="relative site-container py-8 md:py-10 lg:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] items-start lg:items-stretch gap-8 lg:gap-12">
              <Hero />
              <TaskHub />
            </div>
          </div>
          {/* Mount Apo from the Coastal Road closes the lead. Below lg the
              strip keeps a fixed height and crops around Apo. Its data, and
              the barangay map's, are credited in the footer. Forced colours
              would flatten its layers into one block, so it is hidden there. */}
          <div className="relative overflow-hidden h-20 sm:h-28 lg:h-auto forced-colors:hidden">
            <Skyline className="absolute bottom-0 left-[60%] -translate-x-[60%] h-full w-auto max-w-none lg:static lg:translate-x-0 lg:block lg:w-full lg:h-auto" />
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
