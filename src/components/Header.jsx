import Logo from "../assets/Logo.svg"
import Nav from "./Nav"

export default function Header(){
return (
    <>
    <img src={Logo} alt="Little lemon Logo" />
    <Nav/>
    </>
)
}