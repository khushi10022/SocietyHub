import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Card, CardHeader, CardBody, Btn, Spinner, Select, Input, Textarea } from '../../components/common/UI';
import { createIssue, classifyIssue } from '../../utils/api';
import { useData } from '../../context/DataContext';
import { CATEGORIES, SEVERITIES } from '../../utils/helpers';


export default function ResidentReport() {
  const { fetchAll } = useData();
  const navigate = useNavigate();
  const mapRef = useRef(null);
  const leafletMap = useRef(null);
  const markerRef = useRef(null);

  const [form, setForm] = useState({ title: '', description: '', category: '', severity: '', priority: '' });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [lat, setLat] = useState(25.5941);
  const [lng, setLng] = useState(85.1376);
  const [anonymous, setAnonymous] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [recording, setRecording] = useState(false);

  useEffect(() => {
    if (!window.L || leafletMap.current) return;
    const L = window.L;
    leafletMap.current = L.map(mapRef.current).setView([lat, lng], 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(leafletMap.current);
    markerRef.current = L.marker([lat, lng], { draggable: true }).addTo(leafletMap.current);
    markerRef.current.on('dragend', e => { const p = e.target.getLatLng(); setLat(p.lat); setLng(p.lng); });
    leafletMap.current.on('click', e => { setLat(e.latlng.lat); setLng(e.latlng.lng); markerRef.current.setLatLng([e.latlng.lat, e.latlng.lng]); });
    return () => { if (leafletMap.current) { leafletMap.current.remove(); leafletMap.current = null; } };
    // eslint-disable-next-line
  }, []);

  function handleFile(f) {
    if (!f) return;
    setFile(f);
    const reader = new FileReader();
    reader.onload = e => setPreview(e.target.result);
    reader.readAsDataURL(f);
    runGemini(f);
  }

  async function runGemini(f) {
    setAiLoading(true);
    setAiResult(null);
    try {
      const formData = new FormData();
      formData.append('image', f);
      const res = await classifyIssue(formData);
      applyAi(res.data.data, res.data.data.source === 'gemini');
    } catch (err) {
      applyAi(demoAi(), false);
    }
    setAiLoading(false);
  }

  function applyAi(result, isReal) {
    setAiResult({ ...result, source: isReal ? 'gemini' : 'demo' });
    setForm(f => ({ ...f, title: f.title || result.title || '', category: result.category || f.category, severity: result.severity || f.severity }));
  }

  function demoAi() {
    const opts = [
      { category: 'Road damage', severity: 'High', title: 'Large pothole on road surface', description: 'Significant road damage visible.', confidence: 91, urgencyScore: 7, department: 'Roads & Infrastructure', estimatedAffectedPeople: 200 },
      { category: 'Water leakage', severity: 'Critical', title: 'Burst water pipeline flooding', description: 'Major pipeline rupture causing flooding.', confidence: 88, urgencyScore: 9, department: 'Municipal Water Board', estimatedAffectedPeople: 500 },
      { category: 'Maintenance', severity: 'Medium', title: 'Lift not functioning properly', description: 'Elevator stopping intermittently.', confidence: 89, urgencyScore: 6, department: 'Maintenance Office', estimatedAffectedPeople: 80 },
    ];
    return opts[Math.floor(Math.random() * opts.length)];
  }

  function fileToBase64(f) {
    return new Promise((res, rej) => { const r = new FileReader(); r.onload = e => res(e.target.result.split(',')[1]); r.onerror = rej; r.readAsDataURL(f); });
  }

  function getCurrentLocation() {
    if (!navigator.geolocation) return toast.error('Geolocation not supported');
    navigator.geolocation.getCurrentPosition(pos => {
      const { latitude, longitude } = pos.coords;
      setLat(latitude); setLng(longitude);
      if (leafletMap.current) { leafletMap.current.setView([latitude, longitude], 16); markerRef.current.setLatLng([latitude, longitude]); }
      toast.success('Location updated');
    }, () => toast.error('Location access denied'));
  }

  function toggleVoiceNote() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      return toast.error('Voice input not supported in this browser');
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.onstart = () => setRecording(true);
    recognition.onend = () => setRecording(false);
    recognition.onresult = e => {
      const transcript = e.results[0][0].transcript;
      setForm(f => ({ ...f, description: f.description ? f.description + ' ' + transcript : transcript }));
      toast.success('Voice note transcribed');
    };
    recognition.start();
  }

  async function handleSubmit() {
    if (!form.title.trim()) return toast.error('Please add a title');
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('description', form.description);
      fd.append('category', form.category);
      fd.append('priority', form.severity);
      fd.append('lat', lat); fd.append('lng', lng);
      fd.append('anonymous', anonymous);
      if (file) fd.append('image', file);
      const res = await createIssue(fd);
      toast.success(`Issue reported! ${res.data.pointsEarned ? `+${res.data.pointsEarned} points earned.` : ''} Routed to ${res.data.data.authority}`);
      if (res.data.duplicateWarning) toast(res.data.duplicateWarning, { icon: '⚠️', duration: 5000 });
      fetchAll();
      navigate('/resident/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to submit. Try again.');
    }
    setSubmitting(false);
  }

  const sevColor = { Low: 'var(--green)', Medium: 'var(--amber)', High: 'var(--red)', Critical: 'var(--red)' };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '28px 32px 60px' }} className="fade-in">
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Report a community issue</h1>
      <p style={{ fontSize: 13.5, color: 'var(--muted)', marginBottom: 24 }}>Upload a photo, drop your location — Gemini AI classifies automatically.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }} className="report-grid">
        <Card>
          <CardHeader title="Issue details" icon="📸" right={<span style={{ fontSize: 10, background: 'rgba(99,102,241,0.1)', color: 'var(--accent2)', border: '1px solid rgba(99,102,241,0.2)', padding: '2px 8px', borderRadius: 20 }}>✦ Gemini AI</span>} />
          <CardBody>
            <div onClick={() => document.getElementById('fileInput').click()}
              onDragOver={e => { e.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)}
              onDrop={e => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
              style={{ border: `2px dashed ${dragOver ? 'var(--accent)' : 'var(--border2)'}`, borderRadius: 12, padding: preview ? 8 : 28, textAlign: 'center', cursor: 'pointer', marginBottom: 14 }}>
              <input id="fileInput" type="file" accept="image/*,video/*" style={{ display: 'none' }} onChange={e => handleFile(e.target.files[0])} />
              {preview ? <img src={preview} alt="" style={{ width: '100%', maxHeight: 200, objectFit: 'cover', borderRadius: 10 }} /> : (
                <>
                  <div style={{ fontSize: 30, marginBottom: 8 }}>📷</div>
                  <div style={{ fontSize: 13, color: 'var(--muted)' }}>Tap or drag to upload photo/video<br /><span style={{ fontSize: 11 }}>Gemini will auto-classify your issue</span></div>
                </>
              )}
            </div>

            {(aiLoading || aiResult) && (
              <div style={{ background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.18)', borderRadius: 12, padding: '12px 16px', marginBottom: 14 }}>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--accent2)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>✦ Gemini AI Analysis {aiLoading && <Spinner size={12} />}</div>
                {aiResult && !aiLoading && (
                  <>
                    {[['Category', aiResult.category, 'var(--accent2)'], ['Severity', aiResult.severity, sevColor[aiResult.severity]], ['Department', aiResult.department, 'var(--text)'], ['Confidence', `${aiResult.confidence}%`, 'var(--green)']].map(([k, v, c]) => (
                      <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: 12 }}><span style={{ color: 'var(--muted)' }}>{k}</span><span style={{ color: c, fontWeight: 500 }}>{v}</span></div>
                    ))}
                    <div style={{ marginTop: 8, fontSize: 11, color: 'var(--muted)', lineHeight: 1.5 }}>{aiResult.description}</div>
                  </>
                )}
              </div>
            )}

            <Input label="Issue title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g. Large pothole near main gate" required />

            <div style={{ position: 'relative' }}>
              <Textarea label="Description" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Describe the issue..." />
              <button onClick={toggleVoiceNote} type="button" style={{ position: 'absolute', right: 10, top: 30, background: recording ? 'var(--red)' : 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 8, padding: '4px 8px', cursor: 'pointer', fontSize: 11, color: recording ? '#fff' : 'var(--muted)' }}>
                {recording ? '🔴 Recording...' : '🎙️ Voice note'}
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Select label="Category" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} options={CATEGORIES} />
              <Select label="Priority" value={form.severity} onChange={e => setForm(f => ({ ...f, severity: e.target.value }))} options={SEVERITIES} />
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--muted)', cursor: 'pointer', marginTop: 6 }}>
              <input type="checkbox" checked={anonymous} onChange={e => setAnonymous(e.target.checked)} /> Report anonymously
            </label>
          </CardBody>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card>
            <CardHeader title="Location" icon="📍" />
            <div ref={mapRef} style={{ height: 240 }} />
            <CardBody style={{ paddingTop: 12 }}>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 8 }}>Selected: {lat.toFixed(5)}, {lng.toFixed(5)}</div>
              <Btn variant="outline" onClick={getCurrentLocation} fullWidth style={{ justifyContent: 'center' }}>📍 Use my current location</Btn>
            </CardBody>
          </Card>

          <Btn variant="green" onClick={handleSubmit} disabled={submitting} fullWidth style={{ justifyContent: 'center', padding: '14px 0' }}>
            {submitting ? <><Spinner size={14} /> Submitting...</> : 'Submit report →'}
          </Btn>
        </div>
      </div>
      <style>{`@media (max-width: 900px) { .report-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
