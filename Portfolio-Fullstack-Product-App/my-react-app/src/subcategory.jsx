import React, { useState, useEffect } from 'react'
import Axios from 'axios'
// import axios from 'axios'
const Subcategory = () => {
    const [scategory, setcategory] = useState("")
    // const [description, setdescription] = useState()
    const [list, setList] = useState([])

    const [c, setc] = useState()
    function handlec(e) {
        setcategory(e.target.value)
    }

    // async function handlesubmit(e) {
    //     e.preventDefault()
    //     // const data = { category: category,description:description}
    //     const data = { scategory: scategory }
    //     try {
    //         // let response =  await Axios.post("http://localhost:8000/saveproducts", data)
    //         let response = await Axios.post("http://localhost:8000/savesubcat", data,
    //             {
    //                 headers: {
    //                     "Content-Type": "application/json"
    //                 }

    //             }
    //         )
    //         console.log("Response", response.data);
    //     }

    //     catch (err) {
    //         console.log(err);
    //     }
    // }
    async function handlesubmit(e) {
        e.preventDefault();

        if (!scategory || scategory.trim() === "") {
            alert("Please enter subcategory");
            return;
        }

        try {
            const data = {
                subcategory: scategory.trim()   // ✅ match MySQL column name
            };

            let response = await Axios.post(
                "http://localhost:8000/savesubcat",
                data,
                {
                    headers: { "Content-Type": "application/json" }
                }
            );

            console.log("Response", response.data);

            // optional: refresh list after save
            setList(prev => [...prev, data]);
            setcategory(""); // clear input
        } catch (err) {
            console.error("Error saving subcategory:", err);
        }
    }
    useEffect(() => {
        // fetch("http://localhost:8000/show").then(res => res.json()).then((res) => setList(res)
        fetch("http://localhost:8000/getsubcategories").then(res => res.json()).then((res) => setList(res)

        )
    }, [])
    // useEffect(() =>{
    //     axios.get("http://localhost:8000/show")
    //     .then((response) =>{
    //         setList(response.data)
    //     })
    // },[list])
    // console.log(list);
    function handledrop(e) {
        setc(e.target.value)

    }


    return (
        <>

            category
            <select value={c} onChange={handledrop}>

                <option value="">category</option>
                <option value="electronics">electronics</option>
                <option value="bed">bed</option>


            </select>


            <form onSubmit={handlesubmit}>

                subcategory Name <input type="text" value={scategory} name='category' onChange={handlec} />
                {/* description  <input type="text" value={description} name='description' onChange={handled} /> */}
                <button type="submit" >create</button>
            </form>
            <table border="1" >
                <thead>
                    <tr><th>Subcategory</th></tr>
                </thead>
                <tbody>
                    {list.map((item, index) => (
                        <tr key={index}>
                            <td>{item.subcategory}</td>
                            {/* <td>{item.description}</td> */}
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* <table border = "1">
                               <th>id</th> <th>Category</th>

                {list && 
                list.map((item)=>{
                    return <tr><th>{item.id}</th><th>{item.subcategory}</th></tr>
                })}
            </table> */}
        </>
    )
}

export default Subcategory 
