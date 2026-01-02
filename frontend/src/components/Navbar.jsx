import { useNavigate } from "react-router-dom";

export default function Navbar() {
    const navigate = useNavigate();

    return (
        <div style={nav}>
            <div></div>

            <button style={loginBtn} onClick={() => navigate("/login")}>
                Login
            </button>
        </div>
    );
}

const nav = {
    height: "55px",
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    padding: "0 30px",
    background: "#ffffff",
    borderBottom: "1px solid #ddd"
};

const loginBtn = {
    background: "#007bff",
    color: "#ffffff",
    border: "none",
    padding: "8px 18px",
    borderRadius: "4px",
    fontSize: "14px",
    cursor: "pointer"
};
