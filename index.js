import { call, addr, API, KEY_URL, MemecoinApiError } from './lib/client.js';
import { usd, pct, num, short, ago, yes, table } from './lib/format.js';
export { API, KEY_URL, MemecoinApiError };
export const USAGE = 'Usage: pumpfun-dev-checker <mint> [--json]';

/** Who made the coin and their track record. */
export const creator = (mint, o = {}) => call('/v1/memecoin/token/' + addr(mint, 'mint') + '/creator', o);
/** Every buy and sell the creator made of this coin. */
export const creatorTrades = (mint, o = {}) => call('/v1/memecoin/token/' + addr(mint, 'mint') + '/creator-trades', o);
/** Both at once. */
export async function devCheck(mint, o = {}) { const [c, t] = await Promise.all([creator(mint, o), creatorTrades(mint, o)]); return { creator: c, trades: t }; }

export function view({ creator, trades }) {
  const c = creator ?? {};
  const t = trades ?? {};
  const rate = c.graduation_rate_pct == null ? '-' : c.graduation_rate_pct + '%';
  const sold = t.creator_sold && t.sold_pct_of_bought != null
    ? 'YES, ' + t.sold_pct_of_bought + '% of what they bought'
    : t.creator_sold ? 'YES' : yes(t.creator_sold);
  return [
    'Dev:        ' + (c.creator ?? '-') + (c.launchpad ? '  (' + c.launchpad + ')' : ''),
    'Track:      ' + (c.launches ?? '-') + ' coins launched, ' + (c.graduations ?? '-') + ' graduated (' + rate + ')',
    'This coin:  bought ' + num(t.bought_sol, 3) + ' SOL, sold ' + num(t.sold_sol, 3) + ' SOL',
    'Dev sold:   ' + sold,
    '',
    (t.trades || []).length ? table(t.trades, [['WHEN', (x) => x.at ? ago(x.at) + ' ago' : '-'], ['SIDE', (x) => x.side], ['SOL', (x) => num(x.sol, 3)], ['TOKENS', (x) => num(x.tokens, 0)]]) : 'No creator trades recorded for this coin.',
  ].join('\n');
}

export async function run(args) {
  if (!args._[0]) throw new Error(USAGE);
  const data = await devCheck(args._[0]);
  return { data, text: view(data) };
}
