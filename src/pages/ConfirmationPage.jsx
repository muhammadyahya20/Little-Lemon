import { useLocation } from "react-router-dom"
import confirm from "../assets/confirm.svg"

export default function ConfirmationPage(props){
    const bookingData = useLocation()
    return (
        <div className="confirm-out">
        <h1>Booking Confirmed</h1>
        <div className="confirm">
            <img src={confirm} alt="A checkmark icon" />
            <p>Your booking for the slot {bookingData.state.time} is confirmed for {new Date(bookingData.state.date).toLocaleDateString()} with the table for {bookingData.state.guest} for {bookingData.state.occasion.charAt(0).toUpperCase() + bookingData.state.occasion.slice(1)} at The Little Lemon Restaurant</p>
        </div>
        </div>
    )
}
