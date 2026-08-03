import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { ChevronLeft, X, Plus } from 'lucide-react';
import { addCommunity } from '../../store/slices/communitySlice';
import { departments, researchTags } from '../../utils/mockData';
import useAuth from '../../hooks/useAuth';
import toast from 'react-hot-toast';

const ICONS = ['🔬', '💻', '⚡', '🧬', '🌱', '📡', '🤖', '🏛️', '📊', '🌍'];

const CreateCommunity = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const { user }  = useAuth();
  const [form, setForm] = useState({ name: '', description: '', department: '', icon: '🔬', isPublic: true });
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const addTag = (t) => { const clean = t.trim(); if (clean && !tags.includes(clean) && tags.length < 8) setTags((prev) => [...prev, clean]); setTagInput(''); };
  const removeTag = (t) => setTags((prev) => prev.filter((x) => x !== t));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.description || !form.department) { toast.error('Please fill all required fields.'); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    dispatch(addCommunity({ ...form, id: 'c' + Date.now(), tags, membersCount: 1, members: [user?.id], isFacultyLed: user?.role === 'faculty', coverImage: null }));
    toast.success('Community created!');
    navigate('/communities');
  };

  return (
    <div className="max-w-2xl">
      <Link to="/communities" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 mb-4">
        <ChevronLeft size={15} /> Back
      </Link>
      <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Create a Research Community</h1>

      <form onSubmit={handleSubmit} className="card p-6 space-y-5">
        {/* Icon */}
        <div>
          <label className="label">Community Icon</label>
          <div className="flex flex-wrap gap-2 mt-1">
            {ICONS.map((ic) => (
              <button key={ic} type="button" onClick={() => set('icon', ic)} className={`w-10 h-10 rounded-xl text-xl border-2 transition-colors ${form.icon === ic ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-gray-200 dark:border-gray-700'}`}>{ic}</button>
            ))}
          </div>
        </div>

        <div>
          <label className="label">Community Name <span className="text-red-500">*</span></label>
          <input className="input w-full" placeholder="e.g., Machine Learning Research Group" value={form.name} onChange={(e) => set('name', e.target.value)} />
        </div>

        <div>
          <label className="label">Description <span className="text-red-500">*</span></label>
          <textarea className="input w-full" rows={4} placeholder="What is this community about?" value={form.description} onChange={(e) => set('description', e.target.value)} />
        </div>

        <div>
          <label className="label">Department <span className="text-red-500">*</span></label>
          <select className="input w-full" value={form.department} onChange={(e) => set('department', e.target.value)}>
            <option value="">Select department…</option>
            {departments.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>

        {/* Tags */}
        <div>
          <label className="label">Research Tags</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {tags.map((t) => (
              <span key={t} className="badge-blue flex items-center gap-1">{t}<button type="button" onClick={() => removeTag(t)}><X size={11} /></button></span>
            ))}
          </div>
          <div className="flex gap-2">
            <input className="input flex-1" placeholder="Add a tag…" value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(tagInput); }}} />
            <button type="button" onClick={() => addTag(tagInput)} className="btn-icon"><Plus size={16} /></button>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {researchTags.slice(0, 8).map((t) => (
              <button key={t} type="button" onClick={() => addTag(t)} className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-1 rounded-full hover:bg-primary-100 dark:hover:bg-primary-900/20 hover:text-primary-600 transition-colors">{t}</button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <input type="checkbox" id="public" checked={form.isPublic} onChange={(e) => set('isPublic', e.target.checked)} className="w-4 h-4 text-primary-600 rounded" />
          <label htmlFor="public" className="text-sm text-gray-700 dark:text-gray-300">Public community (anyone can join)</label>
        </div>

        <div className="flex gap-3 pt-2">
          <button type="button" onClick={() => navigate('/communities')} className="btn flex-1">Cancel</button>
          <button type="submit" disabled={loading} className="btn-primary flex-1 disabled:opacity-60">{loading ? 'Creating…' : 'Create Community'}</button>
        </div>
      </form>
    </div>
  );
};

export default CreateCommunity;
