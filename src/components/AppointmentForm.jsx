"use client";

import { useState } from "react";
import { Calendar, User, Phone, MessageSquare, ShieldCheck, Heart } from "lucide-react";

export default function AppointmentForm({ preselectedDoctor = "" }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    specialty: "General Medicine",
    doctor: preselectedDoctor,
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success

  const specialties = [
    "General Medicine",
    "Pediatrics",
    "Dental & Oral Care",
    "Cardiology",
    "Orthopedics",
    "Dermatology",
  ];

  const doctorsList = {
    "General Medicine": ["Dr. Alex Mercer", "Dr. Sarah Jenkins"],
    "Pediatrics": ["Dr. Marcus Vance"],
    "Dental & Oral Care": ["Dr. Elena Rostova"],
    "Cardiology": ["Dr. Sarah Jenkins"],
    "Orthopedics": ["Dr. Alex Mercer", "Dr. Marcus Vance"],
    "Dermatology": ["Dr. Elena Rostova"],
  };

  const handleSpecialtyChange = (e) => {
    const spec = e.target.value;
    const defaultDoc = doctorsList[spec] ? doctorsList[spec][0] : "";
    setFormData({
      ...formData,
      specialty: spec,
      doctor: defaultDoc,
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Full name is required";
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(formData.phone)) {
      tempErrors.phone = "Please enter a valid phone number (10-12 digits)";
    }
    if (!formData.date) tempErrors.date = "Please select a preferred date";
    if (!formData.doctor) tempErrors.doctor = "Please choose a doctor";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus("loading");

    // Simulate API request
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  if (status === "success") {
    return (
      <div className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 text-center flex flex-col items-center justify-center space-y-6 max-w-lg mx-auto py-12 animate-fade-in-up">
        <div className="h-20 w-20 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center animate-bounce shadow-inner">
          <ShieldCheck className="h-10 w-10" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-slate-900">Appointment Requested!</h3>
          <p className="text-slate-600 text-sm">
            Thank you, <strong className="text-blue-600 font-semibold">{formData.name}</strong>. Your appointment request with <strong className="text-slate-800">{formData.doctor}</strong> ({formData.specialty}) has been successfully submitted!
          </p>
        </div>
        <div className="bg-slate-50 rounded-2xl p-4 w-full text-left border border-slate-100 text-xs text-slate-500 space-y-2">
          <p>📅 <strong>Requested Date:</strong> {formData.date}</p>
          <p>📞 <strong>Confirmation Phone:</strong> {formData.phone}</p>
          <p>🏥 <strong>Clinic Location:</strong> Connaught Place, New Delhi</p>
          <p className="text-[10px] text-emerald-600 font-medium">✨ Our desk representative will call you shortly to confirm exact slot timings.</p>
        </div>
        <button
          onClick={() => {
            setFormData({
              name: "",
              phone: "",
              date: "",
              specialty: "General Medicine",
              doctor: preselectedDoctor,
              message: "",
            });
            setStatus("idle");
          }}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/10"
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 space-y-6 max-w-xl mx-auto"
    >
      <div className="border-b border-slate-100 pb-4">
        <div className="flex items-center space-x-2 text-blue-600 mb-1">
          <Heart className="h-5 w-5 fill-current" />
          <span className="text-xs font-bold uppercase tracking-wider">Book Your Visit</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900">Schedule Consultation</h3>
        <p className="text-xs text-slate-500">Fill in the fields below. We usually confirm bookings in under 2 hours.</p>
      </div>

      <div className="space-y-4">
        {/* Name input */}
        <div className="relative">
          <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="name">
            Full Name *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <User className="h-4 w-4" />
            </div>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="e.g. Jane Doe"
              className={`block w-full pl-10 pr-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 bg-slate-50/50 ${
                errors.name
                  ? "border-red-300 focus:ring-red-200 focus:border-red-400 bg-red-50/10"
                  : "border-slate-200 focus:ring-blue-100 focus:border-blue-500 focus:bg-white"
              }`}
            />
          </div>
          {errors.name && <p className="text-xs text-red-500 mt-1 font-medium">{errors.name}</p>}
        </div>

        {/* Phone Input */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="phone">
            Phone Number *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Phone className="h-4 w-4" />
            </div>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="e.g. +91 98765 43210"
              className={`block w-full pl-10 pr-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 bg-slate-50/50 ${
                errors.phone
                  ? "border-red-300 focus:ring-red-200 focus:border-red-400 bg-red-50/10"
                  : "border-slate-200 focus:ring-blue-100 focus:border-blue-500 focus:bg-white"
              }`}
            />
          </div>
          {errors.phone && <p className="text-xs text-red-500 mt-1 font-medium">{errors.phone}</p>}
        </div>

        {/* Specialty & Doctor selection grids */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="specialty">
              Specialty Department
            </label>
            <select
              id="specialty"
              name="specialty"
              value={formData.specialty}
              onChange={handleSpecialtyChange}
              className="block w-full px-3.5 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-slate-50/50"
            >
              {specialties.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="doctor">
              Doctor Specialist *
            </label>
            <select
              id="doctor"
              name="doctor"
              value={formData.doctor}
              onChange={handleInputChange}
              className={`block w-full px-3.5 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-slate-50/50 ${
                errors.doctor ? "border-red-300 focus:ring-red-200" : "border-slate-200"
              }`}
            >
              <option value="">Select Doctor</option>
              {(doctorsList[formData.specialty] || []).map((doc) => (
                <option key={doc} value={doc}>
                  {doc}
                </option>
              ))}
            </select>
            {errors.doctor && <p className="text-xs text-red-500 mt-1 font-medium">{errors.doctor}</p>}
          </div>
        </div>

        {/* Date Selector */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="date">
            Preferred Date *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Calendar className="h-4 w-4" />
            </div>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              min={new Date().toISOString().split("T")[0]}
              onChange={handleInputChange}
              className={`block w-full pl-10 pr-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 bg-slate-50/50 ${
                errors.date
                  ? "border-red-300 focus:ring-red-200 focus:border-red-400 bg-red-50/10"
                  : "border-slate-200 focus:ring-blue-100 focus:border-blue-500 focus:bg-white"
              }`}
            />
          </div>
          {errors.date && <p className="text-xs text-red-500 mt-1 font-medium">{errors.date}</p>}
        </div>

        {/* Message area */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="message">
            Notes / Symptoms (Optional)
          </label>
          <div className="relative">
            <div className="absolute top-3 left-3.5 text-slate-400 pointer-events-none">
              <MessageSquare className="h-4 w-4" />
            </div>
            <textarea
              id="message"
              name="message"
              rows={3}
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Briefly explain the reason for your visit..."
              className="block w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-slate-50/50"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3.5 rounded-xl font-semibold shadow-lg shadow-blue-500/20 hover:from-blue-700 hover:to-blue-600 transition-all duration-300 active:scale-[0.99] flex items-center justify-center space-x-2 disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
      >
        {status === "loading" ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            <span>Processing Booking...</span>
          </>
        ) : (
          <span>Secure Appointment Booking</span>
        )}
      </button>
    </form>
  );
}
