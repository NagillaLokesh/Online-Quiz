const express =
  require("express");

const dotenv =
  require("dotenv");

const cors =
  require("cors");

const connectDB =
  require(
    "./config/db"
  );

dotenv.config();

connectDB();

const app =
  express();

app.use(
  cors()
);

app.use(
  express.json()
);


app.get(
  "/",
  (req, res) => {
    res.send(
      "Quiz Maker API Running..."
    );
  }
);

app.use(
  "/api/auth",
  require(
    "./routes/authRoutes"
  )
);

app.use(
  "/api/quizzes",
  require(
    "./routes/quizRoutes"
  )
);

app.use(
  "/api/results",
  require(
    "./routes/resultRoutes"
  )
);

app.use(
  "/api/admin",
  require(
    "./routes/adminRoutes"
  )
);

app.use(
  "/api/results",
  require(
    "./routes/resultRoutes"
  )
);

const PORT =
  process.env.PORT ||
  5000;

app.listen(
  PORT,
  () =>
    console.log(
      `Server running on port ${PORT}`
    )
);