import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/pharmacyData';

const ENQUIRY_TYPES = [
  'Medicine Availability',
  'Prescription Enquiry',
  'Healthcare Products',
  'Order Enquiry',
  'General Support',
];

export default function ContactSection({ prefilledEnquiry }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    enquiryType: prefilledEnquiry?.type || ENQUIRY_TYPES[0],
    message: prefilledEnquiry?.message || '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name.';
    }
    const phoneDigits = formData.phone.replace(/[\s\-()+]/g, '');
    if (!phoneDigits || phoneDigits.length < 7 || !/^\d+$/.test(phoneDigits)) {
      newErrors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Please include at least 10 characters describing your enquiry.';
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      return;
    }

    setErrors({});
    setStatus('submitting');

    // Frontend demo submission handler — replace with your API endpoint or form service.
    setTimeout(() => {
      setStatus('success');
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        enquiryType: ENQUIRY_TYPES[0],
        message: '',
      });
    }, 650);
  };

  const whatsappText = encodeURIComponent(
    `Hello ${SITE_CONFIG.pharmacyName}, I would like to enquire about medicine / healthcare product availability.`
  );
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${whatsappText}`;

  return (
    <section id="contact" className="bg-[#F5F9F5] py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-[12px] sm:text-[13px] font-semibold tracking-[0.12em] uppercase text-[#176B45] mb-2">
            Contact &amp; Enquiries
          </p>
          <h2 className="text-[30px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.02em] text-[#183329] leading-[1.15]">
            Get in Touch With Our Pharmacy
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] text-[#64756B] leading-relaxed">
            Reach out by phone, WhatsApp, or submit an enquiry below. Our team will assist you
            with availability and product information.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Contact Details & Map Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-[10px] border border-[#E2EAE3] p-6 sm:p-7 space-y-5">
              <h3 className="text-[19px] font-semibold text-[#183329]">
                Pharmacy Contact Details
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#176B45] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="text-[12px] font-semibold uppercase tracking-wider text-[#64756B]">
                      Address
                    </div>
                    <div className="text-[14px] font-medium text-[#183329] mt-0.5">
                      {SITE_CONFIG.address}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#176B45] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="text-[12px] font-semibold uppercase tracking-wider text-[#64756B]">
                      Phone (Click to Call)
                    </div>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="text-[14px] font-medium text-[#176B45] hover:text-[#125637] transition-colors mt-0.5 inline-block"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#176B45] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="text-[12px] font-semibold uppercase tracking-wider text-[#64756B]">
                      Email
                    </div>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-[14px] font-medium text-[#176B45] hover:text-[#125637] transition-colors mt-0.5 inline-block break-all"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#176B45] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="text-[12px] font-semibold uppercase tracking-wider text-[#64756B]">
                      Opening Hours
                    </div>
                    <div className="text-[14px] font-medium text-[#183329] mt-0.5 space-y-0.5">
                      <div>{SITE_CONFIG.hoursWeekday}</div>
                      <div>{SITE_CONFIG.hoursSunday}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2EAE3] flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25865A] hover:bg-[#176B45] text-white text-[14px] font-medium px-4 py-2.5 rounded-[8px] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F5F9F5] text-[#176B45] border border-[#E2EAE3] text-[14px] font-medium px-4 py-2.5 rounded-[8px] transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Pharmacy</span>
                </a>
              </div>
            </div>

            {/* Google Maps Embed Placeholder */}
            <div className="bg-white rounded-[10px] border border-[#E2EAE3] p-4">
              <div className="aspect-[16/9] rounded-[8px] bg-[#F5F9F5] border border-dashed border-[#CBD8CE] flex flex-col items-center justify-center text-center p-6">
                <MapPin className="w-6 h-6 text-[#176B45] mb-2" aria-hidden="true" />
                <p className="text-[14px] font-semibold text-[#183329]">
                  Google Maps Location Placeholder
                </p>
                <p className="text-[12px] text-[#64756B] mt-1 max-w-xs">
                  {SITE_CONFIG.address}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact / Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[10px] border border-[#E2EAE3] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <div>
                  <h3 className="text-[19px] sm:text-[20px] font-semibold text-[#183329]">
                    Submit an Enquiry
                  </h3>
                  <p className="text-[13px] text-[#64756B] mt-0.5">
                    Demo enquiry form — no live backend is connected; submissions are simulated locally.
                  </p>
                </div>
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#176B45] bg-[#EAF5ED] px-2.5 py-1 rounded-md">
                  Frontend Demo
                </span>
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="mb-6 p-4 rounded-[8px] bg-[#EAF5ED] border border-[#176B45]/25 flex items-start gap-3"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#176B45] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-[14px] text-[#183329]">
                    <p className="font-semibold">Enquiry Submitted (Demo Preview)</p>
                    <p className="text-[#64756B] mt-0.5">
                      Thank you for testing the enquiry form. This is a frontend presentation demo,
                      so no enquiry was transmitted to a live pharmacy server.
                    </p>
                  </div>
                </div>
              )}

              {status === 'error' && Object.keys(errors).length > 0 && (
                <div
                  role="alert"
                  className="mb-6 p-4 rounded-[8px] bg-red-50 border border-red-200 flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-[14px] text-red-800">
                    Please review the highlighted fields below before submitting.
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-[13px] font-medium text-[#183329] mb-1.5"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full px-3.5 py-2.5 rounded-[8px] border text-[14px] text-[#183329] placeholder:text-[#64756B]/70 focus:outline-none focus:ring-2 focus:ring-[#176B45]/20 focus:border-[#176B45] transition-colors ${
                        errors.fullName ? 'border-red-400 bg-red-50/30' : 'border-[#E2EAE3] bg-white'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[13px] font-medium text-[#183329] mb-1.5"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full px-3.5 py-2.5 rounded-[8px] border text-[14px] text-[#183329] placeholder:text-[#64756B]/70 focus:outline-none focus:ring-2 focus:ring-[#176B45]/20 focus:border-[#176B45] transition-colors ${
                        errors.phone ? 'border-red-400 bg-red-50/30' : 'border-[#E2EAE3] bg-white'
                      }`}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[13px] font-medium text-[#183329] mb-1.5"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 rounded-[8px] border text-[14px] text-[#183329] placeholder:text-[#64756B]/70 focus:outline-none focus:ring-2 focus:ring-[#176B45]/20 focus:border-[#176B45] transition-colors ${
                        errors.email ? 'border-red-400 bg-red-50/30' : 'border-[#E2EAE3] bg-white'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiryType"
                      className="block text-[13px] font-medium text-[#183329] mb-1.5"
                    >
                      Enquiry Type
                    </label>
                    <select
                      id="enquiryType"
                      name="enquiryType"
                      value={formData.enquiryType}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#E2EAE3] bg-white text-[14px] text-[#183329] focus:outline-none focus:ring-2 focus:ring-[#176B45]/20 focus:border-[#176B45] transition-colors"
                    >
                      {ENQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-[13px] font-medium text-[#183329] mb-1.5"
                  >
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Please list the medicines or healthcare products you are enquiring about..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-3.5 py-2.5 rounded-[8px] border text-[14px] text-[#183329] placeholder:text-[#64756B]/70 focus:outline-none focus:ring-2 focus:ring-[#176B45]/20 focus:border-[#176B45] transition-colors resize-y ${
                      errors.message ? 'border-red-400 bg-red-50/30' : 'border-[#E2EAE3] bg-white'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <p className="text-[12px] text-[#64756B]">
                    An enquiry does not constitute a confirmed order.
                  </p>
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 bg-[#176B45] hover:bg-[#125637] disabled:opacity-70 text-white text-[14px] font-semibold px-6 py-3 rounded-[8px] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#176B45] focus-visible:ring-offset-2"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Submit Enquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
