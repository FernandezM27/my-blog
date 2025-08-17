import express from "express";


const app = express();
const postsBlog = [];
const port = process.env.PORT || 3000;

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("index.ejs", {
        mainTitle: "Muay thai Blog",
        activePage: "home",
        posts: postsBlog
    });
});

app.get("/blog", (req, res) => {
    res.render("blog.ejs", {
        activePage: "blog"
    });
});

app.post("/blog", (req, res) => {
    postsBlog.push({
        name: req.body.name,
        date: dateFormatted(new Date()),
        title: req.body.title,
        message: req.body.message,
        
    });
    res.redirect("/");
});
function dateFormatted (date){
    let dateNewForm = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    return dateNewForm;
}
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
