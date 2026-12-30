/**
 * Demonstration Business Configuration & Content for GreenLeaf Pharmacy.
 * NOTE: All business details, product listings, prices, opening hours, and
 * testimonials below are fictional demonstration data for client presentation.
 */

export const SITE_CONFIG = {
  pharmacyName: 'GreenLeaf Pharmacy',
  tagline: 'Your Health, Our Priority.',
  shortDescription:
    'Your neighbourhood healthcare partner, providing quality medicines, wellness essentials, and reliable pharmacy assistance.',
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsappNumber: '919876543210',
  email: 'hello@greenleafpharmacy.example',
  address: '101, Green Avenue, Vastrapur, Ahmedabad, Gujarat – 380015, India.',
  hoursWeekday: 'Monday – Saturday: 9:00 AM – 10:00 PM',
  hoursSunday: 'Sunday: 9:00 AM – 2:00 PM',
  businessHours: 'Mon – Sat: 9:00 AM – 10:00 PM | Sun: 9:00 AM – 2:00 PM',
  year: '2026',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#catalogue' },
  { label: 'Categories', href: '#categories' },
  { label: 'Services', href: '#services' },
  { label: 'Contact Us', href: '#contact' },
];

export const TRUST_INDICATORS = [
  {
    id: 'essentials',
    title: 'Everyday Healthcare Essentials',
    description: 'Accessible medicines, wellness items, and daily care products.',
    iconName: 'PackageCheck',
  },
  {
    id: 'quality',
    title: 'Quality-Focused Selection',
    description: 'Carefully curated products with attention to proper storage.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'enquiries',
    title: 'Convenient Enquiries',
    description: 'Quick availability checks via phone, WhatsApp, or online form.',
    iconName: 'UserCheck',
  },
  {
    id: 'customer-first',
    title: 'Customer-First Service',
    description: 'Courteous, clear assistance for all your pharmacy questions.',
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
    id: 'otc-healthcare',
    title: 'OTC Healthcare',
    description: 'Everyday non-prescription essentials for common relief, hydration, and daily care.',
    image: '/images/cat-otc.jpg',
    requiresPrescription: false,
    searchableTerms: ['otc', 'paracetamol', 'cetirizine', 'pain relief', 'allergy', 'cold'],
  },
  {
    id: 'vitamins-supplements',
    title: 'Vitamins & Supplements',
    description: 'Daily multivitamins, vitamin C, and general nutritional support formulations.',
    image: '/images/cat-vitamins.jpg',
    requiresPrescription: false,
    searchableTerms: ['vitamins', 'vitamin c', 'multivitamin', 'supplements', 'nutrition'],
  },
  {
    id: 'personal-care',
    title: 'Personal Care',
    description: 'Gentle skincare, face wash, hand hygiene, and everyday personal care essentials.',
    image: '/images/cat-personal-care.jpg',
    requiresPrescription: false,
    searchableTerms: ['personal care', 'face wash', 'hand sanitizer', 'skincare', 'hygiene'],
  },
  {
    id: 'baby-care',
    title: 'Baby Care',
    description: 'Mild infant skincare, baby lotion, and gentle everyday baby essentials.',
    image: '/images/cat-baby-care.jpg',
    requiresPrescription: false,
    searchableTerms: ['baby', 'infant', 'baby lotion', 'pediatric', 'skincare'],
  },
  {
    id: 'first-aid',
    title: 'First Aid',
    description: 'Antiseptic liquids, adhesive bandages, sterile dressings, and home wound-care kits.',
    image: '/images/cat-first-aid.jpg',
    requiresPrescription: false,
    searchableTerms: ['first aid', 'bandage', 'antiseptic', 'gauze', 'wound care'],
  },
  {
    id: 'medical-devices',
    title: 'Medical Devices',
    description: 'Home monitoring instruments including blood pressure monitors and digital thermometers.',
    image: '/images/cat-devices.jpg',
    requiresPrescription: false,
    searchableTerms: ['devices', 'blood pressure', 'thermometer', 'monitor', 'oximeter'],
  },
  {
    id: 'wellness-products',
    title: 'Wellness Products',
    description: 'Balanced hydration sachets, nutritional support, and everyday wellness essentials.',
    image: '/images/cat-wellness.jpg',
    requiresPrescription: false,
    searchableTerms: ['wellness', 'ors', 'hydration', 'nutrition', 'multivitamin'],
  },
];

export const SAMPLE_PRODUCTS = [
  {
    id: 'prod-paracetamol',
    name: 'Paracetamol 500 mg',
    category: 'Pain Relief',
    filterGroup: 'OTC & Relief',
    description: 'Standard non-prescription tablet pack for everyday fever and mild pain relief.',
    price: '₹25',
    image: '/images/cat-otc.jpg',
  },
  {
    id: 'prod-cetirizine',
    name: 'Cetirizine 10 mg',
    category: 'Allergy Care',
    filterGroup: 'OTC & Relief',
    description: 'Commonly stocked antihistamine tablet strip for seasonal allergy care.',
    price: '₹32',
    image: '/images/cat-otc.jpg',
  },
  {
    id: 'prod-vitamin-c',
    name: 'Vitamin C Tablets',
    category: 'Vitamins',
    filterGroup: 'Vitamins & Wellness',
    description: 'Daily vitamin C supplement tablets in a sealed pharmacy pack.',
    price: '₹120',
    image: '/images/cat-vitamins.jpg',
  },
  {
    id: 'prod-multivitamin',
    name: 'Multivitamin Tablets',
    category: 'Wellness',
    filterGroup: 'Vitamins & Wellness',
    description: 'Everyday multivitamin and mineral supplement for general nutritional support.',
    price: '₹180',
    image: '/images/cat-vitamins.jpg',
  },
  {
    id: 'prod-thermometer',
    name: 'Digital Thermometer',
    category: 'Medical Devices',
    filterGroup: 'Medical Devices',
    description: 'Compact digital thermometer with clear LCD readout for home temperature checks.',
    price: '₹199',
    image: '/images/cat-devices.jpg',
  },
  {
    id: 'prod-antiseptic',
    name: 'Antiseptic Liquid',
    category: 'First Aid',
    filterGroup: 'First Aid',
    description: 'Multi-purpose antiseptic solution for basic first aid and surface hygiene.',
    price: '₹95',
    image: '/images/cat-first-aid.jpg',
  },
  {
    id: 'prod-sanitizer',
    name: 'Hand Sanitizer 100 ml',
    category: 'Personal Care',
    filterGroup: 'Personal & Baby Care',
    description: 'Pocket-friendly 100 ml hand sanitizer bottle for convenient daily hygiene.',
    price: '₹55',
    image: '/images/cat-personal-care.jpg',
  },
  {
    id: 'prod-bandages',
    name: 'Adhesive Bandages',
    category: 'First Aid',
    filterGroup: 'First Aid',
    description: 'Assorted sterile adhesive bandage strips for minor cuts and scrapes.',
    price: '₹40',
    image: '/images/cat-first-aid.jpg',
  },
  {
    id: 'prod-ors',
    name: 'ORS Sachets',
    category: 'Hydration',
    filterGroup: 'Vitamins & Wellness',
    description: 'Oral rehydration salt sachets for everyday electrolyte and fluid replenishment.',
    price: '₹22',
    image: '/images/cat-wellness.jpg',
  },
  {
    id: 'prod-baby-lotion',
    name: 'Baby Lotion',
    category: 'Baby Care',
    filterGroup: 'Personal & Baby Care',
    description: 'Mild, gentle moisturising lotion formulated for delicate baby skin.',
    price: '₹145',
    image: '/images/cat-baby-care.jpg',
  },
  {
    id: 'prod-bp-monitor',
    name: 'Blood Pressure Monitor',
    category: 'Medical Devices',
    filterGroup: 'Medical Devices',
    description: 'Automatic upper-arm digital blood pressure monitor for home health tracking.',
    price: '₹1,499',
    image: '/images/cat-devices.jpg',
  },
  {
    id: 'prod-face-wash',
    name: 'Face Wash',
    category: 'Personal Care',
    filterGroup: 'Personal & Baby Care',
    description: 'Gentle daily facial cleanser suitable for everyday personal skincare routines.',
    price: '₹175',
    image: '/images/cat-personal-care.jpg',
  },
];

export const SERVICES = [
  {
    id: 'availability',
    title: 'Medicine Availability Enquiries',
    description:
      'Check whether specific medicines or healthcare items are currently in stock before visiting.',
    iconName: 'SearchCheck',
  },
  {
    id: 'prescription-assistance',
    title: 'Prescription Assistance',
    description:
      'Support with prescription-related enquiries and dispensing, strictly subject to a valid prescription.',
    iconName: 'FileCheck2',
  },
  {
    id: 'healthcare-essentials',
    title: 'Healthcare Essentials',
    description:
      'Browse a curated range of first aid supplies, hydration products, and home monitoring devices.',
    iconName: 'Compass',
  },
  {
    id: 'personal-care',
    title: 'Personal Care Products',
    description:
      'Access everyday skincare, hand hygiene, and gentle baby care essentials in one place.',
    iconName: 'Sparkles',
  },
  {
    id: 'order-enquiries',
    title: 'Medicine Order Enquiries',
    description:
      'Submit medicine and healthcare product enquiries conveniently via our form or WhatsApp.',
    iconName: 'ClipboardList',
  },
  {
    id: 'customer-support',
    title: 'Customer Support',
    description:
      'Friendly, straightforward assistance for product availability, pricing, and store hours.',
    iconName: 'Headphones',
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'quality-conscious',
    title: 'Quality-Conscious Approach',
    description: 'Focused on reliable sourcing and proper pharmaceutical storage practices.',
  },
  {
    id: 'convenient-enquiry',
    title: 'Convenient Enquiry Process',
    description: 'Simple phone, WhatsApp, and online enquiry channels to check availability.',
  },
  {
    id: 'professional-assistance',
    title: 'Professional Assistance',
    description: 'Attentive, courteous pharmacy staff ready to assist with your questions.',
  },
  {
    id: 'wide-selection',
    title: 'Wide Product Selection',
    description: 'Structured range covering medicines, personal care, and home healthcare.',
  },
];

export const ORDER_STEPS = [
  {
    step: '01',
    title: 'Browse or Enquire',
    description: 'Explore available products or contact GreenLeaf Pharmacy.',
  },
  {
    step: '02',
    title: 'Share Your Requirements',
    description:
      'Submit your medicine requirements and prescription where applicable through an appropriate channel.',
  },
  {
    step: '03',
    title: 'Confirmation & Assistance',
    description:
      'Our pharmacy team confirms availability, pricing, and pickup or fulfilment arrangements.',
  },
];

export const PLACEHOLDER_TESTIMONIALS = [
  {
    id: 'demo-1',
    label: 'Demo Feedback',
    quote:
      '"Quick and polite response whenever I call to check if a medicine is in stock before heading over to Vastrapur."',
    author: 'Rohan M.',
    context: 'Vastrapur Resident — Illustrative Demo',
  },
  {
    id: 'demo-2',
    label: 'Demo Feedback',
    quote:
      '"Clean, well-organised shelves and easy to find everyday personal care, baby essentials, and first aid items."',
    author: 'Priya S.',
    context: 'Neighbourhood Customer — Illustrative Demo',
  },
  {
    id: 'demo-3',
    label: 'Demo Feedback',
    quote:
      '"Using the WhatsApp enquiry option saves me time when picking up vitamins and home health supplies for my parents."',
    author: 'Anil K.',
    context: 'Ahmedabad Resident — Illustrative Demo',
  },
];

export const FAQS = [
  {
    id: 'faq-1',
    question: 'How can I check medicine availability?',
    answer:
      'You can check medicine availability by submitting an enquiry through our online contact form, messaging us on WhatsApp, or calling GreenLeaf Pharmacy directly at +91 98765 43210.',
  },
  {
    id: 'faq-2',
    question: 'Can I submit a prescription?',
    answer:
      'Yes, you can enquire about prescription medicines by sharing your requirements with our pharmacy team. Please note that prescription medicines are dispensed strictly against a valid prescription from a qualified medical practitioner, subject to applicable legal requirements.',
  },
  {
    id: 'faq-3',
    question: 'Do you stock wellness products?',
    answer:
      'Yes, we stock a range of wellness and everyday healthcare products including vitamins, multivitamins, oral rehydration sachets, personal care, baby care, first aid supplies, and home monitoring devices.',
  },
  {
    id: 'faq-4',
    question: 'What are your opening hours?',
    answer:
      'GreenLeaf Pharmacy is open Monday to Saturday from 9:00 AM to 10:00 PM, and on Sunday from 9:00 AM to 2:00 PM.',
  },
  {
    id: 'faq-5',
    question: 'Can I enquire through WhatsApp?',
    answer:
      'Yes, you can click the WhatsApp Enquiry button in the Contact section to message us at +91 98765 43210 regarding product availability and general store enquiries.',
  },
  {
    id: 'faq-6',
    question: 'Do you offer home delivery?',
    answer:
      'Customers are welcome to enquire with our team regarding current product availability and possible local delivery or pickup arrangements, which are confirmed based on location and applicable prescription verification requirements.',
  },
];
