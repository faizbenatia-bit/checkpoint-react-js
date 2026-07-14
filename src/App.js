import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import { Navbar, Container, Nav, Card, Row, Col, Button } from 'react-bootstrap';

function App() {
  return (
    <React.Fragment>
      <div className="App">
        <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
          <Container>
            <Navbar.Brand href="#">Shop site</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Accueil</Nav.Link>
                <Nav.Link href="#features">Fonctionnalités</Nav.Link>
                <Nav.Link href="#pricing">Tarifs</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container>
          <h2 className="text-center mb-4">Bienvenue dans notre boutique</h2>
          <Row>
            <Col md={4} className="mb-4">
              <Card>
                <Card.Img variant="top" src="https://chillandlit.tn/136653-large_default/pantalon-jogging-homme.jpg" />
                <Card.Body>
                  <Card.Title>Pantalon jogging</Card.Title>
                  <Card.Text>Pantalon jogging en coton 100%</Card.Text>
                  <Button variant="primary">Voir</Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} className="mb-4">
              <Card>
                <Card.Img variant="top" src="https://chillandlit.tn/35315-large_default/t-shirt-homme-100-coton.jpg" />
                <Card.Body>
                  <Card.Title>Tee shirt</Card.Title>
                  <Card.Text>Tee shirt en coton 100%</Card.Text>
                  <Button variant="primary">Voir</Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} className="mb-4">
              <Card>
                <Card.Img variant="top" src="https://irmajohnstunisie.tn/cdn/shop/files/chaussure-homme-femme-sneakers-tendance-basket-pour-femme-chaussure.jpg?v=1744248228" />
                <Card.Body>
                  <Card.Title>Chaussures</Card.Title>
                  <Card.Text>Chaussures de sport pour hommes et femmes.</Card.Text>
                  <Button variant="primary">Voir</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
}

export default App;
