try {
  const response = await fetch('/api/store-preview');
  if (response.ok) {
    const { policy } = await response.json();
    if (typeof policy?.returns === 'string') document.getElementById('returns-policy').textContent = policy.returns;
  }
} catch {
  // Retain the policy insertion point if preview configuration is unavailable.
}
