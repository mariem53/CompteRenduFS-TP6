const express = require('express');
const bodyParser = require('body-parser');
const app = express();

 
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

 
app.set('view engine', 'ejs');

 
app.use(express.static('public'));
 
let tasks = [
    { title: 'Faire le TP', completed: false },
    { title: 'Lire le cours', completed: true }
];

 

// Accueil
app.get('/', (req, res) => {
    const user = "Mariem";  
    res.render('index', { user });
});

// About
app.get('/about', (req, res) => {
    res.render('about', { info: "Je suis étudiant(e) en Génie Logiciel." });
});

// Contact
app.get('/contact', (req, res) => {
    res.render('contact', { email: "mariem@gmail.com" });
});

 
app.get('/tasks', (req, res) => {
    res.render('tasks', { tasks, total: tasks.length });
});

 
app.post('/tasks', (req, res) => {
    const title = req.body.title;
    if (!title || title.trim() === "") {
        return res.status(400).json({ error: "Le titre de la tâche est obligatoire." });
    }
    tasks.push({ title: title.trim(), completed: false });
    res.redirect('/tasks');
});

 
const PORT = 3002;
app.listen(PORT, () => console.log(`Serveur en cours d'exécution sur http://localhost:${PORT}`));
