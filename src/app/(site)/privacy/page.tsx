import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy | Bhagavadgita Vishwa Mahotsav 2027" };

export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-32 pb-20"
      style={{ background: "linear-gradient(180deg,#020810,#0d1b4b)" }}>
      <div className="section-container max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4"
          style={{ fontFamily: "'Playfair Display',serif" }}>Privacy Policy</h1>
        <p className="text-white/40 text-sm mb-10">Bhagavadgita Vishwa Mahotsav – 2027</p>
        <div className="space-y-8 text-white/60 text-sm leading-relaxed">
          {[
            { title:"1. Information We Collect", body:"When you submit a form on this website, we collect the information you provide, including your name, email address, phone number, country, organisation, and message. We collect this information solely for the purpose of processing your enquiry, patron request, partnership application, volunteer registration or participation expression." },
            { title:"2. How We Use Your Information", body:"Your information is used exclusively to respond to your submission, send you confirmation and reference details, and keep you informed about Bhagavadgita Vishwa Mahotsav – 2027. We do not sell, trade or transfer your information to third parties." },
            { title:"3. Data Security", body:"We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure or destruction. All data is stored securely and access is restricted to authorised personnel only." },
            { title:"4. Cookies", body:"This website uses essential cookies only for session management and security purposes. We do not use tracking or advertising cookies." },
            { title:"5. Contact", body:"For any privacy-related queries, please contact us through the Contact page." },
          ].map((section) => (
            <section key={section.title}>
              <h2 className="text-white text-lg font-semibold mb-3" style={{ fontFamily: "'Playfair Display',serif" }}>{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
          <p className="text-white/30 text-xs italic">This policy is subject to update. Please review periodically.</p>
        </div>
      </div>
    </div>
  );
}
