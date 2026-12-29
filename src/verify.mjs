// Offline validation of the comparison package. Metrics cover the bundled experiments.
import {readFileSync,readdirSync,existsSync,statSync} from 'node:fs';
import {resolve,relative,dirname,join,extname,isAbsolute} from 'node:path';
import assert from 'node:assert/strict';
import {PNG} from 'pngjs';
const read=f=>readFileSync(f,'utf8');
const json=f=>JSON.parse(read(f));
const catalog=json('catalog.json');
const r=process.cwd();
const count={};
const values={};
let files=0,links=0;
function checkFile(f){
 const local=relative(r,resolve(f));
 assert(!isAbsolute(local)&&!local.startsWith('..')&&existsSync(f),f);
 assert(statSync(f).size>0,f);
}
function md(file){
 const body=read(file);
 for(const match of body.matchAll(/\]\(([^)]+)\)/g)){
  const dest=match[1].replace(/^<|>$/g,'');
  if(dest.startsWith('https://'))continue;
  const full=join(dirname(file),dest);
  checkFile(full.endsWith('/')||full.endsWith('\\')?join(full,'README.md'):full);
  links++;
 }
}
assert.equal(catalog.length,48);
assert.equal(new Set(catalog.map(e=>e.id)).size,48);
const html=read('index.html');
const live=JSON.parse(html.split('id="catalog" type="application/json">')[1].split('</script>')[0]).catalog;
assert.equal(live.length,catalog.length);
for(const f of ['src/gallery.css','src/gallery.js','src/shell.html','REPRODUCE.md','README.md'])checkFile(f);
for(const f of ['REPRODUCE.md','README.md'])md(f);
for(const [i,c] of catalog.entries()){
 const id=c.id;
 assert(/^[A-F]\d\d$/.test(id));
 assert(c.name&&c.caption&&c.notes&&c.refs.length>=2);
 assert(c.refs.every(s=>{const u=new URL(s.url);return u.protocol==='https:'&&!u.username&&!u.password}));
 for(const f of c.inputs)checkFile(f);
 const dir='cases/'+id+'/';
 const list=readdirSync(dir);
 assert.equal(live[i].id,id);
 for(const k of Object.keys(c))assert.deepEqual(live[i][k],c[k],id+' '+k);
 assert.deepEqual(live[i].media,list.filter(t=>!t.endsWith('.md')).sort(),id);
 for(const f of ['before.png','after.png','README.md','metrics.json'])assert(list.includes(f),dir+f);
 const v=json(dir+'metrics.json');values[id]=v;
 assert(Object.keys(v).length>0,id);
 md(dir+'README.md');
 for(const filename of list){
   const f=dir+filename;
   checkFile(f);files++;
   const t=extname(f);
   count[t]=(count[t]||0)+1;
   if(t==='.png'){
    const p=PNG.sync.read(readFileSync(f));
    assert(p.width>=1&&p.height>=1&&p.data.length===p.width*p.height*4);
    if(id==='B08'&&filename==='native.png'){
      assert.deepEqual([p.width,p.height],[32,32]);
      const rgb=new Set();
      for(let i=0;i<p.data.length;i+=4)rgb.add(p.data.readUIntBE(i,3));
      assert.equal(rgb.size,8);
    }
   }
   if(t==='.json')json(f);
   if(t==='.glb'){
      const b=readFileSync(f);
      assert.equal(b.toString('ascii',0,4),'glTF');assert.equal(b.readUInt32LE(4),2);
      assert.equal(b.readUInt32LE(8),b.length);
      const scene=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));
      assert(scene.meshes.length>0);
      assert(scene.buffers.every(b=>!b.uri));
      assert(!scene.images?.some(t=>t.uri));
      if(id==='A06')assert(scene.animations?.length>0,'hinge animation');
   }
   if(t==='.obj'){
     const b=read(f);assert.equal((b.match(/^f /gm)||[]).length,1920);
     assert(!/^mtllib /m.test(b));
   }
 }
}
const proposals=['briefs','logic','writing'].map(dir=>{
 const root='inputs/'+dir+'/';
 return readdirSync(root).reduce((n,f)=>{
   const d=json(root+f);
   return n+(d.attempts?.length??(d.run.length*2));
 },0);
});
assert.deepEqual(proposals,[50,96,16]);
const pair=(k,field)=>[values[k].before[field],values[k].after[field]];
assert.deepEqual(pair('A04','inward_triangles_after_import'),[1200,0]);
assert(values.A06.before.reloaded_max_gap_mm>91&&values.A06.after.reloaded_max_gap_mm<.02);
assert.deepEqual(pair('B06','changes'),[28,0]);
assert.equal(values.B08.native.rgb_colors,8);
assert.equal(values.D01.after.below_4_5_pct,0);
assert(values.D04.after_mean_step<values.D04.before_mean_step);
assert.deepEqual(values.E02.solved,[0,8]);
assert.deepEqual(values.E05.exact_source,[7,8]);
assert.deepEqual(values.E05.expected_sentence,[7,7]);
assert.deepEqual(pair('F03','changed_corner_pixels'),[517,0]);
assert(values.F05.same_states&&values.F05.after.created===120);
assert.deepEqual(values.F07.contains_required_text,[8,8,8]);
assert(values.F08.after.every(s=>s.x===120));
for(const [f,n] of Object.entries({'.glb':12,'.obj':2,'.mp3':20,'.wav':21,'.mp4':4,'.gif':8}))assert.equal(count[f],n);
console.log('PASS',catalog.length,'comparisons,',files,'case files,',links,'local links, model responses',proposals);
console.log('Case files',count);
