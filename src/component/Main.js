import React, { Component } from 'react';
import { BrowserRouter as Router, Route, NavLink } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Login from './Login';
import Register from './Register';
import Products from './Product';
import Logout from './Logout';
import Cart from './Cart';

export default class Main extends Component {
  componentDidMount() {
    const empName = localStorage.getItem("empName");
    if (empName) {
      toast.success(`Welcome back, ${empName}!`);
    }
  }

  render() {
    return (
      <Router>
        <div>
          <ToastContainer />

          <nav className="navbar navbar-expand-lg bg-success" data-bs-theme="dark">
            <div className="container-fluid">
              <a className="navbar-brand" href="/products">Amazon</a>&nbsp;&nbsp;&nbsp;
              <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarColor01" aria-controls="navbarColor01" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
              </button>
              <div className="collapse navbar-collapse" id="navbarColor01">
                <ul className="navbar-nav me-auto">
                                    <li className="nav-item">
                    <NavLink className="nav-link" to="/login">Login</NavLink>&nbsp;&nbsp;&nbsp;
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/register">Register</NavLink>&nbsp;&nbsp;&nbsp;
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/products">Products</NavLink>&nbsp;&nbsp;&nbsp;
                  </li>
                </ul>
                <form className="d-flex">
                  <ul className="navbar-nav me-auto">
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/cart">Cart</NavLink>&nbsp;&nbsp;&nbsp;
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/logout">Logout</NavLink>
                    </li>
                  </ul>
                </form>
              </div>
            </div>
          </nav>


          <Route path="/login" component={Login} />
          <Route path="/register" component={Register} />
          <Route path="/products" component={Products} />
          <Route path="/logout" component={Logout} />
          <Route path="/cart" component={Cart} />
        </div>
      </Router>
    );
  }
}
