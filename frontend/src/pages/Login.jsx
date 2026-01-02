import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
    const navigate = useNavigate();
    const [data, setData] = useState({ email: "", password: "" });

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const handleLogin = async () => {
        try {
            await axios.post("http://localhost:5000/api/auth/login", data);
            alert("Login Successful");
            navigate("/home");
        } catch {
            alert("User not register. Please register first.");
            navigate("/register");
        }
    };

    return (
        <div style={page}>
            <div style={card}>
                <h2 style={title}>Login</h2>

                <input
                    style={input}
                    name="email"
                    placeholder="Email address"
                    onChange={handleChange}
                />

                <input
                    style={input}
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                />

                <button style={btn} onClick={handleLogin}>
                    Login
                </button>

                <p style={text}>
                    New user?
                    <span style={link} onClick={() => navigate("/register")}>
                        {" "}Register
                    </span>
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
    width: "360px",
    padding: "25px",
    borderRadius: "6px",
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
};

const title = {
    textAlign: "center",
    marginBottom: "8px",
    fontSize: "20px",
    fontWeight: "500"
};

const input = {
    padding: "10px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    fontSize: "14px"
};

const btn = {
    background: "#3b82f6",
    color: "#ffffff",
    padding: "10px",
    border: "none",
    borderRadius: "4px",
    fontSize: "14px",
    cursor: "pointer"
};

const text = {
    textAlign: "center",
    fontSize: "13px"
};

const link = {
    color: "#2563eb",
    cursor: "pointer",
    fontWeight: "400"
};
