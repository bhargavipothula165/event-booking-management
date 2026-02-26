import { Link, useNavigate } from "react-router-dom";
import { FaMagic } from "react-icons/fa";

export default function Navbar() {
    const navigate = useNavigate();

    return (
        <div className="navbar">
            <Link to="/" style={{ display: "flex", alignItems: "center", textDecoration: "none", gap: "10px" }}>
                <FaMagic style={{ color: "red", fontSize: "28px" }} />
                <h2 style={{ color: "white", margin: 0 }}>Eventora</h2>
            </Link>
            <div>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/gallery">Gallery</Link>
                <Link to="/venues">Venues</Link>
                <Link to="/contact">Contact Us</Link>
                <Link to="/admin">Admin</Link>
                <button
                    onClick={() => navigate("/bookevent")}
                    style={{
                        backgroundColor: "#ff4c60",
                        color: "white",
                        border: "none",
                        padding: "8px 15px",
                        borderRadius: "5px",
                        cursor: "pointer",
                        marginLeft: "25px",
                        fontWeight: "500"
                    }}>Book Event</button>
            </div>
        </div>
    );
}