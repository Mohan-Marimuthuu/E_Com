import { useState } from "react";
import "./pages.css";

function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
    profile_image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "profile_image") {
      const file = files[0];

      if (file && file.size > 2 * 1024 * 1024) {
        alert("Image must be less than 2MB");
        return;
      }

      setForm({ ...form, profile_image: file });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();
  for (let key in form) {
    if (form[key]) formData.append(key, form[key]);
  }

  // Debug
  for (let pair of formData.entries()) {
    console.log(pair[0], pair[1]);
  }

  const response = await fetch("http://127.0.0.1:8000/api/register/", {
    method: "POST",
    body: formData,
  });

  if (response.ok) {
    alert("Registered successfully ✅");
  } else {
    const data = await response.json();
    alert(JSON.stringify(data));
  }
};

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Register</h2>

      <input name="username" placeholder="Username" onChange={handleChange} required />
      <input name="email" placeholder="Email" onChange={handleChange} required />
      <input name="phone" placeholder="Phone" onChange={handleChange} />
      <input name="address" placeholder="Address" onChange={handleChange} />
      <input name="city" placeholder="City" onChange={handleChange} />
      <input name="state" placeholder="State" onChange={handleChange} />
      <input name="country" placeholder="Country" onChange={handleChange} />
      <input name="pincode" placeholder="Pincode" onChange={handleChange} />

      <input type="file" name="profile_image" accept="image/*" onChange={handleChange} />

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
        required
      />

      <button type="submit">Register</button>
    </form>
  );
}

export default Register;
