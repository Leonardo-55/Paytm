import { Container, Row, Col, Button, Image } from 'react-bootstrap';
import '../App.css'
const Home = () => {
  return (
    <div className="bg-color">
    <div className="text-center py-5">
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
          <div className="content">
            <h1 className="display-4">Fast & Secure Online Payments</h1>
            <p className="lead">
              Experience seamless transactions with PayEase. Whether you're a small business or an enterprise, our platform offers the tools you need to manage payments effortlessly.
            </p>
            <ul className="list-unstyled">
              <li>✔️ Easy integration with your website or app</li>
              <li>✔️ Accept payments globally in multiple currencies</li>
              <li>✔️ Real-time transaction monitoring and analytics</li>
            </ul>
            </div>
          </Col>
          <Col md={6}>
            <Image src="https://cdn.prod.website-files.com/66ce0d4afd51b9abc525c513/67c32ebbfc91db315677f470_best-payment-apps-2025-personal-professional-digital-payment-solutions.jpg" alt="Online payment illustration" fluid />
          </Col>
        </Row>
      </Container>
      </div>
    </div>
  );
  };
  
  export default Home;
  