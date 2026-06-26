export default function (props) {
    return (
        <>


            <header className="w-full bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 transition-all duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">

                        <div className="flex items-center gap-3 shrink-0">
                            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#0a5554]/10 text-teal-700">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v6m-3-3h6"></path>
                                </svg>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold tracking-tight text-slate-800 leading-none">MediCare</span>
                                <span className="text-[10px] font-bold tracking-[0.15em] text-teal-700 uppercase mt-0.5">Health Center</span>
                            </div>
                        </div>

                        <nav className="hidden lg:flex items-center gap-8">
                            <a onClick={() => props.setActive("Home")}  href="#" className="text-[16px] font-medium text-slate-600 hover:text-slate-700 transition-colors duration-200">Home</a>
                            <a onClick={() => props.setActive("About")} href="#" className="text-[16px] font-medium text-slate-600 hover:text-slate-700 transition-colors duration-200">About Us</a>
                            <a onClick={() => props.setActive("Services")} href="#" className="text-[16px] font-medium text-slate-600 hover:text-slate-700 transition-colors duration-200">Services</a>
                            <a onClick={() => props.setActive("Contact")} href="#" className="text-[16px] font-medium text-slate-600 hover:text-slate-700 transition-colors duration-200">Contact</a>
                        </nav>

                        <div className="hidden lg:block">
                            <a  onClick={() => props.setActive("Appointment")} href="#" className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-white bg-[#0a5554] rounded-lg hover:bg-[#084443] shadow-md hover:shadow-lg shadow-[#0a5554]/10 transition-all duration-200 transform hover:-translate-y-0.5">
                                Book Appointment
                            </a>
                        </div>

                        <input type="checkbox" id="menu-toggle" className="hidden" />
                        <label for="menu-toggle" className="lg:hidden p-2 text-slate-600 hover:text-teal-700 cursor-pointer rounded-lg hover:bg-gray-50 select-none">
                            <i className="fa-solid fa-bars text-xl"></i>
                        </label>

                        <div id="mobile-menu" className="sm-block absolute top-20 left-0 w-full bg-white border-b border-gray-100 px-6 shadow-xl max-h-0 opacity-0 invisible overflow-hidden transition-all duration-300 ease-in-out lg:hidden flex flex-col gap-4">
                            <a href="#" className="text-sm font-semibold text-teal-700 py-1">Home</a>
                            <a href="#" className="text-sm font-medium text-slate-600 hover:text-slate-700 py-1 transition-colors">About Us</a>
                            <a href="#" className="text-sm font-medium text-slate-600 hover:text-slate-700 py-1 transition-colors">Services</a>
                            <a href="#" className="text-sm font-medium text-slate-600 hover:text-slate-700 py-1 transition-colors mb-2">Contact</a>
                            <a href="#" className="w-full text-center py-3 text-xs font-bold tracking-wider uppercase text-white bg-[#0a5554] rounded-lg hover:bg-[#084443] block shadow-md">
                                Book Appointment
                            </a>
                        </div>

                    </div>
                </div>
            </header>



        </>
    )
}