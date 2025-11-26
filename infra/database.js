import { Client } from "pg"

async function query(queryObject) {
  const client = new Client({
    user: 'postgres',
    port: '5432',
    database: 'postgres',
    host: 'localhost',
    password: 'walter'
  })
  await client.connect()
  const result = await client.query(queryObject)
  await client.end()
  return result
}

export default {
  query: query
}
