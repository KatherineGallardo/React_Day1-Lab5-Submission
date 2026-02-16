import React from 'react';

const Header = () => {
    //set equal to my name 
    const userName = 'Katherine';

    // what do you want the header function to do?
    return (
        <header>
            {/*In the header underline the username (defined above) in header using template literals*/}
            <h1>{`Welcome `}  <u id= "single-change"> {userName}</u>  {` to the CodeCraft Labs Intranet`}</h1>

            {/*Put links for navigation*/}
            <nav>
                <ul class = "menu">
                    <li><a href="index.html">Home</a></li>
                    <li><a href="emp_mgmt.html">Employee Management</a></li>
                </ul>
        </nav>
        </header>
    );
    
};

export default Header;
