import { BUSINESS_CONFIG } from '../config/businessConfig';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Narrative Introduction */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#0B1F3A]/70 mb-2">
              About Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] text-balance">
              {BUSINESS_CONFIG.about.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base text-slate-600 leading-relaxed">
              {BUSINESS_CONFIG.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Core Service Principles — strictly factual, no invented years/awards/fleet numbers */}
          <div className="lg:col-span-6 divide-y divide-slate-200 border-y border-slate-200">
            {BUSINESS_CONFIG.about.commitments.map((item, idx) => (
              <div key={item.title} className="py-6 first:pt-5 last:pb-5">
                <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                  <span className="text-[#DDA000] mr-2 tabular-nums">
                    0{idx + 1}.
                  </span>
                  {item.title}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
