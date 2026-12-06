export function transform(input) {
  const records = JSON.parse(input.replace(/^\uFEFF/, ''));
  if (!Array.isArray(records) || records.length === 0) {
    throw new Error('Expected a nonempty array of campaigns');
  }
  const lines = records.map((record, index) => {
    const { campaign, visits, conversions, spendMinor, currency } = record ?? {};
    if (typeof campaign !== 'string' || !campaign.trim() ||
        ![visits, conversions, spendMinor].every(value => Number.isSafeInteger(value) && value >= 0) ||
        conversions > visits || typeof currency !== 'string' || !/^[A-Z]{3}$/.test(currency)) {
      throw new Error('Invalid campaign at record ' + (index + 1));
    }
    const label = campaign.trim().replace(/\s+/g, ' ').replace(/[^\p{L}\p{N} ]/gu, char => '&#' + char.codePointAt(0) + ';');
    const rate = visits === 0 ? '—' : (100 * (conversions / visits)).toFixed(2) + '%';
    const cpa = conversions === 0 ? '—' : (spendMinor / conversions).toFixed(2);
    return '| ' + [label, visits, conversions, rate, spendMinor, cpa, currency].join(' | ') + ' |';
  });
  return [
    '# Campaign report / Informe de campañas',
    '',
    '| Campaign | Visits | Conversions | Rate | Spend (minor units) | CPA (minor units) | Currency |',
    '| --- | ---: | ---: | ---: | ---: | ---: | --- |',
    ...lines,
    '',
  ].join('\n');
}
