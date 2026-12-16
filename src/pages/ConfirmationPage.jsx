import { useLocation } from "react-router-dom"
import confirm from "../assets/confirm.svg"

export default function ConfirmationPage(props) {
    const bookingData = useLocation()
    return (
        <div className="confirm-out">
            <h1>Booking Confirmed</h1>
            <div className="confirm">
                <h2>Thank You For Choosing Little Lemon!</h2>
                <img src={confirm} alt="A checkmark icon" />
                <p>
                    Your table reservation at The Little Lemon Restaurant is confirmed!
                    We look forward to welcoming you on{" "}
                    {new Date(bookingData.state.date).toLocaleDateString()} at{" "}
                    {bookingData.state.time} for {bookingData.state.guest} guests.
                    Your reservation is for{" "}
                    {bookingData.state.occasion.charAt(0).toUpperCase() +
                        bookingData.state.occasion.slice(1)}.
                    Thank you for choosing The Little Lemon Restaurant. We look forward to seeing you!
                </p>
            </div>
        </div>
    )
}
