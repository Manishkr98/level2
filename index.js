import express from "express";
import dotenv from "dotenv";
dotenv.config();

const port = process.env.PORT || 3000;
const app = express();
app.use(express.json());


app.get("/", (req, res) => {
  res.send("Application under development !");
});
app.get("/helth", (req, res) => {
  res.send("Application Helth is Good !");
});

app.listen(port, () => {
  console.log(`server running at port ${port}`);
});
