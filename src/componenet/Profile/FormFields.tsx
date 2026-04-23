import { useState } from "react";
import { Form, Row, Col, Button, InputGroup } from "react-bootstrap";


const FormFields = () => {
    const [role, setRole] = useState("");

    return (
        <>
            <Row className="mb-3 ">
                <h6 className="mt-4 mb-4 text-center ">You can update your personal information below. Please ensure your details are accurate and up to date.</h6>
                <Form.Group as={Col} md="6" controlId="validationFirstName">
                    <Form.Label>First Name</Form.Label>
                    <Form.Control required type="text" placeholder="First name" />
                    <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                </Form.Group>

                <Form.Group as={Col} md="6" controlId="validationLastName">
                    <Form.Label>Last Name</Form.Label>
                    <Form.Control required type="text" placeholder="Last name" />
                    <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                </Form.Group>
            </Row>

            <Row className="mb-3">
                <Form.Group as={Col} md="6" controlId="validationUserName">
                    <Form.Label>Email</Form.Label>
                    <InputGroup hasValidation>
                        <Form.Control
                            type="email"
                            placeholder="Email"
                            required
                        />
                        <Form.Control.Feedback type="invalid">
                            Please enter valid Email.
                        </Form.Control.Feedback>
                    </InputGroup>
                </Form.Group>

                <Form.Group as={Col} md="6" controlId="validationPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" required />
                </Form.Group>
            </Row>

            <Row className="mb-3">
                <Form.Group as={Col} md="6" controlId="validationPhone">
                    <Form.Label>Phone</Form.Label>
                    <Form.Control type="phone" required />
                </Form.Group>

                <Form.Group as={Col} md="6" controlId="validationRole">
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
                </Form.Group>
            </Row>

            {/* <Button type="submit">Submit</Button> */}

            <div className="text-center mt-4">
                <Button
                    type="submit"
                    size="lg"
                    className="w-100 w-md-75 w-lg-50"
                >
                    Submit
                </Button>
            </div>


        </>
    )
}

export default FormFields;

//  const lastLogin = "12/02/25 2:00 AM";
//         const AccountStatus = "active";
//         const CreatedDate = "12/02/25 2:00 AM";
//         const formatDate = (date?: Date) => {
//             date ? date.toLocaleDateString() : "N/A";
//         }