import { useCallback, useState } from "react";

function Counter(){
    const[count,setCount]=useState(0);

    const increment=useCallback(()=>{
        setCount(count+1);
    },[count]);


    return (
        <>
            <h2>{count }</h2>
            <button onClick={increment}>Increase</button>
        </>
    );
}
export default Counter;