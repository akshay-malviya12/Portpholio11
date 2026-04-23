// import React from "react";
// import { Container, Card, Row, Col } from "react-bootstrap";
// const Footer = () => {
//   return (
//     <footer className="footer text-light pt-1 w-100">
//       <Container fluid className="p-3">
//         <Card className="mb-3 shadow-sm">
//           <Card.Body>
//             {/* <Card.Text>Fill in the details below to create a new user account.</Card.Text>               */}

//             <Row className="g-3">
//               <Col xs={10} lg={4} md={6} sm={12}>
//                 <Card className="h-50 w-100  mx-auto ">
//                   <Card.Body className="py-1 px-1 responsive-text card-body-gray text-white small">
//                     <Card.Title className="responsive-text ">MyCompany</Card.Title>
//                     <Card.Text className="">We build modern web applications
//                       using the latest technologies.</Card.Text>
//                   </Card.Body>
//                 </Card>
//               </Col>
//               <Col xs={10} lg={4} md={6} sm={12}>
//                 <Card className="h-50 w-100 mx-auto">
//                   <Card.Body className="py-1 px-1 responsive-text card-body-gray text-white small">
//                     <Card.Title className="">Quick Links</Card.Title>
//                     <Card.Text className="">$45,000 Revenue</Card.Text>
//                   </Card.Body>
//                 </Card>
//               </Col>
//               <Col xs={10} lg={4} md={12} sm={12}>
//                 <Card className="h-50 w-100 mx-auto">
//                   <Card.Body className="py-1 px-1 responsive-text card-body-gray text-white small">
//                     <Card.Title className="">Contact</Card.Title>
//                     <Card.Text className="">📧 info@myExample.com</Card.Text>
//                   </Card.Body>
//                 </Card>
//               </Col>
//             </Row>
//           </Card.Body>
//         </Card>

//       </Container>


//       <div className="container">
//         <div className="row">

//           {/* About */}
//           <div className="col-md-4 mb-3">
//             <h5>MyCompany</h5>
//             <p className="small">
//               We build modern web applications
//               using the latest technologies.
//             </p>
//           </div>

//           {/* Quick Links */}
//           <div className="col-md-4 mb-3">
//             <h5>Quick Links</h5>
//             <ul className="list-unstyled">
//               <li>
//                 <a href="/" className="text-light text-decoration-none">
//                   Home
//                 </a>
//               </li>
//             </ul>
//           </div>

//           {/* Contact */}
//           <div className="col-md-4 mb-3">
//             <h5>Contact</h5>
//             <p className="small mb-1">📧 info@myExample.com</p>
//             {/* <p className="small mb-1"></p>
//             <p className="small">📍 </p> */}
//           </div>

//         </div>

//         <hr className="border-secondary" />

//         {/* <div className="text-center pb-2">
//           <small>© 2026 MyCompany. All Rights Reserved.</small>
//         </div> */}
//       </div>
//       <div className="bg-gray text-white text-center py-3">
//               <Container>
//                 <p className="mb-0">
//                   © 2026 ProductApp. All Rights Reserved.
//                 </p>
//               </Container>
//             </div>
//     </footer>
//   );
// };

// export default Footer;


import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="custom-navbar text-light pt-4">
      
      <Container>
        <Row className="g-4">

          {/* About */}
          <Col md={4} sm={12}>
            <h5>MyCompany</h5>
            <p className="small">
              We build modern web applications using the latest technologies.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={4} sm={12}>
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <a href="/" className="text-light text-decoration-none">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="text-light text-decoration-none">
                  About
                </a>
              </li>
              <li>
                <a href="/contact" className="text-light text-decoration-none">
                  Contact
                </a>
              </li>
            </ul>
          </Col>

          {/* Contact */}
          <Col md={4} sm={12}>
            <h5>Contact</h5>
            <p className="small mb-1">📧 info@myExample.com</p>
            <p className="small mb-1">📞 +91 98765 43210</p>
            <p className="small">📍 India</p>
          </Col>

        </Row>

        <hr className="border-secondary mt-4" />

        {/* Bottom */}
        <div className="text-center pb-3">
          <small>© 2026 MyCompany. All Rights Reserved.</small>
        </div>

      </Container>
    </footer>
  );
};

export default Footer;