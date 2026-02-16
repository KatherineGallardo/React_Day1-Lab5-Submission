import React from 'react';
//Main Objective: Prop + use the map function to format the objects in the array through iteration

// EventsList receives "events" as a prop from its parent (Main)
const EventsList = ({events}) => (
    // since this is a section that will be put in between of others make sure to define it
    <section className = "main-containers">
         {/* Make sure to keep consistent with other headings for styling */}
        <h2>Upcoming Events</h2>
        <ul>
            {/* event: current object, index: position in the array */}
            {/* Make a bullet for each object in the events array, and bold only the date but not the description */}
            {events.map((event, index) => (
                <li key={index}>
                    <strong>{event.date}</strong> {event.desc}
                </li>
            ))}      
        </ul>


    </section>
);

export default EventsList;