import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2>FakeStore</h2>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/products" style={styles.link}>Product</Link>
      </div>
    </nav>
  )
}


const styles={
    nav:{
        display: "flex",
        justifyContent:"space-between",
        background:"pink",
        alignItems:"center",
        padding: "15px 40px",
        color: "#000000",
    },
    links:{display: "flex",gap:"20px"},
    link:{color: "#000000",textDecoration: "none",fontWeight: "500"}
}
export default Navbar
