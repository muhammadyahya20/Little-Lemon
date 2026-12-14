import BookingForm from "../components/BookingForm";
import Booking from "./Booking";
import { useReducer } from "react";
import { useNavigate } from "react-router-dom";

const availableTimes = [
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
]

const bookedTimes = []

const todayDate = new Date()


export function updateTimes(state, action) {
    if (action.type === "booked") {
        return {
            availableTimes: state.availableTimes.filter(time => time !== action.time),
            bookedTimes: [...state.bookedTimes, action.time],
            dateIs: state.dateIs
        }
    }
    else if (action.type === "dateChange") {
        const selectedDate = new Date(action.date)
        const result = fetchAPI(selectedDate)
        return {
            availableTimes: result,
            bookedTimes: state.bookedTimes,
            dateIs: selectedDate
        }
    } else {
        return state
    }
}

export function initializeTimes() {
    const result = fetchAPI(todayDate)
    const dateIs = todayDate
    return {
        availableTimes: result, bookedTimes, dateIs
    }
}


export default function BookingMain() {
    const [bookingState, dispatch] = useReducer(updateTimes, null, initializeTimes)

    const formSubmission = useNavigate()

    function submitForm(formData) {
        if (submitAPI(formData)) {
            formSubmission("/booking-confirmed", {state: formData})
            return true
        }
        return false
    }
    return (
        <div className="mainbody">
            <Booking availableTimes={bookingState.availableTimes} bookedTimes={bookingState.bookedTimes} dateIs={bookingState.dateIs} />
            <BookingForm availableTimes={bookingState.availableTimes} formSubmission={submitForm}
                dispatch={dispatch} />
        </div>
    )

}
