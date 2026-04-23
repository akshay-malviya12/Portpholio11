import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";

type SidebarProps = {
  isLoggedIn: boolean;
};

const SideBar = ({ isLoggedIn }: SidebarProps)=> {


  return (
    <>    <div  >
      <Nav defaultActiveKey="/home" className="flex-column p-3">

        {isLoggedIn ? (
          <>
            <div className="sidebar-content">
              <div className="sidebar-items">
                <Nav.Link as={Link} to="/Dashboard" className="text-white sidebar-item sidebar-link">
                  <i className="bi bi-speedometer2"></i>
                  <span>DashBoard</span>
                </Nav.Link>
                
                <Nav.Link as={Link} to= "/User/Add" className="text-white sidebar-item sidebar-link">
                  <i className="bi bi-people"></i>
                  <span>USER</span>
                </Nav.Link>

                <Nav.Link as={Link} to="/Product/View" className="text-white sidebar-item sidebar-link">
                  <i className="bi bi-box-seam"></i>
                  <span>Product</span>
                </Nav.Link>

                <Nav.Link as={Link} to="/Profile" className="text-white sidebar-item sidebar-link">
                  <i className="bi bi-person-circle"></i>
                  <span>Profile</span>
                </Nav.Link>

                <Nav.Link as={Link} to="/Report" className="text-white sidebar-item sidebar-link">
                  <i className="bi bi-bar-chart-fill"></i>
                  <span>Reports</span>
                </Nav.Link>

                <Nav.Link as={Link} to="/Setting" className="text-white sidebar-item sidebar-link">
                  <i className="bi bi-gear-fill"></i>
                  <span>Settings</span>
                </Nav.Link>

              </div>
            </div>
          </>
        ) : (
          <>
            <div className="sidebar-content">
              <div className="sidebar-items">
               <Nav.Link  as={Link} to="/Dashboard" className="text-white sidebar-item sidebar-link">
                  <i className="bi bi-speedometer2"></i>
                  <span>DashBoard</span>
                </Nav.Link>
                
                <Nav.Link as={Link} to="/User/View" className="text-white sidebar-item sidebar-link">
                  <i className="bi bi-people"></i>
                  <span>USER</span>
                </Nav.Link>

                <Nav.Link as={Link} to="/Product/View" className="text-white sidebar-item sidebar-link">
                  <i className="bi bi-box-seam"></i>
                  <span>Product</span>
                </Nav.Link>

                <Nav.Link as={Link} to="/Profile" className="text-white sidebar-item sidebar-link">
                  <i className="bi bi-person-circle"></i>
                  <span>Profile</span>
                </Nav.Link>

                <Nav.Link as={Link} to="/Report" className="text-white sidebar-item sidebar-link">
                  <i className="bi bi-bar-chart-fill"></i>
                  <span>Reports</span>
                </Nav.Link>

                <Nav.Link as={Link} to="/Setting" className="text-white sidebar-item sidebar-link">
                  <i className="bi bi-gear-fill"></i>
                  <span>Settings</span>
                </Nav.Link>
                <Nav.Link as={Link} to="/Example/Example" className="text-white sidebar-item sidebar-link">
                  <i className="bi bi-box-seam"></i>
                  <span>Example</span>
                </Nav.Link>


   
              </div>
            </div>
          </>
        )}

      </Nav>
    </div>
    </>

  );
}

export default SideBar;
