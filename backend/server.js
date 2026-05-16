const express = require("express");
const cors = require("cors");
const { PythonShell } = require("python-shell");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/predict", async (req, res) => {
  const data = req.body;

  let options = {
    mode: "text",
    pythonOptions: ["-u"],
    args: [
      data.pregnancies,
      data.glucose,
      data.bloodPressure,
      data.skinThickness,
      data.insulin,
          data.bmi,
      data.diabetesPedigreeFunction,
      data.age,
    ],
  };

  PythonShell.run("predict.py", options)
    .then((result) => {
      res.json({ result: result[0] });
    })
    .catch((err) => {
      console.log(err);
      res.status(500).json({ error: "Prediction Failed" });
    });
});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});