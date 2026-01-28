import axios from 'axios'
import React, { useEffect, useState } from 'react'

import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
function Fetchdata() {
    const [list, setList] = useState([])
    useEffect(() => {
        axios.get('http://localhost:8000/getpro')
            // fetch("http://localhost:8000").then(res=>res.json())
            // .then(res=>setList(res))
            .then(res => setList(res.data))
    }, [])
    return (
        <>
            <div className='flex flex-wrap gap-5 justify-center'>

                {
                    list.map((item, index) => (
                        // <div key={index}>
                        //     <h1>{item.productName}</h1>
                        //     <h2>{item.productCompany}</h2>
                        //     <h2>{item.productPrice}</h2>
                        //     <h2>{item.productPriceBeforeDiscount}</h2>
                        //     <h2>{item.productDescription}</h2>
                        //     <h2>{item.shippingCharge}</h2>
                        //     <h2>{item.productAvailability}</h2>
                        //     <h2>{item.postingDate}</h2>
                        //     <img src={`http://localhost:8000/${item.productImage1}`} alt="" />
                        //     <img src={`http://localhost:8000/${item.productImage2}`} alt="" />
                        //     <img src={`http://localhost:8000/${item.productImage3}`} alt="" />
                        // </div>




                        <Card key={index} className='shadow' style={{ width: '18rem' }}>
                            <Card.Img variant="top" src="holder.js/100px180" />
                            <Card.Body>
                                <Card.Title>Card Title</Card.Title>
                                <Card.Text>
                                   <h1>{item.category}</h1>
                                   {/* <h1>{item.subcategory}</h1> */}
                                   <h1>{item.productName}</h1>
                             <h2>{item.productCompany}</h2>
                            <h2>{item.productPrice}</h2>
                             <h2>{item.productPriceBeforeDiscount}</h2>
                             <h2>{item.productDescription}</h2>
                        <h2>{item.shippingCharge}</h2>
                            <h2>{item.productAvailability}</h2>
                             <h2>{item.postingDate}</h2>
                             <img src={`http://localhost:8000/${item.productImage1}`} alt="" />
                             <img src={`http://localhost:8000/${item.productImage2}`} alt="" />
                            <img src={`http://localhost:8000/${item.productImage3}`} alt="" />
                                </Card.Text>
                                <Card.Text>
                                    Some quick example text to build on the card title and make up the
                                    bulk of the card's content.
                                </Card.Text>
                                {/* <img src="" alt="" /> */}
                                <Button variant="primary">Add To Cart</Button>
                            </Card.Body>
                        </Card>
                    



                //                         category int 
                // subCategory int 
                // productName varchar(255) 
                // productCompany varchar(255) 
                // productPrice int 
                // productPriceBeforeDiscount int 
                // productDescription longtext 
                // productImage1 varchar(255) 
                // productImage2 varchar(255) 
                // productImage3 varchar(255) 
                // shippingCharge int 
                // productAvailability varchar(255) 
                // postingDate timestamp 
                // updationDate

                ))
                }
            </div>
        </>
    )
}
export default Fetchdata;
