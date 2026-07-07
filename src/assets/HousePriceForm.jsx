import { useState } from "react";

function HousePriceForm() {

  const [formData, setFormData] = useState({
    location: "",
    bhk: "",
    area: "",
    bathrooms: ""
  });

  const [response, setResponse] = useState(null);

  const handleChange = (event) => {
console.log("Event is ::::::::",event.target.name);
    const { name, value } = event.target;
    console.log(name);
    console.log(value);
    setFormData({
      ...formData,
      [name]: value
    });

  };

  const handleSubmit = async (event) => {

    event.preventDefault();

    console.log("Sending Data:", formData);

    try {

      const res = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(formData)
        }
      );

      const data = await res.json();

      console.log("Response Received:", data);

      setResponse(data);

      alert("Data Sent Successfully!");

    } catch (error) {

      console.log(error);

      alert("Error while sending data");

    }

  };

  return (

    <div className="container">

     <form onSubmit={handleSubmit}>

        <div className="grid">

          <div className="input-box">

            <label>LOCATION</label>

            <input
              type="text"
              name="location"
              placeholder="1st A block"
              value={formData.location}
              onChange={handleChange}
            />

          </div>

          <div className="input-box">

            <label>BHK</label>

            <input
              type="number"
              name="bhk"
              placeholder="Enter BHK"
              value={formData.bhk}
              onChange={handleChange}
            />

          </div>

          <div className="input-box">

            <label>AREA (sqft)</label>

            <input
              type="number"
              name="area"
              placeholder="Enter Area"
              value={formData.area}
              onChange={handleChange}
            />

          </div>

          <div className="input-box">

            <label>BATHROOMS</label>

            <input
              type="number"
              name="bathrooms"
              placeholder="Enter Bathrooms"
              value={formData.bathrooms}
              onChange={handleChange}
            />

          </div>

        </div>

        <button type="submit">
          ESTIMATE PRICE
        </button>

      </form>

      {response && (

        <div className="response">

          <h2>Response from Server</h2>

          <pre>
            {JSON.stringify(response, null, 2)}
          </pre>

        </div>

      )}

    </div>

  );

}

export default HousePriceForm;