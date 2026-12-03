import { useEffect, useState } from "react";

function EffectEx() {
    let [counter, setCounter] = useState(0);
    let [count, setCount] = useState(0);
    useEffect(() => {
        console.log("useEffect Calling .....")
    }, [counter])
    return (
        <>
            <h1>Counter with UseEffect : {counter}</h1>
            <button onClick={() => { setCounter(counter++); }}>Plus</button>
            <button onClick={() => { setCounter(counter--); }}>Minus</button>
            <hr />
            <h1>Count without UseEffect : {count}</h1>
            <button onClick={() => { setCount(count++); }}>Plus</button>
            <button onClick={() => { setCount(count--); }}>Minus</button>
        </>
    )
}

export default EffectEx;