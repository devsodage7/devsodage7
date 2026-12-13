import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {build} from './render.mjs'
const read=name=>JSON.parse(readFileSync('dev.profiles/'+name+'.json','utf8'))
const p=read('profile')
let stats=read('activity')
if(process.argv.includes('--refresh')){
  const date=new Date().toISOString().slice(0,10)
  const from=new Date(Date.parse(date)-83*86400000).toISOString().slice(0,10)
  const query='author:'+p.handle+' user:'+p.handle+' is:public author-date:'+from+'..'+date
  const days={},seen=new Set()
  for(let page=1;page<=10;page++){
    const response=await fetch('https://api.github.com/search/commits?q='+encodeURIComponent(query)+'&per_page=100&page='+page,{
      headers:{Accept:'application/vnd.github+json',...(process.env.GITHUB_TOKEN?{Authorization:'Bearer '+process.env.GITHUB_TOKEN}:{})}
    })
    if(!response.ok)throw Error('Commit search: '+response.status)
    const data=await response.json()
    if(data.incomplete_results||data.total_count>1000)throw Error('Incomplete search. Keeping previous activity.')
    for(const item of data.items){
      if(item.repository.private||item.repository.owner.login.toLowerCase()!==p.handle.toLowerCase()||seen.has(item.sha))continue
      seen.add(item.sha)
      const d=new Date(item.commit.author.date).toISOString().slice(0,10)
      days[d]=(days[d]||0)+1
    }
    if(data.total_count<=page*100)break
  }
  stats={date,days}
}
const files=build(p,stats)
mkdirSync('art',{recursive:true})
for(const [name,body] of Object.entries(files))writeFileSync(name,body)
writeFileSync('dev.profiles/activity.json',JSON.stringify(stats,null,2)+'\n')
