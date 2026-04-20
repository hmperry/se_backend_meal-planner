// import express from "express";
// import cors from "cors";
// import fetch from "node-fetch";
// import dotenv from "dotenv";

// dotenv.config();

// const app = express();
// app.use(cors({ origin: "http://localhost:3000" })); // ✅ your Vite dev server
// app.use(express.json());

// const { PORT = 3001 } = process.env;

// // ✅ function to get access token
// const getAccessToken = async () => {
//   const credentials = Buffer.from(
//     `${process.env.FATSECRET_CLIENT_ID}:${process.env.FATSECRET_CLIENT_SECRET}`,
//   ).toString("base64");

//   const response = await fetch("https://oauth.fatsecret.com/connect/token", {
//     method: "POST",
//     headers: {
//       Authorization: `Basic ${credentials}`,
//       "Content-Type": "application/x-www-form-urlencoded",
//     },
//     body: "grant_type=client_credentials&scope=basic",
//   });

//   const data = await response.json();
//   return data.access_token;
// };

// // Get Recipes
// app.get("/api/recipes/search", async (req, res) => {
//   const { query, page = 0 } = req.query;
//   console.log("Backend received query:", query);
//   console.log(
//     "Full URL being fetched:",
//     `https://platform.fatsecret.com/rest/recipes/search/v3?format=json&page_number=${page}&search_expression=${encodeURIComponent(query)}`,
//   ); // ✅ see exact URL

//   try {
//     const token = await getAccessToken();

//     const response = await fetch(
//       `https://platform.fatsecret.com/rest/recipes/search/v3?format=json&page_number=${page}&search_expression=${encodeURIComponent(query)}`,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       },
//     );
//     const data = await response.json();
//     res.json(data);
//   } catch (err) {
//     console.error("search recipes error:", err);
//     res.status(500).json({ error: "Failed to search recipes" });
//   }
// });

// //Get Dinner meal types
// app.get("/api/recipes/dinner", async (req, res) => {
//   const { page = 0 } = req.query;
//   console.log("dinner route hit, page:", page);
//   try {
//     const token = await getAccessToken();
//     const response = await fetch(
//       `https://platform.fatsecret.com/rest/recipes/search/v3?format=json&page_number=${page}&recipe_types=main dish&search_expression=chicken, beef, steak, lamb, vegetable,`,
//       {
//         headers: { Authorization: `Bearer ${token}` },
//       },
//     );
//     const data = await response.json();
//     // console.log("dinner recipes:", JSON.stringify(data, null, 2));
//     res.json(data);
//   } catch (err) {
//     console.error("get dinners error:", err);
//     res.status(500).json({ error: "Failed to fetch dinner types" });
//   }
// });

// //Get Recipe Details
// app.get("/api/recipes/:id", async (req, res) => {
//   const { id } = req.params;
//   console.log("Backend received ID:", id);
//   console.log(
//     "Full URL being fetched:",
//     `https://platform.fatsecret.com/rest/recipe/v2?recipe_id=${id}&format=json`,
//   ); // ✅ see exact URL

//   try {
//     const token = await getAccessToken();
//     const response = await fetch(
//       `https://platform.fatsecret.com/rest/recipe/v2?recipe_id=${id}&format=json`,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       },
//     );
//     const data = await response.json();
//     console.log("Recipe details:", JSON.stringify(data, null, 2)); // ✅ check response shape
//     res.json(data);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Failed to fetch recipe details" });
//   }
// });

// app.listen(PORT, () => {
//   console.log(`App listening on port ${PORT}`);
// });

import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(
  cors({ origin: ["http://localhost:3000", "https://hmperry.github.io"] }),
);
app.use(express.json());

const { PORT = 3001 } = process.env;
const SPOONACULAR_API_KEY = process.env.SPOONACULAR_API_KEY;
const SPOONACULAR_BASE_URL = "https://api.spoonacular.com";

// Search Recipes
app.get("/api/recipes/search", async (req, res) => {
  const { query, page = 0 } = req.query;
  const offset = page * 10;
  console.log("Backend received query:", query);

  try {
    const response = await fetch(
      `${SPOONACULAR_BASE_URL}/recipes/complexSearch?query=${encodeURIComponent(query)}&number=10&offset=${offset}&addRecipeInformation=true&apiKey=${SPOONACULAR_API_KEY}`,
    );
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("search recipes error:", err);
    res.status(500).json({ error: "Failed to search recipes" });
  }
});

// Get Dinner Recipes
app.get("/api/recipes/dinner", async (req, res) => {
  const { page = 0 } = req.query;
  const offset = page * 10;
  console.log("dinner route hit, page:", page);
  console.log("API KEY:", process.env.SPOONACULAR_API_KEY);

  try {
    const response = await fetch(
      `${SPOONACULAR_BASE_URL}/recipes/complexSearch?number=10&type=main+course&sort=popularity&instructionsRequired=true&addRecipeInformation=true&apiKey=${SPOONACULAR_API_KEY}`,
    );
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("get dinners error:", err);
    res.status(500).json({ error: "Failed to fetch dinner recipes" });
  }
});

// Get Recipe Details
app.get("/api/recipes/:id", async (req, res) => {
  const { id } = req.params;
  console.log("Backend received ID:", id);

  try {
    const response = await fetch(
      `${SPOONACULAR_BASE_URL}/recipes/${id}/information?apiKey=${SPOONACULAR_API_KEY}`,
    );
    const data = await response.json();
    console.log("Recipe details:", JSON.stringify(data, null, 2));
    res.json(data);
  } catch (err) {
    console.error("get recipe details error:", err);
    res.status(500).json({ error: "Failed to fetch recipe details" });
  }
});

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});
