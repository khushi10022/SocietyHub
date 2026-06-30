import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Card, CardBody, Btn, Avatar, Textarea, EmptyState, Spinner, Tag } from '../common/UI';
import { createCommunityPost, likePost, commentOnPost } from '../../utils/api';
import { timeAgo } from '../../utils/helpers';

const TYPES = ['Update', 'Lost & Found', 'Buy & Sell', 'Suggestion', 'Volunteer'];

export default function SharedCommunityPage() {
  const { user, isOwner } = useAuth();
  const { communityPosts, fetchAll } = useData();
  const [content, setContent] = useState('');
  const [type, setType] = useState('Update');
  const [posting, setPosting] = useState(false);
  const [commentInputs, setCommentInputs] = useState({});

  async function handlePost() {
    if (!content.trim()) return toast.error('Write something first');
    setPosting(true);
    try {
      const fd = new FormData();
      fd.append('content', content);
      fd.append('type', type);
      await createCommunityPost(fd);
      setContent('');
      toast.success('Posted to community');
      fetchAll();
    } catch { toast.error('Failed to post'); }
    setPosting(false);
  }

  async function handleLike(id) {
    try { await likePost(id); fetchAll(); } catch { toast.error('Failed'); }
  }

  async function handleComment(id) {
    const text = commentInputs[id];
    if (!text?.trim()) return;
    try {
      await commentOnPost(id, text);
      setCommentInputs(c => ({ ...c, [id]: '' }));
      fetchAll();
    } catch { toast.error('Failed to comment'); }
  }

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '28px 32px 60px' }} className="fade-in">
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Community</h1>
      <p style={{ fontSize: 13.5, color: 'var(--muted)', marginBottom: 24 }}>Updates, lost & found, suggestions from your neighbours</p>

      {/* Composer */}
      <Card style={{ marginBottom: 20 }}>
        <CardBody>
          <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
            <Avatar name={isOwner ? user?.ownerName : user?.name} size={36} src={user?.photoUrl} />
            <Textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Share an update with your community..." rows={3} style={{ flex: 1 }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {TYPES.map(t => (
                <button key={t} onClick={() => setType(t)} style={{ padding: '4px 12px', borderRadius: 20, border: '1px solid var(--border2)', background: type === t ? 'var(--accent)' : 'var(--bg3)', color: type === t ? '#fff' : 'var(--muted)', fontSize: 11, cursor: 'pointer' }}>{t}</button>
              ))}
            </div>
            <Btn variant="primary" size="sm" onClick={handlePost} disabled={posting}>
              {posting ? <Spinner size={12} /> : 'Post'}
            </Btn>
          </div>
        </CardBody>
      </Card>

      {communityPosts.length === 0 ? <EmptyState icon="💬" title="No posts yet" sub="Be the first to share something" /> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {communityPosts.map(post => (
            <Card key={post.id}>
              <CardBody>
                <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
                  <Avatar name={post.author} size={36} />
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 600 }}>{post.author}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>{timeAgo(post.createdAt)}</div>
                  </div>
                  <Tag color="var(--accent2)" bg="rgba(99,102,241,0.1)" style={{ marginLeft: 'auto' }}>{post.type}</Tag>
                </div>
                <p style={{ fontSize: 13.5, color: 'var(--text-dim)', lineHeight: 1.6, marginBottom: post.imageUrl ? 12 : 14 }}>{post.content}</p>
                {post.imageUrl && <img src={post.imageUrl} alt="" style={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: 12, marginBottom: 14 }} />}

                <div style={{ display: 'flex', gap: 16, borderTop: '1px solid var(--border)', paddingTop: 12 }}>
                  <button onClick={() => handleLike(post.id)} style={{ background: 'none', border: 'none', color: post.likedBy?.includes(user?.id) ? 'var(--accent2)' : 'var(--muted)', cursor: 'pointer', fontSize: 12.5, display: 'flex', alignItems: 'center', gap: 5 }}>
                    👍 {post.likes || 0}
                  </button>
                  <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>💬 {post.comments?.length || 0}</span>
                </div>

                {post.comments?.length > 0 && (
                  <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {post.comments.map(c => (
                      <div key={c.id} style={{ background: 'var(--bg3)', borderRadius: 10, padding: '8px 12px', fontSize: 12.5 }}>
                        <strong>{c.author}</strong> <span style={{ color: 'var(--muted)' }}>· {timeAgo(c.createdAt)}</span>
                        <div style={{ marginTop: 3, color: 'var(--text-dim)' }}>{c.text}</div>
                      </div>
                    ))}
                  </div>
                )}

                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                  <input value={commentInputs[post.id] || ''} onChange={e => setCommentInputs(c => ({ ...c, [post.id]: e.target.value }))} onKeyDown={e => e.key === 'Enter' && handleComment(post.id)}
                    placeholder="Write a comment..." style={{ flex: 1, background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 8, color: 'var(--text)', fontSize: 12.5, padding: '7px 12px', outline: 'none' }} />
                  <Btn size="sm" variant="outline" onClick={() => handleComment(post.id)}>Send</Btn>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
