import { Award, ShieldCheck, HeartPulse, Building2, Flame, Heart } from "lucide-react";

export const metadata = {
  title: "About Our Clinic | MediCare Specialist Clinic",
  description: "Learn about the mission, values, and history of MediCare Clinic. Dedicated to bringing Delhi's top medical specialists and labs to your service.",
};

export default function AboutPage() {
  const statistics = [
    { number: "25+", label: "Specialist MDs" },
    { number: "12+", label: "Departments" },
    { number: "15k+", label: "Recovered Patients" },
    { number: "99.8%", label: "Lab Diagnostic Precision" },
  ];

  const features = [
    {
      icon: ShieldCheck,
      title: "Pristine Clinical Hygiene",
      description: "We follow strict sterilization guidelines and safety audits to provide a risk-free environment for children and adults.",
    },
    {
      icon: Award,
      title: "Board-Certified Experts",
      description: "Every member of our clinical panel is a certified, senior consultant with extensive records of treating complex conditions.",
    },
    {
      icon: HeartPulse,
      title: "Empathetic Patient Care",
      description: "We focus on human-first medical services, ensuring clear consultations, patient respect, and transparent treatment programs.",
    },
  ];

  return (
    <div className="space-y-24 py-12 pb-24">
      {/* 1. Header Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-blue-900 via-blue-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
          {/* Accent decoration rings */}
          <div className="absolute top-0 right-0 h-64 w-64 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 bg-blue-500/10 rounded-full blur-3xl" />

          <div className="relative z-10 space-y-6 max-w-2xl">
            <span className="inline-block text-emerald-400 font-bold uppercase tracking-wider text-xs bg-emerald-950/40 px-4 py-2 rounded-full border border-emerald-900/30">
              Who We Are
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]">
              Pioneering Modern Clinical Wellness
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              MediCare Clinic & Lab was established with a singular focus: to close the gap between premium medical specialization and accessible local healthcare. We believe in accurate diagnostics and honest medical counseling.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Mission & Vision Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image panel */}
          <div className="relative">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 to-emerald-500 rounded-3xl opacity-15 blur" />
            <div className="relative rounded-3xl overflow-hidden shadow-xl p-2 bg-white">
              <img
                src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=800&q=80"
                alt="Medicare Doctors Working Collectively"
                className="w-full h-[400px] object-cover rounded-2xl"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column - Text Details */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-1.5 text-blue-600">
                <Heart className="h-4.5 w-4.5 fill-current" />
                <span className="text-xs font-bold uppercase tracking-wider">Our Core Vision</span>
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900">Setting Global Benchmarks in Local Treatment</h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Our operations are governed by integrity, diagnostic precision, and advanced care protocols. Every department is managed directly by a senior consultant doctor.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl inline-block">
                  <Building2 className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Advanced Infrastructure</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Our laboratories implement fully automated clinical equipment, minimizing human errors in pathology and imaging.
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl inline-block">
                  <Flame className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Uncompromised Ethics</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  No unnecessary prescription overloads. We recommend diagnostic procedures and medicines only when clinically necessary.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Stat counters grid */}
      <section className="bg-blue-600 py-16 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.3),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {statistics.map((stat, i) => (
              <div key={i} className="space-y-1">
                <span className="block text-4xl sm:text-5xl font-extrabold tracking-tight">
                  {stat.number}
                </span>
                <span className="text-xs sm:text-sm font-medium text-blue-100 uppercase tracking-wider block">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us / Detailed Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block">Core Strengths</span>
          <h2 className="text-3xl font-extrabold text-slate-900">Delivering On Our Patient Commitments</h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            By integrating skilled practitioners with state-of-the-art laboratory automation, we deliver seamless healthcare journeys.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-6"
              >
                <div className="p-4 bg-blue-50/60 text-blue-600 rounded-2xl inline-block shadow-sm">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-900">{feat.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
