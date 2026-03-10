import { useCallback, useState } from "react";
import Child from "./Child";

function Parent()
{
    const[count,setCount]=useState(0);

    const handleClick=useCallback(()=>{  // add useCallback
        console.log("Button clicked");
    },[]);

    return (

        <>
        Parent Count : {count}

        <button onClick={()=>setCount(count+1)}>Increase Count</button>
            <br></br>
        <Child handleClick={handleClick} />
        </>
    );

}export default Parent;