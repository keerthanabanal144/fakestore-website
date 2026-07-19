import React from 'react';
import { Link } from 'react-router-dom';

function HeroSection(){
    return(
        <section style={styles.hero}>
            <div style={styles.overlay}>
                <h1 style={styles.heading}>
                    Welcome To Fakestore
                </h1>
                <p style = {styles.para}>Shop the Products</p>
                <Link to="/products" style = {styles.button}>Shop Now</Link>
            </div>
        </section>
    )
}
const styles = {
    hero : {
        backgroundImage : "url('https://content.jdmagicbox.com/comp/def_content/women-boutiques/shutterstock-589577570-women-boutiques-8-bt56s.jpg?clr=')",
        width: "100%",
        height : "85vh",
        backgroundRepeat : "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
        display : "flex",
        alignItems :"center",
        justifyContent : "center"
    },
    overlay :{
        width : "100%",
        height : "100%",
        display : "flex",
        justifyContent : "center",
        flexDirection : "column",
        alignItems : "center",
    },
    heading :{
        color : "#fff",
        fontSize : "4rem"
    },
    para : {
        color : "#fff",
        fontSize : "2.5rem",
        marginTop : "10px"
    },
button : {
    display : "inline-block",
    background : "#1a1a2e",
    marginTop : "20px",
    padding : "10px 25px",
    color : "#fff",
    textDecoration : "none",
    borderRadius : "50px"   
    }
}
export default HeroSection