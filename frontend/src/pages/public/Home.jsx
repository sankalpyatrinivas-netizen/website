import React, { useEffect } from "react";
import AOS from "aos";
import Header from "../../components/public/header/Header";
import TopBanner from "../../components/public/top_banner/TopBanner";
import BookNow from "../../components/public/book_now/BookNow";
import Amenities from "../../components/public/amenities/amenities";
import AboutUs from "../../components/public/about_us/AboutUs";
import Testimonial from "../../components/public/testimonial/Testimonial";
import BunkBedPrice from "../../components/public/bunk_bed_price/BunkBedPrice";
import ContactUs from "../../components/public/contact_us/ContactUs";
import Footer from "../../components/public/footer/Footer";

const Home = () => {
   useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);
  return (
    <>
      <Header />
      <div id="home"><TopBanner /></div>
      <div id="book-now"><BookNow /></div>
      <div id="amenities"><Amenities /></div>
      <div id="about"><AboutUs /></div>
      <div id="testimonial"><Testimonial /></div>
      <div id="price"><BunkBedPrice /></div>
      <div id="contact"><ContactUs /></div>
      <Footer/>
    </>
  );
};

export default Home;
