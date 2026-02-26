import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaLinkedin, FaEnvelope, FaFacebook, FaWhatsapp } from "react-icons/fa";

export default function Gallery() {
    const categories = ["All", "Weddings", "Corporate", "Birthdays", "Concerts"];
    const [activeCategory, setActiveCategory] = useState("All");
    const [hoverIndex, setHoverIndex] = useState(null);

    const galleryImages = [
        { id: 1, category: "Weddings", url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", title: "Royal Wedding" },
        { id: 2, category: "Weddings", url: "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", title: "Garden Ceremony" },
        { id: 3, category: "Corporate", url: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", title: "Tech Summit 2024" },
        { id: 4, category: "Corporate", url: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", title: "Business Awards" },
        { id: 5, category: "Birthdays", url: "https://images.unsplash.com/photo-1530103862676-fa8c9d3433b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", title: "1st Birthday Bash" },
        { id: 6, category: "Birthdays", url: "https://images.unsplash.com/photo-1513151233558-d860c5398176?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", title: "Sweet Sixteen" },
        { id: 7, category: "Concerts", url: "https://images.unsplash.com/photo-1459749411177-042180ce673c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", title: "Rock Night" },
        { id: 8, category: "Concerts", url: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", title: "Jazz Festival" },
        { id: 9, category: "Weddings", url: "https://images.unsplash.com/photo-1519225495045-3b12972d8a04?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", title: "Elegant Reception" },
    ];

    const filteredImages = activeCategory === "All"
        ? galleryImages
        : galleryImages.filter(img => img.category === activeCategory);

    return (
        <div className="gallery-page-container">
            <div style={{ textAlign: "center", padding: "0 20px", maxWidth: "1200px", margin: "0 auto" }}>
                <h1 style={{ fontSize: "60px", fontWeight: "bold", marginBottom: "20px", color: "#fff" }}>Our Event Gallery</h1>
                <p style={{ fontSize: "22px", color: "#ddd", marginBottom: "40px" }}>Explore some of our most memorable events.</p>

                {/* Filter Buttons */}
                <div style={{ display: "flex", justifyContent: "center", gap: "15px", flexWrap: "wrap", marginBottom: "60px" }}>
                    {categories.map((cat, index) => (
                        <button
                            key={cat}
                            onMouseEnter={() => setHoverIndex(index)}
                            onMouseLeave={() => setHoverIndex(null)}
                            onClick={() => setActiveCategory(cat)}
                            style={{
                                padding: "12px 30px",
                                borderRadius: "50px",
                                border: (activeCategory === cat || hoverIndex === index) ? "none" : "1px solid #ddd",
                                backgroundColor: (activeCategory === cat || hoverIndex === index) ? "#ff4c60" : "white",
                                color: (activeCategory === cat || hoverIndex === index) ? "white" : "#666",
                                fontSize: "16px",
                                fontWeight: "600",
                                cursor: "pointer",
                                transition: "all 0.3s ease",
                                boxShadow: (activeCategory === cat || hoverIndex === index) ? "0 4px 15px rgba(255, 76, 96, 0.3)" : "none"
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Image Grid */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
                    gap: "25px",
                    marginBottom: "100px"
                }}>
                    {filteredImages.map((img) => (
                        <div key={img.id} style={{
                            position: "relative",
                            overflow: "hidden",
                            borderRadius: "15px",
                            height: "300px",
                            boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
                            cursor: "pointer"
                        }}
                            className="gallery-item-container"
                        >
                            <img
                                src={img.url}
                                alt={img.title}
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    transition: "transform 0.5s ease"
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.1)"}
                                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                            />
                            <div style={{
                                position: "absolute",
                                bottom: 0,
                                left: 0,
                                right: 0,
                                padding: "20px",
                                background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
                                color: "white",
                                textAlign: "left"
                            }}>
                                <span style={{ backgroundColor: "#ff4c60", padding: "4px 10px", borderRadius: "4px", fontSize: "12px", textTransform: "uppercase", fontWeight: "bold", marginBottom: "8px", display: "inline-block" }}>
                                    {img.category}
                                </span>
                                <h4 style={{ margin: 0, fontSize: "18px" }}>{img.title}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer */}
            <div style={{ padding: "40px 20px", backgroundColor: "#2c3e50" }}>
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
                    New Delhi | Mumbai | Chandigarh | Noida | Bangalore | Gurugram | Bhubaneswar | Patna | Hyderabad | Chennai | Lucknow | Kanpur | Vishakhapatnam | Vijayawada | Ahmedabad | Aligarh | Amritsar | Agra | Bhopal | Bhuj | Coimbatore | Digha | Faridabad | Gandinagar | Goa | Guwahati | Gwalior | Hoshiarpur | Indore | Jabalpur | Jaipur | Jalandhar | Jhansi | Jodhpur | Kanchipuram | Kochi | Kota | Kozhikode | Ludhiana | Mathura | Meerut | Mussoorie | Mysore | Nagpur | Nashik | Panipat | Patiala | Punducherry | Raipur | Rajkot | Ranchi | Ratnagiri | Shimla | Shirdi | Surat | Siliguri | Varanasi | Vadodara | Udaipur | Ujjain
                </div>

                <div style={{ marginTop: "50px", fontSize: "16px", fontWeight: "bold", color: "#2c3e50", textAlign: "center" }}>
                    <p>© Copyright EventKepers| Rorideal Online Solution Pvt. Ltd. | All Rights Reserved</p>
                    <p>Designed by Sparkzont</p>
                </div>
            </div>
        </div>
    );
}
