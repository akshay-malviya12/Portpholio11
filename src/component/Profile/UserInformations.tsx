import { Card, Col, Row, Form } from "react-bootstrap";
import type { User } from "../../types/User";
import Buttonoverlapping from "./ButtonoverLapping";
import { useState, useRef } from "react";

interface UsrInfoProps {
    usrInfo: User;
}
const UserInfo = ({ usrInfo }: UsrInfoProps) => {
    const [image, setImage] = useState("/Example.jpg");
    const [error, setError] = useState("");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // 🔹 Type validation
        if (!file.type.startsWith("image/")) {
            setError("Only image files are allowed.");
            return;
        }

        // 🔹 Size validation (2MB)
        if (file.size > 2 * 1024 * 1024) {
            setError("Image must be less than 2MB.");
            return;
        }

        setError("");
        setImage(URL.createObjectURL(file));
    };
    return (
        <>
            <Card className="shadow-lg border-0 rounded-4 p-3 mb-2">
                <Card.Body>

                    <div className="profile-responsive">

                        {/* IMAGE */}
                        <div className="profile-img-section text-center">
                            <img
                                src={image}
                                alt="Profile"
                                className="rounded-circle shadow-sm img-fluid"
                                style={{
                                    width: "150px",
                                    height: "150px",
                                    objectFit: "cover",
                                    cursor: "pointer",
                                }}
                                onClick={() => fileInputRef.current?.click()}
                            />

                            <input
                                type="file"
                                accept="image/*"
                                ref={fileInputRef}
                                onChange={handleChange}
                                hidden
                            />
                            {error ? (
                                <div className="text-danger mt-2 small">
                                    {error}
                                </div>
                            ) : (
                                <h4 className="mt-3 ">
                                    {usrInfo.name}
                                </h4>
                            )}

                            {/* <small className="text-muted fs-6">{usrInfo.email}</small> */}
                            <hr className="custom-hr" />

                        </div>

                        {/* PERSONAL INFO */}
                        <div className="profile-info-section ">
                            <h6 className="fw-bold mb-1 text-secondary text-center small"> Personal Information </h6>

                            <Row className="mb-2 g-0 small-text">
                                <Col xs={5} className="text-muted">Name</Col>
                                <Col xs={7} className="fw-semibold text-end">
                                    {usrInfo.name}
                                </Col>
                            </Row>

                            <Row className="mb-2 g-0 small-text">
                                <Col xs={5} className="text-muted ">Email</Col>
                                <Col xs={7} className="fw-semibold text-end">
                                    {usrInfo.email}
                                </Col>
                            </Row>

                            <Row className="mb-2 g-0 small-text">
                                <Col xs={5} className="text-muted ">Phone</Col>
                                <Col xs={7} className="fw-semibold text-end ">
                                    {usrInfo.phone}
                                </Col>
                            </Row>

                        </div>

                    </div>

                    {/* Optional Fields for Admin */}
                    {usrInfo.role === "admin" && (
                        <>
                            <hr />
                            <h6 className="mb-3 fw-bold text-secondary">Admin Details</h6>

                            <Row className="mb-2 small-fs-size">
                                <Col xs={7} className="text-muted text-start ">Department</Col>
                                <Col xs={5} className="fw-semibold text-end">{usrInfo.department}</Col>
                            </Row>

                            <Row className="mb-2 small-fs-size">
                                <Col xs={6} className="text-muted text-start">Access Level</Col>
                                <Col xs={12} sm={6} className="fw-semibold text-end">
                                    <span className="badge bg-danger ">{usrInfo.accessLevel}</span>
                                </Col>
                            </Row>
                            {/* {usrInfo.lastLogin?.toString()} */}
                            {/* {usrInfo.createdAt?.tolocaleString()} */}
                            <Row className="mb-2 small-fs-size">
                                <Col xs={5} className="text-muted text-start">
                                    Last Login
                                </Col>
                                <Col xs={7} className="fw-semibold small-p">
                                    <div className="d-flex justify-content-end">
                                        <Buttonoverlapping date={usrInfo.lastLogin} />
                                    </div>
                                </Col>
                            </Row>

                            <Row className="mb-2 small-fs-size">
                                <Col xs={6} className="text-muted text-start">
                                    Created At
                                </Col>
                                <Col xs={6} className="fw-semibold small-p">
                                    <div className="d-flex justify-content-end">
                                        <Buttonoverlapping date={usrInfo.createdAt} />
                                    </div>
                                </Col>
                            </Row>

                        </>
                    )}

                </Card.Body>
            </Card>

        </>
    )
}

export default UserInfo;








