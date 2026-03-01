export const getDataByPathParams = (data, locationType, locationName) => {

  //decode URI component so URL-encoded names like "New%20Zealand"
  const decoded = decodeURIComponent(locationName)

  return data.filter((destination) => {
    return destination[locationType].toLowerCase() === decoded.toLowerCase()
  })

}