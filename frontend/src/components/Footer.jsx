import React from 'react'

function Footer(){
    return(
        <footer style = {styles.footer}>
            <p>2026 Fakestore. All rights reserved</p>
        </footer>
    )
}
const styles = {
    footer : {
        textAlign : "center",
        padding : "20px",
        background : "pink",
        color : "#000000",
        height : "15vh"
    }
}
export default Footer