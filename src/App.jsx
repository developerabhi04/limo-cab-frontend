import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import About from "./pages/About";
import Booking from "./pages/Booking";
import CarDetails from "./pages/CarDetails";
import Contact from "./pages/Contact";
import Fleet from "./pages/Fleet";
import Home from "./pages/Home";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Services from "./pages/Services";
import TrackBooking from "./pages/TrackBooking";
import ContactUs from "./pages/ContactUs";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/fleet" element={<Fleet />} />
        <Route path="/fleet/:id" element={<CarDetails />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/track-booking" element={<TrackBooking />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
