"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, X, Calendar, Clock, User, Star, ArrowUpRight, 
  Check, Instagram, MapPin, Phone, Mail, ArrowRight, 
  ChevronDown, ChevronUp, ShieldCheck, Sparkles 
} from "lucide-react";
import BookingModal from "@/components/booking-modal";

// Dummy class schedule database for interactive schedule section
const DAYS = [
  { name: "Mon", full: "Monday, July 6" },
  { name: "Tue", full: "Tuesday, July 7" },
  { name: "Wed", full: "Wednesday, July 8" },
  { name: "Thu", full: "Thursday, July 9" },
  { name: "Fri", full: "Friday, July 10" },
  { name: "Sat", full: "Saturday, July 11" },
  { name: "Sun", full: "Sunday, July 12" }
];

const CLASSES_DATA = [
  { id: 1, name: "Reformer Essentials", type: "reformer", time: "08:00 AM - 08:50 AM", instructor: "Evelyn Carter", spots: 3, price: "$35", level: "Beginner/Int" },
  { id: 2, name: "Mat Core & Align", type: "mat", time: "09:30 AM - 10:20 AM", instructor: "Sophia Lin", spots: 5, price: "$28", level: "All Levels" },
  { id: 3, name: "Private Sculpt & Align", type: "private", time: "11:00 AM - 11:55 AM", instructor: "Evelyn Carter", spots: 1, price: "$85", level: "Personalized" },
  { id: 4, name: "Athletic Flow Reformer", type: "reformer", time: "12:30 PM - 01:20 PM", instructor: "Marcus Vance", spots: 2, price: "$40", level: "Advanced" },
  { id: 5, name: "Restorative Release", type: "recovery", time: "04:00 PM - 04:50 PM", instructor: "Sophia Lin", spots: 4, price: "$30", level: "Gentle" },
  { id: 6, name: "Foundational Mechanics", type: "beginner", time: "05:30 PM - 06:20 PM", instructor: "Marcus Vance", spots: 6, price: "$32", level: "Beginner" },
];

const TESTIMONIALS = [
  {
    id: 1,
    quote: "Body & Mind Pilates is my sanctuary. The instructors understand anatomy on a clinical level, and the space itself instantly calms my nervous system. My posture and core strength have completely transformed.",
    author: "Genevieve Thorne",
    role: "Member since 2024",
    rating: 5
  },
  {
    id: 2,
    quote: "The private reformer sessions here are unmatched. Evelyn tailored a program that restored my hip mobility after years of stiffness. The deep forest green palette and white oak textures feel like a high-end wellness spa.",
    author: "Marcella Hastings",
    role: "Private Client",
    rating: 5
  },
  {
    id: 3,
    quote: "Small group reformer classes feel incredibly personal. You get the energy of a group, but the precise tactile feedback of a private session. Booking is seamless, and the studio culture is so welcoming.",
    author: "Clarissa Montgomery",
    role: "Unlimited Member",
    rating: 5
  }
];

const PRICING_PACKAGES = [
  {
    name: "Single Session",
    price: "$30",
    period: "per class",
    description: "Perfect for trying out our studio and experiencing our teaching style.",
    features: [
      "Access to Reformer or Mat classes",
      "Complimentary grip socks on first visit",
      "Full locker room & shower access",
      "Organic herbal tea service"
    ],
    cta: "Book Single Class",
    popular: false
  },
  {
    name: "10-Class Package",
    price: "$260",
    period: "package",
    description: "For consistent practitioners looking for sustainable physical realignment.",
    features: [
      "10 class credits (valid for 6 months)",
      "Access to all group class formats",
      "10% discount on workshops & retail",
      "Easy online rescheduling",
      "Priority waitlist booking"
    ],
    cta: "Purchase Package",
    popular: true
  },
  {
    name: "Unlimited Membership",
    price: "$199",
    period: "per month",
    description: "Our most premium tier. Unlimited movement for dedicated body & mind wellness.",
    features: [
      "Unlimited Reformer & Mat classes",
      "1 private assessment session per month",
      "15% discount on retail & workshops",
      "Complimentary organic towel service",
      "Priority booking window (14 days advance)"
    ],
    cta: "Join Membership",
    popular: false
  }
];

const FAQ_DATA = [
  {
    question: "What should I wear to my first Pilates class?",
    answer: "We recommend comfortable, form-fitting athletic wear so instructors can observe your alignment and skeletal mechanics. Grip socks are mandatory on all reformer equipment for safety and hygiene. They are available for purchase at the front desk."
  },
  {
    question: "Do I need prior experience for Reformer Pilates classes?",
    answer: "Absolutely not! We offer classes tailored for all skill levels. If you are new to the reformer, we highly recommend booking our 'Beginner Foundations' or 'Reformer Essentials' class to learn the machine's safety setups and basic carriage motions."
  },
  {
    question: "What is your studio's cancellation policy?",
    answer: "We enforce a strict 12-hour cancellation policy. If you cancel a reserved slot less than 12 hours before start, the session credit will be charged or deducted. Unlimited members will incur a $15 late-cancel fee."
  },
  {
    question: "Are private 1-on-1 sessions available?",
    answer: "Yes, we specialize in 1-on-1 private instruction. Private sessions allow our master coaches to design a program tailored specifically to your skeletal posture, rehabilitative requirements, and conditioning goals. You can book an assessment on our Schedule page."
  },
  {
    question: "How many times a week should I practice?",
    answer: "For optimal realignments and physical adjustments, we recommend practicing 2 to 3 times per week. Consistency is key to re-patterning core muscle activation and building posture muscle endurance."
  }
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedDay, setSelectedDay] = useState(DAYS[0]);
  const [selectedFilter, setSelectedFilter] = useState("all");
  
  // FAQ accordion state
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Booking modal state
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<{
    name: string;
    time: string;
    instructor: string;
    date: string;
  } | null>(null);

  // Track scroll position for navbar background transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleOpenBooking = (className: string, time: string, instructor: string, date: string = selectedDay.full) => {
    setBookingDetails({
      name: className,
      time,
      instructor,
      date
    });
    setIsBookingOpen(true);
  };

  const filteredClasses = selectedFilter === "all" 
    ? CLASSES_DATA 
    : CLASSES_DATA.filter(c => c.type === selectedFilter);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <div className="relative min-h-screen bg-white text-text-dark font-sans selection:bg-light-sage selection:text-primary-green">
      
      {/* HEADER / NAVBAR */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled 
          ? "bg-white/70 backdrop-blur-lg border-b border-gray-200/40 py-4 shadow-sm" 
          : "bg-white/30 backdrop-blur-md border-b border-transparent py-6"
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo & Leaf Icon */}
          <a href="#" className="flex items-center gap-2.5 group">
            <svg className="h-7 w-7 transition-transform duration-500 group-hover:scale-105" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 8C16.27 8 10 14.27 10 22C10 27.83 13.56 32.84 18.67 34.93L24 24V8Z" fill="#4ADE80" />
              <path d="M24 8C31.73 8 38 14.27 38 22C38 27.83 34.44 32.84 29.33 34.93L24 24V8Z" fill="#15803D" />
              <path d="M24 24C24 31.73 17.73 38 10 38C15.83 38 20.84 34.44 22.93 29.33L24 24Z" fill="#22C55E" />
            </svg>
            <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-text-dark">
              Body & Mind Pilates
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            <a href="#instructors" className="text-xs font-semibold tracking-wider uppercase text-text-dark/90 hover:text-primary-green transition-colors">
              Instructors
            </a>
            <a href="#classes" className="text-xs font-semibold tracking-wider uppercase text-text-dark/90 hover:text-primary-green transition-colors">
              Classes
            </a>
            <a href="#schedule" className="text-xs font-semibold tracking-wider uppercase text-text-dark/90 hover:text-primary-green transition-colors">
              Schedule
            </a>
            <a href="#pricing" className="text-xs font-semibold tracking-wider uppercase text-text-dark/90 hover:text-primary-green transition-colors">
              Pricing
            </a>
            <a href="#reviews" className="text-xs font-semibold tracking-wider uppercase text-text-dark/90 hover:text-primary-green transition-colors">
              Reviews
            </a>
            <a href="#studio" className="text-xs font-semibold tracking-wider uppercase text-text-dark/90 hover:text-primary-green transition-colors">
              Studio
            </a>
            <a href="#location" className="text-xs font-semibold tracking-wider uppercase text-text-dark/90 hover:text-primary-green transition-colors">
              Location
            </a>
            <a href="#faq" className="text-xs font-semibold tracking-wider uppercase text-text-dark/90 hover:text-primary-green transition-colors">
              FAQ
            </a>
          </nav>

          {/* Mobile Menu Open Trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 text-primary-green hover:bg-light-sage rounded-full transition-colors cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* MOBILE NAV DRAWER */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: mobileMenuOpen ? 1 : 0 }}
        className={`fixed inset-0 z-50 bg-black/45 backdrop-blur-sm lg:hidden transition-all duration-300 ${
          mobileMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: mobileMenuOpen ? "0%" : "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="absolute top-0 right-0 bottom-0 w-80 bg-white p-8 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-6">
              <span className="font-serif text-lg font-bold text-text-dark">Body & Mind</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-primary-green hover:bg-light-sage rounded-full cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 pt-10">
              {[
                { name: "Instructors", href: "#instructors" },
                { name: "Classes", href: "#classes" },
                { name: "Schedule", href: "#schedule" },
                { name: "Pricing", href: "#pricing" },
                { name: "Reviews", href: "#reviews" },
                { name: "Studio", href: "#studio" },
                { name: "Location", href: "#location" },
                { name: "FAQ", href: "#faq" }
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-text-dark hover:text-primary-green transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleOpenBooking("Introductory Reformer Class", "09:30 AM", "Evelyn Carter");
              }}
              className="w-full bg-primary-green text-white hover:bg-primary-green-light text-center font-medium py-3 rounded-xl transition-colors cursor-pointer text-sm"
            >
              Book Class Now
            </button>
            <p className="text-center text-[10px] text-text-muted">
              Feel strong, move freely, and restore balance.
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* HERO SECTION */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 w-full bg-white flex flex-col items-center justify-center overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center z-10 flex flex-col items-center">
          
          {/* Star rating block */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-1.5 mb-5"
          >
            <div className="flex items-center gap-0.5 text-primary-green">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" />
              ))}
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
              4.9/5 with 300+ reviews
            </span>
          </motion.div>

          {/* Centered mixed-font Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold tracking-tight text-text-dark leading-[1.1] mb-6"
          >
            Modern Pilates studio <br />
            <span className="font-serif italic font-normal text-primary-green">
              for body & mind
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-sm md:text-base text-text-muted leading-relaxed max-w-lg mb-8"
          >
            Feel strong, move freely, and restore balance with <br className="hidden sm:inline" /> Body & Mind Pilates!
          </motion.p>

          {/* Centered CTA */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <button
              onClick={() => handleOpenBooking("Introductory Reformer Session", "08:00 AM", "Evelyn Carter")}
              className="bg-primary-green text-white hover:bg-primary-green-light font-medium py-3.5 px-8 rounded-full shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer text-sm tracking-wider uppercase"
            >
              Book a class
            </button>
          </motion.div>
        </div>

        {/* Three large rounded cards below the text */}
        <div className="max-w-7xl w-full mx-auto px-6 md:px-12 mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 z-10">
          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative h-[26rem] md:h-[32rem] rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden border border-gray-100 shadow-sm"
          >
            <Image
              src="/founder_about.png"
              alt="Pilates posture instruction"
              fill
              className="object-cover object-center"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative h-[26rem] md:h-[32rem] rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden border border-gray-100 shadow-sm"
          >
            <Image
              src="/class_reformer.png"
              alt="Reformer machine practice"
              fill
              className="object-cover object-center"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="relative h-[26rem] md:h-[32rem] rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden border border-gray-100 shadow-sm"
          >
            <Image
              src="/gallery_2.png"
              alt="Stretching movement flow"
              fill
              className="object-cover object-center"
            />
          </motion.div>

        </div>
      </section>

      {/* SECTION: INSTRUCTORS */}
      <section id="instructors" className="py-24 bg-[#FAF9F6] border-t border-gray-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-primary-green font-bold">Master Coaches</span>
            <h2 className="font-serif text-3xl md:text-4xl text-text-dark mt-2">Instructors</h2>
            <p className="text-text-muted mt-3 text-sm">
              Our certified coaches guide you with biomechanical depth, physical corrections, and posture expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Instructor 1 */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 text-center shadow-sm">
              <div className="relative h-80 w-full rounded-2xl overflow-hidden mb-6 bg-light-sage">
                <Image src="/founder_about.png" alt="Evelyn Carter" fill className="object-cover" />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-primary-green font-bold">Founder / Director</span>
              <h4 className="font-serif text-xl text-text-dark mt-1 font-semibold">Evelyn Carter</h4>
              <p className="text-xs text-text-muted mt-2 px-4 leading-relaxed">
                Certified in orthopedic rehabilitation. 12+ years teaching structural posture adjustments.
              </p>
              <button
                onClick={() => handleOpenBooking("Private Coaching", "08:00 AM", "Evelyn Carter")}
                className="mt-4 text-xs font-semibold text-primary-green underline cursor-pointer"
              >
                Request Session
              </button>
            </div>

            {/* Instructor 2 */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 text-center shadow-sm">
              <div className="relative h-80 w-full rounded-2xl overflow-hidden mb-6 bg-light-sage">
                <Image src="/gallery_2.png" alt="Sophia Lin" fill className="object-cover" />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-primary-green font-bold">Rehabilitation</span>
              <h4 className="font-serif text-xl text-text-dark mt-1 font-semibold">Sophia Lin</h4>
              <p className="text-xs text-text-muted mt-2 px-4 leading-relaxed">
                Specializes in spinal adjustment, recovery flow, and clinical core restoration.
              </p>
              <button
                onClick={() => handleOpenBooking("Core & Align Session", "09:30 AM", "Sophia Lin")}
                className="mt-4 text-xs font-semibold text-primary-green underline cursor-pointer"
              >
                Request Session
              </button>
            </div>

            {/* Instructor 3 */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 text-center shadow-sm">
              <div className="relative h-80 w-full rounded-2xl overflow-hidden mb-6 bg-light-sage">
                <Image src="/hero_pilates.png" alt="Marcus Vance" fill className="object-cover" />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-primary-green font-bold">Athletic Flow</span>
              <h4 className="font-serif text-xl text-text-dark mt-1 font-semibold">Marcus Vance</h4>
              <p className="text-xs text-text-muted mt-2 px-4 leading-relaxed">
                Blends Pilates flow with deep conditioning and muscle symmetry exercises.
              </p>
              <button
                onClick={() => handleOpenBooking("Athletic Flow", "12:30 PM", "Marcus Vance")}
                className="mt-4 text-xs font-semibold text-primary-green underline cursor-pointer"
              >
                Request Session
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: CLASSES */}
      <section id="classes" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-xl">
              <span className="text-xs uppercase tracking-widest text-primary-green font-bold">Movement Formats</span>
              <h2 className="font-serif text-3xl md:text-4xl text-text-dark mt-2">Curated Classes</h2>
              <p className="text-text-muted mt-3 text-sm">
                Explore our core formats designed for muscle sculpting, joint decompression, and core integration.
              </p>
            </div>
            <a href="#schedule" className="mt-4 md:mt-0 text-xs font-semibold tracking-wider uppercase text-primary-green underline flex items-center gap-1">
              <span>View schedule</span>
              <ArrowRight className="h-3 w-3" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Reformer Essentials", type: "Reformer", img: "/class_reformer.png", desc: "Align, lengthen, and sculpt your muscles using premium spring carriage systems." },
              { name: "Mat Core & Align", type: "Mat", img: "/gallery_2.png", desc: "Core-focused mat work emphasizing breathing cues, postural control, and structural stability." },
              { name: "Private Studio Coaching", type: "Private", img: "/founder_about.png", desc: "Personalized 1-on-1 programs targeting skeletal imbalances, posture correction, or rehabilitation." },
              { name: "Group Carriage Flow", type: "Group Reformer", img: "/hero_pilates.png", desc: "Dynamic group classes focused on full body synchronization. Limit of 6 per class." },
              { name: "Wellness Recovery", type: "Therapeutic", img: "/gallery_1.png", desc: "Restorative session featuring slow stretches, myofascial release, and breathwork." },
              { name: "Beginner Foundations", type: "Introductory", img: "/class_reformer.png", desc: "Master reformer safety, carriage setups, and basic movements in a paced environment." }
            ].map((cls, idx) => (
              <div key={idx} className="group border border-gray-100 bg-white rounded-3xl overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col justify-between">
                <div>
                  <div className="relative h-56 w-full bg-light-sage">
                    <Image src={cls.img} alt={cls.name} fill className="object-cover transition-transform duration-500 group-hover:scale-103" />
                  </div>
                  <div className="p-6">
                    <div className="text-[10px] uppercase font-bold text-primary-green tracking-wider mb-2">{cls.type}</div>
                    <h3 className="font-serif text-lg font-semibold text-text-dark mb-2">{cls.name}</h3>
                    <p className="text-xs text-text-muted leading-relaxed">{cls.desc}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-1">
                  <button
                    onClick={() => handleOpenBooking(cls.name, "09:30 AM", "Evelyn Carter")}
                    className="w-full bg-light-sage hover:bg-primary-green text-primary-green hover:text-white py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Reserve Session
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION: SCHEDULE (INTEGRATED CALENDAR) */}
      <section id="schedule" className="py-24 bg-[#FAF9F6] border-t border-b border-gray-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="max-w-2xl mx-auto text-center mb-16">
            <span className="text-xs uppercase tracking-widest text-primary-green font-bold">Reserve Now</span>
            <h2 className="font-serif text-3xl md:text-4xl text-text-dark mt-2">Class Schedule</h2>
            <p className="text-text-muted mt-3 text-sm">
              Click a weekday to filter. View available slots, select a session, and instantly confirm your booking.
            </p>
          </div>

          {/* Weekday selector */}
          <div className="flex overflow-x-auto pb-4 gap-2.5 justify-start md:justify-center no-scrollbar mb-8">
            {DAYS.map((day) => (
              <button
                key={day.name}
                onClick={() => setSelectedDay(day)}
                className={`py-2.5 px-5 rounded-xl flex-shrink-0 transition-all cursor-pointer ${
                  selectedDay.name === day.name
                    ? "bg-primary-green text-white shadow-sm font-semibold"
                    : "bg-white border border-gray-200/80 text-text-dark hover:border-primary-green"
                }`}
              >
                <div className="text-[9px] uppercase tracking-wider text-inherit/80">{day.name}</div>
                <div className="text-sm font-serif mt-0.5">{day.full.split(",")[1].trim()}</div>
              </button>
            ))}
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2 justify-start md:justify-center mb-8">
            {[
              { id: "all", label: "All Formats" },
              { id: "reformer", label: "Reformer" },
              { id: "mat", label: "Mat & Flow" },
              { id: "private", label: "Private Studio" },
              { id: "recovery", label: "Recovery" }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setSelectedFilter(f.id)}
                className={`text-[10px] uppercase tracking-widest px-4 py-2 rounded-full transition-all cursor-pointer ${
                  selectedFilter === f.id
                    ? "bg-primary-green text-white font-medium"
                    : "bg-white text-text-dark border border-gray-200/80"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Schedule list */}
          <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="divide-y divide-gray-100">
              {filteredClasses.length > 0 ? (
                filteredClasses.map((cls) => (
                  <div key={cls.id} className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:bg-light-sage/10 transition-colors">
                    <div className="flex gap-4 items-center">
                      <div className="p-3 bg-light-sage text-primary-green rounded-2xl flex-shrink-0">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-text-dark">{cls.name}</h4>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-muted mt-1">
                          <span className="flex items-center gap-1"><User className="h-3 w-3 text-primary-green" /> {cls.instructor}</span>
                          <span>•</span>
                          <span>{cls.time}</span>
                          <span>•</span>
                          <span className="bg-light-sage text-primary-green px-2 py-0.5 rounded text-[10px] font-semibold">{cls.level}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-3 sm:pt-0">
                      <div className="text-left sm:text-right">
                        <span className="text-[10px] text-text-muted uppercase block">Availability</span>
                        <span className="text-xs font-semibold text-primary-green">{cls.spots} spots left</span>
                      </div>
                      <button
                        onClick={() => handleOpenBooking(cls.name, cls.time, cls.instructor)}
                        className="bg-primary-green hover:bg-primary-green-light text-white font-semibold py-2 px-4 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
                      >
                        Book slot
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-12 text-center text-text-muted text-sm">
                  No slots match your filters on this weekday.
                </div>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* SECTION: PRICING */}
      <section id="pricing" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-primary-green font-bold">Memberships & Rates</span>
            <h2 className="font-serif text-3xl md:text-4xl text-text-dark mt-2">Studio Pricing</h2>
            <p className="text-text-muted mt-3 text-sm">
              Curated access structures tailored for casual visits or complete weekly movement practices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {PRICING_PACKAGES.map((pkg, idx) => (
              <div 
                key={idx} 
                className={`bg-white rounded-3xl p-8 border flex flex-col justify-between relative shadow-sm hover:shadow-md transition-shadow duration-300 ${
                  pkg.popular ? "border-primary-green ring-1 ring-primary-green/30" : "border-gray-100"
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary-green text-white text-[9px] uppercase tracking-widest font-bold py-1 px-3 rounded-full">
                    Most Popular
                  </span>
                )}
                <div>
                  <h4 className="font-serif text-lg font-bold text-text-dark mb-2">{pkg.name}</h4>
                  <div className="flex items-baseline gap-1.5 mb-4">
                    <span className="text-4xl font-extrabold text-primary-green">{pkg.price}</span>
                    <span className="text-xs text-text-muted font-medium">/ {pkg.period}</span>
                  </div>
                  <p className="text-xs text-text-muted leading-relaxed mb-6 border-b border-gray-100 pb-6">{pkg.description}</p>
                  
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-text-dark">
                        <Check className="h-4 w-4 text-primary-green flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleOpenBooking(pkg.name + " Plan", "Any Session", "Evelyn Carter")}
                  className={`w-full py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    pkg.popular
                      ? "bg-primary-green hover:bg-primary-green-light text-white"
                      : "bg-light-sage hover:bg-primary-green text-primary-green hover:text-white"
                  }`}
                >
                  {pkg.cta}
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION: REVIEWS */}
      <section id="reviews" className="py-24 bg-[#FAF9F6] border-t border-b border-gray-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-primary-green font-bold">Client Reviews</span>
            <h2 className="font-serif text-3xl md:text-4xl text-text-dark mt-2">What Our Studio Says</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-0.5 text-primary-green mb-5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="font-serif text-sm text-text-dark leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-gray-100 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-light-sage flex items-center justify-center font-bold text-primary-green text-xs">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-text-dark">{t.author}</h5>
                    <p className="text-[10px] text-text-muted uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION: STUDIO (GALLERY) */}
      <section id="studio" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs uppercase tracking-widest text-primary-green font-bold">Visual Aesthetics</span>
              <h2 className="font-serif text-3xl md:text-4xl text-text-dark mt-2">The Studio</h2>
            </div>
            <p className="text-text-muted text-xs max-w-sm mt-3 md:mt-0 leading-relaxed">
              Designed with white oak, natural botanical aromas, and soft natural sunlight to help soothe your nervous system.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="relative h-80 md:col-span-2 rounded-[2rem] overflow-hidden group border border-gray-100">
              <Image src="/hero_pilates.png" alt="Studio Layout" fill className="object-cover" />
            </div>
            <div className="relative h-80 rounded-[2rem] overflow-hidden group border border-gray-100">
              <Image src="/class_reformer.png" alt="Equipment setup" fill className="object-cover" />
            </div>
            <div className="relative h-80 rounded-[2rem] overflow-hidden group border border-gray-100">
              <Image src="/gallery_1.png" alt="Still life equipment" fill className="object-cover" />
            </div>
            <div className="relative h-80 rounded-[2rem] overflow-hidden group border border-gray-100">
              <Image src="/gallery_2.png" alt="Reformer stretching" fill className="object-cover" />
            </div>
            <div className="relative h-80 md:col-span-3 rounded-[2rem] overflow-hidden group border border-gray-100">
              <Image src="/hero_pilates.png" alt="Studio interior" fill className="object-cover object-bottom" />
            </div>
          </div>

        </div>
      </section>

      {/* SECTION: LOCATION (CONTACT) */}
      <section id="location" className="py-24 bg-[#FAF9F6] border-t border-b border-gray-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-widest text-primary-green font-bold block">Visit Us</span>
              <h2 className="font-serif text-3xl md:text-4xl text-text-dark">Location & Hours</h2>
              <p className="text-text-muted text-sm leading-relaxed">
                Step into our light-filled sanctuary located in San Francisco. Street parking is available, and grip socks can be purchased at the front desk.
              </p>

              <div className="space-y-4 pt-4 text-xs text-text-muted">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary-green flex-shrink-0" />
                  <span>108 Eucalyptus Way, Suite A, San Francisco, CA 94102</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary-green flex-shrink-0" />
                  <span>+1 (415) 555-0182</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary-green flex-shrink-0" />
                  <span>hello@bodyandmindpilates.com</span>
                </div>
              </div>

              <div className="pt-6">
                <h5 className="text-xs uppercase tracking-wider text-primary-green font-bold mb-3">Operating Hours</h5>
                <ul className="space-y-2 text-xs text-text-muted">
                  <li className="flex justify-between max-w-xs"><span>Mon - Fri:</span> <span className="font-semibold text-text-dark">06:00 AM - 08:30 PM</span></li>
                  <li className="flex justify-between max-w-xs"><span>Saturday:</span> <span className="font-semibold text-text-dark">08:00 AM - 04:00 PM</span></li>
                  <li className="flex justify-between max-w-xs"><span>Sunday:</span> <span className="font-semibold text-text-dark">09:00 AM - 02:00 PM</span></li>
                </ul>
              </div>
            </div>

            {/* Map Placeholder Form */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
              <h4 className="font-serif text-lg font-bold text-text-dark mb-2">Connect with the Studio</h4>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-text-muted mb-1">Name</label>
                    <input type="text" required className="w-full bg-white border border-gray-200 rounded-xl py-2.5 px-3 text-xs outline-none focus:border-primary-green" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-text-muted mb-1">Email</label>
                    <input type="email" required className="w-full bg-white border border-gray-200 rounded-xl py-2.5 px-3 text-xs outline-none focus:border-primary-green" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-text-muted mb-1">Message</label>
                  <textarea rows={3} required className="w-full bg-white border border-gray-200 rounded-xl py-2.5 px-3 text-xs outline-none focus:border-primary-green resize-none"></textarea>
                </div>
                <button type="submit" className="w-full bg-primary-green hover:bg-primary-green-light text-white font-semibold py-3 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm">
                  Send Message
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION: FAQ */}
      <section id="faq" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6">
          
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-widest text-primary-green font-bold">Common Queries</span>
            <h2 className="font-serif text-3xl md:text-4xl text-text-dark mt-2">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {FAQ_DATA.map((faq, index) => {
              const isOpen = expandedFaq === index;
              return (
                <div 
                  key={index}
                  className="border border-gray-200/80 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between p-5 bg-white hover:bg-light-sage/20 text-left transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-text-dark font-serif">{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-primary-green" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-text-muted" />
                    )}
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden bg-[#FAF9F6]/40"
                      >
                        <div className="p-5 text-xs text-text-muted leading-relaxed border-t border-gray-100">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#FAF9F6] border-t border-gray-200/60 pt-16 pb-8 text-xs text-text-dark">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <svg className="h-6 w-6" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 8C16.27 8 10 14.27 10 22C10 27.83 13.56 32.84 18.67 34.93L24 24V8Z" fill="#4ADE80" />
                <path d="M24 8C31.73 8 38 14.27 38 22C38 27.83 34.44 32.84 29.33 34.93L24 24V8Z" fill="#15803D" />
                <path d="M24 24C24 31.73 17.73 38 10 38C15.83 38 20.84 34.44 22.93 29.33L24 24Z" fill="#22C55E" />
              </svg>
              <span className="font-serif text-base font-bold text-text-dark">Body & Mind</span>
            </div>
            <p className="text-[11px] text-text-muted leading-relaxed">
              Boutique Pilates carriage and core movement studio. Realignment for physical longevity and mindfulness.
            </p>
            <div className="flex items-center gap-3 pt-2 text-primary-green">
              <a href="#" className="hover:text-primary-green-light" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="hover:text-primary-green-light" aria-label="Mail">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h5 className="font-serif text-xs font-bold text-text-dark mb-4 uppercase tracking-wider">Explore</h5>
            <ul className="space-y-2 text-text-muted">
              <li><a href="#instructors" className="hover:text-primary-green transition-colors">Instructors</a></li>
              <li><a href="#classes" className="hover:text-primary-green transition-colors">Class Offerings</a></li>
              <li><a href="#schedule" className="hover:text-primary-green transition-colors">Weekly Schedule</a></li>
              <li><a href="#pricing" className="hover:text-primary-green transition-colors">Studio Rates</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-serif text-xs font-bold text-text-dark mb-4 uppercase tracking-wider">Studio Policy</h5>
            <ul className="space-y-2 text-text-muted">
              <li><a href="#" className="hover:text-primary-green transition-colors">Cancellation Terms</a></li>
              <li><a href="#" className="hover:text-primary-green transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-green transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="font-serif text-xs font-bold text-text-dark uppercase tracking-wider">Newsletter</h5>
            <p className="text-[11px] text-text-muted leading-relaxed">
              Sign up for our monthly alignment tips and studio announcements.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input
                type="email"
                required
                placeholder="Email address"
                className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-[10px] outline-none focus:border-primary-green w-full"
              />
              <button
                type="submit"
                className="bg-primary-green text-white hover:bg-primary-green-light px-3 py-2 rounded-xl text-[10px] font-semibold cursor-pointer"
              >
                Send
              </button>
            </form>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-gray-200/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-text-muted">
          <span>&copy; {new Date().getFullYear()} Body & Mind Pilates LLC. All rights reserved.</span>
          <span>Designed with body & mind awareness.</span>
        </div>
      </footer>

      {/* FLOAT CTA BUTTON AS IN SCREENSHOT */}
      <div className="fixed bottom-6 right-6 z-30 pointer-events-auto">
        <button
          onClick={() => handleOpenBooking("Introductory Reformer Class", "09:30 AM", "Evelyn Carter")}
          className="bg-primary-green text-white hover:bg-primary-green-light font-semibold py-3 px-5 rounded-xl shadow-lg transition-all duration-300 flex items-center gap-2 cursor-pointer text-xs uppercase tracking-wider"
        >
          <Calendar className="h-4 w-4" />
          <span>Book a class</span>
        </button>
      </div>

      {/* THE INTEGRATED BOOKING MODAL */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedClass={bookingDetails}
      />

    </div>
  );
}
