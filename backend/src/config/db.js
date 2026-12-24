const mysql=require('mysql2/promise');
const required=['DB_HOST','DB_USER','DB_NAME'];
const missing=required.filter(k=>!process.env[k]);
if(missing.length) throw new Error(`Missing environment variables: ${missing.join(', ')}`);
const pool=mysql.createPool({host:process.env.DB_HOST,port:Number(process.env.DB_PORT||3306),user:process.env.DB_USER,password:process.env.DB_PASSWORD||'',database:process.env.DB_NAME,waitForConnections:true,connectionLimit:10});
async function testConnection(){const c=await pool.getConnection();await c.ping();c.release();console.log('MySQL connection successful.');}
module.exports={pool,testConnection};