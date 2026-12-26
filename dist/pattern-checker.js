/* Live, advisory checks for a K/T/M feeder-by-needle repeat. No machine certification. */
(()=>{
  const $=id=>document.getElementById(id);
  function analyze(pattern,machineTracks){
    if(!Array.isArray(pattern)||!pattern.length||!Array.isArray(pattern[0]))return {issues:[],tracks:0,needles:0};
    const rows=pattern.length,cols=pattern[0].length,signatures=new Set(),issues=[];
    for(let n=0;n<cols;n++){
      const actions=pattern.map(row=>row[n]);signatures.add(actions.join(''));
      if(!actions.includes('K')){issues.push({level:'review',title:'Needle '+(n+1)+' never knits',detail:'This needle holds its starting loop through the full repeat. Check loop release before sampling.'});continue;}
      let longest=0,current=0;
      for(let i=0;i<rows*2;i++){if(actions[i%rows]==='K')current=0;else{current++;longest=Math.max(longest,current)}}
      longest=Math.min(longest,rows);
      if(longest>=2){
        const start=actions.findIndex((a,i)=>a!=='K'&&actions[(i+rows-1)%rows]==='K'),run=[];
        if(start>=0){let i=start;while(actions[i]!=='K'&&run.length<rows){run.push(actions[i]);i=(i+1)%rows}}
        issues.push({level:'caution',title:'Needle '+(n+1)+' has '+longest+' consecutive held-loop actions',detail:(run.length?run.join(' → '):'T/M sequence')+' before the next Knit. Review accumulated tuck/miss loops and yarn behaviour.'});
      }
    }
    if(signatures.size>machineTracks)issues.push({level:'review',title:signatures.size+' distinct needle action tracks',detail:'The selected machine setting is '+machineTracks+' track(s). Existing cam grouping indicates this repeat exceeds that setting.'});
    return {issues,tracks:signatures.size,needles:cols,feeders:rows};
  }
  function update(pattern,machineTracks){
    const root=$('patternChecker');if(!root)return;
    const result=analyze(pattern,machineTracks),summary=$('patternCheckSummary'),list=$('patternCheckFindings');
    summary.textContent=result.issues.length?result.issues.length+' item(s) to review · '+result.tracks+' action track(s)':'No basic repeat warnings · '+result.tracks+' action track(s)';
    summary.className='pattern-check-summary '+(result.issues.length?'has-issues':'is-clear');list.replaceChildren();
    if(!result.issues.length){const item=document.createElement('li');item.className='checker-clear';item.textContent='Every needle knits within the repeat, and the action-track count is within the selected limit.';list.appendChild(item)}
    else result.issues.forEach(issue=>{const item=document.createElement('li');item.className='checker-'+issue.level;const heading=document.createElement('strong');heading.textContent=issue.title;const detail=document.createElement('span');detail.textContent=issue.detail;item.append(heading,detail);list.appendChild(item)});
    const note=$('patternCheckNote');if(note)note.textContent='Advisory only: this checks the repeat sequence and selected track count. It cannot verify sinkers, cam mechanics, take-down, yarn tension, safe limits or machine compatibility.';
  }
  window.patternChecker={analyze,update};
})();
