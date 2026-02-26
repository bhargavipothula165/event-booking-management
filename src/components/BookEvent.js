import React, { useState } from "react";

export default function BookEvent() {
    const [step, setStep] = useState(1);
    const [selection, setSelection] = useState({
        eventType: "",
        eventDate: "",
        investment_level: "",
        guest_capacity: "",
        eventTime: "",
        userName: "",
        userEmail: ""
    });

    const eventTypes = [
        { name: "Wedding" },
        { name: "Birthday Party", img: "https://images.unsplash.com/photo-1530103862676-fa8c9d3433b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" },
        { name: "Corporate Event" },
        { name: "Concerts", img: "https://images.unsplash.com/photo-1459749411177-042180ce673c?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" }
    ];

    const investments = [
        { name: "Economy", desc: "Budget-friendly options" },
        { name: "Standard", desc: "Balanced quality & cost" },
        { name: "Premium", desc: "High-end experience" },
        { name: "Luxury", desc: "The ultimate celebration" }
    ];

    const capacities = [
        { name: "Small", range: "Up to 50 guests" },
        { name: "Medium", range: "50-200 guests" },
        { name: "Large", range: "200-500 guests" },
        { name: "Grand", range: "500+ guests" }
    ];

    const timeSlots = ["Morning (9 AM - 1 PM)", "Afternoon (2 PM - 6 PM)", "Evening (7 PM - 11 PM)", "Full Day"];

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const handleSelect = (field, value) => {
        setSelection({ ...selection, [field]: value });
    };

    const handleConfirmBooking = async () => {
        try {
            const response = await fetch("http://localhost:5000/book-event", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: selection.userName,
                    email: selection.userEmail,
                    eventType: selection.eventType,
                    eventDate: selection.eventDate,
                    eventTime: selection.eventTime,
                    investment_level: selection.investment_level,
                    guest_capacity: selection.guest_capacity
                })
            });

            if (response.ok) {
                alert(`Booking Confirmed for ${selection.eventType} on ${selection.eventDate}!`);
                setStep(1);
                setSelection({
                    eventType: "",
                    eventDate: "",
                    investment_level: "",
                    guest_capacity: "",
                    eventTime: "",
                    userName: "",
                    userEmail: ""
                });
            } else {
                const errorData = await response.json().catch(() => null);
                const message = errorData ? `${errorData.message} (${errorData.code})` : "Unknown server error";
                alert(`Failed to save booking:\n${message}`);
            }
        } catch (error) {
            console.error("Error confirming booking:", error);
            alert("Connection error. Please make sure the backend is running.");
        }
    };

    return (
        <div className="booking-wizard-container">
            <h1 className="wizard-title">Event Availability Check</h1>

            <div className="step-indicator">
                <div className={`step-dot ${step >= 1 ? "active" : ""}`}></div>
                <div className={`step-dot ${step >= 2 ? "active" : ""}`}></div>
                <div className={`step-dot ${step >= 3 ? "active" : ""}`}></div>
                <div className={`step-dot ${step >= 4 ? "active" : ""}`}></div>
                <div className={`step-dot ${step >= 5 ? "active" : ""}`}></div>
            </div>

            <div className="wizard-card-container">
                {step === 1 && (
                    <div>
                        <p style={{ fontSize: "20px", marginBottom: "30px", fontWeight: "600" }}>Select your event type:</p>
                        <div className="event-type-grid">
                            {eventTypes.map((type) => (
                                <div
                                    key={type.name}
                                    className={`event-type-card ${selection.eventType === type.name ? "active" : ""}`}
                                    onClick={() => handleSelect("eventType", type.name)}
                                >
                                    {type.img && <img src={type.img} alt={type.name} />}
                                    <p>{type.name}</p>
                                </div>
                            ))}
                        </div>
                        <div className="wizard-navigation">
                            <button
                                className="wizard-btn wizard-btn-next"
                                disabled={!selection.eventType}
                                onClick={nextStep}
                            >Next</button>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div>
                        <p style={{ fontSize: "20px", marginBottom: "30px", fontWeight: "600" }}>When is the event?</p>
                        <div className="calendar-wrapper">
                            <input
                                type="date"
                                className="form-input form-input-full"
                                style={{ marginBottom: "20px", textAlign: "center", fontSize: "18px" }}
                                value={selection.eventDate}
                                onChange={(e) => handleSelect("eventDate", e.target.value)}
                            />
                            <div className="custom-calendar">
                                {/* Visual Mock of a Calendar */}
                                <p style={{ color: "#64748b", fontStyle: "italic" }}>Please select a date from the picker above to check availability.</p>
                            </div>
                        </div>
                        <div className="wizard-navigation">
                            <button className="wizard-btn wizard-btn-prev" onClick={prevStep}>Previous</button>
                            <button
                                className="wizard-btn wizard-btn-next"
                                disabled={!selection.eventDate}
                                onClick={nextStep}
                            >Next</button>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div>
                        <p style={{ fontSize: "20px", marginBottom: "30px", fontWeight: "600" }}>Select your Investment Level:</p>
                        <div className="event-type-grid">
                            {investments.map((inv) => (
                                <div
                                    key={inv.name}
                                    className={`event-type-card ${selection.investment_level === inv.name ? "active" : ""}`}
                                    onClick={() => handleSelect("investment_level", inv.name)}
                                >
                                    <h3 style={{ marginBottom: "10px", color: selection.investment_level === inv.name ? "#ff4c60" : "#334155" }}>{inv.name}</h3>
                                    <p style={{ fontSize: "14px", color: "#64748b" }}>{inv.desc}</p>
                                </div>
                            ))}
                        </div>
                        <div className="wizard-navigation">
                            <button className="wizard-btn wizard-btn-prev" onClick={prevStep}>Previous</button>
                            <button
                                className="wizard-btn wizard-btn-next"
                                disabled={!selection.investment_level}
                                onClick={nextStep}
                            >Next</button>
                        </div>
                    </div>
                )}

                {step === 4 && (
                    <div>
                        <p style={{ fontSize: "20px", marginBottom: "30px", fontWeight: "600" }}>Expected Guest Capacity:</p>
                        <div className="event-type-grid">
                            {capacities.map((cap) => (
                                <div
                                    key={cap.name}
                                    className={`event-type-card ${selection.guest_capacity === cap.name ? "active" : ""}`}
                                    onClick={() => handleSelect("guest_capacity", cap.name)}
                                >
                                    <h3 style={{ marginBottom: "10px", color: selection.guest_capacity === cap.name ? "#ff4c60" : "#334155" }}>{cap.name}</h3>
                                    <p style={{ fontSize: "14px", color: "#64748b" }}>{cap.range}</p>
                                </div>
                            ))}
                        </div>
                        <div className="wizard-navigation">
                            <button className="wizard-btn wizard-btn-prev" onClick={prevStep}>Previous</button>
                            <button
                                className="wizard-btn wizard-btn-next"
                                disabled={!selection.guest_capacity}
                                onClick={nextStep}
                            >Next</button>
                        </div>
                    </div>
                )}

                {step === 5 && (
                    <div>
                        <p style={{ fontSize: "20px", marginBottom: "30px", fontWeight: "600" }}>Finalize your Booking:</p>
                        <div className="time-grid">
                            {timeSlots.map((slot) => (
                                <div
                                    key={slot}
                                    className={`time-slot ${selection.eventTime === slot ? "active" : ""}`}
                                    onClick={() => handleSelect("eventTime", slot)}
                                >
                                    {slot}
                                </div>
                            ))}
                        </div>

                        <div className="user-details-form" style={{ marginTop: "30px" }}>
                            <p style={{ fontSize: "16px", marginBottom: "15px", fontWeight: "600" }}>Provide your contact details:</p>
                            <input
                                type="text"
                                placeholder="Your Full Name"
                                className="form-input form-input-full"
                                style={{ marginBottom: "15px", fontSize: "16px", padding: "12px" }}
                                value={selection.userName}
                                onChange={(e) => handleSelect("userName", e.target.value)}
                            />
                            <input
                                type="email"
                                placeholder="Your Email Address"
                                className="form-input form-input-full"
                                style={{ fontSize: "16px", padding: "12px" }}
                                value={selection.userEmail}
                                onChange={(e) => handleSelect("userEmail", e.target.value)}
                            />
                        </div>

                        <div className="wizard-navigation">
                            <button className="wizard-btn wizard-btn-prev" onClick={prevStep}>Previous</button>
                            <button
                                className="wizard-btn wizard-btn-next"
                                disabled={!selection.eventTime || !selection.userName || !selection.userEmail}
                                onClick={handleConfirmBooking}
                            >Confirm Booking</button>
                        </div>
                    </div>
                )}
            </div>


        </div>
    );
}
