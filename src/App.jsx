import { useCallback, useEffect, useRef, useState } from 'react';
import QuickView from './components/QuickView.jsx';
import { HomePage, ShopPage, KucchuPage, ChiniPage, SilkPage, CustomPage, TipsPage, ReviewsPage, AboutPage } from './pages/Pages.jsx';
import staticHtml from './data/staticHtml.json';

const TITLES={home:'Tvishas Fashion — Handmade Crochet Shop, Bengaluru',shop:'Shop Crochet — Tvishas Fashion',
  kucchu:'Seregu — Saree Kucchu, Custom & Ready-Made',chini:'Chini mini Keychains & Clips — Tvishas Fashion',
  silk:'Reshme — Silk Thread Jewellery',custom:'Custom Order — Tvishas Fashion',
  tips:'Tips to Buy — Yarn & Weather Guide — Tvishas Fashion',reviews:'Reviews & Testimonials — Tvishas Fashion',about:'About — Tvishas Fashion'};
const LEGACY={top:'home',gallery:'shop',collections:'home',order:'custom',how:'custom',review:'reviews',testimonials:'reviews',reshme:'silk',saree:'kucchu',seregu:'kucchu',tassels:'kucchu'};
function pageFromHash(hash){const h=(hash||'').replace(/^#\/?/,'').split(/[?&]/)[0]; return TITLES[h]?h:(LEGACY[h]||null);}
function currentPage(){return pageFromHash(location.hash)||'home';}
// WhatsApp's in-app browser (and other webviews) does not reliably fire
// hashchange for hash-only links, and a tap on the hash you are already on
// fires nothing at all — so navigation must not depend on hashchange alone.
// We intercept internal link taps and route in state ourselves, then update
// the hash for shareability/back-button.
//
// Hosted on Netlify this is a normal website, so order links behave
// normally: WhatsApp (wa.me) and Instagram open in a new tab
// (target=_blank), and Call/Email/SMS are direct tel:/mailto:/sms:
// anchors with no target and no interception.
const WA_HREF=/^(whatsapp:|https?:\/\/(wa\.me|api\.whatsapp\.com)\/)/i;
function normaliseOrderLinks(root=document){
  root.querySelectorAll?.('a[href]').forEach(a=>{
    const href=a.getAttribute('href')||'';
    if(WA_HREF.test(href)||/^https:\/\/(www\.)?instagram\.com\//i.test(href)){
      a.target='_blank'; a.rel='noopener noreferrer';
    }else if(/^(mailto:|sms:|tel:)/i.test(href)){
      a.removeAttribute('target'); a.removeAttribute('rel');
    }
  });
}
function scrollTop(){
  const go=()=>{try{window.scrollTo(0,0);}catch(e){} try{document.documentElement.scrollTop=0;document.body.scrollTop=0;}catch(e){}};
  go(); requestAnimationFrame(go); setTimeout(go,60);
}
export default function App(){
  const [page,setPage]=useState(currentPage);
  const [shopCat,setShopCat]=useState('all');
  const [quick,setQuick]=useState(null); // {list,index}
  const pageRef=useRef(page); pageRef.current=page;
  const navigate=useCallback((next,{cat=null,push=true}={})=>{
    if(cat)setShopCat(cat);
    setQuick(null);
    setPage(next);
    document.title=TITLES[next];
    document.getElementById('mainNav')?.classList.remove('open');
    document.getElementById('burger')?.setAttribute('aria-expanded','false');
    if(push){
      const hash='#/'+next;
      if(location.hash!==hash){
        try{history.pushState(null,'',hash);}
        catch(e){try{location.hash=hash;}catch(_){}}
      }
    }
    scrollTop();
  },[]);
  useEffect(()=>{
    try{history.scrollRestoration='manual';}catch(e){}
    const route=()=>{const next=currentPage(); if(next!==pageRef.current)navigate(next,{push:false}); else document.title=TITLES[next];};
    window.addEventListener('hashchange',route);
    window.addEventListener('popstate',route);
    document.title=TITLES[currentPage()];
    const onClick=e=>{
      if(e.defaultPrevented||e.button>0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      const a=e.target.closest?.('a[href]'); if(!a)return;
      const href=a.getAttribute('href')||'';
      if(href.startsWith('#')){
        const next=pageFromHash(href);
        if(next){e.preventDefault();navigate(next,{cat:a.dataset.catLink||null});}
        else if(href.length>1){ // plain in-page anchor: scroll ourselves, keep route hash
          const el=document.getElementById(href.slice(1));
          if(el){e.preventDefault();el.scrollIntoView({behavior:'smooth',block:'start'});}
        }
        return;
      }
      if(WA_HREF.test(href)){a.target='_blank';a.rel='noopener noreferrer';return;}
      if(/^(mailto:|sms:|tel:)/i.test(href)){a.removeAttribute('target');return;}
      if(/^https?:/i.test(href)){
        let external=true;
        try{external=new URL(href,location.href).origin!==location.origin;}catch(_){}
        if(external){a.target='_blank';a.rel='noopener noreferrer';}
      }
    };
    document.addEventListener('click',onClick);
    return ()=>{window.removeEventListener('hashchange',route);window.removeEventListener('popstate',route);
      document.removeEventListener('click',onClick);};
  },[navigate]);
  // Normalise static header/footer/page order links (wa.me/Instagram to
  // extracted markup) as soon as they render, not only at tap time.
  useEffect(()=>{normaliseOrderLinks();},[page,quick]);
  // header/footer are original markup: wire burger, search, nav active state, year
  useEffect(()=>{
    document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===page));
    const burger=document.getElementById('burger'),nav=document.getElementById('mainNav');
    const onBurger=()=>{const open=nav.classList.toggle('open');burger.setAttribute('aria-expanded',open);};
    burger?.addEventListener('click',onBurger);
    const search=document.getElementById('headSearch');
    const onSearch=()=>{navigate('shop');
      setTimeout(()=>document.querySelector('.toolbar input[type=search]')?.focus(),120);};
    search?.addEventListener('click',onSearch);
    const year=document.getElementById('year'); if(year)year.textContent=new Date().getFullYear();
    nav?.classList.remove('open');
    return ()=>{burger?.removeEventListener('click',onBurger);search?.removeEventListener('click',onSearch);};
  },[page,navigate]);
  const onQuick=useCallback((p,list)=>{const l=list?.length?list:[p];setQuick({list:l,index:Math.max(0,l.indexOf(p))});},[]);
  const onNav=useCallback(d=>setQuick(q=>q?{...q,index:(q.index+d+q.list.length)%q.list.length}:q),[]);
  return <>
    <div style={{display:'contents'}} dangerouslySetInnerHTML={{__html:staticHtml.header}}/>
    <main>
      {page==='home'&&<HomePage onQuick={onQuick}/>}
      {page==='shop'&&<ShopPage onQuick={onQuick} initialCat={shopCat}/>}
      {page==='kucchu'&&<KucchuPage onQuick={onQuick}/>}
      {page==='chini'&&<ChiniPage onQuick={onQuick}/>}
      {page==='silk'&&<SilkPage onQuick={onQuick}/>}
      {page==='custom'&&<CustomPage/>}
      {page==='tips'&&<TipsPage/>}
      {page==='reviews'&&<ReviewsPage/>}
      {page==='about'&&<AboutPage/>}
    </main>
    <div style={{display:'contents'}} dangerouslySetInnerHTML={{__html:staticHtml.footer}}/>
    {quick&&<QuickView item={quick.list[quick.index]} onClose={()=>setQuick(null)} onNav={onNav}/>}
  </>;
}
