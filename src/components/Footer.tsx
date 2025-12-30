import { GraduationCap, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-logo">
          <div className="footer-logo-icon">
            <GraduationCap />
          </div>
          <span style={{ fontWeight: 600 }}>CampusHub</span>
        </div>
        
        <p className="footer-text">
          Made with <Heart className="footer-heart" style={{ width: "0.875rem", height: "0.875rem", fill: "currentColor" }} /> for students
        </p>
        
        <p className="footer-text">
          © 2025 CampusHub. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
