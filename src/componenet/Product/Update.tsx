//For Admin Access
import { useState } from "react";
import { Form, Row, Col, Button, InputGroup, Container, Card } from "react-bootstrap";

const ProductUpdate = () => {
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
                <h2 className="mb-4 text-center text-md-start responsive-text">Add New User</h2>
                <Card className="mb-3 shadow-sm">
                    <Card.Body>
                        {/* <h4 className="mb-1 text-center">Add New User</h4> */}
                        <p className="text-muted mb-4 text-center">
                            Fill in the details below to create a new user account.
                        </p>
                        <Form noValidate validated={validated} onSubmit={handleSubmit}>
                            <Row className="mb-3">
                                <Form.Group as={Col} md="4" controlId="validationFirstName">
                                    <Form.Label>First Name</Form.Label>
                                    <Form.Control
                                        required
                                        type="text"
                                        placeholder="First name"
                                        defaultValue="Mark"
                                    />
                                    <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                                </Form.Group>
                                <Form.Group as={Col} md="4" controlId="validationLastName">
                                    <Form.Label>Last Name</Form.Label>
                                    <Form.Control
                                        required
                                        type="text"
                                        placeholder="Last name"
                                        defaultValue="Otto"
                                    />
                                    <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                                </Form.Group>
                                <Form.Group as={Col} md="4" controlId="validationUserName">
                                    <Form.Label>Email</Form.Label>
                                    <InputGroup hasValidation>
                                        {/* <InputGroup.Text id="inputGroupPrepend">@</InputGroup.Text> */}
                                        <Form.Control
                                            type="text"
                                            placeholder="Username"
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
                                <Form.Group as={Col} md="6" controlId="validationPassword">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control type="text" placeholder="password" required />
                                    <Form.Control.Feedback type="invalid">
                                        Please provide a valid password.
                                    </Form.Control.Feedback>
                                </Form.Group>
                                 <Form.Group as={Col} md="3" controlId="validationRole">
                                    <Form.Label>Role</Form.Label>

                                    <Form.Select
                                        required
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                    >
                                        <option value="">Select Role</option>
                                        <option value="admin">Admin</option>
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
                            <Button type="submit">Submit form</Button>
                        </Form>
                    </Card.Body>
                </Card>
            </Container>

        </>
    )
}

export default ProductUpdate;
