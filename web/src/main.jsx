import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

/* 2026-12-01 老板：创作中心点「专业版」整页黑屏。
   React 渲染时只要有一处报错，整页就是空白（背景是黑的），用户什么都看不到，也关不掉。
   ⇒ 加一层兜底：出错时显示错误原因 + 「重新加载」「关闭」按钮，方便用户退出、也方便截图给我们查。 */
class Guard extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  componentDidCatch(err, info) { try { console.error('[studio] crash', err, info && info.componentStack); } catch (_) {} }
  render() {
    if (!this.state.err) return this.props.children;
    const msg = String((this.state.err && (this.state.err.stack || this.state.err.message)) || this.state.err).slice(0, 600);
    const close = () => { try { if (window.opener && window.opener !== window) { window.close(); return; } } catch (_) {} try { if (window.parent && window.parent !== window && window.parent.closeStudioPro) { window.parent.closeStudioPro(); return; } } catch (_) {} location.href = '/'; };
    return (
      <div style={{ minHeight: '100vh', background: '#0e0b14', color: '#fff', padding: '28px 20px', fontFamily: 'system-ui, sans-serif' }}>
        <h2 style={{ margin: '0 0 8px', fontSize: 20 }}>编辑器出了点问题</h2>
        <p style={{ opacity: 0.75, fontSize: 14, lineHeight: 1.6, margin: '0 0 16px' }}>你的草稿都还在。可以先点「重新加载」；如果还是这样，请把下面这段截图发给我们。</p>
        <pre style={{ whiteSpace: 'pre-wrap', fontSize: 12, background: 'rgba(255,255,255,.06)', padding: 12, borderRadius: 10, maxHeight: 240, overflow: 'auto' }}>{msg}</pre>
        <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
          <button onClick={() => location.reload()} style={{ flex: 1, padding: 12, borderRadius: 12, border: 0, background: '#9E7BFF', color: '#fff', fontSize: 15, fontWeight: 700 }}>重新加载</button>
          <button onClick={close} style={{ flex: 1, padding: 12, borderRadius: 12, border: '1px solid rgba(255,255,255,.2)', background: 'transparent', color: '#fff', fontSize: 15 }}>关闭</button>
        </div>
      </div>
    );
  }
}
createRoot(document.getElementById('root')).render(<Guard><App /></Guard>);
