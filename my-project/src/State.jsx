import { useState } from "react";
function State(){
   
 const [Fruit,setfruit]=useState("Apple");
 const handleFruit=()=>{
    setfruit("Banana")
 }
    return(
        <div>
            <h1>State in React js</h1>
            <h1>{Fruit}</h1>
            <button onClick={handleFruit}>Change Fruit Name</button>   
            
        </div>
    )
}

export default State