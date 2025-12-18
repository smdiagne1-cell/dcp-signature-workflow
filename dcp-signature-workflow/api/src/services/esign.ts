
export type Provider = 'ADOBE' | 'DOCUSIGN' | 'NONE';

export function getProvider(): Provider {
  const p = (process.env.ESIGN_PROVIDER || 'NONE').toUpperCase();
  if (p === 'ADOBE' || p === 'DOCUSIGN') return p as Provider;
  return 'NONE';
}

export async function startSignature(bundleId: string) {
  const provider = getProvider();
  // TODO: appeler API Adobe/Docusign avec les fichiers de la liasse
  return { provider, status: 'REQUESTED', bundleId };
}
