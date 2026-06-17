import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ServiceCard({ icon: Icon, title, description, href = "/contact?book=true" }) {
  return (
    <div className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100/80 flex flex-col justify-between h-full relative overflow-hidden">
      {/* Decorative accent background ring */}
      <div className="absolute -top-12 -right-12 h-24 w-24 rounded-full bg-blue-50/20 group-hover:scale-150 transition-transform duration-500" />

      <div className="space-y-6 relative z-10">
        {/* Icon Wrapper */}
        <div className="inline-flex p-4 rounded-2xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 transition-all duration-300 shadow-sm">
          {Icon && <Icon className="h-6 w-6" />}
        </div>

        {/* Text Details */}
        <div className="space-y-2">
          <h4 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
            {title}
          </h4>
          <p className="text-slate-500 text-sm leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {/* Learn More / Book CTA Link */}
      <div className="pt-6 mt-6 border-t border-slate-50 relative z-10">
        <Link
          href={href}
          className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors group/link"
        >
          <span>Book department</span>
          <ArrowRight className="h-4 w-4 ml-1.5 transform group-hover/link:translate-x-1.5 transition-transform duration-300" />
        </Link>
      </div>
    </div>
  );
}
