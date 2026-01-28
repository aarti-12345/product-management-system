import Axios from 'axios';
import React, { useState, useEffect } from 'react';

function InsertProduct() {
    const [list, setList] = useState([])
    const [sub, setSub] = useState([]);
    const [category, setcategory] = useState();
    const [subCategory, setSubCategory] = useState();
    const [productName, setproductName] = useState();
    const [productCompany, setproductCompany] = useState();
    const [Price, setPrice] = useState();
    const [Price2, setPrice2] = useState();
    const [description, setdescription] = useState();
    const [charge, setcharge] = useState();
    const [pAvailability, setpAvailability] = useState();
    const [img1, setImg1] = useState(null);
    const [img2, setImg2] = useState(null);
    const [img3, setImg3] = useState(null);

    // const [d, setd] = useState()
    function handlechange(e) {
        setcategory(e.target.value)
    }
    function handlechange2(e) {
        setSubCategory(e.target.value)
    }
    function h1(e) {
        setproductName(e.target.value)
    }

    function h2(e) {
        setproductCompany(e.target.value)
    }
    function h3(e) {
        setPrice(e.target.value)
    }
    function h4(e) {
        setPrice2(e.target.value)
    }
    function h5(e) {
        setdescription(e.target.value)
    }
    function h6(e) {
        setcharge(e.target.value)
    }
    function h7(e) {
        setpAvailability(e.target.value)
    }

    function handleImage1(e){
        setImg1(e.target.files[0])
    }

    function handleImage2(e){
        setImg2(e.target.files[0])
    }

    function handleImage3(e){
        setImg3(e.target.files[0])
    }
    async function handleSubmit(e) {
        e.preventDefault()
        const form = new FormData();
        form.append('category', category);
        form.append('subCategory', subCategory);
        form.append('productName', productName);
        form.append('productCompany', productCompany);
        form.append('description', description);
        form.append('Price', Price);
        form.append('Price2', Price2);
        form.append('charge', charge);
        form.append('productAvailability', pAvailability);

        form.append('img1', img1)
        form.append('img2', img2)
        form.append('img3', img3)


        try {
            let response = await Axios.post("http://localhost:8000/saveproduct", form, {
                headers:{'Content-Type': 'multipart/form-data'}
            })
            console.log("Response", response.data);
        }
        catch (err) {
            console.log(err);
        }
    }
    useEffect(() => {
        Axios.get('http://localhost:8000/getcategories').then(res => setList(res.data))
    }, []);

    useEffect(() => {
        Axios.get('http://localhost:8000/getsubcategories').then(res => setSub(res.data))
    }, []);

    

    //     function handlechange(e) {
    //         // setd(e.target.value)
    // let x = e.target.value
    //         let d = list.filter((y) => y.id === x)
    //         console.log(d);

    //     }

    //    function handlechange2 (e) {
    //         // setd(e.target.value)
    //         let x = e.target.value
    //         let d = list.filter((y) => y.id === x)
    //         console.log(d);

    //     }
    return (
        <div>
            <form onSubmit={handleSubmit} encType='multipart/form-data'>

                category <select value={category} name="category" onChange={handlechange}>
                    <option value="select category">Select Category</option>
                    {
                        list.map((item, index) => (
                            <option key={index} value={item.id}>{item.categoryName}</option>
                        ))
                    }

                </select>
                <br /><br />

                sub category <select name="subCategory" value={subCategory} onChange={handlechange2}>
                    <option value="select sub cat">select sub cat</option>
                    {
                        sub.map((item, index) => (
                            // <option key={index} value={item.id}>{item.subcategory}</option>
                            <option key={index} value={item.subcategory}>{item.subcategory}</option>
                        ))
                    }
                </select>

                <br /><br />
                productName <input type="text" value={productName} name="productName" onChange={h1} placeholder=" Enter Product Company Name" /><br /><br />
                productCompany <input type="text" value={productCompany} name="productCompany" onChange={h2} placeholder=" Enter Product Company Name" /><br /><br />

                Product Price Before Discount<input type="text" name='Price' value={Price} placeholder=" Enter Product price " onChange={h3} /><br /><br />
                Product Price After Discount selling price<input type="text" name='Price2' value={Price2} onChange={h4} placeholder=" Enter Product price " /><br /><br />
                Product description<input type="text" value={description} name="description" onChange={h5} placeholder=" Enter Product Company Name" /><br /><br />

                Product Shipping charge<input type="text" value={charge} onChange={h6} name="charge" placeholder=" Enter Product  Name" /> <br /><br />
                <br /><br />
                <select onChange={h7} value={pAvailability} name="productAvailability" id="productAvailability">
                    <option value="selected availability">select</option>
                    <option value="in stock">in stock</option>
                    <option value="not in stock">not in stock</option>
                </select>
                Product image1 <input type="file" name='img1' id='img1' placeholder="choose file" onChange={handleImage1} /><p No file chosen />
                Product image2 <input type="file" name='img2' id='img2' placeholder="choose file" onChange={handleImage2} /><p No file chosen />
                Product image3 <input type="file" name='img3' id='img3' placeholder="choose file" onChange={handleImage3}/><p No file chosen />

                <button type="Submit" >submit</button>
            </form>
        </div>
    )
}



export default InsertProduct