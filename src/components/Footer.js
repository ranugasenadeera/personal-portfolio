import { Container, Row, Col, Navbar } from "react-bootstrap";
import { Newsletter } from "./Newsletter";
import icons8 from '../assets/img/icons8.svg';
import icons9 from '../assets/img/icons9.svg';
import icons10 from '../assets/img/icons10.svg';
import icons11 from '../assets/img/icons11.svg';

const LogoSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 50" width="200" height="50">
    <text x="125" y="35" fontFamily="Verdana" fontSize="24" fill="#fff" textAnchor="middle">RanugaSenadeera</text>
  </svg>
);

export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="align-items-center">
          <Newsletter />
          <Col xs={12} sm={6}>
            <Navbar.Brand href="/">
            <div className="logo-container">
              <LogoSVG />
            </div>
            </Navbar.Brand>
          </Col>
          <Col xs={12} sm={6} className="text-center text-sm-end">
            <div className="social-icon">
              <a href="https://linkedin.com/in/ranugasenadeera" aria-label="LinkedIn"><img src={icons8} alt="" /></a>
              <a href="https://github.com/ranugasenadeera" aria-label="GitHub"><img src={icons9} alt="" /></a>
              <a href="mailto:senadeerakrg@gmail.com" aria-label="Email"><img src={icons10} alt="" /></a>
              <a href="https://www.instagram.com/ranuga_geeneth" aria-label="Instagram"><img src={icons11} alt="" /></a>
            </div>
            <p>Copyright @ {new Date().getFullYear()}. All Rights Reserved</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}
