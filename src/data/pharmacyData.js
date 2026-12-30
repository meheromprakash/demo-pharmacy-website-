/**
 * Central configuration and structured content for the pharmacy website.
 * Replace bracketed placeholders with actual business details before production launch.
 */

export const SITE_CONFIG = {
  pharmacyName: '[PHARMACY NAME]',
  tagline: 'Your Health, Our Priority.',
  phoneDisplay: '[CONTACT NUMBER]',
  phoneHref: 'tel:+00000000000',
  whatsappNumber: '00000000000', // Replace with international format digits without '+'
  email: '[EMAIL ADDRESS]',
  address: '[PHARMACY ADDRESS]',
  businessHours: '[BUSINESS HOURS]',
  year: '2026',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Medicines', href: '#categories' },
  { label: 'Healthcare Products', href: '#categories' },
  { label: 'Services', href: '#services' },
  { label: 'Contact Us', href: '#contact' },
];

export const TRUST_INDICATORS = [
  {
    id: 'quality',
    title: 'Quality-Focused Products',
    description: 'Carefully sourced medicines and healthcare essentials.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'assistance',
    title: 'Professional Assistance',
    description: 'Dependable guidance for your product and enquiry needs.',
    iconName: 'UserCheck',
  },
  {
    id: 'range',
    title: 'Wide Healthcare Range',
    description: 'Everyday medicines, wellness, and medical supplies.',
    iconName: 'PackageCheck',
  },
  {
    id: 'customer',
    title: 'Customer-Centric Service',
    description: 'Clear communication and attentive support.',
    iconName: 'HeartHandshake',
  },
];

export const ABOUT_POINTS = [
  {
    title: 'Commitment to Quality',
    description:
      'Every product in our range is selected with attention to proper storage, handling, and supplier reliability.',
  },
  {
    title: 'Reliable Pharmacy Assistance',
    description:
      'Our team provides straightforward, respectful support for medicine availability and healthcare product enquiries.',
  },
  {
    title: 'Customer-Focused Approach',
    description:
      'We aim to make everyday pharmacy visits and enquiries clear, convenient, and hassle-free.',
  },
];

export const CATEGORIES = [
  {
    id: 'prescription-medicines',
    title: 'Prescription Medicines',
    description: 'Dispensed strictly against a valid prescription, subject to applicable legal requirements.',
    image: '/images/cat-prescription.jpg',
    requiresPrescription: true,
    searchableTerms: ['prescription', 'rx', 'tablets', 'capsules', 'antibiotics', 'chronic care'],
  },
  {
    id: 'over-the-counter',
    title: 'Over-the-Counter Medicines',
    description: 'Everyday symptom relief, cold and flu care, and standard non-prescription remedies.',
    image: '/images/cat-otc.jpg',
    requiresPrescription: false,
    searchableTerms: ['otc', 'pain relief', 'fever', 'cough', 'cold', 'allergy', 'antacid'],
  },
  {
    id: 'vitamins-supplements',
    title: 'Vitamins & Supplements',
    description: 'Daily multivitamins, minerals, and general nutritional support formulations.',
    image: '/images/cat-vitamins.jpg',
    requiresPrescription: false,
    searchableTerms: ['vitamins', 'vitamin d', 'vitamin c', 'calcium', 'iron', 'omega', 'supplements'],
  },
  {
    id: 'personal-care',
    title: 'Personal Care',
    description: 'Gentle skincare, oral hygiene, and daily dermatological essentials.',
    image: '/images/cat-personal-care.jpg',
    requiresPrescription: false,
    searchableTerms: ['personal care', 'skincare', 'cleanser', 'moisturizer', 'oral care', 'hygiene'],
  },
  {
    id: 'baby-care',
    title: 'Baby Care',
    description: 'Mild infant skincare, feeding accessories, and gentle everyday baby essentials.',
    image: '/images/cat-baby-care.jpg',
    requiresPrescription: false,
    searchableTerms: ['baby', 'infant', 'baby lotion', 'diaper rash', 'pediatric'],
  },
  {
    id: 'first-aid',
    title: 'First Aid & Medical Supplies',
    description: 'Sterile dressings, bandages, antiseptics, and home wound-care kits.',
    image: '/images/cat-first-aid.jpg',
    requiresPrescription: false,
    searchableTerms: ['first aid', 'bandage', 'gauze', 'antiseptic', 'wound care', 'tape'],
  },
  {
    id: 'healthcare-devices',
    title: 'Healthcare Devices',
    description: 'Home monitoring instruments including blood pressure monitors and thermometers.',
    image: '/images/cat-devices.jpg',
    requiresPrescription: false,
    searchableTerms: ['devices', 'blood pressure', 'thermometer', 'oximeter', 'glucometer', 'monitor'],
  },
  {
    id: 'wellness-nutrition',
    title: 'Wellness & Nutrition',
    description: 'Balanced nutritional drinks, hydration support, and everyday wellness products.',
    image: '/images/cat-wellness.jpg',
    requiresPrescription: false,
    searchableTerms: ['wellness', 'nutrition', 'protein', 'hydration', 'electrolytes', 'herbal'],
  },
];

export const SERVICES = [
  {
    id: 'availability',
    title: 'Medicine Availability Assistance',
    description: 'Help customers enquire about medicine availability.',
    iconName: 'SearchCheck',
  },
  {
    id: 'prescription-support',
    title: 'Prescription Support',
    description:
      'Assist customers with prescription-related enquiries and medicine fulfilment, subject to applicable requirements.',
    iconName: 'FileCheck2',
  },
  {
    id: 'product-guidance',
    title: 'Healthcare Product Guidance',
    description: 'Help customers explore available healthcare essentials.',
    iconName: 'Compass',
  },
  {
    id: 'ordering-assistance',
    title: 'Medicine Ordering Assistance',
    description: 'Provide a convenient way to submit medicine enquiries.',
    iconName: 'ClipboardList',
  },
  {
    id: 'personal-care',
    title: 'Personal Care Essentials',
    description: 'Access a range of everyday personal care products.',
    iconName: 'Sparkles',
  },
  {
    id: 'customer-support',
    title: 'Customer Support',
    description: 'Provide assistance with product-related questions and general enquiries.',
    iconName: 'Headphones',
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'quality-conscious',
    title: 'Quality-Conscious Approach',
    description: 'Focused on reliable sourcing and proper pharmaceutical storage practices.',
    iconName: 'Award',
  },
  {
    id: 'convenient-enquiry',
    title: 'Convenient Enquiry Process',
    description: 'Simple phone, WhatsApp, and online enquiry channels to check availability.',
    iconName: 'MessageSquareCheck',
  },
  {
    id: 'professional-assistance',
    title: 'Professional Assistance',
    description: 'Attentive, courteous pharmacy staff ready to assist with your questions.',
    iconName: 'Stethoscope',
  },
  {
    id: 'wide-selection',
    title: 'Wide Product Selection',
    description: 'Structured range covering medicines, personal care, and home healthcare.',
    iconName: 'LayoutGrid',
  },
];

export const ORDER_STEPS = [
  {
    step: '01',
    title: 'Browse or Enquire',
    description: 'Explore available products or contact the pharmacy.',
  },
  {
    step: '02',
    title: 'Share Your Requirements',
    description:
      'Submit your medicine requirements and prescription where applicable through an appropriate secure channel.',
  },
  {
    step: '03',
    title: 'Confirmation & Assistance',
    description:
      'The pharmacy team confirms availability, pricing, and fulfilment arrangements.',
  },
];

export const PLACEHOLDER_TESTIMONIALS = [
  {
    id: 'demo-1',
    label: 'Placeholder Demo Feedback',
    quote:
      '"Sample placeholder text: Customers appreciate clear communication when checking medicine availability and straightforward guidance at the counter."',
    author: '[Customer Name Placeholder]',
    context: 'Local Neighbourhood Resident (Demo)',
  },
  {
    id: 'demo-2',
    label: 'Placeholder Demo Feedback',
    quote:
      '"Sample placeholder text: Well-organized shelves and a helpful team make it easy to find everyday healthcare and personal care essentials."',
    author: '[Customer Name Placeholder]',
    context: 'Regular Pharmacy Visitor (Demo)',
  },
  {
    id: 'demo-3',
    label: 'Placeholder Demo Feedback',
    quote:
      '"Sample placeholder text: Submitting an availability enquiry ahead of visiting saves time and ensures a smooth pickup experience."',
    author: '[Customer Name Placeholder]',
    context: 'Family Caregiver (Demo)',
  },
];

export const FAQS = [
  {
    id: 'faq-1',
    question: 'How can I enquire about medicine availability?',
    answer:
      'You can submit an enquiry using the contact form on this page, message us via WhatsApp, or call us directly at [CONTACT NUMBER]. Our team will check stock availability and respond with confirmation.',
  },
  {
    id: 'faq-2',
    question: 'Do I need a prescription for certain medicines?',
    answer:
      'Yes. Prescription medicines require a valid prescription from a qualified medical practitioner and are dispensed strictly subject to applicable legal and regulatory requirements.',
  },
  {
    id: 'faq-3',
    question: 'Can I enquire about healthcare products?',
    answer:
      'Yes. You can enquire about over-the-counter items, vitamins and supplements, personal care, baby care, first aid supplies, and home healthcare devices through our enquiry form or by phone.',
  },
  {
    id: 'faq-4',
    question: 'How can I contact the pharmacy?',
    answer:
      'You can reach us by phone at [CONTACT NUMBER], by email at [EMAIL ADDRESS], via WhatsApp, or by visiting us in person at [PHARMACY ADDRESS].',
  },
  {
    id: 'faq-5',
    question: "What are the pharmacy's operating hours?",
    answer:
      'Our operating hours are [BUSINESS HOURS]. Please contact us directly if you need to confirm holiday or weekend timings.',
  },
  {
    id: 'faq-6',
    question: 'Do you offer medicine delivery?',
    answer:
      '[Placeholder Policy: Local delivery or pickup options may be available depending on your location and applicable prescription verification requirements. Please contact the pharmacy to confirm fulfilment arrangements.]',
  },
];
