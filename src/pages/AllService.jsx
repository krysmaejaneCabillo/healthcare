


export default function AllService({ close, services }) {

    return (
        <>
            <div class="bg-teal-50 text-slate-800 absolute top-0 w-full antialiased">

                <section class="py-20 lg:py-28 overflow-hidden">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                        <div class="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
                            <span class="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#0a5554] uppercase mb-4 block">
                                Comprehensive Care
                            </span>
                            <h1 class="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.15] mb-6">
                                Our Medical Services
                            </h1>
                            <p class="text-slate-500 leading-relaxed text-sm sm:text-base">
                                We offer a wide range of specialized healthcare options designed to guide you through every stage of health, recovery, and long-term diagnostic wellness.
                            </p>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {services.map(service => (
                                <div key={service.id} class="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between">
                                    <div>
                                        <div class="overflow-hidden p-2 w-14 h-14 rounded-2xl bg-[#0a5554]/10 text-[#0a5554] flex items-center justify-center text-xl mb-6 group-hover:bg-[#0a5554] group-hover:text-white transition-colors duration-300">
                                            <img src={service.img} alt="" class="h-full w-full rounded-xl" />

                                        </div>
                                        <h3 class="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                                        <p class="text-slate-500 text-sm leading-relaxed mb-6">
                                            {service.firstDes}
                                        </p>
                                    </div>
                                    <a onClick={() => showService} href="#" class="inline-flex items-center gap-2 text-xs font-bold text-[#0a5554] uppercase tracking-wider group-hover:text-emerald-600 transition-colors">
                                        Explore Treatment<svg class="" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m10 16 4-4-4-4" />
                                        </svg>

                                    </a>
                                </div>
                            ))}


                        </div>

                        <div class="mt-20 p-8 sm:p-12 rounded-3xl bg-slate-950 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
                            <div class="absolute right-0 top-0 w-80 h-80 bg-[#0a5554]/20 rounded-full filter blur-3xl pointer-events-none"></div>
                            <div class="relative z-10 text-center md:text-left max-w-xl">
                                <h3 class="text-2xl sm:text-3xl font-bold mb-3">Unsure which care track you need?</h3>
                                <p class="text-slate-400 text-sm leading-relaxed">
                                    Our expert patient intake team will assist you in selecting the proper clinical discipline for your specific health goals.
                                </p>
                            </div>
                            <div class="relative z-10 shrink-0 w-full md:w-auto">
                                <a href="#" class="w-full md:w-auto inline-flex items-center justify-center px-8 py-4 text-xs font-bold tracking-wider uppercase text-white bg-[#0a5554] rounded-xl hover:bg-[#084443] shadow-md shadow-[#0a5554]/10 transition-all duration-200 transform hover:-translate-y-0.5">
                                    Speak to a Specialist
                                </a>
                            </div>

                        </div>


                    </div>
                    {/* <div onClick={close} class="relative z-10 shrink-0 flex justify-center mt-10 w-full md:w-auto">
                        <a href="#" class="w-full md:w-auto inline-flex items-center justify-center px-8 py-4 text-xs font-bold tracking-wider uppercase text-white bg-[#0a5554] rounded-xl hover:bg-[#084443] shadow-md shadow-[#0a5554]/10 transition-all duration-200 transform hover:-translate-y-0.5">
                            Back to Page
                        </a>
                    </div> */}
                </section >
            </div>

          
        </>
    )
}