import React from "react";

function Events() {
    const events = [
        {
            id: 1,
            title: "Music Concert",
            image: "https://images.unsplash.com/photo-1506157786151-b8491531f063",
            price: 999,
        },
        {
            id: 2,
            title: "Tech Workshop",
            image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
            price: 1499,
        },
        {
            id: 3,
            title: "Business Conference",
            image: "https://images.unsplash.com/photo-1511578314322-379afb476865",
            price: 1999,
        },
    ];

    return (
        <div className="events-container">
            <h2>Upcoming Events</h2>
            <div className="card-grid">
                {events.map((event) => (
                    <div key={event.id} className="card">
                        <img src={event.image} alt={event.title} />
                        <h3>{event.title}</h3>
                        <p>Price: ₹{event.price}</p>
                        <button>Book Now</button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Events;