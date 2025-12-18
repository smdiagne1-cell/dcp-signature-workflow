
import app from './server';
import { sequelize } from './models';

const port = process.env.API_PORT || 4000;

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    app.listen(port, () => console.log(`API démarrée sur port ${port}`));
  } catch (err) {
    console.error('Erreur démarrage API', err);
    process.exit(1);
  }
})();
