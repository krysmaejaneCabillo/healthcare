export default function Home() {
    return (
        <>
            <div class="bg-teal-50 text-slate-800 antialiased overflow-x-hidden items-center">

                <section class="relative min-h-[calc(100vh-80px)] flex items-center lg:py-0 py-12">
                    <div class="absolute inset-0 bg-gradient-to-br from-[#0a5554]/5 via-transparent to-transparent pointer-events-none"></div>

                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                            <div class="lg:col-span-6 flex flex-col justify-center text-center lg:text-left z-10">

                                <span class="text-[10px] font-bold tracking-[0.2em] text-[#0a5554] mt-[92px] uppercase mb-4 sm:mb-6 block">
                                    Compassionate. Trusted. Exceptional Care.
                                </span>

                                <h1 class="text-[80px] text-slate-900 tracking-tight leading-[1.1] mb-6 font-serif">
                                    Your Health <br class="hidden sm:inline" />
                                    <span class="text-slate-900">Our Priority</span>
                                </h1>

                                <p class="text-[18px] sm:text-lg w-100 text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8 sm:mb-10">
                                    We provide personalized, high-quality healthcare with compassion and expertise you can trust.
                                </p>

                                <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10 sm:mb-12">
                                    <a href="#book" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-bold tracking-wider uppercase text-white bg-[#0a5554] rounded-xl hover:bg-[#084443] shadow-lg shadow-[#0a5554]/20 hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 group">
                                        Book Appointment
                                        <svg class="w-6 h-6  text-xs transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                                        </svg>

                                    </a>
                                    <a href="#" class="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-sm font-bold tracking-wider uppercase text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 shadow-sm transition-all duration-200 transform hover:-translate-y-0.5">
                                        Learn More
                                    </a>
                                </div>

                                <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                                    <div class="flex -space-x-3.5 overflow-hidden">
                                        <img class="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover object-top" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200" alt="Patient avatar" />
                                        <img class="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover object-top" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200" alt="Patient avatar" />
                                        <img class="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover object-top" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200" alt="Patient avatar" />
                                        <img class="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover object-top" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200" alt="Patient avatar" />
                                    </div>

                                    <div class="flex sm:items-start items-center gap-1">
                                        <div class="flex items-center gap-1 text-[#0a5554]">
                                            <svg class="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                                <path stroke="currentColor" stroke-width="2" d="M11.083 5.104c.35-.8 1.485-.8 1.834 0l1.752 4.022a1 1 0 0 0 .84.597l4.463.342c.9.069 1.255 1.2.556 1.771l-3.33 2.723a1 1 0 0 0-.337 1.016l1.03 4.119c.214.858-.71 1.552-1.474 1.106l-3.913-2.281a1 1 0 0 0-1.008 0L7.583 20.8c-.764.446-1.688-.248-1.474-1.106l1.03-4.119A1 1 0 0 0 6.8 14.56l-3.33-2.723c-.698-.571-.342-1.702.557-1.771l4.462-.342a1 1 0 0 0 .84-.597l1.753-4.022Z" />
                                            </svg>
                                            <svg class="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                                <path stroke="currentColor" stroke-width="2" d="M11.083 5.104c.35-.8 1.485-.8 1.834 0l1.752 4.022a1 1 0 0 0 .84.597l4.463.342c.9.069 1.255 1.2.556 1.771l-3.33 2.723a1 1 0 0 0-.337 1.016l1.03 4.119c.214.858-.71 1.552-1.474 1.106l-3.913-2.281a1 1 0 0 0-1.008 0L7.583 20.8c-.764.446-1.688-.248-1.474-1.106l1.03-4.119A1 1 0 0 0 6.8 14.56l-3.33-2.723c-.698-.571-.342-1.702.557-1.771l4.462-.342a1 1 0 0 0 .84-.597l1.753-4.022Z" />
                                            </svg>
                                            <svg class="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                                <path stroke="currentColor" stroke-width="2" d="M11.083 5.104c.35-.8 1.485-.8 1.834 0l1.752 4.022a1 1 0 0 0 .84.597l4.463.342c.9.069 1.255 1.2.556 1.771l-3.33 2.723a1 1 0 0 0-.337 1.016l1.03 4.119c.214.858-.71 1.552-1.474 1.106l-3.913-2.281a1 1 0 0 0-1.008 0L7.583 20.8c-.764.446-1.688-.248-1.474-1.106l1.03-4.119A1 1 0 0 0 6.8 14.56l-3.33-2.723c-.698-.571-.342-1.702.557-1.771l4.462-.342a1 1 0 0 0 .84-.597l1.753-4.022Z" />
                                            </svg>
                                            <svg class="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                                <path stroke="currentColor" stroke-width="2" d="M11.083 5.104c.35-.8 1.485-.8 1.834 0l1.752 4.022a1 1 0 0 0 .84.597l4.463.342c.9.069 1.255 1.2.556 1.771l-3.33 2.723a1 1 0 0 0-.337 1.016l1.03 4.119c.214.858-.71 1.552-1.474 1.106l-3.913-2.281a1 1 0 0 0-1.008 0L7.583 20.8c-.764.446-1.688-.248-1.474-1.106l1.03-4.119A1 1 0 0 0 6.8 14.56l-3.33-2.723c-.698-.571-.342-1.702.557-1.771l4.462-.342a1 1 0 0 0 .84-.597l1.753-4.022Z" />
                                            </svg>
                                            <svg class="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                                <path stroke="currentColor" stroke-width="2" d="M11.083 5.104c.35-.8 1.485-.8 1.834 0l1.752 4.022a1 1 0 0 0 .84.597l4.463.342c.9.069 1.255 1.2.556 1.771l-3.33 2.723a1 1 0 0 0-.337 1.016l1.03 4.119c.214.858-.71 1.552-1.474 1.106l-3.913-2.281a1 1 0 0 0-1.008 0L7.583 20.8c-.764.446-1.688-.248-1.474-1.106l1.03-4.119A1 1 0 0 0 6.8 14.56l-3.33-2.723c-.698-.571-.342-1.702.557-1.771l4.462-.342a1 1 0 0 0 .84-.597l1.753-4.022Z" />
                                            </svg>


                                        </div>
                                        <p class="text-xs sm:text-sm text-slate-500 font-medium">
                                            <span class="text-slate-800 font-semibold">4.9/5</span> from 1,200+ patients
                                        </p>
                                    </div>
                                </div>

                            </div>

                            <div class="lg:col-span-6 relative flex justify-center lg:justify-end w-full">
                                <div class="relative overflow-hidden shadow-2xl mt-[57px] shadow-slate-200/80">
                                    <img
                                        src="https://plus.unsplash.com/premium_photo-1661434835070-6ab992e52f81?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDExNnx8fGVufDB8fHx8fA%3D%3D"
                                        alt="Smiling female doctor with stethoscope"
                                        class="w-[525px] h-[492px] object-cover object-top filter brightness-105 contrast-95"
                                    />
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                <div class="bg-white rounded-2xl max-w-7xl mx-auto mt-10 shadow-sm border border-gray-100 p-6 md:p-8 mb-16 md:mb-24">
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4 divide-y sm:divide-y-0 lg:divide-x divide-gray-100">

                        <div class="flex flex-col items-start lg:px-4 first:pl-0 pt-6 sm:pt-0 first:pt-0">
                            <div class="text-[#115e59] mb-4 bg-teal-50 p-2.5 rounded-xl">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                                </svg>
                            </div>
                            <h3 class="font-semibold text-gray-900 text-base mb-1.5">Expert Doctors</h3>
                            <p class="text-xs text-gray-500 leading-relaxed">Board-certified specialists dedicated to your health.</p>
                        </div>

                        <div class="flex flex-col items-start lg:px-4 pt-6 sm:pt-0">
                            <div class="text-[#115e59] mb-4 bg-teal-50 p-2.5 rounded-xl">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                                </svg>
                            </div>
                            <h3 class="font-semibold text-gray-900 text-base mb-1.5">Easy Appointments</h3>
                            <p class="text-xs text-gray-500 leading-relaxed">Book online in minutes and save your time.</p>
                        </div>

                        <div class="flex flex-col items-start lg:px-4 pt-6 sm:pt-0">
                            <div class="text-[#115e59] mb-4 bg-teal-50 p-2.5 rounded-xl">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                                </svg>
                            </div>
                            <h3 class="font-semibold text-gray-900 text-base mb-1.5">Comprehensive Care</h3>
                            <p class="text-xs text-gray-500 leading-relaxed">From prevention to treatment, we've got you covered.</p>
                        </div>

                        <div class="flex flex-col items-start lg:px-4 pt-6 sm:pt-0">
                            <div class="text-[#115e59] mb-4 bg-teal-50 p-2.5 rounded-xl">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751A11.956 11.956 0 0 1 12 2.714Z" />
                                </svg>
                            </div>
                            <h3 class="font-semibold text-gray-900 text-base mb-1.5">Advanced Technology</h3>
                            <p class="text-xs text-gray-500 leading-relaxed">Modern technology for accurate diagnostics.</p>
                        </div>

                        <div class="flex flex-col items-start lg:px-4 pt-6 sm:pt-0">
                            <div class="text-[#115e59] mb-4 bg-teal-50 p-2.5 rounded-xl">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                                </svg>
                            </div>
                            <h3 class="font-semibold text-gray-900 text-base mb-1.5">Patient First</h3>
                            <p class="text-xs text-gray-500 leading-relaxed">Compassionate care every step of the way.</p>
                        </div>

                    </div>
                </div>

            </div>

            <div id="modal-container-1" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 opacity-0 invisible pointer-events-none transition-all duration-300">
                <div class="modal-content bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl relative transform scale-95 transition-transform duration-300">
                    <label for="modal-1" class="absolute top-6 right-6 w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center cursor-pointer transition-colors"><i class="fa-solid fa-xmark text-sm"></i></label>
                    <div class="text-[#0a5554] text-3xl mb-4"><i class="fa-solid fa-user-doctor"></i></div>
                    <h4 class="serif-text text-2xl font-bold text-slate-900 mb-3">Primary Care Scope</h4>
                    <p class="text-slate-500 text-sm leading-relaxed mb-6">Our comprehensive primary care division focuses on longitudinal wellness, acute disease identification, annual corporate physical maps, and dynamic dietary lifestyle pacing.</p>
                    <div class="bg-slate-50 rounded-xl p-4 border border-slate-100 text-xs font-medium text-slate-600 space-y-2">
                        <div class="flex items-center gap-2"><i class="fa-solid fa-check text-emerald-600"></i> Routine Preventive Screening</div>
                        <div class="flex items-center gap-2"><i class="fa-solid fa-check text-emerald-600"></i> Family Medical Mapping</div>
                    </div>
                </div>
            </div>





        </>
    )
}