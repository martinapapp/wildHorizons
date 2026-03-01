export const getDataByQueryParams = (data, queryObj) => {

  const { continent, country, is_open_to_public } = queryObj
  let filtered = [...data]

  if (continent) {
    filtered = filtered.filter(destination =>
      destination.continent.toLowerCase() === continent.toLowerCase()
    )
  }

  if (country) {
    filtered = filtered.filter(destination =>
      destination.country.toLowerCase() === country.toLowerCase()
    )
  }

  if (is_open_to_public !== undefined) {
    filtered = filtered.filter(destination =>
      destination.is_open_to_public === JSON.parse(is_open_to_public)
    )
  }

  return filtered
}