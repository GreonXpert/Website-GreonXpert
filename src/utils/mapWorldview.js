// Shows Mapbox boundaries and labels as published for India. The light-v11 style
// hard-codes the US view in its layer filters, so swap it as soon as the style data
// arrives. The event repeats; once swapped there is nothing left to change.
//   <Map onStyleData={applyIndiaWorldview} ... />
const swap = (f) => {
  if (!Array.isArray(f)) return f;
  // ["match", ["get", "worldview"], ["all", "US"], true, false]
  if (f[0] === 'match' && Array.isArray(f[1]) && f[1][0] === 'get' && f[1][1] === 'worldview') {
    return f.map((x, i) => (i > 1 && Array.isArray(x) ? x.map((v) => (v === 'US' ? 'IN' : v)) : x));
  }
  return f.map(swap);
};

export function applyIndiaWorldview(e) {
  const map = e.target;
  const style = map.getStyle();
  if (!style || !style.layers) return;
  style.layers.forEach((l) => {
    if (l.filter && JSON.stringify(l.filter).includes('["get","worldview"],["all","US"]')) map.setFilter(l.id, swap(l.filter));
  });
}
