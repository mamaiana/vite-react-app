import React, { useState } from 'react';
export default function App() {
  const [flourGrams, setFlourGrams] = useState(500);
  const [hydration, setHydration] = useState(70);
  const [starterGrams, setStarterGrams] = useState(100);
  const [roomTemp, setRoomTemp] = useState(23);
  const [result, setResult] = useState(null);
  function computeSchedule() {
    const Tref = 23;
    const Q10 = 2.0;
    let refBulk = 3.5;
    const starterPct = (starterGrams / flourGrams) * 100;
    const starterAdjustment = 1 + ((20 - starterPct)/5)*0.10;
    const hydrationAdjustment = 1 + ((70 - hydration)/10)*0.08;
    let adjustedRefBulk = refBulk*starterAdjustment*hydrationAdjustment;
    const tempFactor = Math.pow(Q10,(Tref-roomTemp)/10);
    const bulkHours = adjustedRefBulk*tempFactor;
    const bulkMinutes = Math.round(bulkHours*60);
    const foldCount = Math.min(6, Math.max(3, Math.round(bulkMinutes/45)));
    const foldInterval = Math.min(60, Math.round(bulkMinutes/foldCount));
    const preshapeMins = 20;
    const benchRestMins = 20;
    const finalRoomRef = 2.5;
    const finalRoomMins = Math.round(finalRoomRef*60*tempFactor);
    const coldMin = 8*60;
    const coldMax = 14*60;
    setResult({bulkMinutes, foldCount, foldInterval, preshapeMins, benchRestMins, finalRoomMins, coldRange:[coldMin,coldMax]});
  }
  return (<div style={{padding:'20px',fontFamily:'sans-serif'}}>
    <h1>Mamaiana</h1>
    <label>Făină (g)<input type="number" value={flourGrams} onChange={e=>setFlourGrams(+e.target.value)}/></label><br/>
    <label>Hidratare (%)<input type="range" min={50} max={90} value={hydration} onChange={e=>setHydration(+e.target.value)}/>{hydration}%</label><br/>
    <label>Maia (g)<input type="number" value={starterGrams} onChange={e=>setStarterGrams(+e.target.value)}/></label><br/>
    <label>Temperatura camerei (°C)<input type="number" value={roomTemp} onChange={e=>setRoomTemp(+e.target.value)}/></label><br/>
    <button onClick={computeSchedule}>Calculează program</button>
    {result && <div>
      <p>Fermentație bulk: {result.bulkMinutes} min</p>
      <p>Împachetări: {result.foldCount} la ~{result.foldInterval} min</p>
      <p>Preformare: {result.preshapeMins} min</p>
      <p>Bench rest: {result.benchRestMins} min</p>
      <p>Dospire finală: {result.finalRoomMins} min</p>
      <p>Cold retard: {result.coldRange[0]}–{result.coldRange[1]} min</p>
    </div>}
  </div>);
}