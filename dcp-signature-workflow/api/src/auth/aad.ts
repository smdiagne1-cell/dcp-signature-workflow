
import passportOpenIdConnect from 'passport-openidconnect';

const Strategy = passportOpenIdConnect.Strategy as any;

export const oidcStrategy = new Strategy({
  issuer: process.env.AAD_AUTHORITY,
  authorizationURL: `${process.env.AAD_AUTHORITY}/oauth2/v2.0/authorize`,
  tokenURL: `${process.env.AAD_AUTHORITY}/oauth2/v2.0/token`,
  clientID: process.env.AAD_CLIENT_ID,
  clientSecret: process.env.AAD_CLIENT_SECRET,
  callbackURL: process.env.AAD_REDIRECT_URI_API,
  scope: 'openid profile email'
}, (issuer: string, sub: string, profile: any, jwtClaims: any, accessToken: string, refreshToken: string, params: any, done: Function) => {
  // Mappe le profil AAD vers notre user
  const user = {
    id: sub,
    display_name: profile?.displayName || profile?.name || 'Utilisateur',
    email: profile?.emails?.[0]?.value || profile?.email || '',
    aad_object_id: sub
  };
  return done(null, user);
});
