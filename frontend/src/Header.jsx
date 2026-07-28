import React from "react";

function Header(props) {
    return <div className="header">
        <h1>CineList</h1>
        <button onClick={props.handleLogout} className="logout-btn">Logout</button>
    </div>;
}

export default Header;
