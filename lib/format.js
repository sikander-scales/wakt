export const t12 = (t) => {
  const [h, m] = String(t).split(':');
  const H = Number(h);
  return `${((H + 11) % 12) + 1}:${m} ${H >= 12 ? 'PM' : 'AM'}`;
};
export const LEVELS = { simple: 'Simple', bell: 'Bell', critical: 'Critical' };

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const shortDate = (key) => {
  const [y, m, d] = String(key).split('-').map(Number);
  if (!y) return String(key);
  const dt = new Date(y, m - 1, d);
  return `${DAYS[dt.getDay()]}, ${d} ${MONTHS[m - 1]}`;
};
