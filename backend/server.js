import express from "express";
import pg from "pg";
import cors from "cors";
import dotenv from "dotenv";

const app = express();
const port = 3000;
dotenv.config();

console.log();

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
    .then(() => console.log("Connected to PostgreSQL"))
    .catch(err => console.log(err));

// app.get("/test", async (req, res) => {

//     try {
//         const response = await fetch(
//             "https://api.themoviedb.org/3/search/movie?query=Interstellar",
//             {
//                 headers: {
//                     Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`
//                 }
//             }
//         );

//         const data = await response.json();

//         console.log(data.results[0]);

//         res.send("Success");
//     } catch (err) {
//         console.error(err);
//         console.error(err.cause);   // <-- important
//         res.status(500).send("Error");
//     }
// });

app.get("/search", async (req,res)=>{
    const {query} = req.query;
    try{
        const response = await fetch(`https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}`,{
            headers:{
                Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`
            }
        });

        if(!response.ok){
            return res.status(response.status).json({
                message: "TMDb failed to respond"
            })
        }

        const data = await response.json();
        res.json(data.results);
        console.log(data.results);
        

    } catch(err){
        res.status(500).json({
            message: "Internal Server Error"
        });
        console.log(err);
    }
});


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
    const movie = req.body;
    
    try {
        await db.query("INSERT INTO movies (title,tmdb_id,overview,poster_path,release_date,vote_average) VALUES ($1,$2,$3,$4,$5,$6)",
            [movie.title, movie.id, movie.overview, movie.poster_path, movie.release_date, movie.vote_average]);

        res.status(201).json(movie);

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Something went wrong"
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