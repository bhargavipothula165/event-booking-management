import React, { useState, useEffect } from "react";
import { FaTachometerAlt, FaCalendarAlt, FaPlus, FaEdit, FaTrash, FaCheckCircle, FaRupeeSign, FaHistory, FaSignOutAlt, FaEye, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function AdminPanel() {
    const [activeTab, setActiveTab] = useState("dashboard");
    const [events, setEvents] = useState([
        { id: 1, name: "Wedding Gala", date: "2024-06-15", price: "75000", capacity: "500", status: "Confirmed" },
        { id: 2, name: "Tech Conference", date: "2024-07-20", price: "120000", capacity: "1000", status: "Pending" },
        { id: 3, name: "Birthday Bash", date: "2024-05-30", price: "25000", capacity: "100", status: "Confirmed" }
    ]);
    const [bookings, setBookings] = useState([]);
    const [showModal, setShowModal] = useState("none"); // "none", "add", "view", "edit"
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [activityFeed, setActivityFeed] = useState([
        { type: "New booking made by John Doe", time: "2 mins ago", status: "success" },
        { type: "Event updated: Tech Conference", time: "3 hours ago", status: "warning" }
    ]);

    // Form State
    const [formData, setFormData] = useState({
        name: "",
        date: "",
        price: "",
        capacity: ""
    });

    const navigate = useNavigate();

    const fetchBookings = async () => {
        try {
            const response = await fetch("http://localhost:5000/bookings");
            if (response.ok) {
                const data = await response.json();
                setBookings(data);
            } else {
                const errorText = await response.text();
                console.error("Server returned error:", errorText);
            }
        } catch (error) {
            console.error("Error fetching bookings:", error);
        }
    };


    useEffect(() => {
        window.scrollTo(0, 0);
        console.log("Admin Dashboard v2.0 - Interactive Mode");
        fetchBookings();
    }, []);

    const stats = [
        { label: "Total Events", value: events.length, icon: <FaCalendarAlt />, color: "#4F46E5" }, // Indigo
        { label: "Total Bookings", value: bookings.length, icon: <FaCheckCircle />, color: "#64748B" }, // Slate
        {
            label: "Total Revenue",
            value: `₹${(
                events.reduce((acc, curr) => acc + Number(curr.price || 0), 0) +
                bookings.reduce((acc, curr) => acc + Number(curr.amount || 0), 0)
            ).toLocaleString()}`,
            icon: <FaRupeeSign />,
            color: "#FF4C60"
        }, // Coral
        { label: "Today's Bookings", value: bookings.filter(b => new Date(b.created_at).toDateString() === new Date().toDateString()).length, icon: <FaHistory />, color: "#64748B" } // Slate
    ];

    const handleAddEvent = (e) => {
        e.preventDefault();
        const newEvent = {
            id: Date.now(),
            ...formData,
            status: "Confirmed"
        };
        setEvents([newEvent, ...events]);
        setActivityFeed([
            { type: `New event created: ${formData.name}`, time: "Just now", status: "success" },
            ...activityFeed
        ]);
        setShowModal("none");
        setFormData({ name: "", date: "", price: "", capacity: "" });
    };

    const handleEditEvent = (e) => {
        e.preventDefault();
        setEvents(events.map(ev => ev.id === selectedEvent.id ? { ...ev, ...formData } : ev));
        setActivityFeed([
            { type: `Event updated: ${formData.name}`, time: "Just now", status: "warning" },
            ...activityFeed
        ]);
        setShowModal("none");
        setSelectedEvent(null);
        setFormData({ name: "", date: "", price: "", capacity: "" });
    };

    const openEditModal = (event) => {
        setSelectedEvent(event);
        setFormData({
            name: event.name,
            date: event.date,
            price: event.price,
            capacity: event.capacity
        });
        setShowModal("edit");
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this event?")) {
            const eventToDelete = events.find(e => e.id === id);
            setEvents(events.filter(e => e.id !== id));
            setActivityFeed([
                { type: `Event removed: ${eventToDelete?.name}`, time: "Just now", status: "warning" },
                ...activityFeed
            ]);
        }
    };

    const openViewModal = (event) => {
        setSelectedEvent(event);
        setShowModal("view");
    };

    return (
        <div className="admin-wrapper">
            {/* Sidebar */}
            <aside className="admin-sidebar">
                <div className="sidebar-header">
                    <h2 className="sidebar-logo">Event<span>ora</span> Admin</h2>
                </div>
                <nav className="sidebar-nav">
                    <div
                        className={`nav-item ${activeTab === "dashboard" ? "active" : ""}`}
                        onClick={() => setActiveTab("dashboard")}
                    >
                        <FaTachometerAlt className="nav-icon" /> Dashboard
                    </div>
                    <div
                        className={`nav-item ${activeTab === "manage" ? "active" : ""}`}
                        onClick={() => setActiveTab("manage")}
                    >
                        <FaCalendarAlt className="nav-icon" /> Manage Events
                    </div>
                    <div
                        className={`nav-item ${activeTab === "bookings" ? "active" : ""}`}
                        onClick={() => setActiveTab("bookings")}
                    >
                        <FaCheckCircle className="nav-icon" /> View Bookings
                    </div>
                </nav>
                <div className="sidebar-footer">
                    <div className="logout-btn" onClick={() => navigate("/admin")}>
                        <FaSignOutAlt /> Sign Out
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="admin-body">
                <header className="admin-topbar">
                    <div className="topbar-title">
                        <h1>
                            {activeTab === "dashboard" ? "Dashboard Overview" : "Event Management"}
                            <span style={{ fontSize: "12px", background: "#4F46E5", color: "white", padding: "2px 8px", borderRadius: "10px", marginLeft: "10px" }}>v2.0</span>
                        </h1>
                        <p>Welcome back, system administrator.</p>
                    </div>
                    <div className="topbar-user">
                        <div className="user-details">
                            <span className="user-name">Admin User</span>
                            <span className="user-role">Super Admin</span>
                        </div>
                        <div className="user-avatar">A</div>
                    </div>
                </header>

                <section className="admin-content-area">
                    {activeTab === "dashboard" && (
                        <div className="dashboard-layout animate-fade-in">
                            <div className="stats-grid">
                                {stats.map((stat, index) => (
                                    <div key={index} className="premium-stat-card" style={{ "--accent": stat.color }}>
                                        <div className="stat-card-inner">
                                            <div className="stat-icon-box">{stat.icon}</div>
                                            <div className="stat-data">
                                                <span className="stat-label">{stat.label}</span>
                                                <h3 className="stat-value">{stat.value}</h3>
                                            </div>
                                        </div>
                                        <div className="stat-progress">
                                            <div className="progress-bar" style={{ width: events.length > 0 ? "70%" : "0%" }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="dashboard-lower-grid">
                                <div className="activity-panel">
                                    <div className="panel-header">
                                        <h3>Recent Activity</h3>
                                        <span>Real-time updates</span>
                                    </div>
                                    <div className="activity-feed-list">
                                        {activityFeed.map((activity, idx) => (
                                            <div key={idx} className="activity-feed-item">
                                                <div className={`activity-status-dot ${activity.status}`}></div>
                                                <div className="activity-info">
                                                    <p>{activity.type}</p>
                                                    <span className="activity-time">{activity.time}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="actions-panel">
                                    <div className="panel-header">
                                        <h3>Quick Actions</h3>
                                    </div>
                                    <div className="action-button-grid">
                                        <button className="premium-btn primary" onClick={() => setShowModal("add")}>
                                            <FaPlus /> Add New Event
                                        </button>
                                        <button className="premium-btn outline" onClick={() => setActiveTab("bookings")}>
                                            <FaCheckCircle /> View Bookings
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "manage" && (
                        <div className="table-layout animate-fade-in">
                            <div className="table-header-box">
                                <div className="header-left">
                                    <h2>Active Events</h2>
                                    <p>{events.length} events currently in system</p>
                                </div>
                                <button className="add-event-action" onClick={() => setShowModal("add")}><FaPlus /> Create Event</button>
                            </div>

                            {events.length === 0 ? (
                                <div className="empty-state-box">
                                    <FaCalendarAlt className="empty-icon" />
                                    <h3>No Events Found</h3>
                                    <p>Your portfolio is empty. Start by adding your first event.</p>
                                    <button className="premium-btn primary" style={{ width: "auto", marginTop: "20px" }} onClick={() => setShowModal("add")}>
                                        <FaPlus /> Add Your First Event
                                    </button>
                                </div>
                            ) : (
                                <div className="premium-table-container">
                                    <table className="premium-table">
                                        <thead>
                                            <tr>
                                                <th>Event Name</th>
                                                <th>Date</th>
                                                <th>Investment</th>
                                                <th>Capacity</th>
                                                <th>Status</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {events.map(event => (
                                                <tr key={event.id}>
                                                    <td><span className="event-name-cell">{event.name}</span></td>
                                                    <td><div className="date-cell"><FaCalendarAlt /> {event.date}</div></td>
                                                    <td><span className="price-cell">₹{Number(event.price).toLocaleString()}</span></td>
                                                    <td><span className="capacity-badge">{event.capacity} seats</span></td>
                                                    <td><span className={`status-pill ${event.status.toLowerCase()}`}>{event.status}</span></td>
                                                    <td>
                                                        <div className="tool-icons">
                                                            <button className="tool-btn view" onClick={() => openViewModal(event)}><FaEye /></button>
                                                            <button className="tool-btn edit" onClick={() => openEditModal(event)}><FaEdit /></button>
                                                            <button className="tool-btn delete" onClick={() => handleDelete(event.id)}><FaTrash /></button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === "bookings" && (
                        <div className="table-layout animate-fade-in">
                            <div className="table-header-box">
                                <div className="header-left">
                                    <h2>System Bookings</h2>
                                    <p>{bookings.length} bookings total</p>
                                </div>
                            </div>

                            <div className="premium-table-container">
                                <table className="premium-table">
                                    <thead>
                                        <tr>
                                            <th>Booking ID</th>
                                            <th>Guest Name</th>
                                            <th>Email</th>
                                            <th>Event Type</th>
                                            <th>Investment</th>
                                            <th>Capacity</th>
                                            <th>Date & Time</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {bookings.map(booking => (
                                            <tr key={booking.id}>
                                                <td><span className="id-cell">#BKN-{booking.id}</span></td>
                                                <td><span className="user-name-cell">{booking.name}</span></td>
                                                <td><span className="email-cell">{booking.email}</span></td>
                                                <td><span className="event-name-cell">{booking.eventType}</span></td>
                                                <td><span className={`status-pill ${booking.investment_level?.toLowerCase() || 'pending'}`} style={{ background: '#f8fafc', color: '#1e293b' }}>{booking.investment_level || 'N/A'}</span></td>
                                                <td><span className="capacity-badge">{booking.guest_capacity || 'N/A'}</span></td>
                                                <td>
                                                    <div className="date-cell">
                                                        <FaCalendarAlt /> {booking.eventDate}
                                                        <span style={{ marginLeft: "10px", color: "#64748B" }}>{booking.eventTime}</span>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                </section>
            </main>

            {/* MODALS */}
            {showModal !== "none" && (
                <div className="modal-overlay" onClick={() => setShowModal("none")}>
                    <div className="modal-content animate-zoom-in" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{showModal === "add" ? "Create New Event" : "Event Details"}</h2>
                            <button className="close-modal" onClick={() => setShowModal("none")}><FaTimes /></button>
                        </div>

                        <div className="modal-body">
                            {showModal === "add" || showModal === "edit" ? (
                                <form onSubmit={showModal === "add" ? handleAddEvent : handleEditEvent} className="premium-form">
                                    <div className="form-group">
                                        <label>Event Name</label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="e.g. Grand Wedding Gala"
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Event Date</label>
                                            <input
                                                type="date"
                                                required
                                                value={formData.date}
                                                onChange={e => setFormData({ ...formData, date: e.target.value })}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Ticket Price (₹)</label>
                                            <input
                                                type="number"
                                                required
                                                placeholder="500"
                                                value={formData.price}
                                                onChange={e => setFormData({ ...formData, price: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label>Ticket Limit (Capacity)</label>
                                        <input
                                            type="number"
                                            required
                                            placeholder="200"
                                            value={formData.capacity}
                                            onChange={e => setFormData({ ...formData, capacity: e.target.value })}
                                        />
                                    </div>
                                    <button type="submit" className="premium-btn primary" style={{ marginTop: "20px" }}>
                                        {showModal === "add" ? <><FaPlus /> Confirm and Create</> : <><FaEdit /> Update Event Details</>}
                                    </button>
                                </form>
                            ) : (
                                <div className="event-details-view">
                                    <div className="detail-item">
                                        <span className="label">Event Portfolio</span>
                                        <h3 className="value">{selectedEvent?.name}</h3>
                                    </div>
                                    <div className="detail-grid">
                                        <div className="detail-item">
                                            <span className="label">Date</span>
                                            <p className="value">{selectedEvent?.date}</p>
                                        </div>
                                        <div className="detail-item">
                                            <span className="label">Investment</span>
                                            <p className="value">₹{Number(selectedEvent?.price).toLocaleString()}</p>
                                        </div>
                                        <div className="detail-item">
                                            <span className="label">Capacity</span>
                                            <p className="value">{selectedEvent?.capacity} Guests</p>
                                        </div>
                                        <div className="detail-item">
                                            <span className="label">Current Status</span>
                                            <p className={`value status-pill ${selectedEvent?.status.toLowerCase()}`}>{selectedEvent?.status}</p>
                                        </div>
                                    </div>
                                    <div className="detail-footer" style={{ marginTop: "30px", paddingTop: "20px", borderTop: "1px solid #eee" }}>
                                        <button className="premium-btn secondary" onClick={() => setShowModal("none")}>Close View</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
