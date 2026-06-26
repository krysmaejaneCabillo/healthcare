
import AllService from "./AllService";
import { useState } from "react";

export default function Services() {
    const [showModal, setShowModal] = useState(false)
    const [show, setShow] = useState(false)

    const showServices = () => {
        setShowModal(true)
    }
    const closeServices = () => {
        setShowModal(false)
    }

    const [services, setServices] = useState([
        {
            id: 1,
            title: 'Primary Care',
            firstDes: 'Routine checkups, physical exams, preventative screenings, and custom comprehensive management for everyday physical well-being.',
            img: 'https://plus.unsplash.com/premium_photo-1725075087048-a5e6301ef2b0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGRvY3RvciUyMGljb258ZW58MHx8MHx8fDA%3D',
            secondDes: 'Our neurology unit tracks central nervous system behavior, managing cognitive signals and offering advanced therapeutic solutions for complex disorders.',
            Price: '399',
            firstFeature: 'Reflex and Nerve Mapping',
            secondFeature: ' Comprehensive Headache Treatments'
        },
        {
            id: 2,
            title: 'Cardiology',
            firstDes: 'Advanced cardiovascular diagnostics, structural checkups, and therapeutic programs optimized for continuous heart health monitoring.',
            img: 'https://plus.unsplash.com/premium_photo-1734097229112-6c3f4f7ebb34?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGhlYXJ0JTIwcHVsc2UlMjBpY29ufGVufDB8fDB8fHww',
            secondDes: 'Provides diagnosis, treatment, and care for heart and blood vessel conditions.',
            Price: '500',
            firstFeature: 'Heart health assessment',
            secondFeature: 'Treatment & management'
        },
        {
            id: 3,
            title: 'Diagnostics & Lab',
            firstDes: 'Precise lab collections, state-of-the-art pathology, and high-resolution imaging that give immediate clarity to treatment tracks.',
            img: 'https://images.unsplash.com/photo-1663363913130-c6cab1bf4095?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bWljcm9zY29wZSUyMGljb258ZW58MHx8MHx8fDA%3D',
            secondDes: 'Offers tests and examinations to detect, identify, and monitor health conditions.',
            Price: '600',
            firstFeature: 'Medical testing',
            secondFeature: 'Accurate results'
        },
        {
            id: 4,
            title: 'Pediatric Care',
            firstDes: 'Gentle medical oversight, infant monitoring, routine immunizations, and specialized milestones evaluation for developing children.',
            img: 'https://images.unsplash.com/photo-1597807197258-3272e1808b0b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cGVkaWF0cmljaWFufGVufDB8fDB8fHww',
            secondDes: ' provides medical attention, health monitoring, and wellness support for infants, children, and adolescents.',
            Price: '420',
            firstFeature: 'Growth & development monitoring',
            secondFeature: 'Preventive care & treatment'
        },
        {
            id: 5,
            title: 'Orthopedics',
            firstDes: 'Advanced cardiovascular diagnostics, structural checkups, and therapeutic programs optimized for continuous heart health monitoring.',
            img: 'https://plus.unsplash.com/premium_photo-1722653229824-3c72c2ee9511?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8T3J0aG9wZWRpY3N8ZW58MHx8MHx8fDA%3D',
            secondDes: 'Treats and prevents disorders of the bones, joints, muscles, ligaments, and spine.',
            Price: '460',
            firstFeature: 'Injury & condition management',
            secondFeature: 'Mobility & function restoration'
        },
        {
            id: 6,
            title: 'Neurology',
            firstDes: 'Specialized nervous system diagnostic evaluations, modern clinical treatment mapping, and professional cognitive care networks.',
            img: 'https://images.unsplash.com/photo-1711409645921-ef3db0501f96?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8TmV1cm9sb2d5fGVufDB8fDB8fHww',
            secondDes: 'Diagnoses and treats disorders of the brain, spinal cord, nerves, and muscles.',
            Price: '700',
            firstFeature: 'Neurological assessment',
            secondFeature: 'Condition management'
        },
    ])
    return (
        <>

            <div class="bg-white text-slate-700 antialiased">

                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                        <div class="lg:col-span-4 space-y-5">
                            <span class="text-[11px] font-bold tracking-widest text-teal-700 uppercase block">Our Services</span>
                            <h2 class="serif-title text-[40px] font-bold text-gray-900 leading-[1.2]">
                                Complete Care for <br class="hidden sm:inline" />Every Stage of Life
                            </h2>
                            <p class="text-[16px] text-gray-500 leading-relaxed max-w-sm">
                                We offer a wide range of services to meet your healthcare needs.
                            </p>
                            <div class="pt-2">
                                <button onClick={showServices} class="inline-flex items-center justify-between bg-[#044335] hover:bg-[#033429] text-white text-xs font-semibold tracking-wider uppercase px-6 py-3.5 rounded-lg transition-all group">
                                    <span>View All Services</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-4 h-4 ml-3 transform group-hover:translate-x-1 transition-transform">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

                            <div class="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex flex-col group">
                                <div class="h-48 overflow-hidden relative">
                                    <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600" alt="Primary Care" class="w-full h-[185px] object-cover" />
                                </div>
                                <div class="relative pt-6 pb-6 px-4 text-center flex-grow flex flex-col justify-end">
                                    <div class="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#044335] text-white rounded-full flex items-center justify-center shadow-md border-4 border-white">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94-3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
                                        </svg>
                                    </div>
                                    <h3 class="font-semibold text-gray-900 text-sm">Primary Care</h3>
                                </div>
                            </div>

                            <div class="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex flex-col group">
                                <div class="h-48 overflow-hidden relative">
                                    <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600" alt="Specialty Care" class="w-full h-[185px] object-cover" />
                                </div>
                                <div class="relative pt-6 pb-6 px-4 text-center flex-grow flex flex-col justify-end">
                                    <div class="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#044335] text-white rounded-full flex items-center justify-center shadow-md border-4 border-white">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                        </svg>
                                    </div>
                                    <h3 class="font-semibold text-gray-900 text-sm">Specialty Care</h3>
                                </div>
                            </div>

                            <div class="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex flex-col group">
                                <div class="h-48 overflow-hidden relative">
                                    <img src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=600" alt="Diagnostics" class="w-full h-[185px] object-cover" />
                                </div>
                                <div class="relative pt-6 pb-6 px-4 text-center flex-grow flex flex-col justify-end">
                                    <div class="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#044335] text-white rounded-full flex items-center justify-center shadow-md border-4 border-white">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3.104v15.792a1 1 0 0 0 1.556.832l10.25-6.792a1 1 0 0 0 0-1.664l-10.25-6.792a1 1 0 0 0-1.556.832Z" />
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 4.5v15" />
                                        </svg>
                                    </div>
                                    <h3 class="font-semibold text-gray-900 text-sm">Diagnostics</h3>
                                </div>
                            </div>

                            <div class="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex flex-col group">
                                <div class="h-48 overflow-hidden relative">
                                    <img src="https://images.unsplash.com/photo-1615461065624-21b562ee5566?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fFByZXZlbnRpdmUlMjBDYXJlfGVufDB8fDB8fHww" alt="Preventive Care" class="w-full h-[185px] object-cover" />
                                </div>
                                <div class="relative pt-6 pb-6 px-4 text-center flex-grow flex flex-col justify-end">
                                    <div class="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#044335] text-white rounded-full flex items-center justify-center shadow-md border-4 border-white">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                                        </svg>
                                    </div>
                                    <h3 class="font-semibold text-gray-900 text-sm">Preventive Care</h3>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                <div class="bg-slate-50 border-t border-gray-100 mt-12 py-10">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y sm:divide-y-0 md:divide-x divide-gray-200/70">

                            <div class="flex items-start space-x-4 pt-6 sm:pt-0 first:pt-0 md:px-4 first:pl-0">
                                <div class="text-[#044335] mt-0.5">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-7 h-7">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0V10.5m-2.25 10.5h13.5c.621 0 1.125-.504 1.125-1.125V11.25c0-.621-.504-1.125-1.125-1.125H5.25c-.621 0-1.125.504-1.125 1.125v7.875c0 .621.504 1.125 1.125 1.125Z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 class="text-xs font-semibold text-gray-900 mb-1">Secure & Confidential</h4>
                                    <p class="text-[11px] text-gray-500 leading-normal">Your privacy is our priority.</p>
                                </div>
                            </div>

                            <div class="flex items-start space-x-4 pt-6 sm:pt-0 md:px-4">
                                <div class="text-[#044335] mt-0.5">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-7 h-7">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.03 0 1.9.693 2.166 1.638m-7.377 0A48.536 48.536 0 0 1 12 3m0 0c-1.29 0-2.56.041-3.8.121m0 0a2.25 2.25 0 0 0-1.976 2.192V16.5A2.25 2.25 0 0 0 8.5 18.75h4.5m0 0a2.25 2.25 0 0 1-2.25 2.25h-.75" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 class="text-xs font-semibold text-gray-900 mb-1">Insurance Accepted</h4>
                                    <p class="text-[11px] text-gray-500 leading-normal">We work with most insurance providers.</p>
                                </div>
                            </div>

                            <div class="flex items-start space-x-4 pt-6 sm:pt-0 md:px-4">
                                <div class="text-[#044335] mt-0.5">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-7 h-7">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 class="text-xs font-semibold text-gray-900 mb-1">Convenient Location</h4>
                                    <p class="text-[11px] text-gray-500 leading-normal">Easy to find, easy to access, here for you.</p>
                                </div>
                            </div>

                            <div class="flex items-start space-x-4 pt-6 sm:pt-0 md:px-4">
                                <div class="text-[#044335] mt-0.5">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-7 h-7">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M20.25 8.511c.33.018.66.036.99.058m0 0v5.571c0 .591-.474 1.074-1.066 1.074H12.3c-.6 0-1.096-.483-1.096-1.074V14.61c0-.233.03-.464.088-.686l1.241-4.832a2.508 2.508 0 0 1 2.433-1.881h.412c.5 0 .97.151 1.37.411m1.993 1.889a9.141 9.141 0 0 1-4.636-1.222m1.994 1.89c.336-.577.844-1.026 1.46-1.278m-1.46 1.278v-1.89m-6.526 8.351c-.33-.018-.66-.036-.99-.058m0 0v-5.57c0-.593.474-1.075 1.066-1.075H11.7c.6 0 1.096.483 1.096 1.075v.724c0 .233-.03.464-.088.686l-1.242 4.832a2.507 2.507 0 0 1-2.432 1.881h-.412a2.52 2.52 0 0 1-1.37-.411m-1.993-1.89a9.14 9.14 0 0 0 4.636 1.222m-1.994-1.89a2.516 2.516 0 0 0-1.46 1.278m1.46-1.278v1.89" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 class="text-xs font-semibold text-gray-900 mb-1">Need Help?</h4>
                                    <p class="text-[11px] text-gray-500 leading-normal">
                                        Call us anytime <br />
                                        <span class="font-semibold text-gray-700">(123) 456-7890</span>
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>







            {showModal && <AllService services={services} close={closeServices} />}
            {/* {show && <ServiceModal/> } */}

        </>
    )
}