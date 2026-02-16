import React from 'react';
import EventsList from './EventsList';
import CoreValues from './CoreValues';
import LatestEvents from './LatestEvents';

// arrow function that contains what should be in main 
const Main = () => {
    // define the data needed for the prop which is passed in the EventsList.jsx
    // define this OUTSIDE the return
    // creating array of objects holding dates and their event descriptions
    const events = [
    {date: 'Feb 7:', desc: 'Employee Hack-a-thon'}, 
    {date: 'Mar 7:', desc: 'Food Bank Volunteering'}, 
    {date: 'Apr 4:', desc: 'Company Retreat'}
]; 

    // what do you want the function to return
    return (
    <main>
        {/*Call section component*/}
        <CoreValues />
  
        {/* Pass the events array as a prop */}
        {/* NOTE TO SELF: A prop is information you pass into a component.  */}
        <EventsList events = {events}/>

        {/*Call section component*/}
        <LatestEvents />

    </main>
    );
};

export default Main;
