//For Admin Access
import { useState } from "react";
import { Form, Row, Col, Button, InputGroup, Container, Card } from "react-bootstrap";

const Login = () => {
    const [validated, setValidated] = useState(false);
    const [role, setRole] = useState("");
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        const form = event.currentTarget;
        if (form.checkValidity() === false) {
            event.preventDefault();
            event.stopPropagation();
        }

        setValidated(true);
    };

    return (
        <>
            <Container fluid className="p-3">
                <h2 className="mb-8 custom-indigo text-center responsive-text fs-2 pb-4 text-decoration-underline">Login</h2>                
                <Card className="mb-3 shadow-sm ">
                    <Card.Body>
                        <p className="text-muted mb-4 text-center pd-2 pt-2">
                            Please log in using your registered email and password.
                       </p>

                        <Form noValidate validated={validated} onSubmit={handleSubmit}>

                            {/* Email */}
                            <Row className="mb-3 justify-content-center">
                                <Form.Group as={Col} xs="10" sm="8" md="6"  lg="4" controlId="validationUserName">
                                    <Form.Label>Email</Form.Label>
                                    <InputGroup hasValidation>
                                        <Form.Control
                                            type="email"
                                            placeholder="Enter email"
                                            required
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            Please enter a valid email.
                                        </Form.Control.Feedback>
                                    </InputGroup>
                                </Form.Group>
                            </Row>

                            {/* Password */}
                            <Row className="mb-3 justify-content-center">
                                <Form.Group as={Col} xs="10" sm="8" md="6" lg="4" controlId="validationPassword">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        placeholder="Enter password"
                                        required
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        Please provide a valid password.
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Row>

                            {/* Button */}
                            <div className="d-flex justify-content-center pb-2 pt-2">
                                <Button type="submit" className="px-5 fw-bold">Login</Button>
                            </div>
                        </Form>
                    </Card.Body>
                </Card>
            </Container>
        </>
    )
}

export default Login;
