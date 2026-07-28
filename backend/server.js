import express from "express";
import pg from "pg";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import session from "express-session";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;


app.use(express.json());
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

app.set("trust proxy",1)
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie:{
            secure:true,
            sameSite:"none",
            maxAge: 1000 * 60 * 60 * 24
        }
    })
);

const db = new pg.Client({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

db.connect()
    .then(() => console.log("Connected to PostgreSQL"))
    .catch(err => console.log(err));

app.get("/auth/status", (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({
            loggedIn: false
        });
    }

    res.status(200).json({
        loggedIn: true,
        userId: req.session.userId
    });
});

app.post("/logout", async (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.log(err);

            return res.status(500).json({
                message: "Could not log out"
            });
        }

        res.status(200).json({
            message: "Logout successful"
        })
    })
});

app.post("/register", async (req, res) => {
    const { email, password, confirmPassword } = req.body;
    if (password !== confirmPassword) {
        return res.status(400).json({
            message: "Passwords do not match!"
        });
    }

    try {
        const result = await db.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );


        if (result.rows.length > 0) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await db.query(
            "INSERT INTO users (email,password_hash) VALUES($1,$2) RETURNING id,email",
            [email, hashedPassword]
        );

        return res.status(201).json({
            message: "Account created successfully",
            user: newUser.rows[0]
        });

    } catch (err) {
        console.log(err);

        res.status(500).json({
            message: "Something went wrong"
        });
    }
});

app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    try {
        const result = await db.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: "Your email or password is wrong"
            });
        }

        const { password_hash } = result.rows[0];

        const chk = await bcrypt.compare(password, password_hash);

        if (!chk) {
            return res.status(401).json({
                message: "Your email or password is wrong"
            });
        }

        req.session.userId = result.rows[0].id;

        return res.status(200).json({
            message: "Login successful"
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Something went wrong"
        });
    }
});

app.get("/search", async (req, res) => {
    const { query } = req.query;
    try {
        const response = await fetch(`https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}`, {
            headers: {
                Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`
            }
        });

        if (!response.ok) {
            return res.status(response.status).json({
                message: "TMDb failed to respond"
            })
        }

        const data = await response.json();
        res.json(data.results);
        console.log(data.results);


    } catch (err) {
        res.status(500).json({
            message: "Internal Server Error"
        });
        console.log(err);
    }
});


app.get("/movies", async (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({
            message: "You must be logged in"
        });
    }

    try {
        const result = await db.query("SELECT * FROM movies WHERE user_id=$1", [req.session.userId]);
        res.json(result.rows);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Database Error"
        });
    }
});


app.post("/movies", async (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({
            message: "You must be logged in"
        });
    }

    const movie = req.body;

    try {
        await db.query("INSERT INTO movies (title,tmdb_id,overview,poster_path,release_date,vote_average,user_id) VALUES ($1,$2,$3,$4,$5,$6,$7)",
            [movie.title, movie.id, movie.overview, movie.poster_path, movie.release_date, movie.vote_average, req.session.userId]);

        res.status(201).json(movie);

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Something went wrong"
        });

    }

});

app.delete("/movies/:id", async (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({
            message: "You must be logged in"
        });
    }

    const id = req.params.id;

    try {
        await db.query(
            "DELETE FROM movies WHERE id=$1 AND user_id=$2",
            [id, req.session.userId]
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