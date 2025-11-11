import logo from './logo.svg';
import './App.css';
import { useEffect } from 'react';

function App() {
  const message = 'Hello, user! Welcome to our site.'
  useEffect(()=>{
    console.log('Welcome message displayed.')
  },[])
return(
  <div>
    <h2>{message}</h2>
  </div>
)
}

export default App;
