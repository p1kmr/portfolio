import { motion } from 'framer-motion';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <motion.div
          className="footer-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="footer-links">
            {['GitHub', 'LinkedIn', 'Twitter', 'Email'].map((link, index) => (
              <motion.a
                key={index}
                href="#"
                className="footer-link"
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                {link}
              </motion.a>
            ))}
          </div>

          <div className="footer-divider"></div>

          <p className="footer-text">
            © {currentYear} Your Name. All rights reserved.
          </p>

          <p className="footer-subtext">
            Designed & Built with passion
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
