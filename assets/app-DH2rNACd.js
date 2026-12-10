import{f as e}from"./index-s2gvFGpf.js";var t=[{id:`2026-12-10-open`,date:`2026-12-10`,title:`ケミストリー・ラボの入り口ができました`,html:`アプリの名前が「ラボ」になり、<b>フィジクス・ラボ</b>と<b>ケミストリー・ラボ</b>を選べるようになりました。2つは別々のゲームで、カード・記録・実績もそれぞれ別です。<br>ケミストリー・ラボは、物質を合成して点を競うカードゲームです（理論・無機・有機・高分子の4分野）。今は準備中で、できたものから順に使えるようにしていきます。`}],n=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),r=`<svg class="ch-deco" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <g fill="none" stroke="#5ff2c8" stroke-width="2" opacity=".22">
    <path d="M40 300 v-60 h14 v60 M47 240 v-40"/><path d="M90 300 l18 -70 h-10 v-40 h24 v40 h-10 l18 70 z"/>
    <path d="M300 300 q-24 0 -24 -26 q0 -24 22 -34 v-36 h16 v36 q22 10 22 34 q0 26 -24 26 z"/><path d="M350 300 v-90 h12 v90"/>
  </g>
  <g fill="none" stroke="#9fe8ff" stroke-width="1.6" opacity=".14" transform="translate(200 90)">
    <path d="M0 -26 L22 -13 L22 13 L0 26 L-22 13 L-22 -13 Z"/><circle r="12"/><path d="M22 -13 L44 -26 M44 -26 L62 -16"/>
  </g>
</svg>`,i=[{k:`play`,icon:`⚗`,label:`一人で練習`,ready:!1},{k:`online`,icon:`🌐`,label:`オンライン対戦`,ready:!1},{k:`dex`,icon:`📖`,label:`図鑑`,ready:!1},{k:`guide`,icon:`🎓`,label:`遊び方`,ready:!1},{k:`replay`,icon:`🎞`,label:`リプレイ`,ready:!1},{k:`ach`,icon:`🏅`,label:`実績`,ready:!1},{k:`news`,icon:`📰`,label:`お知らせ`,ready:!0},{k:`settings`,icon:`⚙`,label:`設定`,ready:!1}],a=class{root;constructor(e){this.root=e,document.body.classList.add(`chem-body`),document.title=`ケミストリー・ラボ`,this.home()}home(){this.root.innerHTML=`<div class="ch-home">${r}
      <div class="ch-logo">ケミストリー・ラボ</div>
      <p class="ch-tag">物質を合成して競う、化学者たちのカードゲーム</p>
      <div class="ch-prep">🧪 ただいま準備中です。できたものから順に使えるようになります（お知らせで知らせます）。</div>
      <div class="ch-menu">${i.map(e=>`<button class="ch-btn${e.ready?``:` off`}" data-k="${e.k}" ${e.ready?``:`aria-disabled="true"`}>
        <span class="ch-ico">${e.icon}</span><span>${n(e.label)}</span>${e.ready?``:`<small>準備中</small>`}</button>`).join(``)}</div>
      <button class="ch-switch" data-k="physics">⚛ フィジクス・ラボへ</button>
    </div>`,this.root.querySelectorAll(`[data-k]`).forEach(e=>e.addEventListener(`click`,()=>this.act(e.dataset.k)))}act(t){t===`physics`?e(`physics`):t===`news`?this.news():this.toast(`準備中です`)}news(){this.sheet(`<h2>📰 お知らせ</h2>${t.map(e=>`<div class="ch-news"><div class="ch-news-d">${n(e.date)}</div><b>${n(e.title)}</b><p>${e.html}</p></div>`).join(``)}`)}sheet(e){let t=document.createElement(`div`);t.className=`ch-sheetbg`,t.innerHTML=`<div class="ch-sheet">${e}<button class="ch-btn ch-close">とじる</button></div>`,t.addEventListener(`click`,e=>{(e.target===t||e.target.closest(`.ch-close`))&&t.remove()}),document.body.appendChild(t)}toast(e){let t=document.createElement(`div`);t.className=`ch-toast`,t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1600)}};export{a as ChemApp};