import React, { Component } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default class Cart extends Component {
  constructor() {
    super();

    const emailId = localStorage.getItem("emailId") || "";
    const userCartKey = `cartItems_${emailId}`;
    const storedCart = localStorage.getItem(userCartKey);
    const parsedCart = storedCart ? JSON.parse(storedCart) : [];

    this.state = {
      emailId: emailId,
      userCartKey: userCartKey,
      products: parsedCart,
      total: parsedCart.reduce(
        (sum, item) => sum + (item.price * (item.quantity || 1)), 
        0
      ),
    };
  }

  removeFromCart = (index) => {
    let updatedCart = [...this.state.products];
    updatedCart.splice(index, 1);
    localStorage.setItem(this.state.userCartKey, JSON.stringify(updatedCart));
    this.setState({ 
      products: updatedCart,
      total: updatedCart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0)
    });
    toast.success("Item removed from cart");
  };

  render() {
    const { products, total } = this.state;

    const styles = {
      container: {
        padding: '20px',
        background: '#f9f9f9',
        minHeight: '100vh',
      },
      card: {
        background: '#fff',
        padding: '15px',
        marginBottom: '15px',
        borderRadius: '10px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      },
      image: {
        width: '80px',
        height: '80px',
        objectFit: 'cover',
        borderRadius: '8px'
      },
      info: {
        flex: 1,
        marginLeft: '15px'
      },
      button: {
        padding: '5px 10px',
        background: '#e74c3c',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
      },
      totalBox: {
        background: '#fff',
        padding: '15px',
        borderRadius: '10px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        textAlign: 'right',
        fontWeight: 'bold',
        fontSize: '1.2rem',
        marginTop: '20px'
      }
    };

    return (
      <div style={styles.container}>
        <ToastContainer position="bottom-right" />
        <h2>🛒 Cart</h2>
        {products.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          products.map((item, index) => (
            <div key={index} style={styles.card}>
              <img 
                src={item.image || 'https://via.placeholder.com/80'} 
                alt={item.name} 
                style={styles.image} 
              />
              <div style={styles.info}>
                <h4>{item.name}</h4>
                <p>Price: ₹{item.price}</p>
                <p>Quantity: {item.quantity || 1}</p>
              </div>
              <button 
                style={styles.button} 
                onClick={() => this.removeFromCart(index)}
              >
                Remove
              </button>
            </div>
          ))
        )}

        {products.length > 0 && (
          <div style={styles.totalBox}>
            Total: ₹{total.toFixed(2)}
          </div>
        )}
      </div>
    );
  }
}
