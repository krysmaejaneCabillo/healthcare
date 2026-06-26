export default function Appointment() {
    return (
        <>
            <body class="bg-teal-50 text-slate-800 antialiased min-h-screen flex flex-col justify-between">

                <main class="py-16 lg:py-24 relative overflow-hidden flex-grow flex items-center">
                    <div class="absolute right-0 top-0 w-96 h-96 bg-[#0a5554]/5 rounded-full filter blur-3xl pointer-events-none"></div>
                    <div class="absolute left-0 bottom-0 w-96 h-96 bg-emerald-500/5 rounded-full filter blur-3xl pointer-events-none"></div>

                    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
                        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

                            <div class="lg:col-span-5 flex flex-col justify-center text-center lg:text-left mt-4 lg:mt-12">
                                <span class="text-xs sm:text-sm font-bold tracking-[0.2em] text-teal-700 uppercase mb-4 block">
                                    Scheduling
                                </span>
                                <h1 class="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.15] mb-6">
                                    Book a Visit With Our Specialists
                                </h1>
                                <p class="text-slate-500 leading-relaxed text-sm sm:text-base mb-8 max-w-md mx-auto lg:mx-0">
                                    Take the first step toward better health. Fill out the form to request your appointment, and our team will get back to you shortly to confirm your slot.
                                </p>

                                <div class="space-y-4 max-w-sm mx-auto lg:mx-0 text-left">
                                    <div class="flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                                        <div class="w-10 h-10 rounded-lg bg-teal-700/10 text-teal-700 flex items-center justify-center shrink-0">
                                            <svg class="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.427 14.768 17.2 13.542a1.733 1.733 0 0 0-2.45 0l-.613.613a1.732 1.732 0 0 1-2.45 0l-1.838-1.84a1.735 1.735 0 0 1 0-2.452l.612-.613a1.735 1.735 0 0 0 0-2.452L9.237 5.572a1.6 1.6 0 0 0-2.45 0c-3.223 3.2-1.702 6.896 1.519 10.117 3.22 3.221 6.914 4.745 10.12 1.535a1.601 1.601 0 0 0 0-2.456Z" />
                                            </svg>

                                        </div>
                                        <div>
                                            <p class="text-xs text-slate-400 font-medium uppercase tracking-wider">Urgent Care Helpline</p>
                                            <p class="text-sm font-bold text-slate-900">(123) 456-7890</p>
                                        </div>
                                    </div>

                                    <div class="flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                                        <div class="w-10 h-10 rounded-lg bg-teal-700/10 text-teal-700 flex items-center justify-center shrink-0">
                                            <svg class="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                            </svg>

                                        </div>
                                        <div>
                                            <p class="text-xs text-slate-400 font-medium uppercase tracking-wider">Operational Hours</p>
                                            <p class="text-sm font-bold text-slate-900">Mon - Sat: 8:00 AM - 6:00 PM</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="lg:col-span-7 w-full">
                                <div class="bg-white rounded-3xl p-6 sm:p-10 shadow-xl shadow-slate-200/60 border border-slate-100/80">
                                    <h3 class="text-2xl font-bold text-slate-900 mb-2">Appointment Request Form</h3>
                                    <p class="text-xs sm:text-sm text-slate-400 mb-8">Please provide precise information to help us prepare for your visit.</p>

                                    <form action="#" class="space-y-6">
                                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div>
                                                <label class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Full Name</label>
                                                <input type="text" placeholder="Krys Cabillo" class="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0a5554] focus:ring-2 focus:ring-[#0a5554]/10 outline-none transition-all placeholder:text-slate-300 text-sm" />
                                            </div>
                                            <div>
                                                <label class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Email Address</label>
                                                <input type="email" placeholder="kryscabillo@gmail.com" class="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0a5554] focus:ring-2 focus:ring-[#0a5554]/10 outline-none transition-all placeholder:text-slate-300 text-sm" />
                                            </div>
                                        </div>

                                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div>
                                                <label class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Phone Number</label>
                                                <input type="tel" placeholder="(555) 000-0000" class="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0a5554] focus:ring-2 focus:ring-[#0a5554]/10 outline-none transition-all placeholder:text-slate-300 text-sm" />
                                            </div>
                                            <div>
                                                <label class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Medical Department</label>
                                                <div class="relative">
                                                    <select class="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0a5554] focus:ring-2 focus:ring-[#0a5554]/10 outline-none transition-all text-sm appearance-none text-slate-600">
                                                        <option value="">Select Service / Department</option>
                                                        <option value="primary">Primary General Care</option>
                                                        <option value="cardiology">Cardiology Dept</option>
                                                        <option value="pediatrics">Pediatric Unit</option>
                                                        <option value="diagnostics">Diagnostics & Lab</option>
                                                    </select>
                                                    <div class="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400 text-xs">
                                                        <i class="fa-solid fa-chevron-down"></i>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div>
                                                <label class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Preferred Date</label>
                                                <input type="date" class="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0a5554] focus:ring-2 focus:ring-[#0a5554]/10 outline-none transition-all text-sm text-slate-600" />
                                            </div>
                                            <div>
                                                <label class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Preferred Time Slot</label>
                                                <div class="relative">
                                                    <select class="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0a5554] focus:ring-2 focus:ring-[#0a5554]/10 outline-none transition-all text-sm appearance-none text-slate-600">
                                                        <option value="">Select preferred time</option>
                                                        <option value="morning">Morning (8:00 AM - 12:00 PM)</option>
                                                        <option value="afternoon">Afternoon (12:00 PM - 4:00 PM)</option>
                                                        <option value="evening">Late Afternoon (4:00 PM - 6:00 PM)</option>
                                                    </select>
                                                    <div class="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400 text-xs">
                                                        <i class="fa-solid fa-chevron-down"></i>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <label class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Symptoms or Additional Notes</label>
                                            <textarea rows="3" placeholder="Briefly describe your medical concerns or reason for your visit..." class="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0a5554] focus:ring-2 focus:ring-[#0a5554]/10 outline-none transition-all placeholder:text-slate-300 text-sm resize-none"></textarea>
                                        </div>

                                        <div class="pt-2">
                                            <button type="submit" class="w-full inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-bold tracking-wider uppercase text-white bg-[#0a5554] rounded-xl hover:bg-[#084443] shadow-lg shadow-[#0a5554]/15 hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5">
                                                Confirm Booking Request
                                            </button>
                                        </div>
                                    </form>

                                </div>
                            </div>

                        </div>
                    </div>
                </main>

            </body>




        </>
    )
}