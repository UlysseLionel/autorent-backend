const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/autorent-saas', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connexion MongoDB réussie'))
.catch(err => console.log('❌ Erreur MongoDB:', err));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/vehicles', require('./routes/vehicles'));
app.use('/api/reservations', require('./routes/reservations'));
app.use('/api/agencies', require('./routes/agencies'));
app.use('/api/insurance', require('./routes/insurance'));
app.use('/api/maintenance', require('./routes/maintenance'));
app.use('/api/superadmin', require('./routes/superadmin'));

app.get('/', (req, res) => {
  res.send('<h1>🌍 AutoRent Manager SaaS - API Opérationnelle</h1>');
});

app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});