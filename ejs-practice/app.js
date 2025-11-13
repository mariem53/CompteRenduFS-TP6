const express = require('express');
const app = express();

app.set('view engine', 'ejs');

app.use(express.static('public'));

 
app.get('/', (req, res) => {
    res.redirect('/profile');
});

 
app.get('/profile', (req, res) => {
    const user = {
        name: 'John Doe',
        age: 28,
        occupation: 'Software Engineer',
        hobbies: ['Coding', 'Gaming', 'Hiking']
    };
    res.render('profile', { user });
});

 
const PORT = 3001;
app.listen(PORT, () => console.log(`Serveur en cours d'exécution sur http://localhost:${PORT}`));
