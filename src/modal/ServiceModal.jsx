export default function ServicesModal({services}) {
    return (
        <>
            <div id="modal-container-6" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-all duration-300">

                <div class="modal-content bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl relative transform scale-100 transition-transform duration-300">

                    <label for="modal-6" class="absolute top-6 right-6 w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center cursor-pointer transition-colors">
                        X
                    </label>

                    <div class="text-[#0a5554] text-3xl mb-4"><svg class="" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18.5A2.493 2.493 0 0 1 7.51 20H7.5a2.468 2.468 0 0 1-2.4-3.154 2.98 2.98 0 0 1-.85-5.274 2.468 2.468 0 0 1 .92-3.182 2.477 2.477 0 0 1 1.876-3.344 2.5 2.5 0 0 1 3.41-1.856A2.5 2.5 0 0 1 12 5.5m0 13v-13m0 13a2.493 2.493 0 0 0 4.49 1.5h.01a2.468 2.468 0 0 0 2.403-3.154 2.98 2.98 0 0 0 .847-5.274 2.468 2.468 0 0 0-.921-3.182 2.477 2.477 0 0 0-1.875-3.344A2.5 2.5 0 0 0 14.5 3 2.5 2.5 0 0 0 12 5.5m-8 5a2.5 2.5 0 0 1 3.48-2.3m-.28 8.551a3 3 0 0 1-2.953-5.185M20 10.5a2.5 2.5 0 0 0-3.481-2.3m.28 8.551a3 3 0 0 0 2.954-5.185" />
                    </svg>
                    </div>
                    <h4 class="serif-text text-2xl font-bold text-slate-900 mb-1">{service.title}</h4>

                    <p class="text-slate-500 text-sm leading-relaxed mb-4">
                        Our neurology unit tracks central nervous system behavior, managing cognitive signals and offering advanced therapeutic solutions for complex disorders.
                    </p>

                    <div class="flex items-baseline gap-2 mb-6">
                        <span class="text-3xl font-extrabold text-slate-950">$</span>
                        <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider">/ Consultation</span>
                    </div>

                    <div class="bg-slate-50 rounded-xl p-4 border border-slate-100 text-xs font-medium text-slate-600 space-y-2">
                        <div class="flex items-center gap-2"><svg class="w-6 h-6 text-emerald-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.5 11.5 11 14l4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>
                            Reflex and Nerve Mapping</div>
                        <div class="flex items-center gap-2"><svg class="w-6 h-6 text-emerald-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.5 11.5 11 14l4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>
                            Comprehensive Headache Treatments</div>
                    </div>

                </div>
            </div>
          


        </>
    )
}