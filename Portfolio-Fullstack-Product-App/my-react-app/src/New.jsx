import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Axios from 'axios'

function New() {
  const [name, setName] = useState()
  const [price, setPrice] = useState()
  const [qty, setqty] = useState()
  const [mylist, setList] = useState([])
  const[mid,setMid]=useState()
  function handleName(e) {
    setName(e.target.value)
  }
  function handleprice(e) {
    setPrice(e.target.value)
  }
  function handleQty(e) {
    setqty(e.target.value)

  }
  function handlesubmit(e) {
    e.preventDefault()
    const data = { name: name, price: price, qty: qty }
    Axios.post("http://localhost:8000/saveproduct/", data).then(res => console.log(res.data))
  }
  useEffect(() => {
    fetch("http://localhost:8000").then(res => res.json()).then(res => setList(res))

},[mylist]);

  function ndelete(e) {
    let id = e.target.id
    const data = { id: id }
    Axios.post('http://localhost:8000/deleteproduct/', data).then(d => console.log(d)  
  )}             
  function pEdit(e) {
    let id = e.target.id;
    
    const data = mylist.filter((a)=> a.id == id);
    console.log(data)
    
      setName(data[0].name)
      setPrice(data[0].price)
      setqty(data[0].qty)
      setMid(id)  
  }
  function handleupdate(e) {
    var data = { "id": mid, "name": name, "price": price ,"qty":qty}
    console.log(data)
    Axios.post('http://localhost:8000/updateproduct/', data).then(d => console.log(d.data)
    )

  }
  // useEffect(()=>{
  //   const data={name:name, price:price, qnty:qnty}
  //   Axios.post("http://localhost:8000/saveproduct/",data).then(res=>console.log(res.data))
  // },[])

  return (
    <>
      <form onSubmit={handlesubmit}>


        <input type="text" value={name} name='name' onChange={handleName} />
        <input type="text" value={price} name='price' onChange={handleprice} />
        <input type="text" value={qty} name='qty' onChange={handleQty} />
        <input type="submit" />


      <button type="button" value="submit"  onClick={handleupdate}>update</button>
      </form>
      {

        <table>
          <thead>
            <tr><th>name</th>
              <th>price</th>
              <th>quantity</th>
            </tr>
          </thead>
          <tbody>
            <tr><th>{
              mylist.map((item, index) => (
                <tr key={index}><td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.price}</td>
                  <td>{item.qty}</td>
                  <td><button id={item.id} onClick={ndelete}>Delete</button></td>
                  <td><button id={item.id} onClick={pEdit}>Edit</button></td>
                </tr>
                  

              ))

            }
            </th></tr>


          </tbody>
        </table>



      }
    </>
  )
}

export default New
