/*function UserCard({name, age, role}) {
    return (
        <div className="card">
            <h2>{name}</h2>
            <p>나이: {age}세</p>
            <p>역할: {role}</p>
        </div>
    );
}
export default UserCard */

import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <p>현재 카운트: {count}</p>
            <button onClick={()=> setCount(count+1)}>+1</button>
        </div>
    );
}
export default Counter;