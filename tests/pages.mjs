import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
const html=readFileSync('dist/index.html','utf8')
test('Pages assets and demo-only content',()=>{
 const paths=[...html.matchAll(/(?:src|href)="(\/Morning-Bistro\/assets\/[^"]+)"/g)]
 assert.ok(paths.length>=2)
 for (const [,path] of paths) assert.ok(existsSync(path.replace('/Morning-Bistro/','dist/')))
 assert.ok(html.includes("connect-src 'none'"))
 for (const f of readdirSync('dist/assets').filter(x=>x.endsWith('.js'))){
 const js=readFileSync('dist/assets/'+f,'utf8')
 assert.doesNotMatch(js,/GEMINI_API_KEY|github_pat_|ghp_|BEGIN .*PRIVATE KEY|localStorage|0912-345-678|morning2026/)
 }
})
test('all twelve meals and both delivery images ship with the site',()=>{
 for(const [group,count] of [['meal',12],['track',2]]){
  for(let i=1;i<=count;i++) assert.ok(existsSync('dist/images/'+group+'-'+i+'.jpg'))
 }
})
