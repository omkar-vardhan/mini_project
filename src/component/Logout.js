import React, { Component } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default class Logout extends Component {
  componentDidMount() {
    // Clear only user identity (keep cartItems)
    localStorage.removeItem("empName");
    localStorage.removeItem("emailId");

    // Show logout toast
    toast.success("Logged out successfully!");

    // Redirect to login after short delay
    setTimeout(() => {
      window.open("login", "_self");
    }, 2000);
  }

  render() {
    return (
      <div>
        <ToastContainer />
      </div>
    );
  }
}
