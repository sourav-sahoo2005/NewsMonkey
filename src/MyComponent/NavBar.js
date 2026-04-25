import React, { Component } from 'react'
import { Link } from "react-router-dom";
// import About from "./MonkeyLogo-removebg-preview.png"

export default class NavBar extends Component {
  render() {
    return (
      <nav className="navbar navbar-expand-lg " style={{ backgroundColor: "#fc5e03", color: "white" }}>
        <div className="container-fluid">
        {/* <img src="./MonkeyLogo-removebg-preview.png" alt="" width="30" height="24" class="d-inline-block align-text-top"/> */}

          <Link className="navbar-brand" style={{ fontWeight: "700", fontSize: "28px" }} to="/">NewsStream</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav category">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/business">business</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/entertainment">entertainment</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/health">health</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/science">science</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/sports">sports</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/technology">technology</Link>
              </li>
            </ul>

          </div>
          {/* <select name="language" id="lang">
            <option value="en"><Link to="/en">English</Link></option>
            <option value="ar"><Link to="/ar">Arabic</Link></option>
            <option value="de"><Link to="/de">German</Link></option>
            <option value="es"><Link to="/es">Spanish</Link></option>
            <option value="fr"><Link to="/fr">French</Link></option>
            <option value="he"><Link to="/he">Hebrew</Link> </option>
            <option value="it"><Link to="/it">Italian</Link> </option>
            <option value="nl"><Link to="/nl">Dutch</Link></option>
            <option value="no"><Link to="/no">Norwegian</Link></option>
            <option value="pt"><Link to="/pt">Portuguese</Link> </option>
            <option value="ru"><Link to="/ru">Russian</Link> </option>
            <option value="sv"><Link to="/sv">Swedish</Link></option>
            <option value="zh"><Link to="/zh">Chinese</Link> </option>
          </select> */}



        </div>
      </nav>
    )
  }
}
