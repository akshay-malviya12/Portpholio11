//For Admin Access
import { useState } from "react";
import { Form, Row, Col, Button, InputGroup, Container, Card } from "react-bootstrap";

const ProductDelete = () => {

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
                    </Card.Body>
                </Card>
            </Container>

        </>
    )
}

export default ProductDelete;
