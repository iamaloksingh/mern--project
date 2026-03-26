import { useState } from "react";
import axios from "axios";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/user",
        formData
      );
      alert("User Created ");
      console.log(res.data);
       setFormData({
      name: "",
      email: "",
      phone: ""
    });
    } catch (err) {
      console.log(err);
      alert("Error ");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Good Morning </h1>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name} 
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formData.email} 
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="text"
        name="phone"
        placeholder="Enter Phone"
        value={formData.phone} 
        onChange={handleChange}
      />
      <br /><br />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default App;