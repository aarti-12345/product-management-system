import axios from 'axios';
import React, { useEffect, useState } from 'react'

function NewFetchdata() {
  const[mylist,setMylist]=useState([]);
  
useEffect(()=> {
  axios.get("http://localhost:8000")
  .then(res=>setMylist(res.data))
  // fetch("http://localhost:8000").then(res=>res.json()).then((res)=>setMylist(res))
},[]);
return(
  <div>
    <h1>fetch data</h1>
    {
      mylist.map((item,i)=>{
        return(

          <div key={i}>
          <h4>{item.name}</h4>
          <h4>{item.price}</h4>
          <h4>{item.qty}</h4>
        </div>
        )
      })
      
    }
  </div>
)
}


export default NewFetchdata 


