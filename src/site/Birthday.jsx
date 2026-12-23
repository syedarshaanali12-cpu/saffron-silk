import { useEffect } from 'react';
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

export default function Birthday({content,settings}){
  const page={...defaultBirthday,...content?.birthday};
  const photos=(Array.isArray(page.photos)?page.photos:[]).filter(photo=>photo?.src);
  useEffect(()=>{window.scrollTo(0,0);const previous=document.title;document.title='Happy Birthday | The Pilgrimage';return()=>{document.title=previous}},[]);
  return <main className="subpage birthday-page">
    {content?.shared?.navigation?<SiteHeader content={content} active="/birthday" tone="dark"/>:<Link className="birthday-back" to="/">← The Pilgrimage</Link>}
    <SakuraPetals settings={settings}/>
    <section className="birthday-hero">
      <div className="birthday-copy">
        <div className="birthday-mark" aria-hidden="true">I/A</div>
        <h1>{page.heading}<em className="birthday-name">{page.name}</em></h1>
        {page.introduction&&<p className="birthday-intro">{page.introduction}</p>}
        <a className="birthday-scroll" href="#birthday-memories">For you <span aria-hidden="true">↓</span></a>
      </div>
    </section>
    <div id="birthday-memories">
      {page.videoSrc&&<section className="birthday-film" aria-label="Birthday video"><video key={page.videoSrc} src={page.videoSrc} poster={page.videoPoster||undefined} autoPlay muted loop playsInline controls preload="metadata" /></section>}
      <section className="birthday-scrapbook-section" aria-label="Birthday scrapbook">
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
      {photos.length>0&&<section id="birthday-photos" className="birthday-gallery" aria-label="Birthday memories">{photos.map((photo,index)=><figure className="birthday-photo" key={index}>{isBirthdayVideo(photo)?<video key={photo.src} src={photo.src} autoPlay muted loop playsInline controls preload="metadata" aria-label={photo.caption||'Birthday memory video'}/>:<img loading="lazy" src={photo.src} alt={photo.caption||'Birthday memory'}/>}{photo.caption&&<figcaption>{photo.caption}</figcaption>}</figure>)}</section>}
      {(page.letterHeading||page.letter)&&<section id="birthday-letter" className="birthday-letter"><div className="birthday-letter-inner">{page.letterHeading&&<h2>{page.letterHeading}</h2>}{page.letter&&<p>{page.letter}</p>}<p style={{textAlign:'center',margin:'42px auto 0',fontFamily:'Cormorant Garamond, Georgia, serif',fontStyle:'italic',fontSize:'clamp(27px,4vw,48px)',lineHeight:1.2}}>kal chaldo na ab</p></div></section>}
    </div>
    <footer className="birthday-end"><Link to="/contact">← What Now</Link></footer>
  </main>
}
