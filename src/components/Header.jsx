import Logo from "../assets/Logo.svg"
import Nav from "./Nav"


export default function Header(){
return (
    <header className="header">
    <img src={Logo} alt="Little lemon Logo" />
    <Nav/>
    </header>
)
}