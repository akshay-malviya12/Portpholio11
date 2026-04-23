// import { useState } from "react";
// import { Container, Card, Form, Button } from "react-bootstrap";

// const AuthPage = () => {
//   const [isLogin, setIsLogin] = useState(true);

//   return (
//     <Container
//       fluid
//       className="d-flex justify-content-center align-items-center"
//       style={{ minHeight: "100vh", background: "#f8f9fa" }}
//     >
//       <Card style={{ width: "100%", maxWidth: "400px" }} className="p-4 shadow">
//         <h3 className="text-center mb-4">
//           {isLogin ? "Login" : "Signup"}
//         </h3>

//         <Form>
//           {!isLogin && (
//             <Form.Group className="mb-3">
//               <Form.Label>Name</Form.Label>
//               <Form.Control type="text" placeholder="Enter name" />
//             </Form.Group>
//           )}

//           <Form.Group className="mb-3">
//             <Form.Label>Email</Form.Label>
//             <Form.Control type="email" placeholder="Enter email" />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Password</Form.Label>
//             <Form.Control type="password" placeholder="Enter password" />
//           </Form.Group>

//           <Button variant="primary" type="submit" className="w-100">
//             {isLogin ? "Login" : "Signup"}
//           </Button>
//         </Form>

//         <div className="text-center mt-3">
//           {isLogin ? (
//             <>
//               Don’t have an account?{" "}
//               <span
//                 style={{ color: "blue", cursor: "pointer" }}
//                 onClick={() => setIsLogin(false)}
//               >
//                 Signup
//               </span>
//             </>
//           ) : (
//             <>
//               Already have an account?{" "}
//               <span
//                 style={{ color: "blue", cursor: "pointer" }}
//                 onClick={() => setIsLogin(true)}
//               >
//                 Login
//               </span>
//             </>
//           )}
//         </div>
//       </Card>
//     </Container>
//   );
// };

// export default AuthPage;
