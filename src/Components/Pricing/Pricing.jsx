import React from "react";
import AnimateOnScroll from "../Hooks/AnimateOnScroll";

function PricingPlanSection(){
    return(
        <div className="section">
            <div className="hero-container">
                <div className="d-flex flex-column justify-content-center text-center gspace-5">
                    <AnimateOnScroll animation="fadeInUp" speed="normal">
                        <div className="d-flex flex-column gspace-2">
                            <div className="sub-heading align-self-center">
                                <i className="fa-regular fa-circle-dot"></i>
                                <span>Our Core Services</span>
                            </div>
                            <h2 className="title-heading heading-container heading-container-short">
                                Flexible Pricing Plans for Every Business
                            </h2>
                        </div>
                    </AnimateOnScroll>
                    <div className="row row-cols-lg-3 row-cols-1 grid-spacer-2">
                        <div className="col">
                            <div className="pricing-container">
                                <AnimateOnScroll animation="fadeInLeft" speed="normal">
                                    <div className="card card-pricing-title">
                                        <div className="spacer" />
                                        <div className="content">
                                            <h3 className="title-heading">Let's Find the Right Strategy for You!</h3>
                                            <div className="link-wrapper">
                                            <a href="./contact">Book a Free Consultation</a>
                                            <i className="fa-solid fa-arrow-circle-right"></i>
                                            </div>
                                        </div>
                                    </div>
                                </AnimateOnScroll>

                                <AnimateOnScroll animation="fadeInUp" speed="normal">
                                    <div className="card card-pricing">
                                        <h4>Basic Plan</h4>
                                        <div className="d-flex flex-row gspace-1 align-items-center h-100">
                                            <h3>$299</h3>
                                            <p>/Month</p>
                                        </div>
                                        <a href="#" className="btn btn-accent">
                                            <div className="btn-title">
                                                <span>View Details</span>
                                            </div>
                                            <div className="icon-circle">
                                                <i className="fa-solid fa-arrow-right"></i>
                                            </div>
                                        </a>
                                        <ul className="check-list">
                                            <li><a href="./single_services">Graphic Design</a></li>
                                            <li><a href="./single_services">5 social media posts OR 1 flyer</a></li>
                                            <li><a href="./single_services">Digital Marketing</a></li>
                                            <li><a href="./single_services">Basic social media setup</a></li>
                                            <li><a href="./single_services">8 posts/month</a></li>
                                            <li><a href="./single_services">Video Editing</a></li>
                                            <li><a href="./single_services">1 short promotional video (up to 30 sec)</a></li>
                                            <li><a href="./single_services">Web Development</a></li>
                                            <li><a href="./single_services">1-page landing website</a></li>
                                        </ul>
                                    </div>
                                </AnimateOnScroll>
                            </div>
                        </div>
                        <div className="col">
                            <AnimateOnScroll animation="fadeInUp" speed="slow">
                                <div className="card card-pricing pricing-highlight">
                                    <div className="spacer" />
                                    <h4>PREMIUM PLAN</h4>
                                    <div className="d-flex flex-row gspace-1 align-items-center">
                                        <h3>$899</h3>
                                        <p>/Month</p>
                                    </div>
                                    <a href="#" className="btn btn-accent">
                                        <div className="btn-title">
                                            <span>View Details</span>
                                        </div>
                                        <div className="icon-circle">
                                            <i className="fa-solid fa-arrow-right"></i>
                                        </div>
                                    </a>

                                    <div className="core-benefits">
                                        <div className="benefit">
                                            <i className="fa-solid fa-brain"></i>
                                            <a href="#">Dedicated Account Manager</a>
                                        </div>
                                        <div className="benefit">
                                            <i className="fa-brands fa-accessible-icon"></i>
                                            <a href="#">Priority Support 24/7</a>
                                        </div>
                                        <div className="benefit">
                                            <i className="fa-solid fa-bug"></i>
                                            <a href="#">Customized Growth Strength</a>
                                        </div>
                                    </div>

                                    <ul className="check-list">
                                        <li><a href="#">Best for brands & companies</a></li>
                                        <li><a href="#">Graphic Design</a></li>
                                        <li><a href="#">Unlimited design requests (fair use)</a></li>
                                        <li><a href="#">Branding support</a></li>
                                        <li><a href="#">Digital Marketing</a></li>
                                        <li><a href="#">Full social media management</a></li>
                                        <li><a href="#">Ads optimization & strategy</a></li>
                                        <li><a href="#">Video Editing</a></li>
                                        <li><a href="#">4–6 high-quality videos</a></li>
                                        <li><a href="#">Web Development</a></li>
                                        <li><a href="#">Full custom website (5–10 pages)</a></li>
                                        <li><a href="#">SEO & speed optimization</a></li>
                                    </ul>
                                </div>
                            </AnimateOnScroll>
                        </div>
                        <div className="col">
                            <div className="pricing-container">
                                <AnimateOnScroll animation="fadeInRight" speed="normal">
                                    <div className="card pricing-highlight-box">
                                        <div className="d-flex flex-column gspace-2 w-100">
                                            <h5>Your Growth, Our Priority!</h5>
                                            <div className="d-flex flex-column gspace-2">
                                                <div className="pricing-highlights">
                                                    <a href="#">Data-Driven Digital Marketing</a>
                                                    <i className="fa-solid fa-arrow-circle-right"></i>
                                                </div>
                                                <div className="pricing-highlights">
                                                    <a href="#">Proven Strategies for Higher</a>
                                                    <i className="fa-solid fa-arrow-circle-right"></i>
                                                </div>
                                                <div className="pricing-highlights">
                                                    <a href="#">Scalable Solution for Every Business</a>
                                                    <i className="fa-solid fa-arrow-circle-right"></i>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="spacer" />
                                    </div>
                                </AnimateOnScroll>

                                <AnimateOnScroll animation="fadeInUp" speed="normal">
                                    <div className="card card-pricing">
                                        <h4>STANDARD PLAN  (Most Popular)</h4>
                                        
                                        <div className="d-flex flex-row gspace-1 align-items-center h-100">
                                            <h3>$499</h3>
                                            <p>/Month</p>
                                        </div>
                                        <a href="#" className="btn btn-accent">
                                            <div className="btn-title">
                                                <span>View Details</span>
                                            </div>
                                            <div className="icon-circle">
                                                <i className="fa-solid fa-arrow-right"></i>
                                            </div>
                                        </a>
                                        <ul className="check-list">
                                            <li><a href="./single_services">Best for growing businesses</a></li>
                                            <li><a href="./single_services">Graphic Design</a></li>
                                            <li><a href="./single_services">10 social media posts</a></li>
                                            <li><a href="./single_services">2 flyers or banners</a></li>
                                            <li><a href="./single_services">Digital Marketing</a></li>
                                            <li><a href="./single_services">Social media management</a></li>
                                            <li><a href="./single_services">12–15 posts/month</a></li>
                                            <li><a href="./single_services">Basic ad setup</a></li>
                                            <li><a href="./single_services">Video Editing</a></li>
                                            <li><a href="./single_services">2 promo videos OR reels (up to 60 sec)</a></li>
                                            <li><a href="./single_services">Web Development</a></li>
                                            <li><a href="./single_services">3–5 page business website</a></li>
                                        </ul>
                                    </div>
                                </AnimateOnScroll>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}

export default PricingPlanSection;