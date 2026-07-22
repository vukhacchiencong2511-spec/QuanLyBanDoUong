import sql from 'mssql'

const config = {
  user: process.env.DB_USER || 'sa',
  password: process.env.DB_PASSWORD || 'your_password',
  server: process.env.DB_SERVER || 'localhost',
  database: process.env.DB_NAME || 'WaterSalesDB',
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
}

let pool: sql.ConnectionPool | null = null

export async function getConnection(): Promise<sql.ConnectionPool> {
  if (!pool || pool.connected === false) {
    pool = await sql.connect(config)
  }
  return pool
}

export async function executeQuery(query: string, params?: any[]): Promise<any> {
  try {
    const connection = await getConnection()
    const request = connection.request()
    
    if (params) {
      params.forEach((param, index) => {
        if (typeof param === 'object' && param !== null) {
          const key = Object.keys(param)[0]
          const value = param[key]
          request.input(key, value)
        } else {
          request.input(`param${index}`, param)
        }
      })
    }
    
    const result = await request.query(query)
    return result.recordset
  } catch (error) {
    console.error('Database query error:', error)
    throw error
  }
}

export async function executeStoredProcedure(procedureName: string, params?: { [key: string]: any }): Promise<any> {
  try {
    const connection = await getConnection()
    const request = connection.request()
    
    if (params) {
      Object.keys(params).forEach(key => {
        request.input(key, params[key])
      })
    }
    
    const result = await request.execute(procedureName)
    return result.recordset
  } catch (error) {
    console.error('Stored procedure error:', error)
    throw error
  }
}

export default sql
