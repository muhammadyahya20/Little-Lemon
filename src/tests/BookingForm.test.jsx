
import { fireEvent, getByLabelText, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, test, vi } from "vitest"
import { MemoryRouter } from "react-router-dom"

import BookingForm from "../components/BookingForm"
import Booking from "../components/Booking"
import BookingMain, { initializeTimes, updateTimes } from "../components/BookingMain"
import BookingPage from "../pages/BookingPage"


describe("The unit tests for BookingForm", () => {

    // Runs after every test to prevent LocalStorage data
    // from one test affecting another test.
    afterEach(() => {
        localStorage.clear()
    })

    // Test 1: Verify that the BookingForm renders the date label.
    test("A simple test that renders the date label", () => {

        // Render BookingForm with an empty list of available times.
        render(
            <BookingForm
                availableTimes={[]}
                dispatch={() => { }}
            />
        )

        // Find the date label using its visible text.
        const dateLabel = screen.getByText("Please select the date")

        // Verify that the date label exists in the document.
        expect(dateLabel).toBeInTheDocument()
    })


    // Test 2: Verify that initializeTimes returns the expected initial values.
    test("Test to verify that the return values are as expected", () => {

        const bookedTimes = []

        // vi.fn() creates a mock function.
        // vi.stubGlobal() makes fetchAPI available as a global function
        // inside the test environment.
        const availableTimes = ["17:30", "18:00", "19:00"]
        vi.stubGlobal("fetchAPI", vi.fn(() => availableTimes))

        // Check the initial state returned by initializeTimes().
        expect(initializeTimes()).toEqual({
            availableTimes: [],
            bookedTimes,
            dateIs: expect.any(Date)
        })
    })


    // Test 3: Verify that updateTimes handles a successful booking.
    test("Test to verify the updateTimes working correctly", () => {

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
        const dateIs = new Date("2026-12-16")

        // Pass the current state and a booked action to the reducer.
        // The selected time should be removed from availableTimes
        // and added to bookedTimes.
        expect(
            updateTimes(
                { availableTimes, bookedTimes, dateIs },
                { type: "booked", time: "17:30", date: "2026-12-16" }
            )
        ).toEqual({
            availableTimes: [
                "18:00",
                "18:30",
                "19:00",
                "19:30",
                "20:00",
                "20:30",
                "21:00",
                "21:30",
                "22:00"
            ],
            bookedTimes: ["17:30"],
            dateIs: expect.any(Date)
        })
    })


    // Test 4: Verify that updateTimes handles a date change.
    test("Test to verify the updateTimes working correctly on dateChange", () => {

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

        // Mock fetchAPI so it returns predictable available times.
        vi.stubGlobal("fetchAPI", vi.fn(() => availableTimes))

        const bookedTimes = []
        const dateIs = new Date()

        // Pass an empty bookingData array because there are no
        // previously saved bookings for the selected date.
        expect(
            updateTimes(
                { availableTimes, bookedTimes, dateIs },
                {
                    type: "dateChange",
                    date: new Date("2026-12-14"),
                    bookingData: []
                }
            )
        ).toEqual({
            availableTimes: [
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
            ],
            bookedTimes: [],
            dateIs: new Date("2026-12-14")
        })
    })


    // Test 5: Verify that the Booking component renders its main heading.
    test("Booking page render text check", () => {

        render(
            <Booking
                availableTimes={[]}
                bookedTimes={[]}
            />
        )

        // Find the level-one heading.
        const testText = screen.getByRole("heading", { level: 1 })

        // Verify that the heading contains the expected text.
        expect(testText).toHaveTextContent("Booking Reservations")
    })


    // Test 6: Verify the booking form submission flow.
    test("Submit button Test", () => {

        // Mock submitAPI to simulate a successful booking submission.
        vi.stubGlobal("submitAPI", vi.fn(() => true))

        // MemoryRouter provides routing context for components
        // that use React Router hooks such as useNavigate().
        render(
            <MemoryRouter>
                <BookingPage />
            </MemoryRouter>
        )

        // Find the form fields using their associated labels.
        const selectDate = screen.getByLabelText("Please select the date")
        const selectTime = screen.getByLabelText("Please select the time")
        const selectGuest = screen.getByLabelText("Number of guests")
        const selectEvent = screen.getByLabelText("Please select the occasion")

        // Find the booked slots section to verify the result.
        const sectionBo = screen.getByRole("region", { name: "Booked Time Slots" })

        // Simulate the user filling out the booking form.
        fireEvent.change(selectDate, { target: { value: "2026-12-14" } })
        fireEvent.change(selectTime, { target: { value: "17:30" } })
        fireEvent.change(selectGuest, { target: { value: "2" } })
        fireEvent.change(selectEvent, { target: { value: "birthday" } })

        // Simulate clicking the Reserve Now button.
        fireEvent.click(screen.getByRole("button", { name: "Reserve Now" }))

        // Verify that the selected time appears in the booked slots section.
        expect(sectionBo).toHaveTextContent("17:30")
    })


    // Test 7: Verify that initializeTimes reads saved bookings from LocalStorage.
    test("initializeTimes reads saved bookings from localStorage", () => {

        // Prepare sample booking data and save it in LocalStorage.
        // JSON.stringify() converts the array into a string because
        // LocalStorage only stores string values.
        localStorage.setItem(
            "bookingData",
            JSON.stringify([
                {
                    date: new Date().toISOString().slice(0, 10),
                    time: "18:00",
                    guest: 4,
                    occasion: "birthday"
                }
            ])
        )

        // initializeTimes() reads the saved data and creates the initial state.
        const data = initializeTimes()

        // Verify that the saved booking time is restored.
        expect(data.bookedTimes).toEqual(["18:00"])
    })


    // Test 8: Verify that BookingMain writes booking data to LocalStorage.
    test("BookingMain saves data to localStorage", () => {

        // Render BookingMain inside MemoryRouter because it uses
        // React Router functionality.
        render(
            <MemoryRouter>
                <BookingMain />
            </MemoryRouter>
        )

        // Find the booking form fields.
        const selectDate = screen.getByLabelText("Please select the date")
        const selectTime = screen.getByLabelText("Please select the time")
        const selectGuest = screen.getByLabelText("Number of guests")
        const selectEvent = screen.getByLabelText("Please select the occasion")

        // Simulate filling out the booking form.
        fireEvent.change(selectDate, { target: { value: "2026-12-16" } })
        fireEvent.change(selectTime, { target: { value: "18:00" } })
        fireEvent.change(selectGuest, { target: { value: "2" } })
        fireEvent.change(selectEvent, { target: { value: "birthday" } })

        // Simulate submitting the booking.
        fireEvent.click(screen.getByRole("button", { name: "Reserve Now" }))

        // Retrieve the saved booking data from LocalStorage.
        const data = localStorage.getItem("bookingData")

        // JSON.parse() converts the stored JSON string back into an array.
        const parsedData = JSON.parse(data)

        // Verify that the submitted booking was successfully saved.
        expect(parsedData).toEqual([
            {
                date: new Date().toISOString().slice(0, 10),
                time: "18:00",
                guest: "2",
                occasion: "birthday"
            }
        ])
    })

    // Test9
    test("Input fields have correct attributes", () => {

        // Render BookingForm with an empty list of available times.
        // We only need to inspect the HTML attributes, so no user interaction is required.
        render(
            <BookingForm
                availableTimes={[]}
                dispatch={() => { }}
            />
        )

        // Find each form field using its associated label.
        const date = screen.getByLabelText("Please select the date")
        const time = screen.getByLabelText("Please select the time")
        const guest = screen.getByLabelText("Number of guests")
        const occasion = screen.getByLabelText("Please select the occasion")

        // Verify that the date input uses the correct HTML5 input type.
        expect(date).toHaveAttribute("type", "date")

        // Verify that the date field is required.
        expect(date).toBeRequired()

        // Verify that the time dropdown is required.
        expect(time).toBeRequired()

        // Verify that the guest input only accepts numbers between 1 and 10.
        expect(guest).toHaveAttribute("min", "1")
        expect(guest).toHaveAttribute("max", "10")

        // Verify that the guest field uses the number input type.
        expect(guest).toHaveAttribute("type", "number")

        // Verify that the guest field is required.
        expect(guest).toBeRequired()

        // Verify that the occasion dropdown is required.
        expect(occasion).toBeRequired()
    })


    // Test10
    test("Test to see if the form is valid", () => {

        // Render BookingForm with 17:30 as an available reservation time.
        // setSelectedTime and formSubmission are mock functions required by BookingForm.
        render(
            <BookingForm
                availableTimes={["17:30"]}
                dispatch={() => { }}
                setSelectedTime={vi.fn(() => "")}
                formSubmission={vi.fn(() => "")}
            />
        )

        // Find the booking form fields using their associated labels.
        const selectDate = screen.getByLabelText("Please select the date")
        const selectTime = screen.getByLabelText("Please select the time")
        const selectGuest = screen.getByLabelText("Number of guests")
        const selectEvent = screen.getByLabelText("Please select the occasion")

        // Find the Reserve Now button using its accessible role and name.
        const formbtn = screen.getByRole("button", { name: "Reserve Now" })

        // Simulate the user selecting a reservation date.
        fireEvent.change(selectDate, { target: { value: "2026-12-17" } })

        // Simulate the user selecting an available reservation time.
        fireEvent.change(selectTime, { target: { value: "17:30" } })

        // Simulate the user entering the number of guests.
        fireEvent.change(selectGuest, { target: { value: "2" } })

        // Simulate the user selecting a reservation occasion.
        fireEvent.change(selectEvent, { target: { value: "birthday" } })

        // Verify that the button becomes enabled when all required fields have values.
        expect(formbtn).toBeEnabled()
    })


    // Test11
    test("Test to see if the form is invalid", () => {

        // Render BookingForm with 17:30 as an available reservation time.
        // setSelectedTime and formSubmission are mock functions required by BookingForm.
        render(
            <BookingForm
                availableTimes={["17:30"]}
                dispatch={() => { }}
                setSelectedTime={vi.fn(() => "")}
                formSubmission={vi.fn(() => "")}
            />
        )

        // Find the booking form fields using their associated labels.
        const selectDate = screen.getByLabelText("Please select the date")
        const selectTime = screen.getByLabelText("Please select the time")
        const selectGuest = screen.getByLabelText("Number of guests")
        const selectEvent = screen.getByLabelText("Please select the occasion")

        // Find the Reserve Now button.
        const formbtn = screen.getByRole("button", { name: "Reserve Now" })

        // Simulate the user selecting a reservation date.
        fireEvent.change(selectDate, { target: { value: "2026-12-17" } })

        // Simulate the user selecting an available reservation time.
        fireEvent.change(selectTime, { target: { value: "17:30" } })

        // Simulate the user entering the number of guests.
        fireEvent.change(selectGuest, { target: { value: "2" } })

        // Leave the occasion field empty to simulate an incomplete form.
        fireEvent.change(selectEvent, { target: { value: "" } })

        // Verify that the button remains disabled when a required field is empty.
        expect(formbtn).toBeDisabled()
    })
})


