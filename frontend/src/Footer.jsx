import React from "react";

function Footer(){
    let date = new Date().getFullYear();
    return <div className="footer">
        <h1>Copyright {date}</h1>
    </div>;
}

export default Footer;