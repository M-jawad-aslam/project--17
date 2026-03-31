const express = require("express");
const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true })); // for forms

// shared sample data
const site = {
  name: "❄️ ProSnow",
  phone: "+1 555 123 4567",
  email: "info@prosnow.com",
};

const services = [
  { title: "Residential Snow Plowing", desc: "Driveways, walkways, patios, and entry points cleared safely." },
  { title: "Commercial Snow Removal", desc: "Parking lots, retail, offices, and industrial properties." },
  { title: "Ice Control & Deicing", desc: "De-icing applications to reduce slip-and-fall hazards." },
  { title: "Preventative Salting", desc: "Pre-storm salting to limit ice formation before snowfall." },
];

const testimonials = [
  { client: "Anna Smith", text: "They cleared my driveway fast after a blizzard. Reliable and professional." },
  { client: "Robert Davis", text: "We use them for our office complex every winter—excellent service." },
  { client: "Mina Patel", text: "Great communication and fair pricing. Highly recommended." },
];

// pages
app.get("/", (req, res) => {
  res.render("index", {
    pageTitle: "Home",
    site,
    hero: {
      heading: "Fast, Reliable & Affordable Snow Removal Services",
      description:
        "Residential and commercial snow and ice management. Available 24/7 for winter emergencies.",
    },
    stats: [
      { count: "500+", label: "Happy Clients" },
      { count: "24/7", label: "Emergency Support" },
      { count: "99%", label: "Satisfaction Rate" },
      { count: "15+", label: "Years of Experience" },
    ],
    services,
    testimonials,
  });
});

app.get("/about", (req, res) => {
  res.render("about", { pageTitle: "About", site });
});

app.get("/services", (req, res) => {
  res.render("services", { pageTitle: "Services", site, services });
});

app.get("/testimonials", (req, res) => {
  res.render("testimonials", { pageTitle: "Testimonials", site, testimonials });
});

app.get("/contact", (req, res) => {
  res.render("contact", { pageTitle: "Contact", site, sent: false });
});

// contact form submit (demo only)
app.post("/contact", (req, res) => {
  // In real app: save to DB or send email
  // console.log(req.body);
  res.render("contact", { pageTitle: "Contact", site, sent: true });
});

app.get("/quote", (req, res) => {
  res.render("quote", { pageTitle: "Get a Quote", site, submitted: false });
});

// quote form submit (demo only)
app.post("/quote", (req, res) => {
  res.render("quote", { pageTitle: "Get a Quote", site, submitted: true });
});

app.listen(PORT, () => console.log(`Running: http://localhost:${PORT}`));
