import React from 'react';
import { Card } from 'react-bootstrap';


function CustomCard({ title, text, image, children, className = '' }) {
  return (
    <Card className={`fixed-card ${className}`}>
      {image && <Card.Img variant="top" src={image} className="card-img-fixed" />}
      <Card.Body className="card-body-fixed">
        {title && <Card.Title>{title}</Card.Title>}
        {text && <Card.Text>{text}</Card.Text>}
        {children}
      </Card.Body>
    </Card>
    
  );
}

export default CustomCard;
