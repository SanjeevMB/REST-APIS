const express = require('express');
const app = express();
const port = 3000;
const path = require('path');
const methodOverride = require('method-override');
app.use(methodOverride('_method'));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

let posts = [
    {
        userName: "john_deo",
        content: "I love coding!",
        likes: 10
    },
    {
        userName: "jane_smith",
        content: "JavaScript is awesome!",
        likes: 25
    },
    {
        userName: "alice_wonder",
        content: "Express makes server-side coding easy.",
        likes: 15
    },
    {
        userName: "bob_builder",
        content: "Node.js is great for building scalable applications.",
        likes: 30
    }
]

app.get('/', (req, res) => {
    res.render('index.ejs', { posts });
})

app.get('/posts/new', (req, res) => {
    res.render('new.ejs');
})

app.post('/posts', (req, res) => {
    // Logic to handle new post submission would go here
    let newPost = { userName, content, likes } = req.body;
    posts.push(newPost);
    res.redirect('/');
    console.log("New post added successfully");;
})

app.get('/posts/:userName', (req, res) => {
    let user = req.params.userName;
    let post = posts.find(p => p.userName === user);
    res.render('show.ejs', { post });
});

app.get('/posts/:userName/edit', (req, res) => {
    let user = req.params.userName;
    let post = posts.find(p => p.userName === user);
    res.render('edit.ejs', { post });
});

app.patch('/posts/:userName', (req, res) => {
    let user = req.params.userName;
    let post = posts.find(p => p.userName === user);
    let newContent = req.body.content;
    post.content = newContent;
    res.redirect('/');
});

app.delete('/posts/:userName', (req, res) => {
    let user = req.params.userName;
    posts = posts.filter(p => p.userName !== user);
    res.redirect('/');
})

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})