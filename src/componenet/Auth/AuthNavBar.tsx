import React from "react";
import { Nav, Button } from "react-bootstrap";
import Profile from '../Profile/Profile';
import { Link } from "react-router-dom";
interface AuthActionsProps {
  isLoggedIn: boolean;
  onLogout?: () => void;
}

const AuthActions: React.FC<AuthActionsProps> = ({
  isLoggedIn,
  onLogout,
}) => {
  return (
    <Nav className="ms-auto gap-2 align-items-center pb-2">
      {isLoggedIn ? (
        <>
          <Profile />
          <Button variant="danger" onClick={onLogout}>
            Logout
          </Button>

        </>
      ) : (
        <>
         <Link
            to="/Login"
            className="btn btn-primary text-white sidebar-item sidebar-link pb-2 me-2 me-sm-2 me-md-2"
          >
            {/* <i className="bi bi-people"></i> */}
            <span>Login</span>
          </Link>

          <Link
            to="/SignUp"
            className="btn btn-primary text-white sidebar-item sidebar-link"
          >
            {/* <i className="bi bi-people"></i> */}
            <span>SignUp</span>
          </Link>
        </>
      )}
    </Nav>
  );
};

export default AuthActions;
