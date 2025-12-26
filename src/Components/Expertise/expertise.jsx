import React from "react";
import AnimateOnScroll from "../Hooks/AnimateOnScroll";
import CounterOnScroll from "../Hooks/CounterOnScroll";

function ExpertiseSection() {
  return (
    <>
      <div className="section">
        <div className="hero-container">
          <div className="d-flex flex-column flex-lg-row gspace-5">
            <div className="expertise-img-layout">
              <div className="image-container expertise-img">
                <AnimateOnScroll animation="fadeInUp" speed="normal">
                  <img
                    src="/assets/images/dummy-img-1920x900.jpg"
                    alt="Expertise Image"
                    className="img-fluid"
                  />
                </AnimateOnScroll>
                <div className="expertise-layout">
                  <div className="d-flex flex-column">
                    <div className="card-expertise-wrapper">
                      <AnimateOnScroll animation="fadeInDown" speed="normal">
                        <div className="card card-expertise">
                          <h4>Ready to Build Something That Inspires?</h4>
                          <p>Let's create a custom strategy that turns your ideas into revenue.
                          </p>
                          <div className="d-flex align-items-center flex-row gspace-2 expertise-link">
                            <a href="./contact">Get Free Consultation</a>
                            <i className="fa-solid fa-circle-arrow-right"></i>
                          </div>
                        </div>
                      </AnimateOnScroll>
                    </div>
                    <div className="expertise-spacer"></div>
                  </div>
                  <div className="expertise-spacer"></div>
                </div>
              </div>
            </div>
            <div className="expertise-title">
              <AnimateOnScroll animation="fadeInRight" speed="normal">
                <div className="sub-heading">
                  <i className="fa-regular fa-circle-dot"></i>
                  <span>Our Expertise</span>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fadeInRight" speed="normal">
                <h2 className="title-heading">
                  Design-Led Thinking, Results That Matter
                </h2>
              </AnimateOnScroll>
              <p>
                Creative & Result-Driven Solutions for Your Brand At Navriex, we specialize in blending strategy, design, 
                and digital innovation to create powerful brand experiences. 
                Our expertise ensures your brand stands out and connects emotionally with your audience.
              </p>
              <div className="d-flex flex-column flex-md-row gspace-2">
                <div className="expertise-list">
                  <h5>What We Do Best</h5>
                  <ul className="check-list">
                    <li><a href="./single_services">Branding & Creative Direction</a></li>
                    <li><a href="./single_services">Paid Ads & Campaign Design</a></li>
                    <li><a href="./single_services">UI/UX Design</a></li>
                    <li><a href="./single_services">Digital Marketing & SEO</a></li>
                    <li><a href="./single_services">Motion & Video Editing</a></li>
                    <li><a href="./single_services">Brand Identity Design</a></li>
                  </ul>
                </div>

                <AnimateOnScroll animation="fadeInUp">
                  <div className="card card-expertise card-expertise-counter animate-box">
                    <div className="d-flex flex-row gspace-2 align-items-center">
                      <div className="d-flex flex-row align-items-center">
                        <CounterOnScroll
                          target={120}
                          suffix="+"
                          counterClassName="counter"
                          suffixClassName="counter-detail"
                        />
                      </div>
                      <h6>
                        Projects Completed for International Partners and Clients
                      </h6>
                    </div>
                    <p>
                      Navriex is a Dhaka-based creative and growth agency built to help brands across 
                        North America, Europe, and Asia transform challenges into opportunities.
                    </p>
                  </div>
                </AnimateOnScroll>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ExpertiseSection;
