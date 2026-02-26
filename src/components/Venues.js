import { Link, useNavigate } from "react-router-dom";
import { FaInstagram, FaLinkedin, FaEnvelope, FaFacebook, FaWhatsapp } from "react-icons/fa";

export default function Venues() {
    const navigate = useNavigate();
    return (
        <div className="venue-wrapper">
            <div className="venue-header-section">
                <h1 className="venue-main-title">Venues</h1>
                <div style={{ width: "80px", height: "4px", backgroundColor: "red", margin: "0 auto 30px auto" }}></div>

                <p className="venue-description">
                    Explore the best venues and banquet halls for every occasion on Eventkepers.com. From intimate gatherings to grand celebrations, discover spaces with capacities ranging from 50 to 2000 guests. Whether you’re planning a wedding, corporate event, or special celebration, find detailed information on pricing, reviews, and more—all in one place.
                </p>

                {/* Search Filters Row */}
                <div style={{
                    display: "flex",
                    gap: "15px",
                    justifyContent: "center",
                    marginBottom: "60px",
                    flexWrap: "wrap",
                    backgroundColor: "#fff",
                    padding: "20px",
                    borderRadius: "10px",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.05)"
                }}>
                    <select style={{ padding: "12px 20px", fontSize: "16px", borderRadius: "5px", border: "1px solid #ddd", minWidth: "200px", outline: "none" }}>
                        <option value="">all cities</option>
                        <option value="mumbai">Mumbai</option>
                        <option value="hyderabad">Hyderabad</option>
                        <option value="delhi">Delhi</option>
                        <option value="bangalore">Bangalore</option>
                    </select>

                    <select style={{ padding: "12px 20px", fontSize: "16px", borderRadius: "5px", border: "1px solid #ddd", minWidth: "200px", outline: "none" }}>
                        <option value="">enter locality</option>
                        <option value="andheri">Andheri</option>
                        <option value="south-delhi">South Delhi</option>
                        <option value="whitefield">Whitefield</option>
                    </select>

                    <select style={{ padding: "12px 20px", fontSize: "16px", borderRadius: "5px", border: "1px solid #ddd", minWidth: "200px", outline: "none" }}>
                        <option value="">price range</option>
                        <option value="0-500">₹0 - ₹500</option>
                        <option value="500-1000">₹500 - ₹1000</option>
                        <option value="1000-2000">₹1000 - ₹2000</option>
                        <option value="2000+">₹2000+</option>
                    </select>

                    <select style={{ padding: "12px 20px", fontSize: "16px", borderRadius: "5px", border: "1px solid #ddd", minWidth: "150px", outline: "none" }}>
                        <option value="">guests</option>
                        <option value="0-100">0 - 100</option>
                        <option value="100-500">100 - 500</option>
                        <option value="500-1000">500 - 1000</option>
                        <option value="1000+">1000+</option>
                    </select>

                    <button style={{
                        padding: "12px 30px",
                        fontSize: "16px",
                        borderRadius: "5px",
                        border: "none",
                        backgroundColor: "red",
                        color: "white",
                        cursor: "pointer",
                        fontWeight: "bold",
                        transition: "background-color 0.3s ease"
                    }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#cc0000"}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "red"}
                        onClick={() => navigate("/bookevent")}
                    >
                        Apply
                    </button>

                </div>
            </div>

            {/* Featured Venues Section */}
            <div style={{ padding: "0 40px", maxWidth: "1200px", margin: "40px auto 80px auto" }}>
                <div style={{ display: "flex", gap: "30px", justifyContent: "space-between", flexWrap: "wrap" }}>
                    {[
                        {
                            city: "Hyderabad",
                            area: "Banjara Hills",
                            price: "₹1,200 - ₹2,500",
                            guests: "200 - 1500",
                            image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                            name: "Grand Imperial Ballroom"
                        },
                        {
                            city: "Mumbai",
                            area: "Juhu",
                            price: "₹2,500 - ₹5,000",
                            guests: "100 - 800",
                            image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                            name: "Seaside Ocean View"
                        },
                        {
                            city: "Bangalore",
                            area: "Indiranagar",
                            price: "₹900 - ₹1,800",
                            guests: "50 - 1000",
                            image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                            name: "The Urban Garden"
                        }
                    ].map((venue, index) => (
                        <div key={index} style={{
                            flex: "1",
                            minWidth: "300px",
                            backgroundColor: "white",
                            borderRadius: "15px",
                            overflow: "hidden",
                            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                            textAlign: "left",
                            transition: "transform 0.3s ease",
                            cursor: "pointer"
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-10px)"}
                            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
                        >
                            <img src={venue.image} alt={venue.name} style={{ width: "100%", height: "220px", objectFit: "cover" }} />
                            <div style={{ padding: "20px" }}>
                                <h3 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "10px", color: "#2c3e50" }}>{venue.name}</h3>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
                                    <span style={{ color: "#ff4c60", fontWeight: "bold" }}>{venue.city}</span>
                                    <span style={{ color: "#666", fontSize: "14px" }}>{venue.area}</span>
                                </div>

                                <div style={{ fontSize: "15px", color: "#555", marginBottom: "20px", borderTop: "1px solid #eee", paddingTop: "15px" }}>
                                    <p style={{ marginBottom: "8px" }}><strong>Price:</strong> {venue.price} per plate</p>
                                    <p style={{ marginBottom: "8px" }}><strong>Guests:</strong> {venue.guests} Guests</p>
                                </div>

                                <button style={{
                                    width: "100%",
                                    padding: "12px",
                                    backgroundColor: "red",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "8px",
                                    fontWeight: "bold",
                                    cursor: "pointer",
                                    fontSize: "16px"
                                }}
                                    onClick={() => navigate("/bookevent")}
                                >
                                    Apply
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Reusing the black/blue footer style for consistency */}
            <div style={{ marginTop: "100px", padding: "40px 20px", backgroundColor: "#2c3e50" }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "40px", maxWidth: "1200px", margin: "0 auto" }}>
                    <div style={{ flex: "1.5", minWidth: "300px", color: "white" }}>
                        <h2 style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "20px", color: "#ff4c60" }}>Eventora</h2>
                        <p style={{ fontSize: "18px", lineHeight: "1.8", marginBottom: "30px", textAlign: "justify" }}>
                            Discover seamless event planning with India's Largest Event Booking Portal. Explore a vast array of venues and services, ensuring a perfect match for your occasions. From weddings to corporate events, our platform simplifies the booking process, offering convenience and choice in one centralized hub.
                        </p>
                    </div>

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
                        </ul>
                    </div>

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
