import { useState } from "react"
import Navbar from "./components/Navbar"
import About from "./pages/About"
import Home from "./pages/Home"
import Services from "./pages/Services"
import Contact from "./pages/Contact"
import Appointment from "./pages/Appointment"

export default function App(){

    const [active, setActive] = useState("Home")
   

    return(
        <>
        <Navbar setActive={setActive}/>
      
        <main>
        {active==="Home" && <Home/>}
        {active==="About" && <About/>}
        {active==="Services" && <Services/>}
        {active==="Contact" && <Contact/>}
        {active==="Appointment" &&  <Appointment/>}
        </main>
        </>
    )
}