const tiers = require('../shared/club-membership-tiers.json');
const usd = cents => '$' + (cents / 100).toFixed(2);
const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function renderMemberships() {
  const first = tiers.find(t => t.churchBand === 'first');
  const repeat = tiers.find(t => t.churchBand === 'repeat');
  return [
    '<dl class="club-prices">',
    ...tiers.map(t => '<div><dt>' + escape(t.option) + '<small>' + escape(t.terms) +
      '</small></dt><dd><strong>' + usd(t.cents) + '</strong> / month</dd></div>'),
    '</dl>',
    '<p>When enrollment opens, families can join on their own with a church tag. Churches can also cover kids. Add ' +
      usd(first.cents) + ' a month for up to ' + first.kids + ' kids or ' +
      usd(repeat.cents) + ' for up to ' + repeat.kids + '. Each additional group of ' +
      repeat.kids + ' or fewer costs ' + usd(repeat.cents) + ' a month.</p>'
  ].join('\n        ');
}
module.exports = {renderMemberships};
