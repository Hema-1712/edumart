import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Fa() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
   const faqs = [
    {
      id: 1,
      question: "What type of course materials do you offer?",
      answer:
        "We provide a wide variety of course resources including e-books, notes, guides, past papers, and reference materials for academic and professional courses.",
    },
    {
      id: 2,
      question: "How do I purchase study materials?",
      answer:
        "Simply browse our website, select your desired course materials, add them to your cart, and proceed to checkout. You can pay securely online.",
    },
    {
      id: 3,
      question: "Are the materials digital or physical?",
      answer:
        "Most of our materials are available in digital format (PDF/eBooks) for instant download. Some physical materials may also be available depending on the course.",
    },
    {
      id: 4,
      question: "Can I get a refund if I am not satisfied?",
      answer:
        "Yes, we offer a 7-day refund policy for digital products if there are issues with the file or if the content does not match the description.",
    },
    {
      id: 5,
      question: "Do you provide customer support?",
      answer:
        "Absolutely! Our support team is available 24/7 via email and chat to assist you with any queries.",
    },];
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
          Frequently Asked <span className="text-primary">Questions</span>
        </h1>
        <p className="text-light">
          Find answers to common questions about our course materials and
          services.
        </p>
      </div>

      {/* FAQ Accordion */}
      <div className="accordion" id="faqAccordion">
        {faqs.map((faq) => (
          <div className="accordion-item mb-3" key={faq.id}>
            <h2 className="accordion-header" id={`heading${faq.id}`}>
              <button
                className="accordion-button collapsed fw-semibold"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${faq.id}`}
                aria-expanded="false"
                aria-controls={`collapse${faq.id}`}
              >
                {faq.question}
              </button>
            </h2>
            <div
              id={`collapse${faq.id}`}
              className="accordion-collapse collapse"
              aria-labelledby={`heading${faq.id}`}
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">{faq.answer}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  

    <div className="container py-5">
      {/* Page Title */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">
          Help & <span className="text-primary">Support</span>
        </h1>
        <p className="text-light">
          Need assistance? We’re here to help you with any questions or issues.
        </p>
      </div>

      <div className="row g-4">
        {/* Support Options */}
        <div className="col-md-6 col-lg-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <i className="bi bi-chat-dots fs-1 text-primary mb-3"></i>
              <h5 className="fw-semibold">Live Chat</h5>
              <p className="text-muted">
                Chat with our support team in real-time for quick assistance.
              </p>
              <a href="#!" className="btn btn-outline-primary">
                Start Chat
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <i className="bi bi-envelope fs-1 text-primary mb-3"></i>
              <h5 className="fw-semibold">Email Support</h5>
              <p className="text-muted">
                Send us an email and we’ll get back to you within 24 hours.
              </p>
              <a href="mailto:support@edumart.com" className="btn btn-outline-primary">
                Send Email
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <i className="bi bi-book fs-1 text-primary mb-3"></i>
              <h5 className="fw-semibold">Knowledge Base</h5>
              <p className="text-muted">
                Explore guides, tutorials, and FAQs to solve issues on your own.
              </p>
              <a href="#!" className="btn btn-outline-primary">
                Browse Articles
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Support */}
      <div className="card shadow-sm border-0 p-4 mt-5">
        <h4 className="fw-semibold mb-3">Still Need Help?</h4>
        <p className="text-light">
          If you couldn’t find your answer, send us a message directly.
        </p>
        <form>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-control" placeholder="Enter your name" required />
          </div>
          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-control" placeholder="Enter your email" required />
          </div>
          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea className="form-control" rows="5" placeholder="Describe your issue"></textarea>
          </div>
          <button type="submit" className="btn btn-primary px-4">Submit</button>
        </form>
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
  
  export default Fa;
  