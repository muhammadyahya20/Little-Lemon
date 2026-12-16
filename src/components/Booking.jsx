
export default function Booking(props) {

    return (
        <div className="slots">
            <h1>Booking Reservations</h1>

            {/* Available reservation times */}
            <section aria-label="Available Time Slots" className="avslots">
                <h2>Available Time Slots</h2>

                {/* Check whether any available times exist. */}
                {props.availableTimes.length > 0 ?

                    <div className="avslots-inner">

                        {/* map() creates a button for every available time. */}
                        {props.availableTimes.map(time => (

                            <button
                                // Compare the current time with the selected time.
                                // If they match, apply both CSS classes.
                                // Otherwise, apply only the default avtime class.
                                className={props.selectedTime === time ? "avtime selected" : "avtime"}

                                aria-label="On Click"

                                // key helps React identify each button in the rendered list.
                                key={time}

                                // When clicked, update the shared selectedTime state
                                // in the parent component (BookingMain).
                                onClick={() => props.setSelectedTime(time)}
                            >
                                {time}
                            </button>

                        ))}
                    </div>

                    // Display this message when no available times exist.
                    : <div className="boslots-inner-c">
                        <p>Please select the date to see available slots</p>
                    </div>
                }

            </section>


            {/* Previously booked reservation times */}
            <section aria-label="Booked Time Slots" className="boslots">
                <h2>Your Booked Slot</h2>

                {/* Check whether the user has any booked times. */}
                {props.bookedTimes.length > 0 ?

                    <div className="boslots-inner">

                        {/* Render each booked time. */}
                        {props.bookedTimes.map(time => (
                            <div className="bookedtimes" key={time}>
                                <p className="botime">{time}</p>
                            </div>
                        ))}

                    </div>

                    // Display a message when there are no booked times.
                    : <div className="boslots-inner-c">
                        <p>You dont have any reserved slots for this date</p>
                    </div>
                }

            </section>
        </div>
    )
}
