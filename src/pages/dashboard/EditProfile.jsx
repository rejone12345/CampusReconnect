import React, { useState }  from 'react';
import { useNavigate }       from 'react-router-dom';
import { Camera, Save, X }   from 'lucide-react';
import useAuth               from '../../hooks/useAuth';
import { departments, researchTags } from '../../utils/mockData';
import toast from 'react-hot-toast';

const EditProfile = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name:               user?.name              ?? '',
    bio:                user?.bio               ?? '',
    department:         user?.department        ?? '',
    researchInterests:  user?.researchInterests ?? [],
    skills:             user?.skills            ?? [],
    hIndex:             user?.hIndex            ?? '',
    citations:          user?.citations         ?? '',
    publications:       user?.publications      ?? '',
  });
  const [interestInput, setInterestInput] = useState('');
  const [skillInput,    setSkillInput]    = useState('');
  const [saving,        setSaving]        = useState(false);

  const addInterest = (tag) => { if (!form.researchInterests.includes(tag)) setForm((f) => ({ ...f, researchInterests: [...f.researchInterests, tag] })); };
  const removeInterest = (tag) => setForm((f) => ({ ...f, researchInterests: f.researchInterests.filter((t) => t !== tag) }));
  const addSkill = (s) => { if (!form.skills.includes(s) && s.trim()) setForm((f) => ({ ...f, skills: [...f.skills, s.trim()] })); };
  const removeSkill = (s) => setForm((f) => ({ ...f, skills: f.skills.filter((t) => t !== s) }));

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    updateProfile(form);
    setSaving(false);
    toast.success('Profile updated!');
    navigate('/profile/me');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="section-title">Edit Profile</h1>
        <button onClick={() => navigate(-1)} className="btn-ghost"><X size={18} /></button>
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        {/* Avatar */}
        <div className="card p-6">
          <h2 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Profile Photo</h2>
          <div className="flex items-center gap-5">
            <div className="relative">
              <img src={user?.avatar ?? `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`} alt="" className="w-20 h-20 rounded-xl ring-2 ring-gray-200 dark:ring-gray-700 object-cover" />
              <button type="button" className="absolute -bottom-1 -right-1 w-7 h-7 bg-primary-600 text-white rounded-full flex items-center justify-center shadow-md hover:bg-primary-700 transition-colors">
                <Camera size={14} />
              </button>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Upload new photo</p>
              <p className="text-xs text-gray-400 mt-1">JPG, PNG, GIF up to 2MB</p>
            </div>
          </div>
        </div>

        {/* Basic Info */}
        <div className="card p-6 space-y-4">
          <h2 className="text-sm font-bold text-gray-900 dark:text-white">Basic Information</h2>
          <div>
            <label className="label">Full Name</label>
            <input className="input" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
          </div>
          <div>
            <label className="label">Bio</label>
            <textarea className="input min-h-[100px] resize-y" placeholder="Tell the community about your research and interests…" value={form.bio} onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))} />
          </div>
          <div>
            <label className="label">Department</label>
            <select className="input" value={form.department} onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))}>
              <option value="">Select Department…</option>
              {departments.slice(1).map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>

        {/* Academic Metrics */}
        <div className="card p-6 space-y-4">
          <h2 className="text-sm font-bold text-gray-900 dark:text-white">Academic Metrics</h2>
          <div className="grid grid-cols-3 gap-4">
            {[['hIndex', 'h-index'], ['citations', 'Citations'], ['publications', 'Publications']].map(([key, label]) => (
              <div key={key}>
                <label className="label">{label}</label>
                <input type="number" min="0" className="input" value={form[key]} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} />
              </div>
            ))}
          </div>
        </div>

        {/* Research Interests */}
        <div className="card p-6">
          <h2 className="text-sm font-bold text-gray-900 dark:text-white mb-3">Research Interests</h2>
          <div className="flex flex-wrap gap-2 mb-3">
            {form.researchInterests.map((t) => (
              <span key={t} className="badge-blue flex items-center gap-1">
                {t}<button type="button" onClick={() => removeInterest(t)} className="text-primary-500 hover:text-primary-700 ml-1">×</button>
              </span>
            ))}
          </div>
          <div className="flex gap-2 mb-3">
            <input className="input text-sm" placeholder="Add interest…" value={interestInput} onChange={(e) => setInterestInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addInterest(interestInput.trim()); setInterestInput(''); } }} />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {researchTags.slice(0, 10).map((t) => (
              <button key={t} type="button" onClick={() => addInterest(t)} className="badge-gray text-xs">+ {t}</button>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="card p-6">
          <h2 className="text-sm font-bold text-gray-900 dark:text-white mb-3">Skills & Tools</h2>
          <div className="flex flex-wrap gap-2 mb-3">
            {form.skills.map((s) => (
              <span key={s} className="badge-gray flex items-center gap-1">
                {s}<button type="button" onClick={() => removeSkill(s)} className="text-gray-500 ml-1">×</button>
              </span>
            ))}
          </div>
          <input className="input text-sm" placeholder="Add a skill and press Enter…" value={skillInput} onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill(skillInput); setSkillInput(''); } }} />
        </div>

        {/* Actions */}
        <div className="flex gap-3 justify-end">
          <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancel</button>
          <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2">
            <Save size={15} /> {saving ? 'Saving…' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProfile;
