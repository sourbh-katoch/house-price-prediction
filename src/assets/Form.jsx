import { useState } from 'react';
function Form(){
 const [formData, setFormData] = useState({
    location:"",
    BHK:"",
    area:"",
    bathrooms:""
  })

const handleChange = (event) => {
    event.preventDefault();
    console.log(event.target.value);
const {name,value} =event.target;
setFormData({...formData,[name]:value});

console.log(formData);
};



const handleSubmit = async(event) => {
    event.preventDefault();

    try{

const res = await fetch("https://jsonplaceholder.typicode.com/posts",
    {
        method:"POST",
        header:{
            "Content-Type" : "application.json"
        },
        body:JSON.stringify(formData)

    });
    const data = await res.json();
    console.log(data);





    }
    catch(error){console.log(error);}

}

    return(
<>
<form>
<label>Location</label>
<input type="text" name="location" placeholder="A block" onChange={handleChange} ></input>

<label>BHK</label>
<input type="number" name="BHK" placeholder="A block" ></input>

<label>area</label>
<input type="number" name="area" placeholder="A block" ></input>

<label>Bathrooms</label>
<input type="number" name="area" placeholder="A block" ></input>
<button type='submit' onSubmit={handleSubmit}> Estimate Price</button>
</form>
</>
    );
}
export default Form;