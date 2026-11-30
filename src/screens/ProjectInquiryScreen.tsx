import React, { useState } from 'react';
import { ArrowLeft, Paperclip } from 'lucide-react';
import { InquiryFormData } from '../types';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';

interface ProjectInquiryScreenProps {
  onBack: () => void;
  onSubmitSuccess: (data: InquiryFormData) => void;
  initialProjectName?: string;
}

export const ProjectInquiryScreen: React.FC<ProjectInquiryScreenProps> = ({
  onBack,
  onSubmitSuccess,
  initialProjectName,
}) => {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    projectType: initialProjectName ? 'Office' : '',
    location: '',
    estSize: '',
    timeline: '',
    budget: '',
    details: initialProjectName
      ? `Inquiring regarding architectural scope and design concept similar to: ${initialProjectName}`
      : '',
    consent: false,
    fileName: undefined,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    field: keyof InquiryFormData,
    value: string | boolean
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleChange('fileName', file.name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email Address is required';
    if (!formData.projectType) newErrors.projectType = 'Please select a project type';
    if (!formData.location.trim()) newErrors.location = 'Project Location is required';
    if (!formData.details.trim()) newErrors.details = 'Please describe your project';
    if (!formData.consent) newErrors.consent = 'Consent is required to submit';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmitSuccess(formData);
  };

  return (
    <div className="flex-1 pb-10 space-y-4">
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
            New Project
          </span>
        </div>
        <h1 className="font-serif text-2xl font-bold text-[#24211E]">
          Start a Project Inquiry
        </h1>
        <p className="text-xs text-stone-500 mt-1">
          Tell us a little about your vision and let's explore the possibilities.
        </p>
      </div>

      {/* Inquiry Form */}
      <form onSubmit={handleSubmit} className="px-2 space-y-3.5">
        {/* Full Name */}
        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            value={formData.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="Your full name"
            className={`w-full bg-white border rounded-xl px-3.5 py-2.5 text-xs text-stone-800 outline-none transition-colors shadow-xs ${
              errors.fullName ? 'border-red-400' : 'border-[#ECE4D8] focus:border-[#E58B1E]'
            }`}
          />
          {errors.fullName && (
            <p className="text-[10px] text-red-500 mt-1">{errors.fullName}</p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Email Address *
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="you@company.com"
            className={`w-full bg-white border rounded-xl px-3.5 py-2.5 text-xs text-stone-800 outline-none transition-colors shadow-xs ${
              errors.email ? 'border-red-400' : 'border-[#ECE4D8] focus:border-[#E58B1E]'
            }`}
          />
          {errors.email && (
            <p className="text-[10px] text-red-500 mt-1">{errors.email}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Phone Number <span className="font-normal text-stone-400">(optional)</span>
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+1 (206) 555-0140"
            className="w-full bg-white border border-[#ECE4D8] focus:border-[#E58B1E] rounded-xl px-3.5 py-2.5 text-xs text-stone-800 outline-none transition-colors shadow-xs"
          />
        </div>

        {/* Company / Organization */}
        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Company / Organization <span className="font-normal text-stone-400">(optional)</span>
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => handleChange('company', e.target.value)}
            placeholder="Organization name"
            className="w-full bg-white border border-[#ECE4D8] focus:border-[#E58B1E] rounded-xl px-3.5 py-2.5 text-xs text-stone-800 outline-none transition-colors shadow-xs"
          />
        </div>

        {/* Project Type */}
        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Project Type *
          </label>
          <Select
            value={formData.projectType}
            onValueChange={(val) => handleChange('projectType', val)}
          >
            <SelectTrigger
              className={errors.projectType ? 'border-red-400 ring-1 ring-red-400' : ''}
            >
              <SelectValue placeholder="Select project type..." />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Architectural Typologies</SelectLabel>
                <SelectItem value="Mixed-Use">Mixed-Use Urban</SelectItem>
                <SelectItem value="Office">Office & Workplace</SelectItem>
                <SelectItem value="High-Rise">High-Rise Architecture</SelectItem>
                <SelectItem value="Hospitality">Hotels & Hospitality</SelectItem>
                <SelectItem value="Urban Design">Urban Design & Placemaking</SelectItem>
                <SelectItem value="Masterplanning">Masterplanning & Feasibility</SelectItem>
                <SelectItem value="Residential">Residential</SelectItem>
                <SelectItem value="Other">Other Architectural Inquiry</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          {errors.projectType && (
            <p className="text-[10px] text-red-500 mt-1">{errors.projectType}</p>
          )}
        </div>

        {/* Project Location */}
        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Project Location *
          </label>
          <input
            type="text"
            value={formData.location}
            onChange={(e) => handleChange('location', e.target.value)}
            placeholder="City, State"
            className={`w-full bg-white border rounded-xl px-3.5 py-2.5 text-xs text-stone-800 outline-none transition-colors shadow-xs ${
              errors.location ? 'border-red-400' : 'border-[#ECE4D8] focus:border-[#E58B1E]'
            }`}
          />
          {errors.location && (
            <p className="text-[10px] text-red-500 mt-1">{errors.location}</p>
          )}
        </div>

        {/* Size & Timeline 2-col */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Est. Size <span className="font-normal text-stone-400">(opt.)</span>
            </label>
            <input
              type="text"
              value={formData.estSize}
              onChange={(e) => handleChange('estSize', e.target.value)}
              placeholder="e.g. 50,000 SF"
              className="w-full bg-white border border-[#ECE4D8] focus:border-[#E58B1E] rounded-xl px-3.5 py-2.5 text-xs text-stone-800 outline-none transition-colors shadow-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Timeline <span className="font-normal text-stone-400">(opt.)</span>
            </label>
            <input
              type="text"
              value={formData.timeline}
              onChange={(e) => handleChange('timeline', e.target.value)}
              placeholder="e.g. Q3 2027"
              className="w-full bg-white border border-[#ECE4D8] focus:border-[#E58B1E] rounded-xl px-3.5 py-2.5 text-xs text-stone-800 outline-none transition-colors shadow-xs"
            />
          </div>
        </div>

        {/* Project Budget */}
        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Project Budget <span className="font-normal text-stone-400">(optional)</span>
          </label>
          <input
            type="text"
            value={formData.budget}
            onChange={(e) => handleChange('budget', e.target.value)}
            placeholder="Estimated budget range"
            className="w-full bg-white border border-[#ECE4D8] focus:border-[#E58B1E] rounded-xl px-3.5 py-2.5 text-xs text-stone-800 outline-none transition-colors shadow-xs"
          />
        </div>

        {/* Project Details Description */}
        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Tell us about your project *
          </label>
          <textarea
            rows={3}
            value={formData.details}
            onChange={(e) => handleChange('details', e.target.value)}
            placeholder="Share site context, program goals, or vision..."
            className={`w-full bg-white border rounded-xl p-3 text-xs text-stone-800 outline-none transition-colors shadow-xs resize-none ${
              errors.details ? 'border-red-400' : 'border-[#ECE4D8] focus:border-[#E58B1E]'
            }`}
          />
          {errors.details && (
            <p className="text-[10px] text-red-500 mt-1">{errors.details}</p>
          )}
        </div>

        {/* File Upload Box */}
        <div className="bg-[#FAF7F2] p-3 rounded-2xl border border-dashed border-[#D8CEBE] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#A15816] shadow-2xs">
              <Paperclip className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-stone-800">
                {formData.fileName || 'Attach Site Brief or PDF'}
              </p>
              <p className="text-[10px] text-stone-500">
                Optional · Up to 10 MB
              </p>
            </div>
          </div>
          <label className="px-3 py-1.5 rounded-full bg-[#E8DFD1] hover:bg-[#DED2BF] text-stone-800 text-xs font-semibold cursor-pointer transition-colors">
            Browse
            <input
              type="file"
              onChange={handleFileUpload}
              className="hidden"
              accept=".pdf,.png,.jpg,.jpeg,.dwg"
            />
          </label>
        </div>

        {/* Consent Checkbox */}
        <div className="pt-1">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.consent}
              onChange={(e) => handleChange('consent', e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-stone-300 text-[#E58B1E] focus:ring-[#E58B1E]"
            />
            <span className="text-[11px] text-stone-500 leading-snug">
              I consent to having my inquiry details reviewed by Brandon Francom, Architect to respond to my project request.
            </span>
          </label>
          {errors.consent && (
            <p className="text-[10px] text-red-500 mt-1">{errors.consent}</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-2xl bg-[#E58B1E] hover:bg-[#D97706] text-white font-medium text-sm shadow-md shadow-amber-900/15 active:scale-[0.98] transition-all text-center"
          >
            Submit Inquiry
          </button>
        </div>
      </form>
    </div>
  );
};
