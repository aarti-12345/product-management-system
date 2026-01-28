import React from 'react'
import Subcategory from './subcategory';
import { Routes, Route } from 'react-router-dom'
import New from './New';
import Category from './Category';
import InsertProduct from './InsertProduct';
import NewFetchdata from './NewFetchdata';
import Fetchdata from './fetchdata';
import Fetchdata2 from './Fetchdata2';


const App = () => {
  return (
    <Routes>
      <Route exact path="/" element={<Subcategory />} />
      <Route path="/n" element={<New />} />
      <Route path="/Category" element={<Category />} />
      <Route path="/insert" element={<InsertProduct />} />
      <Route path="/nn" element={<NewFetchdata />}/>
      <Route path="/f1" element={<Fetchdata />}/>
    <Route path="/fetch2" element={<Fetchdata2 />}/>
    </Routes>
  )
}

export default App
