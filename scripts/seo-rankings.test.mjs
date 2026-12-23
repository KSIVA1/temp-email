import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,mkdirSync,writeFileSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { hash,targetFingerprint,validateRankingSnapshot,evidenceVerifier,rankingProgress } from './lib/seo-rankings.mjs';
const config={site:'https://example.com',engine:'Google',country:'US',language:'en',primaryDevice:'desktop',measurementTimeZone:'America/Chicago',confirmationDays:7,maxOrganicRank:10,targets:[{query:'synthetic query',path:'/',priority:true,category:'Test',selectedOn:'2026-10-13'}]};
const now=new Date('2026-10-13T22:00:00Z');
function fixture(t,{counts=[8,1],found=true,day='2026-10-13'}={}) {
  const root=mkdtempSync(join(tmpdir(),'ifn-seo-test-'));t.after(()=>rmSync(root,{recursive:true,force:true}));const folder='.seo-cache/daily/'+day;mkdirSync(join(root,folder),{recursive:true});
  const at=day+'T20:00:00.000Z',pages=counts.map((count,i)=>({page:i+1,observedAt:at,searchUrl:'https://www.google.com/search?q=synthetic+query&gl=us&hl=en&pws=0'+(i?'&start='+i*10:''),nextSearchUrl:'https://www.google.com/search?q=synthetic+query&gl=us&hl=en&pws=0&start='+(i+1)*10,locationEvidence:'Frisco, TX - From your IP address',organicWebResultsVerified:true,organicEvidence:'Synthetic unit test; no measured ranking.',results:Array.from({length:count},(_,j)=>({title:'Synthetic result '+i+'-'+j,url:found&&i===counts.length-1&&j===count-1?'https://example.com/':'https://competitor.example/'+i+'/'+j}))}));
  for(const p of pages){const dom='synthetic query\nSign in\nPrevious\nFrisco, TX - From your IP address\n'+p.results.map(r=>r.title).join('\n');const screenshot=Buffer.from('synthetic test screenshot');p.domEvidence=folder+'/p'+p.page+'.md';p.domSha256=hash(dom);p.screenshot=folder+'/p'+p.page+'.png';p.screenshotSha256=hash(screenshot);writeFileSync(join(root,p.domEvidence),dom);writeFileSync(join(root,p.screenshot),screenshot);}
  const rank=counts.reduce((a,b)=>a+b,0),r={query:'synthetic query',path:'/',observedAt:at,searchUrl:pages.at(-1).searchUrl,status:found?'observed':'absent_first_page',exactOrganicRank:found?rank:null,rankedUrl:found?'https://example.com/':null,resultPage:found?pages.length:null,rankWithinPage:found?counts.at(-1):null,checkedThroughPage:pages.length,checkedThroughRank:rank,organicWebResultsVerified:true,source:'google_us_serp'};
  const source={engine:'Google',country:'US',language:'en',device:'desktop',site:config.site,observations:[{...r,pages,results:pages.flatMap(p=>p.results)}]};const raw=JSON.stringify(source);r.evidence={path:folder+'/source.json',sha256:hash(raw)};writeFileSync(join(root,r.evidence.path),raw);
  const s={version:1,day,site:config.site,engine:'Google',country:'US',language:'en',device:'desktop',targetFingerprint:targetFingerprint(config),observations:[r]};return {root,s,r,source,verify:evidenceVerifier(root)};
}
test('actual page two rank nine is valid but cannot satisfy first page',t=>{const f=fixture(t);assert.deepEqual(validateRankingSnapshot(config,f.s,now,f.verify),[]);assert.equal(rankingProgress(config,[f.s],now,f.verify).streaks[0].consecutiveTargetDays,0);});
test('four inspected pages establish absence with a null rank',t=>{const f=fixture(t,{counts:[9,10,8,7],found:false});assert.deepEqual(validateRankingSnapshot(config,f.s,now,f.verify),[]);assert.equal(f.r.exactOrganicRank,null);});
test('incomplete absence retains real depth and no invented rank',t=>{const f=fixture(t,{counts:[9],found:false});assert.deepEqual(validateRankingSnapshot(config,f.s,now,f.verify),[]);assert.equal(f.r.checkedThroughPage,1);f.r.exactOrganicRank=41;assert.ok(validateRankingSnapshot(config,f.s,now,f.verify).length);});
test('unknown with no checked pages needs an explicit gap reason',t=>{const f=fixture(t);Object.assign(f.r,{status:'unknown',exactOrganicRank:null,rankedUrl:null,resultPage:null,rankWithinPage:null,checkedThroughPage:0,checkedThroughRank:0,evidence:null,reason:'Verification challenge stopped further queries.'});assert.deepEqual(validateRankingSnapshot(config,f.s,now,f.verify),[]);delete f.r.reason;assert.ok(validateRankingSnapshot(config,f.s,now,f.verify).length);});
for(const kind of ['source','DOM','screenshot'])test('rejects modified '+kind+' evidence',t=>{const f=fixture(t);const path=kind==='source'?f.r.evidence.path:kind==='DOM'?f.source.observations[0].pages[0].domEvidence:f.source.observations[0].pages[0].screenshot;writeFileSync(join(f.root,path),'changed');assert.ok(validateRankingSnapshot(config,f.s,now,f.verify).length);});
test('absence also requires evidence integrity',t=>{const f=fixture(t,{found:false});f.r.evidence.sha256='0'.repeat(64);assert.ok(validateRankingSnapshot(config,f.s,now,f.verify).length);});
test('missing artifact is a validation failure',t=>{const f=fixture(t);rmSync(join(f.root,f.source.observations[0].pages[1].domEvidence));assert.ok(validateRankingSnapshot(config,f.s,now,f.verify).length);});
for(const change of [{country:'GB'},{device:'mobile'},{language:'fr'},{day:'2026-10-14'},{targetFingerprint:'changed'}])test('rejects incompatible '+JSON.stringify(change),t=>{const f=fixture(t);Object.assign(f.s,change);assert.ok(validateRankingSnapshot(config,f.s,now,f.verify).length);});
test('rejects missing or duplicate queries',t=>{const f=fixture(t);f.s.observations=[];assert.ok(validateRankingSnapshot(config,f.s,now,f.verify).length);f.s.observations=[f.r,f.r];assert.ok(validateRankingSnapshot(config,f.s,now,f.verify).length);});
test('a target selected later does not invalidate earlier snapshots',t=>{const f=fixture(t);const later=selectedOn=>({...config,targets:[...config.targets,{query:'later target',path:'/later/',priority:false,selectedOn}]});assert.equal(targetFingerprint(later('2026-10-14')),targetFingerprint(config));assert.deepEqual(validateRankingSnapshot(later('2026-10-14'),f.s,now,f.verify),[]);assert.deepEqual(validateRankingSnapshot(later('2026-10-13'),f.s,now,f.verify),['Missing query: later target']);});
test('rejects invented page or within-page position',t=>{const f=fixture(t);f.r.resultPage=1;assert.ok(validateRankingSnapshot(config,f.s,now,f.verify).length);});
test('changed watchlists never inherit completion',t=>{const f=fixture(t);const c={...config,targets:[...config.targets,{query:'new target',path:'/new/',priority:true}]};assert.notEqual(targetFingerprint(c),targetFingerprint(config));assert.equal(rankingProgress(c,[f.s],now,f.verify).readyForEvidenceReview,false);});
test('requires seven consecutive compatible dates including today',()=>{const snapshots=Array.from({length:7},(_,i)=>{const day='2026-10-'+String(13-i).padStart(2,'0');return {version:1,day,engine:'Google',country:'US',language:'en',device:'desktop',targetFingerprint:targetFingerprint(config),observations:[{query:'synthetic query',path:'/',status:'observed',exactOrganicRank:1,rankedUrl:'https://example.com/',resultPage:1,rankWithinPage:1,checkedThroughPage:1,checkedThroughRank:1,organicWebResultsVerified:true,source:'google_us_serp',observedAt:day+'T20:00:00Z',searchUrl:'https://www.google.com/search?q=synthetic+query&gl=us&hl=en&pws=0'}]};});assert.equal(rankingProgress(config,snapshots,now,()=>true).readyForEvidenceReview,true);assert.equal(rankingProgress(config,snapshots.slice(1),now,()=>true).readyForEvidenceReview,false);assert.equal(rankingProgress(config,snapshots.filter(s=>s.day!=='2026-10-10'),now,()=>true).readyForEvidenceReview,false);assert.equal(rankingProgress(config,[...snapshots,snapshots[0]],now,()=>true).readyForEvidenceReview,false);assert.equal(rankingProgress(config,snapshots,now,()=>true).goalVerified,false);});

test('manual completion review is tied to every exact daily snapshot and current scope',async()=>{
 const {verifyEvidenceReview}=await import('./lib/seo-rankings.mjs');const progress={today:'2026-10-13',readyForEvidenceReview:true};
 const days=Array.from({length:7},(_,i)=>({day:'2026-10-'+String(13-i).padStart(2,'0'),snapshotSha256:hash('synthetic '+i)}));
 const snapshots=days.map(d=>({day:d.day,targetFingerprint:targetFingerprint(config),fileSha256:d.snapshotSha256}));
 const review={targetFingerprint:targetFingerprint(config),reviewedAt:'2026-10-13T21:00:00Z',reviewerKind:'agent',organicOriginalsManuallyReviewed:true,notes:'Synthetic unit review only.',days};
 assert.equal(verifyEvidenceReview(config,progress,review,snapshots,now),true);
 assert.equal(verifyEvidenceReview(config,{...progress,readyForEvidenceReview:false},review,snapshots,now),false);
 assert.equal(verifyEvidenceReview(config,progress,{...review,reviewedAt:'2026-10-12T21:00:00Z'},snapshots,now),false);
 assert.equal(verifyEvidenceReview(config,progress,{...review,days:days.slice(1)},snapshots,now),false);
 snapshots[0].fileSha256=hash('modified');assert.equal(verifyEvidenceReview(config,progress,review,snapshots,now),false);
});

test('snapshot label escaping preserves actual result text without accepting changed titles',t=>{
  const f=fixture(t,{counts:[1],found:false}),page=f.source.observations[0].pages[0];
  page.results[0].title="Don't lose your inbox";
  f.source.observations[0].results=page.results;
  const dom="synthetic query\nSign in\nFrisco, TX - From your IP address\nheading 'Don''t lose your  inbox'";
  page.domSha256=hash(dom);writeFileSync(join(f.root,page.domEvidence),dom);
  let raw=JSON.stringify(f.source);f.r.evidence.sha256=hash(raw);writeFileSync(join(f.root,f.r.evidence.path),raw);
  assert.deepEqual(validateRankingSnapshot(config,f.s,now,f.verify),[]);
  page.results[0].title="Don't lose your account";
  raw=JSON.stringify(f.source);f.r.evidence.sha256=hash(raw);writeFileSync(join(f.root,f.r.evidence.path),raw);
  assert.ok(validateRankingSnapshot(config,f.s,now,f.verify).length);
});


test('snapshot double-quote escaping preserves labels but rejects different quoted words',t=>{
  const f=fixture(t,{counts:[1],found:false}),page=f.source.observations[0].pages[0];
  page.results[0].title='A "disposable" inbox';f.source.observations[0].results=page.results;
  const dom='synthetic query\nSign in\nFrisco, TX - From your IP address\nheading "A '+String.fromCharCode(92,92)+'"disposable'+String.fromCharCode(92,92)+'" inbox"';
  page.domSha256=hash(dom);writeFileSync(join(f.root,page.domEvidence),dom);
  let raw=JSON.stringify(f.source);f.r.evidence.sha256=hash(raw);writeFileSync(join(f.root,f.r.evidence.path),raw);
  assert.deepEqual(validateRankingSnapshot(config,f.s,now,f.verify),[]);
  page.results[0].title='A "permanent" inbox';raw=JSON.stringify(f.source);f.r.evidence.sha256=hash(raw);writeFileSync(join(f.root,f.r.evidence.path),raw);
  assert.ok(validateRankingSnapshot(config,f.s,now,f.verify).length);
});
