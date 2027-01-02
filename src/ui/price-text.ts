// A version's prices as text, for the top bar, the version list, the status bar and the phone's version bar.
// The sums are in src/model/prices.ts.
import { formatMoney, t } from '../i18n/index.ts'
import type { Home, Version } from '../model/home.ts'
import { priceDifference, priceTotals, unpricedCount, type Amount } from '../model/prices.ts'

const amounts = (list: Amount[], separator: string, signed: boolean) => list.map((a) => formatMoney(a.cents, a.currency, { signed })).join(separator)

/** The version's total per currency, such as `€640.10 + £100.00`, or '' when nothing has a price. */
export const totalAmounts = (version: Version): string => amounts(priceTotals(version.items), ' + ', false)

/** The same with its label, `Total: €640.10`, or '' when nothing has a price. */
export const totalText = (version: Version): string => {
  const text = totalAmounts(version)
  return text && t('price.total', { amounts: text })
}

/** The difference from the home's first version, or '' for the first version itself and when there is nothing to compare. */
export const differenceText = (home: Home, version: Version): string => {
  const first = home.versions[0]
  if (first.id === version.id) return ''
  const difference = priceDifference(priceTotals(version.items), priceTotals(first.items))
  return difference.length > 0 ? t('price.difference', { amounts: amounts(difference, ', ', true), name: first.name }) : ''
}

/** How many items have no price, or '' when all have one. */
export const unpricedText = (version: Version): string => {
  const n = unpricedCount(version.items)
  return n === 0 ? '' : n === 1 ? t('price.unpriced.one') : t('price.unpriced.many', { n })
}
