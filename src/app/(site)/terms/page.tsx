import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Use | Bhagavadgita Vishwa Mahotsav 2027" };

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-32 pb-20"
      style={{ background: "linear-gradient(180deg,#020810,#0d1b4b)" }}>
      <div className="section-container max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4"
          style={{ fontFamily: "'Playfair Display',serif" }}>Terms of Use</h1>
        <p className="text-white/40 text-sm mb-10">Bhagavadgita Vishwa Mahotsav – 2027</p>
        <div className="space-y-8 text-white/60 text-sm leading-relaxed">
          {[
            { title:"1. Website Use", body:"This website is provided for informational purposes about Bhagavadgita Vishwa Mahotsav – 2027. By using this website, you agree to these terms of use." },
            { title:"2. Content Accuracy", body:"All content on this website is based on the current state of planning for the event. Bhagavadgita Vishwa Mahotsav – 2027 is under development and coordination. Countries, delegations, dignitaries, programmes, venues and participation elements are proposed and subject to change without notice." },
            { title:"3. Form Submissions", body:"Submitting a form on this website constitutes an expression of interest only. No confirmation, commitment or agreement is created by the submission of a form. All patron, partnership, volunteer and participation arrangements are subject to formal acceptance, applicable permissions and official announcement." },
            { title:"4. Financial Obligations", body:"Any donation, sponsorship, CSR contribution, international contribution or institutional partnership will be accepted and administered subject to applicable laws, regulations, statutory permissions, tax requirements and financial compliance." },
            { title:"5. Intellectual Property", body:"All content on this website, including the event name, logo, tagline and materials, is the intellectual property of Bhagavadgita Vishwa Mahotsav – 2027 / Propel Forge. Reproduction without permission is prohibited." },
          ].map((section) => (
            <section key={section.title}>
              <h2 className="text-white text-lg font-semibold mb-3" style={{ fontFamily: "'Playfair Display',serif" }}>{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
          <p className="text-white/30 text-xs italic">These terms are subject to update. Please review periodically.</p>
        </div>
      </div>
    </div>
  );
}
