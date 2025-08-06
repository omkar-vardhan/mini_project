import React, { Component } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default class Login extends Component {
  constructor() {
    super();
    this.emailId = React.createRef();
    this.password = React.createRef();

    this.state = {
      employees: [
        { empId: 101, empName: 'Sai Sravan Raj', salary: 1212.12, gender: 'Male', doj: '12-22-2020', emailId: 'saisravanraj@gmail.com', password: '123' },
        { empId: 102, empName: 'Sai Venkat', salary: 2323.23, gender: 'Male', doj: '11-23-2021', emailId: 'saivenkat@gmail.com', password: '123' },
        { empId: 103, empName: 'Venkatesh', salary: 3434.34, gender: 'Male', doj: '10-24-2022', emailId: 'venkatesh@gmail.com', password: '123' },
        { empId: 104, empName: 'Prasanna', salary: 4545.45, gender: 'Male', doj: '09-25-2023', emailId: 'prasanna@gmail.com', password: '123' },
        { empId: 105, empName: 'Manash', salary: 5656.56, gender: 'Male', doj: '08-23-2024', emailId: 'manash@gmail.com', password: '123' },
        { empId: 106, empName: 'Omkar', salary: 6767.67, gender: 'Male', doj: '07-24-2025', emailId: 'omkar@gmail.com', password: '123' },
        { empId: 107, empName: 'Pranay', salary: 6767.67, gender: 'Male', doj: '07-24-2025', emailId: 'pranay@gmail.com', password: '123' }
      ]
    };
  }

  loginSubmit = () => {
    const emailId = this.emailId.current.value;
    const password = this.password.current.value;

    if (emailId === "HR" && password === "HR") {
      localStorage.setItem("emailId", "HR");
      toast.success("Login Success as HR", {
        onClose: () => window.open('products', '_self'),
        autoClose: 2000,
      });
      return;
    }

    let allEmployees = [...this.state.employees];
    const registered = JSON.parse(localStorage.getItem("registeredEmployees")) || [];
    allEmployees = [...allEmployees, ...registered];

    const matched = allEmployees.find(emp => emp.emailId === emailId && emp.password === password);

    if (matched) {
      localStorage.setItem("emailId", matched.emailId);
      localStorage.setItem("empName", matched.empName);
      toast.success(`${matched.empName} authenticated successfully!`, {
        onClose: () => window.open('products', '_self'),
        autoClose: 2000,
      });
    } else {
      toast.error("Invalid Credentials", { autoClose: 3000 });
    }
  };

  render() {
    const styles = {
      container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '600px',
        background: 'linear-gradient(to right, #74ebd5, #ACB6E5)'
      },
      box: {
        padding: '40px',
        background: '#ffffff',
        borderRadius: '10px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        width: '350px'
      },
      formGroup: {
        marginBottom: '20px'
      },
      label: {
        fontWeight: 'bold'
      },
      input: {
        width: '100%',
        padding: '10px',
        border: '1px solid #ccc',
        borderRadius: '5px'
      },
      button: {
        width: '100%',
        padding: '10px',
        background: '#4CAF50',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
      }
    };

    return (
        <center>
        <div style={styles.container}>
        <div style={styles.box}>
          <ToastContainer />
          <div style={styles.formGroup}>
            <label style={styles.label}>Email ID</label>
            <input type="text" ref={this.emailId} style={styles.input} />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input type="password" ref={this.password} style={styles.input} />
          </div>
          <button onClick={this.loginSubmit} style={styles.button}>Login</button>
        </div>
        </div>
        </center>
    );
  }
}
