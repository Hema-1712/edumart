import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import img from '../assets/images/a.jpg';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Container, Row, Col,  Card } from "react-bootstrap";
function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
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
      <section className="bg-warning mt-5 mb-5 text-center py-5">
        <Container>
          <h1 className="fw-bold">About Us</h1>
          <p className="lead">
            Your trusted platform for online course materials and learning resources.<br/>
                    Your one-stop shop for course materials — affordable, verified, and ready when you are.
          </p>
        </Container>
      </section>

      {/* Mission Card */}
      <section className="py-5">
        <Container>
          <Card className="shadow border-0">
            <Row className="align-items-center g-0">
              <Col md={6}>
                <img
                  src={img}
                  className="img-fluid"
                  alt="Learning"
                />
              </Col>
              <Col md={6}>
                <Card.Body>
                  <Card.Title className="fw-bold fs-3">Our Mission</Card.Title>
                  <Card.Text>
                    At <strong>EDUMART</strong>, we believe learning should be
                    accessible, affordable, and effective for everyone. Our
                    platform provides high-quality course notes, guides, and
                    resources designed to help students and professionals achieve
                    their goals.
                  </Card.Text>
                  <ul className="list-unstyled mt-3">
                    <li>📘 Comprehensive Course Notes</li>
                    <li>🎓 Easy-to-follow Study Guides</li>
                    <li>💻 Digital Access Anytime, Anywhere</li>
                    <li>📂 Wide Range of Subjects</li>
                  </ul>
                </Card.Body>
              </Col>
            </Row>
          </Card>
        </Container>
      </section>

      {/* Why Choose Us Cards */}
      <section className="text-white py-5">
        <Container>
          <h2 className="fw-bold text-center mb-4">Why Choose Us?</h2>
          <Row>
            <Col md={3} sm={6} className="mb-3">
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <Card.Title>Trusted Worldwide</Card.Title>
                  <Card.Text>
                    Students and learners rely on us globally.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} sm={6} className="mb-3">
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <Card.Title>Affordable</Card.Title>
                  <Card.Text>
                    High-quality resources at low cost.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} sm={6} className="mb-3">
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <Card.Title>Updated Content</Card.Title>
                  <Card.Text>
                    We keep materials fresh and relevant.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} sm={6} className="mb-3">
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <Card.Title>User-Friendly</Card.Title>
                  <Card.Text>
                    Easy to access and use across devices.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Vision Card */}
      <section className="py-5">
        <Container>
          <Card className="text-center shadow border-0">
            <Card.Body>
              <Card.Title className="fw-bold fs-3">Our Vision</Card.Title>
              <Card.Text className="lead">
                To be the go-to hub for reliable online learning materials,
                empowering millions of learners to excel in their education and
                career.
              </Card.Text>
            </Card.Body>
          </Card>
        </Container>
      </section>

  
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
  
  export default About;
  