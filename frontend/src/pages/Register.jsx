import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        gender: "",
        state: "",
        mobile: "",
        terms: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    };

    const handleSubmit = async () => {
        if (
            !form.name ||
            !form.email ||
            !form.password ||
            !form.confirmPassword ||
            !form.gender ||
            !form.state ||
            !form.mobile
        ) {
            return alert("Please fill all fields");
        }

        if (form.password !== form.confirmPassword) {
            return alert("Passwords do not match");
        }

        if (!form.terms) {
            return alert("Please accept terms");
        }

        await axios.post("http://localhost:5000/api/auth/register", form);
        alert("Registered Successfully");
        navigate("/login");
    };

    return (
        <div style={page}>
            <div style={card}>
                <h2 style={heading}>Create your account</h2>


                <input style={input} name="name" placeholder="Full Name" onChange={handleChange} />
                <input style={input} name="email" placeholder="Email address" onChange={handleChange} />
                <input style={input} type="password" name="password" placeholder="Password" onChange={handleChange} />
                <input
                    style={input}
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm password"
                    onChange={handleChange}
                />

                <div style={row}>
                    <label style={radio}>
                        <input type="radio" name="gender" value="Male" onChange={handleChange} /> Male
                    </label>
                    <label style={radio}>
                        <input type="radio" name="gender" value="Female" onChange={handleChange} /> Female
                    </label>
                </div>

                <select style={input} name="state" onChange={handleChange}>
                    <option value="">Select State</option>
                    <option>Uttar Pradesh</option>
                    <option>Delhi</option>
                    <option>Bihar</option>
                    <option>Rajasthan</option>
                </select>

                <input style={input} name="mobile" placeholder="Mobile number" onChange={handleChange} />

                <label style={terms}>
                    <input type="checkbox" name="terms" onChange={handleChange} /> I agree to Terms & Conditions
                </label>

                <button style={btn} onClick={handleSubmit}>
                    Create Account
                </button>

                <p style={footer}>
                    Already have an account?
                    <span style={link} onClick={() => navigate("/login")}> Login</span>
                </p>
            </div>
        </div>
    );
}
const page = {
    height: "100vh",
    background: "#f3f4f6",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
};

const card = {
    width: "400px",
    background: "#ffffff",
    padding: "30px",
    borderRadius: "6px",
    border: "1px solid #e5e7eb",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
};

const heading = {
    margin: 0,
    fontSize: "22px",
    fontWeight: "500",
    textAlign: "center"
};



const input = {
    padding: "10px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    fontSize: "14px"
};

const row = {
    display: "flex",
    gap: "20px"
};

const radio = {
    fontSize: "14px"
};

const terms = {
    fontSize: "13px",
    color: "#374151"
};

const btn = {
    marginTop: "8px",
    padding: "10px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    fontSize: "14px",
    cursor: "pointer"
};

const footer = {
    textAlign: "center",
    fontSize: "13px",
    marginTop: "6px"
};

const link = {
    color: "#007bff",
    cursor: "pointer",
    fontWeight: "500"
};
