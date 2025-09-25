import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import image1 from '../assets/images/l1.jpg';
import image2 from '../assets/images/l2.jpg';
import image3 from '../assets/images/l4.jpg';
import image4 from '../assets/images/h1.jpg';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
   const featuredCourses = [
    {
      id: 1,
      title: "JavaScript Essentials",
      description: "Master JS with notes, exercises, and projects.",
      image: image1,
    },
    {
      id: 2,
      title: "Data Science Basics",
      description: "Learn Python, statistics, and machine learning.",
      image: image2,
    },
    {
      id: 3,
      title: "Digital Marketing",
      description: "SEO, Social Media, Email Marketing, and Ads.",
      image: image3
    },
  ];
const reviews = [
    { id: 1, name: "Priya Sharma", text: "These materials helped me score top marks!" },
    { id: 2, name: "Rohan Mehta", text: "High-quality guides and fast downloads." },
    { id: 3, name: "Anita Singh", text: "Loved the blog tips and extra resources." },
  ];

  const webinars = [
    { id: 1, title: "Effective Study Techniques", date: "Oct 5, 2025" },
    { id: 2, title: "Data Science Workshop", date: "Oct 12, 2025" },
    { id: 3, title: "Digital Marketing Trends", date: "Oct 20, 2025" },
  ];
   return (
        <>
          {/* Navbar */}
  
  
     <nav
    className="navbar navbar-expand-lg px-4 shadow-sm"
    style={{ backgroundColor: '#003366' }}
    data-aos="fade-right"
  >
    <div className="container-fluid">
      {/* Brand Logo + Text */}
      <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
        <img
          src={icon}
          alt="logo"
          className="img-fluid me-2"
          loading="eager"
          style={{ width: "45px", height: "45px", borderRadius: "8px" }}
        />
          EDUMART
      </Link>
  
      {/* Toggler */}
      <button
        className="navbar-toggler bg-white mx-2"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNavbar"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
  
      {/* Menu Items */}
      <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
        <ul className="navbar-nav align-items-lg-center">
          <li className="nav-item mx-2">
            <Link to="/" className="nav-link text-white d-flex align-items-center">Home</Link>
          </li>
           <li className="nav-item mx-2">
            <Link to="/shop" className="nav-link text-white d-flex align-items-center">Our Product</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/price" className="nav-link text-white d-flex align-items-center">Our Pricing</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/about" className="nav-link text-white d-flex align-items-center">About Us</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/contact" className="nav-link text-white d-flex align-items-center">Get in Touch</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/blog" className="nav-link text-white d-flex align-items-center">Blog</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/fa" className="nav-link text-white d-flex align-items-center">FAQs</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/signin" className="nav-link text-white d-flex align-items-center">Get Started</Link>
          </li>
  
          {/* Search Bar */}
          <li className="nav-item mx-2 mb-3">
            <form className="d-flex" role="search">
              <input
                className="form-control"
                type="search"
                placeholder="Search..."
                aria-label="Search"
              />
             
            </form>
          </li>
  
       
  
          {/* Login Button */}
          <li className="nav-item mx-2">
            <Link
              to="/login"
              className="btn btn-warning fw-bold  px-3 py-1 d-flex align-items-center"
            >
              Login
            </Link>
          </li>
        </ul>
      </div>
    </div>
  </nav>


      {/* Hero Section */}
  <div
  className="p-5 text-center text-dark mt-5 mb-5"
  style={{
    backgroundImage: `url(${image4})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <h1 className="display-4 fw-bold">Welcome to Edumart</h1>
  <p className="lead">
    Your one-stop digital shop for all course materials, notes, and guides.
  </p>
  <Link to="/shop" className="btn btn-primary btn-lg mt-3">
    Explore Courses
  </Link>
</div>


      {/* Featured Courses */}
      <div className="container py-5" id="featured">
        <h2 className="text-center fw-bold mb-5">Featured Courses</h2>
        <div className="row g-4">
          {featuredCourses.map((course) => (
            <div className="col-md-6 col-lg-4" key={course.id}>
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={course.image}
                  className="img-fluid"
                  alt={course.title}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-semibold">{course.title}</h5>
                  <p className="card-text text-muted">{course.description}</p>
                  <a href="#!" className="btn btn-outline-primary mt-auto">
                    View Course
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>



    <div className="container py-5">
      <h2 className="text-center fw-bold mb-4">Upcoming Webinars</h2>
      <div className="row g-4">
        {webinars.map((webinar) => (
          <div className="col-md-4" key={webinar.id}>
            <div className="card h-100 shadow-sm border-0 p-3 text-center">
              <h5 className="fw-semibold">{webinar.title}</h5>
              <p className="text-muted">{webinar.date}</p>
              <a href="#!" className="btn btn-primary btn-sm">Register</a>
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-4">What Our Students Say</h2>
      <div className="row g-4">
        {reviews.map((review) => (
          <div className="col-md-4" key={review.id}>
            <div className="card h-100 shadow-sm border-0 p-3 text-center">
              <p className="mb-2">"{review.text}"</p>
              <h6 className="fw-semibold">- {review.name}</h6>
            </div>
          </div>
        ))}
      </div>
    </div>
  <div className="bg-warning text-dark mt-5 mb-5 py-5 text-center">
      <h2 className="fw-bold mb-3">Subscribe to Our Newsletter</h2>
      <p className="mb-4">Get the latest updates on new course materials and offers.</p>
      <form className="d-flex justify-content-center gap-2 flex-wrap">
        <input type="email" className="form-control w-auto" placeholder="Enter your email" required />
        <button type="submit" className="btn btn-light">Subscribe</button>
      </form>
    </div>
    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                            
                                   <div className="footer-links">
      <h4>EDUMART</h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Price</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>
                            <li><a href="#" >How to download</a></li>


              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
                <li><a href="#" >All Products</a></li>
              <li><a href="#" >Sitemap</a></li>
              <li><a href="#" >Learn</a></li>
              <li><a href="#" >Blog</a></li>
                            <li><a href="#" >Support</a></li>
                                                        <li><a href="#" >Affilitate</a></li>


              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>
                            <li><a href="#" >Shipping Policy</a></li>
              <li><a href="#" >Careers</a></li>

            </ul>

            </div>

           
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p> EDUMART &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default Home;
  