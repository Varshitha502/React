import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import HelloWorld from './components/Helloworld'
import ProductCard from './components/ProductCard'
import {SayHello,SayHi} from './components/ComponentNew';


function App() {
  return(
  <>
    <h1>HelloWorld</h1>
   <ProductCard product="Mouse" price="120"/>
   <ProductCard product="Monitor" price="200"/>
   <ProductCard product="keyboard" price="700"/>
   <ProductCard product="speakers" price="1200"/>

    <SayHi/>
    <SayHello/>
   </>

   );
  
}

export default App;
