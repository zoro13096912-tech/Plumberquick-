import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar as CalendarIcon, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  ClipboardList, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Clock, 
  Sparkles, 
  AlertCircle,
  Wrench,
  Loader2
} from 'lucide-react';
import { services } from '../data/websiteData';
import { BookingSubmission } from '../types';

interface BookingFormProps {
  preselectedServiceId: string | null;
  onClearPreseleted: () => void;
}

export default function BookingForm({ preselectedServiceId, onClearPreseleted }: BookingFormProps) {
  // Wizard Steps: 1 = Service, 2 = Date & Time, 3 = Info, 4 = Success
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  
  // Ticket reference number generated on success
  const [ticketNumber, setTicketNumber] = useState('');

  // Form Validation Errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Sync preselectedServiceId when passed from parent
  useEffect(() => {
    if (preselectedServiceId) {
      setSelectedService(preselectedServiceId);
      setStep(1); // Force go to step 1 so they see the prefilled choice
    }
  }, [preselectedServiceId]);

  // Generate safe future dates for beautiful interactive calendar selection
  const getFutureDates = () => {
    const dates = [];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push({
        fullString: d.toISOString().split('T')[0],
        dayName: days[d.getDay()],
        dayNum: d.getDate(),
        month: months[d.getMonth()]
      });
    }
    return dates;
  };

  const datesList = getFutureDates();

  const timeSlots = [
    { id: 'morning', label: '8:00 AM - 12:00 PM', period: 'Morning Slot', popular: true },
    { id: 'afternoon', label: '12:00 PM - 4:00 PM', period: 'Afternoon Slot', popular: false },
    { id: 'evening', label: '4:00 PM - 8:00 PM', period: 'Evening / Overtime', popular: false }
  ];

  const handleServiceSelect = (id: string) => {
    setSelectedService(id);
    setErrors({ ...errors, service: '' });
  };

  const handleDateSelect = (dateStr: string) => {
    setSelectedDate(dateStr);
    setErrors({ ...errors, date: '' });
  };

  const handleTimeSelect = (slotLabel: string) => {
    setSelectedTimeSlot(slotLabel);
    setErrors({ ...errors, timeSlot: '' });
  };

  const validateStep = () => {
    const newErrors: { [key: string]: string } = {};

    if (step === 1) {
      if (!selectedService) newErrors.service = 'Please select a service category to continue.';
    } else if (step === 2) {
      if (!selectedDate) newErrors.date = 'Please choose your preferred appointment date.';
      if (!selectedTimeSlot) newErrors.timeSlot = 'Please select a convenient arrival time window.';
    } else if (step === 3) {
      if (!name.trim()) newErrors.name = 'Full name is strictly required.';
      if (!phone.trim()) {
        newErrors.phone = 'Phone number is required for dispatch confirmations.';
      } else if (!/^\d{10,15}$/.test(phone.replace(/[\s()-]/g, ''))) {
        newErrors.phone = 'Please provide a valid 10-digit primary phone number.';
      }
      if (!email.trim()) {
        newErrors.email = 'Email address is required.';
      } else if (!/\S+@\S+\.\S+/.test(email)) {
        newErrors.email = 'Please enter a valid email address.';
      }
      if (!address.trim()) newErrors.address = 'Service address is required to dispatch the technician.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep()) return;

    setIsSubmitting(true);

    // Simulate reliable dispatch API transmission
    setTimeout(() => {
      setIsSubmitting(false);
      const generatedRef = `PQ-${Math.floor(10000 + Math.random() * 90000)}`;
      setTicketNumber(generatedRef);
      setStep(4);
      onClearPreseleted();
    }, 1500);
  };

  const handleReset = () => {
    setSelectedService('');
    setSelectedDate('');
    setSelectedTimeSlot('');
    setName('');
    setPhone('');
    setEmail('');
    setAddress('');
    setNotes('');
    setTicketNumber('');
    setStep(1);
  };

  // Get service details helper
  const getSelectedServiceDetails = () => {
    return services.find(s => s.id === selectedService);
  };

  return (
    <section id="book-now" className="bg-slate-900 py-24 sm:py-32 relative overflow-hidden text-white border-t border-slate-900">
      {/* Background decoration elements */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-teal-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs text-blue-400 font-extrabold tracking-widest uppercase font-mono bg-blue-500/10 px-4 py-1.5 rounded-full border border-blue-500/15">
            CONVENIENT ONLINE DIAGNOSTICS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4">
            Book Your Plumber Online
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3 font-normal">
            No credit card required upfront. Choose a time window, tell us what’s wrong, and we’ll immediately align a local service team.
          </p>
        </div>

        {/* Dynamic Wizard Container */}
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {/* Progress Indicator */}
          {step < 4 && (
            <div className="mb-10">
              <div className="flex justify-between items-center text-xs text-slate-400 font-mono tracking-wider uppercase mb-3 px-1">
                <span>WIZARD PROGRESS MODEL</span>
                <span className="text-blue-400 font-bold">STEP {step} / 3</span>
              </div>
              <div className="w-full bg-slate-900/80 rounded-full h-2.5 p-0.5 border border-slate-800">
                <div 
                  id="booking-wizard-progress"
                  className="bg-gradient-to-r from-blue-500 to-sky-400 h-full rounded-full transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3.5 text-[10px] uppercase tracking-wider text-center font-mono font-bold">
                <span className={`${step >= 1 ? 'text-blue-400' : 'text-slate-600'}`}>1. Service</span>
                <span className={`${step >= 2 ? 'text-blue-400' : 'text-slate-600'}`}>2. Date & Time</span>
                <span className={`${step >= 3 ? 'text-blue-400' : 'text-slate-600'}`}>3. Location</span>
              </div>
            </div>
          )}

          {/* Form Actions */}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* STEP 1: SERVICE CHOICE */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg sm:text-xl font-bold mb-1.5 flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-blue-400 shrink-0" />
                    Which repair specialty do you require?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400">Select one major category. Technicians will evaluate additional items on-site.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map((service) => (
                    <button
                      type="button"
                      key={service.id}
                      onClick={() => handleServiceSelect(service.id)}
                      className={`relative text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                        selectedService === service.id
                          ? 'border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/10'
                          : 'border-slate-800/80 bg-slate-900/40 hover:border-slate-700/60 hover:bg-slate-900/60'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className={`text-sm sm:text-base font-bold ${
                          selectedService === service.id ? 'text-blue-400' : 'text-white'
                        }`}>
                          {service.title}
                        </span>
                        {selectedService === service.id && (
                          <div className="bg-blue-500 p-0.5 rounded-full">
                            <Check className="w-3.5 h-3.5 text-white" />
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-2">{service.description}</p>
                      
                      <div className="mt-3 pt-2.5 border-t border-slate-900 flex justify-between items-center text-[10px] font-mono">
                        <span className="text-slate-400">Upfront Rate:</span>
                        <span className="font-bold text-slate-200">{service.startingPrice} Diagnostics</span>
                      </div>
                    </button>
                  ))}
                </div>

                {errors.service && (
                  <p className="text-red-400 text-xs flex items-center gap-1.5 bg-red-400/10 border border-red-400/20 px-3.5 py-2.5 rounded-xl font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {errors.service}
                  </p>
                )}

                <div className="pt-4 border-t border-slate-900 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold rounded-xl text-sm hover:opacity-95 cursor-pointer flex items-center gap-1.5"
                  >
                    Continue to Date & Time
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: DATE & TIME WINDOW */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg sm:text-xl font-bold mb-1.5 flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-blue-400 shrink-0" />
                    Choose Your Preferred Service Arrival Window
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400">Our dispatch center guarantees technicians will arrive within the selected 4-hour slot.</p>
                </div>

                {/* Horizontal Calendar Cards */}
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase font-mono block mb-3">
                    Available Scheduled Days (Same & Next Day Available)
                  </label>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                    {datesList.map((d, i) => {
                      const isSelected = selectedDate === d.fullString;
                      const isToday = i === 0;
                      return (
                        <button
                          type="button"
                          key={d.fullString}
                          onClick={() => handleDateSelect(d.fullString)}
                          className={`p-3 rounded-xl border flex flex-col items-center justify-center cursor-pointer transition-all ${
                            isSelected
                              ? 'border-blue-500 bg-blue-500/15 shadow-md shadow-blue-500/10'
                              : 'border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-900'
                          }`}
                        >
                          <span className="text-[9px] font-mono uppercase text-slate-400 tracking-wider">
                            {d.dayName}
                          </span>
                          <span className={`text-base sm:text-lg font-black mt-1 ${
                            isSelected ? 'text-blue-400' : 'text-slate-100'
                          }`}>
                            {d.dayNum}
                          </span>
                          <span className="text-[9px] text-slate-500 uppercase mt-0.5">
                            {d.month}
                          </span>
                          {isToday && (
                            <span className="text-[7px] font-bold text-teal-400 bg-teal-500/10 px-1 rounded border border-teal-500/15 mt-1">
                              TODAY
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slot Selection */}
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase font-mono block mb-3">
                    Select Your Arrival Window Option
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {timeSlots.map((slot) => {
                      const isSelected = selectedTimeSlot === slot.label;
                      return (
                        <button
                          type="button"
                          key={slot.id}
                          onClick={() => handleTimeSelect(slot.label)}
                          className={`p-4 rounded-xl border flex flex-col text-left cursor-pointer transition-all ${
                            isSelected
                              ? 'border-blue-500 bg-blue-500/10 shadow-md'
                              : 'border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-900'
                          }`}
                        >
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wide font-mono">
                              {slot.period}
                            </span>
                            {slot.popular && (
                              <span className="text-[7px] font-extrabold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20 font-mono tracking-wider">
                                MOST POPULAR
                              </span>
                            )}
                          </div>
                          <span className={`text-base font-bold mt-1 ${
                            isSelected ? 'text-blue-400' : 'text-slate-100'
                          }`}>
                            {slot.label}
                          </span>
                          <span className="text-[10px] text-slate-500 flex items-center gap-1.5 mt-2.5">
                            <Clock className="w-3.5 h-3.5 text-blue-400" />
                            Pre-call 30m prior to arrival
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Errors display */}
                {(errors.date || errors.timeSlot) && (
                  <p className="text-red-400 text-xs flex items-center gap-1.5 bg-red-400/10 border border-red-400/20 px-3.5 py-2.5 rounded-xl font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {errors.date || errors.timeSlot}
                  </p>
                )}

                <div className="pt-4 border-t border-slate-900 flex justify-between">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-5 py-3 border border-slate-800 hover:border-slate-700 bg-slate-900 text-slate-300 hover:text-white font-bold rounded-xl text-xs sm:text-sm cursor-pointer flex items-center gap-1"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold rounded-xl text-xs sm:text-sm hover:opacity-95 cursor-pointer flex items-center gap-1.5"
                  >
                    Continue to Location Info
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: CONTACT FORM & ADDRESS */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg sm:text-xl font-bold mb-1.5 flex items-center gap-2">
                    <User className="w-5 h-5 text-blue-400 shrink-0" />
                    Tell Us About Your Location & Project
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400">Your details remain private and are strictly used to schedule the plumbing vehicle.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-mono uppercase tracking-wider block font-bold">Your Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                      <input
                        type="text"
                        placeholder="e.g. John Doe"
                        value={name}
                        onChange={(e) => { setName(e.target.value); setErrors({...errors, name: ''}); }}
                        className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-850 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500 outline-none transition-colors text-sm"
                      />
                    </div>
                    {errors.name && <p className="text-red-400 text-xs font-medium font-mono">{errors.name}</p>}
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-mono uppercase tracking-wider block font-bold">Phone Number *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                      <input
                        type="tel"
                        placeholder="e.g. 8005557842"
                        value={phone}
                        onChange={(e) => { setPhone(e.target.value); setErrors({...errors, phone: ''}); }}
                        className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-850 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500 outline-none transition-colors text-sm"
                      />
                    </div>
                    {errors.phone && <p className="text-red-400 text-xs font-medium font-mono">{errors.phone}</p>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-mono uppercase tracking-wider block font-bold">Email Address *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                      <input
                        type="email"
                        placeholder="e.g. john@house.com"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setErrors({...errors, email: ''}); }}
                        className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-850 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500 outline-none transition-colors text-sm"
                      />
                    </div>
                    {errors.email && <p className="text-red-400 text-xs font-medium font-mono">{errors.email}</p>}
                  </div>

                  {/* Service address */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-mono uppercase tracking-wider block font-bold">Service Street Address *</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                      <input
                        type="text"
                        placeholder="e.g. 128 Custom Drive, Oakville"
                        value={address}
                        onChange={(e) => { setAddress(e.target.value); setErrors({...errors, address: ''}); }}
                        className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-850 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500 outline-none transition-colors text-sm"
                      />
                    </div>
                    {errors.address && <p className="text-red-400 text-xs font-medium font-mono">{errors.address}</p>}
                  </div>
                </div>

                {/* Additional Notes */}
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-mono uppercase tracking-wider block font-bold">Tell us what's happening (Optional)</label>
                  <div className="relative">
                    <ClipboardList className="absolute left-3 top-3.5 w-4.5 h-4.5 text-slate-500" />
                    <textarea
                      rows={3}
                      placeholder="e.g. Kitchen tap is dripping rapidly, water shutoff under sink is stuck..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-850 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500 outline-none transition-colors text-sm resize-none"
                    />
                  </div>
                </div>

                {/* Display Service pricing Preview */}
                {selectedService && (
                  <div className="bg-slate-905 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-wider">YOUR ESTIMATED PRICING</p>
                      <p className="text-xs text-slate-300">Category: <strong className="text-white font-bold">{getSelectedServiceDetails()?.title}</strong></p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-slate-400">Diagnostics</p>
                      <p className="text-xl font-extrabold text-blue-400">{getSelectedServiceDetails()?.startingPrice}</p>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-900 flex justify-between">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-5 py-3 border border-slate-800 hover:border-slate-700 bg-slate-900 text-slate-300 hover:text-white font-bold rounded-xl text-xs sm:text-sm cursor-pointer flex items-center gap-1"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3 bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 disabled:opacity-80 text-white font-black rounded-xl text-xs sm:text-sm hover:opacity-95 cursor-pointer flex items-center gap-1.5"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        Transmitting Ticket...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4.5 h-4.5 text-white" />
                        Confirm Booking & Dispatch Plumber
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: SUCCESS TICKET SCREEN */}
            {step === 4 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 space-y-8"
              >
                <div className="inline-flex p-4 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-2">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 animate-bounce" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    Your Plumber is Confirmed!
                  </h3>
                  <p className="text-slate-400 text-sm max-w-lg mx-auto">
                    Excellent! We generated dispatch ticket <span className="font-mono text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-xs select-all">{ticketNumber}</span> for your records.
                  </p>
                </div>

                {/* Ticket Receipt design */}
                <div className="max-w-md mx-auto bg-slate-901 border border-slate-850 rounded-2xl p-5 text-left text-xs sm:text-sm space-y-4">
                  <div className="border-b border-slate-900 pb-3 flex justify-between items-center text-[10px] font-mono tracking-wider text-slate-500">
                    <span>PLUMBQUICK INC. DISPATCH</span>
                    <span className="text-emerald-400 font-bold uppercase flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      ACTIVE TICKET
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-y-3.5 gap-x-2 text-slate-400">
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 block">CLIENT</span>
                      <strong className="text-white font-bold">{name}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 block">TECH ASSIGNED</span>
                      <strong className="text-blue-400 font-bold">Dave K. (Senior Specialist)</strong>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 block">SERVICE WINDOW</span>
                      <strong className="text-white font-semibold">{selectedDate} ({selectedTimeSlot})</strong>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 block">ADDRESS</span>
                      <strong className="text-white font-semibold line-clamp-1">{address}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 block">SERVICE DETAILS</span>
                      <strong className="text-white font-semibold">{getSelectedServiceDetails()?.title}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 block">DIAGNOSTIC CHARGE</span>
                      <strong className="text-emerald-400 font-bold font-mono">{getSelectedServiceDetails()?.startingPrice} (Waived upon repair)</strong>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-900">
                    <p className="text-[11px] leading-relaxed text-slate-400 flex items-start gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>
                        Our technician will call your primary phone <strong className="text-white font-semibold">({phone})</strong> exactly 30 minutes before arrival. Please keep your phone active.
                      </span>
                    </p>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full sm:w-auto px-6 py-3 border border-slate-800 hover:border-slate-700 bg-slate-900 text-slate-300 font-semibold rounded-xl text-xs sm:text-sm cursor-pointer"
                  >
                    Modify Booking details
                  </button>
                  <a
                    href="tel:18005557842"
                    className="w-full sm:w-auto px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Phone className="w-4 h-4 animate-bounce" />
                    Call Emergency helpline for faster dispatch
                  </a>
                </div>
              </motion.div>
            )}

          </form>
        </div>
      </div>
    </section>
  );
}
