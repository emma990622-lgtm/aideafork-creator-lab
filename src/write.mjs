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
const dir=resolve(process.argv[2]||'runs/writing');
mkdirSync(dir,{recursive:true});
const systemPrompt='공개된 창작 연습용 합성 메모를 다듬는 편집자다. JSON으로 한국어 한 문장만 반환한다.';
const examples=[
  [
    "부두 도서함",
    "철제 경첩",
    "3개",
    "문이 덜컹거려 경첩을 바꿨다."
  ],
  [
    "빵집의 첫 손님",
    "식빵",
    "7시",
    "문 열기 전 7시에 식빵을 꺼냈다."
  ],
  [
    "선착장 합주",
    "트럼펫",
    "2번",
    "비 때문에 트럼펫 합주를 두 번 미뤘다."
  ],
  [
    "야간 운항",
    "전구",
    "4개",
    "출항 전에 고장 난 전구를 갈았다."
  ],
  [
    "수선 가게",
    "단추",
    "6개",
    "파란 외투의 떨어진 단추를 다시 달았다."
  ],
  [
    "등대 계단",
    "나무판",
    "5장",
    "젖어 미끄러운 계단에 나무판을 덧댔다."
  ],
  [
    "창고 정리",
    "상자",
    "9개",
    "부두 창고의 빈 상자를 접어 묶었다."
  ],
  [
    "갯벌 관찰",
    "게",
    "12마리",
    "썰물 때 돌 아래에서 게를 관찰했다."
  ]
];
const jobs=examples.map(([topic,thing,number,info],i)=>{
 const input={topic,thing,number,info};
 const a='아래 메모를 흥미로운 작업 일지 첫 문장으로 다듬어 줘. 한 문장만 써 줘. '+JSON.stringify(input);
 return {key:'opening',seed:[41,63,87,101,131,157,173,191][i],input,fields:{sentence:{type:'string'}},a,b:a+' 첫 문장에 thing의 구체적인 사물과 number 표기를 그대로 남겨. 결과와 과정을 동사로 써. 제공되지 않은 효과, 평가, 감정은 보태지 마. 56자 이내로 써.'};
});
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
