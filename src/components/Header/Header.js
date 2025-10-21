import React from 'react';
import './Header.css';
import { useNavigate } from "react-router-dom"; // Keep the import at the top

function Header({ welcome }) {
    // Call the hook inside the component
    const navigate = useNavigate(); 

    return (
        <div className="header">
            <div className="header-title">{welcome} Saksham.dev</div>   
            <div class="logo-area"> 
            </div> 
            <div className="headerbuttons">
                {/* Add navigation for other buttons as well  */}
                <button onClick={() => navigate("/")}>Home</button>
                <button onClick={() => navigate("/projects")}>Projects</button> 
                <a href="/SakshamGuptaCV202509.pdf" download className="resume-button">
                    <button>Resume</button>
                    </a>
            </div>
        </div>
    );
}

export default Header;
