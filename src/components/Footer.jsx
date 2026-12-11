import Logo from "../assets/Logo-white.png"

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
                            <li><a href="#home">Home</a></li>
                            <li><a href="about">About</a></li>
                            <li><a href="#menu">Menu</a></li>
                            <li><a href="#reservations">Reservations</a></li>
                        </ul>
                    </nav>
                    <nav>
                        <ul className="footerli">Contact
                            <li><a href="phone">(312) 555-0148</a></li>
                            <li><a href="email">hello@littlelemon.com</a></li>
                            <li><a href="addres">Chicago, IL</a></li>
                        </ul>
                    </nav>
                    <nav>
                        <ul className="footerli">Follow us
                            <li><a href="insta">Instagram</a></li>
                            <li><a href="facebook">Facebook</a></li>
                        </ul>
                    </nav>
                </div>
            </div>
        </footer>
    )
}