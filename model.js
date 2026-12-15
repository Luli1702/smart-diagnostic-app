// v = [niveau normalisé, fréquence dominante normalisée, 8 fractions d'énergie].
function distance(a,b){
  let s=0;
  for(let i=0;i<10;i++){
    const diff=a[i]-b[i];
    s+=diff*diff;
  }
  return Math.sqrt(s);
}
function classify(samples,v,k,maxDistance){
  if(samples.length<k){
    throw new Error('Pas assez d\'exemples : '+samples.length+' < '+k);
  }
  // Copie pour ne pas modifier le tableau initial.
  const scored=samples.map(s=>({label:s.label,dist:distance(s.v,v)}));
  scored.sort((p,q)=>p.dist-q.dist);
  const neighbors=scored.slice(0,k);
  const votes=[0,0,0];
  for(const n of neighbors) votes[n.label]++;
  const d=neighbors[0].dist;
  let best=0;
  for(let c=1;c<3;c++) if(votes[c]>votes[best]) best=c;
  const majority=votes[best]>k/2;
  const label=(d>maxDistance||!majority)?-1:best;
  return {label,votes,d};
}
