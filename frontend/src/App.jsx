// import { useState } from "react";
// import axios from "axios";

// function App() {
//   const [formData, setFormData] = useState({
//     pregnancies: "",
//     glucose: "",
//     bloodPressure: "",
//     skinThickness: "",
//     insulin: "",
//     bmi: "",
//     diabetesPedigreeFunction: "",
//     age: "",
//   });

//   const [result, setResult] = useState("");

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };
// const handleSubmit = async (e) => {
//     e.preventDefault();

//     const response = await axios.post(
//       "http://localhost:5000/predict",
//       formData
//     );

//     setResult(response.data.result);
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Diabetes Prediction System</h1>

//       <form onSubmit={handleSubmit}>
//         <input type="number" name="pregnancies" placeholder="Pregnancies" onChange={handleChange} />
//         <br /><br />
//          <input type="number" name="glucose" placeholder="Glucose" onChange={handleChange} />
//         <br /><br />

//         <input type="number" name="bloodPressure" placeholder="Blood Pressure" onChange={handleChange} />
//         <br /><br />

//         <input type="number" name="skinThickness" placeholder="Skin Thickness" onChange={handleChange} />
//         <br /><br />

//         <input type="number" name="insulin" placeholder="Insulin" onChange={handleChange} />
//         <br /><br />

//         <input type="number" name="bmi" placeholder="BMI" onChange={handleChange} />
//         <br /><br />
//                 <input
//           type="number"
//           step="0.01"
//           name="diabetesPedigreeFunction"
//           placeholder="Diabetes Pedigree Function"
//           onChange={handleChange}
//         />
//         <br /><br />

//         <input type="number" name="age" placeholder="Age" onChange={handleChange} />
//         <br /><br />

//         <button type="submit">Predict</button>
//       </form>

//       <h2>{result}</h2>
//     </div>
//   );
// }

// export default App;


import { useState } from "react";
import axios from "axios";

function App() {
  const [formData, setFormData] = useState({
    pregnancies: "",
    glucose: "",
    bloodPressure: "",
    skinThickness: "",
    insulin: "",
    bmi: "",
    diabetesPedigreeFunction: "",
    age: "",
  });

  const [result, setResult] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/predict",
        formData
      );

      setResult(response.data.result);
    } catch (error) {
      console.log(error);
      setResult("Something went wrong");
    }
  };

  return (
    <div className="container">
      <h1>🩺 Diabetes Prediction</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="number"
          name="pregnancies"
          placeholder="Pregnancies"
          onChange={handleChange}
        />

        <input
          type="number"
          name="glucose"
          placeholder="Glucose"
          onChange={handleChange}
        />

        <input
          type="number"
          name="bloodPressure"
          placeholder="Blood Pressure"
          onChange={handleChange}
        />

        <input
          type="number"
          name="skinThickness"
          placeholder="Skin Thickness"
          onChange={handleChange}
        />

        <input
          type="number"
          name="insulin"
          placeholder="Insulin"
          onChange={handleChange}
        />

        <input
          type="number"
          name="bmi"
          placeholder="BMI"
          onChange={handleChange}
        />

        <input
          type="number"
          step="0.01"
          name="diabetesPedigreeFunction"
          placeholder="Diabetes Pedigree Function"
          onChange={handleChange}
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          onChange={handleChange}
        />

        <button type="submit">
          Predict Now
        </button>

      </form>

      {result && (
        <div className="result">
          {result}
        </div>
      )}
    </div>
  );
}

export default App;