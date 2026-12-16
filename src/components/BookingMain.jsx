
import BookingForm from "../components/BookingForm";
import Booking from "./Booking";
import { useEffect, useReducer, useState } from "react";
import { useNavigate } from "react-router-dom";

// Default list of available reservation times.
// fetchAPI() supplies the available times for the selected date.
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

// Empty array representing booked times initially.
const bookedTimes = []

// Store today's date as a Date object.
const todayDate = new Date()


// Reducer function responsible for managing booking-related state.
// useReducer calls this function whenever dispatch() sends an action.
export function updateTimes(state, action) {

    // CASE 1: A reservation has been successfully booked.
    if (action.type === "booked") {

        // Check whether the booking date matches the currently selected date.
        if (action.date === state.dateIs.toISOString().slice(0, 10)) {

            return {
                // Remove the booked time from the available times.
                availableTimes: state.availableTimes.filter(time => time !== action.time),

                // Add the newly booked time to the existing booked times.
                bookedTimes: [...state.bookedTimes, action.time],

                // Preserve the currently selected date.
                dateIs: state.dateIs
            }
        }

        // If the booking date doesn't match the selected date,
        // return the existing state without making changes.
        return state
    }

    // CASE 2: The user selects a different reservation date.
    else if (action.type === "dateChange") {

        // Convert the selected date string into a JavaScript Date object.
        const selectedDate = new Date(action.date)

        // Fetch the available reservation times for the selected date.
        const result = fetchAPI(selectedDate)

        // Find existing LocalStorage bookings that match the selected date.
        // Extract only their time values using map().
        const localBookingData = action.bookingData
            .filter(data => data.date === selectedDate.toISOString().slice(0, 10))
            .map(data => data.time)

        // Remove already-booked times from the API's available times.
        const localDataCompApi = result.filter(time => !localBookingData.includes(time))

        // Return the updated state for the newly selected date.
        return {
            availableTimes: localDataCompApi,
            bookedTimes: localBookingData,
            dateIs: selectedDate
        }
    }

    // If the action type isn't recognized, preserve the existing state.
    else {
        return state
    }
}


// Initializer function used by useReducer.
// It runs when BookingMain first initializes bookingState.
export function initializeTimes() {

    // Start with an empty available-times array.
    // Users must select a date before available slots are displayed.
    const result = []

    // Set the initial selected date to today.
    const dateIs = todayDate

    // Retrieve previously saved booking data from LocalStorage.
    const bookingLocalData = localStorage.getItem("bookingData")

    // If no booking data exists, return the default initial state.
    if (bookingLocalData === null) {
        return {
            availableTimes: result,
            bookedTimes: [],
            dateIs
        }
    }

    try {

        // Convert the saved JSON string back into a JavaScript value.
        const parsedData = JSON.parse(bookingLocalData)

        // Make sure the parsed data is an array before using array methods.
        if (Array.isArray(parsedData)) {

            // Find bookings that belong to today's date.
            // map() extracts their reservation times.
            const filteredParseData = parsedData
                .filter(data => data.date === dateIs.toISOString().slice(0, 10))
                .map(data => data.time)

            // Remove already-booked times from the initial available times.
            // Since result starts as [], this also starts with an empty array.
            const filteredTimeStrings = result.filter(time => !filteredParseData.includes(time))

            return {
                availableTimes: filteredTimeStrings,
                bookedTimes: filteredParseData,
                dateIs
            }
        }
    }

    // If the saved JSON is invalid, return the default initial state.
    catch (error) {
        return {
            availableTimes: result,
            bookedTimes: [],
            dateIs
        }
    }

    // Fallback if the parsed LocalStorage value isn't an array.
    return {
        availableTimes: result,
        bookedTimes: [],
        dateIs
    }
}



// Main parent component connecting the booking form and available slots.
export default function BookingMain() {

    // useReducer manages availableTimes, bookedTimes, and dateIs together.
    // initializeTimes() provides the initial state.
    // dispatch() sends actions to updateTimes().
    const [bookingState, dispatch] = useReducer(updateTimes, null, initializeTimes)

    // selectedTime stores the reservation time selected by the user.
    // It is shared between Booking and BookingForm through props.
    const [selectedTime, setSelectedTime] = useState("")


    // bookingData stores all reservations saved in LocalStorage.
    // The lazy initializer reads LocalStorage only when the component initializes.
    const [bookingData, setBookingdata] = useState(() => {

        // Retrieve previously saved booking data.
        const savedBooking = localStorage.getItem("bookingData")

        // If no saved data exists, start with an empty array.
        if (savedBooking === null) {
            return []
        }

        try {

            // Convert the saved JSON string back into a JavaScript value.
            const parsedBooking = JSON.parse(savedBooking)

            // Only use the saved value if it is an array.
            if (Array.isArray(parsedBooking)) {
                return parsedBooking
            }
        }

        // If JSON parsing fails, use an empty array.
        catch (error) {
            return []
        }

        // Fallback if the parsed value isn't an array.
        return []
    })


    // Save bookingData to LocalStorage whenever its state changes.
    // JSON.stringify() converts the array into a string for storage.
    useEffect(() => {
        localStorage.setItem("bookingData", JSON.stringify(bookingData))
    }, [bookingData])


    // useNavigate allows the component to navigate to another route.
    const formSubmission = useNavigate()


    // Handles the form submission received from BookingForm.
    function submitForm(formData) {

        // submitAPI() returns true when the submission succeeds.
        if (submitAPI(formData)) {

            // Navigate to the confirmation page.
            // Pass the submitted booking data through navigation state.
            formSubmission("/booking-confirmed", { state: formData })

            // Add the new booking to the existing bookingData array.
            // The functional update uses the previous state value.
            setBookingdata(prev => [...prev, formData])

            return true
        }

        // Return false if the submission fails.
        return false
    }


    return (
        <main className="mainbody">

            {/* Booking displays available and booked reservation slots. */}
            {/* selectedTime and setSelectedTime allow it to update the shared selection. */}
            <Booking
                availableTimes={bookingState.availableTimes}
                bookedTimes={bookingState.bookedTimes}
                dateIs={bookingState.dateIs}
                selectedTime={selectedTime}
                setSelectedTime={setSelectedTime}
            />

            {/* BookingForm handles user input and reservation submission. */}
            {/* It receives the available times, saved bookings, shared selected time,
                and dispatch function for updating the reducer. */}
            <BookingForm
                availableTimes={bookingState.availableTimes}
                formSubmission={submitForm}
                bookingData={bookingData}
                selectedTime={selectedTime}
                setSelectedTime={setSelectedTime}
                dispatch={dispatch}
            />

        </main>
    )
}
