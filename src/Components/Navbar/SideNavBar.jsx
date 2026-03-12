import { useState } from "react";
import { NavLink } from "react-router-dom";


export default function SideNavBar({ topname }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="navbar navbar-dark blight ">
        <div className="d-flex flex-row ">
          <div className="align-items-center">
            <button className="btn btn-light d-lg-none border-0" style={{ backgroundColor: "rgb(38, 69, 98)", color: "white" }} onClick={() => setIsOpen(true)}>
              <i className="bi bi-list"></i>
            </button>
            <a className="navbar-brand align-content-end topcontent fw-bold fs-4 bgtext px-2">{topname}</a>
          </div>
        </div>
        <div className="d-flex align-items-center me-3  bgtext d-none d-md-block">
          <i className="bi bi-circle-fill" style={{ fontSize: "30px" }}></i>
        </div>
      </nav>

      <div
        className="d-none d-lg-block text-white vh-100 p-3 col-auto"
        style={{ width: "250px", position: "fixed", top: 0, left: 0, backgroundColor: "rgb(38, 69, 98)" }}>
        <h4 className="text-center">My HR</h4>
        <hr className="mb-3 mt-3" />
        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <NavLink className="nav-link text-white fs-5" to="/"><i className="bi bi-ui-checks-grid me-2"></i>Dashboard</NavLink>
          </li>
          <li className="nav-item mb-2">
            <NavLink className="nav-link text-white fs-5" to='/feed'><i class="bi bi-camera me-2"></i>Feed</NavLink>
          </li>
          <li className="nav-item mb-2">
            <NavLink className="nav-link text-white fs-5" to="/chat"><i className="bi bi-chat-left-text me-2"></i>Chat</NavLink>
          </li>
          <li className="nav-item mb-2">
            <a className="nav-link text-white fs-5" href="/subscription-plans"><i className="bi bi-journal-text me-2"></i>Manage Plans</a>
          </li>
          <li className="nav-item mb-2">
            <a className="nav-link text-white fs-5" href="/users"><i className="bi bi-person-check me-2"></i>Manage Users</a>
          </li>
        </ul>
      </div>

      <div
        className={`offcanvas offcanvas-start ${isOpen ? "show" : ""}`}
        style={{ width: "250px" }}
      >
        <div className="offcanvas-header pb-2" style={{ backgroundColor: "rgb(38, 69, 98)" }}>
          <h5 className="offcanvas-title text-white mx-auto h3" >MYHR</h5>
        </div>
        <div className="offcanvas-body text-white px-0 py-1" style={{ backgroundColor: "rgb(38, 69, 98)" }}>
          <ul className="nav flex-column">
            <li className="nav-item mb-2">
              <NavLink className="nav-link text-white fs-5" to="/"><i className="bi bi-ui-checks-grid me-2"></i>Dashboard</NavLink>
            </li>
            <li className="nav-item mb-2">
            <NavLink className="nav-link text-white fs-5" to='/feed'><i class="bi bi-camera me-2"></i>Feed</NavLink>
          </li>
            <li className="nav-item mb-2">
              <NavLink className="nav-link text-white fs-5" to="/chat"><i className="bi bi-chat-left-text me-2"></i>Chat</NavLink>
            </li>
            <li className="nav-item mb-2">
              <a className="nav-link text-white fs-6" href="#"><i className="bi bi-journal-text me-2"></i>Manage Files</a>
            </li>
            <li className="nav-item mb-2">
              <a className="nav-link text-white fs-6" href="#"><i className="bi bi-person-check me-2"></i>Manage Users</a>
            </li>
          </ul>
        </div>
      </div>
      {isOpen && (
        <div
          className="offcanvas-backdrop fade show"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
}
