import Logo from "../assets/Logo-white.png"
import { Link } from "react-router-dom"

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-inner">
                <div className="footerlogo">
                    <img src={Logo} alt="Little Lemon Logo white" />
                    <p>Chicago • Fresh Mediterranean food</p>
                    <p>© 2026 Little Lemon. All rights reserved.</p>
                </div>
                <div className="footernav">
                    <nav >
                        <ul className="footerli">Explore
                            <li><Link to={"/"}>Home</Link></li>
                            <li><Link to={"/about"}>About</Link></li>
                            <li><Link to={"/booking"}>Booking</Link></li>
                        </ul>
                    </nav>
                    <nav>
                        <ul className="footerli">Contact
                            <li><a href="tel:+13125550148">(312) 555-0148</a></li>
                            <li><a href="mailto:hello@littlelemon.com">hello@littlelemon.com</a></li>
                            <li><a href="https://www.google.com/maps/search/?api=1&query=Chicago%2C+IL"
                                target="_blank"
                                rel="noopener noreferrer">Chicago, IL</a></li>
                        </ul>
                    </nav>
                    <nav>
                        <ul className="footerli">Follow us
                            <li><a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                            <li><a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a></li>
                        </ul>
                    </nav>
                </div>
            </div>
        </footer>
    )
}