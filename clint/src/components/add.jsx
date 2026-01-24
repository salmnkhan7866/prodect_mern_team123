import axios from 'axios';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import '../css/app.css';

const API_URL = 'http://localhost:5000';

const Create123 = () => {

  const navigate = useNavigate();

  const [product, setproduct] = useState({
    name: "",
    quantity: '',
    price: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setproduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/create`, product);
      toast.success('Product added successfully');
      navigate('/');
    } catch (error) {
      const message = error.response?.data?.message || 'An error occurred';
      toast.error(message);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Add Product</h1>
        <button className="add-btn" onClick={() => navigate('/')}>
          ← Back
        </button>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={product.name}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={product.quantity}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          required
        />
        <button type="submit">
          Save Product
        </button>
      </form>
    </div>
  );
};

export default Create123;
