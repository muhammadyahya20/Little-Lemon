import { useState } from "react";


export default function BookingPage() {

    const [availableTimes, setAvailableTimes] = useState([
    "17:00",
    "17:30",
    "18:00",
    "18:30",
    "19:00",
    "19:30",
    "20:00",
    "20:30",
    "21:00",
    "21:30",
    "22:00"
])


    const [table, setTable] = useState({
        date: "",
        time: "",
        guest: "",
        occasion: "",
    })

    const handleChange = (event)=> {
        const updatedTable = {...table, 
            [event.target.name]: event.target.value
        }
        setTable(updatedTable)
    }

    return (
        <>
            <form action="">
                <div>
                    <label htmlFor="date">Please select the date</label>
                    <input type="date" id="date" name="date" required value={table.date} onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="time">Please select the time</label>
                    <select name="time" id="time" required value={table.time} onChange={handleChange}>
                        <option value="" disabled>Please select</option>
                    {availableTimes.map(time => (
                        <option value={time} key={time}>{time}</option>
                    ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="guests">Number of guests</label>
                    <input type="number" id="guests" name="guests" required value={table.guest} onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="occasion">Please select the occasion</label>
                    <select name="occasion" id="occasion" required value={table.occasion} onChange={handleChange}>
                        <option value="" disabled >Please select</option>
                        <option value="birthday">Birthday</option>
                        <option value="anniversary">Anniversary</option>
                    </select>
                </div>
            </form>
        </>
    )
}