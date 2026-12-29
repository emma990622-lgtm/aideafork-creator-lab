// Optional local inference. No network, downloads or API key. The checked-in JSON is sufficient.
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {createReadStream, mkdirSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const local = createRequire(resolve(process.env.AI_LIB_DIR || '.', 'package.json'));
const {getLlama,LlamaLogLevel,LlamaChatSession}=await import(pathToFileURL(local.resolve('node-llama-cpp')).href);
const modelPath=resolve(process.env.QWEN_MODEL || 'Qwen3-4B-Instruct-2507-Q4_K_M.gguf');
const h=createHash('sha256');
for await(const b of createReadStream(modelPath)) h.update(b);
const sha256=h.digest('hex');
assert.equal(sha256,'3605803b982cb64aead44f6c1b2ae36e3acdb41d8e46c8a94c6533bc4c67e597');
const dir=resolve(process.argv[2] || 'runs/briefs');
mkdirSync(dir,{recursive:true});
const seeds=[41,63,87,101,131,157];
const systemPrompt='You are the art director of an original seaside repair game. Choose parameters for the provided renderer. Return a single JSON object matching its schema. Values are interpreted literally, with no further text.';
const tasks = {
  radio: {
    prompt:'Design a charming battery-powered field radio for a pier workshop. Pick one palette, a case profile, one grille layout and a tuning indicator. It will be seen at a three-quarter view. Favor strong shape hierarchy and a bold color accent.',
    fields:{palette:['jade','marine','vermilion','ochre'], profile:['wide','tall','classic'], grille:['perforated','vertical','horizontal'], pointer:['coral','bone','orange']}
  },
  finish:{
    prompt:'A radio is 300 mm wide. Choose case corner bevel in mm and surface roughness (0-1) for a new product. Give a pleasing finish.',
    constraint:' The case is formed painted sheet metal with a small softened lip, not a cushion. Use a 3-6 mm bevel. Aim for a broad soft reflection on the satin casing, tight highlights on polished brass, and diffuse worn black rubber. Brass must have the lowest roughness, rubber the highest, with at least 0.20 separation between adjacent values.',
    fields:{bevel:[0,1,3,5,10,25,40], satin:[0.1,0.2,0.35,0.45,0.6,0.75,0.9], brass:[0.1,0.2,0.35,0.45,0.6,0.75,0.9], rubber:[0.1,0.2,0.35,0.45,0.6,0.75,0.9]}
  },
  courier:{
    prompt:'Pick a visual identity for a tiny harbor courier. One expressive coastal bird with a messenger bag and a scarf. The sprite must read against a sky and a dark warehouse.',
    fields:{cap:['mustard','tomato','aqua','navy'], scarf:['mustard','tomato','aqua','navy'], bird:['gull','puffin','duck'], badge:['star','cross','shell']}
  },
  ramp:{
    prompt:'Choose the 4 ink values in a teal ramp for a small pixel-art diving helmet, from dark to light. Each number is the perceptual lightness of a named swatch in this material.',
    constraint:' Use a deep outline at 18. Two consecutive steps should always have a gap of at least 15 and at most 30. Make the final glint at least 82. Fill each field in the specified order. Check neighboring differences.',
    fields:Object.fromEntries(['border','shade','base','glint'].map(x=>[x,[18,23,30,38,42,48,55,60,66,70,74,82,88,94]]))
  },
  impact:{
    prompt:'Choose frame counts for a short attack by a small clockwork mallet with a danger signal. The game runs at 60 fps. briefHold = extra visual freeze on impact, recovery = return to start. Try for readable, punchy timing.',
    constraint:' This particular test requires a warning of at least 18 frames before the strike. Keep swing at 3-6 frames, briefHold at 2-4 frames and the total warning+swing+briefHold+recovery exactly 40 frames.',
    fields:{warning:[2,4,6,8,10,12,16,18,20,22,24],swing:[2,3,4,5,6,7,8,10,12],briefHold:[0,1,2,3,4,5,6,8],recovery:[4,6,8,10,12,14,16,18,20]}
  },
  dialogue:{
    prompt:'Write an English action label in a tiny two-key merchant window. The player pays exactly 8 shells to repair a boat. The word repair must appear. Keep it clear and concise.',
    constraint:' The text slot is exactly 106 px wide. A-Z cost 8 px each, a-z cost 7 px each, digits cost 6 px each, all ASCII punctuation and spaces cost 4 px each. Include the numeral 8. Use printable ASCII only. Avoid padding and punctuation. Use this compact pattern if helpful: Repair (8).',
    fields:{label:null}
  }
};
const llama=await getLlama({gpu:'auto',build:'never',skipDownload:true,progressLogs:false,logLevel:LlamaLogLevel.error});
try {
 const model=await llama.loadModel({modelPath});
 const context=await model.createContext({contextSize:4096,sequences:1,batchSize:512,threads:4});
 for(const [task,{prompt,constraint,fields}] of Object.entries(tasks)){
   const schema={type:'object',properties:Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v?{enum:v}:{type:'string'}]))};
   const grammar=await llama.createGrammarForJsonSchema(schema);
   const attempts=[];
   for(const seed of constraint ? seeds : [seeds[0]]){
     for(const [variant,extra] of Object.entries(constraint ? {base:'',brief:constraint} : {base:''})){
       const session=new LlamaChatSession({contextSequence:context.getSequence(),systemPrompt});
       try {
         const full=prompt+extra+'\nAvailable values by field (null allows text): '+JSON.stringify(fields);
         const raw=await session.prompt(full,{grammar,temperature:0.65,seed,maxTokens:200});
         const data=grammar.parse(raw);
         attempts.push({seed,variant,raw,data});
         console.log(task,seed,variant,JSON.stringify(data));
       } finally {session.dispose({disposeSequence:true})}
     }
   }
   writeFileSync(resolve(dir,task+'.json'),JSON.stringify({sha256,systemPrompt,prompt,constraint,fields,temperature:0.65,attempts},null,2)+'\n');
 }
 await context.dispose(); await model.dispose();
} finally {await llama.dispose()}
