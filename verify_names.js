import * as Si from 'react-icons/si'

const names = Object.keys(Si)
const queries = ['Spring', 'Intelli', 'Visual', 'Maven', 'Postman']

queries.forEach(q => {
    console.log(`Matches for ${q}:`, names.filter(n => n.toLowerCase().includes(q.toLowerCase())))
})
