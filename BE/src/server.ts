import app from "./app";

const PORT = 8080;
console.log("<<=== 🚀 Starting server ===>>", 8080);
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
