import { useState } from "react"

export default function BookingForm(props) {

    const [table, setTable] = useState({
        date: "",
        time: "",
        guest: "",
        occasion: "",
    })

    const handleChange = (event) => {
        const updatedTable = {
            ...table,
            [event.target.name]: event.target.value
        }
        setTable(updatedTable)
    }

    const isFormValid = table.date !== "" && table.time !== "" && table.guest !== "" && table.occasion !== ""

    const submitHandle = (event) => {
        event.preventDefault()
        console.log(table);
        if (props.formSubmission(table)) {
            props.dispatch({
                type: "booked",
                time: table.time,
                date: table.date
            })
            setTable({
                date: "",
                time: "",
                guest: "",
                occasion: ""
            })
        }

    }
    return (
        <div className="form-out">
            <h2>Please Fill Out Your Details</h2>
            <form action="" onSubmit={submitHandle}>
                <div>
                    <label htmlFor="date">Please select the date</label><sup>*</sup>
                    <input type="date" id="date" name="date" required value={table.date} onChange={(event) => {
                        handleChange(event)
                        props.dispatch({
                            type: "dateChange",
                            date: event.target.value
                        })
                    }} />
                </div>
                <div>
                    <label htmlFor="time">Please select the time</label><sup>*</sup>
                    <select name="time" id="time" required value={table.time} onChange={handleChange}>
                        <option value="" disabled>Please select</option>
                        {props.availableTimes.map(time => (
                            <option value={time} key={time}>{time}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="guest">Number of guests</label><sup>*</sup>
                    <input type="number" min={1} max={10} id="guest" name="guest" placeholder="Please enter a number from 1 to 10" required value={table.guest} onChange={handleChange} />
                    <p>Maximum number of guests allowed are 10</p>
                </div>
                <div>
                    <label htmlFor="occasion">Please select the occasion</label><sup>*</sup>
                    <select name="occasion" id="occasion" required value={table.occasion} onChange={handleChange}>
                        <option value="" disabled >Please select</option>
                        <option value="birthday">Birthday</option>
                        <option value="anniversary">Anniversary</option>
                    </select>
                </div>

                <button type="submit" disabled={ !isFormValid} className="formbtn">Reserve Now</button>
            </form>
        </div>
    )
}