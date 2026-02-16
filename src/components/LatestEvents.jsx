import React from 'react';

// section separated into its own component 
const LatestEvents = () => (

    <section className = "main-containers">
        <h2>Latest Event</h2>
            <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Omnis animi laudantium eos atque sed debitis eum deleniti
                cumque saepe aut voluptatibus, dolores commodi corporis
                quibusdam numquam perferendis, molestias tenetur suscipit!
            </p>

            <img
                src="https://plus.unsplash.com/premium_photo-1709247069711-068d383b8497?q=80&w=2970&auto=format&fit=crop"
                style={{ width: "35%" }}
                alt="Kickball outing"
            />

            <img
                src="https://plus.unsplash.com/premium_photo-1661429511577-b165fc04718f?q=80&w=2971&auto=format&fit=crop"
                style={{ width: "35%" }}
                alt="Happy Hour"
            />
    </section>


); 

export default LatestEvents;