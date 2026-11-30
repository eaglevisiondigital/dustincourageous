// Read-only check for the isolated Store runtime. Never prints the catalog or any key.
const [expectedRevision, expectedMode = 'sandbox', ...extra] = process.argv.slice(2);
const modes = ['sandbox', 'sandbox_unavailable'];
if (!/^[0-9a-f]{40}$/.test(expectedRevision ?? '') || !modes.includes(expectedMode) || extra.length) {
  console.error('Usage: node scripts/store-sandbox-preflight.mjs <full git SHA> [sandbox|sandbox_unavailable]');
  process.exit(2);
}

const origin = 'http://127.0.0.1:48893';
const request = { redirect: 'error', signal: AbortSignal.timeout(5000) };

try {
  const [revisionResponse, catalogResponse] = await Promise.all([
    fetch(`${origin}/store-preview/revision.json`, request),
    fetch(`${origin}/api/store-preview`, request),
  ]);
  if (revisionResponse.status !== 200 || catalogResponse.status !== 200) {
    console.error(`Sandbox preflight HTTP status revision=${revisionResponse.status} catalog=${catalogResponse.status}`);
    process.exit(1);
  }

  const { commit } = await revisionResponse.json();
  const { payment } = await catalogResponse.json();
  const wantsPublicField = expectedMode === 'sandbox';
  const fields = wantsPublicField ? 'live,mode,tokenizationKey' : 'live,mode';
  const publicFieldPresent = typeof payment?.tokenizationKey === 'string' && payment.tokenizationKey.length > 0;
  if (commit !== expectedRevision || payment?.mode !== expectedMode || payment.live !== false ||
      Object.keys(payment).sort().join(',') !== fields || publicFieldPresent !== wantsPublicField) {
    console.error('Sandbox preflight rejected the revision, gate, or payment field set.');
    process.exit(1);
  }

  console.log(`Sandbox preflight: loopback; HTTP 200; revision=${expectedRevision}; payment.mode=${expectedMode}; payment.live=false; public component field=${publicFieldPresent ? 'PRESENT' : 'ABSENT'}; no POST or provider calls`);
} catch {
  console.error('Sandbox preflight could not read the local revision and catalog.');
  process.exit(1);
}
