import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from '../assets/images/p1.jpg';
import img2 from '../assets/images/p2.jpg';
import img3 from '../assets/images/p3.jpg';
import img4 from '../assets/images/p4.jpg';
import img5 from '../assets/images/p5.jpg';
import img6 from '../assets/images/p6.jpg';
import img7 from '../assets/images/p7.jpg';
import img8 from '../assets/images/p8.jpg';
import image from '../assets/images/c1.jpg';

function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
   const testimonials = [
    {
      id: 1,
      name: "Amit Verma",
      role: "Computer Science Student",
      feedback:
        "EduMart helped me ace my exams with easy-to-understand notes and guides. Highly recommended!",
    },
    {
      id: 2,
      name: "Priya Sharma",
      role: "MBA Student",
      feedback:
        "The course materials are top-notch. I loved the Digital Marketing guide, it boosted my skills instantly.",
    },
    {
      id: 3,
      name: "Rahul Singh",
      role: "Engineering Graduate",
      feedback:
        "Thanks to EduMart, I cleared my backlog with the study notes. Super helpful and affordable!",
    },
  ];
const jobs = [
    {
      id: 1,
      title: "Content Writer (Course Notes)",
      location: "Remote",
      type: "Part-Time",
      description:
        "Create well-structured course notes, summaries, and guides for various subjects.",
    },
    {
      id: 2,
      title: "Digital Marketing Intern",
      location: "New Delhi, India",
      type: "Internship",
      description:
        "Assist in SEO, social media campaigns, and marketing strategies to grow our student community.",
    },
    {
      id: 3,
      title: "Full-Stack Developer",
      location: "Bangalore, India",
      type: "Full-Time",
      description:
        "Build and maintain web applications, improve user experience, and integrate payment systems.",
    },
  ];
  const stats = [
    { id: 1, label: "Courses Available", value: "120+" },
    { id: 2, label: "Active Learners", value: "50K+" },
    { id: 3, label: "Downloads", value: "200K+" },
    { id: 4, label: "Expert Instructors", value: "300+" },
  ];
   const discussions = [
    {
      id: 1,
      title: "Best resources for learning Python?",
      author: "Ravi Kumar",
      replies: 12,
      category: "Programming",
    },
    {
      id: 2,
      title: "Tips for cracking MBA entrance exams?",
      author: "Priya Sharma",
      replies: 8,
      category: "Management",
    },
    {
      id: 3,
      title: "Share your exam preparation strategies",
      author: "Anjali Mehta",
      replies: 20,
      category: "General",
    },
  ];
  const products = [
    {
      id: 1,
      name: "JavaScript Notes PDF",
      price: "₹199",
      description: "Concise and exam-focused notes covering core JS concepts.",
      image: img1,
    },
    {
      id: 2,
      name: "MBA Marketing Guide",
      price: "₹299",
      description: "Comprehensive guide for MBA marketing students with case studies.",
      image:img2,
    },
    {
      id: 3,
      name: "Python for Data Science",
      price: "₹249",
      description: "Step-by-step Python reference notes for data analysis & ML basics.",
      image: img3,
    },
    {
      id: 4,
      name: "JEE Maths Notes",
      price: "₹149",
      description: "Clear explanations with diagrams and solved examples.",
      image: img4,
    },
    {
      id: 5,
      name: "Accounting Basics Guide",
      price: "₹199",
      description: "Simplified accounting concepts for commerce and MBA students.",
      image: img5,
    },
    {
      id: 6,
      name: "Web Development Full Pack",
      price: "₹399",
      description: "HTML, CSS, and JS combined study pack with project examples.",
      image: img6,
    },
    {
      id: 7,
      name: "Biology Exam Notes",
      price: "₹179",
      description: "Crisp biology notes with diagrams and important definitions.",
      image: img7,
    },
    {
      id: 8,
      name: "MBA Finance Case Studies",
      price: "₹349",
      description: "Detailed finance case studies with solved questions.",
      image: img8,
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
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">
          EduMart <span className="text-primary">Shop</span>
        </h1>
        <p className="text-light">
          Browse and download high-quality course materials at affordable prices.
        </p>
      </div>

      {/* Products Grid */}
      <div className="row g-4">
        {products.map((product) => (
          <div key={product.id} className="col-md-6 col-lg-3">
            <div className="card h-100 shadow-sm border-0">
              <img
                src={product.image}
                alt={product.name}
                className="img-fluid"
                style={{ height: "200px", objectFit: "cover", borderRadius:'16px' }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="fw-bold">{product.name}</h5>
                <p className="text-muted">{product.description}</p>
                <h6 className="fw-bold text-primary">{product.price}</h6>
                <a href="#buy" className="btn btn-primary mt-auto">
                  Buy Now
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  

 <div className="container py-5">
      {/* Page Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">
          Join <span className="text-primary">Our Team</span>
        </h1>
        <p className="text-light">
          Explore career opportunities at EduMart and help us empower students worldwide.
        </p>
      </div>

      {/* Job Listings */}
      <div className="row g-4">
        {jobs.map((job) => (
          <div key={job.id} className="col-md-6">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title fw-bold">{job.title}</h5>
                <p className="text-dark mb-1">
                  📍 {job.location} | 💼 {job.type}
                </p>
                <p>{job.description}</p>
                <a href="#apply" className="btn btn-outline-primary">
                  Apply Now
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="text-center mt-5">
        <p className="text-light">
          Didn’t find a role that fits? Send us your CV at{" "}
          <a href="mailto:careers@edumart.com" className="text-primary">
            careers@edumart.com
          </a>
        </p>
      </div>
    </div>
 
 

    <div className="container py-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">
          EduMart <span className="text-primary">Community</span>
        </h1>
        <p className="text-light">
          Connect with learners, ask questions, and share your knowledge.
        </p>
        <a href="#new-post" className="btn btn-primary">
          Start a Discussion
        </a>
      </div>

      {/* Discussion List */}
      <div className="row g-4">
        {discussions.map((post) => (
          <div key={post.id} className="col-md-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h5 className="fw-bold">{post.title}</h5>
                <p className="text-dark mb-1">
                  🖊️ {post.author} | 💬 {post.replies} replies
                </p>
                <span className="badge bg-primary">{post.category}</span>
                <div className="mt-3">
                  <a href="#view" className="btn btn-outline-primary btn-sm">
                    View Discussion
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-5">
        <p className="text-light">
          Want to be part of something bigger? Join our{" "}
          <a href="#forums" className="text-primary">
            Forums
          </a>{" "}
          and connect with thousands of learners.
        </p>
      </div>
    </div>
 

    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">
          What Our <span className="text-primary">Students Say</span>
        </h1>
        <p className="text-light">
          Real feedback from learners who used our course materials.
        </p>
         <img
                src={image}
                alt='edumart'
                className="img-fluid"
                style={{ borderRadius:'16px' }}
              />
      </div>

      <div className="row g-4">
        {testimonials.map((t) => (
          <div key={t.id} className="col-md-4">
            <div className="card h-100 shadow-sm border-0 text-center p-4">
             
              <h5 className="fw-bold">{t.name}</h5>
              <p className="text-muted">{t.role}</p>
              <p className="fst-italic">“{t.feedback}”</p>
            </div>
          </div>
        ))}
      </div>
    </div>
 

    <div className="container py-5">
      {/* Page Title */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">
          Our <span className="text-primary">Impact</span>
        </h1>
        <p className="text-light">
          Numbers that show how EduMart helps learners grow worldwide.
        </p>
      </div>

      {/* Stats Section */}
      <div className="row text-center g-4">
        {stats.map((item) => (
          <div key={item.id} className="col-6 col-md-3">
            <div className="card border-0 shadow-sm p-4 h-100">
              <h2 className="fw-bold text-primary">{item.value}</h2>
              <p className="text-muted mb-0">{item.label}</p>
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
  
  export default Shop;
  