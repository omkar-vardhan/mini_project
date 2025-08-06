import React, { Component } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default class Register extends Component {
  constructor() {
    super();
    this.state = {
      empName: '',
      gender: '',
      dob: '',
      country: '',
      emailId: '',
      password: ''
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  }

  registerSubmit = (e) => {
    e.preventDefault();
    const { empName, gender, dob, country, emailId, password } = this.state;

    const newEmployee = { empName, gender, dob, country, emailId, password };
    const existing = JSON.parse(localStorage.getItem("registeredEmployees")) || [];
    existing.push(newEmployee);
    localStorage.setItem("registeredEmployees", JSON.stringify(existing));

    toast.success("Registered Successfully!", {
      position: "top-center",
      autoClose: 3000
    });

    this.setState({
      empName: '',
      gender: '',
      dob: '',
      country: '',
      emailId: '',
      password: ''
    });
  }

  render() {
    const { empName, gender, dob, country, emailId, password } = this.state;

    return (
      <div className="container mt-4 mb-5">
        <br></br>
        <br></br>
        <br></br>
        <ToastContainer />
        
        <form onSubmit={this.registerSubmit}>
          <div className="row">
            {/* Left Column */}
            <div className="col-md-6">
              <div className="form-group mb-3">
                <label>Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="empName"
                  value={empName}
                  onChange={this.handleChange}
                  required
                />
              </div>

              <div className="form-group mb-3">
                <label>Gender</label>
                <select
                  className="form-select"
                  name="gender"
                  value={gender}
                  onChange={this.handleChange}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group mb-3">
                <label>Email ID</label>
                <input
                  type="email"
                  className="form-control"
                  name="emailId"
                  value={emailId}
                  onChange={this.handleChange}
                  required
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="col-md-6">
              <div className="form-group mb-3">
                <label>Date of Birth</label>
                <input
                  type="date"
                  className="form-control"
                  name="dob"
                  value={dob}
                  onChange={this.handleChange}
                  required
                />
              </div>

              <div className="form-group mb-3">
                <label>Country</label>
                <input
                  type="text"
                  className="form-control"
                  name="country"
                  value={country}
                  onChange={this.handleChange}
                  required
                />
              </div>

              <div className="form-group mb-3">
                <label>Password</label>
                <input
                  type="password"
                  className="form-control"
                  name="password"
                  value={password}
                  onChange={this.handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="text-center mt-3">
            <button type="submit" className="btn btn-success px-5" onClick={this.registerSubmit}>
              Register
            </button>
          </div>
        </form>
      </div>
    );
  }
}
