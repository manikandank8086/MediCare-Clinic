"use client";

import { useState } from "react";
import Link from "next/link";
import {
  HeartPulse,
  Activity,
  Award,
  ShieldCheck,
  Stethoscope,
  Smile,
  ChevronDown,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import BookingModal from "@/components/BookingModal";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const featuredServices = [
    {
      icon: Stethoscope,
      title: "General Medicine",
      description: "Comprehensive health checkups, preventive screenings, chronic disease management, and personalized care plans for the entire family.",
    },
    {
      icon: Activity,
      title: "Pediatrics & Child Care",
      description: "Dedicated pediatric specialists delivering gentle, expert medical care, immunizations, and developmental monitoring for infants and children.",
    },
    {
      icon: Smile,
      title: "Dental & Oral Health",
      description: "State-of-the-art dentistry covering cosmetic smile enhancements, scaling, painless extractions, and orthodontic alignment.",
    },
  ];

  const testimonials = [
    {
      name: "Rohan Malhotra",
      role: "Parent",
      quote: "Dr. Marcus was incredibly gentle with my 5-year-old son during his checkup. The clinic's environment is so welcoming and clean, which instantly relieved our anxiety.",
      rating: 5,
    },
    {
      name: "Dr. Ananya Sen",
      role: "Corporate Executive",
      quote: "The cardiology diagnostic checkup here was fast, efficient, and extremely professional. The booking system was seamless, and the staff followed absolute hygiene standards.",
      rating: 5,
    },
    {
      name: "Vikram Rathore",
      role: "Senior Consultant",
      quote: "After months of dental issues, I got my root canal treatment done by Dr. Elena. It was completely painless, and she explained every step. Exceptional service!",
      rating: 5,
    },
  ];

  const faqs = [
    {
      question: "How do I book an appointment with a specialist?",
      answer: "You can book easily by clicking any 'Book Appointment' button on our website to open the interactive form, calling our frontdesk at +91 98765 43210, or clicking the floating WhatsApp button to chat with our staff instantly.",
    },
    {
      question: "What are the clinic's operating hours?",
      answer: "MediCare Clinic is open from Monday through Saturday, 08:00 AM to 08:00 PM. On Sundays, we operate an emergency on-call team for registered clinic patients.",
    },
    {
      question: "Do you offer emergency diagnostics and laboratory tests?",
      answer: "Yes, our diagnostic lab is fully equipped with modern automated analyzers. Routine blood tests, ECG, and urgent diagnostics reports are delivered within a few hours.",
    },
    {
      question: "Is there sufficient parking space near the clinic?",
      answer: "Yes, there is free, dedicated basement parking and valet options available for all MediCare Clinic visitors at our Connaught Place entrance.",
    },
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-slate-50 to-white pt-12 pb-24 md:py-32">
        {/* Animated background decoration */}
        <div className="absolute top-1/4 left-10 h-72 w-72 rounded-full bg-blue-100/40 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-emerald-50/40 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Info Column */}
            <div className="space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-blue-100/60 border border-blue-200 text-blue-800 text-xs font-semibold px-4 py-2 rounded-full shadow-sm">
                <Sparkles className="h-4.5 w-4.5 text-blue-600 shrink-0" />
                <span>Modern Healthcare & Smart Diagnosis</span>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                  Your Health, Our <br className="hidden sm:inline" />
                  <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                    Highest Priority
                  </span>
                </h1>
                <p className="text-slate-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Welcome to MediCare. We unite world-class specialist physicians, cutting-edge AI diagnostic technology, and a compassionate, patient-first care philosophy to keep your family healthy and vital.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={() => setModalOpen(true)}
                  className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold px-8 py-4 rounded-2xl shadow-xl shadow-blue-500/20 hover:from-blue-700 hover:to-blue-600 transition-all duration-300 active:scale-98 cursor-pointer"
                >
                  Book Appointment
                </button>
                <Link
                  href="/services"
                  className="w-full sm:w-auto text-center bg-white text-slate-700 font-semibold px-8 py-4 rounded-2xl shadow-sm hover:shadow-md hover:bg-slate-50 border border-slate-200 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="h-4.5 w-4.5 text-slate-400" />
                </Link>
              </div>

              {/* Achievements Row */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200/60 max-w-md mx-auto lg:mx-0">
                <div>
                  <span className="block text-2xl sm:text-3xl font-extrabold text-blue-600">15k+</span>
                  <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Patients Served</span>
                </div>
                <div>
                  <span className="block text-2xl sm:text-3xl font-extrabold text-emerald-600">25+</span>
                  <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Elite Doctors</span>
                </div>
                <div>
                  <span className="block text-2xl sm:text-3xl font-extrabold text-slate-900">99.8%</span>
                  <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Accurate Labs</span>
                </div>
              </div>
            </div>

            {/* Right Hero Image Column */}
            <div className="relative mx-auto lg:mr-0 max-w-md lg:max-w-none w-full">
              {/* Outer Glow Effect */}
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-3xl opacity-15 blur-xl group-hover:opacity-20 transition duration-1000" />
              
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white p-3 border border-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80"
                  alt="MediCare Modern Clinical Facility"
                  className="w-full h-[400px] object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Philosophy & Core Highlights Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block">Clinical Excellence</span>
          <h2 className="text-3xl font-extrabold text-slate-900">Why Medical Families Trust Us</h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            We hold ourselves to strict clinical standards, ensuring that every patient receives professional, compassionate, and precise treatment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 hover:border-blue-100 shadow-sm hover:shadow-xl transition-all duration-300 space-y-6">
            <div className="inline-flex p-4 bg-blue-50 text-blue-600 rounded-2xl">
              <HeartPulse className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">24/7 Patient Services</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Emergency attention is available anytime. Our dedicated on-call doctors and nurses ensure round-the-clock medical supervision.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 hover:border-emerald-100 shadow-sm hover:shadow-xl transition-all duration-300 space-y-6">
            <div className="inline-flex p-4 bg-emerald-50 text-emerald-600 rounded-2xl">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">Elite Specialists Team</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Our board-certified specialist physicians bring decades of combined experience from top medical institutions globally.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 hover:border-blue-100 shadow-sm hover:shadow-xl transition-all duration-300 space-y-6">
            <div className="inline-flex p-4 bg-blue-50 text-blue-600 rounded-2xl">
              <Award className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">AI Diagnostic Lab</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Our diagnostic centers incorporate top-tier clinical laboratory machinery, delivering fast and accurate results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Services Section */}
      <section className="bg-slate-50/50 py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16">
            <div className="space-y-4 max-w-xl text-left">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block">Departments</span>
              <h2 className="text-3xl font-extrabold text-slate-900">Featured Specialized Services</h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                Explore our main departments. We provide tailored checkups, specialized diagnostic reviews, and treatments using advanced clinical protocols.
              </p>
            </div>
            <Link
              href="/services"
              className="mt-6 md:mt-0 inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors group"
            >
              <span>View all 6 departments</span>
              <ArrowRight className="h-4.5 w-4.5 ml-1.5 transform group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service, idx) => (
              <ServiceCard
                key={idx}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block">Patient Stories</span>
          <h2 className="text-3xl font-extrabold text-slate-900">What Our Patients Say</h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            Real patient testimonials demonstrating our commitment to hygiene, clinical expertise, and supportive staff care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 space-y-6 flex flex-col justify-between"
            >
              <p className="text-slate-600 text-sm leading-relaxed italic">
                "{test.quote}"
              </p>
              <div className="flex items-center space-x-3.5 pt-4 border-t border-slate-50">
                {/* Simulated Avatars */}
                <div className="h-10 w-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{test.name}</h4>
                  <span className="text-[11px] text-slate-400 font-medium">{test.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FAQ Accordion Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block">Got Questions?</span>
          <h2 className="text-3xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            Quickly resolve your queries about specialists, diagnostic test timings, parking, and insurance claims.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-slate-100 overflow-hidden transition-all duration-300 shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-bold text-slate-900 text-sm sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-slate-400 shrink-0 transform transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-blue-600" : ""
                    }`}
                  />
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-48 border-t border-slate-50" : "max-h-0 pointer-events-none"
                  }`}
                >
                  <p className="px-6 py-5 text-slate-500 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Embedded Booking Modal */}
      <BookingModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
