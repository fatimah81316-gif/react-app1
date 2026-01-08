import { useState } from "react";

export default function Accordion({item}){

    const [openIndex,setOpenIndex]=useState(null);

    const Acc=(index)=>{
        setOpenIndex(openIndex===index?null:index);
    };
    return(
        <div>{item.map((item,index)=>(
            <div key={index}>
                <button onClick={()=>Acc(index)}>{item.title}
                    <span 
                    className={`transform transition-transfoem ${
                    openIndex===index?"rotate-180":"rotate-0"}`}>
                        ↓ </span>
                </button>
                {openIndex===index &&(
                    <div>{item.content}</div>
                )}
       </div>
    ))}
    </div>
    );
}