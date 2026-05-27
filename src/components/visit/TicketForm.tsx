"use client";

import { useBookingStore } from "@/store/bookingStore";
import { motion, AnimatePresence } from "framer-motion";
import { format, addDays, isWeekend } from "date-fns";
import { ChevronRight, ChevronLeft, Calendar as CalendarIcon, Users, Sparkles } from "lucide-react";

export function TicketForm() {
  const { step, setStep, date, setDate, timeSlot, setTimeSlot, guests, updateGuests, addons, toggleAddon } = useBookingStore();

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const availableDates = Array.from({ length: 14 }).map((_, i) => addDays(new Date(), i + 1));
  const timeSlots = ["09:00 AM", "10:30 AM", "12:00 PM", "01:30 PM", "03:00 PM", "04:30 PM"];

  return (
    <div className="w-full max-w-2xl mx-auto bg-glass-frosted backdrop-blur-2xl border border-white/20 p-8 md:p-12 rounded-3xl shadow-xl overflow-hidden relative">
      
      {/* Progress */}
      <div className="flex gap-2 mb-10">
        {[1, 2, 3].map(i => (
          <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= step ? 'bg-forest-900' : 'bg-forest-900/10'}`} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 1: Date & Time */}
        {step === 1 && (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-3 mb-6">
              <CalendarIcon className="text-forest-600" />
              <h2 className="font-display text-3xl text-forest-900">When will you visit?</h2>
            </div>
            
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 mb-8">
              {availableDates.map(d => {
                const isSelected = date && format(date, 'yyyy-MM-dd') === format(d, 'yyyy-MM-dd');
                const isWknd = isWeekend(d);
                return (
                  <button
                    key={d.toISOString()}
                    onClick={() => setDate(d)}
                    className={`flex flex-col items-center p-3 rounded-2xl transition-all duration-300 border ${
                      isSelected 
                        ? 'bg-forest-900 text-earth-cream border-forest-900 shadow-md' 
                        : 'bg-white/50 text-forest-800 border-white/20 hover:border-forest-900/40 hover:bg-white/80'
                    }`}
                  >
                    <span className="text-xs uppercase tracking-widest opacity-80 mb-1">{format(d, 'EEE')}</span>
                    <span className="font-display text-xl">{format(d, 'd')}</span>
                    {isWknd && <span className={`w-1 h-1 rounded-full mt-2 ${isSelected ? 'bg-earth-cream' : 'bg-earth-warm'}`} />}
                  </button>
                )
              })}
            </div>

            {date && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mb-8">
                <h3 className="font-sans text-sm tracking-widest uppercase text-forest-600 mb-4">Available Times</h3>
                <div className="grid grid-cols-3 gap-3">
                  {timeSlots.map(time => (
                    <button
                      key={time}
                      onClick={() => setTimeSlot(time)}
                      className={`py-3 rounded-xl font-sans text-sm transition-all duration-300 border ${
                        timeSlot === time 
                          ? 'bg-forest-600 text-earth-cream border-forest-600' 
                          : 'bg-transparent text-forest-800 border-forest-900/20 hover:border-forest-900/40'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            <button 
              disabled={!date || !timeSlot}
              onClick={nextStep}
              className="mt-4 flex items-center justify-center gap-2 w-full py-4 rounded-full bg-forest-900 text-earth-cream font-sans font-medium tracking-wide disabled:opacity-50 disabled:cursor-not-allowed hover:bg-forest-800 transition-colors"
            >
              Continue to Guests <ChevronRight size={18} />
            </button>
          </motion.div>
        )}

        {/* STEP 2: Guests */}
        {step === 2 && (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col"
          >
            <button onClick={prevStep} className="self-start mb-6 text-forest-600 flex items-center hover:text-forest-900 transition-colors">
              <ChevronLeft size={16} /> <span className="text-sm font-sans uppercase tracking-widest ml-1">Back</span>
            </button>
            <div className="flex items-center gap-3 mb-8">
              <Users className="text-forest-600" />
              <h2 className="font-display text-3xl text-forest-900">Who is coming?</h2>
            </div>

            <div className="flex flex-col gap-6 mb-10">
              {[
                { type: 'adults' as const, label: 'Adults', desc: 'Ages 13+', price: '$35' },
                { type: 'children' as const, label: 'Children', desc: 'Ages 3-12', price: '$15' },
                { type: 'members' as const, label: 'Members', desc: 'Valid ID required', price: 'Free' },
              ].map(guest => (
                <div key={guest.type} className="flex items-center justify-between p-4 rounded-2xl bg-white/40 border border-white/20">
                  <div>
                    <h3 className="font-sans font-medium text-forest-900 text-lg">{guest.label}</h3>
                    <p className="font-sans text-sm text-forest-600">{guest.desc} • {guest.price}</p>
                  </div>
                  <div className="flex items-center gap-4 bg-white/50 rounded-full px-2 py-1 border border-forest-900/10">
                    <button onClick={() => updateGuests(guest.type, guests[guest.type] - 1)} className="w-8 h-8 flex items-center justify-center rounded-full text-forest-900 hover:bg-white transition-colors">-</button>
                    <span className="font-sans font-medium w-4 text-center">{guests[guest.type]}</span>
                    <button onClick={() => updateGuests(guest.type, guests[guest.type] + 1)} className="w-8 h-8 flex items-center justify-center rounded-full text-forest-900 hover:bg-white transition-colors">+</button>
                  </div>
                </div>
              ))}
            </div>

            <button 
              disabled={guests.adults + guests.children + guests.members === 0}
              onClick={nextStep}
              className="mt-auto flex items-center justify-center gap-2 w-full py-4 rounded-full bg-forest-900 text-earth-cream font-sans font-medium tracking-wide disabled:opacity-50 hover:bg-forest-800 transition-colors"
            >
              Enhance Visit <ChevronRight size={18} />
            </button>
          </motion.div>
        )}

        {/* STEP 3: Enhancements */}
        {step === 3 && (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col"
          >
            <button onClick={prevStep} className="self-start mb-6 text-forest-600 flex items-center hover:text-forest-900 transition-colors">
              <ChevronLeft size={16} /> <span className="text-sm font-sans uppercase tracking-widest ml-1">Back</span>
            </button>
            <div className="flex items-center gap-3 mb-8">
              <Sparkles className="text-forest-600" />
              <h2 className="font-display text-3xl text-forest-900">Curate Your Experience</h2>
            </div>

            <div className="flex flex-col gap-4 mb-10">
              {[
                { id: 'guidebook', label: 'Botanical Guidebook', desc: 'A beautiful hardcover guide to the sanctuary.', price: '+$25' },
                { id: 'picnic', label: 'Artisan Picnic Basket', desc: 'Curated local cheeses, fruits, and sparkling cider for two.', price: '+$65' },
                { id: 'tour', label: 'Guided Sunset Walk', desc: 'Join a master gardener for an exclusive twilight tour.', price: '+$40' },
              ].map(addon => {
                const isSelected = addons.includes(addon.id);
                return (
                  <button 
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    className={`text-left flex items-start justify-between p-5 rounded-2xl transition-all duration-300 border ${
                      isSelected 
                        ? 'bg-forest-900/5 border-forest-900/30' 
                        : 'bg-white/40 border-white/20 hover:border-forest-900/20 hover:bg-white/60'
                    }`}
                  >
                    <div>
                      <h3 className="font-sans font-medium text-forest-900">{addon.label}</h3>
                      <p className="font-sans text-sm text-forest-600 mt-1 pr-4">{addon.desc}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="font-sans font-medium text-forest-800">{addon.price}</span>
                      <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${isSelected ? 'bg-forest-900 border-forest-900' : 'bg-transparent border-forest-900/30'}`}>
                        {isSelected && <div className="w-2 h-2 bg-earth-cream rounded-full" />}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            <button 
              className="mt-auto flex items-center justify-center w-full py-4 rounded-full bg-forest-900 text-earth-cream font-sans font-medium tracking-wide hover:bg-forest-800 transition-colors shadow-xl shadow-forest-900/20"
            >
              Complete Reservation
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
