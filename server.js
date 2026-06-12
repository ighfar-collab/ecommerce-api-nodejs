require("dotenv").config();

const app = require("./src/app");
const sequelize =
  require("./src/config/database");

const PORT =
  process.env.PORT || 3000;

sequelize
  .authenticate()
  .then(() => {
    console.log(
      "Database Connected"
    );

    return sequelize.sync();
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(
        `Server running on port ${PORT}`
      );
    });
  })
  .catch((err) => {
    console.error(err);
  });