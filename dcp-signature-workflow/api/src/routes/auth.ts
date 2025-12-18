
import { Router } from 'express';
import passport from 'passport';

const router = Router();

router.get('/login', passport.authenticate('oidc'));

router.get('/callback', passport.authenticate('oidc', { failureRedirect: '/auth/failure' }), (req, res) => {
  // En prod: établir session sécurisée/cookie
  res.json({ message: 'Authentifié via Azure AD' });
});

router.get('/failure', (req, res) => res.status(401).json({ message: 'Echec auth' }));

export default router;
