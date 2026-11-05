const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.get('/', (req, res) => res.render('nexshield', { d: require('./data/content') }));
app.listen(PORT, () => console.log(`NexShield running on http://localhost:${PORT}`));
