require('dotenv').config();
const app=require('./src/app');
const {testConnection}=require('./src/config/db');
const port=Number(process.env.PORT||5000);
(async()=>{try{await testConnection();app.listen(port,()=>console.log(`API running at http://localhost:${port}`));}
catch(e){console.error('Startup failed:',e.message);process.exit(1);}})();