import React, { Component } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default class Products extends Component {
  constructor() {
    super();
    const emailId = localStorage.getItem("emailId");
    const empName = localStorage.getItem("empName");

    const storedProducts = JSON.parse(localStorage.getItem("allProducts")) || [];
    const defaultProducts = [
      { prodId: 101, prodName: 'Nokia', category: 'Electronics', price: 19999.99, description: 'No cost EMI for All Cards', image: 'images/1001.jpg' },
      { prodId: 102, prodName: 'Samsung', category: 'Electronics', price: 29999.99, description: 'No cost EMI for All Cards', image: 'images/1002.jpg' },
      { prodId: 103, prodName: 'Motorola', category: 'Electronics', price: 39999.99, description: 'No cost EMI for All Cards', image: 'images/1003.jpg' },
      { prodId: 104, prodName: 'Apple', category: 'Electronics', price: 49999.99, description: 'No cost EMI for All Cards', image: 'images/1004.jpg' },
      { prodId: 105, prodName: 'Sony', category: 'Electronics', price: 59999.99, description: 'No cost EMI for All Cards', image: 'images/1005.jpg' },
      { prodId: 106, prodName: 'Google', category: 'Electronics', price: 69999.99, description: 'No cost EMI for All Cards', image: 'images/1006.jpg' }
    ];

    const products = storedProducts.length > 0 ? storedProducts : defaultProducts;
    if (!storedProducts.length) {
      localStorage.setItem("allProducts", JSON.stringify(defaultProducts));
    }

    const cartKey = `cartItems_${emailId}`;
    const userCart = JSON.parse(localStorage.getItem(cartKey)) || [];

    this.state = {
      emailId,
      empName,
      cartKey,
      cartItems: userCart,
      products,
      filteredProducts: products,
      newProduct: { prodId: '', prodName: '', price: '', description: '', image: '', category: '' },
      imageInputMethod: 'url',
      searchTerm: '',
      selectedCategory: 'All'
    };
  }

  componentDidMount() {
    const { empName, emailId } = this.state;
    toast.success(`Welcome ${empName || emailId}!`);
  }

  addToCart = (prod) => {
    const { cartItems, cartKey } = this.state;
    const updatedCart = [...cartItems, { ...prod, quantity: 1 }];
    this.setState({ cartItems: updatedCart });
    localStorage.setItem(cartKey, JSON.stringify(updatedCart));
    toast.success(`${prod.prodName} added to cart!`);
  };

  handleInputChange = (e) => {
    const { name, value } = e.target;
    this.setState(prevState => ({
      newProduct: { ...prevState.newProduct, [name]: value },
      [name]: value
    }), this.applyFilters);
  };

  handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      this.setState(prevState => ({
        newProduct: { ...prevState.newProduct, image: reader.result }
      }));
    };
    reader.readAsDataURL(file);
  };

  addProduct = () => {
    const { newProduct, products } = this.state;
    const { prodId, prodName, price, description, image, category } = newProduct;

    if (!prodId || !prodName || !price || !description || !image || !category) {
      toast.error("Please fill all fields including the image and category.");
      return;
    }

    const updatedProducts = [...products, {
      ...newProduct,
      prodId: parseInt(prodId),
      price: parseFloat(price)
    }];

    this.setState({
      products: updatedProducts,
      filteredProducts: updatedProducts,
      newProduct: { prodId: '', prodName: '', price: '', description: '', image: '', category: '' },
      imageInputMethod: 'url'
    });

    localStorage.setItem("allProducts", JSON.stringify(updatedProducts));
    toast.success("Product added successfully!");
  };

  applyFilters = () => {
    const { products, searchTerm, selectedCategory } = this.state;
    let filtered = products.filter(prod =>
      prod.prodName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(prod => prod.category === selectedCategory);
    }
    this.setState({ filteredProducts: filtered });
  };

  render() {
    const { filteredProducts, emailId, newProduct, imageInputMethod, searchTerm, selectedCategory } = this.state;
    const isAdmin = emailId === 'HR';

    return (
      <div className="container mt-3">
        <ToastContainer position="top-right" autoClose={3000} />

        <div className="row mb-3">
          <div className="col-md-6">
            <input type="text" placeholder="Search by name..." value={searchTerm} name="searchTerm" onChange={this.handleInputChange} className="form-control" />
          </div>
          <div className="col-md-3">
            <select className="form-select" name="selectedCategory" value={selectedCategory} onChange={this.handleInputChange}>
              <option value="All">All</option>
              <option value="Electronics">Electronics</option>
              <option value="Fashion">Fashion</option>
              <option value="Home">Home</option>
            </select>
          </div>
        </div>

        {isAdmin && (
          <div className="card p-3 mb-4 shadow">
            <h5 className="text-success mb-3">Add New Product</h5>
            <div className="row g-2 align-items-end">
              <div className="col-md-2">
                <input type="text" name="prodId" placeholder="ID" value={newProduct.prodId} onChange={this.handleInputChange} className="form-control" />
              </div>
              <div className="col-md-2">
                <input type="text" name="prodName" placeholder="Name" value={newProduct.prodName} onChange={this.handleInputChange} className="form-control" />
              </div>
              <div className="col-md-2">
                <input type="number" name="price" placeholder="Price" value={newProduct.price} onChange={this.handleInputChange} className="form-control" />
              </div>
              <div className="col-md-3">
                <input type="text" name="description" placeholder="Description" value={newProduct.description} onChange={this.handleInputChange} className="form-control" />
              </div>
              <div className="col-md-3">
                <input type="text" name="category" placeholder="Category" value={newProduct.category} onChange={this.handleInputChange} className="form-control" />
              </div>
              <div className="col-md-3">
                <div className="form-check form-check-inline">
                  <input className="form-check-input" type="radio" name="imageMethod" id="urlOption" value="url"
                    checked={imageInputMethod === 'url'}
                    onChange={() => this.setState({ imageInputMethod: 'url', newProduct: { ...newProduct, image: '' } })} />
                  <label className="form-check-label" htmlFor="urlOption">URL</label>
                </div>
                <div className="form-check form-check-inline">
                  <input className="form-check-input" type="radio" name="imageMethod" id="fileOption" value="file"
                    checked={imageInputMethod === 'file'}
                    onChange={() => this.setState({ imageInputMethod: 'file', newProduct: { ...newProduct, image: '' } })} />
                  <label className="form-check-label" htmlFor="fileOption">File</label>
                </div>
                {imageInputMethod === 'url' ? (
                  <input type="text" name="image" placeholder="Image URL" value={newProduct.image} onChange={this.handleInputChange} className="form-control mt-1" />
                ) : (
                  <input type="file" accept="image/*" onChange={this.handleImageUpload} className="form-control mt-1" />
                )}
              </div>
              <div className="col-md-1">
                <button className="btn btn-success" onClick={this.addProduct}>Add</button>
              </div>
            </div>
          </div>
        )}

        <div className="row">
          {filteredProducts.map((prod, index) => (
            <div className="col-md-3 mb-4" key={index}>
              <div className="card h-100 shadow">
                <img src={prod.image} alt={prod.prodName} className="card-img-top mx-auto d-block mt-3"
                  style={{ width: "150px", height: "175px", objectFit: "cover" }} />
                <div className="card-body">
                  <h5 className="card-title text-center">{prod.prodName}</h5>
                  <p className="card-text">{prod.description}</p>
                  <p><b>Price: <s>₹45000.00</s> ₹{prod.price}</b></p>
                  <p className="text-muted">Category: {prod.category}</p>
                  <div className="text-end">
                    <button onClick={() => this.addToCart(prod)} className="btn btn-primary btn-sm">Add To Cart</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
}