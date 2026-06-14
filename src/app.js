require("dotenv").config();

const express = require("express");
const sequelize = require("./config/db");

require("./models");

const app = express();

app.use(express.json());

sequelize.authenticate()
.then(() => {
  console.log("MySQL Connected");
  
  return sequelize.sync({ alter: true });
})
.then(() => {
  console.log("Database Synced");

  app.listen(process.env.PORT, () => {
    console.log(
      `Server running on port ${process.env.PORT}`
    );
  });
})
.catch(err => {
  console.error(err);
});