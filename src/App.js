import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';  // Import CSS de Bootstrap
import { Container, Card, Row, Col } from 'react-bootstrap';
import Name from './components/Name';
import Price from './components/Price';
import Description from './components/Description';
import Image from './components/Image' ;
import hello from './assets/hello.webp';

// Variable pour le prénom (remplacez par le vôtre ou laissez vide pour "Hello, there !")
const userName = "ghada";  

function App() {
  const greeting = userName ? `Hello, ${userName} !` : "Hello, there !";
  const showAvatar = userName !== "";  // Affiche l'avatar seulement si prénom fourni

  return (
    <div style={{ 
      background: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)', 
      minHeight: '100vh', 
      padding: '20px' 
    }}>
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Card 
              style={{ 
                borderRadius: '15px', 
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)', 
                overflow: 'hidden', 
                animation: 'fadeIn 1s ease-in-out' 
              }}
            >
              <Card.Body style={{ padding: '30px', backgroundColor: '#FFF' }}>
                <Image />
                <Name />
                <Price />
                <Description />
              </Card.Body>
            </Card>
            <div style={{ 
              textAlign: 'center', 
              marginTop: '20px', 
              color: '#FFF', 
              fontSize: '1.2rem', 
              fontWeight: 'bold' 
            }}>
              {greeting}
              {showAvatar && (
                <div style={{ marginTop: '10px' }}>
                  <img 
                    src={hello}
                    alt="Avatar" 
                    style={{ 
                      borderRadius: '50%', 
                      border: '3px solid #FFD93D', 
                      boxShadow: '0 4px 8px rgba(0,0,0,0.2)' 
                    }} 
                  />
                </div>
              )}
            </div>
          </Col>
        </Row>
      </Container>
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}

export default App;