import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Home() {
    const navigate = useNavigate();
    const [selectedCity, setSelectedCity] = useState("");

    return (
        <div className="home">
            <div className="overlay">
                <h1 className="animated-heading">
                    {[
                        { text: "Reserve today.", class: "line-1" },
                        { text: "Celebrate tomorrow.", class: "line-2" },
                        { text: "Remember forever.", class: "line-3" }
                    ].map((line, lineIdx) => (
                        <span key={lineIdx} className={`line ${line.class}`}>
                            {line.text.split("").map((char, charIdx) => (
                                <span
                                    key={charIdx}
                                    className="dance-char"
                                    style={{ animationDelay: `${(lineIdx * 1) + (charIdx * 0.05)}s` }}
                                >
                                    {char === " " ? "\u00A0" : char}
                                </span>
                            ))}
                        </span>
                    ))}
                </h1>
                <p style={{ color: "white" }}>Book the Moment Catch the Vibe.</p>
                <button className="explore-btn" onClick={() => navigate("/about")}>Explore Events</button>

                <div className="search-bar-container">
                    <div className="search-field">
                        <select
                            className="search-select"
                            value={selectedCity}
                            onChange={(e) => setSelectedCity(e.target.value)}
                        >
                            <option value="">Select City</option>
                            <option value="mumbai">Mumbai</option>
                            <option value="hyderabad">Hyderabad</option>
                            <option value="patna">Patna</option>
                            <option value="kakinada">Kakinada</option>
                        </select>
                    </div>

                    <div className="search-field">
                        <select className="search-select">
                            <option value="">Select Vendor</option>
                            {selectedCity === "mumbai" ? (
                                <>
                                    <option value="decor">Decoration</option>
                                    <option value="photo">Photography</option>
                                </>
                            ) : (selectedCity === "patna" || selectedCity === "kakinada") ? (
                                <>
                                    <option value="catering">Catering</option>
                                    <option value="decor">Decoration</option>
                                </>
                            ) : (
                                <>
                                    <option value="venue">Venue</option>
                                    <option value="catering">Catering</option>
                                    <option value="decor">Decoration</option>
                                    <option value="photo">Photography</option>
                                </>
                            )}
                        </select>
                    </div>

                    <div className="search-field">
                        <select className="search-select">
                            <option value="">Select Occasion</option>
                            {selectedCity === "mumbai" ? (
                                <>
                                    <option value="wedding">Wedding</option>
                                    <option value="party">Party</option>
                                </>
                            ) : (selectedCity === "patna" || selectedCity === "kakinada") ? (
                                <>
                                    <option value="corporate">Corporate</option>
                                    <option value="exhibition">Exhibition</option>
                                </>
                            ) : (
                                <>
                                    <option value="wedding">Wedding</option>
                                    <option value="corporate">Corporate</option>
                                    <option value="party">Party</option>
                                    <option value="exhibition">Exhibition</option>
                                </>
                            )}
                        </select>
                    </div>

                    <button className="search-btn" onClick={() => navigate("/bookevent")}>
                        <i className="fas fa-search"></i> Search
                    </button>
                </div>
            </div>
        </div>
    );
}