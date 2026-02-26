import { FaCog, FaFire, FaInstagram, FaLinkedin, FaEnvelope, FaFacebook, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function About() {
    return (
        <div className="about" style={{ padding: "20px", textAlign: "center" }}>
            <h2>About Our Events</h2>
            {/* Row 1 - Scrolling Left to Right (implemented as -50% in CSS) */}
            <div className="marquee-container">
                <div className="marquee-content">
                    {[1, 2].map((loop) => (
                        <div key={loop} className="marquee-group">
                            <img src="https://www.focuseventphotography.com/wp-content/uploads/2019/12/corporate-events-photographer-mirage-las-vegas.jpg" alt="Event 1" className="marquee-item" />
                            <img src="https://wallpapers.com/images/hd/corporate-event-1920-x-960-wallpaper-kxfymzln0ikz8pp7.jpg" alt="Event 2" className="marquee-item" />
                            <img src="https://cdn.slidesharecdn.com/ss_thumbnails/collegeeventmanagement-presentation-210413110429-thumbnail.jpg?width=640&height=640&fit=bounds" alt="Event 3" className="marquee-item" />
                            <img src="https://i.pinimg.com/736x/59/c9/ba/59c9ba6e694566d47c8a150937e4221e.jpg" alt="Event 4" className="marquee-item" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Row 2 - Scrolling Right to Left (reverse) */}
            <div className="marquee-container">
                <div className="marquee-content reverse">
                    {[1, 2].map((loop) => (
                        <div key={loop} className="marquee-group">
                            <img src="https://img.freepik.com/premium-vector/word-cloud-background-concept-event-management-marketing-planning-business-meeting-communication-development-target-commercial-goal-success-vector-illustration_616200-4027.jpg?w=2000" alt="Event 5" className="marquee-item" />
                            <img src="https://i.pinimg.com/originals/4b/59/4c/4b594c6bc9c7520771bac558e68ad07a.jpg" alt="Event 6" className="marquee-item" />
                            <img src="https://thumbs.dreamstime.com/z/stylish-advertising-background-exciting-event-stock-concepts-illustration-289000215.jpg" alt="Event 7" className="marquee-item" />
                            <img src="https://mir-s3-cdn-cf.behance.net/project_modules/1400/a9896d148901729.62de38e88b25f.jpg" alt="Event 8" className="marquee-item" />
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ marginTop: "40px", textAlign: "left", width: "100%", padding: "0 20px", boxSizing: "border-box" }}>
                <h3 style={{ fontWeight: "bold", fontSize: "30px" }}>Our goal is to make sure that each guest enjoys a fantastic event experience.</h3>
                <p style={{ marginBottom: "20px", fontSize: "20px" }}>EventKepers has established itself as India’s premier network for reliable venues, offering a seamless platform for finding the perfect setting for weddings, parties, and corporate events. Whether you're hosting an intimate gathering or a large-scale function, EventKepers provides access to a vast selection of top-tier properties, ensuring that every event is executed to perfection.</p>

                <h3 style={{ fontWeight: "bold", fontSize: "30px" }}>A Comprehensive Range of Properties</h3>
                <p style={{ marginBottom: "20px", fontSize: "20px" }}>EventKepers boasts a diverse portfolio of venues that cater to all kinds of events. From luxurious hotels and elegant banquet halls to trendy lounges and scenic lawns, the platform has something for every occasion. For those seeking a more relaxed, outdoor setting, the list includes expansive resorts with breathtaking views. Business clients are equally well-catered to, with a variety of seminar halls, conference halls, and corporate training centers available for professional gatherings.</p>

                <h3 style={{ fontWeight: "bold", fontSize: "30px" }}>Personalized Venue Recommendations</h3>
                <p style={{ marginBottom: "20px", fontSize: "20px" }}>One of the standout features of EventKepers is its ability to tailor recommendations based on user preferences. When users visit the portal, they input key information about their event, such as the number of guests, preferred location, type of event, and specific amenities they need. EventKepers’ intelligent system then uses this data to curate a personalized list of the most suitable venues. This not only saves users the hassle of manually filtering through countless options but also ensures they are presented with venues that align with their vision and requirements.</p>

                <h3 style={{ fontWeight: "bold", fontSize: "30px" }}>Virtual Tours and Real-Time Availability</h3>
                <p style={{ marginBottom: "20px", fontSize: "20px" }}>Event planning often involves visiting multiple venues, which can be both time-consuming and stressful. EventKepers addresses this challenge by offering virtual tours of all listed properties. This feature allows users to explore the layout, ambiance, and amenities of a venue from the comfort of their home, providing a detailed view that helps in making an informed decision without the need for physical visits. Furthermore, EventKepers takes convenience to the next level by providing real-time availability information for all venues. Once users find a venue they like, they can instantly check if it is available on their desired date. This feature eliminates the frustration of inquiring about dates only to find out that the venue is already booked.</p>

                <h3 style={{ fontWeight: "bold", fontSize: "30px" }}>Ensuring Quality and Reliability</h3>
                <p style={{ marginBottom: "20px", fontSize: "20px" }}>At the heart of EventKepers' success is its commitment to reliability and quality. All venues listed on the platform are carefully vetted to ensure they meet high standards of service. Whether it’s an exquisite wedding or a high-profile corporate event, users can trust that their chosen venue will provide exceptional service, ensuring that their event goes off without a hitch.</p>

                <h3 style={{ fontWeight: "bold", fontSize: "30px" }}>Streamlined Booking Process</h3>
                <p style={{ marginBottom: "20px", fontSize: "20px" }}>Booking a venue through EventKepers is a smooth and straightforward process. Once users have shortlisted their preferred options, they can directly communicate with the venue's management through the platform. EventKepers facilitates this process by offering an easy-to-use interface for inquiries, negotiations, and final bookings.</p>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", marginTop: "50px", gap: "20px" }}>
                <div style={{ flex: "1", minWidth: "250px", textAlign: "center", padding: "20px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)", borderRadius: "10px", background: "#fff" }}>
                    <FaCog size={50} color="#ff4c60" />
                    <h3 style={{ fontWeight: "bold", margin: "15px 0" }}>Establishing a Standard</h3>
                    <p>EventKepers assures a consistently excellent experience for all customers at every one of its venues.</p>
                </div>

                <div style={{ flex: "1", minWidth: "250px", textAlign: "center", padding: "20px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)", borderRadius: "10px", background: "#fff" }}>
                    <FaFire size={50} color="#ff4c60" />
                    <h3 style={{ fontWeight: "bold", margin: "15px 0" }}>Experienced Venue Managers</h3>
                    <p>Venue managers, vested with the ultimate authority to finalize deals, ensure that customers receive comprehensive information about venues all at once.</p>
                </div>

                <div style={{ flex: "1", minWidth: "250px", textAlign: "center", padding: "20px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)", borderRadius: "10px", background: "#fff" }}>
                    <FaFire size={50} color="#ff4c60" />
                    <h3 style={{ fontWeight: "bold", margin: "15px 0" }}>Powered by Technology</h3>
                    <p>We utilize advanced software to manage our venues, providing customers with real-time availability calendars and streamlined inquiry management. This enhances the efficiency of the entire booking process, ensuring a smooth experience without any hitches.</p>
                </div>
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
                    <div style={{ flex: "1", minWidth: "200px", textAlign: "left" }}>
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
                    <div style={{ flex: "1", minWidth: "200px", textAlign: "left" }}>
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
                    <div style={{ flex: "1", minWidth: "200px", textAlign: "left" }}>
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