/* Builds the whole site from games.js. You normally don't need to edit this file. */
(function(){
  const $ = s => document.querySelector(s);
  const app = $('#app');
  // localStorage wrapper (never crashes if storage is blocked)
  const store = {
    get(k,d){ try{ const v=JSON.parse(localStorage.getItem(k)); return v==null?d:v }catch(e){ return d } },
    set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)) }catch(e){} }
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let favs = store.get('ua_favs', []), recent = store.get('ua_recent', []), cat = 'All', query = '';

  // ----- theme (remembered) -----
  function setTheme(t){
    document.documentElement.dataset.theme = t;
    $('#theme').textContent = t === 'dark' ? '☀️' : '🌙';
    store.set('ua_theme', t);
  }
  setTheme(store.get('ua_theme', matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
  $('#theme').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

  document.title = SITE.name;
  $('#siteName').textContent = SITE.name;
  $('#foot').textContent = SITE.footer;

  // ----- cards -----
  const card = g => `<article class="card"><a href="#play-${esc(g.id)}"><img src="${esc(g.thumb)}" alt="" loading="lazy"><div class="cb"><h3>${esc(g.title)}</h3><p>${esc(g.description)}</p><span class="tag">${esc(g.category)}</span></div></a><button class="heart ${favs.includes(g.id)?'on':''}" data-id="${esc(g.id)}" aria-label="Favorite ${esc(g.title)}">♥</button></article>`;

  function home(){
    const cats = ['All','Favorites',...new Set(GAMES.map(g => g.category))];
    const list = GAMES.filter(g =>
      (cat==='All' || (cat==='Favorites' ? favs.includes(g.id) : g.category===cat)) &&
      (g.title+' '+g.description+' '+g.category).toLowerCase().includes(query));
    const rec = recent.map(id => GAMES.find(g => g.id===id)).filter(Boolean);
    app.innerHTML =
      `<section class="hero"><h1>${esc(SITE.name)}</h1><p>${esc(SITE.tagline)}</p></section>
       <div class="chips">${cats.map(c => `<button class="chip ${c===cat?'on':''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}</div>
       ${rec.length && !query && cat==='All' ? `<h2 class="row">Recently played</h2><div class="scroll">${rec.map(card).join('')}</div>` : ''}
       <h2 class="row">${cat==='All' ? 'All games' : esc(cat)}</h2>
       ${list.length ? `<div class="grid">${list.map(card).join('')}</div>` : `<p class="empty">${cat==='Favorites' && !favs.length ? 'Tap the heart on any game to save it here.' : 'No games match. Try another word or category.'}</p>`}`;
  }

  // ----- game page -----
  function play(id){
    const g = GAMES.find(x => x.id===id);
    if(!g){ location.hash = 'home'; return; }
    recent = [id, ...recent.filter(r => r!==id)].slice(0,6);
    store.set('ua_recent', recent);
    // GAME_HTML only exists in the single-file build; otherwise we load the game folder / embed URL
    const src = (window.GAME_HTML && GAME_HTML[g.id]) ? `srcdoc="${esc(GAME_HTML[g.id])}"` : `src="${esc(g.embed || g.path)}"`;
    app.innerHTML =
      `<div class="bar"><button id="back">← Back</button><h2>${esc(g.title)}</h2>
         <button class="heart ${favs.includes(id)?'on':''}" data-id="${esc(id)}" aria-label="Favorite">♥</button>
         <button id="fs">Fullscreen</button></div>
       <div class="stage" id="stage"><button class="xfs" id="xfs">Exit fullscreen</button>
         <iframe id="gf" title="${esc(g.title)}" ${src} allow="fullscreen; autoplay"></iframe></div>
       <section class="how"><h3>How to play</h3><p>${esc(g.how)}</p><p class="credit">Credit: ${esc(g.credit||'')}</p></section>`;
    const gf = $('#gf'), st = $('#stage');
    const focusGame = () => { try{ gf.focus(); gf.contentWindow.focus(); }catch(e){} };
    gf.onload = focusGame;
    st.addEventListener('pointerdown', focusGame);
    $('#back').onclick = () => { location.hash = 'home'; };
    $('#fs').onclick = () => {
      const req = st.requestFullscreen || st.webkitRequestFullscreen;
      if(req) req.call(st); else st.classList.add('pfs');
      setTimeout(focusGame, 150);
    };
    $('#xfs').onclick = () => st.classList.remove('pfs');
    window.scrollTo(0,0);
  }

  function route(){
    const h = location.hash.slice(1);
    h.startsWith('play-') ? play(h.slice(5)) : home();
  }

  // ----- events -----
  app.addEventListener('click', e => {
    const h = e.target.closest('.heart');
    if(h){
      const id = h.dataset.id;
      favs = favs.includes(id) ? favs.filter(f => f!==id) : [...favs, id];
      store.set('ua_favs', favs);
      document.querySelectorAll('.heart[data-id="'+id+'"]').forEach(b => b.classList.toggle('on', favs.includes(id)));
      if(cat==='Favorites' && !location.hash.startsWith('#play-')) home();
      return;
    }
    const c = e.target.closest('.chip');
    if(c){ cat = c.dataset.cat; home(); }
  });
  $('#q').addEventListener('input', e => {
    query = e.target.value.trim().toLowerCase();
    if(location.hash.startsWith('#play-')) location.hash = 'home'; else home();
  });
  // stop arrow keys / space from scrolling the page while playing
  addEventListener('keydown', e => {
    if(location.hash.startsWith('#play-') && ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key) && !/INPUT|BUTTON/.test(document.activeElement.tagName)) e.preventDefault();
    if(e.key==='Escape'){ const s=$('#stage'); if(s) s.classList.remove('pfs'); }
  });
  addEventListener('hashchange', route);
  route();
})();
