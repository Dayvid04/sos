import express from "express";
import "dotenv/config";
import sequelize from "./src/config/db.js";
import userRouter from "./src/routers/users.js";
import authRouter from "./src/routers/auth.js"

const app = express();
const PORT = process.env.PORT || 5000;

app.use(userRouter);
app.use(express.json());
app.use("/api", userRouter);
app.use("/api", authRouter);


sequelize.authenticate()
.then(() => sequelize.sync())
.then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
        console.log(`Your database is running🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥`);
        console.log(process.env.DB_USER);
    });
})
.catch((err) => {
    console.error("Unable to connect to the database:", err);
    process.exit(1);
});