
import { useEffect, useState } from "react"

export default function BookingForm(props) {

    // table stores all the values entered by the user in the booking form.
    // Each property represents one form field.
    const [table, setTable] = useState({
        date: "",
        time: "",
        guest: "",
        occasion: "",
    })


    // Handles changes in all form fields.
    const handleChange = (event) => {

        // Create an updated object by copying the existing form values
        // and replacing the value of the field that triggered the event.
        const updatedTable = {
            ...table,
            [event.target.name]: event.target.value,

            // If the user changes the date, reset the previously selected time.
            ...(event.target.name === "date" ? { time: "" } : {})
        }

        // If the time dropdown changes, update the shared selectedTime state.
        event.target.name === "time"
            ? props.setSelectedTime(event.target.value)
            : null

        // If the date changes, clear the shared selectedTime state.
        event.target.name === "date"
            ? props.setSelectedTime("")
            : null

        // Update the form state with the new values.
        setTable(updatedTable)
    }


    // Check whether all required form fields have values.
    // The Reserve Now button remains disabled until the form is valid.
    const isFormValid =
        table.date !== "" &&
        table.time !== "" &&
        table.guest !== "" &&
        table.occasion !== ""


    // Handles the form submission.
    const submitHandle = (event) => {

        // Prevent the browser's default form submission and page reload.
        event.preventDefault()

        // Display the submitted form data in the browser console.
        console.log(table)

        // Pass the form data to the parent component's submission function.
        // Continue only if the submission is successful.
        if (props.formSubmission(table)) {

            // Dispatch a "booked" action to update the reducer state.
            // This removes the selected time from availableTimes
            // and adds it to bookedTimes.
            props.dispatch({
                type: "booked",
                time: table.time,
                date: table.date
            })

            // Reset all form fields after successful submission.
            setTable({
                date: "",
                time: "",
                guest: "",
                occasion: ""
            })

            // Clear the shared selected time after successful submission.
            props.setSelectedTime("")
        }
    }


    // Synchronize the form's time field with the selectedTime state
    // received from the parent component (BookingMain).
    //
    // When a user clicks an available slot in Booking,
    // props.selectedTime changes and this effect updates table.time.
    useEffect(() => {

        // Use the functional state update to preserve the other form fields.
        setTable(prev => ({
            ...prev,
            time: props.selectedTime
        }))

    }, [props.selectedTime])


    return (
        <div className="form-out">
            <h2>Please Fill Out Your Details</h2>

            <form action="" onSubmit={submitHandle}>

                {/* Date field: updates the form state and available slots. */}
                <div>
                    <label htmlFor="date">Please select the date </label><sup>*</sup>

                    <input
                        type="date"
                        id="date"
                        name="date"
                        required
                        value={table.date}
                        onChange={(event) => {

                            // Update the form state when the date changes.
                            handleChange(event)

                            // Tell the parent reducer that a new date was selected.
                            // bookingData is passed so the reducer can exclude
                            // previously saved bookings from available times.
                            props.dispatch({
                                type: "dateChange",
                                date: event.target.value,
                                bookingData: props.bookingData
                            })
                        }}
                    />
                </div>


                {/* Time field: displays the available times for the selected date.
                    Its value is synchronized with the shared selectedTime state. */}
                <div>
                    <label htmlFor="time">Please select the time </label><sup>*</sup>

                    <select
                        name="time"
                        id="time"
                        required
                        value={table.time}
                        onChange={handleChange}
                    >
                        <option value="" disabled>Please select</option>

                        {/* Generate an option for every available reservation time. */}
                        {props.availableTimes.map(time => (
                            <option value={time} key={time}>
                                {time}
                            </option>
                        ))}
                    </select>
                </div>


                {/* Guest field: accepts a number between 1 and 10. */}
                <div>
                    <label htmlFor="guest">Number of guests </label><sup>*</sup>

                    <input
                        type="number"
                        min={1}
                        max={10}
                        id="guest"
                        name="guest"
                        placeholder="Please enter a number from 1 to 10"
                        required
                        value={table.guest}
                        onChange={handleChange}
                    />

                    <p>Maximum number of guests allowed are 10</p>
                </div>


                {/* Occasion field: lets the user choose the reservation occasion. */}
                <div>
                    <label htmlFor="occasion">Please select the occasion </label><sup>*</sup>

                    <select
                        name="occasion"
                        id="occasion"
                        required
                        value={table.occasion}
                        onChange={handleChange}
                    >
                        <option value="" disabled>Please select</option>
                        <option value="birthday">Birthday</option>
                        <option value="anniversary">Anniversary</option>
                    </select>
                </div>


                {/* Submit remains disabled until all required fields are completed. */}
                <button
                    type="submit"
                    disabled={!isFormValid}
                    className="formbtn"
                >
                    Reserve Now
                </button>

            </form>
        </div>
    )
}
