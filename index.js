import express from 'express'
import axios from "axios";

const app = express()

app.get('/', (req, res) => {
  res.render("index.ejs", { content: "API Response." });
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})