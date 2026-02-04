import React, { useEffect, useState } from "react";
import axios from "axios";
import '../css/get.css'; // Using the same CSS file

const GetTable = () => {
  const [data, setData] = useState([]);

  // Fetch data from backend
  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/getall"); // Your API endpoint
      setData(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Delete user
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/delete/${id}`);
      setData(data.filter((user) => user._id !== id));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  // Edit user (redirect to edit form)
  const handleEdit = (id) => {
    // Assuming you have an edit page like /edit/:id
    window.location.href = `/edit/${id}`;
  };

  return (
    <div className="table-container">
      <h1>User List</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.quantity}</td>
              <td>{user.price}</td>
              <td>
                <button className="edit-btn" onClick={() => handleEdit(user._id)}>Edit</button>
                <button className="delete-btn" onClick={() => handleDelete(user._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GetTable;
