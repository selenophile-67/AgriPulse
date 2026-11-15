import { useEffect, useRef, useState } from 'react';
import { Droplets, Thermometer, Wind, Power, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useFarm } from './farm-context';
import { greenhouseFanState, irrigationPumpState, soilClassification } from '@/lib/agriculture';

function NumberField({ label, value, change, min, max, step = 1 }: { label: string; value: number; change: (value: number) => void; min: number; max: number; step?: number }) {
  return <label className="field">{label}<input type="number" min={min} max={max} step={step} value={value} onChange={e => { const n = Number(e.target.value); if (Number.isFinite(n)) change(Math.min(max, Math.max(min, n))); }} /></label>;
}
function Reading({ label, value }: { label: string; value: string }) {
  return <div className="panel p-5"><p className="text-xs text-muted-foreground">{label}</p><p className="metric-value">{value}</p></div>;
}

export function SmartIoTWorkspace() {
  const { moisture, setMoisture, minimum, setMinimum, pump, setPump, automatic, setAutomatic } = useFarm();
  const [tab, setTab] = useState('Smart irrigation');
  const [maximum, setMaximum] = useState(65);
  const [temperature, setTemperature] = useState(26);
  const [threshold, setThreshold] = useState(27);
  const [humidity, setHumidity] = useState(72);
  const [autoFan, setAutoFan] = useState(false);
  const [manualFan, setManualFan] = useState(false);
  const [ph, setPh] = useState(6.7);
  const [nitrogen, setNitrogen] = useState(82);
  const [phosphorus, setPhosphorus] = useState(34);
  const [potassium, setPotassium] = useState(145);
  const [history, setHistory] = useState<{ id: number; time: string; action: string; moisture: number }[]>([]);
  const [samples, setSamples] = useState<{ id: number; ph: number; nitrogen: number; phosphorus: number; potassium: number }[]>([]);
  const lastPump = useRef(pump);
  const fan = autoFan ? greenhouseFanState(temperature, threshold) : manualFan;

  useEffect(() => {
    if (automatic) setPump(irrigationPumpState(moisture, minimum, maximum, pump));
  }, [automatic, moisture, minimum, maximum, pump, setPump]);
  useEffect(() => {
    if (lastPump.current === pump) return;
    lastPump.current = pump;
    setHistory(v => [{ id: Date.now(), time: new Date().toLocaleTimeString('en-IN'), action: `${automatic ? 'Automatic' : 'Manual'} pump ${pump ? 'started' : 'stopped'}`, moisture }, ...v].slice(0, 20));
  }, [pump, automatic, moisture]);

  return <>
    <div className="module-tabs">{['Smart irrigation', 'Soil health', 'Greenhouse'].map(name => <Button key={name} variant={tab === name ? 'default' : 'ghost'} size="sm" onClick={() => setTab(name)}>{name}</Button>)}</div>
    <div className="simulation-notice"><Activity size={16} className="shrink-0" />Simulated readings and controls · No physical hardware connected.</div>
    {tab === 'Smart irrigation' ? <>
      <div className="metrics-grid"><Reading label="Soil moisture" value={`${moisture}%`} /><Reading label="Soil temperature" value="26°C" /><Reading label="Water tank · simulated" value="78%" /><Reading label="Water pump" value={pump ? 'Running' : 'Standby'} /></div>
      <div className="dashboard-columns">
        <section className="panel p-6"><h2 className="text-xl mb-5">Irrigation control</h2>
          <label className="flex items-center justify-between border-b border-border pb-5">Automatic irrigation<input aria-label="Automatic irrigation" type="checkbox" checked={automatic} onChange={e => setAutomatic(e.target.checked)} className="size-5 accent-primary" /></label>
          <div className="form-grid mt-5"><NumberField label="Minimum moisture (%)" value={minimum} change={setMinimum} min={0} max={maximum - 1} /><NumberField label="Maximum moisture (%)" value={maximum} change={setMaximum} min={minimum + 1} max={100} /></div>
          <label className="field mt-6">Simulated moisture: {moisture}%<input aria-label="Simulated moisture" type="range" min={0} max={100} value={moisture} onChange={e => setMoisture(Number(e.target.value))} /></label>
          <progress aria-label="Soil moisture level" className="sensor-progress mt-3" value={moisture} max={100} />
          <p role="status" className={`text-xs mt-5 ${moisture < minimum ? 'text-warning' : 'text-primary'}`}>{moisture < minimum ? 'Low moisture alert · Irrigation recommended.' : pump ? 'Irrigation continues until the maximum threshold.' : 'Moisture is above the minimum threshold.'}</p>
          <Button className="mt-5" disabled={automatic} onClick={() => setPump(!pump)}><Power />{pump ? 'Stop pump' : 'Start pump'}</Button>
        </section>
        <section className="panel p-6"><h2 className="text-xl mb-5">Irrigation history</h2><span className="status-pill info">Session simulation</span>{history.length ? <ul className="mt-4">{history.map(item => <li key={item.id} className="py-4 border-b border-border"><p className="font-medium flex gap-2 items-center"><Droplets size={15} className="text-primary" />{item.action}</p><p className="text-xs text-muted-foreground mt-2">{item.time} · Moisture {item.moisture}%</p></li>)}</ul> : <p className="text-muted-foreground mt-8">No irrigation events in this session.</p>}<div className="mt-6 border-t border-border pt-5"><p className="text-xs text-muted-foreground">Automatic start / stop</p><p className="text-xl mt-2">Below {minimum}% / at {maximum}%</p></div></section>
      </div>
    </> : tab === 'Greenhouse' ? <>
      <div className="metrics-grid"><Reading label="Temperature" value={`${temperature}°C`} /><Reading label="Humidity" value={`${humidity}%`} /><Reading label="Light · simulated" value="18,400 lux" /><Reading label="Ventilation" value={fan ? 'Fan on' : 'Fan off'} /></div>
      <div className="dashboard-columns"><section className="panel p-6"><h2 className="text-xl mb-5">Greenhouse climate</h2><label className="flex justify-between items-center border-b border-border pb-5">Automatic ventilation<input aria-label="Automatic ventilation" type="checkbox" checked={autoFan} onChange={e => setAutoFan(e.target.checked)} className="size-5 accent-primary" /></label><div className="form-grid mt-5"><NumberField label="Simulated temperature (°C)" value={temperature} change={setTemperature} min={0} max={50} /><NumberField label="Temperature threshold (°C)" value={threshold} change={setThreshold} min={10} max={45} /><NumberField label="Simulated humidity (%)" value={humidity} change={setHumidity} min={0} max={100} /></div><Button className="mt-5" disabled={autoFan} onClick={() => setManualFan(!manualFan)}><Wind />{fan ? 'Stop ventilation' : 'Start ventilation'}</Button></section><section className="panel p-6"><h2 className="text-xl mb-5">Climate alerts</h2><div className="greenhouse-scene"><Thermometer size={36} /><div className="flex gap-4"><Wind size={36} className={fan ? 'fan-active' : ''} /><Droplets size={36} /></div><p className="text-xl">{fan ? 'Ventilation running' : 'Ventilation standby'}</p></div><p role="status" className="mt-5 text-warning">{temperature > threshold ? 'Temperature above threshold · Ventilation recommended.' : 'Temperature within the configured threshold.'}</p><p className="mt-3 text-xs text-muted-foreground">{humidity > 80 ? 'High humidity · Inspect for fungal symptoms and improve airflow.' : humidity < 40 ? 'Low humidity · Review crop-specific misting needs.' : 'Humidity within the demonstration range.'}</p></section></div>
    </> : <>
      <div className="metrics-grid"><Reading label="Nitrogen" value={`${nitrogen} mg/kg`} /><Reading label="Phosphorus" value={`${phosphorus} mg/kg`} /><Reading label="Potassium" value={`${potassium} mg/kg`} /><Reading label="Soil pH" value={String(ph)} /></div>
      <div className="dashboard-columns"><section className="panel p-6"><h2 className="text-xl mb-5">Manual soil test</h2><div className="form-grid"><NumberField label="Soil pH" value={ph} change={setPh} min={0} max={14} step={0.1} /><NumberField label="Nitrogen (mg/kg)" value={nitrogen} change={setNitrogen} min={0} max={300} /><NumberField label="Phosphorus (mg/kg)" value={phosphorus} change={setPhosphorus} min={0} max={200} /><NumberField label="Potassium (mg/kg)" value={potassium} change={setPotassium} min={0} max={400} /></div><h3 className="text-xl mt-6">{soilClassification(ph)} soil</h3><p className="text-xs text-muted-foreground mt-3">Obtain crop-specific soil laboratory guidance before applying amendments or fertilizer.</p><Button className="mt-5" onClick={() => setSamples(v => [{ id: Date.now(), ph, nitrogen, phosphorus, potassium }, ...v])}><PlusIcon />Record session sample</Button></section><section className="panel p-6"><h2 className="text-xl mb-5">Soil sample history</h2>{samples.length ? samples.map((sample, i) => <div key={sample.id} className="border-b border-border py-4"><p className="font-medium">Sample {samples.length - i} · pH {sample.ph}</p><p className="text-xs text-muted-foreground mt-2">N {sample.nitrogen} · P {sample.phosphorus} · K {sample.potassium} mg/kg</p></div>) : <p className="text-muted-foreground">No manual samples recorded in this session.</p>}</section></div>
    </>}
  </>;
}
function PlusIcon() { return <Activity size={16} />; }