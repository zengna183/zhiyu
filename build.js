const fs=require('node:fs'),crypto=require('node:crypto')
const allowed = new Set(['index.html','style.css','app.js','app.webmanifest','cards.json','icon.png','lake.png','sql.js','sw.js'])
const pack=JSON.parse(fs.readFileSync('www/cards.json','utf8'))
if(pack.version!==0 || !Array.isArray(pack.cards) || pack.cards.length) throw Error('Empty-library build only')
for(const file of fs.readdirSync('www'))if(!allowed.has(file))throw Error('Unexpected source: '+file)
for(const file of (fs.existsSync('dist')?fs.readdirSync('dist'):[]))if(!allowed.has(file)&&!['sql-asm.js','sql-license.txt'].includes(file))throw Error('Unexpected output: '+file)
fs.cpSync('www','dist',{recursive:true})
fs.copyFileSync(require.resolve('sql.js/dist/sql-asm.js'),'dist/sql-asm.js')
fs.copyFileSync(require.resolve('sql.js/LICENSE'),'dist/sql-license.txt')
let h=crypto.createHash('sha256')
for(let file of fs.readdirSync('dist').sort())h.update(fs.readFileSync('dist/'+file))
fs.writeFileSync('dist/sw.js',fs.readFileSync('www/sw.js','utf8').replace('zhiyu-v1','zhiyu-'+h.digest('hex').slice(0,12)))


