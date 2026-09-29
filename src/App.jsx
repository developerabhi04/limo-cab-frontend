import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import About from "./pages/About";
import Booking from "./pages/Booking";
import CarDetails from "./pages/CarDetails";
import Contact from "./pages/Contact";
import Fleet from "./pages/Fleet";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Services from "./pages/Services";
import MetaPixel from "./components/MetaPixel";
import ServiceDetails from "./pages/ServiceDetails";
import Blogs from "./pages/Blogs";
import BlogDetails from "./pages/BlogDetails";
import GalleryPage from "./pages/GalleryPage";
import LeaveReview from "./pages/LeaveReview.jsx";
import RouteLandingPage from "./pages/RouteLandingPage.jsx";
import LocalBusinessSchema from "./components/LocalBusinessSchema.jsx";



export default function App() {
  return (
    <>
      <MetaPixel />
      <LocalBusinessSchema />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/fleet/:id" element={<CarDetails />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/services/:serviceId" element={<ServiceDetails />} />
          <Route path="/leave-review" element={<LeaveReview />} />
          <Route path="/blogs/:blogId" element={<BlogDetails />} />
          <Route path="/:slug" element={<RouteLandingPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>

  );
}
