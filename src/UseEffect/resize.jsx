import { useEffect,useState } from "react";

function Resize(){
    const[resized,setResized]=useState(false);

    useEffect(()=>{
        const handleResize=()=>{
            setResized(true);
        };
        window.addEventListener("resize",handleResize);

        return()=>{
            window.removeEventListener("resize",handleResize);
        }
    },[]);
    return(
        <div>
            {resized && <p>event listener</p>}
        </div>
    );
}
export default Resize;