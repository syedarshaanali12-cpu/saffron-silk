import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SiteHeader, SakuraPetals } from './Chrome';

export const defaultBirthday = {
  heading: 'HAPPY BIRTHDAY',
  name: 'Ilma.',
  introduction: '',
  videoSrc: '',
  videoPoster: '',
  letterHeading: '',
  letter: '',
  photos: [{src:'',caption:''},{src:'',caption:''},{src:'',caption:''}]
};

export default function Birthday({content,settings}){
  const page={...defaultBirthday,...content?.birthday};
  const photos=(Array.isArray(page.photos)?page.photos:[]).filter(photo=>photo?.src);
  useEffect(()=>{window.scrollTo(0,0);const previous=document.title;document.title='Happy Birthday | The Pilgrimage';return()=>{document.title=previous}},[]);
  return <main className="subpage birthday-page">
    <style>{`
      .birthday-page{background:#632321;color:#fffaf2;overflow:hidden}
      .birthday-page .birthday-hero{position:relative;min-height:100svh;display:grid;place-items:center;text-align:center;padding:132px 24px 90px;isolation:isolate;background:radial-gradient(ellipse at 50% 28%,#8b4241 0%,#632321 49%,#3b1718 100%)}
      .birthday-page .birthday-hero:before,.birthday-page .birthday-hero:after{content:"";position:absolute;z-index:-1;inset:18px;border:1px solid #cebaa14a;pointer-events:none}
      .birthday-page .birthday-hero:after{inset:25px;border-color:#cebaa121}
      .birthday-page .birthday-copy{width:min(100%,1000px);animation:birthday-in 1.3s cubic-bezier(.16,1,.3,1) both}
      .birthday-page .birthday-mark{width:49px;height:49px;border:1px solid #cebaa1;border-radius:50%;display:grid;place-items:center;margin:0 auto 30px;font-family:"Bebas Neue",Impact,sans-serif;letter-spacing:.12em;color:#cebaa1}
      .birthday-page h1{font:400 clamp(64px,12vw,170px)/.85 "Bebas Neue",Impact,sans-serif;margin:0;overflow-wrap:anywhere;letter-spacing:.01em}
      .birthday-page .birthday-name{display:block;margin:12px 0 0;font:italic 500 clamp(54px,10vw,140px)/1 "Cormorant Garamond",Georgia,serif;color:#e4ceba}
      .birthday-page .birthday-intro{max-width:680px;margin:28px auto 0;font:400 16px/1.9 "Manrope",Arial,sans-serif;white-space:pre-wrap;color:#f0ebe3}
      .birthday-page .birthday-back{position:absolute;top:37px;left:36px;color:#fffaf2;font-size:12px;letter-spacing:.1em}
      .birthday-page .birthday-scroll{display:inline-flex;align-items:center;gap:18px;border-bottom:1px solid #cebaa1;padding:12px 0;margin:36px auto 0;font-size:11px;letter-spacing:.15em;text-transform:uppercase}
      .birthday-page .birthday-film{position:relative;width:100%;height:100svh;min-height:420px;background:#120b09;overflow:hidden;isolation:isolate}
      .birthday-page .birthday-film video{display:block;width:100%;height:100%;object-fit:cover;object-position:center}
      .birthday-page .birthday-letter{background:#f0ebe3;color:#632321;padding:clamp(64px,10vw,150px) 24px;text-align:center}
      .birthday-page .birthday-letter-inner{max-width:780px;margin:auto}
      .birthday-page .birthday-letter h2{font:italic 500 clamp(44px,7vw,96px)/1 "Cormorant Garamond",Georgia,serif;margin:0 0 35px;overflow-wrap:anywhere}
      .birthday-page .birthday-letter p{font:400 clamp(16px,2vw,20px)/1.95 "Manrope",Arial,sans-serif;white-space:pre-wrap;text-align:left;margin:0;overflow-wrap:anywhere}
      .birthday-page .birthday-gallery{padding:clamp(40px,7vw,100px) clamp(24px,7vw,100px);background:#ddd6cc;color:#632321;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(20px,5vw,76px);align-items:start}
      .birthday-page .birthday-photo{margin:0;background:#f0ebe3;padding:12px;box-shadow:0 14px 45px #3b17181a;break-inside:avoid}
      .birthday-page .birthday-photo:nth-child(even){margin-top:55px}
      .birthday-page .birthday-photo img{display:block;width:100%;height:auto;max-height:800px;object-fit:contain}
      .birthday-page .birthday-photo figcaption{font:italic 500 clamp(22px,3vw,38px)/1.2 "Cormorant Garamond",Georgia,serif;padding:18px 12px 12px;text-align:center;white-space:pre-wrap;overflow-wrap:anywhere}
      .birthday-page .birthday-end{padding:70px 24px 100px;text-align:center;background:#3b1718;color:#cebaa1}
      .birthday-page .birthday-end a{text-transform:uppercase;letter-spacing:.16em;font-size:11px;border-bottom:1px solid currentColor;padding-bottom:8px}
      @keyframes birthday-in{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
      @media(max-width:640px){.birthday-page .birthday-hero{min-height:100svh;padding:110px 22px 75px}.birthday-page .birthday-hero:before{inset:10px}.birthday-page .birthday-hero:after{inset:15px}.birthday-page .birthday-gallery{grid-template-columns:1fr;gap:28px}.birthday-page .birthday-photo:nth-child(even){margin-top:0}.birthday-page .birthday-back{top:28px;left:24px}}
      @media(prefers-reduced-motion:reduce){.birthday-page .birthday-copy{animation:none}}
    `}</style>
    {content?.shared?.navigation?<SiteHeader content={content} active="/birthday" tone="dark"/>:<Link className="birthday-back" to="/">← The Pilgrimage</Link>}
    <SakuraPetals settings={settings}/>
    <section className="birthday-hero">
      <div className="birthday-copy"><div className="birthday-mark" aria-hidden="true">I/A</div><h1>{page.heading}<em className="birthday-name">{page.name}</em></h1>{page.introduction&&<p className="birthday-intro">{page.introduction}</p>}{(page.videoSrc||page.letter||page.letterHeading||photos.length>0)&&<a className="birthday-scroll" href="#birthday-memories">For you <span>↓</span></a>}</div>
    </section>
    <div id="birthday-memories">
      {page.videoSrc&&<section className="birthday-film" aria-label="Birthday video"><video key={page.videoSrc} src={page.videoSrc} poster={page.videoPoster||undefined} autoPlay muted loop playsInline controls preload="metadata" /></section>}
      {photos.length>0&&<section className="birthday-gallery" aria-label="Birthday photographs">{photos.map((photo,index)=><figure className="birthday-photo" key={index}><img loading="lazy" src={photo.src} alt={photo.caption||'Birthday memory'}/>{photo.caption&&<figcaption>{photo.caption}</figcaption>}</figure>)}</section>}
      {(page.letterHeading||page.letter)&&<section className="birthday-letter"><div className="birthday-letter-inner">{page.letterHeading&&<h2>{page.letterHeading}</h2>}{page.letter&&<p>{page.letter}</p>}</div></section>}
    </div>
    <footer className="birthday-end"><Link to="/contact">← What Now</Link></footer>
  </main>
}
