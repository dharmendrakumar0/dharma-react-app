import React from 'react'

import AboutImg from '../../assets/images/about-us.jpg';
import ServiceImg1 from '../../assets/images/construction1.jpg';
import ServiceImg2 from '../../assets/images/construction2.jpg';
import ServiceImg3 from '../../assets/images/construction3.jpg';
import ServiceImg4 from '../../assets/images/construction4.jpg';
import ServiceImg5 from '../../assets/images/construction5.jpg';
import ServiceImg6 from '../../assets/images/construction6.jpg';
import ServiceImg7 from '../../assets/images/construction7.jpg';
import ServiceImg8 from '../../assets/images/construction8.jpg';
import Icon1 from '../../assets/images/icon-1.svg';
import Icon2 from '../../assets/images/icon-2.svg';
import Icon3 from '../../assets/images/icon-3.svg';

const Home = () => {
    return (
        <>
            <main>
                {/* Hero Section */}
                <section className="section-1">
                    <div className="hero d-flex align-items-center">
                        <div className="container-fluid">
                            <div className="text-center">
                                <span>Welcome Amazing Constructions</span>
                                <h1>Building Your Dreams <br /> With precision and excellence</h1>
                                <p>We provide top-notch construction services to bring your vision to life. <br />With attention to detail and quality craftsmanship.</p>
                                <div className='mt-4'>
                                    <a className="btn btn-primary">Contact Now</a>
                                    <a className="btn btn-secondary ms-2">View Projects</a>
                                </div>
                                
                            </div>
                        </div>
                    </div>
                </section>

                {/* About Section */}
                <section className="section-2 py-5">
                    <div className="container py-5">
                        <div className="row">
                            <div className="col-md-6">
                                <img src={AboutImg} className="w-100" alt="" />
                            </div>
                            <div className="col-md-6">
                                <span className='text-uppercase'>About Us</span>
                                <h2>Who We Are</h2>
                                <p>We are a leading construction company dedicated to turning your dreams into reality. 
                                    Our team of experts ensures quality and precision in every project we undertake. Also we are provide best servce to our clients.</p>
                                <p>Our commitment to excellence and customer satisfaction sets us apart in the construction industry. 
                                    We strive to deliver projects that exceed expectations and stand the test of time. We are honest and transparent in all our dealings with clients.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Our Services */}
                <section className="section-3 bg-light py-5">
                    <div className="container-fluid py-5">
                        <div className="section-header text-center">
                            <span>Our Services</span>
                            <h2>Our Construction Services</h2>
                            <p>We offer a wide range of construction services to meet your needs and exceed your expectations.</p>
                        </div>
                        <div className="row pt-4">
                            <div className="col-md-3 col-lg-3">
                                <div className="item">
                                    <div className="service-image">
                                        <img src={ServiceImg1} alt="" className='w-100'/>
                                    </div>
                                    <div className="service-body">
                                        <div className="service-title">
                                            <h3>Specialty Construction</h3>
                                        </div>
                                        <div className="service-content">
                                            <p>Specialty construction services tailored to your unique project requirements and focused on delivering exceptional results.</p>
                                        </div>
                                        <a href="" className='btn btn-primary'>Read More</a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3 col-lg-3">
                                <div className="item">
                                    <div className="service-image">
                                        <img src={ServiceImg2} alt="" className='w-100'/>
                                    </div>
                                    <div className="service-body">
                                        <div className="service-title">
                                            <h3>Specialty Construction</h3>
                                        </div>
                                        <div className="service-content">
                                            <p>Specialty construction services tailored to your unique project requirements and focused on delivering exceptional results.</p>
                                        </div>
                                        <a href="" className='btn btn-primary'>Read More</a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3 col-lg-3">
                                <div className="item">
                                    <div className="service-image">
                                        <img src={ServiceImg3} alt="" className='w-100'/>
                                    </div>
                                    <div className="service-body">
                                        <div className="service-title">
                                            <h3>Specialty Construction</h3>
                                        </div>
                                        <div className="service-content">
                                            <p>Specialty construction services tailored to your unique project requirements and focused on delivering exceptional results.</p>
                                        </div>
                                        <a href="" className='btn btn-primary'>Read More</a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3 col-lg-3">
                                <div className="item">
                                    <div className="service-image">
                                        <img src={ServiceImg4} alt="" className='w-100'/>
                                    </div>
                                    <div className="service-body">
                                        <div className="service-title">
                                            <h3>Specialty Construction</h3>
                                        </div>
                                        <div className="service-content">
                                            <p>Specialty construction services tailored to your unique project requirements and focused on delivering exceptional results.</p>
                                        </div>
                                        <a href="" className='btn btn-primary'>Read More</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Why Choose Us */}
                <section className="section-4 py-5">
                    <div className="container py-5">
                        <div className="section-header text-center">
                            <span>Why Choose Us</span>
                            <h2>Our Commitment to Excellence</h2>
                            <p>We are dedicated to providing top-notch construction services, ensuring <br /> quality, safety, and customer satisfaction in every project we undertake.</p>
                        </div>
                        <div className="row pt-4">
                            <div className="col-md-4">
                                <div className="card shadow border-0 p-4">
                                    <div className="card-icon">
                                        <img src={Icon1} alt="" />
                                    </div>
                                    <div className="card-title mt-3">
                                        <h3>Expert Team</h3>
                                    </div>
                                    <p className="card-text">Our team of skilled professionals is committed to delivering excellence in every project.</p>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card shadow border-0 p-4">
                                    <div className="card-icon">
                                        <img src={Icon2} alt="" />
                                    </div>
                                    <div className="card-title mt-3">
                                        <h3>Superior Craftsmanship</h3>
                                    </div>
                                    <p className="card-text">Superior craftsmanship is at the heart of everything we build, ensuring lasting quality and attention to detail.</p>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card shadow border-0 p-4">
                                    <div className="card-icon">
                                        <img src={Icon3} alt="" />
                                    </div>
                                    <div className="card-title mt-3">
                                        <h3>Customer Focus</h3>
                                    </div>
                                    <p className="card-text">We prioritize our clients' needs, ensuring their vision is realized with the highest level of service and satisfaction.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                </section>

                {/* Our Project */}
                <section className="section-3 bg-light py-5">
                    <div className="container-fluid py-5">
                        <div className="section-header text-center">
                            <span>Our Projects</span>
                            <h2>Discover our diverse range of projects</h2>
                            <p>We take pride in delivering high-quality projects that stand the test of time and exceed our clients' expectations.</p>
                        </div>
                        <div className="row pt-4">
                            <div className="col-md-3 col-lg-3">
                                <div className="item">
                                    <div className="service-image">
                                        <img src={ServiceImg5} alt="" className='w-100'/>
                                    </div>
                                    <div className="service-body">
                                        <div className="service-title">
                                            <h3>Kolkata Project</h3>
                                        </div>
                                        <div className="service-content">
                                            <p>Specialty construction services tailored to your unique project requirements and focused on delivering exceptional results.</p>
                                        </div>
                                        <a href="" className='btn btn-primary'>Read More</a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3 col-lg-3">
                                <div className="item">
                                    <div className="service-image">
                                        <img src={ServiceImg6} alt="" className='w-100'/>
                                    </div>
                                    <div className="service-body">
                                        <div className="service-title">
                                            <h3>Kolkata Project</h3>
                                        </div>
                                        <div className="service-content">
                                            <p>Specialty construction services tailored to your unique project requirements and focused on delivering exceptional results.</p>
                                        </div>
                                        <a href="" className='btn btn-primary'>Read More</a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3 col-lg-3">
                                <div className="item">
                                    <div className="service-image">
                                        <img src={ServiceImg7} alt="" className='w-100'/>
                                    </div>
                                    <div className="service-body">
                                        <div className="service-title">
                                            <h3>Kolkata Project</h3>
                                        </div>
                                        <div className="service-content">
                                            <p>Specialty construction services tailored to your unique project requirements and focused on delivering exceptional results.</p>
                                        </div>
                                        <a href="" className='btn btn-primary'>Read More</a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3 col-lg-3">
                                <div className="item">
                                    <div className="service-image">
                                        <img src={ServiceImg8} alt="" className='w-100'/>
                                    </div>
                                    <div className="service-body">
                                        <div className="service-title">
                                            <h3>Kolkata Project</h3>
                                        </div>
                                        <div className="service-content">
                                            <p>Specialty construction services tailored to your unique project requirements and focused on delivering exceptional results.</p>
                                        </div>
                                        <a href="" className='btn btn-primary'>Read More</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="section-5 py-5">
                    <div className="container">
                        <div className="section-header text-center">
                            <span>Testimonials</span>
                            <h2>What Our Clients Say about Us</h2>
                            <p>Hear from our satisfied clients about their experiences working with us and the exceptional results we've delivered.</p>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}

export default Home