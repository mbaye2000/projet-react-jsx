import { data } from "../data";
import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

function CardComponent() {
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img variant="top" src={data.image} />
      <Card.Body>
        <Card.Title>iphone 15</Card.Title>
        <Card.Text>
          ce produit est une marque apple provenant des usa avec une cqualite
          exeptionnelle une ecran de galce et de haute qualite
        </Card.Text>

        <Card.Text style={{ fontSize: "20px", fontWidth: "bold" }}>
          Price : 600000xof
        </Card.Text>
        <Button variant="primary">acheter</Button>
      </Card.Body>
    </Card>
  );
}

export default CardComponent;
