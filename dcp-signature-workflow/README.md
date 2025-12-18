
# DCP Signature Workflow

Application web de **processus de signature et validation des liasses comptables** (Comptable → Chef comptable → CFO → CEO → Contrôle Interne), avec boucles de rejet et SLA (24h/48h/J+5).

## Fonctionnalités
- Upload de liasse (PDF/ZIP) et métadonnées (fournisseur, montant, PO/GRN SAP)
- Circuit d'approbation en 4 étapes + Contrôle Interne, rejets et commentaires
- Raccourci de rejet **Comptable → Contrôle Interne** (optionnel)
- Rappels & escalades (SLA paramétrables: 24h/48h/J+5)
- Intégrations e‑signature **Adobe Sign** / **DocuSign** (via feature flag)
- SSO **Azure AD** (OIDC), RBAC par rôles
- Piste d'audit complète

## Architecture
- **API**: Node.js (Express + TypeScript) & Sequelize (PostgreSQL)
- **UI**: React + Vite + TypeScript (Material UI)
- **DB**: PostgreSQL
- **Auth**: Azure AD (OIDC via MSAL / passport-openidconnect)

## Démarrage rapide

### 1) Clonage & variables d'environnement
```bash
# Cloner
git clone <votre-url-git> dcp-signature-workflow
cd dcp-signature-workflow

# Copier l'exemple d'environnement
cp .env.example .env
```

### 2) Lancer en local (Docker Compose)
```bash
docker compose up --build
```
Services:
- API: http://localhost:4000
- UI:  http://localhost:5173
- DB:  postgres:5432

### 3) Provision Azure AD (SSO)
Exécuter le script PowerShell:
```powershell
./scripts/azure-ad/app-registration.ps1
```
Puis reporter **CLIENT_ID**, **TENANT_ID**, **AUTHORITY**, **REDIRECT_URI** dans `.env` (API & UI).

### 4) Comptes & rôles
Créer vos utilisateurs via API ou import, et assigner les rôles:
- `COMPTABLE`
- `CHEF_COMPTABLE`
- `CFO`
- `CEO`
- `CONTROLE_INTERNE`

### 5) SLA par défaut
- Chef comptable: **24h**
- CFO: **24h**
- CEO: **24h**
- Transmission CI: **J+5**
- Corrections après rejet: **48h**

Modifiables via l'API `SLA` ou directement en base.

## Notes d'implantation
- Stockage des fichiers: par défaut local (uploads/) avec liens; adapter `storage.ts` pour Azure Blob ou SharePoint.
- eSignature: adapter `esign.ts` pour Adobe/Docusign, webhooks à brancher.
- SAP PO/GRN: champs référentiels (`sap_po`, `sap_grn`) pour cohérence avec process Finance.

## Sécurité & conformité
- SSO Azure AD, RBAC strict, logs audités.
- Chiffrement au repos recommandé (DB & blob). 
- Conserver les archives numériques et physiques selon la politique.

## Licence
MIT
