import { Link } from "react-router-dom"
import Hamburger from "../assets/Hamburger-icon.svg"
export default function Nav() {
    return (
        <nav>
            <button className="hamburger">
                <img src={Hamburger} alt="Open Navigation" />
            </button>
            <ul className="headernavli">
                <li><Link to={"/"}>Home</Link></li>
                <li><Link to={"/about"}>About</Link></li>
                <li><Link to={"/booking"}>Booking</Link></li>
            </ul>
        </nav>
    )
}