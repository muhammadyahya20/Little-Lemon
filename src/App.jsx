import Header from "./components/Header"
import Footer from "./components/Footer"
import Homepage from "./pages/Homepage"
import "./App.css"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import BookingPage from "./pages/BookingPage"
import ConfirmationPage from "./pages/ConfirmationPage"


function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/booking" element={<BookingPage/>} />
        <Route path="/booking-confirmed" element={<ConfirmationPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
