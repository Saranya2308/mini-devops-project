const express = require("express");
const routes = require("./routes");
const config = require("./config");

const app = express();

app.use(express.json());
app.use("/", routes);

app.listen(config.PORT, () => {
  console.log(`🚀 Server running on port ${config.PORT}`);
});
