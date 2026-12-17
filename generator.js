(()=>{const qs=[
{q:'この曲を聴くと、どんな気持ちになる？',a:['元気が出る','落ち着く','切なくなる','わくわくする','懐かしくなる'],type:'one'},
{q:'特に好きなのはどこ？',a:['歌詞','メロディ','歌声','サウンド・演奏','曲全体の雰囲気'],type:'many'},
{q:'どんなときに聴きたい？',a:['朝のはじまり','移動中','夜ひとりで','落ち込んだとき','誰かといるとき'],type:'many'},
{q:'曲のテンポは？',a:['ゆったり','ちょうどいい','アップテンポ'],type:'one'},
{q:'この曲の世界観をひとことで言うと？',a:['透明感','ドラマチック','あたたかい','少しダーク','自由'],type:'one'},
{q:'誰かにおすすめするなら？',a:['ぜひ聴いてほしい','気分が合う日に','歌詞に注目して','イヤホンでじっくり'],type:'one'},
{q:'聴き込むほど好きになる？',a:['はい','たぶん','一度で好きになった'],type:'one'},
{q:'この曲の好き度は？',a:['★','★★','★★★','★★★★','★★★★★'],type:'stars'},
{q:'思い出やエピソードはある？',a:['初めて聴いた日のこと','大切な人を思い出す','何度も助けられた','特別な思い出はない'],type:'one'},
{q:'最後に、この曲をひとことで表すなら？',a:['自分の定番','お守りみたいな曲','何度でも聴きたい','誰かと共有したい'],type:'one'}];
let answers=Array(10).fill(null),tone='ざっくばらん';const $=id=>document.getElementById(id);
function render(){ $('questions').innerHTML=qs.map((q,i)=>`<div class="question"><b>${i+1}. ${q.q}</b><div class="answers ${q.type==='stars'?'stars':''}">${q.a.map((a,j)=>`<button data-q="${i}" data-a="${j}" class="${(Array.isArray(answers[i])?answers[i].includes(j):answers[i]===j)?'selected':''}">${a}</button>`).join('')}</div></div>`).join('');$('tones').innerHTML=['かしこまった','ざっくばらん','温和','おしゃれ','カジュアル'].map(t=>`<button class="tone ${tone===t?'selected':''}" data-tone="${t}">${t}</button>`).join('')}
$('questions').onclick=e=>{let b=e.target.closest('[data-q]');if(!b)return;let i=+b.dataset.q,j=+b.dataset.a;if(qs[i].type==='many'){let arr=answers[i]||[];answers[i]=arr.includes(j)?arr.filter(x=>x!==j):[...arr,j]}else answers[i]=j;render()};
$('tones').onclick=e=>{let b=e.target.closest('[data-tone]');if(b){tone=b.dataset.tone;render();generate()}};
function generate(){let lines=[];const pick=i=>{let a=answers[i];return a===null?[]:(Array.isArray(a)?a:[a]).map(j=>qs[i].a[j])};let a=pick(0),b=pick(1),c=pick(2),d=pick(3),e=pick(4),f=pick(5),g=pick(6),h=pick(7),k=pick(8),l=pick(9);
if(a.length)lines.push(`この曲を聴くと「${a.join('・')}」という気持ちになります。`);
if(b.length)lines.push(`特に好きなのは${b.join('と')}ところ。`);
if(c.length)lines.push(`${c.join('・')}ときに、ぜひ聴いてほしい一曲です。`);
if(d.length)lines.push(`曲のテンポは${d[0]}で、`);
if(e.length)lines.push(`${e[0]}のような世界観もお気に入り。`);
if(f.length)lines.push(`${f[0]}という気持ちでおすすめしたいです。`);
if(g.length)lines.push(g[0]==='はい'?'聴き込むほどに新しい魅力が見つかります。':g[0]==='たぶん'?'これからもっと聴き込んでいきたい曲です。':'初めて聴いたときから心をつかまれました。');
if(h.length)lines.push(`好き度は${h[0]}。`);
if(k.length)lines.push(`思い出は「${k[0]}」です。`);
if(l.length)lines.push(`私にとっては${l[0]}。`);
let prefix={かしこまった:'私のお気に入りの一曲をご紹介します。',ざっくばらん:'この曲、ほんとうにお気に入り！',温和:'そっと寄り添ってくれるような、大切な一曲です。',おしゃれ:'日常に小さな彩りを添えてくれる一曲。',カジュアル:'ぜひ一度聴いてみてほしい！'}[tone];if(lines.length)lines.unshift(prefix);$('result').value=lines.slice(0,10).join('\n');$('lineCount').textContent=Math.min(lines.length,10)+' / 10行';$('hint').textContent=lines.length?'回答した項目から文章を組み立てています。自由に編集できます。':'質問に答えると紹介文が生成されます。'}
$('generate').onclick=generate;$('result').oninput=()=>$('lineCount').textContent=$('result').value.split('\n').filter(Boolean).length+' / 10行';
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('result').value);$('hint').textContent='クリップボードにコピーしました。'}catch{$('result').select();document.execCommand('copy');$('hint').textContent='コピーしました。'}};
$('use').onclick=()=>{let text=$('result').value;let from=new URLSearchParams(location.search).get('from');if(from==='editor'){let d={};try{d=JSON.parse(localStorage.getItem('oto-profchou-draft')||'{}')}catch{}if(d.expires>Date.now()){d.about=text;localStorage.setItem('oto-profchou-draft',JSON.stringify(d));localStorage.setItem('oto-profchou-gentext',text);location.href='index.html?generated=1';return}}navigator.clipboard?.writeText(text);$('hint').textContent='紹介文をコピーしました。Otolioに戻って貼り付けてね。'};
try{let d=JSON.parse(localStorage.getItem('oto-profchou-draft')||'{}');if(d.expires>Date.now())$('hint').textContent='編集画面から来ました。できあがった文章は編集画面に反映できます。'}catch{}render();})();
