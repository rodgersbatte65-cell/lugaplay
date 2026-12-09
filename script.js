const demoTitles = [
 {
  id: 'the-orphans-vj-emmy',
  title: 'The Orphans',
  year: '2025',
  genre: 'Action',
  language: 'Luganda VJ',
  vj: 'VJ Emmy',
  rating: 'New',
  tag: 'VJ EMMY',
  kind: 'Movie',
  description: 'Two estranged childhood friends—one now a police officer, the other a fixer—reunite after a former partner dies suspiciously. Her daughter’s search for answers draws them into a dangerous case.',
  poster: 'linear-gradient(145deg,#657b87,#3d5360 48%,#12191f)',
  shelf: 'new',
  videoUrl: 'https://res.cloudinary.com/wbeap2af/video/upload/v1796782172/WhatsApp_Video_2026-11-30_at_4.10.37_AM.mp4'
},
  {id:'river-beyond',title:'The River Beyond',year:'2026',genre:'Drama',language:'Luganda VJ',vj:'VJ Nambi',rating:'8.4',tag:'NEW',kind:'Movie',description:'A family returns to the lakeside village they left behind and discovers that some promises travel further than the river.',poster:'linear-gradient(145deg,#82968a,#384e48 48%,#111817)',shelf:'new',featured:true},
  {id:'kampala-nights',title:'Kampala Nights',year:'2025',genre:'Drama',language:'Ugandan',vj:'Original audio',rating:'8.1',tag:'UGANDAN FILM',kind:'Movie',description:'One night in the city brings a boda rider, a radio host and a runaway bride onto the same unexpected path.',poster:'linear-gradient(145deg,#d17e4b,#653c38 47%,#17151c)',shelf:'new'},
  {id:'last-drum',title:'The Last Drum',year:'2026',genre:'Action',language:'Luganda VJ',vj:'VJ Kato',rating:'8.7',tag:'VJ PICK',kind:'Movie',description:'When a sacred drum goes missing, a young mechanic follows its trail to protect the community’s oldest tradition.',poster:'linear-gradient(145deg,#c69a52,#755331 45%,#1c1714)',shelf:'new'},
  {id:'home-again',title:'Home Again',year:'2025',genre:'Comedy',language:'Ugandan',vj:'Original audio',rating:'7.9',tag:'FEEL-GOOD',kind:'Movie',description:'A city cousin arrives for one weekend and accidentally turns a quiet family reunion into a neighbourhood event.',poster:'linear-gradient(145deg,#76a6a1,#46696b 48%,#172224)',shelf:'new'},
  {id:'red-earth',title:'Red Earth',year:'2026',genre:'Action',language:'Luganda VJ',vj:'VJ Nambi',rating:'8.2',tag:'EDGE OF SEAT',kind:'Movie',description:'A driver carrying a mysterious package across the countryside finds that the road behind him is closing fast.',poster:'linear-gradient(145deg,#c65e43,#753e34 45%,#201716)',shelf:'popular'},
  {id:'second-chance',title:'Second Chance',year:'2025',genre:'Drama',language:'Ugandan',vj:'Original audio',rating:'8.0',tag:'HEART & SOUL',kind:'Movie',description:'A celebrated singer comes home to rebuild a music school and reconnect with the people who knew her first.',poster:'linear-gradient(145deg,#8970a4,#514366 46%,#191721)',shelf:'popular'},
  {id:'weekend-plan',title:'The Weekend Plan',year:'2026',genre:'Comedy',language:'Luganda VJ',vj:'VJ Kato',rating:'7.8',tag:'GOOD VIBES',kind:'Movie',description:'Three friends make one small plan for Saturday. By sunset, the entire town has joined in.',poster:'linear-gradient(145deg,#daa74f,#8a6136 43%,#201a16)',shelf:'popular'},
  {id:'quiet-storm',title:'Quiet Storm',year:'2025',genre:'Drama',language:'Ugandan',vj:'Original audio',rating:'8.3',tag:'CRITICS PICK',kind:'Movie',description:'A market vendor and her daughter navigate a changing neighbourhood while holding tight to their own idea of home.',poster:'linear-gradient(145deg,#698399,#405666 48%,#161c23)',shelf:'popular'},
  {id:'city-of-stars',title:'City of Stars',year:'2026',genre:'Drama',language:'Luganda VJ',vj:'VJ Nambi',rating:'8.6',tag:'SEASON 1',kind:'Series',description:'Two sisters build a new life in Kampala while chasing a dream that brings the whole family together.',poster:'linear-gradient(145deg,#6b8ac0,#42486d 46%,#161522)',shelf:'series'},
  {id:'the-crossing',title:'The Crossing',year:'2025',genre:'Action',language:'Luganda VJ',vj:'VJ Kato',rating:'8.2',tag:'SEASON 2',kind:'Series',description:'A border town detective uncovers a mystery that changes with every episode.',poster:'linear-gradient(145deg,#668f82,#314c4a 46%,#131c1b)',shelf:'series'},
  {id:'market-days',title:'Market Days',year:'2025',genre:'Comedy',language:'Ugandan',vj:'Original audio',rating:'7.9',tag:'NEW EPISODES',kind:'Series',description:'The traders at one lively market turn everyday business into a comedy of friendship and family.',poster:'linear-gradient(145deg,#d99858,#795140 45%,#201817)',shelf:'series'},
  {id:'north-road',title:'North Road',year:'2026',genre:'Drama',language:'Luganda VJ',vj:'VJ Nambi',rating:'8.5',tag:'SEASON 1',kind:'Series',description:'A young journalist returns home and finds a story waiting in every corner of the district.',poster:'linear-gradient(145deg,#bd7956,#66504a 48%,#1e1b1a)',shelf:'series'}
];

const titleKey='lugaplay.library.v1';
const channelKey='lugaplay.channels.v1';
let addedTitles=JSON.parse(localStorage.getItem(titleKey)||'[]');
let addedChannels=JSON.parse(localStorage.getItem(channelKey)||'[]');
let activeFilter='All';
let query='';
const $=selector=>document.querySelector(selector);
const $$=selector=>[...document.querySelectorAll(selector)];
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const allTitles=()=>[...addedTitles,...demoTitles];

function card(title,rank=''){
  return `<article class="title-card" data-id="${esc(title.id)}" tabindex="0" role="button" aria-label="More about ${esc(title.title)}">
    <div class="poster" style="--poster:${title.poster||'linear-gradient(145deg,#526268,#242b33)'}">
      ${title.posterUrl?`<img src="${esc(title.posterUrl)}" alt="" class="poster-image">`:''}
      <span class="poster-tag">${esc(title.tag||title.language||'FEATURED')}</span>
      <div class="poster-art"></div><div class="poster-copy"><small>${esc(title.language||'Ugandan')}</small><h3>${esc(title.title)}</h3></div>
      <span class="poster-play">▶</span>${rank?`<span class="rank-number">${rank}</span>`:''}
    </div>
    <div class="card-info"><div><h3>${esc(title.title)}</h3><p>${esc(title.vj||title.language||'Ugandan')} · ${esc(title.year)}</p></div><span class="rating">★ ${esc(title.rating||'New')}</span></div>
  </article>`;
}

function bindCards(root){
  root.querySelectorAll('.title-card').forEach(element=>{
    const open=()=>showDetails(element.dataset.id);
    element.onclick=open;
    element.onkeydown=event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();open()}};
  });
}

function renderShelves(){
  const movies=allTitles().filter(item=>item.kind!=='Series');
  const series=allTitles().filter(item=>item.kind==='Series');
  const newer=movies.filter(item=>item.shelf==='new'||item.id.startsWith('user-'));
  const popular=movies.filter(item=>item.shelf==='popular'||item.shelf==='new').slice(0,8);
  $('#newRow').innerHTML=newer.map(item=>card(item)).join('');
  $('#seriesRow').innerHTML=series.map(item=>card(item)).join('');
  $('#popularRow').innerHTML=popular.map((item,index)=>card(item,index+1)).join('');
  $$('.poster-row').forEach(bindCards);
  const channels=[
    {title:'Uganda News',description:'News & current affairs',tone:'news'},
    {title:'Pearl Culture',description:'Culture & community',tone:'culture'},
    {title:'Kampala Music',description:'Music & entertainment',tone:'music'},
    ...addedChannels.map(item=>({...item,tone:'added'}))
  ];
  $('#channelGrid').innerHTML=channels.map(channel=>`<button class="channel-card ${channel.tone}" data-channel="${esc(channel.id||'')}"><span class="channel-live"><i></i>${channel.videoUrl?'LIVE':'CHANNEL'}</span><span class="channel-symbol">${channel.tone==='news'?'N':channel.tone==='culture'?'P':channel.tone==='music'?'♪':'▶'}</span><strong>${esc(channel.title)}</strong><small>${esc(channel.description||'Tap to watch live')}</small><span class="channel-watch">▶</span></button>`).join('');
  $$('.channel-card').forEach(element=>element.onclick=()=>{const channel=addedChannels.find(item=>item.id===element.dataset.channel);if(channel)openPlayer(channel);else toast('This sample channel has no stream link yet.')});
}

function renderSearch(){
  const filtered=allTitles().filter(item=>{
    const matchesFilter=activeFilter==='All'||item.genre===activeFilter||item.language===activeFilter;
    const text=`${item.title} ${item.genre} ${item.language} ${item.vj} ${item.description}`.toLowerCase();
    return matchesFilter&&text.includes(query.toLowerCase());
  });
  const browsing=query||activeFilter!=='All';
  $('#searchResults').hidden=!browsing;
  $$('.shelf,#live').forEach(section=>section.hidden=browsing);
  if(!browsing)return;
  $('#searchHeading').textContent=query?`Results for “${query}”`:activeFilter==='All'?'Browse all titles':`${activeFilter} titles`;
  $('#searchGrid').innerHTML=filtered.map(item=>card(item)).join('');
  $('#emptyState').hidden=filtered.length>0;
  bindCards($('#searchGrid'));
}

function showDetails(id){
  const item=allTitles().find(title=>title.id===id);if(!item)return;
  $('#detailContent').innerHTML=`<div class="detail-art" style="--poster:${item.poster||'linear-gradient(145deg,#526268,#242b33)'}">${item.posterUrl?`<img src="${esc(item.posterUrl)}" alt="" class="poster-image">`:''}<span class="poster-tag">${esc(item.tag||'LUGAPLAY')}</span><h2>${esc(item.title)}</h2></div><div class="detail-copy"><p class="detail-meta">${esc(item.kind||'Movie')} · ${esc(item.year)} · ${esc(item.genre)} · ${esc(item.language||'Ugandan')} · ★ ${esc(item.rating||'New')}</p><p class="vj-credit">Translated by <strong>${esc(item.vj||'LugaPlay')}</strong></p><p>${esc(item.description||'Add a description for this title.')}</p><div class="detail-actions"><button class="button button-primary" id="playTitle">▶&nbsp; Watch now</button><button class="button button-quiet" id="saveTitle">＋&nbsp; My list</button></div></div>`;
  $('#playTitle').onclick=()=>openPlayer(item);
  $('#saveTitle').onclick=()=>toast('Sign in to keep a personal watch list.');
  $('#detailDialog').showModal();
}

function openPlayer(item){
  $('#detailDialog').close();
  if(!item.videoUrl){
    $('#playerContent').innerHTML=`<div class="video-placeholder"><span>▶</span><p>VIDEO PLAYER</p></div><h2 class="player-title">${esc(item.title)}</h2><p class="player-note">This sample title needs an authorized video stream link before it can play.</p><button class="button button-primary" id="playerAdd">＋ Add video link</button>`;
    $('#playerAdd').onclick=()=>openForm('title',item.id);
  }else{
    $('#playerContent').innerHTML=`<video class="video-frame" controls autoplay playsinline src="${esc(item.videoUrl)}"></video><h2 class="player-title">${esc(item.title)}</h2><p class="player-note">If playback fails, the video host may not support embedding on this site.</p>`;
  }
  $('#playerDialog').showModal();
}

function openForm(kind='title',editId=null){
  const isTitle=kind==='title';
  $('#formContent').innerHTML=`<p class="section-label">LUGAPLAY CONTENT</p><h2>${isTitle?'Add a movie or series':'Add a live channel'}</h2><p class="intro">Add your title details and a hosted video stream. Use content you own or are authorized to distribute.</p><form id="contentForm"><div class="form-grid"><div class="field full"><label for="itemName">${isTitle?'Title':'Channel name'} *</label><input required id="itemName" placeholder="${isTitle?'Enter the movie or series title':'Enter channel name'}"></div>${isTitle?`<div class="field"><label for="itemKind">Type</label><select id="itemKind"><option>Movie</option><option>Series</option></select></div><div class="field"><label for="itemGenre">Category</label><select id="itemGenre"><option>Drama</option><option>Action</option><option>Comedy</option><option>Documentary</option></select></div><div class="field"><label for="itemLanguage">Language / VJ</label><input id="itemLanguage" placeholder="e.g. Luganda VJ"></div><div class="field"><label for="itemVj">VJ name</label><input id="itemVj" placeholder="e.g. VJ name"></div><div class="field"><label for="itemYear">Year</label><input id="itemYear" type="number" min="1900" max="2100" value="2026"></div><div class="field"><label for="itemTag">Badge</label><input id="itemTag" placeholder="NEW, HOT, SEASON 1"></div><div class="field full"><label for="itemDescription">Description</label><textarea id="itemDescription" placeholder="Short summary of the story"></textarea></div><div class="field full"><label for="posterUrl">Poster image URL</label><input id="posterUrl" type="url" placeholder="https://your-site.com/poster.jpg"></div>`:''}<div class="field full"><label for="videoUrl">${isTitle?'Movie / episode stream URL':'Live stream URL'} *</label><input required id="videoUrl" type="url" placeholder="https://your-authorized-host/video.mp4"></div></div><div class="form-actions"><button class="button button-primary" type="submit">Save ${isTitle?'title':'channel'}</button><button class="button button-quiet" type="button" data-close>Cancel</button></div></form>`;
  $('#contentForm').onsubmit=event=>{
    event.preventDefault();
    const item={id:editId||`user-${Date.now()}`,title:$('#itemName').value.trim(),kind:$('#itemKind')?.value||'Live TV',genre:$('#itemGenre')?.value||'Live TV',language:$('#itemLanguage')?.value||'Ugandan',vj:$('#itemVj')?.value||'LugaPlay',year:$('#itemYear')?.value||'2026',tag:$('#itemTag')?.value||'NEW',description:$('#itemDescription')?.value||'',posterUrl:$('#posterUrl')?.value||'',videoUrl:$('#videoUrl').value.trim(),rating:'New',shelf:'new',poster:'linear-gradient(145deg,#54716e,#293b40)'};
    if(isTitle){if(editId){const index=addedTitles.findIndex(existing=>existing.id===editId);if(index>=0)addedTitles[index]={...addedTitles[index],...item};else addedTitles.unshift(item)}else addedTitles.unshift(item);localStorage.setItem(titleKey,JSON.stringify(addedTitles));renderShelves();renderSearch();toast('Title added to LugaPlay.')}else{addedChannels.unshift(item);localStorage.setItem(channelKey,JSON.stringify(addedChannels));renderShelves();toast('Channel added to LugaPlay.')}
    $('#formDialog').close();
  };
  $('#formDialog').showModal();
}

function toast(message){const element=$('#toast');element.textContent=message;element.classList.add('show');setTimeout(()=>element.classList.remove('show'),2500)}

$('#search').addEventListener('input',event=>{query=event.target.value.trim();renderSearch()});
$('#filters').addEventListener('click',event=>{const button=event.target.closest('[data-filter]');if(!button)return;activeFilter=button.dataset.filter;$$('.chip').forEach(chip=>chip.classList.toggle('selected',chip===button));renderSearch()});
$('#heroPlay').onclick=()=>openPlayer(demoTitles.find(item=>item.featured));
$('#heroInfo').onclick=()=>showDetails('river-beyond');
$('#addTitle').onclick=()=>openForm('title');
$('#addChannel').onclick=()=>openForm('channel');
$('#signIn').onclick=()=>toast('Account sign-in will be connected when the LugaPlay backend is added.');
$('#profileBtn').onclick=()=>toast('Create an account to manage your LugaPlay profile.');
$('#membershipBtn').onclick=()=>$('#movies').scrollIntoView({behavior:'smooth'});
document.addEventListener('click',event=>{if(event.target.matches('[data-close]'))event.target.closest('dialog').close()});
document.addEventListener('keydown',event=>{if(event.key==='/'&&!event.target.matches('input,textarea')){event.preventDefault();$('#search').focus()}if(event.key==='Escape')$$('dialog[open]').forEach(dialog=>dialog.close())});
renderShelves();
renderSearch();
