import React from "react";
import Offcanvas from "react-bootstrap/Offcanvas";
import Sidebar from "../SideBar/Sidebar";

type MobileSidebarProps = {
  show: boolean;
  handleClose: () => void;
};

const MobileSidebar: React.FC<MobileSidebarProps> = ({ show, handleClose }) => {
  return (
    <Offcanvas show={show} onHide={handleClose}>
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Menu</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <Sidebar isLoggedIn={true} />
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default MobileSidebar;
