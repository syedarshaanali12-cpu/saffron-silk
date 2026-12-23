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
  photos: [{src:'',caption:''},{src:'',caption:''},{src:'',caption:''}]
};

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
              <h1>{page.heading}<em className="birthday-name">{page.name}</em></h1>
              <div className="birthday-flourish" aria-hidden="true">♡</div>
              {page.introduction&&<p className="birthday-intro">{page.introduction}</p>}
              <a className="birthday-scroll" href="#birthday-favourites">For you <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <StickerGroup side="right" numbers={stickerGroups[1]}/>
        </div>
      </section>
      <section id="birthday-favourites" className="birthday-favourites" aria-label="Ilma’s favourites">
        <figure className="birthday-collage"><img src={asset+'ilmas-favourites.webp'} alt="Ilma’s favourites — a handmade collage of books, a pink mouse, a scooter, white chocolate, kajal, music, Diet Coke and coffee." width="1448" height="1086" loading="lazy"/></figure>
      </section>
      {photos.length>0&&<section className="birthday-gallery" aria-label="Birthday photographs">{photos.map((photo,index)=><figure className="birthday-photo" key={index}><img loading="lazy" src={photo.src} alt={photo.caption||'Birthday memory'}/>{photo.caption&&<figcaption>{photo.caption}</figcaption>}</figure>)}</section>}
      {(page.letterHeading||page.letter)&&<section className="birthday-letter"><div className="birthday-letter-inner">{page.letterHeading&&<h2>{page.letterHeading}</h2>}{page.letter&&<p>{page.letter}</p>}</div></section>}
    </div>
    <footer className="birthday-end"><Link to="/contact">← What Now</Link></footer>
  </main>
}
