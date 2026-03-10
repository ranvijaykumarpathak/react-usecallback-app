import React from "react";


const Child=React.memo(({hansleClick})=>{
    console.log("Child Rendered");

    return(
        <>
        Child Button
        </>
    );
});
export default Child;