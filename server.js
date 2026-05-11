const express = require("express");
const app = express();

const foundersRoute = require("./routes/foundersRoute");
const postsRoute = require("./routes/postsRoute");

app.use(express.json());
app.use("/founders", foundersRoute);
app.use("/posts", postsRoute);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
