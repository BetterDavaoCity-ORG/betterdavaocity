import { correctionIssueUrl, REPO_URL } from '../../data/repo';
import SheetBand from '../ui/SheetBand';

/** Residents can correct us: report a mistake or help write a guide. */
export default function TrustSection() {
  return (
    <section
      aria-labelledby="trust-title"
      className="mt-10 md:mt-14 py-10 md:py-14 bg-primary-50"
    >
      <div className="site-container">
        <SheetBand id="trust-title" title="Spotted something wrong?" />
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-5 md:gap-10 items-center pt-2">
          <p className="text-base md:text-lg leading-relaxed text-navy-800 max-w-[60ch]">
            Offices change fees, requirements and phone numbers. If something
            here is outdated, tell us and a volunteer will correct it.
          </p>
          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 md:min-w-64">
            <a
              href={correctionIssueUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center min-h-12 px-5 rounded-sm bg-primary-600 text-white font-bold hover:bg-primary-700 transition-colors"
            >
              Report a mistake
            </a>
            <a
              href={`${REPO_URL}/blob/main/CONTENT-GUIDE.md`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center min-h-12 px-5 rounded-sm border border-navy-900 bg-white text-navy-900 font-bold hover:bg-primary-100 transition-colors"
            >
              Help write a guide
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
