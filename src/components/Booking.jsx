export default function Booking(props) {
    return (
        <div className="slots">
            <h1>Booking Reservations</h1>
            <section aria-label="Available Time Slots" className="avslots">
                <h2>Available Time Slots</h2>
                <div className="avslots-inner">
                    {props.availableTimes.map(time => (
                        <div className="availabletimes" key={time}><p className="avtime" >{time}</p></div>
                    ))}
                </div>

            </section>
            <section aria-label="Booked Time Slots" className="boslots">
                <h2>Your Booked Slot</h2>
                {props.bookedTimes.length > 0 ? 
                <>
                <div className="boslots-inner">
                    {props.bookedTimes.map(time => (
                    <div className="bookedtimes" key={time}><p className="botime" >{time}</p></div>
                ))}
                
                </div> 
                </>
                 : <div className="boslots-inner-c"><p>You dont have any reserved slots for this date</p></div> }
                
            </section>
        </div>
    )
}