const express=require('express'),cors=require('cors'),helmet=require('helmet'),morgan=require('morgan');
const auth=require('./routes/auth'),devices=require('./routes/devices'),links=require('./routes/links'),dashboard=require('./routes/dashboard'),scans=require('./routes/scans'),findings=require('./routes/findings');
const app=express();app.use(helmet());app.use(cors({origin:process.env.FRONTEND_ORIGIN||'http://localhost:5173'}));app.use(express.json({limit:'1mb'}));app.use(morgan('dev'));
app.get('/api/health',(req,res)=>res.json({status:'ok',service:'topologyx-api'}));
app.use('/api/auth',auth);app.use('/api/devices',devices);app.use('/api/links',links);app.use('/api/dashboard',dashboard);app.use('/api/scans',scans);app.use('/api/findings',findings);
app.use((req,res)=>res.status(404).json({message:'Endpoint not found.'}));app.use((e,req,res,next)=>{console.error(e);res.status(500).json({message:e.message||'Server error.'});});module.exports=app;