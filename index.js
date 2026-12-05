const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.json({
    nombre: 'Kevin Emmanuel Salazar Monterroso',
    carnet: '202300669',
    cancion_favorita: 'PlayDate'
  });
});

app.listen(PORT, () => console.log(`API corriendo en http://localhost:${PORT}`));

