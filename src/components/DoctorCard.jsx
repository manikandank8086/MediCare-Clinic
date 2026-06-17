import { CalendarDays, Star, Award } from "lucide-react";

export default function DoctorCard({
  image,
  name,
  specialization,
  experience,
  onBookClick,
}) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 border border-slate-100 flex flex-col h-full">
      {/* Doctor Image Container */}
      <div className="relative h-72 w-full overflow-hidden bg-slate-100">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        {/* Rating/Trust Badge overlay */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-900 flex items-center space-x-1 shadow-sm">
          <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
          <span>4.9</span>
        </div>
        {/* Specialization Floating Badge */}
        <div className="absolute bottom-4 left-4">
          <span className="bg-blue-600 text-white text-[11px] font-bold px-3.5 py-1.5 rounded-full shadow-md tracking-wide uppercase">
            {specialization}
          </span>
        </div>
      </div>

      {/* Doctor Info */}
      <div className="p-6 flex flex-col flex-1 space-y-4">
        <div className="space-y-1">
          <h4 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
            {name}
          </h4>
          <div className="flex items-center text-xs text-slate-500 space-x-4">
            <span className="flex items-center">
              <Award className="h-3.5 w-3.5 text-blue-500 mr-1 shrink-0" />
              {experience} Years Exp
            </span>
            <span className="flex items-center">
              <CalendarDays className="h-3.5 w-3.5 text-emerald-500 mr-1 shrink-0" />
              Mon - Sat
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed flex-1">
          Committed to offering professional diagnosis, treatment, and medical counseling in a warm, patient-first environment.
        </p>

        {/* Action Button */}
        <button
          onClick={onBookClick}
          className="w-full text-center bg-blue-50 text-blue-600 py-3 rounded-xl text-sm font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300 active:scale-[0.98] cursor-pointer"
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
}
