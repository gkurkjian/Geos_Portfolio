import React from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function Footer() {
  return (
    <footer className="bg-dark text-light py-3">
      <Container>
        <Row className="justify-content-center">
          <Col md="auto" className="text-center">
            <small>© GeoStackLabs</small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
