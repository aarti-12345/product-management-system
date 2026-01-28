import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function Fetchdata2() {
    const [product, setProduct] = useState([])
    const [company, setCompany] = useState([])
    const [category, setcategory] = useState([])
    const [list, setList] = useState([])
    function handlepro(e) {
        setProduct(e.target.value)
    }

    function handlecom(e) {
        setCompany(e.target.value)
    }
    function handlecat(e) {
        setcategory(e.target.value)
    }

    useEffect(() => {
        axios.get("http://localhost:8000/getpro").then(res => setList(res.data))
    }, [])


    return (
        <div>
            {/* <input type="text" name="t1" value={product} onChange={handlepro} />
            <input type="text" name="t2" value={company} onChange={handlecom} />
            <input type="text" name="t3" value={category} onChange={handlecat} /> */}
            <table className='border-2'>
                <thead className='border-2'>
                    <tr className='border-2'>
                        <th className='border-2'>product</th><th className='border-2'>company</th><th className='border-2'>category</th><th className='border-2'>productPriceBeforeDiscount</th><th className='border-2'>productDescription</th><th className='border-2'>productImage1</th><th className='border-2'>productImage2</th><th className='border-2'>productImage3</th><th>shippingCharge</th><th>productAvailability</th>

                    </tr>
                    {

                        list.map((item, index) => {
                            return (

                                <tr className='border-2' key={index}>
                                    <td className='border-2'>{item.productName}</td>
                                    <td className='border-2'>{item.productCompany}</td><td>{item.productPrice}</td>
                                    <td className='border-2'>{item.productPriceBeforeDiscount}</td>
                                    <td className='border-2'>{item.productDescription}</td>
                                    <td className='border-2'><img src={`http://localhost:8000/${item.productImage1}`}   alt='pics' /></td>
                                    <td className='border-2'><img src={`http://localhost:8000/${item.productImage2}`}   alt='pics' /></td>
                                    <td className='border-2'><img src={`http://localhost:8000/${item.productImage3}`}   alt='pics' /></td>
                                    <td className='border-2'>{item.shippingCharge}</td>
                                    <td className='border-2'>{item.productAvailability} </td>
                                </tr>

                            )
                        })
                    }
                </thead>
            </table>
        </div>
    )
}
