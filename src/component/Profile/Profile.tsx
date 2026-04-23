//For Admin Access
import { useState } from "react";
import { Form, Row, Col, Container, Card } from "react-bootstrap";
import PaymentSection from "./PaymentSection";
import SecuritySection from "./security";
import OrderDetails from "./OrderDetails";
import UserInfo from "./UserInformations";
import type { User } from "../../types/User";
import FormFields from "./FormFields";

const Profile = () => {
    const [validated, setValidated] = useState(false);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        const form = event.currentTarget;
        if (form.checkValidity() === false) {
            event.preventDefault();
            event.stopPropagation();
        }
        setValidated(true);
    };

    const user: User = {
        id: 1,
        name: "name",
        email: "name@example.com",
        phone: "12134312210",
        role: "admin", // change to "user" to test
        lastLogin: new Date(),
        createdAt: new Date(),

        stats: {
            orders: 12,
            wishlist: 5,
            cart: 2,
            savedPayments: 1,
            managedProducts: 120,
            managedOrders: 450
        },

        department: "IT",
        accessLevel: "Super Admin",
        permissions: ["add_product", "delete_user", "manage_orders"]
    };

    return (
        <>
            <Container fluid className="p-3">
                {/* <h2 className="mb-4 text-center text-md-start responsive-text">Add New User</h2> */}
                <Card className="mb-3 shadow-sm" >
                    <Card.Body>
                        <div className="custom-indigo"><Card.Title className="text-center">Admin/User Profile </Card.Title></div>

                        <Row className="profile-row">

                            {/* LEFT - USER INFO */}
                            <Col xs={12} lg={3} className="profile-left">
                                <UserInfo usrInfo={user} />
                            </Col>

                            {/* CENTER - FORM + ORDER */}
                            <Col xs={12} lg={6} className="profile-center">
                                <Card className="shadow-sm p-3">
                                    <Form noValidate validated={validated} onSubmit={handleSubmit}>
                                        <FormFields />
                                    </Form>
                                </Card>

                                <OrderDetails />
                            </Col>

                            {/* RIGHT - SECURITY + PAYMENT */}
                            <Col xs={12} lg={3} className="profile-right">
                                <SecuritySection />
                                <PaymentSection />
                            </Col>

                        </Row>



                    </Card.Body>
                </Card>
            </Container>
        </>
    )
}

export default Profile;



{/* <Card className="shadow-sm p-3 mt-2">
                                    <h6 className="fw-bold mb-3">Order Details</h6>

                                    <p><strong>Total Orders:</strong> 12</p>
                                    <p><strong>Pending Orders:</strong> 3</p>
                                    <p><strong>Completed Orders:</strong> 9</p>

                                    <Button size="sm" variant="outline-primary">
                                        View All Orders
                                    </Button>
                                </Card> */}