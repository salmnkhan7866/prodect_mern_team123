import { use, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import '../css/app.css'
import axios from 'axios';

const API_URL = 'http://localhost:8000';

const Create = () =>{
    const [User, setUser] = useState({
        name: "",
        Quntity: "",
        price: ""
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser({
            ...User, [name]: value,
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`${API_URL}/api/create`, User);
            toast.success(response.data.message);
            navigate('/');
        } 
        catch (error) {
            const message =error.response?.data?.message || 'an error occurred';
            toast.error(message);
        }
    }

    return(
        <div className="container">
      <div className="header">
        <h1>Add User</h1>
        <button className="add-btn" onClick={() => navigate("/")}>
          ← Back
        </button>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={User.name}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="Quntity"
          placeholder="Quntity"
          value={User.Quntity}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="price"
          value={User.price}
         onChange={handleChange}
          required
        />
        <button type="submit" className='btn btn-primary w-100 fw-bold'>Save User</button>
      </form>
    </div>
  );
}

export default Create;