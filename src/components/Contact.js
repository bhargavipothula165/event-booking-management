import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaLinkedin, FaEnvelope, FaFacebook, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
    };

    const locations = [
        {
            city: "Mumbai",
            address: "E703, Andheri Link Road, Andheri West, Mumbai, Maharashtra 400093"
        },
        {
            city: "Hyderabad",
            address: "Plot No. 12, Banjara Hills, Hyderabad, Telangana 500034"
        },
        {
            city: "Patna",
            address: "HNo. 50, Ashiyana More BMP Road, Police Nirmaan Bhawan, Patna, Bihar- 800025"
        },
        {
            city: "Kakinada",
            address: "16-7-3/1, Kavadhi Street, Peddapuram, Kakinada, Andhra Pradesh, India - 533437"
        }
    ];

    return (
        <div className="contact-container">
            <h1 className="contact-main-heading">Contact Us</h1>
            <h2 className="contact-sub-heading">Our Office Locations</h2>
            <div className="contact-divider"></div>

            <div className="locations-grid">
                {/* Phone Number Card */}
                <div className="location-card">
                    <h3 className="location-city">
                        Phone Number
                    </h3>
                    <div className="location-detail">
                        <i className="fas fa-phone detail-icon"></i>
                        <div>
                            <p>+91 9773696123</p>
                            <p>+91 8451901950</p>
                        </div>
                    </div>
                </div>

                {/* Email Card */}
                <div className="location-card">
                    <h3 className="location-city">
                        Email
                    </h3>
                    <div className="location-detail">
                        <i className="fas fa-envelope detail-icon"></i>
                        <p>info@eventkepers.com</p>
                    </div>
                </div>

                {/* Location Cards */}
                {locations.map((location, index) => (
                    <div key={index} className="location-card">
                        <h3 className="location-city">
                            {location.city}
                        </h3>

                        <div className="location-detail">
                            <i className="fas fa-map-marker-alt detail-icon"></i>
                            <p>{location.address}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Contact Form */}
            <div className="contact-form-section">
                <form onSubmit={handleSubmit} className="contact-form">
                    <div className="form-row">
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="form-input"
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="form-input"
                        />
                    </div>
                    <input
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="form-input form-input-full"
                    />
                    <textarea
                        name="message"
                        placeholder="Message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="form-textarea"
                        rows="6"
                    ></textarea>
                    <button type="submit" className="form-submit-btn">
                        Send Message
                    </button>
                </form>
            </div>

            <div style={{ marginTop: "50px", position: "relative", width: "100%" }}>
                <div style={{ position: "relative", width: "100%", height: "400px" }}>
                    <img
                        src="https://wallpapercave.com/wp/wp9318361.jpg"
                        alt="Event Mood Board"
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.3s ease", cursor: "pointer" }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                        onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                    />
                    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", color: "white", textAlign: "center", width: "90%", background: "rgba(0, 0, 0, 0.5)", padding: "30px", borderRadius: "10px" }}>
                        <h3 style={{ fontWeight: "bold", fontSize: "28px", marginBottom: "15px", textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}>We have a strong positive reception from our customers.</h3>
                        <p style={{ fontSize: "20px", marginBottom: "20px", textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}>And that's what keeps us moving forward.</p>

                        <p style={{ fontSize: "20px", lineHeight: "1.6", textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}>We are seeking individuals who are enthusiastic and passionate about enhancing the event experience nationwide. If you're cool and share our zeal, we want you on board!</p>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: "60px", padding: "40px 20px", backgroundColor: "#2c3e50" }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "40px", maxWidth: "1200px", margin: "0 auto" }}>
                    {/* Left Side - Eventora, Description */}
                    <div style={{ flex: "1.5", minWidth: "300px", color: "white" }}>
                        <h2 style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "20px", color: "#ff4c60" }}>Eventora</h2>
                        <p style={{ fontSize: "18px", lineHeight: "1.8", marginBottom: "30px", textAlign: "justify" }}>
                            Discover seamless event planning with India's Largest Event Booking Portal. Explore a vast array of venues and services, ensuring a perfect match for your occasions. From weddings to corporate events, our platform simplifies the booking process, offering convenience and choice in one centralized hub.
                        </p>
                    </div>

                    {/* First Useful Links Column */}
                    <div style={{ flex: "1", minWidth: "200px" }}>
                        <h3 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "10px", color: "white" }}>Useful Links</h3>
                        <div style={{ width: "60px", height: "3px", backgroundColor: "#ff4c60", marginBottom: "20px" }}></div>
                        <ul style={{ listStyle: "none", padding: 0 }}>
                            <li style={{ marginBottom: "12px", fontSize: "18px", color: "white", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                                <span style={{ marginRight: "8px", color: "#ff4c60" }}>&gt;</span>
                                <Link to="/about" style={{ color: "white", textDecoration: "none" }}>About Us</Link>
                            </li>
                            <li style={{ marginBottom: "12px", fontSize: "18px", color: "white", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                                <span style={{ marginRight: "8px", color: "#ff4c60" }}>&gt;</span>
                                <Link to="/contact" style={{ color: "white", textDecoration: "none" }}>Contact Us</Link>
                            </li>
                            <li style={{ marginBottom: "12px", fontSize: "18px", color: "white", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                                <span style={{ marginRight: "8px", color: "#ff4c60" }}>&gt;</span>
                                Privacy policy
                            </li>
                            <li style={{ marginBottom: "12px", fontSize: "18px", color: "white", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                                <span style={{ marginRight: "8px", color: "#ff4c60" }}>&gt;</span>
                                Terms
                            </li>
                            <li style={{ marginBottom: "12px", fontSize: "18px", color: "white", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                                <span style={{ marginRight: "8px", color: "#ff4c60" }}>&gt;</span>
                                Refund/Cancellation
                            </li>
                            <li style={{ marginBottom: "12px", fontSize: "18px", color: "white", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                                <span style={{ marginRight: "8px", color: "#ff4c60" }}>&gt;</span>
                                Holidays
                            </li>
                        </ul>
                    </div>

                    {/* Second Useful Links Column */}
                    <div style={{ flex: "1", minWidth: "200px" }}>
                        <h3 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "10px", color: "white" }}>Useful Links</h3>
                        <div style={{ width: "60px", height: "3px", backgroundColor: "#ff4c60", marginBottom: "20px" }}></div>
                        <ul style={{ listStyle: "none", padding: 0 }}>
                            <li style={{ marginBottom: "12px", fontSize: "18px", color: "white", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                                <span style={{ marginRight: "8px", color: "#ff4c60" }}>&gt;</span>
                                Exhibition
                            </li>
                            <li style={{ marginBottom: "12px", fontSize: "18px", color: "white", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                                <span style={{ marginRight: "8px", color: "#ff4c60" }}>&gt;</span>
                                Blog
                            </li>
                            <li style={{ marginBottom: "12px", fontSize: "18px", color: "white", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                                <span style={{ marginRight: "8px", color: "#ff4c60" }}>&gt;</span>
                                Corporate Offerings
                            </li>
                            <li style={{ marginBottom: "12px", fontSize: "18px", color: "white", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                                <span style={{ marginRight: "8px", color: "#ff4c60" }}>&gt;</span>
                                Venues
                            </li>
                            <li style={{ marginBottom: "12px", fontSize: "18px", color: "white", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                                <span style={{ marginRight: "8px", color: "#ff4c60" }}>&gt;</span>
                                Club Membership
                            </li>
                            <li style={{ marginBottom: "12px", fontSize: "18px", color: "white", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                                <span style={{ marginRight: "8px", color: "#ff4c60" }}>&gt;</span>
                                Referral program
                            </li>
                            <li style={{ marginBottom: "12px", fontSize: "18px", color: "white", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                                <span style={{ marginRight: "8px", color: "#ff4c60" }}>&gt;</span>
                                List Your Venue
                            </li>
                        </ul>
                    </div>

                    {/* Contact Us Column */}
                    <div style={{ flex: "1", minWidth: "200px" }}>
                        <h3 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "10px", color: "white" }}>Contact Us</h3>
                        <div style={{ width: "60px", height: "3px", backgroundColor: "#ff4c60", marginBottom: "20px" }}></div>
                        <ul style={{ listStyle: "none", padding: 0 }}>
                            <li style={{ marginBottom: "12px", fontSize: "18px", color: "white", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                                <span style={{ marginRight: "8px", color: "#ff4c60" }}>&gt;</span>
                                <span style={{ color: "white" }}>Phone: </span>
                                <span style={{ color: "#ff4c60" }}>+91 9773696123</span>
                            </li>
                            <li style={{ marginBottom: "12px", fontSize: "18px", color: "white", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                                <span style={{ marginRight: "8px", color: "#ff4c60" }}>&gt;</span>
                                <span style={{ color: "white" }}>Phone: </span>
                                <span style={{ color: "#ff4c60" }}>+91 8451901950</span>
                            </li>
                            <li style={{ marginBottom: "12px", fontSize: "18px", color: "white", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                                <span style={{ marginRight: "8px", color: "#ff4c60" }}>&gt;</span>
                                <span style={{ color: "white" }}>Email: </span>
                                <span style={{ color: "#ff4c60" }}>info@eventkepers.com</span>
                            </li>
                        </ul>
                        <div style={{ display: "flex", gap: "20px", fontSize: "24px", marginTop: "20px" }}>
                            <span style={{ color: "white", cursor: "pointer" }}><FaInstagram /></span>
                            <span style={{ color: "white", cursor: "pointer" }}><FaLinkedin /></span>
                            <span style={{ color: "white", cursor: "pointer" }}><FaEnvelope /></span>
                            <span style={{ color: "white", cursor: "pointer" }}><FaFacebook /></span>
                            <span style={{ color: "white", cursor: "pointer" }}><FaWhatsapp /></span>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ padding: "80px 40px", backgroundColor: "#f9fafb" }}>
                <h2 className="contact-sub-heading">Banquet Halls by City</h2>
                <div className="contact-divider" style={{ marginBottom: "50px" }}></div>

                <div style={{ backgroundColor: "black", padding: "30px", borderRadius: "10px", color: "white", lineHeight: "2", fontSize: "16px", textAlign: "center" }}>
                    New Delhi | Mumbai | Chandigarh | Bangalore | Gurugram | Bhubaneswar | Patna | Hyderabad | Chennai | Lucknow | Kanpur | Vishakhapatnam | Vijayawada | Ahmedabad | Aligarh | Amritsar | Agra | Bhopal | Bhuj | Coimbatore | Digha | Faridabad | Gandinagar | Goa | Guwahati | Gwalior | Hoshiarpur | Indore | Jabalpur | Jaipur | Jalandhar | Jhansi | Jodhpur | Kanchipuram | Kochi | Kota | Kozhikode | Ludhiana | Mathura | Meerut | Mussoorie | Mysore | Nagpur | Nashik | Panipat | Patiala | Punducherry | Raipur | Rajkot | Ranchi | Ratnagiri | Shimla | Shirdi | Surat | Siliguri | Varanasi | Vadodara | Udaipur | Ujjain
                </div>

                <div style={{ marginTop: "50px", fontSize: "16px", fontWeight: "bold", color: "#2c3e50", textAlign: "center" }}>
                    <p>© Copyright EventKepers| Rorideal Online Solution Pvt. Ltd. | All Rights Reserved</p>
                    <p>Designed by Sparkzont</p>
                </div>
            </div>
        </div>
    );
}