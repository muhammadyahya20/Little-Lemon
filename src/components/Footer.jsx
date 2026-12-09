import Logo from "../assets/Logo.svg"

export default function Footer() {
    return (
        <>
            <img src={Logo} alt="" />
            <div>
                <p>Chicago • Fresh Mediterranean food</p>
                <p>© 2026 Little Lemon. All rights reserved.</p>
            </div>

            <ul>Explore
                <li><a href="#home">Home</a></li>
                <li><a href="about">About</a></li>
                <li><a href="#menu">Menu</a></li>
                <li><a href="#reservations">Reservations</a></li>
            </ul>

            <ul>Contact
                <li><a href="phone">(312) 555-0148</a></li>
                <li><a href="email">hello@littlelemon.com</a></li>
                <li><a href="addres">Chicago, IL</a></li>
            </ul>

            <ul>Follow us
                <li><a href="insta">Instagram</a></li>
                <li><a href="facebook">Facebook</a></li>
            </ul>
        </>
    )
}