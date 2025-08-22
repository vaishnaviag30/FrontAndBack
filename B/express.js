import express from "express";
import axios from "axios";
import cors from "cors";

const app1 = express();
app1.use(cors());

app1.get("/api/products", async (request, response) => {
  try {
    // axios.get returns an object where data contains the API response
    const fdata = await axios.get("https://fakestoreapi.com/products");
    const ofdata = fdata.data; // API data is inside .data  //axios itself return data variable 
    response.send(ofdata); // converting id to string for response
  } catch (error) {
    console.error("Error fetching data:", error.message);
    response.status(500).send("Error fetching data");
  }
});
const PORT = 3000;
app1.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});