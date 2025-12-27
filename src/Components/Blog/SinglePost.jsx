import React from "react";
import { blogs } from "../../Data/BlogPostData";
import CtaServiceBanner from "../Shared/CtaServiceBanner";

const BlogPostSection = () => {
  return (
    <div className="section">
      <div className="hero-container">
        <div className="row row-cols-lg-2 row-cols-1 grid-spacer-5">
          <div className="col col-lg-4 order-2 order-lg-1">
            <div className="d-flex flex-column flex-md-row flex-lg-column gspace-5">
              <div className="card recent-post">
                <h4>Recent Blog</h4>
                {blogs.map((blog) => (
                  <div className="d-flex flex-row w-100 gspace-1" key={blog.id}>
                    <div className="image-container">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="img-fluid"
                      />
                    </div>
                    <div className="d-grid">
                      <div className="d-flex flex-row gspace-1 align-items-center">
                        <i className="fa-solid fa-calendar accent-color"></i>
                        <span className="meta-data-post">{blog.date}</span>
                      </div>
                      <a href={blog.link} className="blog-link-post">
                        {blog.title}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
              <CtaServiceBanner />
            </div>
          </div>
          <div className="col col-lg-8 order-1 order-lg-2">
            <div className="d-flex flex-column gspace-2">
              <div className="post-image">
                <img
                  src="/assets/images/dummy-img-600x400.jpg"
                  alt="Recent Post"
                  className="img-fluid"
                />
              </div>
              <h3>How to Grow Your Digital Business</h3>
              <div className="underline-muted-full"></div>
              <div className="d-flex flex-row align-items-center justify-content-between">
                <div className="d-flex flex-row align-items-center gspace-2">
                  <div className="d-flex flex-row gspace-1 align-items-center">
                    <i className="fa-solid fa-calendar accent-color"></i>
                    <span className="meta-data-post">March 27, 2025</span>
                  </div>
                  <div className="d-flex flex-row gspace-1 align-items-center">
                    <i className="fa-solid fa-folder accent-color"></i>
                    <span className="meta-data-post">SEO</span>
                  </div>
                </div>
                <div className="d-flex flex-row gspace-1 align-items-center">
                  <i className="fa-solid fa-user accent-color"></i>
                  <span className="meta-data">Branding Navriex Crew</span>
                </div>
              </div>

              <div>
                <p>
                  In today's fast-paced digital landscape, growing a business
                  online requires more than just a website and a few ads. To
                  achieve sustainable growth, digital businesses must implement
                  a well-rounded strategy that includes emotional brand
                  connection, strategic design, and digital innovation. At
                  Navriex, we help brands across North America, Europe, and Asia
                  build digital identities that stand out and turn ideas into
                  revenue. In this post, we'll explore actionable
                  strategies—from brand storytelling to UI/UX trends—to help
                  your business scale successfully in competitive markets.
                </p>
                <p>
                  Navriex is a Dhaka-based creative and growth agency where
                  strategy, design, and innovation meet to transform challenges
                  into opportunities. Our multi-disciplinary team of designers,
                  marketers, and developers works together to deliver
                  world-class results with a personalized touch, ensuring your
                  brand stays ahead of the competition. Whether it is through
                  high-quality motion graphics, custom web development, or
                  targeted performance marketing, our goal is to drive
                  measurable growth, such as our average 3.8x ROAS for previous
                  clients. By focusing on user-centered experiences and
                  data-backed campaigns, we craft powerful digital journeys that
                  attract, engage, and convert global audiences.
                </p>
              </div>
              <div className="quote-container">
                <div>
                  <div className="icon-wrapper">
                    <div className="icon-box">
                      <i className="fa-solid fa-quote-right"></i>
                    </div>
                  </div>
                </div>
                <p className="quote">
                  At the heart of every successful brand is a story that
                  resonates with its audience. We've helped tech startups and
                  creative entrepreneurs alike move beyond simple visuals to
                  create identity systems that build long-term trust and
                  recognition. By leveraging modern collaboration tools like
                  Notion and Slack, we ensure our international partners are
                  part of the creative process every step of the way, regardless
                  of time zone.
                </p>
                <div>
                  <h5>Adam Malik</h5>
                  <p className="quote-description">User Malik</p>
                </div>
              </div>
              <p>
                Our commitment to transparency and efficiency means that every
                project—from a single brand kit to complex automation—is handled
                with a focus on your specific business goals. We don't just
                deliver a service; we build a partnership dedicated to your
                growth, using performance tracking and user-focused design to
                ensure every touchpoint is optimized for conversion.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostSection;
