import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';

const base='http://127.0.0.1:8765/appartamentitiziana-dev/';
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
const screenshots=process.env.SCREENSHOT_DIR;
if(screenshots)await mkdir(screenshots,{recursive:true});
const iso=d=>d.toISOString().slice(0,10);
const start=new Date();start.setUTCDate(start.getUTCDate()+12);
const end=new Date(start);end.setUTCDate(end.getUTCDate()+5);
const arrival=iso(start),departure=iso(end);
try{
 for(const lang of ['it','en','de']){
  const page=await browser.newPage({viewport:{width:1440,height:900},locale:({it:'it-IT',en:'en-GB',de:'de-DE'})[lang]});
  const path=lang==='it'?'':lang+'/';
  await page.goto(base+path,{waitUntil:'networkidle'});
  assert.equal(await page.locator('.apartment-preview .apt-preview-option').count(),2);
  assert.equal(await page.locator('.apartment-preview img').count(),2);
  const previewHeight=await page.locator('.apartment-preview').evaluate(el=>el.getBoundingClientRect().height);
  console.log('Apartment preview '+lang+': '+previewHeight+'px');
  if(screenshots&&lang==='it')await page.locator('.apartment-preview').screenshot({path:screenshots+'/apartments-preview-desktop.png'});
  assert.ok(previewHeight<560,'Compact apartment preview: '+previewHeight);
  const apartmentUrl=new URL(await page.locator('.apt-preview-all').getAttribute('href'),base).href;
  const aptPage=await browser.newPage({viewport:{width:1440,height:900}});
  await aptPage.goto(apartmentUrl,{waitUntil:'networkidle'});
  assert.equal(await aptPage.locator('.apt-unit').count(),2);
  assert.equal(await aptPage.locator('.home-header').count(),1);
  assert.deepEqual(await aptPage.locator('.apt-photo img').evaluateAll(async imgs=>{await Promise.all(imgs.map(async img=>{img.loading='eager';try{await img.decode()}catch{}}));return imgs.filter(i=>!i.naturalWidth).map(i=>i.src)}),[]);
  assert.equal(await aptPage.locator('.apt-marco-placeholder').count(),1);
  await aptPage.locator('.apt-gallery-all').click();
  assert.ok(await aptPage.locator('[data-apt-lightbox]').isVisible());
  await aptPage.locator('[data-apt-next]').click();
  assert.equal(await aptPage.locator('[data-apt-counter]').textContent(),'2 / 15');
  assert.ok(await aptPage.locator('[data-apt-lightbox] img').evaluate(async img=>{await img.decode();return img.naturalWidth>0}),'Full-size apartment gallery photo must load');
  await aptPage.keyboard.press('Escape');
  assert.equal(await aptPage.locator('[data-apt-lightbox]').isVisible(),false);
  await aptPage.evaluate(()=>{document.activeElement?.blur();window.scrollTo({top:0,behavior:'instant'})});
  assert.equal(await aptPage.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
  if(screenshots&&lang==='it')await aptPage.screenshot({path:screenshots+'/apartments-desktop.png',fullPage:true});
  await aptPage.setViewportSize({width:390,height:844});
  assert.equal(await aptPage.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
  const thumbs=await aptPage.locator('.apt-room-images button').evaluateAll(nodes=>nodes.map(el=>el.getBoundingClientRect().height));
  assert.ok(Math.max(...thumbs)<90,'Mobile room thumbnails must remain compact');
  if(screenshots&&lang==='it')await aptPage.screenshot({path:screenshots+'/apartments-mobile.png',fullPage:true});
  for(const id of ['tiziana','marco']){
    const href=await aptPage.locator('#'+id+' .apt-book').getAttribute('href');
    await aptPage.goto(new URL(href,base).href,{waitUntil:'networkidle'});
    assert.equal(await aptPage.locator('input[name=apartment]:checked').inputValue(),id);
    await aptPage.goto(apartmentUrl,{waitUntil:'networkidle'});
  }
  await aptPage.close();
  const broken=await page.locator('main img').evaluateAll(async images=>{
    await Promise.all(images.map(async img=>{img.loading='eager';try{await img.decode()}catch{}}));
    return images.filter(img=>!img.complete||img.naturalWidth===0).map(img=>img.currentSrc||img.src);
  });
  assert.deepEqual(broken,[],'Broken homepage images: '+lang);
  assert.equal(await page.locator('.stay-bar').count(),1);
  assert.equal(await page.locator('.seasons-editorial .home-season').count(),2);
  assert.equal(await page.locator('.home-header a[href$="/novita/"],.home-header a[href$="/news/"],.home-header a[href$="/neuigkeiten/"]').count(),0);
  assert.equal(await page.locator('.guide-preview details').count(),0);
  assert.deepEqual(await page.locator('.guide-photos img').evaluateAll(imgs=>imgs.map(img=>img.src.split('/').pop())),
    ['segnavia.webp','in-vetta.webp','in-ferrata.webp','cucciolo.webp','campanile.webp']);
  assert.equal(await page.locator('.guide-preview a').count(),1);
  assert.equal(await page.locator('.guide-preview-link').textContent(),{it:'La nostra guida',en:'Our guide',de:'Unser Guide'}[lang]);
  assert.ok(await page.locator('.guide-preview').evaluate(el=>el.getBoundingClientRect().height<640),'Guide text and two-row gallery');
  assert.equal(await page.locator('.guide-preview-link').getAttribute('href'),'/appartamentitiziana-dev/'+({it:'guida-ospiti/',en:'en/guest-guide/',de:'de/gaesteguide/'}[lang]));
  const checkGallery=async()=>{
    assert.ok(await page.locator('.guide-photos').evaluate(el=>{
      const gap=innerWidth<=760?8:12;
      const rect=sel=>el.querySelector(sel).getBoundingClientRect();
      const bounds=el.getBoundingClientRect();
      const signs=rect('.signs'), climb=rect('.climb'), church=rect('.church');
      const photos=[...el.querySelectorAll('img')].map(img=>img.getBoundingClientRect());
      const spaced=photos.every((a,i)=>photos.slice(i+1).every(b=>
        Math.max(b.left-a.right,a.left-b.right,b.top-a.bottom,a.top-b.bottom)>=gap-1));
      return spaced && signs.height>rect('.summit').height && signs.left===bounds.left
        && Math.abs(climb.right-bounds.right)<1 && Math.abs(climb.bottom-bounds.bottom)<1
        && (innerWidth<=760 ? church.left===signs.left : climb.height===signs.height);
    }), 'Guide gallery must keep clear gaps and align at both edges');
  };
  const checkPair=async pair=>{
    assert.ok(await pair.evaluateAll(nodes=>{
      if(nodes.length!==2)return false;
      const [a,b]=nodes.map(el=>el.getBoundingClientRect());
      return b.left-a.right>=4 && a.top===b.top && a.height===b.height && a.height>0;
    }), 'Images must be side by side, with a gap and equal heights');
  };
  await checkGallery();
  await checkPair(page.locator('.season-pair .home-season'));
  if(screenshots&&lang==='it')await page.locator('.guide-preview').screenshot({path:screenshots+'/guide-preview-desktop.png'});
  const guidePage=await browser.newPage({viewport:{width:1440,height:900}});
  await guidePage.goto(base+({it:'guida-ospiti/',en:'en/guest-guide/',de:'de/gaesteguide/'}[lang]),{waitUntil:'networkidle'});
  const footer=await page.locator('.tiziana-footer').innerText();
  assert.equal(await guidePage.locator('.tiziana-footer').innerText(),footer);
  assert.deepEqual(await guidePage.locator('.guide-landscape img').evaluateAll(imgs=>imgs.filter(img=>img.naturalWidth).map(img=>img.src.split('/').pop())),
    ['lago-diga.webp','sulla-roccia.webp']);
  assert.equal(await guidePage.locator('.guide-browser img[src*="/photos/"]').count(),0);
  const total=await guidePage.locator('[data-guide-card]').count();
  assert.ok(total>=57);
  const contact=guidePage.locator('.guide-contact[href^="https://wa.me/"]');
  assert.ok(await contact.isVisible());
  assert.ok(new URL(await contact.getAttribute('href')).searchParams.get('text').includes('Val di Sole'));
  await guidePage.locator('[data-season-button="winter"]').click();
  assert.equal(await guidePage.locator('.guide-browser img[src*="/photos/"]').count(),0);
  for(const id of ['huskyland-tonale','fede-ranch','equitazione-pellizzano','malga-stablasolo','malga-monte-sole','malga-fratte','malga-panciana']){
    const card=guidePage.locator('#'+id);
    assert.ok(await card.isVisible(),id);
    assert.ok(await card.locator('a[href^="tel:+39"]').isVisible());
    assert.equal(await card.locator('a[href^="https://"]').count(),2);
  }
  await guidePage.locator('[data-season-button="summer"]').click();
  assert.equal(await guidePage.locator('[data-guide-card]:not([hidden])[data-season="winter"]').count(),0);
  assert.ok(await guidePage.locator('#huskyland-tonale').isHidden());
  const filter=guidePage.locator('[data-filter]:enabled').first();
  const tag=await filter.getAttribute('data-filter');await filter.click();
  assert.ok(await guidePage.locator('[data-guide-card]:not([hidden])').evaluateAll((els,tag)=>els.every(el=>el.dataset.tags.split(' ').includes(tag)),tag));
  await guidePage.locator('[data-clear-filters]').click();
  assert.equal(await guidePage.locator('[data-guide-card]:not([hidden])').count(),total);
  await checkPair(guidePage.locator('.guide-landscape img'));
  if(screenshots&&lang==='it')await guidePage.screenshot({path:screenshots+'/guide-desktop.png'});
  await guidePage.setViewportSize({width:390,height:844});
  assert.equal(await guidePage.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
  await checkPair(guidePage.locator('.guide-landscape img'));
  if(screenshots&&lang==='it')await guidePage.screenshot({path:screenshots+'/guide-mobile.png'});
  await guidePage.goto(base+({it:'contatti/',en:'en/contacts/',de:'de/contacts/'}[lang]),{waitUntil:'networkidle'});
  assert.deepEqual(await guidePage.locator('.contact-photos img').evaluateAll(imgs=>imgs.filter(img=>img.naturalWidth).map(img=>img.src.split('/').pop())),
    ['Paese-1520.webp','valle-inverno.webp']);
  assert.deepEqual(await guidePage.locator('.contact-photos figcaption').allTextContents(),
    {it:['Estate Dimaro','Inverno Malé'],en:['Summer Dimaro','Winter Malé'],de:['Sommer Dimaro','Winter Malé']}[lang]);
  assert.equal(await guidePage.locator('.contact-method').count(),3);
  assert.equal(await guidePage.locator('.contact-locations').count(),0);
  assert.equal(await guidePage.locator('.contact-book').count(),1);
  assert.equal(await guidePage.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
  await checkPair(guidePage.locator('.contact-photos img'));
  if(screenshots&&lang==='it')await guidePage.screenshot({path:screenshots+'/contacts-mobile.png',fullPage:true});
  await guidePage.setViewportSize({width:1440,height:900});
  await checkPair(guidePage.locator('.contact-photos img'));
  if(screenshots&&lang==='it')await guidePage.screenshot({path:screenshots+'/contacts-desktop.png',fullPage:true});
  assert.equal(await guidePage.locator('.tiziana-footer').innerText(),footer);
  await guidePage.setViewportSize({width:1440,height:1200});
  assert.ok(await guidePage.locator('.tiziana-footer').evaluate(el=>Math.abs(el.getBoundingClientRect().bottom + scrollY - document.documentElement.scrollHeight)<2),'Footer must reach the bottom of Contacts');
  await guidePage.close();
  const eventUrl='https://www.visitvaldisole.it/'+({it:'it/eventi',en:'en/events',de:'de/veranstaltungen'}[lang]);
  assert.equal(await page.locator('.season-events-link').getAttribute('href'),eventUrl);
  assert.equal(await page.locator('.home-header a[href$="#esperienze"]').count(),2);
  assert.equal(await page.locator('.home-header a[href$="/cosa-fare/"],.home-header a[href$="/val-di-sole/"]').count(),0);
  const old=lang==='it'?'cosa-fare/':lang+'/val-di-sole/';
  const legacy=await browser.newPage();
  await legacy.goto(base+old,{waitUntil:'domcontentloaded'});
  await legacy.waitForURL(u=>u.hash==='#esperienze'&&!u.pathname.endsWith('/cosa-fare/')&&!u.pathname.endsWith('/val-di-sole/'));
  assert.ok(await legacy.locator('#esperienze').count());
  await legacy.goto(base+old+'#bike',{waitUntil:'domcontentloaded'});
  await legacy.waitForURL(u=>u.hash==='#attivita');
  assert.ok(await legacy.locator('.season-journal.summer').count());
  await legacy.close();
  assert.equal(await page.locator('.seasons-editorial p').count(),0,'Season diptych without activity lists');
  assert.deepEqual(await page.locator('.seasons-editorial .home-season img').evaluateAll(imgs=>imgs.map(img=>img.getAttribute('src').split('/').pop())),['summer-home-approved.webp','winter-home-approved.webp']);
  // The title should sit entirely against the sky, including at the narrowest crop.
  const checkSeasonTitles = async () => {
    const labels = page.locator('.seasons-editorial .home-season h3');
    assert.equal(await labels.count(),2);
    assert.equal(await page.locator('.home-season .season-caption').count(),0);
    assert.ok(await labels.evaluateAll(nodes => nodes.every(node => {
      const title=node.getBoundingClientRect();
      const image=node.closest('a').querySelector('img').getBoundingClientRect();
      return !node.children.length && getComputedStyle(node).textTransform==='none'
        && title.top>=image.top && title.bottom<=image.top+image.height*.4
        && title.left>=image.left && title.right<=image.right;
    })), 'Season titles must sit against the sky');
    const rows=page.locator('.season-logos');
    assert.equal(await rows.count(),2);
    assert.ok(await rows.evaluateAll(lists=>lists.every(list=>{
      const logos=[...list.querySelectorAll('img')];
      const box=list.getBoundingClientRect();
      const photo=list.closest('.season-column').querySelector('.home-season').getBoundingClientRect();
      const first=logos[0].getBoundingClientRect();
      return logos.length===5 && !list.closest('a') && !list.querySelector('a,button')
        && box.top>=photo.bottom-1 && list.scrollWidth<=list.clientWidth+1
        && logos.every(logo=>{
          const rect=logo.getBoundingClientRect();
          return rect.width>0 && Math.abs(rect.y+rect.height/2-(first.y+first.height/2))<2;
        });
    })), 'Five non-interactive logos aligned below each photo');
  };
  await checkSeasonTitles();
  const seasonHeight=await page.locator('.seasons-editorial').evaluate(el=>el.getBoundingClientRect().height);
  console.log('Season diptych '+lang+': '+seasonHeight+'px');
  if(screenshots&&lang==='it')await page.locator('.seasons-editorial').screenshot({path:screenshots+'/seasons-desktop.png'});
  assert.ok(seasonHeight<565,'Compact desktop seasons: '+seasonHeight);
  const fullReviews=page.locator('[data-full-review]');
  assert.equal(await fullReviews.filter({hasText:'Cristina'}).count(),1);
  const giada=fullReviews.filter({hasText:'Giada'});
  assert.equal(await giada.count(),1);
  assert.equal(await giada.locator('.guest-review-stars').count(),0);

  for(const season of await page.locator('.seasons-editorial .home-season').all()){
    const href=await season.getAttribute('href');
    const url=new URL(href,base).href;
    assert.ok((await page.request.get(url)).ok(),'Season link: '+href);
    const journal=await browser.newPage({viewport:{width:1440,height:900}});
    await journal.goto(url,{waitUntil:'networkidle'});
    assert.equal(await journal.locator('.season-journal h1').count(),1);
    const summer=href.includes('estate')||href.includes('summer')||href.includes('sommer');
    assert.equal(await journal.locator('.journal-chapter').count(),summer?4:3);
    assert.equal(await journal.locator('.journal-events').getAttribute('href'),eventUrl);
    assert.equal(await journal.locator('.journal-route > a').getAttribute('href'),'/appartamentitiziana-dev/'+path+'#esperienze');
    assert.equal(await journal.locator('.journal-resources a[href="'+eventUrl+'"]').count(),0);
    assert.equal(await journal.locator('.journal-resources a').count(),summer?7:4);
    assert.equal(await journal.locator('.journal-resources a[href*="val-di-sole-guest-card"]').count(),summer?1:0);
    if(screenshots&&lang==='it')await journal.locator('.journal-practical').screenshot({path:screenshots+'/'+(summer?'summer':'winter')+'-practical.png'});
    assert.equal(await journal.locator('.journal-photo-button').count(),summer?7:6);
    assert.equal(await journal.locator('.journal-placeholder').count(),0);
    assert.equal(await journal.locator('.outing-copy a[href*="#"]').count(),summer?4:3);
    const marks = journal.locator('.journal-logos');
    assert.deepEqual(await marks.evaluateAll(rows => rows.map(row =>
      [...row.querySelectorAll('li')].map(item => item.className)
    )), summer ? [
      ['adamello-brenta','stelvio'], ['logo-val-di-sole'], ['bikeland']
    ] : [
      ['campiglio','folgarida-marilleva','pinzolo','pejo','pontedilegno-tonale'],
      ['val-di-pejo','pejo-3000','stelvio'],
      ['val-di-rabbi','stelvio']
    ]);
    assert.equal(await marks.locator('a,button').count(),0);
    if(summer){
      assert.deepEqual(await journal.locator('.adventure-previews a').evaluateAll(links =>
        links.map(a=>[a.hostname, a.querySelector('.activity-brand').alt])
      ), [['www.ursusadventures.it','Ursus Adventures'],['trentinowild.it','Trentino Wild']]);
    }else{
      assert.equal(await journal.locator('.outing-ski img[src$="winter-chair.webp"]').count(),1);
      assert.doesNotMatch(await journal.locator('.outing-walk p').innerText(),/\b(cane|dog|Hund)\b/i);
    }
    for(const img of await journal.locator('.outing-photos img,.adventure-previews img').all()){
      assert.ok(await img.getAttribute('alt'));
      assert.ok(await img.evaluate(node=>node.width>0 && node.height>0));
    }
    assert.equal(await journal.locator('.home-header').count(),1);
    assert.equal(await journal.locator('.home-header a[href$="#casa"]').count(),2);
    await journal.locator('.journal-photo-button').first().click();
    assert.ok(await journal.locator('[data-journal-lightbox]').isVisible());
    await journal.keyboard.press('Escape');
    assert.equal(await journal.locator('[data-journal-lightbox]').isVisible(),false);
    await journal.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
    assert.deepEqual(await journal.locator('.season-cover img, .journal-photo-button img, .journal-logos img, .adventure-previews img').evaluateAll(async imgs=>{await Promise.all(imgs.map(async img=>{img.loading='eager';try{await img.decode()}catch{}}));return imgs.filter(i=>!i.naturalWidth).map(i=>i.src)}),[]);
    assert.ok(await journal.locator('.journal-book').getAttribute('href'));
    assert.equal(await journal.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
    if(screenshots&&lang==='it')await journal.screenshot({path:screenshots+'/'+(href.includes('estate')?'summer':'winter')+'-desktop.png',fullPage:true});
    await journal.setViewportSize({width:390,height:844});
    assert.equal(await journal.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
    if(screenshots&&lang==='it')await journal.screenshot({path:screenshots+'/'+(href.includes('estate')?'summer':'winter')+'-mobile.png',fullPage:true});
    await journal.close();
  }
  assert.equal(await page.locator('main .kicker').count(),0,'No numbered homepage labels');
  assert.equal(await page.locator('main #contatto').count(),0,'Remove redundant concluding CTA');
  assert.equal(await page.locator('.guest-review').count(),8);
  assert.equal(await page.locator('.guest-signature').textContent(),'Appartamenti Tiziana');
  assert.equal(await page.locator('.guest-voices a[href^="http"], [data-review-next], [data-review-prev]').count(),0);
  assert.ok(await page.locator('.guest-voices').evaluate(el=>el.getBoundingClientRect().height<350),'Compact review section');
  const authors=page.locator('.guest-authors button');
  assert.equal(await authors.count(),8);
  const active=page.locator('.guest-review[aria-hidden=false]');
  assert.equal(await active.locator('figcaption').textContent(),'Daniela');
  const checkQuote = async () => {
    const name=await page.locator('.guest-authors [aria-pressed=true]').textContent();
    assert.equal(await active.locator('figcaption').textContent(),name);
    const original=fullReviews.filter({hasText:name});
    assert.ok((await original.locator('p').textContent()).includes(await active.locator('q').textContent()));
    assert.deepEqual(await active.locator('.guest-review-stars').allTextContents(),await original.locator('.guest-review-stars').allTextContents());
  };
  await checkQuote();
  for(const author of await authors.all()){
    await author.click();
    assert.equal(await author.getAttribute('aria-pressed'),'true');
    await checkQuote();
  }
  await authors.last().press('ArrowRight');
  assert.equal(await authors.first().getAttribute('aria-pressed'),'true');
  await authors.nth(2).click();
  await page.locator('.guest-voices-all').click();
  assert.ok(await page.locator('[data-reviews-dialog]').isVisible());
  assert.equal(await fullReviews.count(),8);
  assert.equal(await fullReviews.first().locator('strong').textContent(),'Cristina');
  assert.equal(await page.locator('.guest-dialog-head p').count(),0);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('[data-reviews-dialog]').isVisible(),false);
  assert.ok(await page.locator('.guest-voices-all').evaluate(el=>el===document.activeElement));
  await authors.first().click();
  assert.equal(await page.locator('.footer-territory img').count(),2);
  assert.ok((await page.locator('.footer-meta').textContent()).includes('Copyright ©'));
  assert.ok(await page.locator('.footer-territory img').evaluateAll(async imgs=>{await Promise.all(imgs.map(img=>img.decode()));return imgs.every(img=>img.naturalWidth>0)}));
  const footerMetrics=await page.locator('.tiziana-footer').evaluate(el=>({height:el.getBoundingClientRect().height,display:getComputedStyle(el).display,padding:getComputedStyle(el).padding,background:getComputedStyle(el).backgroundColor}));
  console.log('Footer '+lang+': '+JSON.stringify(footerMetrics));
  assert.ok(await page.locator('.tiziana-footer').evaluate(el=>{
    const size = selector => parseFloat(getComputedStyle(el.querySelector(selector)).fontSize);
    return [...el.querySelectorAll('address a')].every(a=>parseFloat(getComputedStyle(a).fontSize)>size('.addresses strong'));
  }));
  const addresses=page.locator('.tiziana-footer .addresses a');
  assert.equal(await addresses.count(),2);
  for(const [index,street] of ['Via Blanchette 3','Arnago 11/A'].entries()){
    const link=addresses.nth(index);
    assert.ok((await link.innerText()).includes(street));
    assert.ok(new URL(await link.getAttribute('href')).searchParams.get('query').includes(street));
  }
  assert.ok(footerMetrics.height<190,'Compact footer desktop: '+JSON.stringify(footerMetrics));
  assert.equal(await page.locator('.tiziana-footer').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(217, 240, 110)');
  assert.ok((await page.locator('.footer-call').getAttribute('href')).startsWith('tel:'));
  assert.ok((await page.locator('.footer-book').getAttribute('href')).endsWith(lang==='it'?'/disponibilita/':'/'+lang+'/availability/'));
  for(const prefix of ['mailto:', 'https://wa.me/', 'tel:']){
    const contact=page.locator('.tiziana-footer a[href^="'+prefix+'"]');
    assert.ok(await contact.isVisible());
    assert.ok((await contact.innerText()).trim().length>0);
  }
  if(screenshots&&lang==='it'){
    await page.locator('.seasons-editorial').screenshot({path:screenshots+'/seasons-desktop.png'});
    await page.locator('.guest-voices').screenshot({path:screenshots+'/reviews-desktop.png'});
    await page.locator('.tiziana-footer').screenshot({path:screenshots+'/footer-desktop.png'});
  }
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
  assert.equal(await page.locator('.home-header .header-topline > *').count(),3);
  assert.ok((await page.locator('.header-call').getAttribute('href')).startsWith('tel:'));
  await page.locator('.header-enquiry summary').click();
  assert.equal(await page.locator('.header-enquiry-menu a').count(),2);
  assert.ok(await page.locator('.header-enquiry-menu a').first().isVisible());
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.header-enquiry').getAttribute('open'),null);
  const fold=await page.locator('.home-opening').evaluate(e=>e.getBoundingClientRect().bottom);
  assert.ok(Math.abs(fold-900)<2,'Opening must fill the viewport: '+fold);
  assert.equal(await page.locator('.home-hero .pill-button').count(),0);
  assert.ok((await page.locator('.home-hero picture img').getAttribute('src')).includes('hero-approved-clouds.webp'));
  const defaults=await page.locator('.stay-bar input[type=date]').evaluateAll(inputs=>inputs.map(input=>input.value));
  assert.ok(defaults.every(Boolean),'Date defaults are required');
  assert.equal((Date.parse(defaults[1])-Date.parse(defaults[0]))/86400000,7);
  assert.equal(new Date(defaults[0]+'T12:00:00Z').getUTCDay(),6);
  assert.equal(await page.locator('[data-date-display=arrival]').textContent(),defaults[0].split('-').reverse().join('/'));
  assert.equal(await page.locator('.stay-bar select').inputValue(),'2');
  await page.locator('[data-date-display=arrival]').click();
  assert.ok(await page.locator('.stay-picker').isVisible());
  assert.ok(await page.locator('.stay-picker-grid button').count()>27);
  assert.equal(await page.locator('.stay-picker-grid .range-edge').count(),1);
  assert.equal(await page.locator('.stay-picker-grid .in-range').count(),0);
  assert.equal(await page.locator('.home-hero .home-destination-marks').count(),0);
  assert.equal(await page.locator('.stay-bar .stay-destination-logo').count(),2);
  assert.ok(await page.locator('.stay-destination-left').isVisible());
  assert.ok(await page.locator('.stay-destination-right').isVisible());
  const positions=await page.locator('.stay-bar').evaluate(el=>{
    const rect=s=>el.querySelector(s).getBoundingClientRect();
    return {left:rect('.stay-destination-left').right,arrival:rect('.stay-field').left,submit:rect('.stay-submit').right,right:rect('.stay-destination-right').left};
  });
  assert.ok(positions.left<=positions.arrival && positions.submit<=positions.right,'Logos must flank the booking fields');
  assert.ok(await page.locator('.stay-bar').evaluate(e=>e.getBoundingClientRect().height<100),'Compact desktop strip');

  if(screenshots&&lang==='it')await page.screenshot({path:screenshots+'/cover-calendar.png'});
  await page.locator('.stay-picker-grid [data-day="'+defaults[0]+'"]').click();
  assert.equal(await page.locator('.stay-picker').isVisible(),false);
  assert.equal(await page.locator('[name=arrival]').inputValue(),defaults[0]);
  await page.locator('[data-date-display=departure]').click();
  assert.ok(await page.locator('.stay-picker-grid [data-day="'+defaults[1]+'"].range-end').isVisible());
  if(defaults[0].slice(0,7)===defaults[1].slice(0,7)){
    assert.equal(await page.locator('.stay-picker-grid .range-start').count(),1);
    assert.equal(await page.locator('.stay-picker-grid .in-range').count(),6);
  }else{
    await page.locator('[data-picker-prev]').click();
    assert.equal(await page.locator('.stay-picker-grid .range-start').count(),1);
  }
  if(screenshots&&lang==='it')await page.screenshot({path:screenshots+'/departure-calendar.png'});
  await page.keyboard.press('Escape');

  if(screenshots&&lang==='it')await page.screenshot({path:screenshots+'/cover-desktop.png'});
  assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'noindex,nofollow');
  await page.locator('.stay-bar [name=arrival]').fill(arrival);
  await page.locator('.stay-bar [name=departure]').fill(departure);
  await page.locator('.stay-bar [name=guests]').selectOption('4');
  if(screenshots&&lang==='it')await page.screenshot({path:screenshots+'/home-desktop.png',fullPage:true});
  await Promise.all([page.waitForURL(/availability\/\?|disponibilita\/\?/),page.locator('.stay-bar button[type=submit]').click()]);
  assert.equal(await page.locator('[name=arrival]').inputValue(),arrival);
  assert.equal(await page.locator('[name=departure]').inputValue(),departure);
  assert.equal(await page.locator('[name=guests]').inputValue(),'4');
  assert.equal(await page.locator('.stay-option-copy strong').count(),2);
  assert.equal(await page.locator('.stay-status[data-state=unknown]').count(),2);
  await page.locator('input[name=apartment][value=marco]').check();
  assert.equal(await page.locator('input[name=apartment][value=marco]').isChecked(),true);
  assert.ok(await page.locator('.stay-days button').count()>50);
  assert.ok((await page.locator('[data-summary]').textContent()).includes('5'));
  if(screenshots&&lang==='it')await page.screenshot({path:screenshots+'/availability-desktop.png',fullPage:true});
  // Verify outbound message without sending it.
  await page.route('https://wa.me/**',r=>r.fulfill({status:200,body:'Test only'}));
  const request=page.waitForRequest(r=>r.url().startsWith('https://wa.me/'));
  await page.locator('.stay-confirm button').click();
  const url=new URL((await request).url());
  assert.ok(url.searchParams.get('text').includes('Marco'));
  await page.setViewportSize({width:390,height:844});
  for(const target of [base+path,base+(lang==='it'?'disponibilita/':lang+'/availability/')+'?arrival='+arrival+'&departure='+departure+'&guests=4']){
   await page.goto(target,{waitUntil:'networkidle'});
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
   assert.equal(overflow,false,'Horizontal overflow: '+target);
   const footerHeight=await page.locator('.tiziana-footer').evaluate(el=>el.getBoundingClientRect().height);
   assert.ok(footerHeight<380,'Compact footer mobile: '+footerHeight);
   if(!target.includes('?')){
     assert.ok(await page.locator('.seasons-editorial').evaluate(el=>el.getBoundingClientRect().height<700),'Mobile photos and logo rows');
     await checkSeasonTitles();
     await checkGallery();
     await authors.nth(1).click();
     await checkQuote();
     await authors.first().click();
     await page.locator('.guest-voices-all').click();
     assert.ok(await page.locator('[data-reviews-dialog]').isVisible());
     await page.keyboard.press('Escape');
     await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
   }
   if(!target.includes('?')){
     assert.ok(Math.abs((await page.locator('.home-opening').evaluate(e=>e.getBoundingClientRect().bottom))-844)<2,'Mobile first fold');
     assert.ok(await page.locator('.stay-destination-left').isVisible());
     assert.ok(await page.locator('.stay-destination-right').isVisible());
     const mobileLogos=await page.locator('.stay-bar').evaluate(el=>{
       const rect=s=>el.querySelector(s).getBoundingClientRect();
       return {left:rect('.stay-destination-left').right,buttonLeft:rect('.stay-submit').left,buttonRight:rect('.stay-submit').right,right:rect('.stay-destination-right').left};
     });
     assert.ok(mobileLogos.left<=mobileLogos.buttonLeft && mobileLogos.buttonRight<=mobileLogos.right,'Mobile logos must flank the booking action');
     await page.locator('[data-date-display=departure]').click();
     assert.ok(await page.locator('.stay-picker').isVisible());
     if(screenshots&&lang==='it')await page.screenshot({path:screenshots+'/calendar-mobile.png'});
     await page.keyboard.press('Escape');
   }
   if(screenshots&&lang==='it')await page.screenshot({path:screenshots+'/'+(target.includes('?')?'availability':'home')+'-mobile.png',fullPage:true});
  }
  await page.close();
  console.log('Passed: '+lang+' homepage, date transfer, apartment selection, WhatsApp URL, mobile width');
 }
}finally{await browser.close()}
