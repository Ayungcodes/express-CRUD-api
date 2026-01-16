import express from "express";
import users from "./routes/users.js";
const port = process.env.PORT || 8080;

const app = express();

// body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
app.use("/api/users", users);

app.listen(port, () => console.log(`Server is up in port ${port}`));
