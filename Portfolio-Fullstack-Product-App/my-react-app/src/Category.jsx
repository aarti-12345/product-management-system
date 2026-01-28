import { useState } from "react"
import axios from "axios"
import { useEffect } from "react"

const Category = () => {
    const [category, setcategory] = useState()
        const [description, setdescription] = useState()
        const [list, setList] = useState([])
    
        function handlec(e) {
        setcategory(e.target.value)
    }
    function handled(e) {
        setdescription(e.target.value)
    }
    
       async function handlesubmit(e) {
                e.preventDefault()
                const data = { category: category, description: description}
    
                try{
                //   let response=  await axios.post("http://localhost:8000/save", data)
                  let response=  await axios.post("http://localhost:8000/savecat", data)
                  console.log("Response",response.data);

                }
                

                catch(err){
                    console.log(err);
                    
                }

            }
             useEffect(() => {
                    // fetch("http://localhost:8000/cat").then(res => res.json()).then((res) => setList(res)
                    fetch("http://localhost:8000/getcategories").then(res => res.json()).then((res) => setList(res)
                    )
            
                }, [list])
                // console.log(list);
                
  return (
    <div style={{border:"2px solid black",width:"1000px",height:"200px",margin:"3px"}}>
         <form onSubmit={handlesubmit}>
            category:     <input type="text" value={category} name='category' onChange={handlec} />
               description:   <input type="text" value={description} name='description' onChange={handled} />
                <button type="submit" >submit</button>
            </form>
                        <table>
                <thead>
                    <tr><th>categoryid</th>   <th>subcategory</th></tr>
                </thead>
                <tbody>
                   
                    {list.map((item, index) => (
                        <tr key={index}>
                            <td>{item.categoryName}</td>
                            <td>{item.categoryDescription}</td>
                        </tr>
                    ))}

                </tbody>
            </table>
    </div>
  )
}

export default Category