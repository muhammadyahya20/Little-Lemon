import { fireEvent, render, screen } from "@testing-library/react"
import BookingForm from "../components/BookingForm"
import { test, expect, describe } from "vitest"
import { initializeTimes, updateTimes } from "../components/BookingMain"
import Booking from "../components/Booking"
import BookingPage from "../pages/BookingPage"


describe("The unit tests for BookingForm", () => {
    // Test1
    test("A simple test that renders the date label", () => {
        render(
            <BookingForm
                availableTimes={[]}
                dispatch={() => { }}
            />
        )

        const dateLabel = screen.getByText("Please select the date")

        expect(dateLabel).toBeInTheDocument()
    })

    // Test2
    test("Test to verify that the retrun values are as expected", () => {
        const availableTimes = ["17:30",
            "18:00",
            "18:30",
            "19:00",
            "19:30",
            "20:00",
            "20:30",
            "21:00",
            "21:30",
            "22:00"]
        const bookedTimes = []

        expect(initializeTimes()).toEqual({ availableTimes, bookedTimes })
    })

    // Test3
    test("Test to verify the updateTimes working correctly", () => {
        const availableTimes = ["17:30",
            "18:00",
            "18:30",
            "19:00",
            "19:30",
            "20:00",
            "20:30",
            "21:00",
            "21:30",
            "22:00"]
        const bookedTimes = []

        expect(updateTimes({availableTimes, bookedTimes}, {type : "booked", time: "17:30"})).toEqual( {availableTimes : [ 
            "18:00",
            "18:30",
            "19:00",
            "19:30",
            "20:00",
            "20:30",
            "21:00",
            "21:30",
            "22:00"],bookedTimes:["17:30"]})
    })

    // Test4
    test("Test to verify the update times working correctly on datechange", ()=> {
        const availableTimes = ["17:30",
            "18:00",
            "18:30",
            "19:00",
            "19:30",
            "20:00",
            "20:30",
            "21:00",
            "21:30",
            "22:00"]
        const bookedTimes = []
        expect(updateTimes({availableTimes, bookedTimes}, {type: "dateChange"})).toEqual({availableTimes : [ 
            "17:30",
            "18:00",
            "18:30",
            "19:00",
            "19:30",
            "20:00",
            "20:30",
            "21:00",
            "21:30",
            "22:00"],bookedTimes:[]})
    })

    // Test5
    test("Booking page render text check", ()=> {
        render(<Booking 
        availableTimes={[]}
        bookedTimes = {[]}
        />)
        const testText = screen.getByRole("heading", {level: 1})
        expect(testText).toHaveTextContent("Booking Reservations")
    })

    // Test6
    test("Submit button Test", ()=> {
        render(<BookingPage/>)
        const selectDate = screen.getByLabelText("Please select the date")
        const selectTime = screen.getByLabelText("Please select the time")
        const selectGuest = screen.getByLabelText("Number of guests")
        const selectEvent = screen.getByLabelText("Please select the occasion")
        const sectionBo = screen.getByRole("region", {name : "Booked Time Slots"})

        fireEvent.change(selectDate, {target: {value : "2026-12-14"}})
        fireEvent.change(selectTime, {target : {value : "17:30"}})
        fireEvent.change(selectGuest, {target:{value: "2"}})
        fireEvent.change(selectEvent, {target:{value: "birthday"}})
        fireEvent.click(screen.getByRole("button", {name : "Reserve Now"}))

        expect(sectionBo).toHaveTextContent("17:30")


    })
})
