export default function Contact() {
    return (
        <>

            <div class="bg-teal-50 text-slate-700 antialiased">


                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-4 text-center">
                    <span class="text-[11px] font-bold tracking-widest text-teal-700 uppercase block mb-3">Get In Touch</span>
                    <h1 class="serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-[1.2] mb-4">
                        We’re Here to Help You
                    </h1>
                    <p class="text-sm sm:text-base text-gray-500 max-w-xl mx-auto leading-relaxed">
                        Have questions about our services, insurance, or scheduling? Reach out to our team, and we will get back to you as soon as possible.
                    </p>
                </div>


                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">


                        <div class="lg:col-span-5 space-y-6">


                            <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-start space-x-4">
                                <div class="text-teal-700 bg-teal-50 p-3 rounded-xl shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 class="font-semibold text-gray-900 text-sm mb-1">Appointments & Support</h3>
                                    <p class="text-xs text-gray-500 mb-2">Call us directly for urgent booking options.</p>
                                    <p class="text-sm font-semibold text-teal-700">(123) 456-7890</p>
                                </div>
                            </div>


                            <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-start space-x-4">
                                <div class="text-teal-700 bg-teal-50 p-3 rounded-xl shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 class="font-semibold text-gray-900 text-sm mb-1">Our Practice Location</h3>
                                    <p class="text-xs text-gray-500 mb-2">Conveniently located with accessible parking spaces.</p>
                                    <p class="text-sm font-semibold text-gray-800">123 Medical Center Blvd, Suite 400<br/>Healthcare City, HC 54321</p>
                                </div>
                            </div>

                            <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-start space-x-4">
                                <div class="text-teal-700 bg-teal-50 p-3 rounded-xl shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 class="font-semibold text-gray-900 text-sm mb-1">Operating Hours</h3>
                                    <div class="text-xs text-gray-500 space-y-1 mt-2">
                                        <div class="flex justify-between w-48"><span>Monday – Friday:</span> <span class="font-medium text-gray-700">8:00 AM – 5:00 PM</span></div>
                                        <div class="flex justify-between w-48"><span>Saturday:</span> <span class="font-medium text-gray-700">9:00 AM – 1:00 PM</span></div>
                                        <div class="flex justify-between w-48"><span>Sunday:</span> <span class="font-medium text-red-600">Closed</span></div>
                                    </div>
                                </div>
                            </div>

                        </div>


                        <div class="lg:col-span-7 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-10 relative">

                            <div class="absolute right-4 bottom-4 text-gray-100 pointer-events-none z-0 hidden sm:block">
                                <svg width="80" height="80" fill="currentColor"><pattern id="dots" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5"></circle></pattern><rect width="80" height="80" fill="url(#dots)"></rect></svg>
                            </div>

                            <form class="space-y-5 relative z-10">
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                    <div>
                                        <label class="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">First Name</label>
                                        <input type="text" placeholder="Krys" class="w-full text-sm px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#044335] focus:bg-white transition-all" />
                                    </div>

                                    <div>
                                        <label class="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Last Name</label>
                                        <input type="text" placeholder="Cabillo" class="w-full text-sm px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#044335] focus:bg-white transition-all" />
                                    </div>
                                </div>

                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                    <div>
                                        <label class="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Email Address</label>
                                        <input type="email" placeholder="kryscabillo@gmail.com" class="w-full text-sm px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#044335] focus:bg-white transition-all" />
                                    </div>

                                    <div>
                                        <label class="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Phone Number</label>
                                        <input type="tel" placeholder="(123) 456-7890" class="w-full text-sm px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#044335] focus:bg-white transition-all" />
                                    </div>
                                </div>


                                <div>
                                    <label class="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Reason for Contact</label>
                                    <select class="w-full text-sm px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#044335] focus:bg-white transition-all text-gray-500">
                                        <option>General Inquiry</option>
                                        <option>Insurance Question</option>
                                        <option>Feedback & Suggestions</option>
                                    </select>
                                </div>


                                <div>
                                    <label class="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Your Message</label>
                                    <textarea rows="4" placeholder="How can we assist you today?..." class="w-full text-sm px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#044335] focus:bg-white transition-all resize-none"></textarea>
                                </div>

                                <div class="pt-2">
                                    <button type="button" class="w-full sm:w-auto inline-flex items-center justify-center bg-[#044335] hover:bg-[#033429] text-white text-xs font-semibold tracking-wider uppercase px-8 py-4 rounded-lg transition-all shadow-sm group">
                                        <span>Send Message</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-4 h-4 ml-3 transform group-hover:translate-x-1 transition-transform">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                        </svg>
                                    </button>
                                </div>
                            </form>
                        </div>

                    </div>
                </div>

                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                    <div class="w-full h-80 bg-slate-200 rounded-2xl overflow-hidden relative shadow-inner border border-gray-200/60">

                        <div class="absolute inset-0 bg-cover bg-center opacity-70 filter grayscale contrast-125 bg-[url('https://plus.unsplash.com/premium_photo-1677025010781-de5c890c862a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTZ8fHdvcmxkJTIwbWFwJTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D')] bg-cover no-repeat"></div>
                        <div class="absolute inset-0 bg-[#044335]/5 mix-blend-multiply"></div>

                        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                            <div class="w-10 h-10 bg-[#044335] text-white rounded-full flex items-center justify-center shadow-lg animate-bounce border-2 border-white">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">
                                    <path fill-rule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742c1.008-.704 2.208-1.722 3.132-2.92 1.857-2.412 3.09-5.542 3.09-8.746-.003-4.346-3.41-7.888-7.792-7.888-4.382 0-7.79 3.542-7.79 7.888 0 3.204 1.234 6.334 3.093 8.746.923 1.198 2.123 2.217 3.13 2.92.515.359.886.616 1.144.742zm1.71-15.601a1.75 1.75 0 11-3.5 0 1.75 1.75 0 013.5 0z" clip-rule="evenodd" />
                                </svg>
                            </div>
                            <span class="bg-gray-900/90 backdrop-blur-sm text-white font-medium text-[11px] px-2.5 py-1 rounded-md mt-2 shadow-sm whitespace-nowrap">Medical Center Practice</span>
                        </div>
                    </div>
                </div>

            </div>


            

        </>
    )
}