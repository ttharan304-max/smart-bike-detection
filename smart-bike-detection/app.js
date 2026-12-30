const el = id => document.getElementById(id);
let bikes=0, scans=0, timer=null, entries=[];
function preview() {
  el('distanceValue').textContent=el('distance').value+' cm';
  el('marker').textContent=({bike:'🚲',person:'🚶',none:'·'})[el('object').value];
  el('marker').style.transform='translateX('+((Number(el('distance').value)-150)/2)+'px)';
}
function scan() {
  const distance=Number(el('distance').value), object=el('object').value;
  const detected=object==='bike' && distance<=150;
  scans++; if(detected) bikes++;
  const result=detected?'Bicycle detected':object==='none'?'No object':distance>150?'Outside detection range':'Non-bicycle object';
  el('status').textContent=result+' · '+distance+' cm';
  el('count').textContent=bikes; el('scans').textContent=scans;
  entries.unshift(new Date().toLocaleTimeString()+' · '+result+' · '+distance+' cm');
  entries=entries.slice(0,30);
  el('log').replaceChildren(...entries.map(entry=>{const li=document.createElement('li');li.textContent=entry;return li;}));
}
function stop() {if(timer!==null) clearInterval(timer);timer=null;el('auto').textContent='Start continuous scans';}
el('auto').onclick=()=>{if(timer!==null){stop();return;} scan();timer=setInterval(scan,2000);el('auto').textContent='Stop continuous scans';};
el('scan').onclick=scan;
el('reset').onclick=()=>{stop();bikes=0;scans=0;entries=[];el('count').textContent='0';el('scans').textContent='0';el('log').replaceChildren();el('status').textContent='Ready to scan.';el('object').value='bike';el('distance').value=80;preview();};
el('distance').oninput=preview;el('object').onchange=preview;preview();
