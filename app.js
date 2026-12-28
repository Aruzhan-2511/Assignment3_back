const express = require("express");
const app = express();

const profileRoutes = require("./routes/profileRoutes");
const pool = require("./config/db");

app.use(express.json());
app.use("/api/profiles", profileRoutes);



app.use((req,res,next) => {
    const error = new Error("Route not found");
    error.status = 404;
    next(error);
});

app.use((err, req, res, next) => {
    if(err.code === "23505"){
        return res.status(409).json({
            message: "Email already exists"
        });
    }

    const status = err.status || 500;

    res.status(status).json({
        message: status === 500
            ? "Internal Server Error"
            : err.message
    });
});

async function startServer(){
    try{
        const result = await pool.query(
            "SELECT current_database() AS db"
        );

        if(result.rows[0].db !== "portfolio_db"){
            throw new Error("Wrong database");
        }

        console.log("Connected to database:", result.rows[0].db);

        app.listen(3000, () => {
            console.log("Server is running on http://localhost:3000");
        });
    }
    catch(error){
        console.error("Database connection failed");
        process.exit(1);
    }
}

startServer();