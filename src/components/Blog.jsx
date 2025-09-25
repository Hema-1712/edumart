import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import icon1 from '../assets/images/b1.jpg';
import icon2 from '../assets/images/b2.jpg';
import icon3 from '../assets/images/b3.jpg';

function Blog() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

 const blogs = [
    {
      id: 1,
      title: "Top 5 Study Hacks for Online Learners",
      excerpt:
        "Discover practical study techniques to improve focus, retain more, and study smarter in online courses.",
      image:icon1,
      date: "September 20, 2025",
    },
    {
      id: 2,
      title: "Why Digital Notes Are the Future of Learning",
      excerpt:
        "We explore how digital course materials can save time, cut costs, and improve the learning experience.",
      image:icon2,
      date: "September 15, 2025",
    },
    {
      id: 3,
      title: "Balancing Work and Study with Online Courses",
      excerpt:
        "Tips and tools to help you manage your time effectively while pursuing professional development.",
      image:
        icon3,
      date: "September 10, 2025",
    },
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

    <div className="container py-5">
      {/* Page Title */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">
          Our <span className="text-primary">Blog</span>
        </h1>
        <p className="text-light">
          Insights, tips, and resources for smarter learning and better results.
        </p>
      </div>
      <div className="row g-4">
        {blogs.map((blog) => (
          <div className="col-md-6 col-lg-4" key={blog.id}>
            <div className="card h-100 shadow-sm border-0">
              <img
                src={blog.image}
                className="card-img-top"
                alt={blog.title}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-semibold">{blog.title}</h5>
                <p className="text-muted small">{blog.date}</p>
                <p className="card-text">{blog.excerpt}</p>
                <a href="#!" className="btn btn-outline-primary mt-auto">
                  Read More
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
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
  
  export default Blog;
  