import React, { useState } from "react";
import "./Footer.css";

const Footer = () => {
  const [toTop, setToTop] = useState(false);

  const handleBackToTop = () => {
    document.body.scrollTop > 0 || document.documentElement.scrollTop > 0
      ? setToTop(true)
      : setToTop(false);

    if (toTop) {
      document.body.scrollTop = 0;
      document.documentElement.scrollTop = 0;
    }
  };

  return (
    <div className="footerWrapper">
      <p>&copy; 2026 Shrey Kumar Saxena. All rights reserved.</p>
      <p style={{cursor: 'default'}} onClick={handleBackToTop}>Back to Top</p>
    </div>
  );
};

export default Footer;
