import { useState } from 'react';

function MyButtonSum() {

const [count, setCount] = useState(0);

function handleClick() {

setCount(count + 1);

}

function handleClickR() {

setCount(count - 1);

}

function handleDecrement() {

setCount(count - 1);

}

return (

<>

<button className="btn btn-primary" onClick={handleClick}>Sumar</button>

<button className="btn btn-primary" onClick={handleClickR}>Restar</button>

<button className="btn btn-primary" onClick={handleDecrement}>Decrementar</button>

<p>Valor: {count}</p>

</>

);

}

export default MyButtonSum;