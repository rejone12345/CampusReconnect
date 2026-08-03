import React, { useState, useEffect } from 'react';
import { useDispatch }                 from 'react-redux';
import { X, Tag, Users, Image, Sparkles } from 'lucide-react';
import { addPost }  from '../../store/slices/postSlice';
import useAuth      from '../../hooks/useAuth';
import { researchTags, departments } from '../../utils/mockData';
import toast        from 'react-hot-toast';

const PostCreateModal = ({ onClose }) => {
  const dispatch = useDispatch();
  const { user } = useAuth();

  const [form, setForm] = useState({
    title:   '',
    content: '',
    tags:    [],
    department: user?.department ?? '',
    collaborationOpen: false,
    type: 'research',
  });
  const [tagInput, setTagInput]   = useState('');

  // Close on Escape
  useEffect(() => {
    const h = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  const addTag = (tag) => {
    if (!form.tags.includes(tag) && form.tags.length < 5) {
      setForm((f) => ({ ...f, tags: [...f.tags, tag] }));
    }
    setTagInput('');
  };

  const removeTag = (tag) => setForm((f) => ({ ...f, tags: f.tags.filter((t) => t !== tag) }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      toast.error('Title and content are required.');
      return;
    }
    const newPost = {
      id:     'p' + Date.now(),
      author: user,
      ...form,
      aiSummary:   form.content.slice(0, 100) + '…',
      likes:       0,
      dislikes:    0,
      comments:    0,
      bookmarks:   0,
      shares:      0,
      isLiked:     false,
      isBookmarked: false,
      createdAt:   new Date().toISOString(),
    };
    dispatch(addPost(newPost));
    toast.success('Post published successfully!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 pb-4 bg-black/50 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="card w-full max-w-2xl shadow-2xl animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Create Research Post</h2>
          <button onClick={onClose} className="btn-icon"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Author info */}
          <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
            <img src={user?.avatar} alt={user?.name} className="avatar-md" />
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{user?.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{user?.department}</p>
            </div>
          </div>

          {/* Post type */}
          <div className="flex gap-2">
            {['research', 'collaboration', 'discussion'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setForm((f) => ({ ...f, type: t }))}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize ${form.type === t ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400' : 'btn-secondary py-1.5 text-xs'}`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Title */}
          <div>
            <label className="label">Research Title *</label>
            <input
              className="input"
              placeholder="e.g., Transformer-based NER for Bangla Text"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              maxLength={200}
              required
            />
          </div>

          {/* Content */}
          <div>
            <label className="label">Content / Abstract *</label>
            <textarea
              className="input min-h-[140px] resize-y"
              placeholder="Share your research, findings, or collaboration request…"
              value={form.content}
              onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
              required
            />
          </div>

          {/* Department */}
          <div>
            <label className="label">Department</label>
            <select
              className="input"
              value={form.department}
              onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))}
            >
              {departments.slice(1).map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          {/* Tags */}
          <div>
            <label className="label">Tags (max 5)</label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {form.tags.map((t) => (
                <span key={t} className="badge-blue flex items-center gap-1">
                  {t}
                  <button type="button" onClick={() => removeTag(t)} className="ml-1 text-primary-500 hover:text-primary-700">×</button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                className="input text-sm"
                placeholder="Add a tag…"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ',') && tagInput.trim()) { e.preventDefault(); addTag(tagInput.trim()); } }}
              />
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {researchTags.slice(0, 8).map((t) => (
                <button key={t} type="button" onClick={() => addTag(t)} className="badge-gray text-xs cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                  + {t}
                </button>
              ))}
            </div>
          </div>

          {/* Collaboration toggle */}
          <label className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-xl cursor-pointer">
            <input
              type="checkbox"
              checked={form.collaborationOpen}
              onChange={(e) => setForm((f) => ({ ...f, collaborationOpen: e.target.checked }))}
              className="w-4 h-4 accent-green-600"
            />
            <div>
              <p className="text-sm font-medium text-green-800 dark:text-green-300 flex items-center gap-1">
                <Users size={14} /> Open for Collaboration
              </p>
              <p className="text-xs text-green-600 dark:text-green-500">Allow others to express interest in joining this research</p>
            </div>
          </label>

          {/* Actions */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <Sparkles size={13} className="text-violet-400" /> AI summary will be auto-generated
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
              <button type="submit" className="btn-primary">Publish Post</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostCreateModal;
