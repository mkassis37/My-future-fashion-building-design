import { useState } from 'react';
import SceneCanvas from '../viewer/SceneCanvas';
import BuildingStudio from '../studios/building/BuildingStudio';
import FashionStudio from '../studios/fashion/FashionStudio';

type Studio = 'home' | 'building' | 'fashion';
export default function App() {
  const [studio, setStudio] = useState<Studio>('home');
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const isArabic = language === 'ar';
  return <main className="app-shell" dir={isArabic ? 'rtl' : 'ltr'}>
    <header className="topbar">
      <div><span className="eyebrow">CREATIVE DESIGN WORKSPACE</span><h1>MY FUTURE</h1><p>FASHION · BUILDING · 3D DESIGN</p></div>
      <button className="language" onClick={() => setLanguage(isArabic ? 'en' : 'ar')}>{isArabic ? 'English' : 'العربية'}</button>
    </header>
    <nav className="studio-nav">
      <button className={studio==='home'?'active':''} onClick={()=>setStudio('home')}>{isArabic?'الرئيسية':'Home'}</button>
      <button className={studio==='building'?'active':''} onClick={()=>setStudio('building')}>{isArabic?'استوديو المباني':'Building Studio'}</button>
      <button className={studio==='fashion'?'active':''} onClick={()=>setStudio('fashion')}>{isArabic?'استوديو الأزياء':'Fashion Studio'}</button>
    </nav>
    {studio==='home' ? <section className="welcome">
      <div><span className="eyebrow">{isArabic?'مساحة إبداعك':'YOUR CREATIVE SPACE'}</span><h2>{isArabic?'صممي أفكارك':'Design what you imagine'}</h2><p>{isArabic?'اختاري استوديو للبدء. هذه نسخة تأسيسية مبكرة، والميزات المتقدمة ستُبنى على مراحل.':'Choose a studio to begin. This is an early foundation; advanced tools will be built step by step.'}</p>
        <div className="choice-row"><button className="primary" onClick={()=>setStudio('building')}>{isArabic?'تصميم المباني':'Explore buildings'}</button><button className="secondary" onClick={()=>setStudio('fashion')}>{isArabic?'تصميم الأزياء':'Explore fashion'}</button></div>
      </div><div className="preview-card"><SceneCanvas /></div>
    </section> : studio==='building' ? <BuildingStudio /> : <FashionStudio />}
    <footer>Early development scaffold · Projects stored locally in this browser in future iterations</footer>
  </main>;
}