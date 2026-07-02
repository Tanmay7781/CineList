import express from "express";
import pg from "pg";
import cors from "cors";

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());

const db = new pg.Client({
    user: "postgres",
    host: "localhost",
    database: "CineList",
    password: "E2324@2c488c",
    port: 5432
});

db.connect()
.then(()=>console.log("Connected to PostgreSQL"))
.catch(err=>console.log(err));

app.get("/movies", async (req, res) => {
    try {
        const result = await db.query("SELECT * FROM movies");
        res.json(result.rows);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Database Error"
        });
    }
});


app.post("/movies", async (req, res) => {
    const { title } = req.body;

    if(!title || title.trim()===""){
        return res.status(400).json({
            message: "Movie title required"
        });
    }

    try {
        await db.query(
            "INSERT INTO movies(title) VALUES($1)",
            [title]
        );

        res.status(201).json({
            message: "Movie Added"
        });
    } catch (err) {
        res.status(500).json({
            message: "Database Error"
        });
    }

});

app.delete("/movies/:id", async (req, res) => {
    const id = req.params.id;

    try {
        await db.query(
            "DELETE FROM movies WHERE id=$1",
            [id]
        );

        res.status(200).json({
            message: "Deleted"
        });
    } catch (err) {
        res.status(500).json({
            message: "Database Error"
        });
    }

});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});