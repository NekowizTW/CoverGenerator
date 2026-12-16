import MD5 from 'crypto-js/md5'

const CDN_URL = 'https://nekowiztw.github.io/wikidata-sync/cards/'

export const EMPTY_CARD_FILE = '0000.png'

const fetchJSON = (url) => fetch(url, { cache: 'no-cache' }).then((res) => {
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`)
  return res.json()
})

export async function fetchCards() {
  const { prefix, count } = await fetchJSON(`${CDN_URL}cardData.json`)
  const chunks = await Promise.all(
    [...Array(count)].map((__, idx) => fetchJSON(`${CDN_URL}${prefix}${idx}.json`)),
  )
  return chunks.flat()
    .filter((card) => card.name && card.small_filename)
    .map((card) => ({
      id: card.id,
      label: `${card.id} - ${card.name}`,
      file: card.small_filename,
    }))
}

export function cardImageUrl(file = EMPTY_CARD_FILE) {
  const hash = MD5(file).toString()
  return `https://vignette.wikia.nocookie.net/nekowiz/images/${hash[0]}/${hash.slice(0, 2)}/${file}/revision/latest?path-prefix=zh`
}
