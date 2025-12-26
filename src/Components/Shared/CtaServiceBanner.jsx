import React from "react";

const CtaServiceBanner = ({
  title = "Transform Your Business with Navriex!",
  text = "Take your digital marketing to the next level with data-driven strategies and innovative solutions. Let's create something amazing together!",
  linkHref = "about",
  linkText = "Read More",
}) => {
  return (
    <div className="cta-service-banner">
      <div className="spacer"></div>
      <h3 className="title-heading">{title}</h3>
      <p>{text}</p>
      <div className="link-wrapper">
        <a href={linkHref}>{linkText}</a>
        <i className="fa-solid fa-circle-arrow-right"></i>
      </div>
    </div>
  );
};

export default CtaServiceBanner;
