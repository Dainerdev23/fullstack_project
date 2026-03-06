import express from "express";
import cors from "cors";
import { pool } from "./config/db.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API movies running perfectly ");
});

app.listen(3000, () => {
  console.log("Server running on the port  3000");
});

app.get("/movies", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM movies");
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener películas" });
  }
});

app.post("/movies", async (req, res) => {
  const title = req.body.title;
  const year = req.body.year;
  const gender = req.body.gender;

  const query = "INSERT INTO movies (title, year, gender) VALUES (?, ?, ?)";

  const values = [title, year, gender];

  const result = await pool.query(query, values);

  res.json({
    message: "Movie created",
    movie: {
      title: title,
      year: year,
      gender: gender,
    },
  });
});

app.put("/movies/:id", async (req, res) => {
  const { id } = req.params;
  const { title, year, gender } = req.body;

  await pool.query("UPDATE movies SET title=?, year=?, gender=? WHERE id=?", [
    title,
    year,
    gender,
    id,
  ]);

  res.json({ message: "Actualizada", id });
});

app.delete("/movies/:id", async (req, res) => {
  const { id } = req.params;

  await pool.query("DELETE FROM movies WHERE id=?", [id]);

  res.json({ message: "Eliminada", id });
});
