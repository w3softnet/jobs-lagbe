import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BellRing, Bike, BriefcaseBusiness, Building2,
  Car, Check, ChefHat, ChevronDown, Clock3, Eye, FileText, GraduationCap, HardHat, HeartPulse,
  Keyboard, MapPin, Megaphone, Menu, Package, Palette, Scissors, Search, ShieldCheck,
  Mail, Phone, Facebook, Instagram, Linkedin, MessageCircle,
  Shirt, SlidersHorizontal, Sparkles, SprayCan, Store, UsersRound, UtensilsCrossed, Wallet, Wrench, X
} from 'lucide-react';
import './styles.css';
import AdminPanel from './admin.jsx';
import { authApi, profileApi, getToken, setToken } from './api.js';
import { HOME_TUTOR, bdLocations, homeTutorSubjects } from './bdLocations.js';

const people = [
  { name: 'Rafiq Hasan', role: 'Professional Driver', bnRole: 'পেশাদার চালক', years: '8 years', place: 'Dhaka', salary: '৳ 28,000', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80', initials: 'RH', tone: 'avatar-amber', available: true, createdAt: '2026-11-27', skills: ['Safe driving', 'City routes'] },
  { name: 'Tasnim Akter', role: 'Mathematics Teacher', bnRole: 'গণিত শিক্ষক', years: '6 years', place: 'Dhaka', salary: '৳ 42,000', photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80', initials: 'TA', tone: 'avatar-rose', createdAt: '2026-11-26', skills: ['O/A Level', 'Mentoring'] },
  { name: 'Abul Kashem', role: 'Chef / Cook', bnRole: 'শেফ / বাবুর্চি', years: '9 years', place: 'Chattogram', salary: '৳ 35,000', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80', initials: 'AK', tone: 'avatar-sage', createdAt: '2026-11-25', skills: ['Kitchen operations', 'Bangla cuisine'] },
  { name: 'Farhana Islam', role: 'Staff Nurse', bnRole: 'স্টাফ নার্স', years: '5 years', place: 'Dhaka', salary: '৳ 38,000', photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80', initials: 'FI', tone: 'avatar-rose', createdAt: '2026-11-24', skills: ['Patient care', 'ICU support'] },
  { name: 'Jahangir Alam', role: 'Security Guard', bnRole: 'নিরাপত্তা প্রহরী', years: '11 years', place: 'Dhaka', salary: '৳ 22,000', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80', initials: 'JA', tone: 'avatar-amber', createdAt: '2026-11-23', skills: ['Site safety', 'Access control'] },
  { name: 'Sabbir Ahmed', role: 'Delivery Rider', bnRole: 'ডেলিভারি রাইডার', years: '3 years', place: 'Dhaka', salary: '৳ 24,000', photo: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=200&q=80', initials: 'SA', tone: 'avatar-sage', createdAt: '2026-11-22', skills: ['Route planning', 'Bike licence'] },
  { name: 'Nusrat Jahan', role: 'Graphic Designer', bnRole: 'গ্রাফিক ডিজাইনার', years: '4 years', place: 'Dhaka', salary: '৳ 45,000', photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80', initials: 'NJ', tone: 'avatar-rose', createdAt: '2026-11-21', skills: ['Illustrator', 'Brand design'] },
  { name: 'Mizanur Rahman', role: 'Warehouse Supervisor', bnRole: 'গুদাম সুপারভাইজার', years: '7 years', place: 'Chattogram', salary: '৳ 32,000', photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80', initials: 'MR', tone: 'avatar-amber', createdAt: '2026-11-20', skills: ['Inventory', 'Team lead'] },
  { name: 'Shirin Sultana', role: 'Receptionist', bnRole: 'রিসেপশনিস্ট', years: '2 years', place: 'Dhaka', salary: '৳ 20,000', photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80', initials: 'SS', tone: 'avatar-sage', createdAt: '2026-11-19', skills: ['Front desk', 'Customer care'] },
  { name: 'Kamal Hossain', role: 'Electrician', bnRole: 'ইলেকট্রিশিয়ান', years: '10 years', place: 'Dhaka', salary: '৳ 30,000', photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80', initials: 'KH', tone: 'avatar-amber', createdAt: '2026-11-18', skills: ['Wiring', 'Maintenance'] },
  { name: 'Nasrin Akter', role: 'Garment Operator', bnRole: 'গার্মেন্টস অপারেটর', years: '6 years', place: 'Gazipur', salary: '৳ 18,000', photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=200&q=80', initials: 'NA', tone: 'avatar-rose', createdAt: '2026-11-17', skills: ['Sewing', 'Quality check'] },
  { name: 'Imran Chowdhury', role: 'Sales Executive', bnRole: 'সেলস এক্সিকিউটিভ', years: '4 years', place: 'Chattogram', salary: '৳ 34,000', photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80', initials: 'IC', tone: 'avatar-sage', createdAt: '2026-11-16', skills: ['Client relations', 'Retail sales'] }
];

const TWEMOJI = 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/';
const catIcon = (code) => `${TWEMOJI}${code}.svg`;

const allCategories = [
  { name: HOME_TUTOR, bn: 'হোম টিউটর', icon: '🏠', image: '', count: '312 profiles' },
  { name: 'Teacher & Education', bn: 'শিক্ষা', icon: '', image: '', count: '342 profiles' },
  { name: 'Graphic Designer & Editor', bn: 'গ্রাফিক ডিজাইনার', icon: '🎨', image: '', count: '298 profiles' },
  { name: 'Driver & Transport', bn: 'চালক', icon: '🚗', image: '', count: '286 profiles' },
  { name: 'Sales & Marketing', bn: 'বিক্রয় ও বিপণন', icon: '📈', image: '', count: '274 profiles' },
  { name: 'Restaurant, Chef & Kitchen', bn: 'রেস্টুরেন্ট ও শেফ', icon: '‍🍳', image: '', count: '261 profiles' },
  { name: 'Construction & Real Estate', bn: 'নির্মাণ ও রিয়েল এস্টেট', icon: '🏗️', image: '', count: '248 profiles' },
  { name: 'Delivery Man & Courier', bn: 'ডেলিভারি রাইডার', icon: '🛵', image: '', count: '237 profiles' },
  { name: 'Retail Sales Associate', bn: 'খুচরা বিক্রয়', icon: '️', image: '', count: '224 profiles' },
  { name: 'Security Guard & Bouncer', bn: 'নিরাপত্তা প্রহরী', icon: '👮', image: '', count: '212 profiles' },
  { name: 'Warehouse Staff', bn: 'গুদাম কর্মী', icon: '📦', image: '', count: '198 profiles' },
  { name: 'Data Entry & Computer Operator', bn: 'ডেটা এন্ট্রি', icon: '⌨️', image: '', count: '187 profiles' },
  { name: 'Tailor / Garment Worker', bn: 'দর্জি / গার্মেন্টস', icon: '🧵', image: '', count: '176 profiles' },
  { name: 'Nurse / Caregiver', bn: 'নার্স / সেবিকা', icon: '👩‍⚕️', image: '', count: '164 profiles' },
  { name: 'Waiter / Housekeeping', bn: 'ওয়েটার / হাউসকিপিং', icon: '🍽️', image: '', count: '153 profiles' },
  { name: 'Beauty Salon & Spa', bn: 'বিউটি সেলুন', icon: '💅', image: '', count: '142 profiles' },
  { name: 'Electrical & Mechanical', bn: 'ইলেকট্রিক্যাল', icon: '⚡', image: '', count: '131 profiles' },
  { name: 'Technician & Engineer', bn: 'টেকনিশিয়ান', icon: '🔧', image: '', count: '124 profiles' },
  { name: 'Receptionist & Front Desk', bn: 'রিসেপশনিস্ট', icon: '🛎️', image: '', count: '115 profiles' },
  { name: 'IT & Software', bn: 'আইটি ও সফটওয়্যার', icon: '💻', image: '', count: '108 profiles' },
  { name: 'E-commerce & Digital Marketing', bn: 'ই-কমার্স', icon: '🛒', image: '', count: '97 profiles' },
  { name: 'Accounting & Finance', bn: 'অ্যাকাউন্টিং', icon: '💰', image: '', count: '88 profiles' },
  { name: 'Administration & HR', bn: 'প্রশাসন ও এচআর', icon: '📋', image: '', count: '79 profiles' },
  { name: 'Customer Support', bn: 'কাস্টমার সাপোর্ট', icon: '🎧', image: '', count: '71 profiles' },
  { name: 'Hotel & Hospitality', bn: 'হোটেল ও হোসপিটালিটি', icon: '🏨', image: '', count: '63 profiles' },
  { name: 'Manufacturing & Factory', bn: 'ম্যানুফ্যাকচারিং', icon: '🏭', image: '', count: '55 profiles' },
  { name: 'Garments & Textile', bn: 'গার্মেন্টস', icon: '🧶', image: '', count: '48 profiles' },
  { name: 'Other Jobs & Occupations', bn: 'অন্যান্য', icon: '🧰', image: '', count: '120+ categories' }
];

const categoryOptions = allCategories.map(category => category.name);

const categoryIcons = {
  [HOME_TUTOR]: '1f3e0',
  'Teacher & Education': '1f4da',
  'Graphic Designer & Editor': '1f3a8',
  'Driver & Transport': '1f697',
  'Sales & Marketing': '1f4c8',
  'Restaurant, Chef & Kitchen': '1f468-200d-1f373',
  'Construction & Real Estate': '1f3d7',
  'Delivery Man & Courier': '1f6f5',
  'Retail Sales Associate': '1f6cd',
  'Security Guard & Bouncer': '1f46e',
  'Warehouse Staff': '1f4e6',
  'Data Entry & Computer Operator': '2328',
  'Tailor / Garment Worker': '1f9f5',
  'Nurse / Caregiver': '1fa7a',
  'Waiter / Housekeeping': '1f37d',
  'Beauty Salon & Spa': '1f485',
  'Electrical & Mechanical': '26a1',
  'Technician & Engineer': '1f527',
  'Receptionist & Front Desk': '1f6ce',
  'IT & Software': '1f4bb',
  'E-commerce & Digital Marketing': '1f6d2',
  'Accounting & Finance': '1f4b0',
  'Administration & HR': '1f4cb',
  'Customer Support': '1f3a7',
  'Hotel & Hospitality': '1f3e8',
  'Manufacturing & Factory': '1f3ed',
  'Garments & Textile': '1f9f6',
  'Other Jobs & Occupations': '1f52c'
};
const iconFor = (name) => `${TWEMOJI}${categoryIcons[name] || '1f4bc'}.svg`;

const circulars = [
  { company: 'Northstar Hospitality', sector: 'Hospitality', role: 'Restaurant service team', location: 'Gulshan, Dhaka', posted: 'Today', type: 'Full-time', salary: '৳25k–35k', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/marriotthotels.svg', tone: 'mark-purple', featured: true },
  { company: 'Meghna Learning Centre', sector: 'Education', role: 'Primary school teachers', location: 'Uttara, Dhaka', posted: '1 day ago', type: 'Part-time', salary: '৳30k–42k', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/googleclassroom.svg', tone: 'mark-orange' },
  { company: 'Eastern Logistics', sector: 'Transport', role: 'Delivery & route staff', location: 'Chattogram', posted: '2 days ago', type: 'Shift-based', salary: '৳22k–28k', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/dhl.svg', tone: 'mark-green' }
];

const copy = {
  en: {
    navCandidates: 'Find candidates', navCirculars: 'Company circulars', navHow: 'How it works', login: 'Log in', company: 'For companies',
    eyebrow: 'BANGLADESH’S PEOPLE-FIRST TALENT DIRECTORY', heroA: 'Good people.', heroB: 'Great work.', heroText: 'Meet skilled people ready for their next opportunity. Find the right talent, or make your experience visible.', searchPlaceholder: 'Search a profession or skill', searchButton: 'Explore talent', upload: 'Upload your CV', hiring: 'Hiring for your team?', browse: 'Browse candidates',
    proof: 'A growing community, built around real opportunity', accounts: 'Account Creation', profiles: 'Active Candidate Profiles', views: 'Profile Views', companies: 'Registered Companies', metricsNote: 'Illustrative preview figures', today: 'Today', totalAccounts: 'Total account creation', totalProfiles: 'Total active candidate profiles', totalViews: 'Total profile views', totalCompanies: 'Total registered companies',
    clientsEyebrow: 'TRUSTED BY PEOPLE & TEAMS', clientsTitle: 'Names you already know', categoriesEyebrow: 'EXPLORE BY PROFESSION', categoriesTitle: 'Where could your skills take you?', categoriesLink: 'See all categories', candidatesEyebrow: 'READY FOR THEIR NEXT CHAPTER', candidatesTitle: 'Meet the people behind the profiles.', viewProfile: 'View profile', experience: 'experience', expected: 'Expected monthly', verified: 'Profile reviewed',
    circularEyebrow: 'OPPORTUNITIES FROM COMPANIES', circularTitle: 'A fresh start could be one circular away.', allCirculars: 'View circulars', posted: 'Posted', location: 'Location',
    joinEyebrow: 'YOUR NEXT CHAPTER STARTS HERE', joinTitle: 'Bring your experience into view.', joinText: 'Create a profile, share your CV, and help the right people find you.', createProfile: 'Create your profile', employerTitle: 'Hiring for your team?', employerText: 'Reach skilled candidates and publish your company circular.', companyAccount: 'Create company account',
    footerText: 'A place for skills to meet opportunity.', footerBrowse: 'Browse', footerForPeople: 'For people', footerForTeams: 'For companies', footerRights: '© 2026 JobsLagbe. Built for Bangladesh.', footerMenu: 'Menu', footerAbout: 'About Us', footerContact: 'Contact Us', footerPrivacy: 'Privacy Policy', footerTerms: 'Terms and Conditions', footerReach: 'Get in touch', footerWhatsApp: 'WhatsApp: 01343662222',
    actionProfile: 'Build Your Profile / CV', actionPostJob: 'Post a Job',
    salary: 'Salary range', experienceFilter: 'Experience', locationFilter: 'Location', anySalary: 'Any salary', anyExperience: 'Any experience', anyLocation: 'Any location', emptySearch: 'No matching profiles in this sample. Try changing your search.',
    experienceShort: 'Yrs Exp', expectedShort: 'Expected', fullCv: 'Full CV', viewFullCv: 'View Full CV', contactCandidate: 'Contact Candidate', available: 'Available',
    heroSalary: 'Salary', heroExperience: 'Experience', heroLocation: 'Location',
    categoriesNav: 'Categories', circularsNav: 'Circulars', demo: 'Preview data',
    allCatsEyebrow: 'EVERY PROFESSION, ONE PLACE', allCatsTitle: 'All categories', allCatsText: 'Browse the professions people list on JobsLagbe. Choose a category to see the candidates behind it.', allCatsSearch: 'Search a category', allCatsCount: 'categories', allCatsEmpty: 'No category matches that search.', catProfiles: 'profiles', home: 'Home', backHome: 'Back to home', catCtaTitle: 'Don’t see your profession?', catCtaText: 'Create a profile, add your CV, and let companies find you directly.', catCtaButton: 'Upload your CV',
    candidatesEyebrowPage: 'THE WHOLE DIRECTORY', candidatesTitlePage: 'All candidates', candidatesTextPage: 'Search skilled people across Bangladesh. Filter by salary, experience, and location, then open a profile to see the full CV.', candidatesCount: 'candidates', newestFirst: 'Newest first', filterSearch: 'Search a name, skill, or profession', applyFilters: 'Apply filters', resetFilters: 'Reset', previous: 'Previous', next: 'Next', page: 'Page', noCandidates: 'No candidates match these filters. Try a wider salary, experience, or location.',
    htEyebrow: 'HOME TUTOR DIRECTORY', htTitle: 'Find a home tutor', htText: 'Choose your location step by step, then pick the subject you need. We will match tutors near you.', htDivision: 'Division', htDistrict: 'District', htUpazila: 'Upazila / Thana', htSubject: 'Subject', htSelectDivision: 'Select division', htSelectDistrict: 'Select district first', htSelectUpazila: 'Select upazila / thana first', htSelectSubject: 'Select subject', htFind: 'Find tutors', htReset: 'Start over', htAllSelected: 'Your selection', htReady: 'Great! Showing home tutors for this area and subject.', htPickAll: 'Select division, district, upazila/thana and subject to continue.', htResultsNote: 'Demo matches based on your selection.'
  },
  bn: {
    navCandidates: 'প্রার্থী খুঁজুন', navCirculars: 'কোম্পানির সার্কুলার', navHow: 'যেভাবে কাজ করে', login: 'লগ ইন', company: 'কোম্পানির জন্য',
    eyebrow: 'বাংলাদেশের দক্ষ মানুষের ঠিকানা', heroA: 'দক্ষ মানুষ।', heroB: 'সম্ভাবনাময় কাজ।', heroText: 'নতুন সুযোগের জন্য প্রস্তুত দক্ষ মানুষের সঙ্গে পরিচিত হোন। আপনার পছন্দের কর্মী খুঁজুন, অথবা নিজের অভিজ্ঞতা তুলে ধরুন।', searchPlaceholder: 'পেশা বা দক্ষতা খুঁজুন', searchButton: 'প্রার্থী খুঁজুন', upload: 'সিভি আপলোড', hiring: 'আপনার দলে কর্মী দরকার?', browse: 'প্রার্থী দেখুন',
    proof: 'বাস্তব সুযোগকে ঘিরে বেড়ে ওঠা একটি কমিউনিটি', accounts: 'অ্যাকাউন্ট তৈরি', profiles: 'সক্রিয় প্রার্থী প্রোফাইল', views: 'প্রোফাইল দেখা', companies: 'নিবন্ধিত কোম্পানি', metricsNote: 'নমুনা প্রদর্শনী সংখ্যা', today: 'আজ', totalAccounts: 'মোট অ্যাকাউন্ট তৈরি', totalProfiles: 'মোট সক্রিয় প্রার্থী প্রোফাইল', totalViews: 'মোট প্রোফাইল দেখা', totalCompanies: 'মোট নিবন্ধিত কোম্পানি',
    clientsEyebrow: 'মানুষ ও দলের আস্থায়', clientsTitle: 'পরিচিত নামগুলো', categoriesEyebrow: 'পেশা অনুযায়ী খুঁজুন', categoriesTitle: 'আপনার দক্ষতা কোথায় নিয়ে যাবে?', categoriesLink: 'সব বিভাগ দেখুন', candidatesEyebrow: 'নতুন সুযোগের জন্য প্রস্তুত', candidatesTitle: 'প্রোফাইলের আড়ালে থাকা মানুষগুলোকে চিনুন।', viewProfile: 'প্রোফাইল দেখুন', experience: 'বছরের অভিজ্ঞতা', expected: 'প্রত্যাশিত মাসিক বেতন', verified: 'প্রোফাইল পর্যালোচিত',
    circularEyebrow: 'কোম্পানির নতুন সুযোগ', circularTitle: 'নতুন শুরু হতে পারে একটি সার্কুলার থেকেই।', allCirculars: 'সব সার্কুলার', posted: 'প্রকাশিত', location: 'অবস্থান',
    joinEyebrow: 'আপনার পরবর্তী অধ্যায় শুরু হোক', joinTitle: 'আপনার অভিজ্ঞতাকে সবার সামনে আনুন।', joinText: 'প্রোফাইল তৈরি করুন, সিভি দিন, আর সঠিক মানুষকে আপনাকে খুঁজে পেতে সাহায্য করুন।', createProfile: 'প্রোফাইল তৈরি করুন', employerTitle: 'আপনার দলে কর্মী দরকার?', employerText: 'দক্ষ প্রার্থী খুঁজুন এবং আপনার কোম্পানির সার্কুলার প্রকাশ করুন।', companyAccount: 'কোম্পানি অ্যাকাউন্ট খুলুন',
    footerText: 'দক্ষতার সঙ্গে সুযোগের সংযোগ।', footerBrowse: 'খুঁজুন', footerForPeople: 'কর্মীদের জন্য', footerForTeams: 'কোম্পানির জন্য', footerRights: '© ২০২৬ JobsLagbe. বাংলাদেশকে ঘিরে নির্মিত।', footerMenu: 'মেনু', footerAbout: 'আমাদের সম্পর্কে', footerContact: 'যোগাযোগ', footerPrivacy: 'প্রাইভেসি পলিসি', footerTerms: 'শর্তাবলী', footerReach: 'যোগাযোগ করুন', footerWhatsApp: 'হোয়াটসঅ্যাপ: 01343662222',
    actionProfile: 'প্রোফাইল / সিভি তৈরি করুন', actionPostJob: 'চাকরি পোস্ট করুন',
    salary: 'বেতনের সীমা', experienceFilter: 'অভিজ্ঞতা', locationFilter: 'অবস্থান', anySalary: 'যেকোনো বেতন', anyExperience: 'যেকোনো অভিজ্ঞতা', anyLocation: 'যেকোনো স্থান', emptySearch: 'এই নমুনা তালিকায় মেলেনি। অনুসন্ধান বদলে দেখুন।',
    experienceShort: 'বছরের অভিজ্ঞতা', expectedShort: 'প্রত্যাশিত', fullCv: 'সম্পূর্ণ সিভি', viewFullCv: 'সিভি দেখুন', contactCandidate: 'যোগাযোগ করুন', available: 'উপলব্ধ',
    heroSalary: 'বেতন', heroExperience: 'অভিজ্ঞতা', heroLocation: 'অবস্থান',
    categoriesNav: 'বিভাগসমূহ', circularsNav: 'সার্কুলার', demo: 'নমুনা তথ্য',
    allCatsEyebrow: 'সব পেশা, এক জায়গায়', allCatsTitle: 'সব বিভাগ', allCatsText: 'JobsLagbe-এ থাকা পেশাগুলো দেখুন। যেকোনো বিভাগ বেছে নিয়ে সংশ্লিষ্ট প্রার্থী দেখুন।', allCatsSearch: 'বিভাগ খুঁজুন', allCatsCount: 'বিভাগ', allCatsEmpty: 'এই অনুসন্ধানে কোনো বিভাগ মেলেনি।', catProfiles: 'প্রোফাইল', home: 'হোম', backHome: 'হোমে ফিরুন', catCtaTitle: 'আপনার পেশা তালিকায় নেই?', catCtaText: 'প্রোফাইল তৈরি করুন, সিভি যোগ করুন, কোম্পানিগুলো আপনাকে খুঁজে পাবে।', catCtaButton: 'সিভি আপলোড করুন',
    candidatesEyebrowPage: 'সম্পূর্ণ ডিরেক্টরি', candidatesTitlePage: 'সব প্রার্থী', candidatesTextPage: 'বাংলাদেশজুড়ে দক্ষ মানুষ খুঁজুন। বেতন, অভিজ্ঞতা ও অবস্থান দিয়ে ফিল্টার করুন, তারপর সম্পূর্ণ সিভি দেখুন।', candidatesCount: 'প্রার্থী', newestFirst: 'নতুন আগে', filterSearch: 'নাম, দক্ষতা বা পেশা খুঁজুন', applyFilters: 'ফিল্টার করুন', resetFilters: 'রিসেট', previous: 'আগের', next: 'পরের', page: 'পৃষ্ঠা', noCandidates: 'এই ফিল্টারে কোনো প্রার্থী মেলেনি। বেতন, অভিজ্ঞতা বা অবস্থান বদলে দেখুন।',
    htEyebrow: 'হোম টিউটর ডিরেক্টরি', htTitle: 'হোম টিউটর খুঁজুন', htText: 'ধাপে ধাপে আপনার এলাকা বেছে নিন, তারপর প্রয়োজনীয় বিষয়টি নির্বাচন করুন। আপনার কাছের টিউটর খুঁজে দেব।', htDivision: 'বিভাগ', htDistrict: 'জেলা', htUpazila: 'উপজেলা / থানা', htSubject: 'বিষয়', htSelectDivision: 'বিভাগ নির্বাচন করুন', htSelectDistrict: 'প্রথমে জেলা নির্বাচন করুন', htSelectUpazila: 'প্রথমে উপজেলা / থানা নির্বাচন করুন', htSelectSubject: 'বিষয় নির্বাচন করুন', htFind: 'টিউটর খুঁজুন', htReset: 'আবার শুরু', htAllSelected: 'আপনার নির্বাচন', htReady: 'চমৎকার! এই এলাকা ও বিষয়ের হোম টিউটর দেখানো হচ্ছে।', htPickAll: 'চালিয়ে যেতে বিভাগ, জেলা, উপজেলা/থানা ও বিষয় নির্বাচন করুন।', htResultsNote: 'আপনার নির্বাচনের ভিত্তিতে নমুনা ফলাফল।'
  }
};

function Logo({ footer = false }) {
  return <a className={`brand ${footer ? 'brand-footer' : ''}`} href="#/" aria-label="JobsLagbe home"><img src="/assets/jobs-lagbe-wordmark.jpeg" alt="JobsLagbe" /></a>;
}

function Avatar({ person, large = false }) {
  return <div className={`avatar ${person.tone} ${large ? 'avatar-large' : ''}`} aria-hidden="true">{person.photo ? <img src={person.photo} alt="" loading="lazy" /> : <><span>{person.initials}</span><i>{person.name.split(' ').at(-1)?.[0]}</i></>}</div>;
}

function SearchField({ value, onChange, placeholder, label, options }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrapper = useRef(null);

  const q = value.trim().toLowerCase();
  const matches = options.filter(option => !q || option.toLowerCase().includes(q)).slice(0, 8);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (wrapper.current && !wrapper.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  const choose = (option) => {
    onChange(option);
    setOpen(false);
    setActive(-1);
  };

  const onKeyDown = (event) => {
    if (event.key === 'Escape') { setOpen(false); setActive(-1); return; }
    if (!open) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive(current => Math.min(current + 1, matches.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive(current => Math.max(current - 1, 0));
    } else if (event.key === 'Enter' && active >= 0) {
      event.preventDefault();
      choose(matches[active]);
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  };

  return <div className="search-field" ref={wrapper}>
    <label className="hero-search-input">
      <Search size={20} aria-hidden="true" />
      <span className="sr-only">{placeholder}</span>
      <input
        value={value}
        placeholder={placeholder}
        onChange={event => { onChange(event.target.value); setOpen(true); setActive(-1); }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        role="combobox"
        aria-expanded={open}
        aria-controls="search-category-list"
        aria-autocomplete="list"
        aria-label={label}
      />
      <ChevronDown className={`search-field-caret ${open ? 'is-open' : ''}`} size={16} aria-hidden="true" />
    </label>
    {open && matches.length > 0 && <ul className="search-panel" id="search-category-list" role="listbox" aria-label={label}>
      {matches.map((option, i) => <li key={option} role="option" aria-selected={i === active}>
        <button type="button" className={i === active ? 'is-active' : ''} onMouseEnter={() => setActive(i)} onClick={() => choose(option)}>
          <BriefcaseBusiness size={15} aria-hidden="true" /> {option}
        </button>
      </li>)}
    </ul>}
  </div>;
}

function SelectMenu({ label, value, options, onChange, icon }) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef(null);
  const current = options.find(option => option.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (wrapper.current && !wrapper.current.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return <div className="select-menu" ref={wrapper}>
    <button type="button" className="select-trigger" aria-haspopup="listbox" aria-expanded={open} aria-label={label} onClick={() => setOpen(!open)}>
      <span className="select-icon" aria-hidden="true">{icon}</span>
      <span className="select-label">{current.label}</span>
      <ChevronDown className={`select-caret ${open ? 'is-open' : ''}`} size={15} aria-hidden="true" />
    </button>
    {open && <ul className="select-panel" role="listbox" aria-label={label}>
      {options.map(option => <li key={option.value} role="option" aria-selected={option.value === value}>
        <button type="button" onClick={() => { onChange(option.value); setOpen(false); }}>{option.label}</button>
      </li>)}
    </ul>}
  </div>;
}

function SiteHeader({ t, language, setLanguage, page, onAction, onLogin, user }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const link = (hash) => (page === 'home' ? hash : '#/');
  return <header className="site-header">
    <div className="nav-shell">
      <Logo />
      <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-expanded={mobileOpen} aria-label={mobileOpen ? 'Close menu' : 'Open menu'}>{mobileOpen ? <X /> : <Menu />}</button>
      <nav className={`main-nav ${mobileOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
        <a href="#/candidates" onClick={() => setMobileOpen(false)}>{t.navCandidates}</a>
        <a href={link('#circulars')} onClick={() => setMobileOpen(false)}>{t.navCirculars}</a>
        <a href={link('#how-it-works')} onClick={() => setMobileOpen(false)}>{t.navHow}</a>
      </nav>
      <div className="nav-actions">
        <button className="language-toggle" onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')} aria-label="Switch language">{language === 'en' ? 'বাংলা' : 'English'} <ChevronDown size={14} /></button>
        <button className="login-link" onClick={user ? () => { window.location.hash = user.role === 'company' ? '#/company-profile' : '#/profile'; } : onLogin}>{user ? `Hi, ${user.name.split(' ')[0]}` : t.login}</button>
        <button className="button button-small button-outline" onClick={() => onAction('Company registration will be available when accounts are connected.')}>{t.company}</button>
      </div>
    </div>
  </header>;
}

function SiteFooter({ t, language, setLanguage, page, onAction, uploadCv }) {
  const link = (hash) => (page === 'home' ? hash : '#/');
  return <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><div className="footer-lockup"><img className="brand-mark" src="/assets/jobs-lagbe-mark.jpeg" alt="" aria-hidden="true" /><Logo footer /></div><p>{t.footerText}</p><span className="footer-location"><MapPin size={14} /> Bangladesh</span></div><div className="footer-column"><strong>{t.footerMenu}</strong><a href={link('#about')}>{t.footerAbout}</a><a href={link('#contact')}>{t.footerContact}</a><a href="#/privacy">{t.footerPrivacy}</a><a href="#/terms">{t.footerTerms}</a></div><div className="footer-column footer-contact"><strong>{t.footerReach}</strong><a href="mailto:jobslagbebd@gmail.com"><Mail size={15} /> jobslagbebd@gmail.com</a><a href="tel:+8801343662222"><Phone size={15} /> 01343662222</a><a href="https://wa.me/8801343662222" target="_blank" rel="noopener noreferrer"><MessageCircle size={15} /> {t.footerWhatsApp}</a><div className="footer-social"><a href="https://www.facebook.com/share/1F2kRoHAoS/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={16} /></a><a href="https://www.instagram.com/jobslagbe?cnvx=MTNiZ2tzZmFvOXF1NQ==" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={16} /></a><a href="https://www.linkedin.com/company/jobslagbe/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a></div></div><div className="footer-locale"><button onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}>{language === 'en' ? 'বাংলা' : 'English'} <ChevronDown size={14} /></button></div></div><div className="footer-bottom"><span>© 2027 <a href="https://jobslagbe.com" target="_blank" rel="noopener noreferrer">Jobs Lagbe</a> All Rights Reserved. Founded by <a href="#/about">Waseq Emam</a>. | Design &amp; develop by <a href="https://w3softnet.com" target="_blank" rel="noopener noreferrer">W3 SOFT NET</a> · <a href="#/admin">Admin</a></span></div></footer>;
}

function FloatingBar({ t, onAction, uploadCv }) {
  return <nav className="floating-actions" aria-label="Quick actions"><button className="float-upload" onClick={uploadCv}><span className="upload-icon"><FileText size={17} /></span>{t.actionProfile}<ArrowUpRight className="float-arrow" size={15} /></button><button className="float-circular" onClick={() => onAction('Company registration will be available when accounts are connected.')}>{t.actionPostJob}</button></nav>;
}

function CandidateCard({ person, t, onProfile }) {
  const role = t === copy.bn ? person.bnRole : person.role;
  return <article className={`candidate-card ${person.available ? 'is-available' : ''}`}>
    <div className="candidate-card-top">
      <div className="candidate-card-copy">
        <h3>{person.name}</h3>
        <p className="candidate-card-role">{role}</p>
        <div className="candidate-card-meta">
          <span><Clock3 size={15} /> {person.years} {t.experienceShort}</span>
          <i className="meta-divider" aria-hidden="true"></i>
          <span>{person.available ? `${t.expectedShort} ` : ''}<strong>{person.salary}</strong></span>
        </div>
        <div className="candidate-card-location"><MapPin size={15} /> {person.place}, Bangladesh</div>
      </div>
      <div className="candidate-avatar-wrap">
        <Avatar person={person} />
        {person.available && <span className="available-pill">{t.available}</span>}
      </div>
    </div>
    <div className="candidate-card-actions">
      <button className="cv-button" onClick={() => onProfile(person)}>{person.available ? t.viewFullCv : t.fullCv}</button>
      {person.available && <button className="contact-button" onClick={() => onProfile(person)}>{t.contactCandidate}</button>}
    </div>
  </article>;
}

function HomePage({ t, language, query, setQuery, salary, setSalary, experience, setExperience, location, setLocation, division, setDivision, district, setDistrict, upazila, setUpazila, subject, setSubject, visiblePeople, searched, setSearched, submitSearch, onProfile, onAction, uploadCv }) {
  const isTutor = query === HOME_TUTOR;
  const divisions = Object.keys(bdLocations);
  const districts = division ? Object.keys(bdLocations[division]) : [];
  const upazilas = division && district ? bdLocations[division][district] || [] : [];
  const subjects = homeTutorSubjects.map(item => (language === 'bn' ? item.bn : item.en));
  const setDivisionSafe = (value) => { setDivision(value); setDistrict(''); setUpazila(''); };
  const setDistrictSafe = (value) => { setDistrict(value); setUpazila(''); };
  const pick = (label, value, options, onChange, icon, disabledLabel) => (
    <SelectMenu label={label} value={value} onChange={onChange} icon={icon} options={[{ value: '', label: options.length ? label : disabledLabel }, ...options.map(option => ({ value: option, label: option }))]} />
  );

  const logosA = [
    { name: 'Google', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/google.svg' },
    { name: 'Microsoft', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/microsoft.svg' },
    { name: 'Apple', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/apple.svg' },
    { name: 'Amazon', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/amazon.svg' },
    { name: 'Meta', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/meta.svg' },
    { name: 'Netflix', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/netflix.svg' },
    { name: 'Spotify', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/spotify.svg' },
    { name: 'Airbnb', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/airbnb.svg' },
  ];
  const logosB = [
    { name: 'Slack', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/slack.svg' },
    { name: 'Shopify', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/shopify.svg' },
    { name: 'Uber', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/uber.svg' },
    { name: 'Stripe', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/stripe.svg' },
    { name: 'GitHub', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/github.svg' },
    { name: 'Figma', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/figma.svg' },
    { name: 'Dropbox', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/dropbox.svg' },
    { name: 'LinkedIn', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/linkedin.svg' },
  ];
  const logosC = [
    { name: 'Adobe', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/adobe.svg' },
    { name: 'Notion', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/notion.svg' },
    { name: 'Zoom', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/zoom.svg' },
    { name: 'Atlassian', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/atlassian.svg' },
    { name: 'Salesforce', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/salesforce.svg' },
    { name: 'PayPal', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/paypal.svg' },
    { name: 'YouTube', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/youtube.svg' },
    { name: 'Discord', src: 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/discord.svg' },
  ];

  const row = (logos, dir, key) => (
    <div className={`logo-marquee ${dir}`} key={key} aria-hidden="true">
      <div className="logo-track">
        {[...logos, ...logos].map((logo, i) => (
          <span className="logo-pill" key={`${key}-${logo.name}-${i}`}>
            <img src={logo.src} alt="" loading="lazy" width="22" height="22" />
            <span>{logo.name}</span>
          </span>
        ))}
      </div>
    </div>
  );

  return <main id="main" tabIndex="-1">
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-shell">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark"></span>{t.eyebrow}</p>
          <h1 id="hero-title"><span className="hero-line hero-line-one">{t.heroA}</span><em className="hero-line hero-line-two">{t.heroB}</em></h1>
          <p className="hero-description">{t.heroText}</p>
          <form className={`hero-search ${isTutor ? 'is-tutor' : ''}`} onSubmit={submitSearch} role="search">
            <SearchField value={query} onChange={setQuery} placeholder={t.searchPlaceholder} label={t.searchPlaceholder} options={categoryOptions} />
            {isTutor ? <>
              <span className="search-divider" aria-hidden="true"></span>
              {pick(t.htDivision, division, divisions, setDivisionSafe, <MapPin size={18} />, t.htSelectDivision)}
              <span className="search-divider" aria-hidden="true"></span>
              {pick(t.htDistrict, district, districts, setDistrictSafe, <MapPin size={18} />, t.htSelectDistrict)}
              <span className="search-divider" aria-hidden="true"></span>
              {pick(t.htUpazila, upazila, upazilas, setUpazila, <MapPin size={18} />, t.htSelectUpazila)}
              <span className="search-divider" aria-hidden="true"></span>
              {pick(t.htSubject, subject, subjects, setSubject, <GraduationCap size={18} />, t.htSelectSubject)}
            </> : <>
              <span className="search-divider" aria-hidden="true"></span>
              <SelectMenu label={t.experienceFilter} value={experience} onChange={setExperience} icon={<BriefcaseBusiness size={18} />} options={[{ value: '', label: t.heroExperience }, { value: '0-2', label: '0–2 yrs' }, { value: '3-5', label: '3–5 yrs' }, { value: '6+', label: '6+ yrs' }]} />
              <span className="search-divider" aria-hidden="true"></span>
              <SelectMenu label={t.salary} value={salary} onChange={setSalary} icon={<Wallet size={18} />} options={[{ value: '', label: t.heroSalary }, { value: '0-30', label: '৳0–30k' }, { value: '30-50', label: '৳30–50k' }, { value: '50+', label: '৳50k+' }]} />
              <span className="search-divider" aria-hidden="true"></span>
              <SelectMenu label={t.locationFilter} value={location} onChange={setLocation} icon={<MapPin size={18} />} options={[{ value: '', label: t.heroLocation }, { value: 'Dhaka', label: 'Dhaka' }, { value: 'Chattogram', label: 'Chattogram' }]} />
            </>}
            <button type="submit" className="hero-search-submit">{t.searchButton} <ArrowRight size={17} /></button>
          </form>
        </div>
      </div>
      <div className="hero-bottom-accent"></div>
    </section>

    <section className="client-section" aria-labelledby="metrics-title">
      <div className="metrics-shell">
        <h2 id="metrics-title" className="sr-only">{t.proof}</h2>
        <div className="metrics-panel">
          <article className="metric-card">
            <span className="metric-icon"><FileText size={22} aria-hidden="true" /></span>
            <p className="metric-title">{t.accounts}</p>
            <p className="metric-value">482</p>
            <p className="metric-caption">{t.totalAccounts}</p>
          </article>
          <article className="metric-card">
            <span className="metric-icon is-lilac"><UsersRound size={22} aria-hidden="true" /></span>
            <p className="metric-title">{t.profiles}</p>
            <p className="metric-value">736</p>
            <p className="metric-caption">{t.totalProfiles}</p>
          </article>
          <article className="metric-card">
            <span className="metric-icon"><Eye size={22} aria-hidden="true" /></span>
            <p className="metric-title">{t.views}</p>
            <p className="metric-value">915</p>
            <p className="metric-caption">{t.totalViews}</p>
          </article>
          <article className="metric-card">
            <span className="metric-icon is-lilac"><Building2 size={22} aria-hidden="true" /></span>
            <p className="metric-title">{t.companies}</p>
            <p className="metric-value">268</p>
            <p className="metric-caption">{t.totalCompanies}</p>
          </article>
        </div>
      </div>

    </section>

    <section className="category-section" id="categories">
      <div className="section-shell"><div className="section-heading"><div><span className="section-kicker">{t.categoriesEyebrow}</span><h2>{t.categoriesTitle}</h2></div></div>
        <div className="cat-tile-grid">{allCategories.map((category, i) => {
          const isTutor = category.name === HOME_TUTOR;
          return <a href={isTutor ? '#/home-tutor' : '#candidates'} onClick={() => { if (!isTutor) { setQuery(category.name.split(' ')[0]); setSearched(true); } }} className={`cat-tile ${i < 6 ? 'cat-tile-lg' : ''}`} key={category.name}><span className="cat-tile-icon"><img src={iconFor(category.name)} alt="" loading="lazy" /></span><span className="cat-tile-text"><span className="cat-tile-name">{language === 'bn' ? category.bn : category.name}</span><span className="cat-tile-count">{category.count}</span></span>{i < 6 && <span className="cat-tile-go" aria-hidden="true"><ArrowUpRight size={15} /></span>}</a>;
        })}</div>
      </div>
    </section>

    <section className="candidates-section" id="candidates">
      <div className="section-shell candidates-shell"><div className="section-heading"><div><span className="section-kicker">{t.candidatesEyebrow}</span><h2>{t.candidatesTitle}</h2></div><a href="#/candidates" className="underlined-link">{t.browse} <ArrowUpRight size={16} /></a></div>
        <div className="results-top"><span><b>{searched ? visiblePeople.length : '2,180'}</b> {language === 'bn' ? 'টি নমুনা প্রোফাইল' : 'profiles in the directory'} <small className="preview-data-note">· {t.demo}</small></span><span className="sort-label"><ArrowDown size={14} /> Newest profiles first</span></div>
        {visiblePeople.length ? <div className="candidate-grid">{visiblePeople.map(person => <CandidateCard key={person.name} person={person} t={t} onProfile={onProfile} />)}</div> : <div className="empty-state"><Search size={24} /><strong>{t.emptySearch}</strong><button className="text-action" onClick={() => { setQuery(''); setSalary(''); setExperience(''); setLocation(''); }}>{language === 'bn' ? 'ফিল্টার মুছুন' : 'Clear filters'} <X size={15} /></button></div>}
      </div>
    </section>

    <section className="circulars-section" id="circulars">
      <div className="section-shell">
        <div className="section-heading">
          <div><span className="section-kicker">{t.circularEyebrow}</span><h2>{t.circularTitle}</h2></div>
          <a href="#circulars" className="underlined-link">{t.allCirculars} <ArrowUpRight size={16} /></a>
        </div>
        <div className="circular-stats">
          <article className="circular-stat">
            <span className="circular-stat-icon"><Megaphone size={20} aria-hidden="true" /></span>
            <p className="circular-stat-label">Total circulars</p>
            <p className="circular-stat-value">1,284</p>
            <p className="circular-stat-note">Published since launch</p>
          </article>
          <article className="circular-stat">
            <span className="circular-stat-icon is-lilac"><Clock3 size={20} aria-hidden="true" /></span>
            <p className="circular-stat-label">Live circulars</p>
            <p className="circular-stat-value">342</p>
            <p className="circular-stat-note">Open for applications now</p>
          </article>
          <article className="circular-stat">
            <span className="circular-stat-icon"><Building2 size={20} aria-hidden="true" /></span>
            <p className="circular-stat-label">Hiring companies</p>
            <p className="circular-stat-value">126</p>
            <p className="circular-stat-note">Registered employers</p>
          </article>
          <article className="circular-stat">
            <span className="circular-stat-icon is-lilac"><Sparkles size={20} aria-hidden="true" /></span>
            <p className="circular-stat-label">New this week</p>
            <p className="circular-stat-value">58</p>
            <p className="circular-stat-note">Fresh circulars added</p>
          </article>
        </div>
        <div className="circular-search-block">
          <div className="circular-search-intro">
            <span className="circular-search-kicker">FIND A CIRCULAR</span>
            <p>Pick a category. For Home Tutor, also choose division, district, thana and subject.</p>
          </div>
          <CategorySearch t={t} language={language} mode="circular" onAction={onAction} />
        </div>
        <div className="package-note" id="circular-packages"><div><span className="package-mark"><Megaphone size={18} /></span><span><b>Post your next circular</b><small>Reach active candidates across Bangladesh. Live for 30 days.</small></span></div><span className="package-price"><b>৳100</b> Standard <span className="package-divider">/</span> <b>৳500</b> <span className="featured-word">Top / Featured</span></span><button className="button button-dark" onClick={() => onAction('Company registration will be available when accounts are connected.')}>Add a circular <ArrowRight size={16} /></button></div>
      </div>
    </section>

    <section className="join-section" id="how-it-works"><div className="join-shell"><div className="join-copy"><span className="section-kicker">{t.joinEyebrow}</span><h2>{t.joinTitle}</h2><p>{t.joinText}</p><button className="button button-white" onClick={uploadCv}>{t.createProfile} <ArrowRight size={17} /></button></div><div className="join-divider"></div><div className="join-company"><span className="join-symbol"><BriefcaseBusiness size={19} /></span><h3>{t.employerTitle}</h3><p>{t.employerText}</p><button className="join-company-link" onClick={() => onAction('Company registration will be available when accounts are connected.')}>{t.companyAccount} <ArrowUpRight size={16} /></button></div><span className="join-ornament ornament-a"></span><span className="join-ornament ornament-b"></span></div></section>

    <section className="trusted-section" aria-labelledby="clients-title">
      <div className="section-shell trusted-head">
        <span className="section-kicker">{t.clientsEyebrow}</span>
        <h2 id="clients-title">{t.clientsTitle}</h2>
      </div>
      <div className="logo-marquees">
        {row(logosA, 'to-left', 'a')}
        {row(logosB, 'to-right', 'b')}
        {row(logosC, 'to-left', 'c')}
      </div>
    </section>
  </main>;
}

function CategoriesPage({ t, language, search, setSearch, uploadCv }) {
  const list = allCategories.filter(category => {
    const q = search.trim().toLowerCase();
    return !q || `${category.name} ${category.bn}`.toLowerCase().includes(q);
  });

  return <main id="main" tabIndex="-1">
    <section className="page-hero" aria-labelledby="categories-title">
      <div className="section-shell">
        <nav className="breadcrumb" aria-label="Breadcrumb"><a href="#/">{t.home}</a><span aria-hidden="true">/</span><span aria-current="page">{t.categoriesNav}</span></nav>
        <span className="section-kicker">{t.allCatsEyebrow}</span>
        <h1 id="categories-title">{t.allCatsTitle}</h1>
        <p className="page-hero-text">{t.allCatsText}</p>
        <label className="category-search"><Search size={19} /><span className="sr-only">{t.allCatsSearch}</span><input value={search} onChange={event => setSearch(event.target.value)} placeholder={t.allCatsSearch} /></label>
      </div>
    </section>

    <section className="directory-section" aria-label="Category directory">
      <div className="section-shell">
        <div className="directory-top"><span><b>{list.length}</b> {t.allCatsCount}</span><a href="#/" className="underlined-link"><ArrowLeft size={15} /> {t.backHome}</a></div>
        {list.length ? <div className="directory-grid">{list.map(({ name, bn, count }) => <a className="directory-card" key={name} href={name === HOME_TUTOR ? '#/home-tutor' : `#/candidates?q=${encodeURIComponent(name.split(' ')[0])}`}><span className="directory-icon" aria-hidden="true">{name === HOME_TUTOR ? <GraduationCap size={22} /> : <BriefcaseBusiness size={22} />}</span><span className="directory-copy"><b>{language === 'bn' ? bn : name}</b><small>{count} {t.catProfiles}</small></span><ArrowUpRight className="directory-arrow" size={17} /></a>)}</div> : <div className="empty-state"><Search size={24} /><strong>{t.allCatsEmpty}</strong><button className="text-action" onClick={() => setSearch('')}>{language === 'bn' ? 'অনুসন্ধান মুছুন' : 'Clear search'} <X size={15} /></button></div>}
      </div>
    </section>

    <section className="cat-cta"><div className="cat-cta-shell"><div><h2>{t.catCtaTitle}</h2><p>{t.catCtaText}</p></div><button className="button button-primary" onClick={uploadCv}>{t.catCtaButton} <ArrowRight size={17} /></button></div></section>
  </main>;
}

const PER_PAGE = 6;
const MAX_SALARY = 150000;

const EXPERIENCE_LEVELS = [
  { key: 'fresher', label: 'Fresher', bn: 'ফ্রেশার', test: (y) => y <= 1 },
  { key: '1-3', label: '1-3 years', bn: '১-৩ বছর', test: (y) => y >= 1 && y <= 3 },
  { key: '3-5', label: '3-5 years', bn: '৩-৫ বছর', test: (y) => y >= 3 && y <= 5 },
  { key: '5+', label: '5+ years', bn: '৫+ বছর', test: (y) => y >= 5 }
];

const divisionOfPlace = (place) => Object.keys(bdLocations).find(division => Object.keys(bdLocations[division]).includes(place)) || place;

function CandidateFilters({ t, language, initialQuery, onProfile, onCategoryChange }) {
  const [q, setQ] = useState('');
  const [salaryMin, setSalaryMin] = useState(0);
  const [salaryMax, setSalaryMax] = useState(MAX_SALARY);
  const [levels, setLevels] = useState([]);
  const [locations, setLocations] = useState([]);
  const [division, setDivision] = useState('');
  const [district, setDistrict] = useState('');
  const [upazila, setUpazila] = useState('');
  const [subject, setSubject] = useState('');
  const [applied, setApplied] = useState({ q: '', salaryMin: 0, salaryMax: MAX_SALARY, levels: [], locations: [], division: '', district: '', upazila: '', subject: '' });
  const [page, setPage] = useState(0);
  const [openTutor, setOpenTutor] = useState(initialQuery === HOME_TUTOR);

  const isTutor = openTutor;
  const divisions = Object.keys(bdLocations);
  const districts = division ? Object.keys(bdLocations[division]) : [];
  const upazilas = division && district ? bdLocations[division][district] || [] : [];
  const subjects = homeTutorSubjects.map(item => (language === 'bn' ? item.bn : item.en));

  const toggle = (list, setList, value) => setList(list.includes(value) ? list.filter(v => v !== value) : [...list, value]);

  const apply = () => {
    setApplied({ q, salaryMin, salaryMax, levels, locations, division: isTutor ? division : '', district: isTutor ? district : '', upazila: isTutor ? upazila : '', subject: isTutor ? subject : '' });
    setPage(0);
    onCategoryChange?.(isTutor ? HOME_TUTOR : '');
    document.getElementById('candidate-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const clearAll = () => {
    setQ(''); setSalaryMin(0); setSalaryMax(MAX_SALARY); setLevels([]); setLocations([]);
    setDivision(''); setDistrict(''); setUpazila(''); setSubject(''); setOpenTutor(false);
    setApplied({ q: '', salaryMin: 0, salaryMax: MAX_SALARY, levels: [], locations: [], division: '', district: '', upazila: '', subject: '' });
    setPage(0);
    onCategoryChange?.('');
  };

  const results = useMemo(() => {
    const query = applied.q.trim().toLowerCase();
    if (applied.subject && applied.upazila) {
      const subjectLabel = subjectLabelOf(applied.subject, language);
      const role = `${subjectLabel} ${language === 'bn' ? 'হোম টিউটর' : 'Home Tutor'}`;
      return people.slice(0, 6).map(base => ({ ...base, role, bnRole: `${subjectLabel} হোম টিউটর`, place: applied.upazila, skills: [subjectLabel, division] }));
    }
    return people.filter(person => {
      const matchQ = !query || `${person.name} ${person.role} ${person.bnRole} ${person.skills.join(' ')}`.toLowerCase().includes(query);
      const years = Number.parseInt(person.years, 10);
      const amount = Number(person.salary.replace(/[^0-9]/g, ''));
      const matchSalary = amount >= applied.salaryMin && amount <= applied.salaryMax;
      const matchLevel = !applied.levels.length || applied.levels.some(key => EXPERIENCE_LEVELS.find(level => level.key === key)?.test(years));
      const matchLoc = !applied.locations.length || applied.locations.includes(divisionOfPlace(person.place));
      return matchQ && matchSalary && matchLevel && matchLoc;
    });
    return list;
  }, [applied, language]);

  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const shown = results.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);
  const activeCount = [applied.q, applied.levels.length, applied.locations.length, applied.subject, applied.division].filter(Boolean).length;

  return <div className="cand-layout">
    <aside className="cand-filters" aria-label="Candidate filters">
      <label className="cand-search"><Search size={18} /><span className="sr-only">{t.filterSearch}</span><input value={q} onChange={event => setQ(event.target.value)} placeholder={t.filterSearch} onKeyDown={event => { if (event.key === 'Enter') apply(); }} /></label>

      <div className="cand-group-head"><SlidersHorizontal size={16} /><span>{language === 'bn' ? 'কুইক ফিল্টার' : 'Quick Filter'}</span><ChevronDown size={16} /></div>

      <div className="cand-section">
        <h3>{t.salary}</h3>
        <div className="cand-range-labels"><span>৳{(salaryMin / 1000).toFixed(0)}k</span><span>{salaryMax >= MAX_SALARY ? '৳150k+' : `৳${(salaryMax / 1000).toFixed(0)}k`}</span></div>
        <div className="cand-range">
          <input type="range" min="0" max={MAX_SALARY} step="5000" value={salaryMin} onChange={event => setSalaryMin(Math.min(Number(event.target.value), salaryMax - 5000))} aria-label="Minimum salary" />
          <input type="range" min="0" max={MAX_SALARY} step="5000" value={salaryMax} onChange={event => setSalaryMax(Math.max(Number(event.target.value), salaryMin + 5000))} aria-label="Maximum salary" />
        </div>
      </div>

      <div className="cand-section">
        <h3>{language === 'bn' ? 'অভিজ্ঞতার স্তর' : 'Experience level'}</h3>
        <div className="cand-checks">
          {EXPERIENCE_LEVELS.map(level => <label key={level.key} className="cand-check"><input type="checkbox" checked={levels.includes(level.key)} onChange={() => toggle(levels, setLevels, level.key)} /><span>{language === 'bn' ? level.bn : level.label}</span></label>)}
        </div>
      </div>

      <div className="cand-section">
        <div className="cand-section-head"><h3>{t.locationFilter}</h3><ChevronDown size={16} /></div>
        {isTutor ? <div className="cand-tutor-loc">
          <SelectMenu label={t.htDivision} value={division} onChange={(v) => { setDivision(v); setDistrict(''); setUpazila(''); }} icon={<MapPin size={16} />} options={[{ value: '', label: t.htSelectDivision }, ...divisions.map(v => ({ value: v, label: v }))]} />
          <SelectMenu label={t.htDistrict} value={district} onChange={(v) => { setDistrict(v); setUpazila(''); }} icon={<MapPin size={16} />} options={[{ value: '', label: districts.length ? t.htSelectDistrict : t.htSelectDistrict }, ...districts.map(v => ({ value: v, label: v }))]} />
          <SelectMenu label={t.htUpazila} value={upazila} onChange={setUpazila} icon={<MapPin size={16} />} options={[{ value: '', label: t.htSelectUpazila }, ...upazilas.map(v => ({ value: v, label: v }))]} />
          <SelectMenu label={t.htSubject} value={subject} onChange={setSubject} icon={<GraduationCap size={16} />} options={[{ value: '', label: t.htSelectSubject }, ...subjects.map(v => ({ value: v, label: v }))]} />
        </div> : <div className="cand-checks">
          {divisions.map(divisionName => <label key={divisionName} className="cand-check"><input type="checkbox" checked={locations.includes(divisionName)} onChange={() => toggle(locations, setLocations, divisionName)} /><span>{divisionName}</span></label>)}
        </div>}
      </div>

      <label className="cand-tutor-toggle"><input type="checkbox" checked={openTutor} onChange={event => setOpenTutor(event.target.checked)} /><span>{language === 'bn' ? 'হোম টিউটর ফিল্টার (বিভাগ–জেলা–থানা + বিষয়)' : 'Home Tutor filter (division–district–thana + subject)'}</span></label>

      <div className="cand-actions">
        <button type="button" className="cand-clear" onClick={clearAll}>{language === 'bn' ? 'সব মুছুন' : 'Clear All'} <X size={14} /></button>
        <button type="button" className="button button-dark" onClick={apply}>{t.applyFilters}</button>
      </div>
    </aside>

    <div className="cand-results" id="candidate-results">
      <div className="directory-top">
        <span><b>{results.length}</b> {t.candidatesCount}{activeCount ? ` · ${activeCount} ${language === 'bn' ? 'ফিল্টার' : 'filters'}` : ''}</span>
        <span className="sort-label"><ArrowDown size={14} /> {t.newestFirst}</span>
      </div>
      {shown.length
        ? <div className="candidate-grid">{shown.map(person => <CandidateCard key={person.name + person.place} person={person} t={t} onProfile={onProfile} />)}</div>
        : <div className="empty-state"><Search size={24} /><strong>{t.noCandidates}</strong><button type="button" className="text-action" onClick={clearAll}>{language === 'bn' ? 'ফিল্টার মুছুন' : 'Clear filters'} <X size={15} /></button></div>}
      {pages > 1 && <div className="pagination">
        <button type="button" className="page-step" disabled={page === 0} onClick={() => setPage(p => Math.max(0, p - 1))}>{t.previous}</button>
        <div className="page-numbers">{Array.from({ length: pages }).map((_, i) => <button type="button" key={i} className={`page-number ${i === page ? 'is-current' : ''}`} onClick={() => setPage(i)}>{i + 1}</button>)}</div>
        <button type="button" className="page-step" disabled={page === pages - 1} onClick={() => setPage(p => Math.min(pages - 1, p + 1))}>{t.next}</button>
      </div>}
    </div>
  </div>;
}

function CandidatesPage({ t, language, initialQuery, filterKey, onProfile, uploadCv }) {
  return <main id="main" tabIndex="-1">
    <section className="page-hero" aria-labelledby="candidates-title">
      <div className="section-shell">
        <nav className="breadcrumb" aria-label="Breadcrumb"><a href="#/">{t.home}</a><span aria-hidden="true">/</span><span aria-current="page">{t.navCandidates}</span></nav>
        <span className="section-kicker">{t.candidatesEyebrowPage}</span>
        <h1 id="candidates-title">{t.candidatesTitlePage}</h1>
        <p className="page-hero-text">{t.candidatesTextPage}</p>
      </div>
    </section>

    <section className="directory-section" aria-label="Candidate directory">
      <div className="section-shell">
        <CandidateFilters t={t} language={language} initialQuery={initialQuery} onProfile={onProfile} />
        <div className="candidate-page-cta"><p>{t.catCtaTitle}</p><button className="button button-primary" onClick={uploadCv}>{t.catCtaButton} <ArrowRight size={17} /></button></div>
      </div>
    </section>
  </main>;
}

function subjectLabelOf(value, language) {
  const found = homeTutorSubjects.find(item => item.en === value || item.bn === value);
  return found ? (language === 'bn' ? found.bn : found.en) : value;
}

const TYPE_OPTIONS = [
  { value: '', label: 'Type' },
  { value: 'Full-time', label: 'Full-time' },
  { value: 'Part-time', label: 'Part-time' },
  { value: 'Shift-based', label: 'Shift-based' }
];
const LOCATION_OPTIONS = [
  { value: '', label: 'Location' },
  { value: 'Dhaka', label: 'Dhaka' },
  { value: 'Chattogram', label: 'Chattogram' },
  { value: 'Gazipur', label: 'Gazipur' }
];

function CategorySearch({ t, language, mode = 'people', defaultCategory = '', onProfile, onAction }) {
  const [category, setCategory] = useState(defaultCategory);
  const [type, setType] = useState('');
  const [loc, setLoc] = useState('');
  const [division, setDivision] = useState('');
  const [district, setDistrict] = useState('');
  const [upazila, setUpazila] = useState('');
  const [subject, setSubject] = useState('');

  const isTutor = category === HOME_TUTOR;
  const divisions = Object.keys(bdLocations);
  const districts = division ? Object.keys(bdLocations[division]) : [];
  const upazilas = division && district ? bdLocations[division][district] || [] : [];
  const subjects = homeTutorSubjects.map(item => (language === 'bn' ? item.bn : item.en));
  const subjectLabel = (value) => subjectLabelOf(value, language);
  const resultsId = mode === 'circular' ? 'cs-circular-results' : 'cs-people-results';

  const setDivisionSafe = (value) => { setDivision(value); setDistrict(''); setUpazila(''); };
  const setDistrictSafe = (value) => { setDistrict(value); setUpazila(''); };
  const reset = () => { setCategory(''); setType(''); setLoc(''); setDivision(''); setDistrict(''); setUpazila(''); setSubject(''); };

  const tutorReady = isTutor && division && district && upazila && subject;
  const genericReady = !isTutor && category;
  const complete = isTutor ? tutorReady : genericReady;

  // People results
  const peopleResults = useMemo(() => {
    if (mode !== 'people' || !complete) return [];
    if (isTutor) {
      const role = `${subjectLabel(subject)} Home Tutor`;
      return people.slice(0, 4).map((base, i) => ({ ...base, role, bnRole: `${subjectLabel(subject)} হোম টিউটর`, place: upazila, skills: [subjectLabel(subject), 'Home visit', division] }).filter((_, i) => i < 4));
    }
    const key = category.split(' ')[0].toLowerCase();
    return people.filter(person => {
      const matchCat = `${person.role} ${person.bnRole} ${person.skills.join(' ')}`.toLowerCase().includes(key);
      const matchLoc = !loc || person.place === loc;
      const years = Number.parseInt(person.years, 10);
      const matchType = !type || (type === 'Part-time' ? years <= 3 : true);
      return matchCat && matchLoc && matchType;
    });
  }, [mode, complete, isTutor, subject, upazila, division, category, loc, type, language]);

  // Circular results
  const circularResults = useMemo(() => {
    if (mode !== 'circular' || !complete) return [];
    if (isTutor) {
      return circulars.slice(0, 3).map((item, i) => ({ ...item, role: `${subjectLabel(subject)} Home Tutor`, location: `${upazila}, ${district}`, sector: HOME_TUTOR, subject: subjectLabel(subject) }));
    }
    const key = category.split(' ')[0].toLowerCase();
    return circulars.filter(item => {
      const matchCat = `${item.sector} ${item.role}`.toLowerCase().includes(key);
      const matchType = !type || item.type === type;
      const matchLoc = !loc || item.location.includes(loc);
      return matchCat && matchType && matchLoc;
    });
  }, [mode, complete, isTutor, subject, upazila, district, category, loc, type, language]);

  const pick = (label, value, options, onChange, icon, disabledLabel) => (
    <SelectMenu
      label={label}
      value={value}
      onChange={onChange}
      icon={icon}
      options={[{ value: '', label: options.length ? label : disabledLabel }, ...options.map(option => ({ value: option, label: option }))]}
    />
  );

  return <>
    <div className="ht-filter-card">
      <div className={`ht-steps ${isTutor ? 'is-tutor' : ''}`}>
        <div className="ht-step">
          <span className="ht-step-index">1</span>
          <span className="ht-step-label">{language === 'bn' ? 'ক্যাটাগরি' : 'Category'}</span>
          <SelectMenu label="Category" value={category} onChange={(value) => { setCategory(value); }} icon={<BriefcaseBusiness size={17} />} options={[{ value: '', label: language === 'bn' ? 'ক্যাটাগরি' : 'Category' }, ...allCategories.map(c => ({ value: c.name, label: language === 'bn' ? c.bn : c.name }))]} />
        </div>
        {isTutor ? <>
          <div className="ht-step">
            <span className="ht-step-index">2</span>
            <span className="ht-step-label">{t.htDivision}</span>
            {pick(t.htDivision, division, divisions, setDivisionSafe, <MapPin size={17} />, t.htSelectDivision)}
          </div>
          <div className={`ht-step ${!division ? 'is-disabled' : ''}`}>
            <span className="ht-step-index">3</span>
            <span className="ht-step-label">{t.htDistrict}</span>
            {pick(t.htDistrict, district, districts, setDistrictSafe, <MapPin size={17} />, t.htSelectDistrict)}
          </div>
          <div className={`ht-step ${!district ? 'is-disabled' : ''}`}>
            <span className="ht-step-index">4</span>
            <span className="ht-step-label">{t.htUpazila}</span>
            {pick(t.htUpazila, upazila, upazilas, setUpazila, <MapPin size={17} />, t.htSelectUpazila)}
          </div>
          <div className="ht-step">
            <span className="ht-step-index">5</span>
            <span className="ht-step-label">{t.htSubject}</span>
            {pick(t.htSubject, subject, subjects, setSubject, <GraduationCap size={17} />, t.htSelectSubject)}
          </div>
        </> : <>
          <div className="ht-step">
            <span className="ht-step-index">2</span>
            <span className="ht-step-label">{language === 'bn' ? 'ধরন' : 'Type'}</span>
            <SelectMenu label="Type" value={type} onChange={setType} icon={<Clock3 size={17} />} options={TYPE_OPTIONS} />
          </div>
          <div className="ht-step">
            <span className="ht-step-index">3</span>
            <span className="ht-step-label">{language === 'bn' ? 'লোকেশন' : 'Location'}</span>
            <SelectMenu label="Location" value={loc} onChange={setLoc} icon={<MapPin size={17} />} options={LOCATION_OPTIONS} />
          </div>
        </>}
      </div>
      <div className="ht-actions">
        <button className="button button-dark" disabled={!complete} onClick={() => document.getElementById(resultsId)?.scrollIntoView({ behavior: 'smooth' })}>{language === 'bn' ? 'খুঁজুন' : 'Search'} <ArrowRight size={16} /></button>
        <button className="filter-reset" onClick={reset} disabled={!category && !type && !loc && !division && !district && !upazila && !subject}>{t.htReset} <X size={14} /></button>
      </div>
      {complete && <div className="ht-summary">
        <span className="ht-summary-kicker">{t.htAllSelected}</span>
        {isTutor
          ? <><span className="ht-chip"><MapPin size={14} /> {division} · {district} · {upazila}</span><span className="ht-chip"><GraduationCap size={14} /> {subjectLabel(subject)}</span></>
          : <><span className="ht-chip"><BriefcaseBusiness size={14} /> {language === 'bn' ? allCategories.find(c => c.name === category)?.bn : category}</span>{type && <span className="ht-chip">{type}</span>}{loc && <span className="ht-chip"><MapPin size={14} /> {loc}</span>}</>}
      </div>}
    </div>

    <div className="ht-results" id={resultsId}>
      {!complete
        ? <div className="empty-state"><Search size={24} /><strong>{isTutor ? t.htPickAll : (language === 'bn' ? 'ফলাফল দেখতে ক্যাটাগরি নির্বাচন করুন।' : 'Select a category to see results.')}</strong></div>
        : mode === 'circular'
          ? (circularResults.length
            ? <><div className="directory-top"><span><b>{circularResults.length}</b> {language === 'bn' ? 'টি সার্কুলার' : 'circulars'}</span><span className="sort-label">{t.htResultsNote}</span></div>
              <div className="circular-grid">{circularResults.map((item, i) => <article className={`circular-card ${i === 0 ? 'is-featured' : ''}`} key={item.company + i}>
                <div className="circular-card-head">
                  <div className={`circular-logo ${item.tone}`}><img src={item.logo} alt="" loading="lazy" /></div>
                  <span className="circular-badge">{i === 0 ? (language === 'bn' ? 'ফিচার্ড' : 'Featured') : item.sector}</span>
                </div>
                <p className="circular-company">{item.company}</p>
                <h3 className="circular-role">{item.role}</h3>
                <div className="circular-tags">
                  <span><MapPin size={14} /> {item.location}</span>
                  <span>{isTutor ? <GraduationCap size={14} /> : <BriefcaseBusiness size={14} />} {isTutor ? item.subject : item.type}</span>
                  <span><Wallet size={14} /> {item.salary}</span>
                </div>
                <div className="circular-card-foot">
                  <span className="circular-posted"><Clock3 size={14} /> {item.posted}</span>
                  <a className="circular-view" href="#circular-packages">{language === 'bn' ? 'সার্কুলার দেখুন' : 'View circular'} <ArrowUpRight size={15} /></a>
                </div>
              </article>)}</div></>
            : <div className="empty-state"><Search size={24} /><strong>{language === 'bn' ? 'কোনো সার্কুলার মেলেনি।' : 'No circulars match this selection.'}</strong></div>)
          : (peopleResults.length
            ? <><div className="directory-top"><span><b>{peopleResults.length}</b> {language === 'bn' ? 'টি প্রোফাইল' : 'profiles'}</span><span className="sort-label">{t.htResultsNote}</span></div>
              <div className="candidate-grid">{peopleResults.map(person => <CandidateCard key={person.name + (person.place || '')} person={person} t={t} onProfile={onProfile} />)}</div></>
            : <div className="empty-state"><Search size={24} /><strong>{language === 'bn' ? 'কোনো প্রোফাইল মেলেনি।' : 'No profiles match this selection.'}</strong></div>)}
    </div>
  </>;
}

function HomeTutorPage({ t, language, onAction }) {
  return <main id="main" tabIndex="-1">
    <section className="page-hero" aria-labelledby="ht-title">
      <div className="section-shell">
        <nav className="breadcrumb" aria-label="Breadcrumb"><a href="#/">{t.home}</a><span aria-hidden="true">/</span><span aria-current="page">{language === 'bn' ? allCategories[0].bn : HOME_TUTOR}</span></nav>
        <span className="section-kicker">{t.htEyebrow}</span>
        <h1 id="ht-title">{t.htTitle}</h1>
        <p className="page-hero-text">{t.htText}</p>
      </div>
    </section>

    <section className="directory-section" aria-label="Home tutor filters">
      <div className="section-shell">
        <CategorySearch t={t} language={language} mode="people" defaultCategory={HOME_TUTOR} onProfile={() => onAction('Sign in to continue to the full tutor profile.')} />
        <div className="candidate-page-cta"><p>{t.catCtaTitle}</p><button className="button button-primary" onClick={() => onAction('Employee registration will be available when accounts are connected.')}>{t.catCtaButton} <ArrowRight size={17} /></button></div>
      </div>
    </section>
  </main>;
}

function GoogleMark() {
  return <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>;
}

function AuthModal({ language, mode, setMode, onClose, onSubmit }) {
  const a = (en, bn) => (language === 'bn' ? bn : en);
  const [role, setRole] = useState('employee');
  const [form, setForm] = useState({ identifier: '', password: '', name: '', mobile: '', email: '', newPassword: '' });
  const set = (key) => (event) => setForm(current => ({ ...current, [key]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    if (mode === 'signin') {
      onSubmit({ action: 'signin', identifier: form.identifier, role: 'employee' });
    } else {
      onSubmit({ action: 'signup', role, name: form.name, mobile: form.mobile, email: form.email, password: form.newPassword });
    }
  };

  return <div className="modal-backdrop" onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="auth-modal" role="dialog" aria-modal="true" aria-label={a('Sign in or sign up', 'সাইন ইন বা সাইন আপ')}>
      <button className="modal-close" onClick={onClose} aria-label="Close"><X /></button>
      <header className="auth-head">
        <img src="/assets/jobs-lagbe-wordmark.jpeg" alt="JobsLagbe" className="auth-logo" />
        <p>{a('Explore all JobsLagbe features', 'JobsLagbe-এর সব ফিচার দেখুন')}</p>
      </header>

      <div className="auth-tabs" role="tablist">
        <button role="tab" aria-selected={mode === 'signin'} className={mode === 'signin' ? 'is-active' : ''} onClick={() => setMode('signin')}>{a('Sign in', 'সাইন ইন')}</button>
        <button role="tab" aria-selected={mode === 'signup'} className={mode === 'signup' ? 'is-active' : ''} onClick={() => setMode('signup')}>{a('Sign up', 'সাইন আপ')}</button>
      </div>

      <form className="auth-form" onSubmit={submit}>
        {mode === 'signin' ? <>
          <label className="auth-field"><span>{a('Mobile No / Email', 'মোবাইল নং / ইমেইল')}</span><input type="text" value={form.identifier} onChange={set('identifier')} placeholder={a('Type mobile no or email', 'মোবাইল নং বা ইমেইল লিখুন')} required /></label>
          <label className="auth-field"><span>{a('Password', 'পাসওয়ার্ড')}</span><input type="password" value={form.password} onChange={set('password')} placeholder={a('Type your password', 'পাসওয়ার্ড লিখুন')} required /></label>
          <button type="button" className="auth-forgot" onClick={() => onSubmit({ action: 'forgot' })}>{a('Forgot Password?', 'পাসওয়ার্ড ভুলে গেছেন?')}</button>
          <button type="submit" className="auth-submit">{a('Continue', 'কন্টিনিউ')}</button>
          <div className="auth-divider"><span>{a('or', 'অথবা')}</span></div>
          <button type="button" className="auth-google" onClick={() => onSubmit({ action: 'google' })}><GoogleMark /> {a('Sign in with Google', 'Google দিয়ে সাইন ইন')}</button>
        </> : <>
          <div className="auth-roles" role="radiogroup" aria-label={a('Profile type', 'প্রোফাইলের ধরন')}>
            <label className={`auth-role ${role === 'employee' ? 'is-active' : ''}`}><input type="radio" name="role" value="employee" checked={role === 'employee'} onChange={() => setRole('employee')} /><span><b>{a('Employee Profile', 'এমপ্লয়ি প্রোফাইল')}</b><small>{a('Build a CV and get found', 'সিভি তৈরি করুন ও খুঁজে পান')}</small></span></label>
            <label className={`auth-role ${role === 'company' ? 'is-active' : ''}`}><input type="radio" name="role" value="company" checked={role === 'company'} onChange={() => setRole('company')} /><span><b>{a('Company Profile', 'কোম্পানি প্রোফাইল')}</b><small>{a('Post circulars, hire talent', 'সার্কুলার দিন, কর্মী নিন')}</small></span></label>
          </div>
          <label className="auth-field"><span>{a('Full Name', 'পূর্ণ নাম')}</span><input type="text" value={form.name} onChange={set('name')} placeholder={a('Enter your full name', 'আপনার পূর্ণ নাম লিখুন')} required /></label>
          <label className="auth-field"><span>{a('Mobile Number', 'মোবাইল নম্বর')}</span><input type="tel" value={form.mobile} onChange={set('mobile')} placeholder={a('01XXXXXXXXX', '০১XXXXXXXXX')} required /></label>
          <label className="auth-field"><span>{a('Email (Optional)', 'ইমেইল (ঐচ্ছিক)')}</span><input type="email" value={form.email} onChange={set('email')} placeholder="example@gmail.com (Optional)" /></label>
          <label className="auth-field"><span>{a('New Password', 'নতুন পাসওয়ার্ড')}</span><input type="password" value={form.newPassword} onChange={set('newPassword')} placeholder={a('Create a simple password', 'সহজ পাসওয়ার্ড দিন')} required /></label>
          <p className="auth-note">{a('No OTP needed. Your account is created instantly and your profile stays hidden until payment is complete.', 'OTP লাগবে না। অ্যাকাউন্ট সাথে সাথেই তৈরি হবে এবং পেমেন্ট সম্পন্ন না হওয়া পর্যন্ত প্রোফাইল হাইড থাকবে।')}</p>
          <button type="submit" className="auth-submit">{a('Create Profile', 'প্রোফাইল তৈরি করুন')}</button>
        </>}
      </form>
    </section>
  </div>;
}

function ProfilePage({ language, role, onAction, user, onSignOut }) {
  const a = (en, bn) => (language === 'bn' ? bn : en);
  const [form, setForm] = useState({ category: '', name: user?.name || '', mobile: user?.mobile || '', email: user?.email || '', address: '', experience: '', expected: '', subject: '', title: '', details: '' });
  const [status, setStatus] = useState(user?.status || 'Pending');
  const [saving, setSaving] = useState(false);
  const set = (key) => (event) => setForm(current => ({ ...current, [key]: event.target.value }));
  const isCompany = role === 'company';

  useEffect(() => {
    if (!getToken()) return;
    profileApi.get().then(({ profile }) => {
      setForm(current => ({ ...current, ...Object.fromEntries(Object.entries(profile).filter(([, value]) => value != null)) }));
      setStatus(profile.status);
    }).catch(() => {});
  }, []);

  const save = async () => {
    setSaving(true);
    try {
      await profileApi.save({ ...form, name: form.name || user?.name, mobile: form.mobile || user?.mobile });
      onAction(a('Profile saved to the database.', 'প্রোফাইল ডেটাবেজে সেভ হয়েছে।'));
    } catch (error) {
      onAction(error.message);
    } finally {
      setSaving(false);
    }
  };

  if (!user) return <main id="main" tabIndex="-1">
    <section className="page-hero" aria-labelledby="profile-title">
      <div className="section-shell">
        <span className="section-kicker">{a('ACCOUNT REQUIRED', 'অ্যাকাউন্ট প্রয়োজন')}</span>
        <h1 id="profile-title">{a('Please sign in to manage your profile', 'প্রোফাইল পরিচালনা করতে সাইন ইন করুন')}</h1>
        <p className="page-hero-text">{a('Create an account or sign in to build your CV and keep it saved.', 'সিভি তৈরি ও সংরক্ষণ করতে অ্যাকাউন্ট খুলুন বা সাইন ইন করুন।')}</p>
      </div>
    </section>
  </main>;

  return <main id="main" tabIndex="-1">
    <section className="page-hero" aria-labelledby="profile-title">
      <div className="section-shell">
        <span className="section-kicker">{isCompany ? a('COMPANY PROFILE', 'কোম্পানি প্রোফাইল') : a('CREATE YOUR PROFILE / CV', 'আপনার প্রোফাইল / সিভি তৈরি করুন')}</span>
        <h1 id="profile-title">{isCompany ? a('Create a circular', 'সার্কুলার তৈরি করুন') : a('Build your CV', 'আপনার সিভি তৈরি করুন')}</h1>
        <p className="page-hero-text">{isCompany ? a('Publish a hiring circular. Pay to go live.', 'নিয়োগের সার্কুলার দিন। লাইভ হতে পেমেন্ট করুন।') : a('Add your details. Your profile stays hidden until payment is complete.', 'আপনার তথ্য দিন। পেমেন্ট সম্পন্ন না হওয়া পর্যন্ত প্রোফাইল হাইড থাকবে।')}</p>
      </div>
    </section>
    <section className="directory-section">
      <div className="section-shell">
        <div className="profile-edit-card">
          <div className="profile-status"><span className="status-dot" /> {status === 'Approved' || status === 'Verified' ? a('Approved — visible in the directory', 'অনুমোদিত — ডিরেক্টরিতে দৃশ্যমান') : a('Pending — saved in the database and awaiting review', 'পেন্ডিং — ডেটাবেজে সংরক্ষিত, পর্যালোচনার অপেক্ষায়')}</div>
          <div className="profile-edit-grid">
            <label className="auth-field"><span>{a('Category', 'ক্যাটাগরি')}</span><select value={form.category} onChange={set('category')}><option value="">{a('Select a category', 'ক্যাটাগরি নির্বাচন করুন')}</option>{allCategories.map(category => <option key={category.name} value={category.name}>{language === 'bn' ? category.bn : category.name}</option>)}</select></label>
            {isCompany ? <>
              <label className="auth-field"><span>{a('Company Name', 'কোম্পানির নাম')}</span><input value={form.title} onChange={set('title')} placeholder={a('Enter company name', 'কোম্পানির নাম লিখুন')} /></label>
              <label className="auth-field"><span>{a('Circular Title', 'সার্কুলারের শিরোনাম')}</span><input value={form.details} onChange={set('details')} placeholder={a('e.g. Primary school teachers needed', 'যেমন: প্রাথমিক শিক্ষক প্রয়োজন')} /></label>
              <label className="auth-field"><span>{a('Job Details', 'চাকরির বিবরণ')}</span><textarea rows="3" value={form.address} onChange={set('address')} placeholder={a('Describe the role and requirements', 'কাজের বিবরণ ও যোগ্যতা লিখুন')} /></label>
            </> : <>
              <label className="auth-field"><span>{a('Full Name', 'পূর্ণ নাম')}</span><input value={form.name} onChange={set('name')} placeholder={a('Enter your full name', 'আপনার পূর্ণ নাম লিখুন')} /></label>
              <label className="auth-field"><span>{a('Mobile Number', 'মোবাইল নম্বর')}</span><input value={form.mobile} onChange={set('mobile')} placeholder={a('01XXXXXXXXX', '০১XXXXXXXXX')} /></label>
              <label className="auth-field"><span>{a('Email (Optional)', 'ইমেইল (ঐচ্ছিক)')}</span><input type="email" value={form.email} onChange={set('email')} placeholder="example@gmail.com (Optional)" /></label>
              <label className="auth-field"><span>{a('Experience', 'অভিজ্ঞতা')}</span><input value={form.experience} onChange={set('experience')} placeholder={a('e.g. 5 years', 'যেমন: ৫ বছর')} /></label>
              <label className="auth-field"><span>{a('Expected Salary', 'প্রত্যাশিত বেতন')}</span><input value={form.expected} onChange={set('expected')} placeholder={a('e.g. ৳30,000', 'যেমন: ৳৩০,০০০')} /></label>
              <label className="auth-field"><span>{a('Location', 'অবস্থান')}</span><input value={form.address} onChange={set('address')} placeholder={a('City / area', 'শহর / এলাকা')} /></label>
            </>}
          </div>
          <div className="profile-edit-actions">
            <button className="button button-primary" disabled={saving} onClick={save}>{saving ? a('Saving…', 'সেভ হচ্ছে…') : a('Save Profile', 'প্রোফাইল সেভ করুন')} <ArrowRight size={16} /></button>
            <button className="button button-outline" onClick={onSignOut}>{a('Sign out', 'সাইন আউট')}</button>
          </div>
        </div>
      </div>
    </section>
  </main>;
}

function App() {
  const [language, setLanguage] = useState('en');
  const [query, setQuery] = useState('');
  const [salary, setSalary] = useState('');
  const [experience, setExperience] = useState('');
  const [location, setLocation] = useState('');
  const [division, setDivision] = useState('');
  const [district, setDistrict] = useState('');
  const [upazila, setUpazila] = useState('');
  const [subject, setSubject] = useState('');
  const [searched, setSearched] = useState(false);
  const [notice, setNotice] = useState('');
  const [profile, setProfile] = useState(null);
  const [categorySearch, setCategorySearch] = useState('');
  const [authMode, setAuthMode] = useState(null);
  const [profileRole, setProfileRole] = useState(null);
  const [user, setUser] = useState(null);
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    if (!getToken()) return;
    authApi.me().then(({ user: me }) => setUser(me)).catch(() => setToken(null));
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setHash(window.location.hash);
      if (window.location.hash.startsWith('#/')) window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (hash.startsWith('#/candidates')) return;
    const queryIndex = hash.indexOf('?');
    if (queryIndex === -1) return;
    const params = new URLSearchParams(hash.slice(queryIndex + 1));
    const q = params.get('q');
    if (!q) return;
    setQuery(q);
    setSearched(true);
    requestAnimationFrame(() => document.getElementById('candidates')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }, [hash]);

  const t = copy[language];
  const visiblePeople = useMemo(() => people.filter(person => {
    const q = query.trim().toLowerCase();
    if (query === HOME_TUTOR) return true;
    const matchesQuery = !q || `${person.name} ${person.role} ${person.bnRole} ${person.skills.join(' ')}`.toLowerCase().includes(q);
    const years = Number.parseInt(person.years, 10);
    const matchesExperience = !experience || (experience === '0-2' ? years <= 2 : experience === '3-5' ? years >= 3 && years <= 5 : years >= 6);
    const amount = Number(person.salary.replace(/[^0-9]/g, ''));
    const matchesSalary = !salary || (salary === '0-30' ? amount <= 30000 : salary === '30-50' ? amount > 30000 && amount <= 50000 : amount > 50000);
    const matchesLocation = !location || person.place === location;
    return matchesQuery && matchesExperience && matchesSalary && matchesLocation;
  }), [query, salary, experience, location, division, district, upazila, subject, language]);

  const action = (message) => setNotice(message);
  const handleAuth = async (payload) => {
    const a = (en, bn) => (language === 'bn' ? bn : en);
    try {
      if (payload.action === 'signin') {
        const { token, user: me } = await authApi.signin({ identifier: payload.identifier, password: payload.password });
        setToken(token);
        setUser(me);
        setAuthMode(null);
        setProfileRole(me.role);
        window.location.hash = me.role === 'company' ? '#/company-profile' : '#/profile';
        action(a('Signed in successfully.', 'সফলভাবে সাইন ইন হয়েছে।'));
        return;
      }
      if (payload.action === 'signup') {
        const { token, user: me } = await authApi.signup({ name: payload.name, mobile: payload.mobile, email: payload.email, password: payload.password, role: payload.role });
        setToken(token);
        setUser(me);
        setAuthMode(null);
        setProfileRole(me.role);
        window.location.hash = me.role === 'company' ? '#/company-profile' : '#/profile';
        action(a('Account created and saved. Complete your profile.', 'অ্যাকাউন্ট তৈরি হয়েছে। প্রোফাইল সম্পূর্ণ করুন।'));
        return;
      }
    } catch (error) {
      action(error.message);
      return;
    }
    if (payload.action === 'google') { action(a('Google sign-in is not connected yet. Please use mobile or email.', 'Google সাইন-ইন এখনো সংযুক্ত নয়। মোবাইল বা ইমেইল ব্যবহার করুন।')); return; }
    if (payload.action === 'forgot') { action(a('A password reset link will be sent.', 'পাসওয়ার্ড রিসেট লিংক পাঠানো হবে।')); }
  };
  const uploadCv = () => document.getElementById('cv-upload').click();
  const handleFile = (event) => {
    const file = event.target.files?.[0];
    if (file) action(`${file.name} selected. Sign in or register to finish uploading your CV.`);
  };
  const submitSearch = (event) => { event.preventDefault(); setSearched(true); document.getElementById('candidates')?.scrollIntoView({ behavior: 'smooth' }); };
  const skipToMain = (event) => { event.preventDefault(); document.getElementById('main')?.focus(); };
  const isCategories = hash.startsWith('#/categories');
  const isCandidates = hash.startsWith('#/candidates');
  const isHomeTutor = hash.startsWith('#/home-tutor');
  const isProfile = hash.startsWith('#/profile');
  const isCompanyProfile = hash.startsWith('#/company-profile');
  const page = isProfile || isCompanyProfile ? 'profile' : isHomeTutor ? 'home-tutor' : isCandidates ? 'candidates' : isCategories ? 'categories' : 'home';
  const hashQuery = (() => {
    const queryIndex = hash.indexOf('?');
    return queryIndex === -1 ? '' : new URLSearchParams(hash.slice(queryIndex + 1)).get('q') || '';
  })();
  const homePeople = searched ? visiblePeople : visiblePeople.slice(0, 12);

  if (hash.startsWith('#/admin')) return <AdminPanel />;

  return <div className="site" id="top">
    <a className="skip-link" href="#main" onClick={skipToMain}>Skip to content</a>
    <SiteHeader t={t} language={language} setLanguage={setLanguage} page={page} onAction={action} onLogin={() => setAuthMode('signin')} user={user} />
    {isProfile || isCompanyProfile
      ? <ProfilePage language={language} role={isCompanyProfile ? 'company' : 'employee'} onAction={action} user={user} onSignOut={async () => { try { await authApi.signout(); } catch {} setToken(null); setUser(null); window.location.hash = '#/'; action(language === 'bn' ? 'সাইন আউট হয়েছে।' : 'Signed out.'); }} />
      : isHomeTutor
      ? <HomeTutorPage t={t} language={language} onAction={action} />
      : isCandidates
      ? <CandidatesPage t={t} language={language} initialQuery={hashQuery} filterKey={hash} onProfile={setProfile} uploadCv={uploadCv} />
      : isCategories
        ? <CategoriesPage t={t} language={language} search={categorySearch} setSearch={setCategorySearch} uploadCv={uploadCv} />
        : <HomePage t={t} language={language} query={query} setQuery={setQuery} salary={salary} setSalary={setSalary} experience={experience} setExperience={setExperience} location={location} setLocation={setLocation} division={division} setDivision={setDivision} district={district} setDistrict={setDistrict} upazila={upazila} setUpazila={setUpazila} subject={subject} setSubject={setSubject} visiblePeople={homePeople} searched={searched} setSearched={setSearched} submitSearch={submitSearch} onProfile={setProfile} onAction={action} uploadCv={uploadCv} />}
    <SiteFooter t={t} language={language} setLanguage={setLanguage} page={page} onAction={action} uploadCv={uploadCv} />
    <FloatingBar t={t} onAction={action} uploadCv={uploadCv} />
    <input id="cv-upload" className="sr-only" type="file" accept=".pdf,.doc,.docx" onChange={handleFile} aria-label="Choose a CV file" />
    {notice && <div className="toast" role="status"><span><Check size={17} /></span><p>{notice}</p><button onClick={() => setNotice('')} aria-label="Dismiss message"><X size={17} /></button></div>}
    {authMode && <AuthModal language={language} mode={authMode} setMode={setAuthMode} onClose={() => setAuthMode(null)} onSubmit={handleAuth} />}
    {profile && <div className="modal-backdrop" onClick={e => { if (e.target === e.currentTarget) setProfile(null); }}><section className="profile-modal" role="dialog" aria-modal="true" aria-labelledby="modal-profile-name"><button className="modal-close" onClick={() => setProfile(null)} aria-label="Close profile"><X /></button><Avatar person={profile} large /><span className="section-kicker">{t.verified}</span><h2 id="modal-profile-name">{profile.name}</h2><p className="candidate-role">{language === 'bn' ? profile.bnRole : profile.role}</p><div className="candidate-meta"><span><Clock3 size={14} /> {profile.years} {t.experience}</span><span><MapPin size={14} /> {profile.place}</span></div><p className="modal-note">Demo profile preview. Full candidate details will be available after account and profile access are connected.</p><button className="button button-primary" onClick={() => { setProfile(null); action('Sign in to continue to the full candidate profile.'); }}>{t.viewProfile} <ArrowRight size={16} /></button></section></div>}
  </div>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
