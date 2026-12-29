// Build the two offline reading surfaces from comparisons and citations only.
import {readFileSync,readdirSync,writeFileSync,existsSync} from 'node:fs';
import {basename} from 'node:path';
import assert from 'node:assert/strict';
const read=p=>readFileSync(p,'utf8');
const save=(p,s)=>writeFileSync(p,s.trim()+'\n');
const catalog=JSON.parse(read('catalog.json'));
// Exclude local render timestamps and camera tags on Blender stills only.
// Leave pixel bytes, colour profiles and all generated-image provenance untouched.
for(const id of ['A01','A02','A03','A04','A05','A06','A07','A08']){
 for(const label of id==='A08'?['before']:['before','after']){
  const file='cases/'+id+'/'+label+'.png',b=readFileSync(file);
  const parts=[b.subarray(0,8)];
  for(let at=8;at+12<=b.length;){
    const n=b.readUInt32BE(at)+12,tag=b.toString('ascii',at+4,at+8);
    assert(at+n<=b.length&&tag!=='caBX');
    if(tag!=='tEXt'&&tag!=='eXIf')parts.push(b.subarray(at,at+n));
    at+=n;
  }
  const out=Buffer.concat(parts);
  if(out.length!==b.length)writeFileSync(file,out);
 }
}
const groups={A:'3D 모델링과 제품 사진',B:'픽셀아트와 맵',C:'음악과 효과음',D:'화면 구성과 움직임',E:'게임 규칙과 문서 검증',F:'제작과 편집에서 생긴 문제'};
const quick=['A06','B08','C01','C10','D01','D04','E05','F07'];
const ref=new Set(catalog.flatMap(e=>e.refs.map(r=>r.url)));
const papers=new Set(catalog.flatMap(e=>e.refs.filter(r=>r.paper).map(r=>r.url)));
const md=s=>s.replaceAll('|','\\|').replaceAll('[','\\[').replaceAll(']','\\]');
const example=e=>e.id==='A08'?'':e.script==='models.py'?
    'blender -b -t 5 --factory-startup --python-exit-code 1 -P src/models.py -- '+e.id+(e.id==='A06'?'\nnode src/hinge.mjs':'')
    :e.id[0]==='C'?['python src/listen.py ','python src/encode.py ','node src/waves.mjs '].map(x=>x+e.id).join('\n')
    :'node src/'+e.script+(e.id==='D01'?'':' '+e.id)+(['D03','D04','D05','D06'].includes(e.id)?'\npython src/encode.py '+e.id:'');
const ancillary={
 'source.png':'처음 사용한 그림','target.png':'기준 그림','reverse.png':'반대 각도 생성본',
 'corrected.png':'원기록을 보며 다시 쓴 문장','native-zoom.png':'32×32 결과 확대','native.png':'실제 8색 PNG',
 'skin.png':'버튼 스킨','difference.png':'차이가 있는 위치','loop.wav':'반복용 WAV · 8.25초',
 'before-alpha.png':'A 투명 원본','after-alpha.png':'B 투명 원본',
 'before-native.png':'A 실제 크기','after-native.png':'B 실제 크기',
 'before-detail.png':'A 경계 파형','after-detail.png':'B 경계 파형',
 'before-atlas.png':'A 아틀라스','after-atlas.png':'B 아틀라스',
 'before-tile.png':'A 개별 타일','after-tile.png':'B 개별 타일',
 'before-texture.png':'A 텍스처','after-texture.png':'B 텍스처'
};
const link=(p,label)=>'['+md(label)+']('+p+')';
const footer='[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)';
const summary=[
 '# Aideafork Creator Lab',
 '항구 작업실을 배경으로 만든 **'+catalog.length+'개 전후 비교**입니다. 실험 번호를 누르면 두 결과와 제작 조건, 원본 파일, 실행 순서, 참고한 자료가 열립니다.',
 ...Object.entries(groups).map(([g,name])=>'**'+name+'**　'+catalog.filter(x=>x.id[0]===g).map(x=>link('./cases/'+x.id+'/',x.id)).join(' · ')),
 '한 번에 내려받으려면 GitHub에서 **Code → Download ZIP**을 선택하세요. 압축을 풀고 **index.html**을 열면 비교선을 움직이고 메뉴를 겹치거나 소리를 번갈아 들을 수 있습니다. 브라우저에서 보기만 할 때는 설치와 로그인이 필요 없습니다.',
 '[실행 방법](./REPRODUCE.md) · [분석용 목록](./catalog.json) · [원본 입력](./inputs/) · [재현 코드](./src/)',
 '## 먼저 볼 실험',
 '[![고정한 모자와 자유롭게 움직이는 목도리의 비교](./cases/B04/compare.gif)](./cases/B04/)',
 quick.map(id=>{const e=catalog.find(t=>t.id===id);return '- '+link('./cases/'+id+'/',id+' · '+e.name)+'　'+e.caption}).join('\n')
];
for(const [g,heading] of Object.entries(groups)){
 summary.push('## '+heading,'| 실험 | 바꾼 조건과 결과 |\n|---|---|\n'+catalog.filter(c=>c.id[0]===g).map(e=>'| '+link('./cases/'+e.id+'/',e.id+' · '+e.name)+' | '+md(e.caption)+' |').join('\n'));
}
summary.push('## 자료를 읽는 법',
 '해외와 국내의 제작 커뮤니티에서 반복된 질문을 바탕으로 새 예제를 만들었습니다. 세부 문서에서 참고 자료 '+ref.size+'곳과 그중 논문·프리프린트 '+papers.size+'편을 연결했습니다. 검색 발췌로 확인한 항목은 따로 표시했습니다. 커뮤니티 경험과 연구 방법은 문제를 고르는 데 참고했고, 여기 적은 수치는 각 폴더의 실험에서 나왔습니다.',
 '로컬 모델이 낸 값, 이미지와 소리 생성 결과, 사람이 확인할 수 있도록 코드로 재현한 오류를 구분했습니다. 실패한 조건도 남겼습니다. 예제가 작으므로 성공률이나 미적 선호를 전체 작업에 일반화할 수 없습니다.',
 'Codex로 작성하고 실행했습니다. 입력 파일에는 실험용으로 직접 만든 장면, 대사, 짧은 기록, AI 생성 결과만 넣었습니다. 이미지 생성본과 소리의 원본은 다시 생성하지 않아도 비교와 측정에 쓸 수 있습니다.');
save('README.md',summary.join('\n\n'));
for(const [i,e] of catalog.entries()){
 const {id,name,before,after,caption,notes}=e;
 const root='cases/'+id+'/';
 const media=readdirSync(root).filter(f=>!f.endsWith('.md')).sort();
 const has=f=>media.includes(f);
 const links=media.filter(f=>ancillary[f]);
 const script=[];
 if(e.script)script.push(e.script);
 if(id==='A06')script.push('hinge.mjs');
 if(id[0]==='C')script.push('encode.py','waves.mjs','check_media.py');
 if(has('compare.mp4'))script.push('encode.py','check_media.py');
 if(id==='A08')script.push('models.py');
 const doc=['# '+id+' · '+name,e.method+'　|　'+footer,'**'+caption+'**'];
 if(has('compare.mp4'))doc.push('[전체 프레임 MP4](./compare.mp4) · [가벼운 GIF](./compare.gif)　영상에는 소리가 없습니다. 아래 GIF는 두 프레임에 한 장씩 표시합니다.');
 if(has('compare.gif'))doc.push('![왼쪽 A와 오른쪽 B를 동시에 재생](./compare.gif)');
 if(has('before.wav')){
    doc.push('| 들을 파일 | 원음 비교 | 미리듣기 |\n|---|---|---|\n| A · '+before+' | [WAV](./before.wav) | [MP3](./before.mp3) |\n| B · '+after+' | [WAV](./after.wav) | [MP3](./after.mp3) |');
    doc.push('작은 음량부터 들어 보세요. 실제 신호 측정에는 WAV를 사용했습니다. 소리 파일이 GitHub에서 열리지 않으면 파일 페이지의 다운로드를 이용하거나 압축을 푼 뒤 index.html에서 **'+id+'**를 선택하세요.');
 }
 for(const ext of ['glb','obj'])if(has('before.'+ext))doc.push('['+'A 모델 · '+ext.toUpperCase()+'](./before.'+ext+')　['+'B 모델 · '+ext.toUpperCase()+'](./after.'+ext+')　Blender로 가져와 각도를 바꿔 보세요.');
 doc.push('| A · '+md(before)+' | B · '+md(after)+' |\n|---|---|\n| !['+md(before)+'](./before.png) | !['+md(after)+'](./after.png) |');
 if(links.length)doc.push(links.map(f=>link('./'+f,ancillary[f])).join(' · '));
 for(const f of ['native-zoom.png','reverse.png','corrected.png','difference.png','source.png'])if(has(f))doc.push('### '+ancillary[f]+'\n\n!['+ancillary[f]+'](./'+f+')');
 if(has('after-detail.png'))doc.push('| 경계 A | 경계 B |\n|---|---|\n| ![A 확대](./before-detail.png) | ![B 확대](./after-detail.png) |');
 doc.push('## 측정 범위',notes,'[측정값 전체](./metrics.json)');
 if(e.study)doc.push(e.study);
 doc.push('## 다시 해 보기');
 if(e.inputs.length)doc.push('**입력**　'+e.inputs.map(f=>link('../../'+f,basename(f))).join(' · '));
 doc.push('**코드**　'+script.map(f=>link('../../src/'+f,f)).join(' · '));
 if(example(e))doc.push('[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.','~~~sh\n'+example(e)+'\n~~~');
 if(id==='A08')doc.push('A01 모델의 앞면과 오른쪽을 기준으로 삼아 prompts.json에 적은 두 요청을 순서대로 적용했습니다. 세 그림의 그릴, 나사, 점, 노브와 단자 위치를 metrics.json의 표와 대조하세요. 이미지 생성 결과는 실행마다 달라질 수 있습니다.');
 if(['B08','D01','E07'].includes(id))doc.push('이미 생성한 시안이 포함돼 있습니다. 명령은 보관된 이미지에서 측정과 도안 작업을 재현합니다. 새 그림을 만들 때에는 prompts.json에서 사용한 요청을 확인하세요.');
 doc.push('## 참고한 문제와 방법',e.refs.map(x=>'- '+link('<'+x.url+'>',(x.paper?'논문 · ':'')+x.label)+(x.excerpt?'　(검색 발췌 확인)':'')).join('\n'));
 doc.push([i?link('../'+catalog[i-1].id+'/','← '+catalog[i-1].id):null,footer,i+1<catalog.length?link('../'+catalog[i+1].id+'/',catalog[i+1].id+' →'):null].filter(Boolean).join('　'));
 save(root+'README.md',doc.join('\n\n'));
 for(const f of e.inputs)assert(existsSync(f),f);
 e.media=media;e.extras=links.map(f=>[f,ancillary[f]]);e.command=example(e);e.code=script;
}
const data=JSON.stringify({catalog,groups}).replaceAll('<','\\u003c');
save('index.html',read('src/shell.html').replace('<!--LAB-DATA-->',()=>data));
console.log(catalog.length,'case pages, index.html, README.md,',ref.size,'references');
