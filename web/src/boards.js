// cricket board (team) logos, supplied by the project owner (web/public/boards)
export const BOARD_LOGOS = {
  "Afghanistan": "/boards/afghanistan.webp",
  "Australia": "/boards/australia.webp",
  "Bangladesh": "/boards/bangladesh.webp",
  "Bermuda": "/boards/bermuda.webp",
  "Canada": "/boards/canada.webp",
  "England": "/boards/england.svg",
  "Hong Kong": "/boards/hong-kong.webp",
  "India": "/boards/india.webp",
  "Ireland": "/boards/ireland.svg",
  "Italy": "/boards/italy.svg",
  "Kenya": "/boards/kenya.webp",
  "Namibia": "/boards/namibia.webp",
  "Nepal": "/boards/nepal.svg",
  "Netherlands": "/boards/netherlands.webp",
  "New Zealand": "/boards/new-zealand.webp",
  "Oman": "/boards/oman.webp",
  "Pakistan": "/boards/pakistan.webp",
  "Papua New Guinea": "/boards/papua-new-guinea.webp",
  "Scotland": "/boards/scotland.svg",
  "South Africa": "/boards/south-africa.webp",
  "Sri Lanka": "/boards/sri-lanka.webp",
  "Uganda": "/boards/uganda.webp",
  "United Arab Emirates": "/boards/united-arab-emirates.svg",
  "United States of America": "/boards/united-states-of-america.webp",
  "West Indies": "/boards/west-indies.webp",
  "Zimbabwe": "/boards/zimbabwe.svg"
}

export const boardLogo = (team) => (team ? BOARD_LOGOS[String(team).trim()] || null : null)
