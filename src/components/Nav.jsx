import Hamburger from "../assets/Hamburger-icon.svg"
export default function Nav() {
    return (
        <nav>
            <button className="hamburger">
                <img src={Hamburger} alt="Open Navigation" />
            </button>

            <ul className="headernavli">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#menu">Menu</a></li>
                <li><a href="#reservations">Reservations</a></li>
                <li><a href="#order-online">Order Online</a></li>
                <li><a href="#login">Login</a></li>
            </ul>
        </nav>
    )
}