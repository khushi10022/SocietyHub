import React, { useEffect, useRef, useState } from 'react';
import { useData } from '../../context/DataContext';
import { Card, CardHeader, CardBody } from '../common/UI';
import IssueDetailModal from './IssueDetailModal';
import { STATUS_COLOR, CAT_EMOJI } from '../../utils/helpers';

export default function SharedMapPage() {
  const { issues } = useData();
  const mapRef = useRef(null);
  const leafletMap = useRef(null);
  const markersRef = useRef([]);
  const [filter, setFilter] = useState('all');
  const [selectedIssue, setSelectedIssue] = useState(null);

  useEffect(() => {
    if (!window.L || leafletMap.current) return;
    const L = window.L;
    const center = issues.length ? [issues[0].lat, issues[0].lng] : [25.5941, 85.1376];
    leafletMap.current = L.map(mapRef.current).setView(center, 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap', maxZoom: 19 }).addTo(leafletMap.current);
    return () => { if (leafletMap.current) { leafletMap.current.remove(); leafletMap.current = null; } };
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (!leafletMap.current || !window.L) return;
    const L = window.L;
    markersRef.current.forEach(m => leafletMap.current.removeLayer(m));
    markersRef.current = [];

    const filtered = filter === 'all' ? issues :
      filter === 'open' ? issues.filter(i => i.status === 'Open') :
      filter === 'progress' ? issues.filter(i => ['In progress', 'Assigned'].includes(i.status)) :
      issues.filter(i => i.status === 'Resolved');

    filtered.forEach(issue => {
      const color = issue.upvotes >= 10 ? '#a78bfa' : STATUS_COLOR[issue.status] || '#8892a4';
      const emoji = CAT_EMOJI[issue.category] || '📌';
      const icon = L.divIcon({
        html: `<div style="width:30px;height:30px;border-radius:50%;background:${color};border:2px solid rgba(255,255,255,0.8);display:flex;align-items:center;justify-content:center;font-size:13px;box-shadow:0 2px 10px rgba(0,0,0,0.5);cursor:pointer">${emoji}</div>`,
        className: '', iconSize: [30, 30], iconAnchor: [15, 15],
      });
      const marker = L.marker([issue.lat, issue.lng], { icon }).addTo(leafletMap.current);
      marker.bindPopup(`<div style="min-width:200px;padding:4px"><div style="font-weight:600;font-size:13px;margin-bottom:4px">${issue.title}</div><div style="font-size:11px;color:#8892a4">${issue.category} · ${issue.severity} · ${issue.status}</div><div style="font-size:11px;color:#8892a4;margin-top:2px">▲ ${issue.upvotes} verifications</div></div>`);
      marker.on('click', () => setSelectedIssue(issue));
      markersRef.current.push(marker);
    });
  }, [issues, filter]);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 32px 60px' }} className="fade-in">
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Live issue map</h1>
      <p style={{ fontSize: 13.5, color: 'var(--muted)', marginBottom: 24 }}>Real-time view of all reported issues. Click any pin for details.</p>

      <Card>
        <CardHeader title="Map" icon="🗺️" right={
          <select value={filter} onChange={e => setFilter(e.target.value)} style={{ background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 8, color: 'var(--text)', fontSize: 12, padding: '5px 10px' }}>
            <option value="all">All issues</option>
            <option value="open">Open only</option>
            <option value="progress">In progress</option>
            <option value="resolved">Resolved</option>
          </select>
        } />
        <div ref={mapRef} style={{ height: 460 }} />
        <div style={{ display: 'flex', gap: 16, padding: '12px 20px', background: 'var(--bg3)', borderTop: '1px solid var(--border)', flexWrap: 'wrap' }}>
          {[['Open', '#ef4444'], ['In progress', '#f59e0b'], ['Resolved', '#22c55e'], ['Verified (10+)', '#a78bfa']].map(([label, color]) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--muted)' }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: color }} />{label}
            </div>
          ))}
        </div>
      </Card>

      {selectedIssue && <IssueDetailModal issue={selectedIssue} onClose={() => setSelectedIssue(null)} />}
    </div>
  );
}
