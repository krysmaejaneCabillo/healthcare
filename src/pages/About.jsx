import Practice from "./Practice";
import { useState } from "react";

export default function () {
    const [show, setShow] = useState(false)

    const showPractice = () => {
        setShow(true)
    }
    const hidePractice = () => {
        setShow(false)
    }

    return (
        <>
            <div class="bg-teal-50 text-slate-700 antialiased ">

                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">




                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20 md:mb-28">

                        <div class="lg:col-span-6 relative">
                            <div class="absolute -top-6 -left-6 text-gray-200 opacity-70 pointer-events-none hidden sm:block">
                                <svg width="100" height="100" fill="currentColor"><pattern id="dots" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2"></circle></pattern><rect width="100" height="100" fill="url(#dots)"></rect></svg>
                            </div>

                            <div class="relative overflow-hidden shadow-md">
                                <img src="https://plus.unsplash.com/premium_photo-1723579523886-d069cebaf2ac?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fERvY3RvciUyMGNvbnN1bHRpbmclMjB3aXRoJTIwYSUyMHBhdGllbnQlMjBzbWlsaW5nfGVufDB8fDB8fHww"
                                    alt="Doctor talking to patient"
                                    class="w-[507px] h-[407px] sm:h-[450px] object-cover object-top" />
                            </div>

                            <div class="absolute -bottom-6 left-0 bg-white border-l-4 border-[#064e3b] shadow-lg p-5 max-w-[180px]">
                                <span class="block text-[32px] font-bold text-[#064e3b] tracking-tight mb-0.5">15+</span>
                                <span class="block text-[12px] font-medium text-gray-600 leading-snug">Years of excellence in healthcare</span>
                            </div>
                        </div>

                        <div class="lg:col-span-6 relative">
                            <div class="absolute right-0 top-10 text-gray-200 opacity-60 pointer-events-none hidden md:block">
                                <svg width="80" height="120" fill="currentColor"><pattern id="dots2" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5"></circle></pattern><rect width="80" height="120" fill="url(#dots2)"></rect></svg>
                            </div>

                            <span class="text-[11px] font-bold tracking-widest text-[#064e3b] uppercase block mb-3">About Us</span>
                            <h2 class="font-serif text-[32px] font-bold text-gray-900 leading-[1.15] mb-6">
                                We're Here for <br />You and Your Family
                            </h2>
                            <p class="text-[12px] sm:text-base text-gray-500 leading-relaxed mb-8 max-w-xl">
                                Our mission is to provide exceptional medical care in a comfortable and welcoming environment. Your health and well-being are at the heart of everything we do.
                            </p>

                            <ul class="space-y-4 mb-10">
                                <li class="flex items-center space-x-3 text-[14px] font-medium text-gray-800">
                                    <span class="bg-teal-50 text-[#064e3b] rounded-full p-1">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" class="w-3.5 h-3.5">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                        </svg>
                                    </span>
                                    <span>Personalized treatment plans</span>
                                </li>
                                <li class="flex items-center space-x-3 text-sm font-medium text-gray-800">
                                    <span class="bg-teal-50 text-[#064e3b] rounded-full p-1">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" class="w-3.5 h-3.5">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                        </svg>
                                    </span>
                                    <span>Preventive care and wellness</span>
                                </li>
                                <li class="flex items-center space-x-3 text-sm font-medium text-gray-800">
                                    <span class="bg-teal-50 text-[#064e3b] rounded-full p-1">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" class="w-3.5 h-3.5">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                        </svg>
                                    </span>
                                    <span>Trusted by thousands of families</span>
                                </li>
                            </ul>

                            <button onClick={showPractice} class="inline-flex items-center justify-between bg-[#064e3b] hover:bg-[#043427] text-white text-xs font-semibold tracking-wider uppercase px-6 py-4 rounded-lg transition-all shadow-sm group">
                                <span>About Our Practice</span>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-4 h-4 ml-3 transform group-hover:translate-x-1 transition-transform">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                </svg>
                            </button>
                        </div>
                    </div>


                    <hr class="border-gray-200 mb-12" />
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">

                        <div class="px-2">
                            <span class="serif-title block text-[32px] font-bold text-[#064e3b] mb-1">15+</span>
                            <span class="text-[12px] font-medium text-gray-500 tracking-wide">Years of Experience</span>
                        </div>

                        <div class="px-2 border-l border-gray-100 md:border-l-gray-200">
                            <span class="serif-title block text-[32px] font-bold text-[#064e3b] mb-1">25+</span>
                            <span class="text-[12px] font-medium text-gray-500 tracking-wide">Expert Doctors</span>
                        </div>

                        <div class="px-2 border-l-0 md:border-l border-gray-200">
                            <span class="serif-title block text-[32px] font-bold text-[#064e3b] mb-1">10K+</span>
                            <span class="text-[12px] font-medium text-gray-500 tracking-wide">Happy Patients</span>
                        </div>

                        <div class="px-2 border-l border-gray-100 md:border-l-gray-200">
                            <span class="serif-title block text-[32px] font-bold text-[#064e3b] mb-1">98%</span>
                            <span class="text-[12px] font-medium text-gray-500 tracking-wide">Patient Satisfaction</span>
                        </div>

                    </div>

                </div>

            </div>


           {show && <Practice hideThis={hidePractice} />}

        </>
    )
}