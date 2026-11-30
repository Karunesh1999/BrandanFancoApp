import React from 'react';
import { ArrowLeft, Mail, AtSign, Phone, ArrowUpRight, ExternalLink } from 'lucide-react';
import { ARCHITECT } from '../data/architect';

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28Z" />
  </svg>
);

interface ContactInfoScreenProps {
  onBack: () => void;
  onStartInquiry: () => void;
}

export const ContactInfoScreen: React.FC<ContactInfoScreenProps> = ({
  onBack,
  onStartInquiry,
}) => {
  return (
    <div className="flex-1 pb-8 flex flex-col justify-between">
      <div className="space-y-6">
        {/* Top Header */}
        <div className="px-2 pt-3.5">
          <div className="flex items-center gap-3 mb-2">
            <button
              onClick={onBack}
              className="w-9 h-9 rounded-full bg-white border border-[#ECE4D8] shadow-xs flex items-center justify-center text-stone-700 hover:bg-stone-50"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">
              Contact Information
            </span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#24211E]">
            Let's Connect
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Have a project in mind? Let's start a conversation.
          </p>
        </div>

        {/* Contact Cards List */}
        <div className="px-2 space-y-3">
          {/* Primary Email */}
          <a
            href={`mailto:${ARCHITECT.contact.primaryEmail}`}
            className="bg-white p-3.5 rounded-2xl border border-[#ECE4D8] shadow-xs flex items-center justify-between hover:border-[#D8CEBE] transition-colors group"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#F5EFE6] flex items-center justify-center text-[#A15816]">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-semibold text-stone-400 uppercase tracking-wide">
                  Primary Email
                </span>
                <p className="text-xs font-semibold text-stone-800 break-all">
                  {ARCHITECT.contact.primaryEmail}
                </p>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-stone-700" />
          </a>

          {/* Alternative Email */}
          <a
            href={`mailto:${ARCHITECT.contact.altEmail}`}
            className="bg-white p-3.5 rounded-2xl border border-[#ECE4D8] shadow-xs flex items-center justify-between hover:border-[#D8CEBE] transition-colors group"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#F5EFE6] flex items-center justify-center text-[#A15816]">
                <AtSign className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-semibold text-stone-400 uppercase tracking-wide">
                  Alternative Email
                </span>
                <p className="text-xs font-semibold text-stone-800 break-all">
                  {ARCHITECT.contact.altEmail}
                </p>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-stone-700" />
          </a>

          {/* Phone */}
          <a
            href={`tel:${ARCHITECT.contact.phone.replace(/[^0-9+]/g, '')}`}
            className="bg-white p-3.5 rounded-2xl border border-[#ECE4D8] shadow-xs flex items-center justify-between hover:border-[#D8CEBE] transition-colors group"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#F5EFE6] flex items-center justify-center text-[#A15816]">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-semibold text-stone-400 uppercase tracking-wide">
                  Phone
                </span>
                <p className="text-xs font-semibold text-stone-800">
                  {ARCHITECT.contact.phone}
                </p>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-stone-700" />
          </a>

          {/* LinkedIn */}
          <a
            href={ARCHITECT.contact.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-3.5 rounded-2xl border border-[#ECE4D8] shadow-xs flex items-center justify-between hover:border-[#D8CEBE] transition-colors group"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#F5EFE6] flex items-center justify-center text-[#A15816]">
                <LinkedinIcon className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-semibold text-stone-400 uppercase tracking-wide">
                  LinkedIn
                </span>
                <p className="text-xs font-semibold text-stone-800">
                  {ARCHITECT.contact.linkedIn}
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-stone-400 group-hover:text-stone-700" />
          </a>
        </div>
      </div>

      {/* Bottom Action Button */}
      <div className="px-2 pt-6">
        <button
          onClick={onStartInquiry}
          className="w-full py-3.5 px-6 rounded-2xl bg-[#E58B1E] hover:bg-[#D97706] text-white font-medium text-sm shadow-md shadow-amber-900/15 active:scale-[0.98] transition-all text-center"
        >
          Start Project Inquiry
        </button>
      </div>
    </div>
  );
};
