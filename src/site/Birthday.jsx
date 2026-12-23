import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SiteHeader, SakuraPetals } from './Chrome';
import './birthday.css';

export const defaultBirthday = {
  heading: 'HAPPY BIRTHDAY',
  name: 'Ilma.',
  introduction: '',
  videoSrc: '/assets/videos/birthday/ilma-birthday.mp4',
  videoPoster: '',
  letterHeading: '',
  letter: '',
  photos: [{src:'/assets/videos/birthday/snapchat-1507502811.mp4',caption:'',mediaType:'video'},{src:'/assets/videos/birthday/snapchat-627082763.mp4',caption:'',mediaType:'video'}]
};

const isBirthdayVideo=media=>media?.mediaType==='video'||/\.(mp4|webm|mov|m4v)(?:\?|#|$)/i.test(media?.src||'');
const asset = '/assets/images/birthday/';
const stickerGroups = [[1,2,3,8],[4,5,6,7,9]];

function StickerGroup({side, numbers}){
  return <div className={'birthday-stickers birthday-stickers--'+side} aria-hidden="true">
    {numbers.map(number=><img key={number} className={'birthday-sticker birthday-sticker--'+number} src={asset+'sticker_'+String(number).padStart(2,'0')+'.png'} alt="" draggable={false}/>)}
  </div>;
}

function MontageMedia({item,className,active}){
  if(!item?.src)return null;
  return isBirthdayVideo(item)?<video className={className} src={item.src} autoPlay={active} muted loop playsInline preload="metadata" aria-hidden="true"/>:<img className={className} src={item.src} alt="" loading="lazy"/>;
}

function BirthdayMontage({content,page,photos}){
  const sectionRef=useRef(null);
  const [index,setIndex]=useState(0),[visible,setVisible]=useState(false),[playing,setPlaying]=useState(true);
  const slides=useMemo(()=>{
    const media=(src,mediaType)=>typeof src==='string'&&src.trim()?{src,mediaType}:null;
    const unique=items=>items.filter(Boolean).filter((item,i,array)=>array.findIndex(x=>x.src===item.src)===i).slice(0,3);
    const home=content?.home?.media||{},story=content?.story||{},events=content?.events||{},catering=content?.catering||{},menu=content?.menu||{};
    const chapters=[
      {label:'The Pilgrimage',accent:'where it all began.',media:unique([media(home.videoSrc,'video'),media(asset+'sticker_04.png'),media(asset+'sticker_07.png')])},
      {label:'Our Story',accent:'two hearts unified.',media:unique([media(story.leadPhoto?.src),...(story.photos||[]).filter(Boolean).map(photo=>media(photo.src))])},
      {label:'Her Beauty',accent:'my lidul munchkin.',media:unique([media(events.leadImage),...(events.cards||[]).filter(Boolean).map(card=>media(card.image))])},
      {label:'Arsh',accent:'always yours.',media:unique([media(catering.leadImage),media(catering.editorial?.image)])},
      {label:'Our Love',accent:'the little worlds within us.',media:unique((menu.sections||[]).filter(Boolean).map(item=>media(item.image)))},
      {label:'Happy Birthday',accent:page.name,media:unique([...photos,media(page.videoSrc,'video')])},
      {label:'The Pilgrimage',accent:'continues.',media:unique([media(asset+'sticker_01.png'),media(asset+'sticker_05.png'),media(asset+'sticker_09.png')])}
    ];
    return chapters.filter(slide=>slide.media.length);
  },[content,page.name,page.videoSrc,photos]);
  useEffect(()=>{
    const query=window.matchMedia('(prefers-reduced-motion: reduce)');
    if(query.matches)setPlaying(false);
    const node=sectionRef.current;
    if(!node||!('IntersectionObserver' in window)){setVisible(true);return;}
    const observer=new IntersectionObserver(entries=>setVisible(entries[0]?.isIntersecting||false),{threshold:.2});
    observer.observe(node);return()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    if(!visible||!playing||slides.length<2)return;
    const timer=setInterval(()=>setIndex(i=>(i+1)%slides.length),4800);
    return()=>clearInterval(timer);
  },[visible,playing,slides.length]);
  const current=slides[index%slides.length];
  if(!current)return null;
  const advance=delta=>setIndex(i=>(i+delta+slides.length)%slides.length);
  return <section ref={sectionRef} className="birthday-montage" data-scroll-reveal="montage" aria-label="The Pilgrimage closing montage">
    <div className="birthday-montage-mark">I/A</div>
    <div className="birthday-montage-stage" key={index}>
      <div className="birthday-montage-main"><MontageMedia item={current.media[0]} className="birthday-montage-image" active={visible&&playing}/></div>
      {current.media.length>1&&<div className="birthday-montage-insets">{current.media.slice(1).map((item,i)=><div key={item.src} className={'birthday-montage-frame birthday-montage-frame--'+(i+1)}><MontageMedia item={item} className="birthday-montage-image" active={visible&&playing}/></div>)}</div>}
      <div className="birthday-montage-caption"><h2>{current.label}</h2><p>{current.accent}</p></div>
    </div>
    <div className="birthday-montage-controls"><button type="button" aria-label="Previous memory" onClick={()=>advance(-1)}>←</button><div className="birthday-montage-dots" aria-label="Montage chapters">{slides.map((slide,i)=><button type="button" key={i} aria-label={'Show '+slide.label} aria-current={i===index%slides.length?'true':undefined} onClick={()=>setIndex(i)}/>)}</div><button type="button" aria-label={playing?'Pause montage':'Play montage'} onClick={()=>setPlaying(v=>!v)}>{playing?'Ⅱ':'▶'}</button><button type="button" aria-label="Next memory" onClick={()=>advance(1)}>→</button></div>
  </section>;
}

export default function Birthday({content,settings}){
  const scrollRoot=useRef(null);
  const curtainStage=useRef(null);
  const curtainWindow=useRef(null);
  const page={...defaultBirthday,...content?.birthday};
  const photos=(Array.isArray(page.photos)?page.photos:[]).filter(photo=>photo?.src);
  useEffect(()=>{window.scrollTo(0,0);const previous=document.title;document.title='Happy Birthday | The Pilgrimage';return()=>{document.title=previous}},[]);
  useEffect(()=>{
    const root=scrollRoot.current;
    if(!root||!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    root.dataset.scrollReady='true';
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting){entry.target.dataset.scrollVisible='true';observer.unobserve(entry.target)}});
    },{rootMargin:'0px 0px -8% 0px',threshold:0});
    root.querySelectorAll('[data-scroll-reveal]').forEach(node=>{if(node.dataset.scrollVisible!=='true')observer.observe(node)});
    return()=>observer.disconnect();
  },[page.videoSrc,photos.length,Boolean(page.letter||page.letterHeading)]);
  useEffect(()=>{
    const stage=curtainStage.current,frame=curtainWindow.current;
    if(!stage||!frame||!page.videoSrc||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    stage.dataset.curtainReady='true';
    let raf=0,lastProgress=0,lastTime=performance.now(),sway=0;
    const makeEdge=(right,amplitude,phase)=>{
      const points=[];
      for(let i=0;i<=32;i++){const y=i/32*100;const bend=amplitude*Math.pow(i/32,1.25)*(.52+.48*Math.sin(phase+i/32*5.6+(right?1.1:0)));points.push((right?bend:100-bend).toFixed(2)+'% '+y.toFixed(2)+'%');}
      return 'polygon('+(right?['100% 0%','100% 100%',...points.reverse()]:['0% 0%',...points,'0% 100%']).join(',')+')';
    };
    const measure=(now=performance.now())=>{
      raf=0;const travel=Math.max(1,stage.offsetHeight-frame.offsetHeight);
      const progress=Math.max(0,Math.min(1,-stage.getBoundingClientRect().top/travel));
      const delta=progress-lastProgress,dt=Math.max(16,now-lastTime);
      const force=Math.max(-1,Math.min(1,delta*2400/dt));
      sway=sway*.87+force*.13;lastProgress=progress;lastTime=now;
      const fold=Math.min(1,progress*3.7),strength=fold*fold*(3-2*fold),open=Math.sin(Math.PI*progress),phase=now*.0032;
      const amplitude=open*(2.8+Math.abs(sway)*3.6),lean=open*(Math.sin(phase)*.85+sway*1.6);
      stage.style.setProperty('--curtain-y',(-100*progress)+'%');
      stage.style.setProperty('--curtain-progress',String(progress));
      stage.style.setProperty('--fold-strength',String(strength));
      stage.style.setProperty('--fold-size',(124-76*progress+Math.sin(phase)*open*9)+'px');
      stage.style.setProperty('--fold-drift',(progress*52+Math.sin(phase*.85)*open*18+sway*open*12)+'px');
      stage.style.setProperty('--cloth-lean',lean.toFixed(3)+'deg');
      stage.style.setProperty('--cloth-left-clip',makeEdge(false,amplitude,phase));
      stage.style.setProperty('--cloth-right-clip',makeEdge(true,amplitude,phase+.8));
      stage.dataset.curtainOpened=progress>.3?'true':'false';
      if(progress>0&&progress<1)raf=requestAnimationFrame(measure);
    };
    const schedule=()=>{if(!raf)raf=requestAnimationFrame(measure)};
    measure();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
    return()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);if(raf)cancelAnimationFrame(raf);delete stage.dataset.curtainReady;delete stage.dataset.curtainOpened;stage.style.removeProperty('--curtain-y');stage.style.removeProperty('--curtain-progress');stage.style.removeProperty('--fold-strength');stage.style.removeProperty('--fold-size');stage.style.removeProperty('--fold-drift');stage.style.removeProperty('--cloth-lean');stage.style.removeProperty('--cloth-left-clip');stage.style.removeProperty('--cloth-right-clip');};
  },[page.videoSrc]);
  return <main ref={scrollRoot} className="subpage birthday-page">
    {content?.shared?.navigation?<SiteHeader content={content} active="/birthday" tone="dark"/>:<Link className="birthday-back" to="/">← The Pilgrimage</Link>}
    <SakuraPetals settings={settings}/>
    <div ref={curtainStage} className={"birthday-curtain-stage"+(page.videoSrc?" has-film":"")}>
      <div ref={curtainWindow} className="birthday-curtain-window">
    <section className="birthday-hero">
      <div className="birthday-celebration" aria-hidden="true">
        <div className="birthday-side-bursts">
          {Array.from({length:168},(_,i)=>{const side=i%2===0?'left':'right',direction=side==='left'?1:-1,range=20+(i*19)%50;return <i key={'pop-'+i} className={'birthday-popper birthday-popper--'+side} style={{'--delay':(.12+(i%3)*.73+(i%8)*.025)+'s','--duration':(2.9+(i%7)*.24)+'s','--launch-y':(68+(i*13)%16)+'%','--travel':(range*direction)+'vw','--end-travel':((range+12)*direction)+'vw','--rise':(-(22+(i*11)%59))+'vh','--drop':(25+(i*7)%36)+'vh','--spin':((i%2?1:-1)*(480+(i%6)*180))+'deg','--tone':['#ffd477','#fffaf2','#f8a0ac','#f0647c','#e5b5f6','#b9dcff','#ffbb67','#e9d6a1'][i%8]}}/>})}
          {Array.from({length:84},(_,i)=><i key={'pop-top-'+i} className="birthday-popper birthday-popper--top" style={{'--top-x':((i*37+9)%100)+'%','--delay':(1.05+(i%3)*.8+(i%9)*.027)+'s','--travel':(((i*19)%40)-20)+'vw','--end-travel':(((i*13)%52)-26)+'vw','--drop':(75+(i*7)%35)+'vh','--spin':((i%2?1:-1)*(540+(i%6)*180))+'deg','--tone':['#ffd477','#fffaf2','#f8a0ac','#f0647c','#e5b5f6','#b9dcff','#ffbb67','#e9d6a1'][i%8]}}/>)}
        </div>
        {Array.from({length:42},(_,i)=><i key={'confetti-'+i} className="birthday-confetti" style={{'--x':((i*37+7)%100)+'%','--delay':((i%12)*.12)+'s','--duration':(5.5+(i%8)*.4)+'s','--drift':(((i*19)%150)-75)+'px','--rotation':((i%7+2)*180)+'deg','--tone':['#f4d7a4','#e4ceba','#e99b9c','#fffaf2'][i%4]}}/>)}
        {Array.from({length:14},(_,i)=><span key={'sparkle-'+i} className="birthday-sparkle" style={{'--x':(i%2?78+(i*7)%18:3+(i*11)%19)+'%','--y':(10+(i*17)%76)+'%','--delay':(-(i%8)*.7)+'s','--size':(15+(i%4)*7)+'px'}}>{i%3===0?'♡':'✦'}</span>)}
      </div>
      <div className="birthday-copy">
        <div className="birthday-mark" aria-hidden="true">I/A</div>
        <h1>{page.heading}<em className="birthday-name">{page.name}</em></h1>
        {page.introduction&&<p className="birthday-intro">{page.introduction}</p>}
        <a className="birthday-scroll" href="#birthday-memories">For you <span aria-hidden="true">↓</span></a>
      </div>
    </section>
      {page.videoSrc&&<section className="birthday-film" aria-label="Birthday video"><video key={page.videoSrc} src={page.videoSrc} poster={page.videoPoster||undefined} autoPlay muted loop playsInline controls preload="metadata" /></section>}
      </div>
      <div id="birthday-memories" className="birthday-film-anchor" aria-hidden="true"/>
    </div>
    <div>
      <section className="birthday-scrapbook-section" data-scroll-reveal="scrapbook" aria-label="Birthday scrapbook">
        <div className="birthday-scrapbook">
          <StickerGroup side="left" numbers={stickerGroups[0]}/>
          <div className="birthday-paper">
            <span className="birthday-tape birthday-tape--one" aria-hidden="true"/>
            <span className="birthday-tape birthday-tape--two" aria-hidden="true"/>
            <div className="birthday-copy">
              <h1>MY LIDUL MUNCHKIN<em className="birthday-name">{page.name}</em></h1>
              <div className="birthday-flourish" aria-hidden="true">♡</div>
              {page.introduction&&<p className="birthday-intro">{page.introduction}</p>}
              {(photos.length>0||page.letterHeading||page.letter)&&<a className="birthday-scroll" href={photos.length>0?"#birthday-photos":"#birthday-letter"}>For you <span aria-hidden="true">↓</span></a>}
            </div>
          </div>
          <StickerGroup side="right" numbers={stickerGroups[1]}/>
        </div>
      </section>
      {photos.length>0&&<section id="birthday-photos" className="birthday-gallery" aria-label="Birthday memories">{photos.map((photo,index)=><figure className="birthday-photo" data-scroll-reveal="video-card" key={index}>{isBirthdayVideo(photo)?<video key={photo.src} src={photo.src} autoPlay muted loop playsInline controls preload="metadata" aria-label={photo.caption||'Birthday memory video'}/>:<img loading="lazy" src={photo.src} alt={photo.caption||'Birthday memory'}/>}{photo.caption&&<figcaption>{photo.caption}</figcaption>}</figure>)}</section>}
      {(page.letterHeading||page.letter)&&<section id="birthday-letter" className="birthday-letter"><div className="birthday-letter-inner" data-scroll-reveal="letter">{page.letterHeading&&<h2>{page.letterHeading}</h2>}{page.letter&&<p>{page.letter}</p>}<p style={{textAlign:'center',margin:'42px auto 0',fontFamily:'Cormorant Garamond, Georgia, serif',fontStyle:'italic',fontSize:'clamp(27px,4vw,48px)',lineHeight:1.2}}>kal chaldo na ab</p></div></section>}
    </div>
    <BirthdayMontage content={content} page={page} photos={photos}/>
    <footer className="birthday-end"><Link to="/contact">← What Now</Link></footer>
  </main>
}
