const fs=require('node:fs')
const dist=require('node:path').join(__dirname,'dist')
const server=require('node:http').createServer((req,res)=>{
 const route=req.url.split('?')[0]
 const name=route==='/'?'index.html':route.slice(1)
 res.setHeader('Cache-Control','no-cache')
 if(!/^[a-z0-9.-]+$/.test(name)||!fs.statSync(dist+'/'+name,{throwIfNoEntry:false})?.isFile()){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',({html:'text/html',css:'text/css',png:'image/png',js:'text/javascript',json:'application/json',webmanifest:'application/manifest+json'})[name.split('.').pop()]||'text/plain')
 fs.createReadStream(dist+'/'+name).pipe(res)
})
if(require.main===module)server.listen(5173,'127.0.0.1')
module.exports=server
