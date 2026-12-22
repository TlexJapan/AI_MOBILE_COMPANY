(() => {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  const item = document.createElement("button");
  item.className = "nav-item"; item.innerHTML = "<span>⌘</span> AI接続設定";
  nav.insertBefore(item, nav.querySelector('[data-view="tasks"]'));
  const root = document.querySelector("#viewRoot");
  const esc = s => String(s).replace(/[&<>"\']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;", "'":"&#39;"}[c]));
  const show = () => {
    document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active")); item.classList.add("active");
    document.querySelector("#pageTitle").textContent = "AI接続設定";
    const saved = localStorage.getItem("aimc_endpoint") || "";
    root.innerHTML = '<div class="eyebrow">AI MODEL CONNECTION</div><h2 class="section-title">AI接続設定</h2><p class="section-desc">20人の社員が利用するAIサーバーへの接続口を設定します。</p><div class="notice">現在は未接続です。GitHub PagesだけではAIモデルを安全に呼び出せません。APIキーを隠して処理するHTTPSバックエンドが必要です。APIキーやパスワードはここに入力しないでください。</div><div class="card" style="margin-top:15px"><div class="card-head"><h3>バックエンド接続先</h3><span class="tag amber">未接続</span></div><input class="field" id="aimcUrl" style="width:100%;margin:8px 0 12px" placeholder="https://your-server.example/api/meeting" value="' + esc(saved) + '"><div class="toolbar"><button class="button primary" id="aimcSave">URLを保存</button><button class="button" id="aimcTest">接続テスト</button><button class="button" id="aimcClear">削除</button></div><p class="section-desc" id="aimcResult">接続先は未確認です。</p></div><div class="card"><h3>必要な会議API仕様</h3><p class="section-desc" style="margin-top:10px">POST JSON：topic、employees、rulesを受信し、messages配列（employeeId、text）をJSONで返す。</p><p class="section-desc">購入・課金は禁止。送信・削除・設定変更などの重要操作は自動実行しません。</p></div>';
    document.querySelector("#aimcSave").onclick = () => { const u = document.querySelector("#aimcUrl").value.trim(); if (!u.startsWith("https://")) { alert("HTTPSのURLを入力してください"); return; } localStorage.setItem("aimc_endpoint",u); document.querySelector("#aimcResult").textContent = "URLを保存しました。AI接続はまだ未確認です。"; };
    document.querySelector("#aimcTest").onclick = async () => { const u = document.querySelector("#aimcUrl").value.trim(); try { const r = await fetch(u,{method:"OPTIONS"}); document.querySelector("#aimcResult").textContent = "応答あり（HTTP "+r.status+"）。会議APIの動作確認は別途必要です。"; } catch(e) { document.querySelector("#aimcResult").textContent = "接続できません。URL、サーバー稼働、CORSを確認してください。"; } };
    document.querySelector("#aimcClear").onclick = () => { localStorage.removeItem("aimc_endpoint"); document.querySelector("#aimcUrl").value=""; document.querySelector("#aimcResult").textContent="接続先を削除しました。"; };
  };
  item.addEventListener("click", show);
  document.addEventListener("click", e => { if (e.target.closest("#startMeeting")) { const endpoint=localStorage.getItem("aimc_endpoint"); if (!endpoint) { e.preventDefault(); e.stopImmediatePropagation(); show(); return; } e.preventDefault(); e.stopImmediatePropagation(); const topic=document.querySelector("#meetingTopic").value.trim() || "議題未設定"; const box=document.querySelector("#meetingTranscript"); box.innerHTML="<div class=empty>AI社員が会議中です…</div>"; fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({topic,employees:window.AIMC_EMPLOYEES||[],rules:{purchases:false,approvalRequired:true}})}).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json();}).then(data=>{if(!Array.isArray(data.messages))throw Error("Invalid response");box.innerHTML=data.messages.map(m=>"<div class=message><b>社員ID "+Number(m.employeeId)+"</b>"+esc(m.text||"")+"</div>").join("");}).catch(()=>{box.innerHTML="<div class=notice>AIサーバーに接続できません。URL、CORS、会議APIの応答形式を確認してください。</div>";}); } },true);
})();