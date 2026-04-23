//For Admin Access
import { useState } from "react";
import { Form, Row, Col, Button, InputGroup, Container, Card } from "react-bootstrap";

const SignUp = () => {
    const [validated, setValidated] = useState(false);
    const [role, setRole] = useState("User");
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
                <h2 className="mb-8 custom-indigo text-center responsive-text fs-2 pb-4 text-decoration-underline">SignUp</h2>
                <Card className="mb-3 shadow-sm">
                    <Card.Body>
                        <p className="text-muted mb-4 text-center">
                            Please provide the required information below to sign up.
                        </p>
                        <Form noValidate validated={validated} onSubmit={handleSubmit}>
                            <Row className="mb-3">
                                <Form.Group as={Col} xs="10" sm="8" md="6" lg="4" controlId="validationFirstName">
                                    <Form.Label>First Name</Form.Label>
                                    <Form.Control
                                        required
                                        type="text"
                                        placeholder="First name"
                                        defaultValue="Mark"
                                    />
                                    <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                                </Form.Group>
                                <Form.Group as={Col} xs="10" sm="8" md="6" lg="4" controlId="validationLastName">
                                    <Form.Label>Last Name</Form.Label>
                                    <Form.Control
                                        required
                                        type="text"
                                        placeholder="Last name"
                                        defaultValue="Otto"
                                    />
                                    <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                                </Form.Group>
                                <Form.Group as={Col} xs="10" sm="8" md="6" lg="4" controlId="validationUserName">
                                    <Form.Label>Email</Form.Label>
                                    <InputGroup hasValidation>
                                        {/* <InputGroup.Text id="inputGroupPrepend">@</InputGroup.Text> */}
                                        <Form.Control
                                            type="text"
                                            placeholder="Email"
                                            aria-describedby="inputGroupPrepend"
                                            required
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            Please enter valid Email.
                                        </Form.Control.Feedback>
                                    </InputGroup>
                                </Form.Group>
                            </Row>
                            <Row className="mb-3">
                                <Form.Group as={Col} xs="10" sm="8" md="6" lg="4" controlId="validationPassword">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control type="text" placeholder="password" required />
                                    <Form.Control.Feedback type="invalid">
                                        Please provide a valid password.
                                    </Form.Control.Feedback>
                                </Form.Group>
                                <Form.Group as={Col} md="4" controlId="validationRole">
                                    <Form.Label>Role</Form.Label>

                                    <Form.Select value={role} disabled>
                                        <option value="user">User</option>
                                    </Form.Select>

                                    <Form.Control.Feedback type="invalid">
                                        Please select a role.
                                    </Form.Control.Feedback>

                                    <Form.Control.Feedback type="valid">
                                        Looks good!
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Row>
                            <div className="d-flex justify-content-center justify-content-md-start">
                                <Button type="submit" size="lg" className="px-5 fw-bold">SignUp</Button>
                            </div>
                        </Form>
                    </Card.Body>
                </Card>
            </Container>
        </>
    )
}

export default SignUp;
