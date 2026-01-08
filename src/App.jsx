import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Accordion from './Accordion/accordion'
import Resize from './UseEffect/resize'

function App() {
    const accordionItem=[
        {
            title:"Accordiion 1",
            content:"this is the content of accordion 1"
        },
        {
          title:"Accordion 2",
            content:"this is the content of accordion 2"   
        },
        {
          title:"Accordion 3",
            content:"this is the content of accordion 3"   
        }
    ];
  return(
    <div>
        <Accordion items={accordionItem} />

        <Resize/>
    </div>
    
    );
   
  }

export default App;
