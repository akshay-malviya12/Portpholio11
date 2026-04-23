import { useState } from "react";
import { Form, Button, Card } from "react-bootstrap";

function SecuritySection() {
    const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

    const handleToggle = () => {
        setTwoFactorEnabled(!twoFactorEnabled);
    };
    const sessions = [
        { id: 1, device: "Chrome - Windows", location: "Delhi" },
        { id: 2, device: "Mobile - Android", location: "Mumbai" }
    ];

    return (<Card className="p-3 small-m">
  <h4 className="text-center small mb-2">Security Settings</h4>

  <p className="text-center small-p mb-2">
    Protect your account with Two-Factor Authentication.
    2FA is currently disabled. Enable it to enhance account security.
  </p>

  <Form.Check
    type="switch"
    label="Enable Two-Factor Authentication"
    checked={twoFactorEnabled}
    onChange={handleToggle}
    className="small-fs"
  />

  <h6 className="small-p">
    {twoFactorEnabled
      ? "2FA is Enabled (Demo Mode)"
      : "2FA is Disabled"}
  </h6>

  <hr />

  <h6 className="small">Active Sessions</h6>

  <p className="text-center small-p mb-3">
    Review your active sessions and log out from any device you don’t recognize.
  </p>

  {sessions.length === 0 ? (
    <p className="text-muted text-center small">
      No active sessions found.
    </p>
  ) : (
    sessions.map((session) => (
      <div
        key={session.id}
        className="d-flex justify-content-between align-items-center p-1 mb-2 "
      >
        <span className="text-truncate small">
          {session.device} ({session.location})
        </span>
      </div>
    ))
  )}

  <div className="text-center mt-1">
    <Button
      variant="danger"
      className="w-100 w-md-75 w-lg-50 fs-6 fs-md-5 fs-lg-4"
    >
      Logout
    </Button>
  </div>
</Card>

    );
}
export default SecuritySection;
