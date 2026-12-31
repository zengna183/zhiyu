// Runs in a disposable worker. Only synthetic fixtures are accessible.
onmessage=async({data})=>{
 try{
 const q=data.trim().replace(/;$/,'')
 if(!/^select\s/i.test(q)||q.includes(';'))throw Error('请输入一条 SELECT 查询')
 importScripts('./sql-asm.js')
 const SQL=await initSqlJs()
 function query(users){
 const db=new SQL.Database()
 try{
 db.run('CREATE TABLE paid_orders(order_id TEXT,user_id TEXT)')
 users.forEach((id,i)=>db.run('INSERT INTO paid_orders VALUES (?,?)',[String(i+1).padStart(3,'0'),id]))
 const result=db.exec(q)[0]?.values
 if(result?.length!==1||result[0].length!==1)throw Error('请返回一个数字，表示去重后的买家数。')
 return result[0][0]
 }finally{db.close()}
 }
 let result=query(['A','A','B'])
 const ok=result===2&&query(['A','B','C','B'])===3&&query([])===0&&query(['C','C','C'])===1
 postMessage({ok,msg:ok?'结果 2 人。A 下了两单，B 下了一单，去重后有两位买家。':'结果为 '+result+'。请按 user_id 去重，别把订单行数当作人数。'})
 }catch(e){postMessage({msg:e.message})}
}
