import { useState } from "react";

export default function Counter(){
    const [count, setCount] = useState(0)

    const handleAdd = () => {
        const newCount = count + 1
        setCount(newCount)
    }
    const handleReduce = () => {
        // const newCount = count - 1
        // setCount(newCount)
        setCount(count-1)
    }


    return (
        <div style={{border: '2px solid yellow', marginBottom: '20px', backgroundColor: 'aqua' }
        }>
            <h3>Counter: {count}</h3>
            <button style={{margin:"20px", width: "100px"}} onClick={handleAdd}>Add</button>
            <button onClick={handleReduce}>Reduce</button>
        </div>
    )
}