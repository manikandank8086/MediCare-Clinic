import {
  Stethoscope,
  Activity,
  Smile,
  HeartPulse,
  Syringe,
  Shield,
  Layers,
  Sparkles,
  ClipboardList,
} from "lucide-react";
import ServiceCard from "@/components/ServiceCard";

export const metadata = {
  title: "Clinical Services & Departments | MediCare Specialist Clinic",
  description: "Browse the specialist healthcare services offered by MediCare Clinic, including Cardiology, Pediatrics, Oral Dentistry, General Medicine, Orthopedics, and Skin Therapy.",
};

export default function ServicesPage() {
  const allServices = [
    {
      icon: Stethoscope,
      title: "General Medicine",
      description: "Preventive family healthcare checkups, diagnostic assessments, vaccine administration, lifestyle counseling, and chronic condition management.",
    },
    {
      icon: Activity,
      title: "Pediatrics & Child Care",
      description: "Comprehensive development charts, pediatric immunizations, cold & fever management, and warm physician advice for children & newborns.",
    },
    {
      icon: Smile,
      title: "Dental & Oral Health",
      description: "Cosmetic smile styling, tooth restorations, root canals, pain-free tooth extractions, and pediatric orthodontics.",
    },
    {
      icon: HeartPulse,
      title: "Clinical Cardiology",
      description: "Advanced cardiac assessment including digital ECGs, stress tests, lipid profiling, and hypertension treatments.",
    },
    {
      icon: Syringe,
      title: "Orthopedic Care",
      description: "Specialized diagnostics and physical therapies for joints, arthritis, sprains, fractures, and bone density recovery.",
    },
    {
      icon: Shield,
      title: "Dermatology & Aesthetic",
      description: "Scientific skin counseling, corrective treatments for acne, eczema, allergy patch tests, and aesthetic skincare options.",
    },
  ];

  return (
    <div className="space-y-24 py-12 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Page Header */}
      <section className="text-center space-y-4 max-w-xl mx-auto">
        <div className="inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold px-4 py-2 rounded-full">
          <Sparkles className="h-4 w-4 shrink-0" />
          <span>Our Clinical Portfolio</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Advanced Clinical Departments
        </h1>
        <p className="text-slate-500 text-sm leading-relaxed">
          Access high-performance diagnostic machinery and expert treatment panels configured for maximum safety.
        </p>
      </section>

      {/* Services Cards Catalog Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {allServices.map((service, index) => (
          <div key={index} className="animate-fade-in-up">
            <ServiceCard
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          </div>
        ))}
      </section>

      {/* Diagnostic Labs Highlights Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 h-64 w-64 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 h-64 w-64 bg-emerald-500/10 rounded-full blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-blue-950/60 border border-blue-900 text-blue-200 text-xs font-semibold px-4 py-2 rounded-full">
              <ClipboardList className="h-4 w-4 text-blue-400 shrink-0" />
              <span>Full-Featured Diagnostics Lab</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              MediCare Automated Pathology & Imaging
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              We operate an in-house, certified clinical diagnostic lab. Our automated biochemistry platforms and digital scan reports provide rapid, accurate outputs to guide your treatment protocols.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center space-x-2.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
                <span>Home Blood Sample Pickups</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
                <span>AI-Assisted ECG Diagnostics</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
                <span>Secure Digital Reports (WhatsApp/PDF)</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
                <span>Strict Sterilization Audits</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center space-y-4 w-full max-w-sm">
              <div className="inline-flex p-3 bg-blue-600/30 text-blue-300 rounded-xl">
                <Layers className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-white">Need a Lab Test?</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Contact our lab helpline to book a sample collection slot at your home or workplace today.
              </p>
              <a
                href="tel:+919876543210"
                className="block w-full bg-white text-blue-900 font-bold py-2.5 rounded-xl text-xs sm:text-sm shadow-md hover:bg-slate-50 transition-colors"
              >
                Call Lab: +91 98765 43210
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
