const CDN_URL = 'https://nekowiztw.github.io/wikidata-sync/cards/'

const fetchJSON = (url) => fetch(url, { cache: 'no-cache' }).then((res) => {
    if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`)
    return res.json()
})

export default {
    async fetchList() {
        const { prefix, count } = await fetchJSON(`${CDN_URL}cardData.json`)
        const chunks = await Promise.all(
            [...Array(count)].map((__, idx) => fetchJSON(`${CDN_URL}${prefix}${idx}.json`)),
        )
        return chunks.flat()
            .filter((card) => card.name && card.small_filename)
            .map((card) => ({
                id: card.id,
                text: `${card.id} - ${card.name}`,
                value: card.small_filename,
            }))
    },
}
