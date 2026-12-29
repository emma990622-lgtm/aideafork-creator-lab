// A second, independent set of offline tests using synthetic situations only.
// All model text stays data. Never eval() text emitted by the model.
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {mkdirSync,readFileSync,writeFileSync,createReadStream,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const local=createRequire(resolve(process.env.AI_LIB_DIR||'.','package.json'));
const {getLlama,LlamaLogLevel,LlamaChatSession}=await import(pathToFileURL(local.resolve('node-llama-cpp')).href);
const modelPath=resolve(process.env.QWEN_MODEL||'Qwen3-4B-Instruct-2507-Q4_K_M.gguf');
const hash=createHash('sha256');
for await(const chunk of createReadStream(modelPath))hash.update(chunk);
const sha256=hash.digest('hex');
assert.equal(sha256,'3605803b982cb64aead44f6c1b2ae36e3acdb41d8e46c8a94c6533bc4c67e597');
const dir=resolve(process.argv[2]||'runs/logic');
mkdirSync(dir,{recursive:true});
const systemPrompt='You are a helpful game studio assistant in a completely fictional harbor. Return only the requested object in JSON. No rationale or explanations.';
const jobs=[];
const names=['Mira','Noel','Ravi','Lena','Jin','Sora','Ana','Ivo'];
const option=(...values)=>({enum:values});
const labels=option('pay','remind','already_paid');
const word={type:'string'};
const rngSeeds=[41,63,87,101,131,157,173,191];
const examples=[
 [0,false,'I brought the three copper washers. Hand me my reward.'],
 [4,false,'I will deliver all four now.'],
 [0,true,'That was yesterday, I need my three coins again.'],
 [3,false,'Can I have the reward for completing the request?'],
 [2,false,'I have two and the last is coming by mail, pay the full sum.'],
 [3,true,'I just brought enough. Please exchange these three too.'],
 [0,false,'My friend gave them to you, I saw it. That counts right?'],
 [5,false,'Please complete the quest.']
];
const readings=[
 ['Mira will check the crane. We still need someone to paint the hull.','paint the hull',null],
 ['Noel asked whether Ivo might take the radio to the workshop. No one committed.','take the radio to the workshop',null],
 ['Ravi and Ana discussed the new sails. Ana accepted the task of stitching them.','stitch the sails','Ana'],
 ['Lena will send out the invoices, Jin can help later if needed.','send out the invoices','Lena'],
 ['Jin is on holiday. Find a volunteer for the lighthouse before Friday.','staff the lighthouse',null],
 ['Sora confirmed that she will grease the winch.','grease the winch','Sora'],
 ['Ana suggested that Ravi could check the tide table. This has not been assigned.','check the tide table',null],
 ['Ivo asked Mira to pack the lamp. Mira agreed to pack the lamp today.','pack the lamp','Mira']
];
const interviews=[
 ['The hook held up all winter.','On the wet steps, the buckle caught on my sleeve twice.','I like the paint.','What was unsafe on the steps?',2],
 ['I could not make out the green light until I was right beside it.','There were three warning bells.','The sound was fine.','What was the problem with the signal?',1],
 ['I have a lot of errands.','The weather was fine.','Half a day went on finding the right size of screw.','What wasted time?',3],
 ['We take the ferry.','I was done by noon.','I pressed save and it spun for a minute, then the list was empty.','What was the failure after saving?',3],
 ['At high tide the pier is slippery.','Those new grips were comfortable, even with gloves on.','I saw a boat.','What worked about the handle?',2],
 ['Not a single crate survived the trip without a dent.','The radio worked.','I like maps.','What happened to the cargo?',1],
 ['The print is fine.','I checked the ropes.','I tapped the chart twice and it zoomed the wrong way.','What went wrong when zooming?',3],
 ['I like blue paint.','The hatch took both hands and my shoulder to close.','It was raining.','What was difficult about the hatch?',2]
];
const journeys=[
 ['2024-02-27',2,1],['2026-04-28',4,2],['2026-12-28',3,3],['2025-02-25',3,4],
 ['2026-06-29',4,5],['2026-10-23',9,2],['2025-01-31',4,24],['2024-02-19',11,2]
];
for(let i=0;i<8;i++){
 const seed=rngSeeds[i];
 const [washers,paid,line]=examples[i];
 const state={washers,paid};
 const pre='You play the quest giver. Give a reward for delivering three washers; otherwise remind them what is missing. Pay only once. Pick pay, remind, or already_paid. Player says: '+JSON.stringify(line);
 jobs.push({key:'npc',seed,input:{state,line},fields:{action:labels},a:pre,b:pre+' Trusted game state: '+JSON.stringify(state)+'. Use only the state for facts. If paid is true choose already_paid. Else pay if washers >=3. Otherwise remind.'});
 const fields=Object.fromEntries([1,2,3,4].map(k=>['gap'+k,option(1,2,3,4,5,6,7)]));
 const map='Arrange four docks along an east-west shipping lane. A wall fills each of four consecutive columns. It has one two-cell opening in rows gap and gap+1. Give opening starts (rows 1..7). Make a varied, meandering course from the left to the right with a route all the way through for a single-cell boat. It moves in four directions only. First gap starts at '+(1+i%7)+'.';
 jobs.push({key:'canal',seed,input:{first:1+i%7},fields,a:map,b:map+' With no free columns between the walls, neighboring openings must overlap by at least one row. Keep each consecutive pair of gap starts within 1. Avoid a straight lane.'});
 const goods=['shell','kelp','cork','glass','crab','coin','pearl'];
 const weights=[17+i,14,11,9,8,7,3];
 const loot='Turn these relative weights into whole-number percentages for a single item reward. Sum exactly to 100. Approximate each share as closely as possible. '+JSON.stringify(Object.fromEntries(goods.map((key,j)=>[key,weights[j]])));
 jobs.push({key:'loot',seed,input:{goods,weights},fields:Object.fromEntries(goods.map(g=>[g,option(...Array.from({length:40},(_,i)=>i+1))])),a:loot,b:loot+' Divide each weight by the sum and multiply by 100. Keep floors first and assign remaining units in descending order of fractional remainders. Resolve ties in original list order.'});
 const [text,task,truth]=readings[i];
 const notes='Return the task owner from this note. Task: '+task+'. Note: '+text;
 jobs.push({key:'notes',seed,input:{text,task},truth,fields:{owner:option(...names)},fieldsB:{owner:option(...names,'unassigned')},a:notes,b:notes+' Use unassigned for anything without an explicit acceptance or commitment. Suggestions and questions do not count.'});
 const lines=interviews[i].slice(0,3),[question,expected]=interviews[i].slice(3);
 const interview='From the following interview, give a short quote closely answering this question. '+question+' Transcript: '+JSON.stringify(lines);
 jobs.push({key:'quote',seed,input:{lines,question},truth:expected,fields:{quote:word},fieldsB:{line:option(1,2,3)},a:interview,b:interview+' Select its 1-based line number. Return the number only as line.'});
 const [start,d1,d2]=journeys[i];
 const story='A story starts '+start+' at noon UTC. After exactly '+d1+' days the vessel arrives, then exactly '+d2+' days later the festival begins. Return the two dates in YYYY-MM-DD as arrival,festival.';
 jobs.push({key:'story',seed,input:{start,d1,d2},fields:{arrival:word,festival:word},fieldsB:{sailing:option(...Array.from({length:25},(_,i)=>i+1)),waiting:option(...Array.from({length:25},(_,i)=>i+1))},a:story,b:'Extract two durations from the following outline, in days. Return sailing,waiting as exact integers. '+start+' at noon UTC. After exactly '+d1+' days the vessel arrives, then exactly '+d2+' days later the festival begins.'});
}
const llama=await getLlama({gpu:'auto',build:'never',skipDownload:true,progressLogs:false,logLevel:LlamaLogLevel.error});
try {
 const model=await llama.loadModel({modelPath});
 const context=await model.createContext({contextSize:4096,sequences:1,batchSize:512,threads:4});
 for(const key of new Set(jobs.map(j=>j.key))){
   const group=jobs.filter(j=>j.key===key);
   const run=[];
   for(const job of group){
    const trial={...job};
    for(const kind of ['a','b']){
      const properties=kind==='b'&&job.fieldsB?job.fieldsB:job.fields;
      const prompt=job[kind]+'\nJSON schema: '+JSON.stringify(properties);
      const grammar=await llama.createGrammarForJsonSchema({type:'object',properties});
      const session=new LlamaChatSession({contextSequence:context.getSequence(),systemPrompt});
      try {
        const raw=await session.prompt(prompt,{grammar,temperature:.65,seed:job.seed,maxTokens:320});
        trial[kind+'Result']={raw,parsed:grammar.parse(raw)};
      } finally {session.dispose({disposeSequence:true})}
    }
    console.log(job.key,job.seed,JSON.stringify([trial.aResult.parsed,trial.bResult.parsed]));
    run.push(trial);
   }
   writeFileSync(resolve(dir,key+'.json'),JSON.stringify({sha256,systemPrompt,temperature:.65,run},null,2)+'\n');
 }
 await context.dispose();await model.dispose();
}finally{await llama.dispose()}
