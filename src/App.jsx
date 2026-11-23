import { Route, Routes } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import About from "./pages/About";
import Booking from "./pages/Booking";
import CarDetails from "./pages/CarDetails";
import Contact from "./pages/Contact";
import Fleet from "./pages/Fleet";
import Home from "./pages/Home";
import Services from "./pages/Services";
import ServiceDetails from "./pages/ServiceDetails";
import Blogs from "./pages/Blogs";
import BlogDetails from "./pages/BlogDetails";
import GalleryPage from "./pages/GalleryPage";

import RouteLandingPage from "./pages/RouteLandingPage.jsx";
import NotFound from "./pages/NotFound.jsx";

import MetaPixel from "./components/MetaPixel";
import LocalBusinessSchema from "./components/LocalBusinessSchema.jsx";

import PrivacyPolicy from "./pages/PrivacyPolicy";

export default function App() {
  return (
    <>
      <MetaPixel />
      <LocalBusinessSchema />

      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route
            path="/services"
            element={<Services />}
          />

          <Route
            path="/services/:serviceId"
            element={<ServiceDetails />}
          />

          <Route path="/fleet" element={<Fleet />} />

          <Route
            path="/fleet/:id"
            element={<CarDetails />}
          />

          <Route
            path="/booking"
            element={<Booking />}
          />

          <Route path="/blogs" element={<Blogs />} />

          <Route
            path="/blogs/:blogId"
            element={<BlogDetails />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />

          <Route
            path="/gallery"
            element={<GalleryPage />}
          />

          {/* Permanent website and route directory */}
          <Route
            path="/sitemap"
            element={<NotFound isDirectoryPage />}
          />

          {/* Existing published route pages */}
          <Route
            path="/:slug"
            element={<RouteLandingPage />}
          />
          <Route
            path="/privacy-policy"
            element={<PrivacyPolicy />}
          />
          <Route
            path="*"
            element={<NotFound />}
          />
        </Route>
      </Routes>
    </>
  );
}