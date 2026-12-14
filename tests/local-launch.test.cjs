const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const token='a'.repeat(64),source=read('docs/assets/pwa/local-launch.js');
async function run({hostname='127.0.0.1',protocol='http:',hash='#local-launch='+token,list=[{id:0,name:'photo é.jpg',modified:123}],busy=false,fail=false}={}){
 const calls=[],routed=[],messages=[],replaced=[];
 const location={hostname,protocol,hash,pathname:'/index.html',search:''};
 class File {constructor(parts,name,opts){this.name=name;this.lastModified=opts.lastModified;this.parts=parts}}
 await vm.runInNewContext(source,{location,history:{replaceState(...args){replaced.push(args)}},supported:/\.(jpg|png)$/i,File,modalActive354:()=>busy,routeFiles354:async files=>routed.push(Array.from(files,f=>[f.name,f.lastModified])),toast:m=>messages.push(m),fetch:async(url,opts)=>{calls.push([url,opts.headers['X-Image-Studio-Token']]);return {ok:!fail,json:async()=>list,blob:async()=>({})}}});
 return {calls,routed,messages,replaced};
}
test('only an explicit loopback launch activates the bridge',async()=>{for(const opts of [{hostname:'example.com'},{protocol:'file:'},{hash:''},{hash:'#local-launch=bad'}])assert.equal((await run(opts)).calls.length,0)});
test('sequential transfer preserves filenames and uses a token header; clears fragment',async()=>{const e=await run({list:[{id:0,name:'photo é.jpg',modified:123},{id:1,name:'other.png',modified:456}]});assert.deepEqual(e.calls,[['/__launch/files',token],['/__launch/file/0',token],['/__launch/file/1',token],['/__launch/done',token]]);assert.deepEqual(e.routed,[[['photo é.jpg',123],['other.png',456]]]);assert.equal(e.replaced[0][2],'/index.html')});
test('invalid files, failed transfers and busy editor are handled',async()=>{for(const opts of [{list:[{id:0,name:'bad.exe'}]},{fail:true},{busy:true}]){const e=await run(opts);assert.equal(e.routed.length,0);assert.equal(e.messages.length,1)}});
test('Windows scripts exist and restrict file transfer to loopback, token and explicit assets',()=>{const s=read('windows/Launch-ImageStudio.ps1');assert.match(s,/\[Net.IPAddress\]::Loopback,0/);assert.match(s,/RandomNumberGenerator/);assert.match(s,/X-Image-Studio-Token/);assert.match(s,/\$static\.ContainsKey\(\$route\)/);assert.match(s,/\$listener\.Stop\(\)/);assert.match(s,/\$headers\['Host'\]/);assert.match(read('windows/Install-Shortcut.ps1'),/Image Studio \(Local\)\.lnk/);assert.ok(fs.existsSync(path.join(root,'windows/ImageStudio.ico')));assert.match(read('docs/index.html'),/assets\/pwa\/local-launch\.js/)});
