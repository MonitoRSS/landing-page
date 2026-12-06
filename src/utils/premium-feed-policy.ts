import policy from '../data/premium-feed-policy.json';

export { policy as premiumFeedPolicy };

export function formatPremiumRefreshLabel(seconds: number): string {
  if (seconds === 86400) return 'Every 24 hours';
  if (seconds === 3600) return 'Every hour';
  if (seconds > 0 && seconds % 86400 === 0) return `Every ${seconds / 86400} days`;
  if (seconds > 0 && seconds % 3600 === 0) return `Every ${seconds / 3600} hours`;
  if (seconds > 0 && seconds % 60 === 0) return `Every ${seconds / 60} minutes`;
  return `Every ${seconds} seconds`;
}
