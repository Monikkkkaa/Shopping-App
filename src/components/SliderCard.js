// import { Col, Container, Row } from "react-bootstrap";
//  import "./slidercard.css";

// const SlideCard = ({title,desc,cover}) => {
//   return (
//       <Container className='box' >
//         <Row>
//           <Col md={6}>
//             <h1>{title}</h1>
//             <p>{desc}</p>
//             <button className='btn-primary' >Visit Collections</button>
//           </Col>
//           <Col md={6}>
//             <img src={cover} alt="#" />
//           </Col>
//         </Row>

//     </Container>
//   )
// }

// export default SlideCard





// src/Carousel.js
import React, { useState } from 'react';
// import './Carousel.css'; // We'll create a CSS file for styling
import "./slidercard.css";
const Carousel = () => {
  const images = [
    'https://www.bocadolobo.com/en/inspiration-and-ideas/wp-content/uploads/2015/06/Luxury-Bedroom-Design-Tips-for-an-Elegant-Ambiance-imperial-snake-rug-hera-round-II-1400x788.jpg',
    'https://img.freepik.com/premium-photo/beautiful-luxury-chair-table-decoration-livingroom-interior-background_636537-135288.jpg?w=740',
    'https://imgmediagumlet.lbb.in/media/2022/02/6214e114865889275bbed47f_1645535508754.jpg?fm=webp&w=750&h=500&dpr=1',
    'https://www.bocadolobo.com/en/inspiration-and-ideas/wp-content/uploads/2015/06/Luxury-Bedroom-Design-Tips-for-an-Elegant-Ambiance-imperial-snake-rug-hera-round-II-1400x788.jpg',
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  return (
    <div className="carousel">
      <button className="prev" onClick={prevImage}>
        &#10094;
      </button>
      <img src={images[currentIndex]} alt="carousel" />
      <button className="next" onClick={nextImage}>
        &#10095;
      </button>
    </div>
  );
};

export default Carousel;
