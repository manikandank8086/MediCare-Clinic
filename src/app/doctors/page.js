"use client";

import { useState } from "react";
import DoctorCard from "@/components/DoctorCard";
import BookingModal from "@/components/BookingModal";
import { Stethoscope } from "lucide-react";

export default function DoctorsPage() {
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [activeDoctor, setActiveDoctor] = useState("");

  const specialties = [
    "All",
    "General Medicine",
    "Pediatrics",
    "Dental & Oral Care",
    "Cardiology",
  ];

  const doctorsData = [
    {
      name: "Dr. Sarah Jenkins",
      specialization: "Cardiology",
      experience: 14,
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Dr. Marcus Vance",
      specialization: "Pediatrics",
      experience: 12,
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Dr. Elena Rostova",
      specialization: "Dental & Oral Care",
      experience: 10,
      image: "https://images.unsplash.com/photo-1594824813573-246434e33963?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Dr. Alex Mercer",
      specialization: "General Medicine",
      experience: 8,
      image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80",
    },
  ];

  const filteredDoctors =
    selectedSpecialty === "All"
      ? doctorsData
      : doctorsData.filter((doc) => doc.specialization === selectedSpecialty);

  const handleOpenBooking = (docName) => {
    setActiveDoctor(docName);
    setModalOpen(true);
  };

  return (
    <div className="space-y-16 py-12 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Page Header */}
      <section className="text-center space-y-4 max-w-xl mx-auto">
        <div className="inline-flex items-center space-x-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-4 py-2 rounded-full">
          <Stethoscope className="h-4 w-4 shrink-0" />
          <span>Our Healthcare Registry</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Meet Our Specialist Physicians
        </h1>
        <p className="text-slate-500 text-sm leading-relaxed">
          Consult with highly certified, clinical consultants dedicated to patient wellness and precision health diagnosis.
        </p>
      </section>

      {/* Specialty Filter Buttons Category Bar */}
      <section className="flex flex-wrap justify-center gap-3">
        {specialties.map((spec) => {
          const isSelected = selectedSpecialty === spec;
          return (
            <button
              key={spec}
              onClick={() => setSelectedSpecialty(spec)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 active:scale-95 cursor-pointer border ${
                isSelected
                  ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/15"
                  : "bg-white border-slate-200 text-slate-600 hover:border-blue-500 hover:text-blue-600"
              }`}
            >
              {spec}
            </button>
          );
        })}
      </section>

      {/* Doctors Grid Display */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doc, idx) => (
            <div key={idx} className="animate-fade-in-up">
              <DoctorCard
                image={doc.image}
                name={doc.name}
                specialization={doc.specialization}
                experience={doc.experience}
                onBookClick={() => handleOpenBooking(doc.name)}
              />
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-16 bg-white border border-slate-100 rounded-3xl space-y-2">
            <h3 className="text-lg font-bold text-slate-800">No practitioners found</h3>
            <p className="text-slate-500 text-sm">Please check other departments for clinical availability.</p>
          </div>
        )}
      </section>

      {/* Booking Form Overlay Modal */}
      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        doctorName={activeDoctor}
      />
    </div>
  );
}
