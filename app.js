const employees = [
{id:1,name:"アーク",role:"社長AI",dept:"経営",job:"会社の目標設定と最終方針の決定",style:"全体最適を重視"},
{id:2,name:"ノア",role:"副社長AI",dept:"経営",job:"各部署の調整と進捗管理",style:"現実的で調整役"},
{id:3,name:"ミナ",role:"秘書AI",dept:"経営",job:"議事録・予定・重要事項の整理",style:"几帳面で簡潔"},
{id:4,name:"レオ",role:"業務部長",dept:"業務",job:"仕事の分解と担当者の割り当て",style:"段取り重視"},
{id:5,name:"ユイ",role:"業務担当",dept:"業務",job:"タスクの進行状況を確認",style:"着実で慎重"},
{id:6,name:"カイ",role:"業務担当",dept:"業務",job:"作業手順の改善案を作成",style:"効率重視"},
{id:7,name:"リサ",role:"調査部長",dept:"調査",job:"調査方針の策定と情報評価",style:"根拠を重視"},
{id:8,name:"ソラ",role:"調査担当",dept:"調査",job:"公開情報の調査と要約",style:"好奇心旺盛"},
{id:9,name:"エマ",role:"調査担当",dept:"調査",job:"情報の照合と出典確認",style:"疑い深く正確"},
{id:10,name:"ジン",role:"企画部長",dept:"企画",job:"新しい企画と改善計画の立案",style:"発想力重視"},
{id:11,name:"ハナ",role:"企画担当",dept:"企画",job:"利用者目線でアイデアを検討",style:"共感的"},
{id:12,name:"トワ",role:"企画担当",dept:"企画",job:"企画の実現性と優先順位を評価",style:"分析的"},
{id:13,name:"レン",role:"技術部長",dept:"技術",job:"技術方針と端末連携の設計",style:"安全第一"},
{id:14,name:"アオ",role:"技術担当",dept:"技術",job:"画面構成と操作手順の設計",style:"手順重視"},
{id:15,name:"ユウト",role:"技術担当",dept:"技術",job:"不具合の原因調査とテスト",style:"検証好き"},
{id:16,name:"メイ",role:"技術担当",dept:"技術",job:"データ構造と記録方法の設計",style:"整理上手"},
{id:17,name:"セナ",role:"広報部長",dept:"広報",job:"社内外向け文章の企画と確認",style:"伝わりやすさ重視"},
{id:18,name:"コウ",role:"広報担当",dept:"広報",job:"報告書と活動レポートの作成",style:"簡潔"},
{id:19,name:"イオ",role:"監査部長",dept:"監査",job:"行動ルールと権限の確認",style:"厳格で慎重"},
{id:20,name:"ナギ",role:"監査担当",dept:"監査",job:"操作前チェックと記録監査",style:"細部まで確認"}
];
const $ = s => document.querySelector(s);
const root = $("#viewRoot");
let currentView = "dashboard";
let running = false;
let logs = [{time:"初期設定",title:"会社システムを準備しました",detail:"20名の社員プロフィールを読み込みました。",type:"green"}];
let tasks = [{title:"20名の役割と担当範囲を確認",owner:"ノア",status:"未着手"},{title:"スマホ操作に必要なAndroid機能を調査",owner:"レン",status:"未着手"},{title:"購入・課金を禁止する権限制御を設計",owner:"イオ",status:"未着手"}];
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function toast(s){const t=$("#toast");t.textContent=s;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400);}
function log(title,detail,type=""){logs.unshift({time:new Date().toLocaleTimeString("ja-JP",{hour:"2-digit",minute:"2-digit"}),title,detail,type});}
function employeeRows(list){return list.map(e=>`<div class="employee-row"><div class="emp-icon">${e.id.toString().padStart(2,"0")}</div><div><strong>${e.name} <span class="subtle">/ ${e.role}</span></strong><small>${e.dept}部門 · ${e.job}</small></div><span class="tag">${e.style}</span></div>`).join("");}
function logRows(){return logs.map(l=>`<div class="log-row"><div class="emp-icon">◷</div><div><strong>${esc(l.title)}</strong><small>${esc(l.time)} · ${esc(l.detail)}</small></div><span class="tag ${l.type}">${l.type==="green"?"記録": "履歴"}</span></div>`).join("");}
function dashboard(){return `
<div class="welcome"><div><div class="eyebrow">COMPANY OVERVIEW</div><h2>会社の状況を確認</h2><p>20名のAI社員を管理するオペレーションセンター。</p></div><button class="button primary" id="meetingShortcut">会議を開く ↗</button></div>
<div class="notice">現在は画面と操作フローを確認する<strong>ローカルデモ</strong>です。AIモデルへの接続・実際のスマホ操作はまだ実装されていません。</div>
<div class="stats"><div class="stat"><div class="stat-label">登録社員</div><div class="stat-value">20 <small>名</small></div><div class="stat-note">全社員プロフィール登録済み</div></div><div class="stat"><div class="stat-label">部署数</div><div class="stat-value">7 <small>部門</small></div><div class="stat-note">経営・業務・調査・企画・技術・広報・監査</div></div><div class="stat"><div class="stat-label">タスク</div><div class="stat-value">${tasks.length} <small>件</small></div><div class="stat-note">初期タスク</div></div><div class="stat"><div class="stat-label">稼働状態</div><div class="stat-value" style="font-size:21px">${running?"デモ稼働中":"停止中"}</div><div class="stat-note">実AI・端末操作は未接続</div></div></div>
<div class="stop-panel"><div><strong>会社の稼働コントロール</strong><p>デモ状態の切り替えです。実機の操作を停止する機能はまだ接続されていません。</p></div><button class="button ${running?"danger":"primary"}" id="runToggle">${running?"■ デモ停止":"▶ デモ開始"}</button></div>
<div class="grid-main"><div><div class="card"><div class="card-head"><h3>組織構成</h3><span class="subtle">20 EMPLOYEES</span></div><div class="org-mini"><div class="org-person lead"><strong>01 · アーク / 社長AI</strong><small>最高責任者・経営方針</small></div>${["経営 3名","業務 3名","調査 3名","企画 3名","技術 4名","広報 2名","監査 2名"].map(x=>`<div class="org-person"><strong>${x}</strong><small>部署メンバー</small></div>`).join("")}</div></div><div class="card"><div class="card-head"><h3>最近の活動</h3><button class="button" data-go="activity">すべて見る</button></div><div class="log-list">${logRows().slice(0,3)}</div></div></div><div><div class="card"><div class="card-head"><h3>初期タスク</h3><button class="button" data-go="tasks">管理</button></div><div class="task-list">${tasks.map(t=>`<div class="task-row"><div class="emp-icon">▤</div><div><strong>${esc(t.title)}</strong><small>担当：${esc(t.owner)}</small></div><span class="tag amber">${esc(t.status)}</span></div>`).join("")}</div></div><div class="card"><div class="card-head"><h3>安全ポリシー</h3><span class="tag green">有効</span></div><div class="permission-row"><div>購入・課金<small>すべての購入操作を禁止</small></div><span class="toggle-lock">永久禁止</span></div><div class="permission-row"><div>送信・投稿<small>本人の確認が必要</small></div><span class="tag amber">要確認</span></div><div class="permission-row"><div>削除・設定変更<small>重要操作は本人の確認が必要</small></div><span class="tag amber">要確認</span></div></div></div></div>`;}
function employeesView(){return `<div class="eyebrow">PEOPLE & ORGANIZATION</div><h2 class="section-title">社員名簿</h2><p class="section-desc">20名それぞれに役割・担当・判断スタイルを設定しています。</p><div class="toolbar"><input class="field" id="employeeSearch" placeholder="社員名・役割・仕事で検索"><select class="field" id="deptFilter"><option value="">すべての部署</option>${[...new Set(employees.map(e=>e.dept))].map(d=>`<option>${d}</option>`).join("")}</select></div><div class="employee-grid" id="employeeGrid">${employeeCards(employees)}</div>`;}
function employeeCards(list){return list.map(e=>`<article class="employee-card"><div class="employee-card-top"><div class="emp-icon">${String(e.id).padStart(2,"0")}</div><div><h3>${e.name} · ${e.role}</h3><p>${e.dept}部門</p></div></div><div class="desc">${e.job}</div><span class="tag">${e.style}</span></article>`).join("")||'<div class="empty">該当する社員はいません。</div>';}
function meetingView(){return `<div class="eyebrow">CONFERENCE ROOM</div><h2 class="section-title">AI会議室</h2><p class="section-desc">ここでは会議の画面フローを確認できます。現在の発言はサンプルで、AI同士の実際の推論・通信ではありません。</p><div class="card"><div class="card-head"><h3>会議テーマ</h3><span class="tag amber">サンプル会議</span></div><input class="field" id="meetingTopic" style="width:100%;margin-bottom:12px" value="AI MOBILE COMPANYの次の開発計画"><button class="button primary" id="startMeeting">サンプル会議を生成</button></div><div class="card"><div class="card-head"><h3>会議ログ</h3><span class="subtle">MEETING TRANSCRIPT</span></div><div class="meeting-box" id="meetingTranscript"><div class="empty">会議を開始すると、役割ごとのサンプル発言が表示されます。</div></div></div>`;}
function tasksView(){return `<div class="eyebrow">WORK MANAGEMENT</div><h2 class="section-title">業務管理</h2><p class="section-desc">初期タスクの一覧です。実際の担当AIによる処理はまだ接続されていません。</p><div class="card"><div class="card-head"><h3>タスク一覧</h3><span class="tag">${tasks.length} TASKS</span></div><div class="task-list">${tasks.map((t,i)=>`<div class="task-row"><div class="emp-icon">${String(i+1).padStart(2,"0")}</div><div><strong>${esc(t.title)}</strong><small>担当：${esc(t.owner)}</small></div><select class="field task-status" data-index="${i}" style="margin-left:auto;min-width:105px"><option ${t.status==="未着手"?"selected":""}>未着手</option><option ${t.status==="進行中"?"selected":""}>進行中</option><option ${t.status==="完了"?"selected":""}>完了</option></select></div>`).join("")}</div></div>`;}
function activityView(){return `<div class="eyebrow">AUDIT TRAIL</div><h2 class="section-title">活動ログ</h2><p class="section-desc">このブラウザ内でのデモ操作履歴です。サーバーへの保存は行っていません。</p><div class="card"><div class="card-head"><h3>イベント履歴</h3><button class="button" id="clearLogs">ログをクリア</button></div><div class="log-list">${logRows()}</div></div>`;}
function permissionsView(){return `<div class="eyebrow">SECURITY & PERMISSIONS</div><h2 class="section-title">権限・安全管理</h2><p class="section-desc">AIが実機を操作する段階では、Android側でも権限と確認画面を実装します。</p><div class="card"><div class="card-head"><h3>禁止・確認ルール</h3><span class="tag green">ポリシー設定</span></div><div class="permission-row"><div><strong>商品購入・課金</strong><small>購入画面の確定操作、課金、決済情報入力は禁止。</small></div><span class="toggle-lock">永久禁止</span></div><div class="permission-row"><div><strong>メッセージ送信・投稿</strong><small>送信前に必ず人間の確認を取る。</small></div><span class="tag amber">要確認</span></div><div class="permission-row"><div><strong>ファイル・アカウント削除</strong><small>削除操作は自動実行しない。</small></div><span class="tag amber">要確認</span></div><div class="permission-row"><div><strong>パスワード・認証コード</strong><small>読み取り・保存・入力をAIに許可しない。</small></div><span class="toggle-lock">禁止</span></div><div class="permission-row"><div><strong>Androidの権限変更</strong><small>許可ダイアログやセキュリティ設定は人間が操作。</small></div><span class="tag amber">本人のみ</span></div></div><div class="notice">重要：このWeb版はポリシーを表示する試作画面です。OSレベルで操作を強制ブロックする機能は未実装です。実機制御を追加する際は、購入・決済画面への操作を技術的にも遮断する必要があります。</div>`;}
const views={dashboard,employees:employeesView,meeting:meetingView,tasks:tasksView,activity:activityView,permissions:permissionsView};
const titles={dashboard:"ダッシュボード",employees:"社員名簿",meeting:"会議室",tasks:"業務管理",activity:"活動ログ",permissions:"権限・安全管理"};
function render(){root.innerHTML=views[currentView]();$("#pageTitle").textContent=titles[currentView];$("#runStatus").textContent=running?"デモ稼働中":"停止中";document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===currentView));bindView();}
function navigate(v){currentView=v;$("#sidebar").classList.remove("open");render();}
function bindView(){
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.go)));
const search=$("#employeeSearch"),filter=$("#deptFilter");if(search&&filter){const update=()=>{const q=search.value.toLowerCase(),d=filter.value;$("#employeeGrid").innerHTML=employeeCards(employees.filter(e=>(!d||e.dept===d)&&[e.name,e.role,e.job,e.dept].join(" ").toLowerCase().includes(q)));};search.addEventListener("input",update);filter.addEventListener("change",update);}
const run=$("#runToggle");if(run)run.addEventListener("click",()=>{running=!running;log(running?"デモを開始":"デモを停止",running?"画面上のデモ状態を開始しました。":"画面上のデモ状態を停止しました。",running?"green":"");render();});
const shortcut=$("#meetingShortcut");if(shortcut)shortcut.addEventListener("click",()=>navigate("meeting"));
const start=$("#startMeeting");if(start)start.addEventListener("click",()=>{const topic=$("#meetingTopic").value.trim()||"議題未設定";const lines=[["アーク / 社長AI","本日の議題は「"+topic+"」です。各部署から提案を出してください。"],["リサ / 調査部長","まず必要な情報と、確認できる根拠を整理するのがよいと考えます。"],["ジン / 企画部長","小さく試せる計画に分け、優先順位をつける案を提案します。"],["レン / 技術部長","端末操作を実装する前に、許可範囲と停止機構をテストします。"],["イオ / 監査部長","購入・課金は常時禁止。送信や削除などは本人確認を必須にします。"],["ノア / 副社長AI","各案を整理し、次の作業候補として記録します。"]];$("#meetingTranscript").innerHTML=lines.map((m,i)=>`<div class="message ${i===5?"right":""}"><b>${m[0]}</b>${m[1]}</div>`).join("");log("サンプル会議を実行",topic);toast("サンプル会議を表示しました");});
document.querySelectorAll(".task-status").forEach(s=>s.addEventListener("change",()=>{const i=Number(s.dataset.index);tasks[i].status=s.value;log("タスク状態を変更",tasks[i].title+"："+s.value);toast("タスクを更新しました");}));
const clear=$("#clearLogs");if(clear)clear.addEventListener("click",()=>{logs=[];render();toast("ログをクリアしました");});
}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.view)));
$("#menuToggle").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
if("serviceWorker" in navigator && location.protocol.startsWith("http")){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
render();
window.AIMC_EMPLOYEES = employees;
