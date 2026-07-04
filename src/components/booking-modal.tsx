"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, User, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedClass: {
    name: string;
    time: string;
    instructor: string;
    date: string;
  } | null;
}

export default function BookingModal({ isOpen, onClose, selectedClass }: BookingModalProps) {
  const [step, setStep] = useState<"form" | "loading" | "success">("form");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", terms: false });

  // Reset state when modal closes/opens
  useEffect(() => {
    if (isOpen) {
      setStep("form");
      setFormData({ name: "", email: "", phone: "", terms: false });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.terms) return;
    
    setStep("loading");
    setTimeout(() => {
      setStep("success");
    }, 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black"
        />

        {/* Modal Drawer content */}
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 30, stiffness: 200 }}
          className="relative z-10 h-full w-full max-w-lg bg-white p-8 md:p-12 shadow-2xl flex flex-col justify-between overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-light-sage pb-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-accent-sage font-medium">AURA Studio Booking</span>
              <h3 className="font-serif text-2xl md:text-3xl text-primary-green mt-1">Reserve Your Spot</h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-accent-sage hover:text-primary-green hover:bg-light-sage rounded-full transition-colors cursor-pointer"
              aria-label="Close booking modal"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 py-8 flex flex-col justify-center">
            {step === "form" && selectedClass && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {/* Selected Class Details */}
                <div className="bg-light-sage/40 rounded-2xl p-6 border border-light-sage/80 mb-8">
                  <span className="inline-block px-3 py-1 bg-primary-green text-white text-[10px] uppercase tracking-widest font-semibold rounded-full mb-3">
                    Selected Session
                  </span>
                  <h4 className="font-serif text-xl text-primary-green font-medium mb-4">{selectedClass.name}</h4>
                  <div className="space-y-2.5 text-sm text-text-dark/95">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-accent-sage flex-shrink-0" />
                      <span>{selectedClass.date}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="h-4 w-4 text-accent-sage flex-shrink-0" />
                      <span>{selectedClass.time}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <User className="h-4 w-4 text-accent-sage flex-shrink-0" />
                      <span>Led by <strong className="text-primary-green">{selectedClass.instructor}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-accent-sage font-semibold mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Evelyn Carter"
                      className="w-full bg-white border border-light-sage hover:border-accent-sage focus:border-primary-green focus:ring-1 focus:ring-primary-green outline-none py-3 px-4 rounded-xl text-text-dark transition-all placeholder:text-text-muted/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-accent-sage font-semibold mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="evelyn@example.com"
                      className="w-full bg-white border border-light-sage hover:border-accent-sage focus:border-primary-green focus:ring-1 focus:ring-primary-green outline-none py-3 px-4 rounded-xl text-text-dark transition-all placeholder:text-text-muted/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-accent-sage font-semibold mb-2">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 019-2834"
                      className="w-full bg-white border border-light-sage hover:border-accent-sage focus:border-primary-green focus:ring-1 focus:ring-primary-green outline-none py-3 px-4 rounded-xl text-text-dark transition-all placeholder:text-text-muted/50"
                    />
                  </div>

                  <div className="pt-2">
                    <label className="flex items-start gap-3 cursor-pointer text-xs text-text-muted select-none">
                      <input
                        type="checkbox"
                        required
                        checked={formData.terms}
                        onChange={(e) => setFormData({ ...formData, terms: e.target.checked })}
                        className="mt-0.5 accent-primary-green rounded"
                      />
                      <span>
                        I agree to the <span className="underline text-primary-green font-medium">Studio Policy</span> and cancellation terms (minimum 12 hours notice prior to class).
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary-green text-white hover:bg-primary-green-light font-medium py-4 px-6 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer mt-6"
                  >
                    <span>Confirm Reservation</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </motion.div>
            )}

            {step === "loading" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center text-center py-12"
              >
                <div className="relative w-16 h-16 mb-6">
                  {/* Outer spinning ring */}
                  <div className="absolute inset-0 rounded-full border-4 border-light-sage border-t-primary-green animate-spin" />
                  {/* Center static spot */}
                  <div className="absolute inset-4 rounded-full bg-light-sage/40" />
                </div>
                <h4 className="font-serif text-xl text-primary-green mb-2">Connecting with AURA Studio...</h4>
                <p className="text-sm text-text-muted max-w-xs">Securing your spot in the session. Thank you for your patience.</p>
              </motion.div>
            )}

            {step === "success" && selectedClass && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center py-6"
              >
                <div className="w-16 h-16 bg-light-sage rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="h-10 w-10 text-primary-green animate-bounce" />
                </div>
                
                <span className="text-xs uppercase tracking-widest text-accent-sage font-semibold mb-2">Booking Confirmed</span>
                <h4 className="font-serif text-2xl md:text-3xl text-primary-green mb-6">You're All Set!</h4>

                <div className="w-full bg-cream rounded-2xl p-6 border border-light-sage/50 text-left space-y-4 mb-8">
                  <div className="border-b border-light-sage/40 pb-3">
                    <span className="text-[10px] uppercase text-text-muted">Class Name</span>
                    <p className="font-serif text-lg text-primary-green font-medium mt-0.5">{selectedClass.name}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] uppercase text-text-muted">Date</span>
                      <p className="text-sm text-text-dark font-medium mt-0.5">{selectedClass.date}</p>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-text-muted">Time</span>
                      <p className="text-sm text-text-dark font-medium mt-0.5">{selectedClass.time}</p>
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-text-muted">Studio Instructor</span>
                    <p className="text-sm text-text-dark font-medium mt-0.5">{selectedClass.instructor}</p>
                  </div>
                </div>

                <p className="text-xs text-text-muted mb-8 max-w-sm">
                  We look forward to moving with you. A confirmation ticket and welcome details have been sent to your email. Please arrive 10 minutes prior to session start.
                </p>

                <button
                  onClick={onClose}
                  className="w-full border border-primary-green text-primary-green hover:bg-light-sage/50 font-medium py-3.5 px-6 rounded-xl transition-all cursor-pointer"
                >
                  Close & View Schedule
                </button>
              </motion.div>
            )}
          </div>

          {/* Footer details */}
          <div className="border-t border-light-sage/60 pt-6 flex items-center justify-between text-xs text-text-muted">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-accent-sage" />
              <span>Safe & Secure Booking</span>
            </div>
            <span>Need help? Contact support</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
