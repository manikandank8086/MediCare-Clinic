"use client";

import { useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { MapPin, Phone, Mail, Clock, MessageSquare, Compass } from "lucide-react";
import AppointmentForm from "@/components/AppointmentForm";

function ContactContent() {
  const searchParams = useSearchParams();
  const formRef = useRef(null);

  // Smooth scroll to booking form if '?book=true' is in the URL
  useEffect(() => {
    if (searchParams.get("book") === "true" && formRef.current) {
      setTimeout(() => {
        formRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 300);
    }
  }, [searchParams]);

  const contacts = [
    {
      icon: MapPin,
      title: "Clinic Location",
      details: ["123 Health Wellness Way, Suite 100", "Connaught Place, New Delhi, 110001"],
    },
    {
      icon: Phone,
      title: "Phone Helpline",
      details: ["Frontdesk: +91 98765 43210", "Emergency: +91 98765 09876"],
    },
    {
      icon: Mail,
      title: "Email Correspondence",
      details: ["info@medicareclinic.com", "appointments@medicareclinic.com"],
    },
    {
      icon: Clock,
      title: "Operational Hours",
      details: ["Mon - Sat: 08:00 AM - 08:00 PM", "Sunday: Emergency On-Call Only"],
    },
  ];

  return (
    <div className="space-y-24 py-12 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Page Header */}
      <section className="text-center space-y-4 max-w-xl mx-auto">
        <div className="inline-flex items-center space-x-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-4 py-2 rounded-full">
          <Compass className="h-4 w-4 shrink-0" />
          <span>Locate & Reach Us</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Get in Touch With Us
        </h1>
        <p className="text-slate-500 text-sm leading-relaxed">
          Need clinical consultation or laboratory scheduling? Reach our front desk directly or submit the booking form below.
        </p>
      </section>

      {/* Grid: Details on Left, Form on Right */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-start">
        {/* Contact Info Cards */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
          {contacts.map((contact, i) => {
            const Icon = contact.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex items-start space-x-4 hover:shadow-md transition-shadow"
              >
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                    {contact.title}
                  </h3>
                  {contact.details.map((detail, idx) => (
                    <p key={idx} className="text-slate-500 text-xs sm:text-sm">
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Appointment Form */}
        <div ref={formRef} className="lg:col-span-7 scroll-mt-24">
          <AppointmentForm />
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
            <MapPin className="h-5 w-5 text-emerald-500" />
            <span>Interactive Map & Directions</span>
          </h2>
          <p className="text-slate-500 text-xs leading-relaxed">
            Find the easiest routes to our facility. We are located near the central transit hubs with parking availability.
          </p>
        </div>

        {/* Maps Card Wrapper */}
        <div className="relative rounded-3xl overflow-hidden shadow-md border border-slate-100 bg-white p-3 h-[450px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.996162388095!2d77.21639011508257!3d28.629895082419355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd37e2c9efd9%3A0x6b7bde78fa23fd6c!2sConnaught%20Place%2C%20New%20Delhi%2C%20Delhi%2C%20India!5e0!3m2!1sen!2sus!4v1653060000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-2xl"
            title="Medicare Clinic Google Map Embed"
          ></iframe>
        </div>
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center py-32 text-slate-500">
          <svg className="animate-spin h-8 w-8 text-blue-600 mr-2" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span>Loading contact page components...</span>
        </div>
      }
    >
      <ContactContent />
    </Suspense>
  );
}
