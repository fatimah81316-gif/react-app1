import { useState } from "react";
import React from "react";

    function num(){
    const[number,setNumber]=useState(0);

    function decrease(){
        setNumber(number-1);
    }
    function increase(){
        setNumber(number+1);
    }

    return(
        <>
        <button onClick={increase}
            disabled={number>9}
            >
                +</button>

        <button onClick={decrease}
             disabled={number<1}
             
             >
                -</button>

        <p>{number}</p>
        </>
    )
}
export default num;