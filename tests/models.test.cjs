const {test}=require('node:test');
const {strict:assert}=require('node:assert');
const {TrafficModel,TicketModel}=require('../public/workbench.js');
const {BoidModel,sampleClosed,dft,evaluate,presetShape,StreamModel}=require('../public/labs-extra.js');
test('traffic: light traffic absorbs a disturbance; dense traffic sustains congestion',()=>{
  for(const [n,d,target,congested] of [[12,.4,7,false],[34,.8,0,true],[42,1.2,17,true]]){
    const m=new TrafficModel(n,d);m.trigger(target,2.5);
    for(let i=0;i<1600;i++){m.step();for(let k=0;k<n;k++){const a=m.cars[k],b=m.cars[(k+1)%n],gap=((b.x-a.x+1100)%1100)-4.5;assert(gap>=.74,'safe separation');assert(a.v>=0&&a.v<=20)}}
    assert.equal(m.slow>4,congested);
  }
});
test('ticket: unprotected race can confirm twice, conditional update cannot',()=>{
 for(let mode of ['unsafe','atomic'])for(let a=0;a<=1500;a+=100)for(let b=0;b<=1500;b+=100){
  const m=new TicketModel(mode,a,b);m.start();while(!m.done)m.step();
  assert(m.confirms>=1&&m.confirms<=2);
  if(mode==='atomic')assert.equal(m.confirms,1);
  if(mode==='unsafe'&&Math.abs(a-b)<600)assert.equal(m.confirms,2);
  if(Math.abs(a-b)>600)assert.equal(m.confirms,1);
 }
});
test('swarm: finite coordinates, bounded speed and alignment under all controls',()=>{
 const m=new BoidModel(260);m.align=3;m.cohere=3;m.separate=3;m.radius=140;
 for(let i=0;i<150;i++)m.step({x:500,y:325,mode:i%2?'attract':'repel'});
 assert(m.agents.every(a=>a.x>=0&&a.x<1000&&a.y>=0&&a.y<650&&Math.hypot(a.vx,a.vy)<=3.80001));
 assert(m.order>=0&&m.order<=1.00001);
});
test('Fourier: exact discrete reconstruction, lower RMS error with more terms',()=>{
 for(let name of ['flower','star','butterfly']){
  let pts=presetShape(name),cs=dft(pts);
  const rms=n=>Math.sqrt(pts.reduce((sum,p,j)=>{let q=evaluate(cs,n,j/pts.length);return sum+(p.x-q.x)**2+(p.y-q.y)**2},0)/pts.length);
  assert(rms(160)<1e-9);assert(rms(40)<rms(3));assert(rms(80)<=rms(40)+1e-9);
 }
 assert.deepEqual(sampleClosed([{x:0,y:0},{x:0,y:0}]),[]);
});
test('streaming: fast connection finishes, offline stalls, reconnect resumes',()=>{
 const m=new StreamModel();for(let i=0;i<240;i++)m.step(.05);
 assert(m.played>5&&m.stalls===0);m.bandwidth=0;for(let i=0;i<400;i++)m.step(.05);
 assert(m.stalls>0);assert.equal(m.state,'buffering');const stopped=m.played;
 for(let i=0;i<60;i++)m.step(.05);assert.equal(m.played,stopped);
 m.bandwidth=8;for(let i=0;i<2400;i++)m.step(.05);assert.equal(m.state,'ended');assert.equal(m.played,80);
});
test('adaptive bitrate selects a sustainable smaller segment on constrained link',()=>{
 const m=new StreamModel();m.mode='adaptive';m.bandwidth=1;m.latency=.4;
 for(let i=0;i<600;i++)m.step(.05);
 assert.equal(m.rate,.7);assert.equal(m.stalls,0);assert(m.played>20);
});
