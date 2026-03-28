const express=require("express");
const app=express();
const port =3000;
app.use(express.json());
app.get("/",(req,res)=>{
    res.send(
        `<h1>Innovate Web Solutions</h1>
    <p>Welcome to our corporate website </p>
    <a href="/about">About</a> |
    <a href="/products">Products</a> |
    <a href="/contact">Contact</a>`
    )
})

app.get("/about", (req, res) => {
  res.send(`
    <h1>About Us</h1>
    <p>We provide modern web solutions for businesses.</p>
    <a href="/">Home</a>
  `);
});

app.get("/products", (req, res) => {
  res.send(`
    <h1>Our Products</h1>
    <ul>
      <li>Website Development</li>
      <li>E-commerce Solutions</li>
      <li>SEO Optimization</li>
    </ul>
    <a href="/">Home</a>
  `);
});

app.get("/contact", (req, res) => {
  res.send(`
    <h1>Contact Us</h1>
    <p>Email: info@innovate.com</p>
    <p>Phone: +123456789</p>
    <a href="/">Home</a>
  `);
});

app.listen(port, () => {
  console.log(`Server is running `);
});