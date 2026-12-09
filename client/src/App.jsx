import { useEffect, useState } from 'react';

const kunlar = ['Hammasi', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma'];

function App() {
  const [kun, setKun] = useState('Hammasi');
  const [data, setData] = useState(null);
  const [holat, setHolat] = useState(null);

  useEffect(() => {
    const url = kun === 'Hammasi' ? '/api/jadval' : `/api/jadval?kun=${kun}`;
    fetch(url).then((r) => r.json()).then(setData);
  }, [kun]);
  useEffect(() => { fetch('/api/holat').then((r) => r.json()).then(setHolat); }, []);

  return (
    <div className="sahifa">
      <h1>Dars jadvali – M231-24 guruhi</h1>
      <div className="kunlar">
        {kunlar.map((k) => (
          <button key={k} className={k === kun ? 'faol' : ''} onClick={() => setKun(k)}>{k}</button>
        ))}
      </div>
      {data && (
        <>
          <table>
            <thead><tr><th>Kun</th><th>Juftlik</th><th>Fan</th><th>Xona</th></tr></thead>
            <tbody>
              {data.darslar.length === 0 && <tr><td colSpan="4">Bu kunda dars yo‘q</td></tr>}
              {data.darslar.map((d, i) => (
                <tr key={i}><td>{d.kun}</td><td>{d.juftlik}</td><td>{d.fan}</td><td>{d.xona}</td></tr>
              ))}
            </tbody>
          </table>
          <p>Haftalik dars soati: {data.haftalikSoat} soat</p>
        </>
      )}
      {holat && <footer>Muhit: {holat.muhit} · versiya: {holat.versiya} · PID: {holat.pid}</footer>}
    </div>
  );
}

export default App;
