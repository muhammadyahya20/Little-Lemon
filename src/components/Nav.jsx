import { Link } from "react-router-dom"
import Hamburger from "../assets/Hamburger-icon.svg"
import { useState } from "react"
export default function Nav() {
    const [isOpen, setIsOpen] = useState(false)
    const clickHandler = () => {
        setIsOpen(!isOpen)
    }

    return (
        <nav>
            <button className="hamburger" onClick={clickHandler} aria-expanded={isOpen}
                aria-controls="mobile-navigation" >
                <img src={Hamburger} alt="" />
            </button>
            {isOpen ? <div className="mobile-navigation" id="mobile-navigation">
                <ul >
                    <li><Link to={"/"} onClick={()=> setIsOpen(!isOpen)}>Home</Link></li>
                    <li><Link to={"/about"} onClick={()=> setIsOpen(!isOpen)}>About</Link></li>
                    <li><Link to={"/booking"} onClick={()=> setIsOpen(!isOpen)}>Booking</Link></li>
                </ul>
            </div> : null}
            <ul className="headernavli">
                <li><Link to={"/"}>Home</Link></li>
                <li><Link to={"/about"}>About</Link></li>
                <li><Link to={"/booking"}>Booking</Link></li>
            </ul>
        </nav>
    )
}