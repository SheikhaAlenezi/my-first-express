import express from "express";

const app = express();
app.use(express.json());
interface Blog {
  title: string;
}
const blogs: Blog[] = [{ title: "express done" }];

//  localhost:8000/
app.get("/api/blogs", (req, res) => {
  res.json(blogs);
});
app.post("/api/blogs", (req, res) => {
  const blog = req.body;
  console.log(blog);
  blogs.push(blog);
  res.json(blog);
});
app.listen(8000, () => {
  console.log("my first express is running");
});
