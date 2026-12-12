const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'../docs',f),'utf8');
const js=read('assets/js/editor.js'),ctx=vm.createContext({});
vm.runInContext(js.slice(js.indexOf('function filmGeometry318'),js.indexOf('function drawFrame')),ctx);
for(const [w,h] of [[600,400],[400,600],[1,1],[10,2]])for(const orientation of ['horizontal','vertical',undefined]){
 const g=ctx.filmGeometry318(w,h,Math.max(2,Math.round(Math.min(w,h)*.2)),orientation);
 assert.equal(g.vertical,orientation==='vertical');assert.equal(g.length,g.vertical?h:w);assert.equal(g.cross,g.vertical?w:h);assert.ok(g.cross>2*g.edge);assert.ok(g.length>2*g.side);
 for(const [x,y,a,b] of g.holes){assert.ok(x>=0&&x+a<=g.length);assert.ok(y>=0&&y+b<=g.cross);assert.ok(y+b<=g.edge||y>=g.cross-g.edge)}
 const calls=[];const mock={save(){},restore(){},transform(...a){calls.push(['transform',...a])},beginPath(){},rect(...a){calls.push(['rect',...a])},fill(rule){calls.push(['fill',rule])},set globalCompositeOperation(v){assert.fail('Filmstrip must not erase image pixels')}};
 ctx.drawFilmstrip318(mock,w,h,Math.max(2,Math.round(Math.min(w,h)*.2)),orientation);
 assert.equal(calls.some(x=>x[0]==='transform'),g.vertical);assert.deepEqual(calls.at(-1),['fill','evenodd']);
}
const html=read('index.html'),toolbar=html.slice(html.indexOf('class="editor-top-actions"'),html.indexOf('id="editorClose"'));
assert.ok(toolbar.indexOf('id="editorDirtyDot"')<toolbar.indexOf('id="editorActions362"'));assert.ok(toolbar.indexOf('id="editorActions362"')<toolbar.indexOf('id="undoEdit"'));assert.ok(html.indexOf('id="frameSettings318"')<html.indexOf('id="frameChoices"'));
const actions=read('assets/js/actions362.js');assert.match(actions,/orientation:'horizontal'/);assert.match(actions,/orientation:p\.orientation/);assert.match(actions,/orientation:\['horizontal','vertical'\]/);
console.log('Filmstrip geometry, non-erasing draw path, toolbar grouping, frame settings and Action orientation passed');
