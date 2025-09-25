import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/l1.jpg';
import image2 from '../assets/images/l2.jpg';
import image3 from '../assets/images/l3.jpg';
import image4 from '../assets/images/l4.jpg';

function Price() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

  const plans = [
    {
      id: 1,
      name: "Basic",
      price: "₹499",
      features: [
        "Access to 5 eBooks",
        "Downloadable Notes",
        "Email Support",
      ],
    },
    {
      id: 2,
      name: "Standard",
      price: "₹999",
      features: [
        "Access to 15 eBooks",
        "Downloadable Notes & Guides",
        "Priority Email Support",
        "1 Month Access to Webinars",
      ],
    },
    {
      id: 3,
      name: "Premium",
      price: "₹1999",
      features: [
        "Access to All Materials",
        "Downloadable Notes, Guides & Past Papers",
        "24/7 Priority Support",
        "3 Months Access to Webinars",
        "Certification Assistance",
      ],
    },
  ];
 const resources = [
    {
      id: 1,
      title: "JavaScript Basics PDF",
      description: "A beginner-friendly guide to JavaScript fundamentals.",
      file: "#",
      image: image1,
    },
    {
      id: 2,
      title: "Python for Data Science",
      description: "Step-by-step Python guide with exercises and examples.",
      file: "#",
      image:image2,
    },
    {
      id: 3,
      title: "Study Tips & Techniques",
      description: "Proven methods to improve focus and retention.",
      file: "#",
      image: image3,
    },
    {
      id: 4,
      title: "Digital Marketing Handbook",
      description: "Learn SEO, social media, and email marketing basics.",
      file: "#",
      image: image4,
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
          Our <span className="text-primary">Pricing</span> Plans
        </h1>
        <p className="text-light">
          Choose a plan that fits your study needs and budget.
        </p>
      </div>

      <div className="row g-4">
        {plans.map((plan) => (
          <div className="col-md-6 col-lg-4" key={plan.id}>
            <div className="card h-100 shadow-sm border-0 text-center p-4">
              <h5 className="fw-semibold mb-3">{plan.name}</h5>
              <h2 className="text-primary fw-bold mb-3">{plan.price}</h2>
              <ul className="list-unstyled mb-4 text-muted">
                {plan.features.map((feature, index) => (
                  <li key={index}>• {feature}</li>
                ))}
              </ul>
              <a href="#!" className="btn btn-primary px-4">
                Choose Plan
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  


 
    <div className="container py-5">
      {/* Page Title */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">
          Learning <span className="text-primary">Resources</span>
        </h1>
        <p className="text-light">
          Free guides, tutorials, and downloadable materials to enhance your learning.
        </p>
      </div>

      {/* Resource Cards */}
      <div className="row g-4">
        {resources.map((resource) => (
          <div className="col-md-6 col-lg-3" key={resource.id}>
            <div className="card h-100 shadow-sm border-0">
              <img
                src={resource.image}
                className="img-fluid"
                alt={resource.title}
                style={{ height: "180px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-semibold">{resource.title}</h5>
                <p className="card-text text-dark">{resource.description}</p>
                <a href={resource.file} className="btn btn-outline-primary mt-auto" download>
                  Download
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
  
  export default Price;
  