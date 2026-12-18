import express from "express";
import dotenv from "dotenv";
dotenv.config();

const port = process.env.PORT || 3000;
const app = express();
app.use(express.json());


app.get("/", (req, res) => {
  res.send("Application under development || CI/CD implemented successfully !");
});
app.get("/health", (req, res) => {
  res.send("Application Health is Good !");
});

app.listen(port, () => {
  console.log(`server running at port ${port}`);
});
