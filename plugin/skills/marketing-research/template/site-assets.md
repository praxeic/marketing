# Site template: shared assets

This file holds the website's shared script and stylesheet, packed as text. The unpacker writes them into the user's `site/assets/` folder. They make no network requests and load no fonts or images.

Each `File:` line names a path relative to the folder the unpacker writes into, and the fenced block under it is that file's exact content. Write every block out verbatim with the unpacker described in `../SKILL.md` (section "Unpack the template and tools"); never edit, reformat, summarize or retype the content. If you have neither Node nor Python, create each file with your file-write tool using the block content exactly, ending with one newline. This file is generated from the plugin repository's template sources; do not edit it by hand.

File: assets/plan.css

````
.hp-hero{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:40px;align-items:end;padding:20px 0 8px}
.hp-h1{margin:12px 0 0;font:800 clamp(34px,5.2vw,58px)/1.02 var(--display);letter-spacing:-.04em;text-wrap:balance}
.hp-h1 span{background:linear-gradient(transparent 62%,var(--lime) 62% 92%,transparent 92%)}
.hp-sub{margin:16px 0 0;max-width:640px;font-size:18px;line-height:1.5;color:var(--ink-2)}
.hp-prog{padding:20px}
.hp-big{display:flex;align-items:baseline;gap:8px;margin:6px 0 10px;font:800 40px/1 var(--display);letter-spacing:-.03em}
.hp-big small{font:500 15px var(--font);color:var(--muted);letter-spacing:0}
.hp-ph{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:8px}
.hp-ph li{display:grid;grid-template-columns:86px minmax(0,1fr) 36px;gap:10px;align-items:center;font-size:13px;color:var(--ink-2)}
.hp-ph li span:last-child{text-align:right;color:var(--muted)}
.hp-ph .px-meter{height:4px}
.hp-today{display:flex;align-items:center;gap:12px;margin-top:16px;padding:12px 14px;border-radius:var(--r);background:var(--bg);box-shadow:inset 0 0 0 1px var(--line-2);text-decoration:none}
.hp-today:hover{box-shadow:inset 0 0 0 1px var(--ink-2)}
.hp-today .px-ring{--s:38px;--w:4px}
.hp-today .px-ring b{font-size:12px}
.hp-today div{min-width:0;flex:1}
.hp-today strong{display:block;font-size:14px;font-weight:650}
.hp-today small{font-size:12.5px;color:var(--muted)}
.hp-prog .px-btn{width:100%;margin-top:12px}
.hp-prog p{margin:10px 0 0;font-size:13px;color:var(--muted)}
.hp-start{display:grid;gap:12px}
.hp-pr{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);overflow:hidden;scroll-margin-top:84px}
.hp-pr-l{position:relative;display:flex;flex-direction:column;align-items:flex-start;padding:28px 30px 28px;background:color-mix(in oklab,var(--lime-soft) 70%,var(--paper))}
.hp-num{display:grid;place-items:center;width:28px;height:28px;border-radius:9px;background:var(--ink);color:var(--paper);font:700 14px var(--font)}
.hp-pr-l h3{margin:14px 0 0;font:800 clamp(24px,2.6vw,30px)/1.12 var(--display);letter-spacing:-.03em;text-wrap:balance}
.hp-pr-l p{margin:10px 0 0;max-width:460px;font-size:15.5px;color:var(--ink-2)}
.hp-pr-l .px-kbd{margin-top:auto}
.hp-pr-l p{margin-bottom:24px}
.hp-pr-l small{display:block;margin-top:10px;font-size:12.5px;color:var(--muted)}
.hp-pr-r{padding:24px 26px;border-left:1px solid var(--line-2)}
.hp-who{display:flex;gap:14px;align-items:flex-start}
.hp-av{display:grid;place-items:center;width:48px;height:48px;flex:none;border-radius:50%;background:var(--ink);color:var(--lime);font:800 17px var(--display);letter-spacing:-.02em}
.hp-who b{display:block;font-size:16px;font-weight:650}
.hp-who p{margin:2px 0 0;font-size:14px;color:var(--ink-2)}
.hp-who blockquote{margin:10px 0 0;padding-left:12px;border-left:3px solid var(--lime);font-size:14.5px;color:var(--ink)}
.hp-who cite{display:block;margin-top:3px;font:600 11px var(--mono);font-style:normal;color:var(--faint)}
.hp-try{margin-top:20px;padding-top:16px;border-top:1px solid var(--line-2)}
.hp-try ul{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px}
.hp-try button{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;align-items:center;width:100%;padding:10px 12px;border:0;border-radius:var(--r);background:var(--bg);box-shadow:inset 0 0 0 1px var(--line-2);text-align:left}
.hp-try button:hover{box-shadow:inset 0 0 0 1px var(--ink-2)}
.hp-try button:active{transform:scale(.985)}
.hp-try q{font-size:14.5px;line-height:1.4;color:var(--ink)}
.hp-try small{grid-column:1;font-size:12px;color:var(--muted)}
.hp-try .px-ic{grid-row:1/3;grid-column:2;color:var(--muted)}
.hp-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.hp-st{display:flex;flex-direction:column;padding:22px 24px 22px}
.hp-st h3{margin:12px 0 0;font:800 21px/1.2 var(--display);letter-spacing:-.025em}
.hp-st>p{margin:6px 0 0;font-size:14.5px;color:var(--ink-2)}
.hp-st ol{margin:14px 0 18px;padding:0;list-style:none;display:grid;gap:0}
.hp-st ol li{display:flex;gap:10px;align-items:baseline;padding:8px 0;border-top:1px solid var(--line-2);font-size:14px}
.hp-st ol li:last-child{border-bottom:1px solid var(--line-2)}
.hp-st ol i{font:700 12px var(--font);font-style:normal;color:var(--faint);font-variant-numeric:tabular-nums}
.hp-st ol span{margin-left:auto;font-size:12.5px;color:var(--muted);white-space:nowrap}
.hp-st .px-btn{margin-top:auto;align-self:flex-start}
.hp-score{padding:20px 22px}
.hp-cells{display:grid;grid-template-columns:repeat(var(--n,14),minmax(0,1fr));gap:4px;margin:14px 0 10px}
.hp-cell{height:40px;border:0;border-radius:8px;background:var(--sunk)}
.hp-cell:hover{transform:translateY(-2px)}
.hp-cell[data-v=match]{background:color-mix(in oklab,var(--ok) 78%,var(--paper))}
.hp-cell[data-v=partial]{background:color-mix(in oklab,var(--warn) 45%,var(--paper))}
.hp-cell[data-v=miss]{background:repeating-linear-gradient(135deg,color-mix(in oklab,var(--bad) 70%,var(--paper)) 0 4px,color-mix(in oklab,var(--bad) 45%,var(--paper)) 4px 8px)}
.hp-cell[aria-pressed=true]{box-shadow:0 0 0 2px var(--paper),0 0 0 4px var(--ink)}
.hp-leg{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:13px;color:var(--muted)}
.hp-leg b{color:var(--ink);font-weight:650;font-variant-numeric:tabular-nums}
.hp-leg i{display:inline-block;width:10px;height:10px;margin-right:6px;border-radius:3px;vertical-align:-1px}
.hp-pick{display:grid;grid-template-columns:auto 1fr auto;gap:4px 14px;align-items:start;margin-top:16px;padding-top:16px;border-top:1px solid var(--line-2)}
.hp-pick b{font-size:15px;font-weight:650}
.hp-pick p{grid-column:1/3;margin:0;font-size:15px;color:var(--ink-2)}
.hp-pick .px-btn{grid-row:1/3;grid-column:3}
.hp-px{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:40px;align-items:start;padding-top:40px;border-top:1px solid var(--line)}
.hp-px h2{margin:8px 0 0;font:800 clamp(24px,2.8vw,32px)/1.12 var(--display);letter-spacing:-.03em;text-wrap:balance}
.hp-px>div>p{margin:12px 0 0;font-size:15.5px;color:var(--ink-2)}
.hp-px dl{display:grid;gap:14px;margin:22px 0 0}
.hp-px dt{font-size:14.5px;font-weight:650}
.hp-px dd{margin:2px 0 0;font-size:14px;color:var(--muted)}
.hp-lib{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;padding:6px}
.hp-lib a{display:block;padding:14px 16px;border-radius:var(--r);text-decoration:none}
.hp-lib a:hover{background:var(--bg)}
.hp-lib b{display:flex;justify-content:space-between;align-items:baseline;font:800 15.5px/1.2 var(--display);letter-spacing:-.02em}
.hp-lib b small{font:600 12px var(--font);color:var(--faint);letter-spacing:0}
.hp-lib p{margin:4px 0 0;font-size:13.5px;color:var(--muted)}
.hp-lib a.soon b,.hp-lib a.soon p{color:var(--faint)}
.hp-foot{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:44px;padding-top:22px;border-top:1px solid var(--line);font-size:14px;color:var(--muted)}
.hp-foot b{display:block;margin-bottom:4px;color:var(--ink);font-weight:650}
.hp-foot a{color:var(--ink);font-weight:600}
@media (max-width:980px){.hp-hero{grid-template-columns:1fr;gap:22px}
.hp-pr{grid-template-columns:1fr}
.hp-pr-r{border-left:0;border-top:1px solid var(--line-2)}
.hp-two{grid-template-columns:1fr}
.hp-px{grid-template-columns:1fr;gap:24px}
.hp-lib{grid-template-columns:1fr 1fr}
.hp-foot{grid-template-columns:1fr}
}
@media (max-width:520px){.hp-cells{grid-template-columns:repeat(7,minmax(0,1fr))}
.hp-pick{grid-template-columns:1fr}
.hp-pick p{grid-column:1}
.hp-pick .px-btn{grid-row:auto;grid-column:1;justify-self:start}
.hp-sub{font-size:16px}
.hp-pr-l{padding:22px 20px}
.hp-pr-r{padding:20px}
.hp-st{padding:20px}
.hp-lib{grid-template-columns:1fr}
}
.ir-cover{position:relative;margin-top:14px;padding:40px 44px 34px;border-radius:var(--r-l);background:var(--paper);box-shadow:var(--sh-1),inset 0 0 0 1px var(--line);overflow:hidden}
.ir-cover>*{position:relative;z-index:1}
.ir-h1{margin:14px 0 0;max-width:720px;font:800 clamp(32px,4.6vw,50px)/1.04 var(--display);letter-spacing:-.04em;text-wrap:balance}
.ir-h1 span{background:linear-gradient(transparent 62%,var(--lime) 62% 92%,transparent 92%)}
.ir-lede{margin:16px 0 0;max-width:660px;font-size:17.5px;line-height:1.55;color:var(--ink-2)}
.ir-meta{display:flex;flex-wrap:wrap;gap:10px 28px;margin:28px 0 0;padding:18px 0 0;border-top:1px solid var(--line-2)}
.ir-meta div{font-size:12.5px;color:var(--muted)}
.ir-meta b{display:block;font:800 22px/1.1 var(--display);letter-spacing:-.02em;color:var(--ink);font-variant-numeric:tabular-nums}
.ir-act{display:flex;flex-wrap:wrap;gap:8px;margin-top:22px}
.ir-toc{list-style:none;margin:0;padding:6px 0;counter-reset:t}
.ir-toc a{display:grid;grid-template-columns:44px minmax(0,1fr) 150px 20px;gap:14px;align-items:center;padding:14px 20px;text-decoration:none;border-bottom:1px solid var(--line-2)}
.ir-toc li:last-child a{border-bottom:0}
.ir-toc a:hover{background:var(--bg)}
.ir-toc .n{font:800 22px/1 var(--display);letter-spacing:-.03em;color:var(--faint);font-variant-numeric:tabular-nums}
.ir-toc li:first-child .n{color:var(--ink)}
.ir-toc b{display:block;font-size:16px;font-weight:650;line-height:1.3}
.ir-toc small{display:block;margin-top:2px;font-size:13.5px;color:var(--muted)}
.ir-str{display:flex;flex-direction:column;gap:5px;font-size:12px;color:var(--muted)}
.ir-str i{display:flex;gap:3px}
.ir-str i span{flex:1;height:5px;border-radius:3px;background:var(--sunk)}
.ir-str i span.on{background:var(--ink)}
.ir-f{scroll-margin-top:80px;margin-top:56px}
.ir-f-hd{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 20px;align-items:start}
.ir-n{font:800 64px/.86 var(--display);letter-spacing:-.05em;color:var(--ink)}
.ir-n{justify-self:start}
.ir-n.lime{-webkit-text-stroke:0;color:var(--ink);background:linear-gradient(transparent 58%,var(--lime) 58% 94%,transparent 94%)}
.ir-f h2{margin:2px 0 0;font:800 clamp(24px,2.8vw,30px)/1.12 var(--display);letter-spacing:-.03em;text-wrap:balance}
.ir-why{margin:8px 0 0;font-size:16px;color:var(--ink-2)}
.ir-why b{font-weight:650;color:var(--ink)}
.ir-ev{display:grid;grid-template-columns:1.25fr 1fr;margin-top:22px}
.ir-qt{margin:0;grid-row:span 3;padding:26px 28px;border-right:1px solid var(--line-2);display:flex;flex-direction:column}
.ir-qt blockquote{margin:12px 0 0;font:500 clamp(19px,1.9vw,22px)/1.4 var(--display);letter-spacing:-.015em;color:var(--ink);text-wrap:pretty}
.ir-qt blockquote:before{content:"“";display:block;height:30px;font:800 56px/1 var(--display);color:var(--lime-ink)}
.ir-qt figcaption{margin-top:auto;padding-top:16px;font-size:13px;color:var(--muted)}
.ir-qt figcaption b{display:block;color:var(--ink);font-weight:600}
.ir-qt code{font:600 11px var(--mono);color:var(--faint)}
.ir-cell{padding:18px 22px;border-bottom:1px solid var(--line-2)}
.ir-cell:last-child{border-bottom:0}
.ir-cell .px-eyebrow{display:flex;align-items:center;justify-content:space-between;gap:8px}
.ir-cell .px-tag{text-transform:none;letter-spacing:0}
.ir-cell p{margin:6px 0 0;font-size:14.5px;line-height:1.5;color:var(--ink-2)}
.ir-cell p s{color:var(--muted);text-decoration-color:var(--faint)}
.ir-do{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:14px;padding:14px 18px;border-radius:var(--r);background:var(--lime-soft);box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--lime) 55%,var(--paper))}
.ir-do b{margin-right:6px;font-size:14px;font-weight:650}
.ir-do .px-chip{background:var(--paper);box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--lime) 50%,var(--line))}
.ir-do .px-chip:hover{background:var(--ink);box-shadow:none}
.ir-cols{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ir-list{list-style:none;margin:0;padding:6px 20px}
.ir-list li{display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--line-2);font-size:14.5px;color:var(--ink-2)}
.ir-list li:last-child{border-bottom:0}
.ir-list li b{display:block;color:var(--ink);font-weight:650}
.ir-list .px-ic{margin-top:3px}
.ir-list .ok{color:var(--ok)}
.ir-list .bad{color:var(--bad)}
.ir-end{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-top:56px;padding:26px 28px;border-radius:var(--r-l);background:var(--lime-soft);box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--lime) 55%,var(--paper))}
.ir-end h2{margin:0;font:800 24px/1.15 var(--display);letter-spacing:-.025em}
.ir-end p{margin:4px 0 0;font-size:14.5px;color:var(--ink-2)}
.ir-sign{margin-top:18px;font-size:12.5px;color:var(--muted)}
@media (max-width:980px){.ir-cover{padding:30px 26px 26px}
.ir-toc a{grid-template-columns:34px minmax(0,1fr) 20px}
.ir-toc .ir-str{display:none}
.ir-ev{grid-template-columns:1fr}
.ir-qt{margin:0;grid-row:auto;border-right:0;border-bottom:1px solid var(--line-2)}
.ir-cols{grid-template-columns:1fr}
}
@media (max-width:520px){.ir-cover{padding:24px 20px 22px}
.ir-lede{font-size:16px}
.ir-meta{gap:12px 22px}
.ir-meta b{font-size:19px}
.ir-f-hd{grid-template-columns:1fr}
.ir-n{font-size:48px}
.ir-qt{margin:0;padding:20px}
.ir-cell{padding:16px 18px}
.ir-toc a{padding:12px 14px;gap:10px}
.ir-end{padding:22px 20px}
}
@media print{.ir-f{break-inside:avoid}
.ir-end,.ir-act{display:none}
}
.ip-hd{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:32px;align-items:center;margin-top:10px}
.ip-hd .px-q{max-width:560px}
.ip-sum{display:flex;align-items:center;gap:18px;padding:16px 22px 16px 16px}
.ip-sum .px-eyebrow{margin-bottom:4px}
.ip-sum b{display:block;font-size:15px;font-weight:650;max-width:220px;line-height:1.3}
.ip-sum a{display:inline-flex;align-items:center;gap:6px;margin-top:8px;font-size:13px;font-weight:650;text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:3px}
.ip-rail{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:28px}
.ip-rail a{position:relative;display:block;padding:16px 20px 18px;text-decoration:none;border-right:1px solid var(--line-2)}
.ip-rail a:last-child{border-right:0}
.ip-rail a:hover{background:var(--bg)}
.ip-rail a.cur{background:color-mix(in oklab,var(--lime-soft) 70%,var(--paper))}
.ip-rail a:first-child{border-radius:var(--r-l) 0 0 var(--r-l)}
.ip-rail a:last-child{border-radius:0 var(--r-l) var(--r-l) 0}
.ip-rail .px-eyebrow{display:flex;justify-content:space-between;gap:8px}
.ip-rail .px-eyebrow em{font-style:normal;color:var(--lime-ink)}
.ip-rail b{display:block;margin:6px 0 2px;font:800 19px/1.15 var(--display);letter-spacing:-.025em}
.ip-rail small{display:block;font-size:13px;color:var(--muted);margin-bottom:12px}
.ip-rail .px-meter{display:block;height:5px}
.ip-rail span.c{display:block;margin-top:6px;font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums}
.ip-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-top:36px}
.ip-ph{scroll-margin-top:80px;margin-top:28px}
.ip-ph-hd{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 14px;margin-bottom:10px}
.ip-ph-hd h2{margin:0;font:800 22px/1.2 var(--display);letter-spacing:-.025em}
.ip-ph-hd span{font-size:14px;color:var(--muted)}
.ip-ph-hd .px-tag{margin-left:auto}
.ip-steps{list-style:none;margin:0;padding:0}
.ip-st{display:grid;grid-template-columns:22px minmax(0,1fr) 210px 72px;gap:4px 18px;align-items:start;padding:16px 20px;border-bottom:1px solid var(--line-2)}
.ip-steps li:last-child .ip-st{border-bottom:0}
.ip-st:hover{background:var(--bg)}
.ip-steps li:first-child .ip-st{border-radius:var(--r-l) var(--r-l) 0 0}
.ip-steps li:last-child .ip-st{border-radius:0 0 var(--r-l) var(--r-l)}
.ip-st .px-ck{margin-top:1px}
.ip-st b{display:block;font-size:15.5px;font-weight:600;line-height:1.35}
.ip-st p{margin:3px 0 0;font-size:14px;line-height:1.45;color:var(--muted)}
.ip-st .px-chip{justify-self:start;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.ip-st .t{justify-self:end;font-size:12.5px;color:var(--muted);white-space:nowrap;font-variant-numeric:tabular-nums;padding-top:3px}
.ip-st.done b{color:var(--muted)}
.ip-st.done .t{color:var(--ok);font-weight:600}
.ip-st.next{background:color-mix(in oklab,var(--lime-soft) 55%,var(--paper))}
.ip-st.next b:after{content:"Up next";margin-left:10px;padding:2px 8px;border-radius:999px;background:var(--lime);font-size:11px;font-weight:700;letter-spacing:.04em;vertical-align:2px}
.ip-steps li[hidden]{display:none}
.ip-daily{text-decoration:none;display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;margin:0 0 10px;padding:12px 16px;border-radius:var(--r);background:var(--paper);box-shadow:inset 0 0 0 1px var(--line);font-size:14px;color:var(--ink-2)}
.ip-daily .px-ring{--s:34px;--w:4px}
.ip-daily .px-ring b{font-size:11px}
.ip-daily div{flex:1;min-width:200px}
.ip-daily strong{color:var(--ink);font-weight:650}
.ip-empty{padding:22px 20px;font-size:14.5px;color:var(--muted)}
.ip-foot{margin-top:36px;font-size:13px;color:var(--muted)}
@media (max-width:1180px){.ip-st{grid-template-columns:22px minmax(0,1fr) 72px}
.ip-st .px-chip{grid-column:2;grid-row:2;margin-top:8px}
.ip-st .t{grid-column:3;grid-row:1}
}
@media (max-width:980px){.ip-hd{grid-template-columns:1fr;gap:18px}
.ip-rail{grid-template-columns:1fr}
.ip-rail a{border-right:0;border-bottom:1px solid var(--line-2)}
.ip-rail a:first-child{border-radius:var(--r-l) var(--r-l) 0 0}
.ip-rail a:last-child{border-radius:0 0 var(--r-l) var(--r-l);border-bottom:0}
}
@media (max-width:520px){.ip-st{grid-template-columns:22px minmax(0,1fr);padding:14px 16px;gap:4px 14px}
.ip-st .t{grid-column:2;grid-row:3;justify-self:start;padding-top:6px}
.ip-st.next b:after{display:none}
.ip-sum{padding:14px}
.ip-ph-hd .px-tag{margin-left:0}
}
.dy-hd{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:end;margin-top:10px}
.dy-now{display:flex;align-items:center;gap:16px;padding:14px 20px 14px 14px}
.dy-now .px-ring{--s:84px;--w:8px}
.dy-now .px-ring b{font-size:22px}
.dy-now strong{display:block;font-size:15px;font-weight:650}
.dy-now small{display:block;font-size:13px;color:var(--muted)}
.dy-dots{display:flex;gap:5px;margin-top:8px}
.dy-dots i{width:12px;height:12px;border-radius:4px;background:var(--sunk);box-shadow:inset 0 0 0 1px var(--line)}
.dy-dots i.part{background:linear-gradient(to top,var(--lime) var(--f),var(--sunk) 0);box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--lime) 60%,var(--line))}
.dy-dots i.full{background:var(--ok);box-shadow:none}
.dy-dots i.today{outline:1.5px solid var(--ink);outline-offset:1.5px}
.dy-week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin-top:26px}
.dy-day{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:10px 12px 12px;border:0;border-radius:var(--r);background:var(--paper);box-shadow:inset 0 0 0 1px var(--line);text-align:left}
.dy-day:hover{box-shadow:inset 0 0 0 1px var(--ink-2)}
.dy-day:active{transform:scale(.97)}
.dy-day small{font-size:11px;font-weight:750;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.dy-day b{font:800 20px/1.1 var(--display);letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.dy-day span{width:100%;margin-top:6px}
.dy-day .px-meter{height:4px}
.dy-day em{font-style:normal;font-size:11.5px;color:var(--muted);margin-top:4px;font-variant-numeric:tabular-nums}
.dy-day[aria-pressed=true]{background:var(--ink);box-shadow:none;color:var(--paper)}
.dy-day[aria-pressed=true] small,.dy-day[aria-pressed=true] em{color:color-mix(in oklab,var(--paper) 65%,var(--ink))}
.dy-day[aria-pressed=true] .px-meter{background:color-mix(in oklab,var(--paper) 18%,var(--ink))}
.dy-day[aria-pressed=true] .px-meter i{background:var(--lime)}
.dy-day.today small:after{content:" · Today";color:var(--lime-ink)}
.dy-day[aria-pressed=true].today small:after{color:var(--lime)}
.dy-body{display:grid;grid-template-columns:minmax(0,1fr) 280px;gap:24px;align-items:start;margin-top:24px}
.dy-list-hd{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:6px 12px;margin-bottom:10px}
.dy-list-hd h2{margin:0;font:800 22px/1.2 var(--display);letter-spacing:-.025em}
.dy-list-hd span{font-size:13.5px;color:var(--muted)}
.dy-list{list-style:none;margin:0;padding:0}
.dy-it{display:grid;grid-template-columns:22px minmax(0,1fr) auto;gap:4px 16px;align-items:start;padding:15px 18px;border-bottom:1px solid var(--line-2)}
.dy-list li:last-child .dy-it{border-bottom:0}
.dy-it .px-eyebrow{font-size:10.5px}
.dy-it b{display:block;margin-top:2px;font-size:15px;font-weight:600;line-height:1.35}
.dy-it.done b{color:var(--muted)}
.dy-it .px-chip{grid-column:3;grid-row:1;align-self:center}
.dy-it .px-ck[disabled]{opacity:.5;cursor:default}
.dy-cnt{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:10px}
.dy-step{display:inline-flex;align-items:center;height:36px;padding:2px;border-radius:999px;background:var(--sunk)}
.dy-step button{width:32px;height:32px;border:0;border-radius:999px;background:none;font-size:17px;font-weight:600}
.dy-step button:hover{background:var(--paper)}
.dy-step button:active{transform:scale(.9)}
.dy-step input{width:46px;height:32px;border:0;background:none;text-align:center;font:650 15px var(--font);font-variant-numeric:tabular-nums;color:var(--ink);-moz-appearance:textfield}
.dy-step input::-webkit-inner-spin-button{-webkit-appearance:none}
.dy-step input:focus-visible{outline:none;border-radius:8px;box-shadow:0 0 0 2px var(--lime)}
.dy-cnt .px-meter{flex:1;min-width:90px;max-width:180px;height:5px}
.dy-cnt small{font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums}
.dy-later{display:flex;gap:10px;margin-top:10px;padding:12px 16px;border-radius:var(--r);background:var(--paper);box-shadow:inset 0 0 0 1px var(--line);font-size:14px;color:var(--muted)}
.dy-later .px-ic{margin-top:2px}
.dy-pv{margin:0 0 10px;font-size:13.5px;color:var(--muted)}
.dy-side{display:grid;gap:12px;position:sticky;top:84px}
.dy-box{padding:16px 18px}
.dy-box h3{margin:0 0 10px;font-size:11px;font-weight:750;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.dy-tot{display:grid;grid-template-columns:1fr 1fr;gap:14px 12px}
.dy-tot b{display:block;font:800 26px/1 var(--display);letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.dy-tot small{font-size:12.5px;color:var(--muted)}
.dy-rh{list-style:none;margin:0;padding:0;font-size:13.5px}
.dy-rh li{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px solid var(--line-2);color:var(--ink-2)}
.dy-rh li:last-child{border-bottom:0}
.dy-rh li span:last-child{color:var(--ink);font-weight:600;text-align:right;font-variant-numeric:tabular-nums}
.dy-tool{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:var(--r);text-decoration:none;box-shadow:inset 0 0 0 1px var(--line);background:var(--paper)}
.dy-tool:hover{box-shadow:inset 0 0 0 1px var(--ink-2);transform:translateY(-1px)}
.dy-tool>span{display:grid;place-items:center;width:34px;height:34px;flex:none;border-radius:10px;background:var(--sunk)}
.dy-tool div{flex:1;min-width:0}
.dy-tool b{display:block;font-size:14px;font-weight:650}
.dy-tool small{font-size:12.5px;color:var(--muted)}
@media (max-width:1180px){.dy-body{grid-template-columns:1fr}
.dy-side{position:static;grid-template-columns:repeat(2,minmax(0,1fr))}
.dy-side .dy-tools{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:10px}
}
@media (max-width:980px){.dy-hd{grid-template-columns:1fr;gap:16px}
}
@media (max-width:520px){.dy-week{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;margin-left:-20px;margin-right:-20px;padding:2px 20px 4px;scroll-padding-inline:20px;scrollbar-width:none}
.dy-week::-webkit-scrollbar{display:none}
.dy-day{flex:0 0 76px;scroll-snap-align:start}
.dy-it{grid-template-columns:22px minmax(0,1fr);padding:14px 16px;gap:4px 14px}
.dy-it .px-chip{grid-column:2;grid-row:auto;justify-self:start;margin-top:8px}
.dy-side,.dy-side .dy-tools{grid-template-columns:1fr}
}
.hp-leg i[data-v=match]{background:color-mix(in oklab,var(--ok) 78%,var(--paper))}
.hp-leg i[data-v=partial]{background:color-mix(in oklab,var(--warn) 45%,var(--paper))}
.hp-leg i[data-v=miss]{background:color-mix(in oklab,var(--bad) 60%,var(--paper))}
.hp-try q{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.hp-try q:before,.hp-try q:after{content:none}
.hp-side{display:grid;gap:12px}
.hp-card{padding:22px 24px}
.hp-card>b{display:flex;align-items:center;gap:10px;margin-top:8px;font:800 21px/1.2 var(--display);letter-spacing:-.025em}
.hp-card>b svg{width:28px;height:20px}
.hp-card p{margin:8px 0 16px;font-size:14.5px;color:var(--ink-2)}
.pn-empty{margin-top:14px;padding:32px}
.pn-empty p{max-width:560px;color:var(--ink-2)}
````

File: assets/plan.js

````
/* Plan area views (home, focus report, implementation plan, daily marketing), registered with EmpathyMap.views.
Plan ticks: context.plan (px-plan, site.js). Daily ticks: px-day here. Every plan data file is optional. */
(function (root) {
'use strict';
/** Text, date and markup helpers shared by the Plan views. */
class T {
static esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`); }
static marks(v) { return T.esc(v).replace(/\*([^*]+)\*/g, '<span>$1</span>').replace(/~~([^~]+)~~/g, '<s>$1</s>'); }
static a(v) { return Array.isArray(v) ? v : []; }
static iso(d) { return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); }
static day(iso) { return new Date(iso + 'T12:00:00'); }
static f(iso, o) { return /^\d{4}-\d\d-\d\d$/.test(iso || '') ? T.day(iso).toLocaleDateString('en-US', o || { month: 'short', day: 'numeric' }) : ''; }
static long(iso) { return T.f(iso, { weekday: 'long', month: 'short', day: 'numeric' }); }
static wd(iso) { return T.f(iso, { weekday: 'long' }); }
static pc(n, of) { return of ? Math.round((n / of) * 100) : 0; }
static meter(p) { return `<span class="px-meter"><i style="--p:${p}%"></i></span>`; }
static ic(n) { return `<svg class="px-ic ${n}" viewBox="0 0 24 24" aria-hidden="true">${T.P[n]}</svg>`; }
static ck(label, on, dis) { return `<button class="px-ck" type="button" role="checkbox" aria-checked="${!!on}" aria-label="${T.esc(label)}"${dis ? ' disabled' : ''}><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg></button>`; }
static P = { arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>', link: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', bad: '<path d="M6 6l12 12M18 6 6 18"/>', info: '<path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/>', print: '<path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', cal: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', chart: '<path d="M4 19V5M4 19h16M8 15l3.5-4 3 2.5L20 7"/>' };
}
/** Daily ticks in localStorage: px-day = { date: { itemId: bool, 'itemId#n': count } }. */
class DayLog {
constructor(storage, doc) { this.s = storage; this.doc = doc; this.days = this.read(); }
read() { try { const v = JSON.parse(this.s.getItem('px-day') || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }
get(date) { return this.days[date] || {}; }
n(date, i) { return +this.get(date)[i.id + '#n'] || 0; }
done(date, i) { const d = this.get(date); return (i.id in d ? !!d[i.id] : !!i.posted) || (i.min > 0 && this.n(date, i) >= i.min); }
doneN(day) { return day.items.filter((i) => this.done(day.date, i)).length; }
put(date, k, v) { (this.days[date] = this.days[date] || {})[k] = v; try { this.s.setItem('px-day', JSON.stringify(this.days)); } catch (e) { /* private mode */ } this.doc.dispatchEvent(new CustomEvent('px-day')); }
tick(date, i, on) { this.put(date, i.id, on); if (!on && i.min > 0 && this.n(date, i) >= i.min) this.put(date, i.id + '#n', i.min - 1); }
count(date, i, v) { this.put(date, i.id + '#n', Math.max(0, Math.min(i.max, v | 0))); }
}
/** Builds each day's checklist from sm-calendar (posts, agenda), the sm-strategy Rhythm and the plan's daily counters. */
class DailyPlan {
static KIND = { 'sm-group-posts': 'Group post', 'sm-profile-posts': 'Profile post' };
constructor(cal, strategy, counters, today) {
this.days = T.a(cal && cal.calendar).filter((d) => d && /^\d{4}-\d\d-\d\d$/.test(d.date)).sort((a, b) => (a.date < b.date ? -1 : 1));
this.counters = T.a(counters).filter((c) => c && c.id && +c.max > 0).map((c) => ({ id: String(c.id), t: String(c.t || ''), min: +c.min || 0, max: +c.max, why: String(c.why || ''), talk: /conversation|message|\bdm/i.test(c.id + ' ' + c.t) }));
const rh = T.a(strategy && strategy.blocks).find((b) => b && /rhythm/i.test(b.heading || ''));
this.rhythm = T.a(rh && rh.items).map((i) => String((i && i.text) || ''));
this.talkStart = (this.days.find((d) => T.a(d.agenda).some((l) => this.talk(l))) || {}).date || '';
this.today = today;
const t = T.day(today);
this.active = this.days.reduce((b, d) => (!b || Math.abs(T.day(d.date) - t) < Math.abs(T.day(b.date) - t) ? d : b), null);
this.mode = !this.active ? '' : this.active.date === today ? 'today' : this.active.date > today ? 'ahead' : 'past';
}
talk(l) { return /\bD02\b|new conversations?/i.test(l); }
week() {
if (!this.active) return [];
const a = T.day(this.active.date), mon = a - ((a.getDay() + 6) % 7) * 864e5;
return this.days.filter((d) => T.day(d.date) >= mon - 36e5 && T.day(d.date) < mon + 7 * 864e5 - 36e5).map((d) => this.build(d));
}
build(e) {
const posts = T.a(e.posts).filter((p) => p && p.ref).map((p) => { const [page, code = ''] = String(p.ref).split(/\s+/); return { page, code, p }; });
const items = [], seen = new Set();
T.a(e.agenda).forEach((l, n) => {
l = String(l || '');
if (this.counters.some((c) => (c.talk ? this.talk(l) : /friend[- ]requests?/i.test(l)))) return;
const code = (l.match(/\b[A-Z]\d{2}\b/) || [''])[0], post = posts.find((x) => x.code && x.code === code);
if (post) seen.add(code);
items.push(post ? this.post(post, l) : this.task(l, code, n));
});
posts.filter((x) => !seen.has(x.code)).forEach((x) => items.push(this.post(x, `Post ${x.code}${x.p.where ? ' in ' + x.p.where : ''}`)));
this.counters.forEach((c) => { if (!c.talk || e.date >= this.talkStart) items.push(Object.assign({ k: 'Every day', a: 'sm-scripts' }, c)); });
const later = this.counters.some((c) => c.talk) && this.talkStart > e.date ? `New conversations start ${T.wd(this.talkStart)}, once your friend requests are accepted.` : '';
return { date: e.date, day: T.wd(e.date), items, later };
}
post(x, t) { return { id: x.code.toLowerCase() || x.page, k: DailyPlan.KIND[x.page] || 'Post', w: x.p.time || '', t, a: x.page, ref: x.code, post: 1, posted: x.p.status === 'posted' }; }
task(t, code, n) {
const [k, a] = /tracker|tell your ai/i.test(t) ? ['Log', 'sm-tracker'] : /^(comment|answer)\b/i.test(t) ? ['Comment', 'sm-places'] : /^write\b/i.test(t) ? ['Write', 'sm-group-posts'] : /^reply\b/i.test(t) ? ['Reply', 'sm-group-posts'] : /\bD0[3-9]\b|\bcall\b/.test(t) ? ['Book', 'sm-scripts'] : ['Follow up', 'sm-profile-posts'];
return { id: 'a' + n, k, t, a, ref: code };
}
rows() {
const f = (re) => this.rhythm.find((r) => re.test(r)) || '', prof = f(/profile/i).match(/(\d+ to \d+|\d+) posts? a day/i), rows = [];
if (f(/each group/i)) rows.push(['Group post', '1 a day']);
if (prof) rows.push(['Profile posts', prof[1]]);
if (f(/^reply/i)) rows.push(['Reply to comments', 'within the hour']);
return rows.concat(this.counters.map((c) => [c.t, c.min ? `${c.min} to ${c.max}` : `up to ${c.max}`]));
}
}
/** Base view over the site.js context: data lookups, links, research counts and the shared fallbacks. */
class PlanView {
constructor(ctx) {
this.full = !!this.constructor.full; this.wide = !!this.constructor.wide;
this.c = ctx; this.store = ctx.store; this.plan = ctx.plan; this.doc = ctx.doc; this.win = ctx.doc.defaultView || root;
this.today = T.iso(new Date());
let ls; try { ls = this.win.localStorage; } catch (e) { ls = null; }
this.log = new DayLog(ls || { getItem: () => null, setItem: () => {} }, this.doc);
const ip = this.get('implementation-plan');
this.daily = new DailyPlan(this.get('sm-calendar'), this.get('sm-strategy'), ip && ip.daily && ip.daily.counters, this.today);
this.report = this.get('implementation-report'); this.practice = this.get('practice-customer');
}
get(id) { const d = this.store.getPage(id); return d && typeof d === 'object' ? d : null; }
meta(id) { return this.store.pageMeta(id); }
href(id) { return id === 'overview' ? 'index.html#practice' : (this.meta(id) || { file: 'index.html' }).file; }
biz(k) { return String((this.store.businessData || {})[k] || (k === 'name' ? (this.store.overviewData || {}).business || 'your business' : '')); }
stats() {
if (this.st) return this.st;
const q = this.store.allQuotes(), v = T.a(this.c.kit.PAGES).filter((p) => /^bj-\d\d$/.test(p.id)).map((p) => { const o = ((this.get(p.id) || {}).confirmation || {}).owner || {}; return { p, v: o.verdict || '', text: o.text || '' }; }).filter((x) => x.v);
return (this.st = { all: q.length, buyer: q.filter((x) => x.voice === 'buyer' || x.voice === 'prospect').length, comp: q.filter((x) => x.voice === 'competitor').length, rivals: new Set(T.a((this.get('ca-01') || {}).quotes).filter((x) => x && x.voice === 'competitor').map((x) => x.author)).size, v, match: v.filter((x) => x.v === 'match').length });
}
title() { return `${this.name} · Plan · ${this.biz('name')}`; }
crumb(r) { return `<div class="px-crumb"><a href="index.html">Home</a><span class="sep">/</span><span>Plan</span>${r ? `<span class="pos">${T.esc(r)}</span>` : ''}</div>`; }
empty(h, p) { return `${this.crumb('')}<div class="px-panel pn-empty"><span class="px-eyebrow">Not built yet</span><h1 class="px-h1">${h}</h1><p>Run <code>/marketing</code> in Claude or Codex, in the folder that holds this site, to build ${p}</p></div>`; }
q(s) { return this.el.querySelector(s); }
set(s, h) { const n = this.q(s); if (n) n.innerHTML = h; }
ring(s, p) { const n = this.q(s); if (n) n.style.setProperty('--rp', p); }
say(m) { const t = this.doc.querySelector('.px-toast'); if (!t) return; t.textContent = m; t.classList.add('on'); clearTimeout(this.tt); this.tt = setTimeout(() => t.classList.remove('on'), 1800); }
today1() { return this.daily.active && this.daily.build(this.daily.active); }
dayLabel() {
const d = this.daily, a = d.active, first = d.days[0] === a ? ' · first posting day' : '';
return !a ? '' : d.mode === 'today' ? T.long(a.date) + first : d.mode === 'ahead' ? `Starts ${T.long(a.date)}${first}` : `Last calendar day, ${T.long(a.date)}`;
}
mount(el) { this.el = el; this.doc.title = this.title(); this.bind(); this.win.setTimeout(() => { this.doc.title = this.title(); }); }
bind() {}
}
/** Home: one insight, plan progress, Start here, scorecard, Praxeic section, library. */
class HomeView extends PlanView {
static full = true;
static wide = true;
static LIB = { research: 'Who your customers are, what stops them, and what your competitors say.', general: 'Mission, story, elevator pitch and call to action, ready to copy.', social: 'Where to post, the posts, DM scripts, calendar and tracker.', website: 'Your sales page, your offer and your business details.', email: 'Your welcome emails, drip sequence and broadcasts.', ads: 'Story ads that move people from cold to ready to buy.', funnel: 'How every piece connects, from first post to booked call.' };
title() { return `Your marketing plan · ${this.biz('name')}`; }
render() {
const s = this.stats(), th = (this.report && this.report.thesis) || {}, [h1, ...rest] = String((this.store.overviewData.areas || {}).bj || '').split(/;\s*/);
const h = th.insight || (h1 ? h1.replace(/\.?$/, '.') : `Your marketing plan for ${this.biz('name')}.`), sub = th.insight ? th.sub || '' : rest.join('; ').replace(/^./, (x) => x.toUpperCase());
const lead = s.all ? `That’s the one thing to know from ${s.buyer} customer quotes${s.rivals ? ` and ${s.rivals} competitors` : ''}. ` : '', t = this.daily.talkStart;
return `<section class="hp-hero"><div><div class="px-eyebrow">Your marketing plan · ${T.esc(this.biz('name'))}</div><h1 class="hp-h1">${T.marks(h)}</h1><p class="hp-sub">${T.esc(lead + String(sub).replace(/[*~]/g, ''))}${lead ? ' Everything in this plan is built on it.' : ''}</p></div>${this.progress()}</section>
<section class="px-sec"><div class="px-sec-hd"><div><h2 class="px-h2">Start here</h2><p>${t >= this.today ? `Three things before ${T.wd(t)}, when your first real conversations start.` : 'Three things to do first.'}</p></div></div><div class="hp-start">${this.practiceCard()}<div class="hp-two">${this.reportCard()}${this.planCard()}</div></div></section>
${new Scorecard(this).html()}${new PraxeicSection().html()}
<section class="px-sec"><div class="px-sec-hd"><div><h2 class="px-h2">Everything in your plan</h2><p>The research and the ready-to-use copy behind each step. It’s also in the menu at the top.</p></div></div><nav class="px-panel hp-lib" aria-label="Library">${this.library()}</nav></section>${this.footer()}`;
}
progress() {
const p = this.plan, d = this.today1();
const body = p.has() ? `<div class="hp-big"><span class="px-n" data-h="n"></span><small data-h="of"></small></div><div class="px-meter"><i data-h="m"></i></div><ul class="hp-ph" data-h="ph"></ul>
${d ? `<a class="hp-today" href="${this.href('daily')}"><span class="px-ring" data-h="dr"><span><b class="px-n" data-h="dn"></b></span></span><div><strong>Today’s marketing</strong><small>${T.esc(this.dayLabel())}</small></div>${T.ic('arrow')}</a>` : ''}<a class="px-btn pri" href="${this.href('implementation-plan')}">Open your plan ${T.ic('arrow')}</a>`
: '<p>Your step-by-step plan isn’t built yet. Run <code>/marketing</code> to build it from this research.</p>';
return `<aside class="px-panel hp-prog" aria-label="Your progress"><div class="px-eyebrow">Your plan so far</div>${body}</aside>`;
}
practiceCard() {
const pc = this.practice || {}, w = pc.persona || {}, q = T.a(w.quote), n = this.stats().all;
const right = !w.name ? '<div class="px-eyebrow">Who you’ll talk to</div><p>Run <code>/marketing</code> to pick the customer you’ll practise on and three lines from your own copy to try.</p>'
: `<div class="px-eyebrow">Who you’ll talk to</div><div class="hp-who"><span class="hp-av" aria-hidden="true">${T.esc(String(w.name)[0])}</span><div><b>${T.esc(w.name)}${w.role ? ', ' + T.esc(w.role) : ''}</b><p>${T.esc(w.situation)}</p>${q[0] ? `<blockquote>“${T.esc(String(q[0]).replace(/^[“"]|[”"]$/g, ''))}”<cite>${T.esc([q[2], q[1]].filter(Boolean).join(' · '))}</cite></blockquote>` : ''}</div></div>
<div class="hp-try"><div class="px-eyebrow">Try saying</div><ul>${T.a(pc.lines).slice(0, 3).map((l, i) => `<li><button type="button" data-copy="#hp-say${i}"><q id="hp-say${i}">${T.esc(l[0])}</q><small>${T.esc(l[1])}</small>${T.ic('copy')}</button></li>`).join('')}</ul></div>`;
return `<article class="px-panel hp-pr" id="practice"><div class="hp-pr-l"><span class="hp-num">1</span><h3>Practice on a customer before you talk to a real one</h3><p>Run one command and you’re talking to a customer built from ${n ? `the ${n} quotes in ` : ''}your research: their worries, their words, what they’ve been burned by. Ask anything. Try your new pitch and hear how it lands. No score, no wrong answers.</p>
<div class="px-kbd"><span id="hp-cmd">/practice-customer</span><button type="button" data-copy="#hp-cmd">Copy</button></div><small>Paste it into Claude or Codex in the same folder as this plan. About 20 minutes. Type <b>done</b> to finish; the conversation is saved for you.</small></div><div class="hp-pr-r">${right}</div></article>`;
}
reportCard() {
const pr = T.a(this.report && this.report.priorities), min = Math.max(1, Math.round(JSON.stringify(this.report || '').split(/\s+/).length / 200));
return `<article class="px-panel hp-st"><span class="hp-num">2</span><h3>Read your focus report</h3><p>${pr.length ? `All the research, boiled down to the ${pr.length} things ${T.esc(this.biz('name'))} has to get right, in order, each backed by what customers actually said.` : 'The few things that matter most, in order. Run <code>/marketing</code> to build it.'}</p>
${pr.length ? `<ol>${pr.slice(0, 3).map((p, i) => `<li><i>0${i + 1}</i>${T.esc(p.t)}<span>${T.esc(p.s)}</span></li>`).join('')}</ol><a class="px-btn pri sm" href="${this.href('implementation-report')}">Read the report · ${min} min</a>` : ''}</article>`;
}
planCard() {
const p = this.plan, ph = this.phases();
return `<article class="px-panel hp-st"><span class="hp-num">3</span><h3>Work your implementation plan</h3><p>${p.has() ? `${p.steps.length} steps in ${ph.length} ${ph.length > 1 ? 'phases' : 'phase'}, each linked to the post, script or page you need. Tick them off as you go.` : 'Phased steps you tick off, each linked to the page it uses. Run <code>/marketing</code> to build it.'}</p>${p.has() ? `<ol data-h="ph2"></ol><a class="px-btn sm" href="${this.href('implementation-plan')}">Open the plan</a>` : ''}</article>`;
}
phases() { return [...new Set(this.plan.steps.map((s) => s.ph))]; }
library() {
return T.a(this.c.kit.AREAS).filter((a) => a.id !== 'plan').map((a) => {
const real = T.a(a.pages).map((id) => this.meta(id)).filter((m) => m && !m.placeholder), soon = !real.length;
return `<a class="${soon ? 'soon' : ''}" href="${soon ? this.href(T.a(a.pages)[0]) : real[0].file}"><b>${T.esc(a.title)}<small class="px-n">${soon ? 'Later' : real.length + (real.length > 1 ? ' pages' : ' page')}</small></b><p>${T.esc(HomeView.LIB[a.id] || 'The special research you asked for.')}</p></a>`;
}).join('');
}
footer() {
const o = this.store.overviewData || {}, n = this.stats().all, facts = [this.biz('name'), this.biz('ownerName'), [this.biz('offerName'), this.biz('offerPrice')].filter(Boolean).join(', ')].filter(Boolean).map(T.esc).join(' · ');
return `<footer class="hp-foot"><div><b>How this was made</b>Researched${o.created ? ' on ' + T.f(o.created, { month: 'short', day: 'numeric', year: 'numeric' }) : ''} from public pages only.${n ? ` Every one of the ${n} quotes links to the page it came from.` : ''}</div><div><b>Check your details</b>${facts}. Check them before you publish anything. <a href="${this.href('business')}">Check business details</a></div></footer>`;
}
bind() {
new Scorecard(this).bind(this.el);
const paint = () => {
const p = this.plan, d = this.today1();
if (!p.has()) return;
this.set('[data-h=n]', p.count()); this.set('[data-h=of]', `of ${p.steps.length} steps done`);
this.q('[data-h=m]').style.setProperty('--p', p.pct() + '%');
this.set('[data-h=ph]', this.phases().map((ph) => `<li><span>${T.esc(ph.t)}</span>${T.meter(T.pc(p.count(ph.steps), ph.steps.length))}<span class="px-n">${p.count(ph.steps)}/${ph.steps.length}</span></li>`).join(''));
this.set('[data-h=ph2]', this.phases().map((ph, i) => `<li><i>0${i + 1}</i>${T.esc(ph.t)} · ${T.esc(String(ph.goal || '').toLowerCase())}<span class="px-n">${p.count(ph.steps)} of ${ph.steps.length}</span></li>`).join(''));
if (d) { const n = this.log.doneN(d); this.set('[data-h=dn]', `${n}/${d.items.length}`); this.ring('[data-h=dr]', T.pc(n, d.items.length)); }
};
paint(); this.doc.addEventListener('px-plan', paint);
}
}
/** "How well you know your customers": one cell per research question, from its owner verdict. */
class Scorecard {
static L = { match: ['ok', 'Matches'], partial: ['warn', 'Partly matches'], miss: ['bad', 'You missed this'], 'not-said': ['plain', 'You did not say'] };
constructor(view) { this.cells = view.stats().v; }
html() {
const c = this.cells, n = (v) => c.filter((x) => x.v === v).length;
return !c.length ? '' : `<section class="px-sec"><div class="px-sec-hd"><div><h2 class="px-h2">How well you know your customers</h2><p>Your interview answers compared with what customers actually say, across ${c.length} research questions.</p></div></div>
<div class="px-panel hp-score"><div class="hp-leg">${[['match', 'match'], ['partial', 'partly match'], ['miss', 'you missed']].map(([v, t]) => `<span><i data-v="${v}"></i><b>${n(v)}</b> ${t}</span>`).join('')}</div><div class="hp-cells" style="--n:${c.length}" role="group" aria-label="Research questions">${c.map((x, i) => `<button class="hp-cell" type="button" data-v="${T.esc(x.v)}" data-i="${i}" title="${T.esc(x.p.title)}" aria-label="${T.esc(x.p.title)}"></button>`).join('')}</div>
<div class="hp-pick" aria-live="polite"><b></b><span></span><p></p><a class="px-btn sm" href="#">Open page</a></div></div></section>`;
}
bind(el) {
const box = el.querySelector('.hp-cells'), pk = el.querySelector('.hp-pick');
if (!box) return;
const show = (i) => {
const x = this.cells[i], L = Scorecard.L[x.v] || Scorecard.L.miss;
box.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
pk.children[0].textContent = x.p.title; pk.children[1].innerHTML = `<span class="px-tag ${L[0]}">${L[1]}</span>`;
pk.children[2].textContent = x.text.replace(/\s*\([^)]*\bQ\d+[^)]*\)/g, ''); pk.children[3].href = x.p.file;
};
box.addEventListener('click', (e) => { const b = e.target.closest('.hp-cell'); if (b) show(+b.dataset.i); });
show(Math.max(0, this.cells.findIndex((x) => x.v === 'miss')));
}
}
/** Who built this plan. Only true claims: this plugin, and a free first AI employee setup. */
class PraxeicSection {
static YOUTUBE_URL = '';
static SERVICES = 'https://praxeic.com/services/?utm_source=marketing_site';
html() {
const yt = PraxeicSection.YOUTUBE_URL, go = `<a class="px-btn pri sm" href="${PraxeicSection.SERVICES}">See how it works ${T.ic('arrow')}</a>`;
const card = yt ? `<div class="px-panel hp-card"><b><svg viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="6" fill="var(--ink)"/><path d="M11.5 6.2v7.6l6.4-3.8z" fill="var(--lime)"/></svg>Learn the method on YouTube</b><p>Short videos from Praxeic on the marketing method behind this plan.</p><a class="px-btn sm" href="${T.esc(yt)}" target="_blank" rel="noopener">Watch</a></div>` : '';
return `<section class="px-sec hp-px"><div><div class="px-eyebrow">Who built this plan</div><h2>Praxeic: marketing that works for small businesses, and the AI employees that help run it.</h2><p>This plan comes from Read Your Customers’ Minds, the Praxeic marketing research plugin. It reads what your customers already say in public and turns it into words, posts and steps you can use this week.</p>
<dl><div><dt>Marketing that starts with the customer</dt><dd>Every line in your plan is traced to a real quote, so you’re never guessing what to say.</dd></div><div><dt>AI employees for the daily work</dt><dd>Praxeic sets up AI employees that take repeat work off a small team’s plate.</dd></div></dl></div>
<div class="hp-side"><div class="px-panel hp-card"><div class="px-eyebrow">Free to start</div><b>Your first AI employee, set up free</b><p>Tell Praxeic which repeat work fills your week, like posting, replies or keeping the tracker, and they’ll set up your first AI employee at no cost.</p>${go}</div>${card}</div></section>`;
}
}
/** The focus report: thesis cover, ranked priorities with buyer evidence, right / stop / proof, Save as PDF. */
class ReportView extends PlanView {
static TAG = { ok: 'ok', match: 'ok', partial: 'warn', bad: 'bad', miss: 'bad' };
static RANK = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh'];
get name() { return 'Your focus report'; }
render() {
const r = this.report, pr = T.a(r && r.priorities).filter((p) => p && p.t);
if (!pr.length) return this.empty('Your focus report', 'it: the few things that matter most, in order, each backed by what your customers said.');
const t = r.thesis || {}, s = this.stats(), own = this.biz('ownerName'), plan = this.href('implementation-plan');
const meta = [[s.buyer, 'customer quotes'], [s.comp, 'competitor quotes'], [s.rivals, 'competitors'], [s.v.length && `${s.match} of ${s.v.length}`, 'where you matched them']].filter((m) => m[0]);
const li = (rows, ic) => T.a(rows).map((x) => `<li>${T.ic(ic)}<div><b>${T.esc(x[0])}</b>${T.esc(x[1])}</div></li>`).join('');
const col = (rows, ic, h, p) => (T.a(rows).length ? `<div><div class="px-sec-hd"><div><h2 class="px-h2">${h}</h2><p>${p}</p></div></div><ul class="px-panel ir-list">${li(rows, ic)}</ul></div>` : '');
return `${this.crumb(r.built ? 'Prepared ' + T.f(r.built, { month: 'short', day: 'numeric', year: 'numeric' }) : '')}
<header class="ir-cover"><div class="px-eyebrow">Focus report · ${T.esc(this.biz('name'))}${own ? ' · for ' + T.esc(own) : ''}</div><h1 class="ir-h1">${T.marks(t.t || pr[0].t)}</h1>${t.lede ? `<p class="ir-lede">${T.esc(t.lede)}</p>` : ''}
<div class="ir-meta">${meta.map((m) => `<div><b>${m[0]}</b>${m[1]}</div>`).join('')}</div><div class="ir-act px-noprint"><a class="px-btn pri" href="${plan}">Go to your plan ${T.ic('arrow')}</a><button class="px-btn" type="button" data-print>${T.ic('print')}Save as PDF</button></div></header>
<section class="px-sec"><div class="px-sec-hd"><div><h2 class="px-h2">Your ${pr.length} priorities</h2><p>Ranked by how much each one changes what you say first, and how strong the evidence is.</p></div></div>
<ol class="px-panel ir-toc">${pr.map((p, i) => `<li><a href="#ir-${i + 1}"><span class="n">0${i + 1}</span><span><b>${T.esc(p.t)}</b><small>${T.esc(p.s)}</small></span><span class="ir-str" aria-label="Evidence ${+p.str || 0} of 5"><i>${[1, 2, 3, 4, 5].map((k) => `<span class="${k <= p.str ? 'on' : ''}"></span>`).join('')}</i>Evidence</span>${T.ic('arrow')}</a></li>`).join('')}</ol></section>
${pr.map((p, i) => this.item(p, i)).join('')}
<section class="px-sec">${`<div class="ir-cols">${col(r.right, 'ok', 'Where you were right', 'Keep these. They match what customers say.')}${col(r.stop, 'bad', 'What to stop saying', 'Lines that point at the wrong problem.')}</div>`}${r.proof ? `<div class="px-note">${T.ic('info')}<span><b>Still needs proof:</b> ${T.esc(r.proof)}</span></div>` : ''}</section>
<div class="ir-end"><div><h2>Now put it to work.</h2><p>Every priority above is already a step in your plan, with the post, script or page it needs.</p></div><a class="px-btn pri" href="${plan}">Open your implementation plan ${T.ic('arrow')}</a></div>
<p class="ir-sign">Prepared by Read Your Customers’ Minds, from Praxeic. Researched from public pages only; every quote links to the page it came from.</p>`;
}
item(p, i) {
const q = T.a(p.q), y = T.a(p.you), c = T.a(p.comp), cell = (h, tag, body) => `<div class="ir-cell"><span class="px-eyebrow">${h} ${tag}</span><p>${body}</p></div>`;
return `<section class="ir-f" id="ir-${i + 1}"><div class="ir-f-hd"><span class="ir-n${i ? '' : ' lime'}">0${i + 1}</span><div><h2>${T.esc(p.t)}</h2>${p.why ? `<p class="ir-why"><b>Why it’s ${ReportView.RANK[i] || 'next'}:</b> ${T.esc(p.why)}</p>` : ''}</div></div>
<div class="px-panel ir-ev"><figure class="ir-qt"><span class="px-eyebrow">What customers say</span><blockquote>${T.esc(String(q[0] || '').replace(/^[“"]|[”"],?$/g, ''))}</blockquote><figcaption><b>${T.esc(q[1])}</b><code>${T.esc(q[2])}</code></figcaption></figure>
${cell('You vs. them', y[1] ? `<span class="px-tag ${ReportView.TAG[y[0]] || 'plain'}">${T.esc(y[1])}</span>` : '', T.marks(y[2]))}${cell('Competitors', c[0] ? `<span class="px-tag plain">${T.esc(c[0])}</span>` : '', T.esc(c[1]))}${cell('How your offer answers it', '', T.esc(p.usp))}</div>
<div class="ir-do"><b>Do this</b>${T.a(p.do).map((d) => `<a class="px-chip" href="${this.href(d[1])}">${T.esc(d[0])}</a>`).join('')}${p.page ? `<a class="px-chip" href="${this.href(p.page)}">See the research</a>` : ''}</div></section>`;
}
bind() { const b = this.q('[data-print]'); if (b) b.onclick = () => this.win.print(); }
}
/** The implementation plan: progress ring, phase rail, All / To do / Done filter and ticked steps. */
class ImplementationPlanView extends HomeView {
static full = false;
static wide = false;
get name() { return 'Implementation plan'; }
title() { return PlanView.prototype.title.call(this); }
render() {
const p = this.plan, ph = this.phases();
if (!p.has()) return this.empty('Your implementation plan', 'it: phased steps you tick off, each linked to the page it uses.');
this.filter = 'all';
return `${this.crumb('Today is ' + T.long(this.today))}<header class="ip-hd"><div><h1 class="px-h1">Your implementation plan</h1><p class="px-q">${p.steps.length} steps in ${ph.length} ${ph.length > 1 ? 'phases' : 'phase'}, in the order your focus report puts them. Each step links to the post, script or page it needs. Tick it off when it’s done.</p></div>
<div class="px-panel ip-sum"><span class="px-ring" data-p="ring"><span><b class="px-n" data-p="pct"></b><small>done</small></span></span><div><div class="px-eyebrow" data-p="count"></div><b data-p="next"></b><a data-p="go" href="#">Do it now ${T.ic('arrow')}</a></div></div></header>
<nav class="px-panel ip-rail" aria-label="Phases" data-p="rail"></nav><div class="ip-bar"><div class="px-seg" role="group" aria-label="Show steps">${['All', 'To do', 'Done'].map((l, i) => `<button type="button" data-v="${['all', 'todo', 'done'][i]}" aria-pressed="${!i}">${l}<span class="px-n" data-c="${i}"></span></button>`).join('')}</div><a class="px-btn sm" href="${this.href('implementation-report')}">Why this order: your focus report</a></div>
${ph.map((x, i) => `<section class="ip-ph" id="ip-${i + 1}"><div class="ip-ph-hd"><h2>${T.esc(x.t)}${x.goal ? ' · ' + T.esc(x.goal) : ''}</h2><span>${T.esc(x.d)}</span><span class="px-tag" data-tag="${i}"></span></div><div data-daily="${i}"></div>
<ol class="px-panel ip-steps">${x.steps.map((s) => `<li data-id="${T.esc(s.id)}"><div class="ip-st">${T.ck(s.t)}<div><b>${T.esc(s.t)}</b><p>${T.esc(s.why)}</p></div><a class="px-chip" href="${this.href(s.a)}">${T.ic('link')}${T.esc(s.x)}</a><span class="t px-n"></span></div></li>`).join('')}<li class="ip-empty" hidden>Nothing here yet.</li></ol></section>`).join('')}
<p class="ip-foot">Your ticks are saved in this browser. Tell your AI what you’ve done (“I posted G01 and sent 12 friend requests”) and it updates the plan for good, on every device.</p>`;
}
paint() {
const p = this.plan, ns = p.next(), n = p.count(), ph = this.phases(), cur = ns ? ns.ph : ph[ph.length - 1], ci = ph.indexOf(cur), d = this.today1();
this.ring('[data-p=ring]', p.pct()); this.set('[data-p=pct]', p.pct() + '%'); this.set('[data-p=count]', `${n} of ${p.steps.length} done`);
this.q('[data-p=next]').textContent = ns ? ns.t : 'Every step is done';
const go = this.q('[data-p=go]'); go.hidden = !ns; if (ns) go.href = this.href(ns.a);
[p.steps.length, p.steps.length - n, n].forEach((v, i) => this.set(`[data-c="${i}"]`, v));
this.set('[data-p=rail]', ph.map((x, i) => `<a href="#ip-${i + 1}" class="${i === ci ? 'cur' : ''}"><span class="px-eyebrow">${T.esc(x.t)}${i === ci ? '<em>Now</em>' : ''}</span><b>${T.esc(x.goal)}</b><small>${T.esc(x.d)}</small>${T.meter(T.pc(p.count(x.steps), x.steps.length))}<span class="c">${p.count(x.steps)} of ${x.steps.length} steps</span></a>`).join(''));
ph.forEach((x, i) => {
const k = p.count(x.steps), all = k === x.steps.length, late = i < ci && !all, tg = this.q(`[data-tag="${i}"]`);
tg.className = 'px-tag ' + (all ? 'ok' : late ? 'warn' : 'plain'); tg.textContent = all ? 'Complete' : late ? `${x.steps.length - k} left from earlier` : `${k} of ${x.steps.length}`;
const dn = d && this.log.doneN(d);
this.set(`[data-daily="${i}"]`, i === ci && d ? `<a class="ip-daily" href="${this.href('daily')}"><span class="px-ring" style="--rp:${T.pc(dn, d.items.length)}"><span><b class="px-n">${dn}/${d.items.length}</b></span></span><div><strong>Runs alongside your plan: your daily marketing.</strong> Posts, replies, friend requests and conversations, every day.</div><span class="px-chip">Today’s list ${T.ic('arrow')}</span></a>` : '');
});
p.steps.forEach((s) => {
const li = this.q(`li[data-id="${s.id}"]`), row = li.firstChild, on = p.isDone(s);
row.classList.toggle('done', on); row.classList.toggle('next', s === ns); row.firstChild.setAttribute('aria-checked', on);
row.lastChild.textContent = on ? ('Done ' + T.f(p.doneOn(s))).trim() : +s.m ? s.m + ' min' : '';
li.hidden = this.filter === 'todo' ? on : this.filter === 'done' ? !on : false;
});
this.el.querySelectorAll('.ip-steps').forEach((ol) => (ol.lastChild.hidden = [...ol.children].some((li) => li.dataset.id && !li.hidden)));
}
bind() {
const p = this.plan;
if (!p.has()) return;
this.el.addEventListener('click', (e) => {
const b = e.target.closest('.ip-st .px-ck'), v = e.target.closest('.px-seg [data-v]');
if (v) { this.filter = v.dataset.v; this.paint(); }
if (!b) return;
const s = p.steps.find((x) => x.id === b.closest('li').dataset.id), on = !p.isDone(s);
p.set(s.id, on, this.doc);
if (on) this.say(p.count() === p.steps.length ? 'Every step is done. That’s the whole plan.' : `Done · ${p.count()} of ${p.steps.length} steps`);
});
this.paint(); this.doc.addEventListener('px-plan', () => this.paint());
}
}
/** Today's marketing: the active day's checklist and counters, the week strip, streak and totals. */
class DailyView extends PlanView {
get name() { return 'Daily marketing'; }
render() {
const d = this.daily;
if (!d.active) return this.empty('Your daily marketing', 'it from your posting calendar and social strategy.');
this.wk = d.week(); this.sel = d.active.date;
const rows = d.rows(), tools = [['sm-calendar', 'cal', 'Posting calendar', 'What goes out, and where'], ['sm-tracker', 'chart', 'Prospecting tracker', 'Log posts, DMs and calls']].filter((t) => this.meta(t[0]));
const tot = [['p', 'posts out'], ...d.counters.map((k) => [k.id, k.t.toLowerCase()]), ['d', `of ${this.wk.length} days complete`]];
const note = d.mode === 'today' ? 'Spread it through the day.' : d.mode === 'ahead' ? 'Your calendar hasn’t started yet, so this is your first day’s list.' : 'Your calendar has ended. Run /marketing to plan the next weeks.';
return `${this.crumb('Week of ' + T.f(this.wk[0].date))}<header class="dy-hd"><div><h1 class="px-h1">Today’s marketing</h1><p class="px-q">${T.esc(this.dayLabel())}. ${note}</p></div>
<div class="px-panel dy-now"><span class="px-ring" data-d="ring"><span><b class="px-n" data-d="rn"></b></span></span><div><strong data-d="st"></strong><small>Finish every task to fill a day.</small><div class="dy-dots" data-d="dots"></div></div></div></header><div class="dy-week" data-d="week" role="group" aria-label="Pick a day"></div>
<div class="dy-body"><section><div class="dy-list-hd"><h2 data-d="lh"></h2><span data-d="lc"></span></div><p class="dy-pv" data-d="pv" hidden></p><ol class="px-panel dy-list" data-d="list"></ol><div class="dy-later" data-d="later" hidden>${T.ic('clock')}<span></span></div></section>
<aside class="dy-side"><div class="px-panel dy-box"><h3>This week so far</h3><div class="dy-tot">${tot.map((t) => `<div><b data-t="${T.esc(t[0])}">0</b><small>${T.esc(t[1])}</small></div>`).join('')}</div></div>${rows.length ? `<div class="px-panel dy-box"><h3>Every day, from your strategy</h3><ul class="dy-rh">${rows.map((r) => `<li><span>${T.esc(r[0])}</span><span>${T.esc(r[1])}</span></li>`).join('')}</ul></div>` : ''}
<div class="dy-tools">${tools.map((t) => `<a class="dy-tool" href="${this.href(t[0])}"><span>${T.ic(t[1])}</span><div><b>${t[2]}</b><small>${t[3]}</small></div>${T.ic('arrow')}</a>`).join('')}</div></aside></div>`;
}
day(date) { return this.wk.find((w) => w.date === date); }
cap(i, v) { return `${v} of ${i.min ? i.min + '–' : ''}${i.max}${i.why ? ' · ' + i.why : ''}`; }
list() {
const d = this.day(this.sel), act = this.sel === this.daily.active.date, L = this.log, dis = act ? '' : ' disabled';
this.q('[data-d=lh]').textContent = (act ? 'Today' : d.day) + '’s list';
const pv = this.q('[data-d=pv]'); pv.hidden = act; pv.textContent = this.sel > this.daily.active.date ? `A preview of ${d.day}. You can tick these off on the day.` : `${d.day}, looking back.`;
this.set('[data-d=list]', d.items.map((i, k) => {
const v = L.n(d.date, i), on = L.done(d.date, i);
const cnt = i.max ? `<div class="dy-cnt"><span class="dy-step"><button type="button" data-n="-1" aria-label="One fewer"${dis}>−</button><input class="px-n" type="number" min="0" max="${i.max}" value="${v}" aria-label="${T.esc(i.t)} today"${dis}><button type="button" data-n="1" aria-label="One more"${dis}>+</button></span>${T.meter(T.pc(v, i.max))}<small>${T.esc(this.cap(i, v))}</small></div>` : '';
return `<li><div class="dy-it${on ? ' done' : ''}" style="--i:${k}" data-id="${T.esc(i.id)}">${T.ck(i.t, on, !act)}<div><span class="px-eyebrow">${T.esc(i.k)}${i.w ? ' · ' + T.esc(i.w) : ''}</span><b>${T.esc(i.t)}</b>${cnt}</div><a class="px-chip" href="${this.href(i.a)}">${T.ic('link')}${T.esc(i.ref || (this.meta(i.a) || {}).title || 'Open')}</a></div></li>`;
}).join(''));
const lt = this.q('[data-d=later]'); lt.hidden = !d.later; lt.lastChild.textContent = d.later;
this.head();
}
head() {
const L = this.log, d = this.day(this.sel), t = this.day(this.daily.active.date), n = L.doneN(t), all = t.items.length, pc = (w) => T.pc(L.doneN(w), w.items.length);
const days = this.daily.days.map((x) => this.daily.build(x)), k = this.daily.days.indexOf(this.daily.active);
let run = 0; for (let j = k; j >= 0 && days[j].items.length && L.doneN(days[j]) === days[j].items.length; j--) run++;
this.set('[data-d=lc]', `${L.doneN(d)} of ${d.items.length} done`); this.set('[data-d=rn]', `${n}/${all}`); this.ring('[data-d=ring]', pc(t));
this.q('[data-d=st]').textContent = n === all ? `Day ${k + 1} done. Streak: ${run} ${run > 1 ? 'days' : 'day'}.` : n ? `${all - n} to go today.` : `Day ${k + 1}. Start your streak.`;
this.set('[data-d=dots]', this.wk.map((w) => `<i class="${pc(w) === 100 ? 'full' : pc(w) ? 'part' : ''}${w === t ? ' today' : ''}" style="--f:${pc(w)}%" title="${w.day}"></i>`).join(''));
this.set('[data-d=week]', this.wk.map((w) => `<button class="dy-day${w === t ? ' today' : ''}" type="button" data-date="${w.date}" aria-pressed="${w.date === this.sel}"><small>${T.f(w.date, { weekday: 'short' })}</small><b>${T.f(w.date)}</b>${T.meter(pc(w))}<em>${L.doneN(w)}/${w.items.length} tasks</em></button>`).join(''));
const tot = { p: 0, d: 0 };
this.wk.forEach((w) => { w.items.forEach((i) => { if (i.post && L.done(w.date, i)) tot.p++; if (i.max) tot[i.id] = (tot[i.id] || 0) + L.n(w.date, i); }); if (w.items.length && L.doneN(w) === w.items.length) tot.d++; });
this.el.querySelectorAll('[data-t]').forEach((b) => (b.textContent = tot[b.dataset.t] || 0));
}
bind() {
if (!this.daily.active) return;
const L = this.log, date = this.daily.active.date, it = (row) => this.day(date).items.find((x) => x.id === row.dataset.id);
const upd = (row, i) => { const v = L.n(date, i), on = L.done(date, i); row.querySelector('input').value = v; row.querySelector('.px-meter i').style.setProperty('--p', T.pc(v, i.max) + '%'); row.querySelector('small').textContent = this.cap(i, v); row.classList.toggle('done', on); row.firstChild.setAttribute('aria-checked', on); this.head(); };
this.el.addEventListener('click', (e) => {
const dd = e.target.closest('.dy-day'), row = e.target.closest('.dy-it');
if (dd) { this.sel = dd.dataset.date; this.list(); }
if (!row || this.sel !== date) return;
const i = it(row), b = e.target.closest('[data-n]');
if (e.target.closest('.px-ck')) { L.tick(date, i, !L.done(date, i)); this.list(); const d = this.day(date); if (L.done(date, i)) this.say(L.doneN(d) === d.items.length ? 'Day complete. See you tomorrow.' : `Done · ${L.doneN(d)} of ${d.items.length}`); }
if (b) { L.count(date, i, L.n(date, i) + +b.dataset.n); upd(row, i); }
});
this.el.addEventListener('change', (e) => { const row = e.target.closest('.dy-it'); if (row && e.target.tagName === 'INPUT') { const i = it(row); L.count(date, i, parseInt(e.target.value, 10) || 0); upd(row, i); } });
this.list();
}
}
const views = root.EmpathyMap && root.EmpathyMap.views;
if (views) [['overview', HomeView], ['implementation-report', ReportView], ['implementation-plan', ImplementationPlanView], ['daily', DailyView]].forEach(([id, V]) => views.register(id, V));
root.EmpathyPlan = { T, DayLog, DailyPlan, PlanView, HomeView, Scorecard, PraxeicSection, ReportView, ImplementationPlanView, DailyView };
})(typeof window !== 'undefined' ? window : globalThis);
````

File: assets/site.css

````
:root{--ink: #0c1015;--ink-2: #334155;--muted: #64748b;--paper: #ffffff;--bg: #f6f7f8;--line: #e1e3e5;--lime: #ccf541;--lime-soft: #f3fccf;--radius: 12px;--font: system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;--display: "Archivo","Helvetica Neue",Arial,system-ui,sans-serif}
*{box-sizing: border-box}
html{scroll-behavior: smooth}
body{margin: 0;background: var(--bg);color: var(--ink);font: 16px/1.6 var(--font);overflow-x: clip}
.wrap{max-width: 1020px;margin: 0 auto;padding: 0 20px}
a{color: var(--ink);text-decoration: underline;text-decoration-color: var(--lime);text-decoration-thickness: 3px;text-underline-offset: 3px}
a:hover{background: var(--lime-soft)}
a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,button:focus-visible{outline: 3px solid var(--lime);outline-offset: 2px}
code{font-family: ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size: .92em;background: var(--bg);padding: 1px 6px;border-radius: 6px;border: 1px solid var(--line)}
.top{background: var(--paper);border-bottom: 1px solid var(--line)}
.top .wrap{padding-top: 18px;padding-bottom: 14px}
.site-header{position: fixed;top: 0;left: 0;right: 0;z-index: 35;height: 56px;background: var(--paper);border-bottom: 1px solid var(--line)}
.brand{display: flex;flex-direction: column;text-decoration: none}
.brand:hover{background: none}
.brand-kicker{font-size: 12px;font-weight: 700;letter-spacing: .12em;text-transform: uppercase;color: var(--muted)}
.brand-name{font-family: var(--display);font-size: 24px;font-weight: 800;letter-spacing: -.02em;line-height: 1.2;overflow-wrap: anywhere}
.brand-sub{margin-top: 4px;color: var(--muted);font-size: 14px;overflow-wrap: anywhere}
.header-inner{display: flex;align-items: center;gap: 16px;height: 100%;padding: 0 20px}
.header-cta{flex: none;padding: 8px 16px;border-radius: 999px;background: var(--ink);color: #fff;font-size: 13px;font-weight: 700;text-decoration: none;white-space: nowrap}
.header-cta:hover{background: var(--ink-2)}
.site-wordmark{font-family: "Archivo","Arial Black","Helvetica Neue",Arial,system-ui,sans-serif;font-size: 22px;font-weight: 800;letter-spacing: -.045em}
.top-menu{display: flex;align-items: center;justify-content: safe center;flex: 1 1 auto;gap: 4px;min-width: 0;overflow-x: auto;scrollbar-width: thin}
.top-menu a{padding: 6px 7px;border-radius: 6px;color: var(--ink-2);font-size: 11px;font-weight: 800;letter-spacing: .055em;text-decoration: none;text-transform: uppercase;white-space: nowrap}
.top-menu a[aria-current="location"]{color: var(--ink);box-shadow: inset 0 -3px 0 var(--lime)}
.site-nav{position: fixed;top: 0;left: 0;bottom: 0;z-index: 30;width: 260px;height: 100vh;overflow-y: auto;overscroll-behavior: contain;background: var(--paper);border-right: 1px solid var(--line);padding: 16px 12px 28px}
.site-content{margin-left: 260px;min-width: 0}
.site-header ~ .site-nav{top: 56px;height: calc(100vh - 56px)}
.site-header ~ .site-content{padding-top: 56px}
html{scroll-padding-top: 64px}
.sidebar-head{display: flex;align-items: center;justify-content: space-between;gap: 8px;padding: 0 10px 10px}
.sidebar-title{font-size: 12px;font-weight: 700;letter-spacing: .12em;text-transform: uppercase;color: var(--muted)}
.nav-section-label{display: block;padding: 6px 10px 2px;color: var(--muted);font-size: 10px;font-weight: 800;letter-spacing: .1em;text-transform: uppercase}
.drawer-areas{display: none}
.drawer-pages{border-top: 1px solid var(--line);margin-top: 8px;padding-top: 4px}
.nav-close,.menu-toggle{font: inherit;font-size: 14px;font-weight: 700;color: var(--ink);background: var(--paper);border: 1px solid var(--line);border-radius: 999px;padding: 6px 14px;cursor: pointer}
.nav-close:hover,.menu-toggle:hover{background: var(--lime-soft)}
.nav-close{display: none}
.site-nav a{display: block;padding: 6px 10px;border-radius: 8px;font-size: 14px;line-height: 1.35;text-decoration: none;color: var(--ink-2);overflow-wrap: anywhere}
.site-nav a:hover{background: var(--bg)}
.site-nav a.active,.site-nav a[aria-current="page"]{background: var(--ink);color: #fff}
.nav-group{border-top: 1px solid var(--line);margin-top: 8px;padding-top: 4px}
.nav-group > summary{display: flex;justify-content: space-between;padding: 8px 10px;border-radius: 8px;cursor: pointer;list-style: none;background: var(--bg);color: var(--muted);font-size: 10px;font-weight: 800;letter-spacing: .1em;text-transform: uppercase}
.nav-group > summary::-webkit-details-marker{display: none}
.nav-group > summary::after{content: "+"}
.nav-group[open] > summary{color: var(--ink)}
.nav-group[open] > summary::after{content: "\2212"}
.nav-links{list-style: none;margin: 2px 0 6px;padding: 0}
.post-card .post-text{margin-top: 10px}
.post-card .post-text p{margin: 0 0 10px;white-space: pre-wrap}
.post-outline{margin-top: 10px;font-size: 14px}
.post-outline summary{cursor: pointer;font-weight: 700}
.post-outline li{margin: 4px 0}
.menu-bar,.nav-overlay{display: none}
main{padding-top: 24px;padding-bottom: 36px}
.hero{padding: 12px 0 8px}
.hero h1{font-family: var(--display);font-size: clamp(28px,5vw,40px);line-height: 1.12;letter-spacing: -.03em;margin: 4px 0 8px;overflow-wrap: anywhere}
.kicker,.label{font-size: 12px;font-weight: 700;letter-spacing: .12em;text-transform: uppercase;color: var(--muted)}
.page-question{font-size: 15px;color: var(--muted);margin: 0 0 8px;max-width: 760px;overflow-wrap: anywhere}
.lead{font-size: 18px;color: var(--ink-2);margin: 0 0 12px;max-width: 760px;overflow-wrap: anywhere}
.stats{display: flex;flex-wrap: wrap;gap: 8px;margin: 12px 0}
.stats span{background: var(--paper);border: 1px solid var(--line);border-radius: 999px;padding: 4px 12px;font-size: 14px;color: var(--ink-2);overflow-wrap: anywhere}
.stats b{color: var(--ink)}
.muted{color: var(--muted);font-size: 14px;font-weight: 400}
.main-statement{background: var(--lime-soft);border: 1px solid #dcef9c;border-radius: var(--radius);padding: 20px 22px;margin: 14px 0 20px;overflow-wrap: anywhere}
.statement-meta{display: flex;flex-wrap: wrap;align-items: center;gap: 8px;margin-bottom: 8px}
.statement-text{font-family: var(--display);font-size: clamp(21px,3vw,26px);font-weight: 700;line-height: 1.32;letter-spacing: -.015em;margin: 0;color: var(--ink)}
.card{background: var(--paper);border: 1px solid var(--line);border-radius: var(--radius);padding: 18px 20px;margin: 16px 0;overflow-wrap: anywhere}
.card h2,.evidence-section h2,.block-cards h2{font-family: var(--display);font-size: 20px;letter-spacing: -.01em;margin: 0;line-height: 1.3}
.card h3,.item-card h3{font-size: 17px;margin: 0;line-height: 1.35}
.card p{margin: 0 0 10px}
.card p:last-child{margin-bottom: 0}
.section-head{display: flex;flex-wrap: wrap;align-items: center;justify-content: space-between;gap: 8px;margin-bottom: 12px}
.email-body{white-space: pre-line}
.honesty{border-left: 4px solid #f59e0b}
.badge{display: inline-block;background: #fef3c7;color: #92400e;border-radius: 6px;padding: 2px 8px;font-size: 12px;font-weight: 700;text-transform: none;letter-spacing: 0;line-height: 1.4}
.badge-from-your-answers{background: #e0f2fe;color: #075985}
.badge-unproven{background: #ffedd5;color: #9a3412}
.badge-estimate{background: #fef3c7;color: #92400e}
.badge-inference{background: #fef3c7;color: #92400e}
.badge-exploratory{background: #ede9fe;color: #5b21b6}
.tag{display: inline-block;font-size: 12px;font-weight: 700;color: var(--ink-2);background: var(--bg);border: 1px solid var(--line);border-radius: 999px;padding: 1px 9px;line-height: 1.5}
.evidence-section{margin: 20px 0}
.quote{background: var(--paper);border: 1px solid var(--line);border-radius: 10px;padding: 14px 16px;margin: 12px 0;overflow-wrap: anywhere}
.quote:target{border-color: var(--ink);box-shadow: 0 0 0 3px var(--lime)}
.quote-head{display: flex;flex-wrap: wrap;gap: 8px;align-items: center;margin-bottom: 6px}
.qid{font-weight: 800;font-size: 12.5px;background: var(--ink);color: #fff;border-radius: 6px;padding: 1px 7px;font-variant-numeric: tabular-nums}
.quote-origin{font-size: 13px;color: var(--muted);text-decoration-thickness: 2px}
blockquote{margin: 0 0 8px;font-size: 16.5px;line-height: 1.55}
blockquote:not(.has-outer-quotes)::before{content: "\201C"}
blockquote:not(.has-outer-quotes)::after{content: "\201D"}
.quote-meta{font-size: 13px;color: var(--muted)}
.source{display: inline-block;margin-top: 6px;font-size: 14px;font-weight: 600}
.source.missing,.missing{color: #b45309}
.ref-list{display: flex;flex-wrap: wrap;gap: 6px;margin-top: 8px}
a.ref{display: inline-block;font-weight: 600;white-space: nowrap;font-size: 13px;background: var(--bg);border: 1px solid var(--line);border-radius: 6px;padding: 1px 7px;text-decoration: none;color: var(--ink-2)}
a.ref:hover{background: var(--lime-soft);border-color: var(--ink);color: var(--ink)}
span.ref.missing{font-size: 13px}
.fields-list{display: flex;flex-direction: column}
.field-row{display: grid;grid-template-columns: minmax(170px,230px) minmax(0,1fr);gap: 8px 18px;padding: 12px 0;border-top: 1px solid var(--line)}
.field-row:first-child{border-top: 0;padding-top: 2px}
.field-label{display: flex;flex-wrap: wrap;align-items: flex-start;gap: 6px}
.field-value{min-width: 0}
.field-value p{margin: 0 0 8px}
.field-value p:last-child{margin-bottom: 0}
.item-list{list-style: none;margin: 0;padding: 0}
.list-item{padding: 12px 0;border-top: 1px solid var(--line)}
.list-item:first-child{border-top: 0;padding-top: 2px}
.list-item-head{display: flex;flex-wrap: wrap;align-items: center;gap: 6px;margin-bottom: 6px}
.list-item-body p{margin: 0 0 8px}
.list-item-body p:last-child{margin-bottom: 0}
.block-cards{margin: 20px 0}
.cards-grid{display: grid;grid-template-columns: minmax(0,1fr);gap: 12px}
.item-card{background: var(--paper);border: 1px solid var(--line);border-radius: var(--radius);padding: 16px 18px;overflow-wrap: anywhere}
.item-card-head{display: flex;flex-wrap: wrap;align-items: center;justify-content: space-between;gap: 8px;margin-bottom: 8px}
.item-card-tags{display: flex;flex-wrap: wrap;align-items: center;gap: 6px}
.item-card-body p{margin: 0 0 10px}
.item-card-body p:last-child{margin-bottom: 0}
.item-card-meta{margin-top: 10px;padding: 8px 12px;border-radius: 8px;background: var(--lime-soft);border: 1px solid #dcef9c;font-size: 14.5px;font-weight: 600}
.item-card-links{display: flex;flex-wrap: wrap;gap: 10px;margin-top: 10px}
.ext-link{font-size: 14px;font-weight: 600;word-break: break-word}
.step-list{list-style: none;margin: 0;padding: 0}
.step-item{display: grid;grid-template-columns: 32px minmax(0,1fr);gap: 12px;padding: 12px 0;border-top: 1px solid var(--line)}
.step-item:first-child{border-top: 0;padding-top: 2px}
.step-num{width: 28px;height: 28px;border-radius: 999px;background: var(--ink);color: var(--lime);font-size: 13px;font-weight: 800;display: flex;align-items: center;justify-content: center;font-variant-numeric: tabular-nums;margin-top: 2px}
.step-head{display: flex;flex-wrap: wrap;align-items: center;gap: 8px;margin-bottom: 4px}
.step-body p{margin: 0 0 8px}
.step-body p:last-child{margin-bottom: 0}
.step-link{margin-top: 4px}
.table-wrap{width: 100%;overflow-x: auto;-webkit-overflow-scrolling: touch}
table.data-table{width: 100%;border-collapse: collapse;font-size: 15px}
.data-table th{text-align: left;font-size: 12px;text-transform: uppercase;letter-spacing: .08em;color: var(--muted);padding: 8px 10px 8px 0;border-bottom: 1px solid var(--line);white-space: nowrap}
.data-table td{padding: 9px 10px 9px 0;border-bottom: 1px solid var(--line);vertical-align: top}
.data-table tr:last-child td{border-bottom: 0}
.explore-section{background: #faf9ff;border-color: #ddd6fe;border-left: 4px solid #7c3aed}
.explore-list{margin: 0;padding-left: 20px}
.explore-list li{margin: 0 0 10px}
.explore-list li:last-child{margin-bottom: 0}
.explore-list p{margin: 0 0 4px}
.notes-list{margin: 0;padding-left: 20px}
.notes-list li{margin: 0 0 8px}
.notes-list li:last-child{margin-bottom: 0}
.area-summary{font-size: 16px;color: var(--ink-2);margin: 0 0 14px}
.overview-list{list-style: none;margin: 0;padding: 0}
.overview-row{display: grid;grid-template-columns: minmax(170px,230px) minmax(0,1fr);gap: 6px 16px;padding: 10px 0;border-top: 1px solid var(--line);align-items: baseline}
.overview-row:first-child{border-top: 0;padding-top: 2px}
.overview-page-link{font-weight: 700;font-size: 15px}
.overview-page-summary{display: flex;flex-wrap: wrap;align-items: baseline;gap: 6px;font-size: 15px;color: var(--ink-2);min-width: 0}
.overview-stmt{color: var(--ink)}
.export-bar{display: flex;flex-wrap: wrap;justify-content: space-between;align-items: center;gap: 12px}
.export-bar p{margin: 4px 0 0;color: var(--ink-2);font-size: 14px}
.action-btn{display: inline-block;background: var(--lime);color: var(--ink);text-decoration: none;font-weight: 700;padding: 9px 16px;border-radius: 999px;border: 1px solid var(--ink);font-size: 14px;white-space: nowrap}
.action-btn:hover{background: #bfe92f}
.pager{display: flex;justify-content: space-between;gap: 12px;flex-wrap: wrap;margin: 28px 0 8px}
.pager a{background: var(--lime);color: var(--ink);text-decoration: none;font-weight: 700;padding: 9px 16px;border-radius: 999px;font-size: 15px}
.pager a:hover{background: #bfe92f}
.foot{border-top: 1px solid var(--line);background: var(--paper)}
.foot .wrap{display: flex;flex-wrap: wrap;gap: 10px 18px;align-items: center;padding-top: 16px;padding-bottom: 20px;font-size: 13px;color: var(--muted)}
.made{display: inline-flex;align-items: baseline;gap: 8px}
.foot .credit{color: var(--ink-2);text-decoration-thickness: 2px}
.px-wordmark{display: inline-flex;align-items: baseline;color: var(--ink);font-family: var(--display);font-weight: 800;font-size: 16px;letter-spacing: -.045em;line-height: 1}
.px-wordmark .px-i{position: relative;display: inline-block}
.px-wordmark .px-i::after{content: "";position: absolute;left: 50%;top: -.06em;width: .27em;height: .27em;transform: translateX(-50%);background: var(--lime);border-radius: .05em;box-shadow: inset 0 0 0 .035em var(--ink)}
@media (max-width: 800px){html{scroll-padding-top: 52px}
.site-content{margin-left: 0}
.site-header{position: static;height: auto}
.header-inner{height: auto;min-height: 56px;flex-wrap: wrap;justify-content: space-between;gap: 0 8px;padding: 6px 12px}
.top-menu{display: flex;order: 3;flex: 1 0 100%;justify-content: flex-start;min-width: 0;overflow-x: auto;overscroll-behavior-x: contain;scrollbar-width: thin;padding: 2px 0 4px}
.site-header ~ .site-content{padding-top: 0}
.menu-bar{display: flex;align-items: center;gap: 12px;position: sticky;top: 0;z-index: 20;background: var(--paper);border-bottom: 1px solid var(--line);padding: 8px 16px}
.menu-title{font-weight: 700;font-size: 15px;min-width: 0;overflow: hidden;text-overflow: ellipsis;white-space: nowrap}
.site-header ~ .site-nav,.site-nav{top: 0;height: 100vh;z-index: 40;width: min(300px,86vw);transform: translateX(-100%);visibility: hidden;transition: transform .2s ease,visibility .2s;box-shadow: 0 0 0 1px var(--line)}
body.nav-open .site-nav{transform: none;visibility: visible}
.drawer-areas{display: block}
.nav-close{display: inline-block}
body.nav-open{overflow: hidden}
body.nav-open .nav-overlay{display: block;position: fixed;inset: 0;z-index: 35;background: var(--ink);opacity: .45}
}
@media (prefers-reduced-motion: reduce){.site-nav{transition: none}
}
@media (max-width: 640px){.wrap{padding: 0 14px}
.card,.main-statement,.item-card{padding: 16px}
.field-row,.overview-row{grid-template-columns: minmax(0,1fr);gap: 4px}
.data-table th,.data-table td{font-size: 14px}
}
@media print{.site-nav,.menu-bar,.nav-overlay,.pager{display: none}
.site-content{margin-left: 0}
body{background: #fff}
.card,.item-card,.quote,.main-statement{break-inside: avoid}
}
.voice{display: inline-block;border-radius: 6px;padding: 1px 7px;font-size: 11px;font-weight: 700;background: #ecfdf5;color: #065f46}
.voice-competitor{background: #f1f5f9;color: #334155}
.confirm-before-publishing{background: #fffbeb;border-bottom: 2px dashed #f59e0b;padding: 0 3px;border-radius: 3px}
.voice-data{background: #eff6ff;color: #1e3a8a}
.likelihood{display: inline-block;border-radius: 6px;padding: 1px 8px;font-size: 12px;font-weight: 700;line-height: 1.5;border: 1px solid var(--line)}
.likelihood-high{background: var(--ink);color: var(--lime);border-color: var(--ink)}
.likelihood-medium{background: var(--lime-soft);color: var(--ink);border-color: #dcef9c}
.likelihood-low{background: var(--bg);color: var(--muted)}
.avatar-glance{border-left: 4px solid var(--lime)}
.glance-tags{display: flex;flex-wrap: wrap;gap: 6px;align-items: center}
.avatar-glance .field-label a.label{text-decoration: none}
.avatar-toc{margin: 16px 0 4px}
.avatar-toc-links{display: flex;flex-wrap: wrap;gap: 6px;margin-top: 8px}
.avatar-toc-links a{font-size: 13px;font-weight: 600;text-decoration: none;background: var(--paper);border: 1px solid var(--line);border-radius: 999px;padding: 3px 11px;color: var(--ink-2)}
.avatar-toc-links a:hover{border-color: var(--ink);background: var(--lime-soft);color: var(--ink)}
.avatar-section{scroll-margin-top: 16px}
.overview-avatar{border-left: 4px solid var(--lime)}
.overview-avatar h2 a{text-decoration-thickness: 3px}
.overview-avatar .area-summary{margin-bottom: 12px}
.perspective{margin: 22px 0}
.perspective > .section-head h2{font-family: var(--display)}
.perspective-owner{border-left: 4px solid #0ea5e9}
.perspective-competitors{border-left: 4px solid #a855f7}
.confirmation-read{border-left: 4px solid var(--ink)}
.badge-owner{background: #e0f2fe;color: #075985}
.owner-answers{margin-top: 10px}
.owner-answers summary{cursor: pointer;font-weight: 700;font-size: 14px}
.verdict{display: inline-block;margin-left: 8px;border-radius: 6px;padding: 1px 8px;font-size: 12px;font-weight: 700;background: var(--bg);border: 1px solid var(--line)}
.verdict-confirm,.verdict-match{background: var(--lime-soft);border-color: #dcef9c}
.verdict-contradict,.verdict-miss{background: #ffedd5;color: #9a3412;border-color: #fed7aa}
.badge-method,.badge-status{background: #ecfdf5;color: #065f46}
.badge-posted{background: #ecfdf5;color: #065f46}
.badge-scheduled{background: #eff6ff;color: #1e40af}
.badge-skipped{background: #f3f4f6;color: #4b5563}
.history-month > summary{cursor: pointer}
.history-month[open] > summary{margin-bottom: 12px}
.post-meta{display: flex;flex-wrap: wrap;gap: 6px 16px;font-size: 14px;color: var(--muted);margin-top: 8px}
.social-section .card{margin-bottom: 14px}
.data-table td.num{text-align: right;font-variant-numeric: tabular-nums}
.tracker-log .blank-row td{height: 28px}
.foot-links{display: flex;flex-wrap: wrap;gap: 6px 16px;width: 100%;font-size: 14px}
.tracker-notice{background: var(--lime-soft);border: 1px solid #dcef9c;border-radius: var(--radius);padding: 12px 16px;margin: 0 0 18px}
.tracker-notice p,.tl-body h3{margin: 0}
.tracker-notice .tracker-sheet{margin-top: 8px;font-weight: 600}
.timeline{list-style: none;margin: 14px 0 0;padding: 0}
.tl-step{position: relative;display: flex;gap: 14px;padding-bottom: 18px}
.tl-step:not(:last-child)::before{content: "";position: absolute;left: 14px;top: 34px;bottom: 0;width: 2px;background: var(--line)}
.tl-check{display: flex;flex-direction: column;align-items: center;gap: 6px;cursor: pointer}
.tl-num{display: grid;place-items: center;width: 28px;height: 28px;border-radius: 50%;border: 2px solid var(--ink);font-weight: 800;background: var(--paper)}
.tl-check:has(input:checked) .tl-num,.tl-done .tl-num{background: var(--lime)}
.tl-body{flex: 1;background: var(--paper);border: 1px solid var(--line);border-radius: var(--radius);padding: 10px 14px}
.tl-body p{margin: 6px 0 0}
.tl-meta{font-size: 14px}
````

File: assets/site.js

````
/* Empathy Map local website. Works from file:// with no server, no network and no dependencies.
Every page shell loads only assets/site.js; site.js loads core data, the optional request registry, then every registered data/<id>.js itself. */
(function (root) {
'use strict';
const STAGES = [
'Totally Unaware',
'Problem Aware',
'Solution Aware',
'Niche Aware',
'Offer Aware'
];
const VOICES = ['buyer', 'prospect', 'competitor', 'data'];
const TOP_AREAS = [
{ id: 'av', title: 'Customer avatar' }
];
const DATA_AREAS = [
{ id: 'bj', title: "Buyer's Journey" },
{ id: 'ca', title: 'Competitive Analysis' },
{ id: 'offer', title: 'Offer' },
{ id: 'copy', title: 'Marketing Copy' },
{ id: 'social', title: 'Social Media' }
];
const AREAS = [
{ id: 'research', title: 'Research', groups: [['', 'overview'], ['Customer', 'av-01 bj-01'], ['Empathy map', 'bj-02 bj-03 bj-04 bj-05 bj-06 bj-07 bj-08 bj-13'], ['Spending', 'bj-09 bj-10 bj-11'], ['Market gap & USP', 'bj-12 bj-14'], ['Competitors', 'ca-01 ca-02 ca-03 ca-04 ca-05 ca-06 ca-07 ca-08']] },
{ id: 'general', title: 'General', pages: 'mc-mission mc-story mc-pitch mc-journey mc-cta'.split(' ') },
{ id: 'social', title: 'Social Media', groups: [['Strategy', 'sm-strategy sm-places'], ['Posts', 'sm-group-posts sm-profile-posts mc-posts'], ['Conversations', 'sm-scripts'], ['Planning', 'sm-calendar sm-tracker']] },
{ id: 'website', title: 'Website', pages: 'website-overview mc-landing business of-01 of-02 of-03 website-homepage'.split(' ') },
{ id: 'email', title: 'Email', groups: [['Overview', 'em-overview'], ['Drip sequence', 'em-drip'], ['Broadcasts', 'em-broadcasts']] },
{ id: 'ads', title: 'Ads', pages: ['mc-story-ads'] },
{ id: 'funnel', title: 'Funnel', pages: 'funnel-placeholder'.split(' ') }
].map((a) => {
if (!a.groups) return a;
const groups = a.groups.map(([title, ids]) => ({ title, pages: ids.split(' ') }));
return { id: a.id, title: a.title, groups, pages: groups.flatMap((g) => g.pages) };
});
const POST_FORMATS = [
{ id: 'seven-question', title: '7-Question post', parts: ['hook', 'credibility', 'problem', 'fix', 'benefits', 'perfect-for', 'spacer', 'switch', 'close'],
outline: ['What is the audience trying to accomplish?', 'What is the prevailing knowledge that is wrong?', 'Why is the prevailing knowledge wrong?', 'How will people object? (their objection, then Yea but...)', 'What is the proper solution?', 'What are the benefits and desires?', "What's the call to action?"] },
{ id: 'backwards', title: 'I had it backwards', parts: ['hook', 'authority', 'struggle', 'turning-point', 'reveal', 'prevailing', 'instead', 'cta'] },
{ id: 'problem-solution-story', title: 'Problem / Solution / Story', parts: ['lesson', 'rollback', 'moment', 'realization', 'from-then'] },
{ id: 'tactical', title: "Here's exactly how I do it", parts: ['hook', 'why-fail', 'wants', 'process', 'signoff'] },
{ id: 'question-hook', title: 'If you had to...', parts: ['hook', 'questions', 'principle', 'ask'] },
{ id: 'life-update', title: 'Life-update proof', parts: ['headline', 'story', 'close'] }
];
const PAGES = [
{ id: 'overview', area: '', file: 'index.html', dataFile: 'data/map.js', title: 'Overview', question: '' },
{ id: 'av-01', area: 'av', file: 'avatar.html', dataFile: 'data/av-01.js', title: 'Customer avatar', question: 'Who exactly is this buyer: profile, personality, money, who else decides, and what stops them buying?' },
{ id: 'business', area: '', file: 'business.html', dataFile: 'data/business.js', title: 'Business', question: 'Who you are, how people reach you, and what you ask them to do.' },
{ id: 'bj-01', area: 'bj', file: 'bj-01-audience.html', dataFile: 'data/bj-01.js', title: 'Audience profile', question: 'Who are they: demographic, geographic, psychographic and financial?' },
{ id: 'bj-02', area: 'bj', file: 'bj-02-surface-desire.html', dataFile: 'data/bj-02.js', title: 'Surface desire', question: 'What do they say they want?' },
{ id: 'bj-03', area: 'bj', file: 'bj-03-who-they-become.html', dataFile: 'data/bj-03.js', title: 'Who they want to become', question: 'Who do they want to become, and how would that feel?' },
{ id: 'bj-04', area: 'bj', file: 'bj-04-transformation.html', dataFile: 'data/bj-04.js', title: 'The transformation', question: 'What transformation do they want, in their words?' },
{ id: 'bj-05', area: 'bj', file: 'bj-05-obstacle.html', dataFile: 'data/bj-05.js', title: 'The obstacle', question: 'What is preventing it?' },
{ id: 'bj-06', area: 'bj', file: 'bj-06-stuck.html', dataFile: 'data/bj-06.js', title: 'How it feels, how long', question: 'How does the obstacle feel, and how long have they been stuck?' },
{ id: 'bj-07', area: 'bj', file: 'bj-07-urgency.html', dataFile: 'data/bj-07.js', title: 'Why now', question: 'Why is it urgent right now, in their words?' },
{ id: 'bj-08', area: 'bj', file: 'bj-08-cost-of-inaction.html', dataFile: 'data/bj-08.js', title: 'Cost of inaction', question: 'Where will they be in 6 months and in 6 years if nothing changes?' },
{ id: 'bj-09', area: 'bj', file: 'bj-09-spend.html', dataFile: 'data/bj-09.js', title: 'What they spend on now', question: 'What do they spend money on now to get past the obstacle?' },
{ id: 'bj-10', area: 'bj', file: 'bj-10-loves.html', dataFile: 'data/bj-10.js', title: 'What they love', question: 'What do they love about those purchases?' },
{ id: 'bj-11', area: 'bj', file: 'bj-11-hates.html', dataFile: 'data/bj-11.js', title: 'What they hate', question: 'What do they hate about those purchases?' },
{ id: 'bj-12', area: 'bj', file: 'bj-12-market-gap.html', dataFile: 'data/bj-12.js', title: 'Market gap', question: 'How do competing solutions fail to deliver the transformation?' },
{ id: 'bj-13', area: 'bj', file: 'bj-13-actually-want.html', dataFile: 'data/bj-13.js', title: 'What they actually want', question: 'What do they actually want?' },
{ id: 'bj-14', area: 'bj', file: 'bj-14-usp.html', dataFile: 'data/bj-14.js', title: 'Our USP', question: 'How do we deliver the transformation when nobody else can?' },
{ id: 'ca-01', area: 'ca', file: 'ca-01-competitors.html', dataFile: 'data/ca-01.js', title: 'Competitors', question: "Who are the competitors, and how do they answer the Buyer's Journey questions?" },
{ id: 'ca-02', area: 'ca', file: 'ca-02-social.html', dataFile: 'data/ca-02.js', title: 'Social by stage', question: "What do they post for each buyer's-journey stage?" },
{ id: 'ca-03', area: 'ca', file: 'ca-03-hooks.html', dataFile: 'data/ca-03.js', title: 'Hooks and angles', question: 'What hooks and angles do they use?' },
{ id: 'ca-04', area: 'ca', file: 'ca-04-ad-words.html', dataFile: 'data/ca-04.js', title: 'Ad words by stage', question: 'What words do their paid ads use at each awareness stage?' },
{ id: 'ca-05', area: 'ca', file: 'ca-05-offers.html', dataFile: 'data/ca-05.js', title: 'Their offers', question: 'What offers do they make?' },
{ id: 'ca-06', area: 'ca', file: 'ca-06-funnels.html', dataFile: 'data/ca-06.js', title: 'Funnels mapped', question: 'How do their funnels work, step by step?' },
{ id: 'ca-07', area: 'ca', file: 'ca-07-media.html', dataFile: 'data/ca-07.js', title: 'Scroll-stopping media', question: 'What media stops the scroll?' },
{ id: 'ca-08', area: 'ca', file: 'ca-08-channels.html', dataFile: 'data/ca-08.js', title: 'Distribution channels', question: 'Where do they distribute?' },
{ id: 'of-01', area: 'offer', file: 'offer-01-statement.html', dataFile: 'data/of-01.js', title: 'Core offer', question: 'What do we offer, by what mechanism, and how does it work?' },
{ id: 'of-02', area: 'offer', file: 'offer-02-building-blocks.html', dataFile: 'data/of-02.js', title: 'Headlines and benefits', question: 'What headlines, benefits and calls to action sell it?' },
{ id: 'of-03', area: 'offer', file: 'offer-03-offer-drop.html', dataFile: 'data/of-03.js', title: 'Offer drop', question: 'What three messages introduce the offer?' },
{ id: 'mc-mission', area: 'copy', file: 'copy-mission.html', dataFile: 'data/mc-mission.js', title: 'Mission statement', question: "Why does this business exist, in the customer's words?" },
{ id: 'mc-pitch', area: 'copy', file: 'copy-pitch.html', dataFile: 'data/mc-pitch.js', title: 'Elevator pitch', question: 'How do you explain what you do in one sentence?' },
{ id: 'mc-story', area: 'copy', file: 'copy-story.html', dataFile: 'data/mc-story.js', title: 'Marketing story', question: 'What story earns trust?' },
{ id: 'mc-cta', area: 'copy', file: 'copy-cta.html', dataFile: 'data/mc-cta.js', title: 'Call to action', question: 'What are the three simple steps to get started?' },
{ id: 'mc-journey', area: 'copy', file: 'copy-journey.html', dataFile: 'data/mc-journey.js', title: "Buyer's journey messaging", question: 'What do they think and need at each of the five stages?' },
{ id: 'mc-story-ads', area: 'copy', file: 'copy-story-ads.html', dataFile: 'data/mc-story-ads.js', title: 'Story ads funnel', question: 'Which story ads move them from cold to hot?' },
{ id: 'mc-landing', area: 'copy', file: 'copy-landing.html', dataFile: 'data/mc-landing.js', title: 'Sales page', question: 'How does the page turn a visitor into a lead?' },
{ id: 'mc-posts', area: 'copy', file: 'copy-posts.html', dataFile: 'data/mc-posts.js', title: 'A week of posts', question: 'What seven posts, one per format, speak to them?' },
{ id: 'sm-strategy', area: 'social', file: 'social-strategy.html', dataFile: 'data/sm-strategy.js', title: 'Social strategy', question: 'How do we turn organic social into booked appointments?' },
{ id: 'sm-places', area: 'social', file: 'social-places.html', dataFile: 'data/sm-places.js', title: 'Where to post', question: 'Where does this audience already gather, and what does each place allow?' },
{ id: 'sm-group-posts', area: 'social', file: 'social-group-posts.html', dataFile: 'data/sm-group-posts.js', title: 'Group posts', question: 'Which booster and value posts earn trust in the groups?' },
{ id: 'sm-profile-posts', area: 'social', file: 'social-profile-posts.html', dataFile: 'data/sm-profile-posts.js', title: 'Profile posts', question: 'Which solution, results and offer posts go on your personal profile?' },
{ id: 'sm-scripts', area: 'social', file: 'social-scripts.html', dataFile: 'data/sm-scripts.js', title: 'DM and pre-call scripts', question: 'What do you say in messages, from friend request to booked call?' },
{ id: 'sm-calendar', area: 'social', file: 'social-calendar.html', dataFile: 'data/sm-calendar.js', title: 'Posting calendar', question: 'What do we post, where, and when?' },
{ id: 'sm-tracker', area: 'social', file: 'social-tracker.html', dataFile: 'data/sm-tracker.js', title: 'Prospecting tracker', question: 'Which posts and places book appointments?' },
{ id: 'website-overview', area: '', file: 'website.html', title: 'Website', summary: 'Build a customer-facing website from your sales page and business details. A homepage is coming in a later update.' },
{ id: 'website-homepage', area: '', file: 'homepage.html', title: 'Homepage', placeholder: true },
{ id: 'em-overview', area: 'email', file: 'email-overview.html', dataFile: 'data/em-overview.js', title: 'Email overview', question: 'How do the drip sequence and the broadcasts work together?' },
{ id: 'em-drip', area: 'email', file: 'drip-emails.html', dataFile: 'data/em-drip.js', title: 'Drip sequence', question: 'Which 5 emails move a new subscriber from Problem Aware to Offer Aware?' },
{ id: 'em-broadcasts', area: 'email', file: 'broadcast-emails.html', dataFile: 'data/em-broadcasts.js', title: 'Broadcasts', question: 'Which one-off emails keep the whole list warm and buying?' },
{ id: 'funnel-placeholder', area: '', file: 'funnel.html', title: 'Coming later', placeholder: true, placeholderText: 'Coming later' },
];
const SOCIAL = {
kinds: { 'sm-group-posts': ['booster', 'value'], 'sm-profile-posts': ['solution', 'results', 'offer'], 'sm-scripts': ['friend-request', 'dm-opener', 'booking', 'pre-call'] },
labels: { booster: 'Booster', value: 'Value', solution: 'Solution', results: 'Results', offer: 'Offer', 'friend-request': 'Friend request', 'dm-opener': 'DM opener', booking: 'Booking reply', 'pre-call': 'Pre-call message', replies: 'Helpful replies' },
statuses: ['Active posting', 'Active commenting', 'Watch only', 'Archived'],
counts: [['comments', 'Comments'], ['friendRequests', 'Friend requests'], ['dms', 'DMs'], ['appointments', 'Appointments']],
postStatus: { scheduled: 'Scheduled', posted: 'Posted', skipped: 'Skipped' },
methodPages: ['sm-strategy', 'sm-calendar', 'sm-tracker'],
plan: [
['S1', 'Join groups that have your audience', 'sm-places'],
['S2', 'Post in each group daily: value and booster posts', 'sm-group-posts'],
['S3', 'Make connections: friend requests and follows, up to 100 a day', 'sm-scripts', 'friend-request'],
['S4', 'Post on your personal profile 1 to 2 times a day: solution, results and offer posts', 'sm-profile-posts'],
['S5', 'Start 10 to 20 new Messenger conversations a day, only with people you have friended', 'sm-scripts', 'dm-opener'],
['S6', 'In those conversations, find what they are dealing with, suggest a time to talk, and book the call yourself', 'sm-scripts', 'booking'],
['S7', 'After booking, send them your landing page video before the call', 'sm-scripts', 'pre-call']
]
};
const SITE_LINKS = {
offer: { href: 'https://free-ai-employee.praxeic.com/', text: 'Get your free AI employee' },
footer: [['Support', 'https://praxeic.com/support/'], ['Contact', 'https://praxeic.com/contact/'], ['Privacy Policy', 'https://praxeic.com/privacy/']],
header: ['Get support', 'https://praxeic.com/services/?utm_source=marketing_site'],
sheet: { href: 'https://docs.google.com/spreadsheets/d/1nRQ_4IPkNxO33dSKGJqeDk9XjnJXIv_OgopoSzWfsc0/copy', label: 'Get the Google Sheets tracker:', text: 'Make your own copy' },
notice: 'Fill in this tracker to track your social media marketing progress. Want a free AI employee to help fill it in and keep you on a regular cadence of posts?'
};
const DATA_FILES = ['data/map.js', 'data/marketing.js', 'data/owner.js', 'data/business.js'];
const BUSINESS_FIELDS = [
{ key: 'name', label: 'Business name' },
{ key: 'website', label: 'Website', type: 'url' },
{ key: 'phone', label: 'Phone', type: 'tel' },
{ key: 'email', label: 'Email', type: 'email' },
{ key: 'contact', label: 'Other ways to reach you' },
{ key: 'address', label: 'Address' },
{ key: 'city', label: 'Town or city' },
{ key: 'serviceArea', label: 'Service area' },
{ key: 'hours', label: 'Hours' },
{ key: 'license', label: 'License or qualifications' },
{ key: 'ownerName', label: 'Your name' },
{ key: 'ownerTitle', label: 'Your title' },
{ key: 'offerName', label: 'Offer name' },
{ key: 'offerPrice', label: 'Offer price' },
{ key: 'guarantee', label: 'Guarantee' },
{ key: 'cta', label: 'Primary call to action' },
{ key: 'landingUrl', label: 'Landing page', type: 'url' },
{ key: 'bookingUrl', label: 'Appointment or booking page', type: 'url' },
{ key: 'social', label: 'Social profiles', type: 'links' },
{ key: 'logo', label: 'Logo', type: 'path' },
{ key: 'photo', label: 'Photo of you', type: 'path' }
];
const OWNER_KEYS = ['audience', 'know', 'target', 'websites', 'offer', 'obstacle', 'desire'];
const PERSPECTIVE_AREAS = ['av', 'bj'];
const VERDICTS = {
competitors: { confirm: 'Competitors confirm it', contradict: 'Competitors contradict it', mixed: 'Mixed', silent: 'Competitors are silent' },
owner: { match: 'Your view matches', partial: 'Your view partly matches', miss: 'Your view misses', 'not-said': 'You did not say' }
};
const LIKELIHOODS = ['high', 'medium', 'low'];
const AVATAR_SECTIONS = [
{ heading: 'Demographics', type: 'fields', labels: ['Age', 'Gender', 'Household', 'Education', 'Role'] },
{ heading: 'Geographics', type: 'fields', labels: ['Where', 'Setting', 'Local factors'] },
{ heading: 'Psychographics', type: 'fields', labels: ['Values', 'Beliefs', 'Fears', 'Identity', 'Confidence doing it alone'] },
{ heading: 'Personality (DISC)', type: 'list', tags: ['D', 'I', 'S', 'C'] },
{ heading: 'How they talk and decide', type: 'fields', labels: ['How they talk', 'How they decide'] },
{ heading: 'Financial picture', type: 'fields', labels: ['Gross', 'After payroll or tax', 'After bills', 'Typical budget for this purchase', 'How they pay'] },
{ heading: 'Money situation', type: 'list', tags: ['struggling', 'tight', 'comfortable', 'wealthy'] },
{ heading: 'Time situation', type: 'list', tags: ['buried', 'stretched', 'has room'] },
{ heading: 'Where the money sits', type: 'list', tags: ['cash', 'earmarked', 'credit card', '401k', 'HELOC', 'loan'] },
{ heading: 'Who else decides', type: 'list', tags: ['solo', 'spouse or partner', 'co-founder or business partner', 'exec team or board', 'finance controller'] },
{ heading: 'Likely objections', type: 'list', tags: ['Time', 'Finance', 'Decision power', 'Trust'] },
{ heading: 'Likely trust walls', type: 'list', tags: ['seller', 'company', 'product works', 'works for me', 'price or value', 'past burn', 'support', 'risk', 'self'] },
{ heading: 'A to B', type: 'fields', labels: ['A: where they are now', 'B: where they want to be', 'The gap as they say it', 'The gap as it really is'] },
{ heading: 'Buying behaviour', type: 'fields', labels: ['How they research', 'Buying cycle', 'What triggers a purchase', 'What makes them walk away'] },
{ heading: 'Current alternatives they trust', type: 'list', minItems: 1 },
{ heading: 'Media and channels', type: 'fields', labels: ['Where they talk', 'What they read, watch or listen to', 'Who they trust for advice'] },
{ heading: 'Day in the life', type: 'steps', minItems: 3 },
{ heading: 'Industry avatar', type: 'fields', labels: ['Industry size', 'Typical revenue', 'Typical margins', 'Seasonality', 'Regulation and licensing', 'Tech adoption', 'Trends and threats', 'Typical team size', 'Buying cycle'],
household: { type: 'text' } }
];
const CREDIT = {
href: 'https://praxeic.com/',
text: "Made with Read Your Customers' Minds by Praxeic"
};
class Html {
static CONFIRM_LABEL = 'Confirm before publishing';
static CONFIRM_CLASS = 'confirm-before-publishing';
static CONFIRM_MARKER = /\[Confirm before publishing:([^\]]+)\]/g;
static esc(value) {
return String(value == null ? '' : value)
.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
static safeUrl(value) {
const url = String(value || '').trim();
return /^https?:\/\//i.test(url) ? url : '';
}
static safeInputType(value) {
const allowed = ['text', 'email', 'tel', 'url', 'number', 'textarea'];
const v = String(value || 'text').toLowerCase().trim();
return allowed.includes(v) ? v : 'text';
}
static safeComment(value) {
return Html.esc(value).replace(/-{2,}/g, ' - ').replace(/^-|-$/g, '');
}
static slug(value) {
return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
static plural(n, word) {
return `${n} ${word}${n === 1 ? '' : 's'}`;
}
static hostOf(url) {
const m = /^https?:\/\/([^/?#]+)/i.exec(url || '');
return m ? m[1].replace(/^www\./, '') : '';
}
/** Turns escaped "[Confirm before publishing: ...]" markers into a visible highlighted span. */
static confirmMarkers(escaped) {
return String(escaped == null ? '' : escaped).replace(Html.CONFIRM_MARKER, (all, body) =>
`<span class="${Html.CONFIRM_CLASS}"><strong>${Html.CONFIRM_LABEL}:</strong> ${body.trim()}</span>`);
}
/** Escapes plain text, then renders confirm markers. */
static text(value) {
return Html.confirmMarkers(Html.esc(value));
}
static voiceLabel(voice) {
const v = String(voice || '').trim().toLowerCase();
if (!VOICES.includes(v)) return '';
const text = v === 'data' ? 'Public data' : `${v.charAt(0).toUpperCase()}${v.slice(1)} voice`;
return `<span class="voice voice-${v}">${text}</span>`;
}
static likelihood(value) {
const v = String(value || '').trim().toLowerCase();
if (!LIKELIHOODS.includes(v)) return '';
return `<span class="likelihood likelihood-${v}">Likely: ${v}</span>`;
}
static verdict(kind, value) {
const v = String(value || '').trim();
const label = VERDICTS[kind] && VERDICTS[kind][v];
return label ? `<span class="verdict verdict-${v}">${label}</span>` : '';
}
static badge(flag) {
const value = String(flag || '').trim();
if (!value) return '';
const cls = Html.slug(value);
return `<span class="badge badge-${Html.esc(cls)}">${Html.esc(value)}</span>`;
}
}
class BusinessInfo {
static FILLS = {
'company': 'name', 'your business': 'name', 'your business name': 'name', 'your name': 'ownerName', 'your title': 'ownerTitle',
'your city': 'city', 'your price': 'offerPrice', 'your guarantee': 'guarantee', 'your phone': 'phone', 'your email': 'email',
'your website': 'website', 'your hours': 'hours', 'your service area': 'serviceArea', 'your qualifications': 'license',
'your offer': 'offerName', 'your booking link': 'bookingUrl'
};
constructor(data) {
this.data = data && typeof data === 'object' && !Array.isArray(data) ? data : {};
}
/** Ready mode: a business.js with a name was saved, so the sales page carries no placeholders. */
ready() { return Boolean(this.get('name')); }
get(key) {
const v = this.data[key];
return typeof v === 'string' ? v.trim() : '';
}
social() {
return (Array.isArray(this.data.social) ? this.data.social : [])
.filter((s) => s && typeof s === 'object' && Html.safeUrl(s.url))
.map((s) => ({ label: String(s.label || Html.hostOf(s.url)).trim(), url: Html.safeUrl(s.url) }));
}
url(key) { return Html.safeUrl(this.get(key)); }
/** A local image path (no scheme, no leading slash, no ".."), or ''. */
path(key) {
const v = this.get(key);
return v && !/^[a-z][a-z0-9+.-]*:|^\/|(?:^|\/)\.\.(?:\/|$)/i.test(v) ? v : '';
}
tel() {
const digits = this.get('phone').replace(/[^0-9+]/g, '');
return digits.replace(/\D/g, '').length >= 3 ? `tel:${digits}` : '';
}
mailto() {
return /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(this.get('email')) ? `mailto:${this.get('email')}` : '';
}
/** Where every "YES!" button goes: the booking page, else the landing page, else the contact block. */
actionHref() { return this.url('bookingUrl') || this.url('landingUrl') || '#get-started'; }
hasChannel() { return Boolean(this.url('bookingUrl') || this.url('landingUrl') || this.tel() || this.mailto()); }
/** Fills known short placeholders, drops any left over, and tidies the spacing they leave behind. */
fill(text) {
const filled = String(text == null ? '' : text).replace(/\[([^\[\]]+)\]/g, (all, inner) => {
const key = BusinessInfo.FILLS[inner.trim().toLowerCase()];
return key ? this.get(key) : '';
});
return filled.replace(/[ \t]+([.,;:!?])/g, '$1').replace(/[ \t]{2,}/g, ' ').replace(/^[ \t,;:]+|[ \t,;]+$/gm, '').trim();
}
}
/** Validates and merges request-specific research areas without changing the core site registry. */
class SpecialRequests {
constructor(areas, pages) {
this.areas = areas;
this.pages = pages;
this.baseAreas = areas.slice();
this.basePages = pages.slice();
}
slug(value) {
const normalized = String(value == null ? '' : value).toLowerCase()
.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 24).replace(/-+$/g, '');
return normalized || 'request';
}
label(value) {
const words = String(value == null ? '' : value).replace(/[^\p{L}\p{N}'’&+\-]+/gu, ' ').trim().split(/\s+/).filter(Boolean);
if (!words.length) return 'Request';
const full = words.join(' ');
if (full.length <= 16) return full;
const limit = 15;
let short = '';
for (const word of words) {
const next = short ? `${short} ${word}` : word;
if (next.length <= limit) short = next;
else {
if (!short) short = word.slice(0, limit);
break;
}
}
return `${short.replace(/\s+$/g, '')}…`;
}
groupsFor(entry, pageIds) {
const allowed = new Set(pageIds);
const grouped = new Set();
const groups = (Array.isArray(entry.groups) ? entry.groups : []).map((group) => {
const title = Array.isArray(group) ? group[0] : group && group.title;
const rawPages = Array.isArray(group) ? group[1] : group && group.pages;
const ids = (Array.isArray(rawPages) ? rawPages : String(rawPages || '').split(/\s+/))
.map((id) => String(id || '').trim()).filter((id) => allowed.has(id) && !grouped.has(id));
ids.forEach((id) => grouped.add(id));
return { title: String(title || ''), pages: ids };
}).filter((group) => group.pages.length);
const ungrouped = pageIds.filter((id) => !grouped.has(id));
if (ungrouped.length) groups.push({ title: groups.length ? 'More' : '', pages: ungrouped });
return groups;
}
register(entries) {
const ordered = (Array.isArray(entries) ? entries : []).map((entry, index) => ({ entry, index }))
.sort((a, b) => Number(a.entry && a.entry.order || 0) - Number(b.entry && b.entry.order || 0) || a.index - b.index);
const areas = this.baseAreas.slice();
const pages = this.basePages.slice();
const areaIds = new Set(areas.map((area) => area.id));
const pageIds = new Set(pages.map((page) => page.id));
const files = new Set(pages.map((page) => page.file));
const dataFiles = new Set(pages.map((page) => page.dataFile).filter(Boolean));
const slugs = new Set();
const requests = [];
for (const { entry } of ordered) {
if (!entry || typeof entry !== 'object') continue;
const name = String(entry.name || '').trim() || 'Request';
const order = Number(entry.order);
const slug = this.slug(entry.slug || name);
const areaId = `rq-${slug}`;
const rawPages = Array.isArray(entry.pages) ? entry.pages : [];
const nextPageIds = rawPages.map((page) => page && String(page.id || '')).filter(Boolean);
if (!Number.isInteger(order) || order < 1 || rawPages.length < 3 || rawPages.length > 7
|| slugs.has(slug) || areaIds.has(areaId) || nextPageIds.length !== rawPages.length) continue;
const localIds = new Set();
const localFiles = new Set();
const localDataFiles = new Set();
const cleanPages = [];
let invalid = false;
for (const page of rawPages) {
const id = String(page.id || '');
const file = String(page.file || '');
const dataFile = String(page.dataFile || '');
const pagePrefix = `rq-${slug}-`;
if (!id.startsWith(pagePrefix) || !/^\d{2}$/.test(id.slice(pagePrefix.length))
|| !new RegExp(`^${pagePrefix}[0-9]{2}-[a-z0-9-]+\\.html$`).test(file)
|| dataFile !== `data/${id}.js` || pageIds.has(id) || files.has(file) || dataFiles.has(dataFile)
|| localIds.has(id) || localFiles.has(file) || localDataFiles.has(dataFile)) {
invalid = true;
break;
}
localIds.add(id);
localFiles.add(file);
localDataFiles.add(dataFile);
cleanPages.push({ id, area: areaId, file, dataFile, title: String(page.title || id), question: String(page.question || '') });
}
if (invalid) continue;
const groups = this.groupsFor(entry, nextPageIds);
const title = this.label(entry.label || name);
const area = { id: areaId, title, titleText: name, special: true, groups, pages: groups.flatMap((group) => group.pages) };
if (!area.pages.length || area.pages.length !== cleanPages.length) continue;
areas.splice(areas.findIndex((item) => item.id === 'research') + 1 + requests.length, 0, area);
pages.push(...cleanPages);
areaIds.add(areaId);
cleanPages.forEach((page) => { pageIds.add(page.id); files.add(page.file); dataFiles.add(page.dataFile); });
slugs.add(slug);
requests.push({ slug, name, label: title, order, built: String(entry.built || ''), areaId, pages: cleanPages });
}
this.areas.splice(0, this.areas.length, ...areas);
this.pages.splice(0, this.pages.length, ...pages);
this.entries = requests;
return requests;
}
}
class MapStore {
constructor() {
this.overviewData = {};
this.marketingData = {};
this.ownerData = {};
this.businessData = {};
this.pages = {};
this.specialRequests = new SpecialRequests(AREAS, PAGES);
}
business(data) {
this.businessData = data && typeof data === 'object' ? data : {};
}
businessInfo() {
return new BusinessInfo(this.businessData);
}
owner(data) {
this.ownerData = data && typeof data === 'object' ? data : {};
}
ownerAnswer(key) {
const list = Array.isArray(this.ownerData.answers) ? this.ownerData.answers : [];
return list.find((a) => a && a.key === String(key)) || null;
}
overview(data) {
this.overviewData = data && typeof data === 'object' ? data : {};
}
marketing(data) {
this.marketingData = data && typeof data === 'object' ? data : {};
}
requests(data) {
this.specialRequests.register(data);
}
page(data) {
if (data && data.id) this.pages[String(data.id)] = data;
}
getPage(id) {
return this.pages[String(id)] || null;
}
pageMeta(id) {
return PAGES.find((p) => p.id === String(id)) || null;
}
areaMeta(areaId) {
return AREAS.find((a) => a.special && a.id === String(areaId)) || DATA_AREAS.find((a) => a.id === String(areaId)) || TOP_AREAS.find((a) => a.id === String(areaId)) || null;
}
commandFor(areaId) {
return (areaId === 'av' || areaId === 'bj' || areaId === 'ca' || String(areaId || '').startsWith('rq-')) ? '/marketing-research' : '/marketing';
}
ownQuotes(pageId) {
const data = this.getPage(pageId);
if (!data || !Array.isArray(data.quotes)) return [];
return data.quotes
.filter((q) => q && typeof q === 'object')
.map((q) => Object.assign({ pageId: String(pageId) }, q));
}
allQuotes() {
let out = [];
for (const p of PAGES) {
if (p.area) out = out.concat(this.ownQuotes(p.id));
}
return out;
}
parseRef(ref, defaultPageId) {
const raw = String(ref || '').trim();
if (!raw) return null;
const parts = raw.split(/\s+/);
if (parts.length >= 2) {
return { pageId: parts[0], qid: parts[1] };
}
if (defaultPageId) {
return { pageId: String(defaultPageId), qid: parts[0] };
}
return null;
}
resolveQuote(ref, defaultPageId) {
const parsed = this.parseRef(ref, defaultPageId);
if (!parsed) return null;
const pageData = this.getPage(parsed.pageId);
if (!pageData || !Array.isArray(pageData.quotes)) return null;
const quote = pageData.quotes.find((q) => q && String(q.id) === parsed.qid);
if (!quote) return null;
const meta = this.pageMeta(parsed.pageId);
return {
pageId: parsed.pageId,
pageFile: meta ? meta.file : '',
pageTitle: meta ? meta.title : parsed.pageId,
quote: Object.assign({ pageId: parsed.pageId }, quote)
};
}
answerMap() {
const map = {};
const list = Array.isArray(this.marketingData.answers) ? this.marketingData.answers : [];
for (const item of list) {
if (item && item.key != null) map[String(item.key)] = item;
}
return map;
}
areaSummary(areaId) {
const oAreas = (this.overviewData && this.overviewData.areas) || {};
const mAreas = (this.marketingData && this.marketingData.areas) || {};
return oAreas[areaId] || mAreas[areaId] || '';
}
speakers(quotes) {
return new Set((quotes || []).map((q) => (q.author || q.url || q.id || '').toLowerCase())).size;
}
}
class TextRenderer {
constructor(store) {
this.store = store;
this.pageById = {};
for (const p of PAGES) {
if (p.area) this.pageById[p.id] = p;
}
}
/** Escapes plain text and turns cross-page (bj-05 Q01) references into links. */
inline(text) {
return Html.text(text).replace(/\b((?:av|bj|ca|of|mc)-[a-z0-9-]+|rq-[a-z0-9-]+-\d{2})\s+(Q\d{1,3})\b/g, (all, pageId, qid) => {
const page = this.pageById[pageId];
return page ? `<a class="ref" href="${page.file}#${Html.esc(qid)}">${Html.esc(pageId)} ${Html.esc(qid)}</a>` : all;
});
}
paragraphs(text) {
return String(text || '').split(/\n\s*\n/).filter((p) => p.trim())
.map((p) => `<p>${this.inline(p).replace(/\n/g, '<br>')}</p>`).join('');
}
quoteRefPills(refs, currentPageId) {
const list = Array.isArray(refs) ? refs.filter((r) => String(r || '').trim()) : [];
if (!list.length) return '';
const pills = list.map((ref) => {
const parsed = this.store.parseRef(ref, currentPageId);
const page = parsed && this.pageById[parsed.pageId];
if (!parsed || !page) {
return `<span class="ref missing">${Html.esc(ref)}</span>`;
}
const label = `${parsed.pageId} ${parsed.qid}`;
return `<a class="ref" href="${page.file}#${Html.esc(parsed.qid)}">${Html.esc(label)}</a>`;
}).join('');
return `<div class="ref-list" aria-label="Cited quotes">${pills}</div>`;
}
}
class QuoteRenderer {
constructor(store) {
this.store = store;
}
card(q, options) {
const opts = options || {};
const text = String(q.text || '');
const hasOuterQuotes = /^\s*(?:"|“)[\s\S]*(?:"|”)\s*$/u.test(text);
const url = Html.safeUrl(q.url);
const meta = [q.platform, q.author, q.date, q.context].filter(Boolean).map(Html.esc).join(' · ');
const idAttr = opts.anchor ? ` id="${Html.esc(q.id)}"` : '';
const qidLabel = opts.fromPageId ? `${opts.fromPageId} ${q.id}` : q.id;
const originLink = opts.fromPageFile
? `<a class="quote-origin" href="${opts.fromPageFile}#${Html.esc(q.id)}">From ${Html.esc(opts.fromPageTitle || opts.fromPageId)}</a>`
: '';
const source = url
? `<a class="source" href="${Html.esc(url)}" target="_blank" rel="noopener noreferrer">Source: ${Html.esc(Html.hostOf(url))}</a>`
: '<span class="source missing">No source link</span>';
return `<article class="quote"${idAttr}>
<div class="quote-head"><span class="qid">${Html.esc(qidLabel)}</span>${Html.voiceLabel(q.voice)}${originLink}</div>
<blockquote${hasOuterQuotes ? ' class="has-outer-quotes"' : ''}>${Html.esc(text)}</blockquote>
${meta ? `<div class="quote-meta">${meta}</div>` : ''}
${source}
</article>`;
}
missingRefCard(ref) {
return `<article class="quote quote-missing">
<div class="quote-head"><span class="qid">${Html.esc(ref)}</span></div>
<p class="muted">Referenced quote not loaded yet.</p>
</article>`;
}
renderEvidence(pageId, data) {
const own = Array.isArray(data.quotes) ? data.quotes.filter((q) => q && typeof q === 'object') : [];
const refs = Array.isArray(data.quoteRefs) ? data.quoteRefs.filter((r) => String(r || '').trim()) : [];
const cards = [];
for (const q of own) {
cards.push(this.card(q, { anchor: true }));
}
for (const ref of refs) {
const resolved = this.store.resolveQuote(ref, pageId);
if (resolved) {
cards.push(this.card(resolved.quote, {
anchor: false,
fromPageId: resolved.pageId,
fromPageFile: resolved.pageFile,
fromPageTitle: resolved.pageTitle
}));
} else {
cards.push(this.missingRefCard(ref));
}
}
const sections = [];
if (cards.length) {
sections.push(`<section class="evidence-section" aria-labelledby="evidence-heading">
<div class="section-head"><h2 id="evidence-heading">The evidence</h2><span class="muted">${Html.plural(cards.length, 'quote')}</span></div>
${cards.join('\n')}
</section>`);
}
const answerKeys = Array.isArray(data.answerKeys) ? data.answerKeys.filter((k) => String(k || '').trim()) : [];
if (data.source === 'answers' || answerKeys.length > 0) {
sections.push(this.renderAnswers(answerKeys));
}
if (!sections.length) {
const emptyText = String(pageId || '').startsWith('rq-') ? 'Not enough evidence yet: no quotes are attached to this page.' : 'No quotes attached yet.';
sections.push(`<section class="card evidence-empty"><h2>The evidence</h2><p class="muted">${emptyText}</p></section>`);
}
return sections.join('\n');
}
renderAnswers(answerKeys) {
const map = this.store.answerMap();
if (!answerKeys.length) {
return `<section class="card answers-section" aria-labelledby="answers-heading">
<div class="section-head"><h2 id="answers-heading">From your answers</h2>${Html.badge('from your answers')}</div>
<p class="muted">Built from your interview answers.</p>
</section>`;
}
const rows = answerKeys.map((key) => {
const entry = map[String(key)];
const label = entry && entry.question ? entry.question : String(key);
const skipped = !entry || entry.skipped || !String(entry.answer || '').trim();
const value = skipped
? `<p class="muted">[Not answered yet]</p>`
: `<p>${Html.esc(entry.answer)}</p>`;
const flag = skipped ? Html.badge('unproven') : '';
return `<div class="field-row">
<div class="field-label"><span class="label">${Html.esc(label)}</span>${flag}</div>
<div class="field-value">${value}</div>
</div>`;
}).join('\n');
return `<section class="card answers-section" aria-labelledby="answers-heading">
<div class="section-head"><h2 id="answers-heading">From your answers</h2>${Html.badge('from your answers')}</div>
<div class="fields-list">${rows}</div>
</section>`;
}
}
class BlockRenderer {
constructor(store, text) {
this.store = store;
this.text = text;
}
renderAll(blocks, pageId) {
if (!Array.isArray(blocks) || !blocks.length) return '';
return blocks.map((b) => this.render(b, pageId)).filter(Boolean).join('\n');
}
render(block, pageId) {
if (!block || typeof block !== 'object') return '';
const map = {
text: () => this.textBlock(block),
fields: () => this.fieldsBlock(block, pageId),
list: () => this.listBlock(block, pageId),
cards: () => this.cardsBlock(block, pageId),
steps: () => this.stepsBlock(block, pageId),
table: () => this.tableBlock(block)
};
const fn = map[block.type];
return fn ? fn() : '';
}
heading(text, flag) {
const badge = Html.badge(flag);
if (text) return `<div class="section-head"><h2>${Html.esc(text)}</h2>${badge}</div>`;
return badge ? `<div class="section-head">${badge}</div>` : '';
}
textBlock(block) {
return `<section class="card block block-text">
${this.heading(block.heading, block.flag)}
<div class="block-body">${this.text.paragraphs(block.text || '')}</div>
</section>`;
}
fieldsBlock(block, pageId) {
const items = Array.isArray(block.items) ? block.items.filter((i) => i && typeof i === 'object') : [];
if (!items.length && !block.heading) return '';
const rows = items.map((item) => `<div class="field-row">
<div class="field-label"><span class="label">${Html.esc(item.label || '')}</span>${Html.badge(item.flag)}</div>
<div class="field-value">${this.text.paragraphs(item.text || '')}${this.text.quoteRefPills(item.quoteRefs, pageId)}</div>
</div>`).join('\n');
return `<section class="card block block-fields">
${this.heading(block.heading, block.flag)}
<div class="fields-list">${rows}</div>
</section>`;
}
listBlock(block, pageId) {
const items = Array.isArray(block.items) ? block.items : [];
if (!items.length && !block.heading) return '';
const rows = items.map((raw) => {
if (typeof raw === 'string') {
return `<li class="list-item"><div class="list-item-body"><p>${this.text.inline(raw)}</p></div></li>`;
}
if (!raw || typeof raw !== 'object') return '';
const tag = raw.tag ? `<span class="tag">${Html.esc(raw.tag)}</span>` : '';
const badge = Html.badge(raw.flag);
const likely = Html.likelihood(raw.likelihood);
const head = (tag || likely || badge) ? `<div class="list-item-head">${tag}${likely}${badge}</div>` : '';
return `<li class="list-item">
${head}
<div class="list-item-body">${this.text.paragraphs(raw.text || '')}</div>
${this.text.quoteRefPills(raw.quoteRefs, pageId)}
</li>`;
}).filter(Boolean).join('\n');
return `<section class="card block block-list">
${this.heading(block.heading, block.flag)}
<ul class="item-list">${rows}</ul>
</section>`;
}
cardsBlock(block, pageId) {
const items = Array.isArray(block.items) ? block.items.filter((i) => i && typeof i === 'object') : [];
if (!items.length && !block.heading) return '';
const cards = items.map((item) => {
const tag = item.tag ? `<span class="tag">${Html.esc(item.tag)}</span>` : '';
const badge = Html.badge(item.flag);
const links = (Array.isArray(item.links) ? item.links : []).map((l) => {
if (!l || typeof l !== 'object') return '';
const url = Html.safeUrl(l.url);
if (!url) return '';
const label = l.label || Html.hostOf(url) || url;
return `<a class="ext-link" href="${Html.esc(url)}" target="_blank" rel="noopener noreferrer">${Html.esc(label)}</a>`;
}).filter(Boolean).join('');
return `<article class="item-card">
<div class="item-card-head">${item.title ? `<h3>${Html.esc(item.title)}</h3>` : ''}<div class="item-card-tags">${tag}${badge}</div></div>
<div class="item-card-body">${this.text.paragraphs(item.body || '')}</div>
${item.meta ? `<div class="item-card-meta">${this.text.inline(item.meta)}</div>` : ''}
${links ? `<div class="item-card-links">${links}</div>` : ''}
${this.text.quoteRefPills(item.quoteRefs, pageId)}
</article>`;
}).join('\n');
return `<section class="block block-cards">
${this.heading(block.heading, block.flag)}
<div class="cards-grid">${cards}</div>
</section>`;
}
stepsBlock(block, pageId) {
const items = Array.isArray(block.items) ? block.items.filter((i) => i && typeof i === 'object') : [];
if (!items.length && !block.heading) return '';
const rows = items.map((item, idx) => {
const url = Html.safeUrl(item.url);
const link = url
? `<p class="step-link"><a class="ext-link" href="${Html.esc(url)}" target="_blank" rel="noopener noreferrer">${Html.esc(Html.hostOf(url) || url)}</a></p>`
: '';
return `<li class="step-item">
<div class="step-num" aria-hidden="true">${idx + 1}</div>
<div class="step-body">
<div class="step-head"><strong>${Html.esc(item.label || `Step ${idx + 1}`)}</strong>${Html.badge(item.flag)}</div>
${this.text.paragraphs(item.text || '')}
${link}
${this.text.quoteRefPills(item.quoteRefs, pageId)}
</div>
</li>`;
}).join('\n');
return `<section class="card block block-steps">
${this.heading(block.heading, block.flag)}
<ol class="step-list">${rows}</ol>
</section>`;
}
tableCell(value) {
const raw = String(value == null ? '' : value).trim();
const url = !/\s/.test(raw) ? Html.safeUrl(raw) : '';
if (url) {
return `<a class="ext-link" href="${Html.esc(url)}" target="_blank" rel="noopener noreferrer">${Html.esc(Html.hostOf(url) || url)}</a>`;
}
return this.text.inline(value);
}
tableBlock(block) {
const cols = Array.isArray(block.columns) ? block.columns : [];
const rows = Array.isArray(block.rows) ? block.rows : [];
if (!cols.length && !rows.length && !block.heading) return '';
const thead = cols.length
? `<thead><tr>${cols.map((c) => `<th>${Html.esc(c)}</th>`).join('')}</tr></thead>`
: '';
const tbody = rows.map((r) => {
const cells = Array.isArray(r) ? r : [r];
return `<tr>${cells.map((c) => `<td>${this.tableCell(c)}</td>`).join('')}</tr>`;
}).join('');
return `<section class="card block block-table">
${this.heading(block.heading, block.flag)}
<div class="table-wrap"><table class="data-table">${thead}<tbody>${tbody}</tbody></table></div>
</section>`;
}
}
class Layout {
constructor(store) {
this.store = store;
}
pagesForArea(areaId) {
const area = AREAS.find((item) => item.id === areaId);
return area ? area.pages.map((id) => PAGES.find((page) => page.id === id)).filter(Boolean) : [];
}
sitePages() {
return AREAS.flatMap((area) => this.pagesForArea(area.id));
}
title() {
const o = this.store.overviewData || {};
const m = this.store.marketingData || {};
if (o.audience && o.audience !== 'Your audience') return o.audience;
return m.business || m.audience || o.audience || o.business || 'Empathy map';
}
homeTitle() {
const name = this.store.businessInfo().get('name');
return name ? `${name} Audience` : 'Your Audience';
}
navAreaFor(pageId) {
const area = AREAS.find((item) => item.pages.includes(pageId));
return area ? area.id : AREAS[0].id;
}
areaLink(area, currentArea) {
const page = this.pagesForArea(area.id)[0];
if (!page) return '';
const active = area.id === currentArea;
const title = area.titleText ? ` title="${Html.esc(area.titleText)}"` : '';
return `<a href="${page.file}"${active ? ' class="active" aria-current="location"' : ''}${title}>${Html.esc(area.title)}</a>`;
}
topMenu(currentArea) {
const links = AREAS.map((area) => this.areaLink(area, currentArea)).join('');
return `<nav class="top-menu" aria-label="Site areas">${links}</nav>`;
}
header(pageId) {
const [text, href] = SITE_LINKS.header;
return `<header class="site-header"><div class="header-inner">
<a class="brand" href="index.html" aria-label="Overview"><span class="px-wordmark site-wordmark">praxe<span class="px-i">ı</span>c</span></a>
${this.topMenu(this.navAreaFor(pageId))}
<a class="header-cta" href="${href}" target="_blank" rel="noopener">${text}</a>
</div></header>`;
}
navLink(page, current) {
const cls = page.id === current ? ' class="active" aria-current="page"' : '';
return `<a href="${page.file}"${cls}>${Html.esc(page.title)}</a>`;
}
/** The desktop sidebar lists only this page's area; the mobile drawer adds all area links above it. */
nav(current) {
const currentAreaId = this.navAreaFor(current);
const currentArea = AREAS.find((area) => area.id === currentAreaId) || AREAS[0];
const areaLinks = AREAS.map((area) => `<li>${this.areaLink(area, currentAreaId)}</li>`).join('');
const links = (ids) => `<ul class="nav-links">${ids.map((id) => PAGES.find((p) => p.id === id)).filter(Boolean).map((p) => `<li>${this.navLink(p, current)}</li>`).join('')}</ul>`;
const pageLinks = (currentArea.groups || [{ title: '', pages: currentArea.pages }]).map((g) => g.title
? `<details class="nav-group"${g.pages.includes(current) ? ' open' : ''}><summary>${Html.esc(g.title)}</summary>${links(g.pages)}</details>`
: links(g.pages)).join('');
return `<nav class="site-nav" id="site-nav" aria-label="Site navigation">
<div class="sidebar-head"><span class="sidebar-title">${Html.esc(currentArea.title)}</span><button type="button" class="nav-close" data-nav-close aria-label="Close menu">Close</button></div>
<section class="drawer-areas" aria-label="Site areas"><span class="nav-section-label">Areas</span><ul class="nav-links">${areaLinks}</ul></section>
<section class="drawer-pages" aria-label="${Html.esc(currentArea.title)} pages">${pageLinks}</section>
</nav>`;
}
/** Top bar shown only on narrow screens; its Menu button opens the sidebar as a drawer. */
menuBar() {
return `<div class="menu-bar"><button type="button" class="menu-toggle" aria-controls="site-nav" aria-expanded="false">Menu</button><span class="menu-title">${Html.esc(this.title())}</span></div>`;
}
pager(current) {
const pages = this.sitePages();
const i = pages.findIndex((p) => p.id === current);
if (i === -1) return '';
const prev = pages[i - 1];
const next = pages[i + 1];
const left = prev ? `<a href="${prev.file}">← ${Html.esc(prev.title)}</a>` : '<span></span>';
const right = next ? `<a href="${next.file}">${Html.esc(next.title)} →</a>` : '<span></span>';
return `<div class="pager">${left}${right}</div>`;
}
footer() {
return `<footer class="foot"><div class="wrap">
<span class="made"><span class="px-wordmark" aria-label="Praxeic">praxe<span class="px-i">ı</span>c</span> Made by Praxeic</span>
<a class="credit" href="${CREDIT.href}" target="_blank" rel="noopener">${Html.esc(CREDIT.text)}</a>
<nav class="foot-links" aria-label="Praxeic">${[[SITE_LINKS.offer.text, SITE_LINKS.offer.href], ...SITE_LINKS.footer].map((l) => `<a href="${l[1]}" target="_blank" rel="noopener">${Html.esc(l[0])}</a>`).join('')}</nav>
</div></footer>`;
}
}
class PageRenderer {
constructor(store, layout) {
this.store = store;
this.layout = layout;
this.text = new TextRenderer(store);
this.quotes = new QuoteRenderer(store);
this.blocks = new BlockRenderer(store, this.text);
}
render(id) {
const page = this.store.pageMeta(id);
if (page && page.placeholder) return this.placeholderPage(page);
if (page && page.summary) return this.summaryPage(page);
if (id === 'overview') return this.overview();
if (id === 'business') return this.businessPage();
return this.contentPage(id);
}
placeholderPage(page) {
const area = AREAS.find((item) => item.pages.includes(page.id)) || AREAS[0];
return `<section class="hero"><div class="kicker">${Html.esc(area.title)}</div><h1>${Html.esc(page.title)}</h1></section>
<section class="card placeholder-card"><p class="muted">${Html.esc(page.placeholderText || 'Coming in the next update')}</p></section>`;
}
summaryPage(page) {
const area = AREAS.find((item) => item.pages.includes(page.id)) || AREAS[0];
const links = area.pages.map((id) => PAGES.find((item) => item.id === id)).filter((item) => item && item.id !== page.id)
.map((item) => `<li><a href="${item.file}">${Html.esc(item.title)}</a></li>`).join('');
return `<section class="hero"><div class="kicker">${Html.esc(area.title)}</div><h1>${Html.esc(page.title)}</h1><p class="lead">${Html.esc(page.summary)}</p></section>
<section class="card"><div class="section-head"><h2>Website pages</h2></div><ul>${links}</ul></section>`;
}
/** One business fact as a field row: links for URLs, tel: and mailto:, plain text otherwise. */
businessValue(info, f) {
if (f.type === 'links') {
return info.social().map((s) => `<a href="${Html.esc(s.url)}" target="_blank" rel="noopener">${Html.esc(s.label)}</a>`).join(' · ');
}
const v = info.get(f.key);
if (!v) return '';
const href = f.type === 'url' ? info.url(f.key) : (f.type === 'tel' ? info.tel() : (f.type === 'email' ? info.mailto() : ''));
if (!href) return f.type === 'path' ? `<code>${Html.esc(v)}</code>` : Html.esc(v);
return `<a href="${Html.esc(href)}"${f.type === 'url' ? ' target="_blank" rel="noopener"' : ''}>${Html.esc(v)}</a>`;
}
/** The Business page: every field from data/business.js, labelled as the owner's statements. */
businessPage() {
const info = this.store.businessInfo();
const d = info.data;
const skipped = new Set(Array.isArray(d.skipped) ? d.skipped : []);
const page = this.store.pageMeta('business');
const hero = `<section class="hero">
<div class="kicker">Business${d.updated ? ` · Updated ${Html.esc(d.updated)}` : ''}</div>
<h1>${Html.esc(info.get('name') || page.title)}</h1>
<p class="page-question">${Html.esc(page.question)}</p>
</section>`;
if (!info.ready()) {
return `${hero}
<section class="card not-built"><p class="muted">Not built yet. Run <code>/marketing</code>: it saves your business details here from the owner interview and asks once for anything missing.</p></section>`;
}
const rows = BUSINESS_FIELDS.map((f) => {
const value = this.businessValue(info, f);
const shown = value || `<span class="muted">${skipped.has(f.key) ? 'Skipped' : 'Not given yet'}</span>`;
return `<div class="field-row"><div class="field-label"><span class="label">${Html.esc(f.label)}</span></div><div class="field-value">${shown}</div></div>`;
}).join('\n');
return `${hero}
<section class="card perspective-owner" id="business-details">
<div class="section-head"><h2>Your business details</h2><span class="badge badge-owner">Your statements, not evidence</span></div>
${d.note ? `<p class="muted">${Html.esc(d.note)}</p>` : ''}
<p>The sales page, the copy and the posts use these details as you gave them. Change a detail here (in <code>data/business.js</code>) and rebuild <code>landing.html</code> to update the sales page.</p>
<div class="fields-list">${rows}</div>
</section>`;
}
/** Copy pages: the contact details and call to action the copy uses, straight from data/business.js. */
businessStrip() {
const info = this.store.businessInfo();
if (!info.ready()) {
return '<section class="card business-strip"><p class="muted">No business details yet, so this copy may still hold placeholders. Run <code>/marketing</code> to add them on the <a href="business.html">Business</a> page.</p></section>';
}
const keys = ['cta', 'bookingUrl', 'landingUrl', 'phone', 'email', 'website'];
const rows = BUSINESS_FIELDS.filter((f) => keys.includes(f.key)).map((f) => {
const value = this.businessValue(info, f);
return value ? `<span><b>${Html.esc(f.label)}</b> ${value}</span>` : '';
}).filter(Boolean).join('');
return `<section class="card business-strip" aria-label="Business details used in this copy">
<div class="statement-meta"><span class="label">Your details in this copy</span><span class="badge badge-owner">Your statements</span></div>
<div class="stats">${rows || '<span class="muted">No contact details given</span>'}</div>
<p class="muted"><a href="business.html">Edit on the Business page →</a></p>
</section>`;
}
overview() {
const o = this.store.overviewData || {};
const m = this.store.marketingData || {};
const totalQuotes = this.store.allQuotes();
const contentPages = PAGES.filter((p) => p.area);
const builtCount = contentPages.filter((p) => Boolean(this.store.getPage(p.id))).length;
const business = o.business || m.business || '';
const industry = o.industry || m.industry || '';
const offer = o.offer || m.offer || '';
const audience = o.audience || m.audience || business || 'Empathy map';
const pills = [];
if (business) pills.push(`<span><b>Business</b> ${Html.esc(business)}</span>`);
if (industry) pills.push(`<span><b>Industry</b> ${Html.esc(industry)}</span>`);
if (offer) pills.push(`<span><b>Offer</b> ${Html.esc(offer)}</span>`);
pills.push(`<span><b>${builtCount}</b> of ${contentPages.length} pages built</span>`);
if (totalQuotes.length) {
pills.push(`<span><b>${totalQuotes.length}</b> ${totalQuotes.length === 1 ? 'quote' : 'quotes'}</span>`);
}
const avatarBlock = this.overviewAvatar();
const researchCount = DATA_AREAS.filter((area) => area.id === 'av' || area.id === 'bj' || area.id === 'ca').length;
const overviewAreas = DATA_AREAS.slice(0, researchCount).concat(AREAS.filter((area) => area.special), DATA_AREAS.slice(researchCount));
const areaBlocks = overviewAreas.map((area) => {
const areaPages = PAGES.filter((p) => p.area === area.id);
const areaBuilt = areaPages.filter((p) => Boolean(this.store.getPage(p.id))).length;
const oneLiner = area.special ? `Special research request: ${area.titleText}` : this.store.areaSummary(area.id);
const cmd = this.store.commandFor(area.id);
const rows = areaPages.map((p) => {
const data = this.store.getPage(p.id);
const stmt = data && data.statement
? (typeof data.statement === 'string' ? { text: data.statement, flag: '' } : data.statement)
: null;
const summary = stmt && stmt.text
? `<span class="overview-stmt">${this.text.inline(stmt.text)}</span>${Html.badge(stmt.flag)}`
: `<span class="muted">Not built yet — run <code>${Html.esc(cmd)}</code></span>`;
return `<li class="overview-row"><a class="overview-page-link" href="${p.file}">${Html.esc(p.title)}</a><div class="overview-page-summary">${summary}</div></li>`;
}).join('\n');
return `<section class="card overview-area" id="area-${Html.esc(area.id)}">
<div class="section-head"><h2>${Html.esc(area.title)}</h2><span class="muted">${areaBuilt} of ${areaPages.length} built</span></div>
${oneLiner ? `<p class="area-summary">${this.text.inline(oneLiner)}</p>` : ''}
<ul class="overview-list">${rows}</ul>
</section>`;
}).join('\n');
const method = o.method
? `<section class="card"><h2>Method</h2>${this.text.paragraphs(o.method)}</section>`
: '';
const gaps = Array.isArray(o.gaps) && o.gaps.length
? `<section class="card honesty"><h2>Gaps and honesty notes</h2><ul class="notes-list">${o.gaps.map((g) => `<li>${this.text.inline(g)}</li>`).join('')}</ul></section>`
: '';
return `<section class="hero">
<div class="kicker">Overview</div>
<h1>${Html.esc(this.layout.homeTitle())}</h1>
<p class="page-question">${Html.esc(audience)}</p>
${o.intro ? `<p class="lead">${this.text.inline(o.intro)}</p>` : ''}
<div class="stats">${pills.join('')}</div>
</section>
${avatarBlock}
${areaBlocks}
${method}
${gaps}`;
}
/** Overview card for the Customer avatar: its main statement and a link, or how to build it. */
overviewAvatar() {
return PAGES.filter((p) => TOP_AREAS.some((a) => a.id === p.area)).map((p) => {
const data = this.store.getPage(p.id);
const stmt = data && data.statement && typeof data.statement === 'object' ? data.statement : null;
const body = stmt && stmt.text
? `<p class="area-summary"><span class="overview-stmt">${this.text.inline(stmt.text)}</span> ${Html.badge(stmt.flag)}</p>
<a class="action-btn" href="${p.file}">Open the ${Html.esc(p.title.toLowerCase())} →</a>`
: `<p class="muted">Not built yet — run <code>${Html.esc(this.store.commandFor(p.area))}</code></p>`;
return `<section class="card overview-area overview-avatar" id="area-${Html.esc(p.area)}">
<div class="section-head"><h2><a href="${p.file}">${Html.esc(p.title)}</a></h2><span class="muted">${Html.esc(p.question)}</span></div>
${body}
</section>`;
}).join('\n');
}
avatarAnchor(heading) {
return `av-${Html.slug(heading)}`;
}
avatarBody(data, pageId) {
const blocks = Array.isArray(data.blocks) ? data.blocks.filter((b) => b && typeof b === 'object') : [];
const type = String(data.audienceType || '').trim().toLowerCase();
const typeLabel = type === 'household' ? 'Audience: households' : (type === 'business' ? 'Audience: businesses' : '');
const glance = AVATAR_SECTIONS.filter((sec) => sec.tags).map((sec) => {
const block = blocks.find((b) => b.type === sec.type && b.heading === sec.heading);
const items = block && Array.isArray(block.items) ? block.items.filter((i) => i && typeof i === 'object') : [];
const likely = items.filter((i) => String(i.likelihood || '').toLowerCase() === 'high');
if (!likely.length) return '';
return `<div class="field-row">
<div class="field-label"><a class="label" href="#${this.avatarAnchor(sec.heading)}">${Html.esc(sec.heading)}</a></div>
<div class="field-value glance-tags">${likely.map((i) => `<span class="tag">${Html.esc(i.tag || '')}</span>`).join('')}</div>
</div>`;
}).filter(Boolean).join('\n');
const glanceHtml = glance
? `<section class="card avatar-glance" aria-labelledby="glance-heading">
<div class="section-head"><h2 id="glance-heading">Most likely, at a glance</h2>${typeLabel ? `<span class="tag">${Html.esc(typeLabel)}</span>` : ''}</div>
<div class="fields-list">${glance}</div>
</section>`
: '';
const links = blocks.filter((b) => b.heading).map((b) => `<a href="#${this.avatarAnchor(b.heading)}">${Html.esc(b.heading)}</a>`).join('');
const toc = links
? `<section class="avatar-toc" aria-label="On this page"><span class="label">On this page</span><div class="avatar-toc-links">${links}</div></section>`
: '';
const sections = blocks.map((b) => {
const html = this.blocks.render(b, pageId);
if (!html) return '';
return b.heading ? `<div class="avatar-section" id="${this.avatarAnchor(b.heading)}">${html}</div>` : html;
}).filter(Boolean).join('\n');
return `${glanceHtml}\n${toc}\n${sections}`;
}
contentPage(id) {
const page = this.store.pageMeta(id);
if (!page) {
return '<section class="card not-built"><h1>Page not found</h1><p class="muted">This page is not part of the site map.</p></section>';
}
const area = this.store.areaMeta(page.area);
const data = this.store.getPage(page.id);
const cmd = this.store.commandFor(page.area);
const kickerParts = [area ? area.title : ''];
if (data && data.built) kickerParts.push(`Built ${data.built}`);
const kicker = kickerParts.filter(Boolean).join(' · ');
if (!data) {
return `<section class="hero">
<div class="kicker">${Html.esc(kicker)}</div>
<h1>${Html.esc(page.title)}</h1>
<p class="page-question">${Html.esc(page.question)}</p>
</section>
<section class="card not-built">
<p class="muted">Not built yet. Run <code>${Html.esc(cmd)}</code> to build this page.</p>
</section>`;
}
const stmtObj = typeof data.statement === 'string'
? { text: data.statement, flag: '' }
: (data.statement && typeof data.statement === 'object' ? data.statement : { text: '', flag: '' });
const landingBar = page.id === 'mc-landing'
? `<section class="card export-bar">
<div><div class="label">Standalone sales page</div><p>Publishable single-column sales letter with inline styles, zero scripts, and zero external requests.</p></div>
<a class="action-btn" href="landing.html">Open landing.html →</a>
</section>`
: '';
const exploreHtml = this.exploreSection(data.explore, page.id);
const notesHtml = this.notesSection(data.notes);
const social = page.area === 'social' ? new SocialRenderer(this.store, this.text) : null;
const email = page.area === 'email' ? new EmailRenderer(this.text) : null;
const head = `<section class="hero">
<div class="kicker">${Html.esc(kicker)}</div>
<h1>${Html.esc(page.title)}</h1>
<p class="page-question">${Html.esc(page.question)}</p>
</section>
${page.id === 'sm-tracker' ? social.notice() : ''}
<section class="main-statement" aria-label="Main statement">
<div class="statement-meta"><span class="label">Main statement</span>${Html.badge(stmtObj.flag)}${data.source === 'method' ? '<span class="badge badge-method">The method, not evidence</span>' : ''}</div>
<p class="statement-text">${this.text.inline(stmtObj.text || '')}</p>
</section>`;
if (page.area === 'av') {
return `${head}
${this.perspectives(data, page.id, `${this.avatarBody(data, page.id)}
${this.quotes.renderEvidence(page.id, data)}`)}
${exploreHtml}
${notesHtml}`;
}
if (PERSPECTIVE_AREAS.includes(page.area)) {
return `${head}
${this.perspectives(data, page.id, `${this.quotes.renderEvidence(page.id, data)}
${this.blocks.renderAll(data.blocks, page.id)}`)}
${exploreHtml}
${notesHtml}`;
}
return `${head}
${page.id === 'sm-strategy' ? social.cover(data.plan || {}) : ''}
${page.area === 'copy' ? this.businessStrip() : ''}
${this.quotes.renderEvidence(page.id, data)}
${landingBar}
${page.id === 'mc-landing' ? this.landingChecklist(data.landing) : ''}
${page.id === 'mc-landing' ? this.landingTraceability(data.landing, page.id) : ''}
${this.blocks.renderAll(data.blocks, page.id)}
${page.id === 'mc-posts' ? this.postsSection(data.posts, page.id) : ''}
${social ? social.render(page.id, data) : ''}
${email ? email.render(page.id, data) : ''}
${exploreHtml}
${notesHtml}`;
}
perspectives(data, pageId, audienceHtml) {
if (!data.ownerView && !data.competitorView && !data.confirmation) return audienceHtml;
const notYet = (what) => `<p class="muted">Not added yet. Run <code>/marketing-research</code> to add ${what}.</p>`;
const ov = data.ownerView && typeof data.ownerView === 'object' ? data.ownerView : null;
const keys = ov && Array.isArray(ov.answerKeys) ? ov.answerKeys : [];
const answers = keys.map((k) => this.store.ownerAnswer(k)).filter(Boolean).map((a) => {
const said = a.skipped || !String(a.answer || '').trim() ? '<span class="muted">[Skipped]</span>' : Html.esc(a.answer);
return `<div class="field-row"><div class="field-label"><span class="label">${Html.esc(a.question || a.key)}</span></div><div class="field-value"><p>${said}</p></div></div>`;
}).join('');
const owner = ov
? `${this.text.paragraphs(ov.text)}${answers ? `<details class="owner-answers"><summary>Your interview answers</summary><div class="fields-list">${answers}</div></details>` : ''}`
: notYet('the owner interview');
const cv = data.competitorView && typeof data.competitorView === 'object' ? data.competitorView : null;
const cards = (cv && Array.isArray(cv.quoteRefs) ? cv.quoteRefs : []).map((ref) => {
const hit = this.store.resolveQuote(ref, pageId);
return hit
? this.quotes.card(hit.quote, { fromPageId: hit.pageId, fromPageFile: hit.pageFile, fromPageTitle: hit.pageTitle })
: this.quotes.missingRefCard(ref);
});
const comp = cv ? `<p>${this.text.inline(cv.text)}</p>${Html.badge(cv.flag)}${cards.join('\n')}` : notYet('competitor research');
const c = data.confirmation && typeof data.confirmation === 'object' ? data.confirmation : {};
const row = (kind, title) => {
const v = c[kind] && typeof c[kind] === 'object' ? c[kind] : {};
return `<div class="field-row"><div class="field-label"><span class="label">${title}</span>${Html.verdict(kind, v.verdict)}</div><div class="field-value"><p>${this.text.inline(v.text || '')}</p></div></div>`;
};
return `<section class="card perspective perspective-owner" id="what-you-said">
<div class="section-head"><h2>1 · What you said</h2><span class="badge badge-owner">Your view, not evidence</span></div>
${owner}
</section>
<section class="perspective perspective-audience" id="what-your-audience-says">
<div class="section-head"><h2>2 · What your audience says</h2><span class="muted">Their own words</span></div>
${audienceHtml}
</section>
<section class="card perspective perspective-competitors" id="what-your-competitors-say">
<div class="section-head"><h2>3 · What your competitors say</h2><span class="muted">${Html.plural(cards.length, 'competitor quote')}</span></div>
${comp}
</section>
<section class="card confirmation-read" id="confirmation-read">
<div class="section-head"><h2>Confirmation read</h2><span class="muted">The gaps are the insight</span></div>
<div class="fields-list">${row('competitors', 'Competitors vs your audience')}${row('owner', 'Your view vs your audience')}</div>
</section>`;
}
postsSection(posts, pageId) {
const list = Array.isArray(posts) ? posts.filter((p) => p && typeof p === 'object') : [];
if (!list.length) return '';
const cards = list.map((post) => {
const format = POST_FORMATS.find((f) => f.id === post.format);
const outline = Array.isArray(post.outline) && post.outline.length
? `<details class="post-outline"><summary>Outline</summary><ol>${post.outline.map((o, i) => `<li><span class="muted">${Html.esc(format && format.outline ? format.outline[i] || '' : '')}</span> ${this.text.inline(o)}</li>`).join('')}</ol></details>`
: '';
const parts = (Array.isArray(post.parts) ? post.parts : []).map((part) => String(part && part.text || '')).join('\n\n');
const lines = parts.split('\n').map((line) => (line.trim() ? `<p>${this.text.inline(line)}</p>` : '')).join('');
return `<article class="card post-card">
<div class="section-head"><h3>${Html.esc(post.title || '')}</h3>${format ? `<span class="badge badge-format">${Html.esc(format.title)}</span>` : ''}${Html.badge(post.flag)}</div>
${outline}
<div class="post-text">${lines}</div>
${this.text.quoteRefPills(post.quoteRefs, pageId)}
</article>`;
}).join('\n');
return `<section class="posts-section" aria-labelledby="posts-heading"><h2 id="posts-heading" class="section-title">The posts</h2>
${cards}
</section>`;
}
/** One short "Before you publish" checklist on copy-landing.html (never printed on landing.html). */
landingChecklist(landing) {
if (!landing || typeof landing !== 'object') return '';
const items = (Array.isArray(landing.beforePublish) ? landing.beforePublish : [])
.map((x) => String(x || '').trim()).filter(Boolean);
const connect = String(landing.connectNote || '').trim();
if (connect && !items.some((i) => i.includes(connect))) items.push(connect);
if (!items.length) return '';
const rows = items.map((item) => `<li>${this.text.inline(item)}</li>`).join('\n');
return `<section class="card honesty before-publish-checklist" aria-labelledby="before-publish-heading">
<div class="section-head"><h2 id="before-publish-heading">Before you publish</h2><span class="muted">Checklist for landing.html</span></div>
<ul class="notes-list">${rows}</ul>
</section>`;
}
landingTraceability(landing, pageId) {
if (!landing || typeof landing !== 'object') return '';
const rows = [];
const add = (label, text, refs) => {
const cleanText = String(text || '').trim();
const cleanRefs = Array.isArray(refs) ? refs.filter((r) => String(r || '').trim()) : [];
if (!cleanText) return;
const backing = cleanRefs.length
? this.text.quoteRefPills(cleanRefs, pageId)
: `<div class="ref-list"><span class="badge badge-unproven">No buyer quote: your claim, confirm it</span></div>`;
rows.push(`<li class="list-item">
<div class="list-item-head"><span class="tag">${Html.esc(label)}</span></div>
<div class="list-item-body"><p>${Html.esc(cleanText)}</p></div>
${backing}
</li>`);
};
const addParagraphs = (label, section) => {
if (!section || typeof section !== 'object') return;
const list = Array.isArray(section.paragraphs) ? section.paragraphs : [];
list.forEach((p, idx) => {
if (typeof p === 'string') add(`${label} · Paragraph ${idx + 1}`, p, []);
else if (p && typeof p === 'object') add(`${label} · Paragraph ${idx + 1}`, p.text, p.quoteRefs);
});
};
addParagraphs('Opening', landing.opener);
if (landing.opener && Array.isArray(landing.opener.pullQuotes)) {
landing.opener.pullQuotes.forEach((pq, idx) => {
if (pq && typeof pq === 'object') {
if (pq.intro) add(`Pull-quote ${idx + 1} intro`, pq.intro, pq.introRefs || []);
if (pq.text) add(`Pull-quote ${idx + 1}`, pq.text, pq.quoteRef ? [pq.quoteRef] : []);
}
});
}
addParagraphs('Cost of inaction', landing.cost);
addParagraphs('Why usual fixes miss', landing.marketGap);
addParagraphs('A better way', landing.betterWay);
if (landing.betterWay && Array.isArray(landing.betterWay.imagine)) {
landing.betterWay.imagine.forEach((im, idx) => {
if (typeof im === 'string') add(`Imagine ${idx + 1}`, im, []);
else if (im && typeof im === 'object') add(`Imagine ${idx + 1}`, im.text, im.quoteRefs);
});
}
addParagraphs('Clarity', landing.clarity);
if (Array.isArray(landing.benefits)) {
landing.benefits.forEach((b, idx) => {
if (b && typeof b === 'object') {
const line = b.aside ? `${b.text || ''} (${b.aside})` : (b.text || '');
add(`Benefit ${idx + 1}`, line, b.quoteRefs);
}
});
}
if (landing.features && Array.isArray(landing.features.items)) {
landing.features.items.forEach((f, idx) => {
if (f && typeof f === 'object') add(`Feature ${idx + 1}`, `${f.name || ''}: ${f.description || ''}`, f.quoteRefs);
});
}
if (landing.plan && Array.isArray(landing.plan.steps)) {
landing.plan.steps.forEach((s, idx) => {
if (typeof s === 'string') add(`Step ${idx + 1}`, s, []);
else if (s && typeof s === 'object') add(`Step ${idx + 1}`, s.text, s.quoteRefs);
});
}
addParagraphs('Guarantee', landing.guarantee);
addParagraphs('Why now', landing.urgency);
if (Array.isArray(landing.faq)) {
landing.faq.forEach((item, idx) => {
if (item && typeof item === 'object') add(`FAQ ${idx + 1}`, `${item.question || ''} ${item.answer || ''}`.trim(), item.quoteRefs);
});
}
addParagraphs('Closing letter', landing.letter);
if (!rows.length) return '';
return `<section class="card block block-list copy-traceability" aria-labelledby="traceability-heading">
<div class="section-head"><h2 id="traceability-heading">Paragraph-to-quote traceability</h2><span class="muted">Off-page citations for landing.html</span></div>
<ul class="item-list">${rows.join('\n')}</ul>
</section>`;
}
exploreSection(explore, pageId) {
const items = Array.isArray(explore) ? explore.filter(Boolean) : [];
if (!items.length) return '';
const rows = items.map((raw) => {
if (typeof raw === 'string') {
return `<li><p>${this.text.inline(raw)}</p></li>`;
}
return `<li><p>${this.text.inline(raw.text || '')}</p>${this.text.quoteRefPills(raw.quoteRefs, pageId)}</li>`;
}).join('\n');
return `<section class="card explore-section" aria-labelledby="explore-heading">
<div class="section-head"><h2 id="explore-heading">Worth exploring</h2><span class="badge badge-exploratory">Exploratory: not proven yet</span></div>
<ul class="explore-list">${rows}</ul>
</section>`;
}
notesSection(notes) {
const list = Array.isArray(notes) ? notes.filter((n) => String(n || '').trim()) : [];
if (!list.length) return '';
return `<section class="card honesty notes-section">
<h2>Notes</h2>
<ul class="notes-list">${list.map((n) => `<li>${this.text.inline(n)}</li>`).join('')}</ul>
</section>`;
}
}
class LandingPage {
static CSS = `
:root{--ink:#0c1015;--ink-2:#334155;--muted:#64748b;--paper:#ffffff;--bg:#f8f9fa;--line:#e2e5e9;--lime:#ccf541;--lime-soft:#f3fccf;--font:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;--display:"Archivo","Helvetica Neue",Arial,system-ui,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font:18px/1.7 var(--font);overflow-x:clip}
.letter-wrap{max-width:680px;margin:0 auto;padding:56px 22px 72px}
a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--lime);text-decoration-thickness:3px;text-underline-offset:3px}
a:hover{background:var(--lime-soft)}
a:focus-visible,input:focus-visible,textarea:focus-visible,button:focus-visible{outline:3px solid var(--lime);outline-offset:2px}
.letter-head{margin:0 0 32px}
h1{font-family:var(--display);font-size:clamp(30px,5.5vw,46px);line-height:1.12;letter-spacing:-.03em;margin:0 0 16px;overflow-wrap:anywhere}
.subhead{font-size:20px;line-height:1.5;color:var(--ink-2);margin:0;overflow-wrap:anywhere}
h2{font-family:var(--display);font-size:clamp(22px,3.6vw,28px);line-height:1.25;letter-spacing:-.02em;margin:38px 0 14px;overflow-wrap:anywhere}
h3{font-size:18px;line-height:1.4;margin:0 0 6px;overflow-wrap:anywhere}
p{margin:0 0 18px;overflow-wrap:anywhere}
.beat{margin:0}
.pull-quote{margin:24px 0;padding:4px 0 4px 18px;border-left:3px solid var(--lime)}
.pull-quote blockquote{margin:0;font-size:19px;line-height:1.55;color:var(--ink)}
.pull-quote figcaption{margin:6px 0 0;font-size:14px;color:var(--muted)}
.placeholder{margin:24px 0;padding:10px 14px;border-left:3px dashed var(--line);color:var(--muted);font-size:14px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.offer-name,.offer-lead,.lead-in{font-family:var(--display);font-size:21px;line-height:1.3;margin:28px 0 10px;overflow-wrap:anywhere}
.offer-stack .offer-lead{margin-top:0}
.recap-items{font-size:16px;color:var(--ink-2);margin:0 0 14px}
.faq-q{font-size:18px;line-height:1.4;margin:0 0 6px;overflow-wrap:anywhere}
.tagline{font-size:20px;font-weight:600;color:var(--ink-2);margin-bottom:14px}
.perfect-for{margin-top:10px}
.imagine-line{margin:0 0 14px}
.benefits,.features{margin:10px 0 24px;padding-left:22px}
.benefits li,.features li{margin:0 0 12px}
.aside{color:var(--ink-2)}
.offer-stack{margin:34px 0;padding:24px 0;border-top:2px solid var(--ink);border-bottom:2px solid var(--ink)}
.offer-stack h2{margin-top:0}
.stack{width:100%;border-collapse:collapse;margin:10px 0 14px;font-size:16px}
.stack th,.stack td{text-align:left;padding:9px 0;border-bottom:1px solid var(--line);vertical-align:top}
.stack .price,.stack th:last-child{text-align:right;padding-left:14px;white-space:nowrap}
.stack-line{display:flex;justify-content:space-between;gap:12px;font-weight:600;margin:8px 0}
.stack-yours{font-size:20px;margin-top:12px}
.cta-row{margin:20px 0 0}
.btn{display:inline-block;background:var(--lime);color:var(--ink);text-decoration:none;font-weight:700;font-size:17px;padding:13px 26px;border-radius:999px;border:1px solid var(--ink);cursor:pointer}
.btn:hover{background:#bfe92f}
.plan-steps{list-style:none;margin:14px 0 24px;padding:0}
.plan-steps li{margin:0 0 14px;padding-left:0}
.faq-item{margin:22px 0;padding-top:16px;border-top:1px solid var(--line)}
.faq-item:first-of-type{border-top:0;padding-top:0}
.closing-letter{margin-top:38px;padding-top:26px;border-top:1px solid var(--line)}
.from-desk{font-size:15px;font-weight:700;color:var(--muted);margin-bottom:16px}
.signoff{margin-top:20px;font-weight:600}
#get-started{margin-top:24px}
form{display:grid;gap:14px;margin-top:12px}
.field{display:flex;flex-direction:column;gap:6px;font-size:15px;font-weight:600}
.field input,.field textarea{width:100%;font:inherit;font-weight:400;padding:11px 12px;border:1px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink)}
.brand-line{display:flex;align-items:center;gap:12px;font-weight:700;color:var(--ink-2);margin:0 0 18px}
.brand-line img{max-height:48px;width:auto}
.owner-photo{display:block;max-width:100%;height:auto;margin:24px 0;border-radius:10px}
.contact-list{list-style:none;margin:16px 0 0;padding:0;font-size:16px}
.contact-list li{margin:0 0 8px}
@media (max-width:640px){.letter-wrap{padding:36px 16px 56px}body{font-size:17px}.stack .price,.stack th:last-child{white-space:normal}}
`.trim();
constructor(store) {
this.store = store;
this.biz = typeof store.businessInfo === 'function' ? store.businessInfo() : new BusinessInfo({});
this.ready = this.biz.ready();
}
static KEEP = new Set(['beforePublish', 'connectNote', 'quoteRefs', 'quoteRef', 'introRefs']);
prepare(value, key) {
if (!this.ready || LandingPage.KEEP.has(key)) return value;
if (typeof value === 'string') return this.biz.fill(value);
if (Array.isArray(value)) return value.map((v) => this.prepare(v));
if (value && typeof value === 'object') {
const out = {};
for (const [k, v] of Object.entries(value)) out[k] = k === 'text' && 'quoteRef' in value ? v : this.prepare(v, k);
return out;
}
return value;
}
obj(value) {
return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}
list(value) {
return Array.isArray(value) ? value.filter((x) => x != null && x !== '') : [];
}
textOf(item) {
if (typeof item === 'string') return item;
if (item && typeof item === 'object' && typeof item.text === 'string') return item.text;
return '';
}
paragraphs(value, cls) {
const items = Array.isArray(value)
? value.map((p) => this.textOf(p))
: String(value || '').split(/\n\s*\n/);
const attr = cls ? ` class="${Html.esc(cls)}"` : '';
return items.filter((p) => String(p || '').trim())
.map((p) => `<p${attr}>${Html.esc(p).replace(/\n/g, '<br>')}</p>`).join('\n');
}
subhead(text) {
const h = String(text || '').trim();
return h ? `<h2>${Html.esc(h)}</h2>` : '';
}
placeholder(kind) {
if (this.ready) {
const img = kind === 'IMAGE' ? (this.biz.path('photo') || this.biz.path('logo')) : '';
return img ? `<img class="owner-photo" src="${Html.esc(img)}" alt="${Html.esc(this.biz.get('ownerName') || this.biz.get('name'))}">` : '';
}
return `<p class="placeholder" data-placeholder="${Html.esc(kind)}">[${Html.esc(kind)}]</p>`;
}
href() {
return this.ready ? this.biz.actionHref() : '#get-started';
}
beat(name, inner, extraClass) {
if (!String(inner || '').trim()) return '';
const cls = extraClass ? `beat ${extraClass}` : 'beat';
return `<div class="${cls}" data-beat="${Html.esc(name)}">
${inner}
</div>`;
}
openerBeat(opener) {
const o = this.obj(opener);
const paraItems = Array.isArray(o.paragraphs)
? o.paragraphs.map((p) => this.textOf(p)).filter((p) => String(p || '').trim())
: String(o.paragraphs || '').split(/\n\s*\n/).filter((p) => String(p || '').trim());
const renderPara = (p) => `<p>${Html.esc(p).replace(/\n/g, '<br>')}</p>`;
const pullQuotes = this.list(o.pullQuotes)
.map((pq) => (typeof pq === 'string' ? { text: pq } : this.obj(pq)))
.filter((pq) => this.textOf(pq).trim())
.map((pq) => {
const text = this.textOf(pq).trim();
const who = String(pq.who || '').trim();
const intro = String(pq.intro || '').trim();
const fig = `<figure class="pull-quote"><blockquote>${Html.esc(text)}</blockquote>${who ? `<figcaption>${Html.esc(who)}</figcaption>` : ''}</figure>`;
return intro ? `<p>${Html.esc(intro)}</p>\n${fig}` : fig;
})
.join('\n');
if (pullQuotes && paraItems.length >= 2) {
const before = paraItems.slice(0, -1).map(renderPara).join('\n');
const after = renderPara(paraItems[paraItems.length - 1]);
return this.beat('opener', [before, pullQuotes, after].filter(Boolean).join('\n'));
}
const body = paraItems.map(renderPara).join('\n');
return this.beat('opener', [body, pullQuotes].filter(Boolean).join('\n'));
}
proseBeat(name, section) {
const s = this.obj(section);
const body = this.paragraphs(s.paragraphs);
if (!body) return '';
return this.beat(name, [this.subhead(s.subhead), body].filter(Boolean).join('\n'));
}
betterWayBeat(betterWay) {
const b = this.obj(betterWay);
const body = this.paragraphs(b.paragraphs);
const imagine = this.paragraphs(b.imagine, 'imagine-line');
if (!body && !imagine) return '';
return this.beat('better-way', [this.subhead(b.subhead), body, imagine].filter(Boolean).join('\n'));
}
joinList(items) {
const clean = items.map((x) => Html.esc(x));
if (clean.length <= 1) return clean.join('');
if (clean.length === 2) return `${clean[0]} and ${clean[1]}`;
return `${clean.slice(0, -1).join(', ')}, and ${clean[clean.length - 1]}`;
}
clarityBeat(clarity) {
const c = this.obj(clarity);
const perfect = this.list(c.perfectFor).map((x) => String(x || '').trim()).filter(Boolean);
const perfectLine = perfect.length
? `<p class="perfect-for"><strong>Perfect for</strong> ${this.joinList(perfect)}.</p>`
: '';
const parts = [
c.name ? `<p class="offer-name"><strong>${Html.esc(c.name)}</strong></p>` : '',
c.tagline ? `<p class="tagline">${Html.esc(c.tagline)}</p>` : '',
this.paragraphs(c.paragraphs),
perfectLine
].filter(Boolean);
return this.beat('clarity', parts.join('\n'));
}
benefitsBeat(benefits) {
const items = this.list(benefits).map((b) => {
const v = typeof b === 'string' ? { text: b } : this.obj(b);
const text = String(v.text || '').trim();
if (!text) return '';
const aside = String(v.aside || '').trim();
return `<li>${Html.esc(text)}${aside ? ` <span class="aside">(${Html.esc(aside)})</span>` : ''}</li>`;
}).filter(Boolean).join('\n');
if (!items) return '';
return this.beat('benefits', `<p><strong>You&#39;ll be able to:</strong></p>\n<ul class="benefits">${items}</ul>`);
}
valueStackBeat(name, data, opts) {
const v = this.obj(data.valueStack);
const c = this.obj(data.clarity);
const cta = this.obj(data.cta);
const items = this.list(v.items).map((it) => (typeof it === 'string' ? { item: it } : this.obj(it)));
const btnLabel = String(cta.button || 'YES! I want my offer').trim();
const price = String(v.yourPrice || '').trim() || (this.ready ? this.biz.get('offerPrice') : '');
const priceLine = price ? `<p class="stack-line stack-yours"><span>Your price</span> <span>${Html.esc(price)}</span></p>` : '';
const button = `<p class="cta-row"><a class="btn" href="${Html.esc(this.href())}">${Html.esc(btnLabel)}</a></p>`;
let stackInner = '';
if (opts.full) {
const priced = !this.ready || items.some((row) => String(row.elsewhere || '').trim());
const rows = items.map((row) => `<tr><td>${Html.esc(row.item || '')}</td>${priced ? `<td class="price">${Html.esc(row.elsewhere || '')}</td>` : ''}</tr>`).join('\n');
stackInner = [
v.title ? `<p class="offer-lead"><strong>${Html.esc(v.title)}</strong></p>` : '',
rows ? `<table class="stack"><thead><tr><th scope="col">Included</th>${priced ? '<th scope="col">What others charge</th>' : ''}</tr></thead><tbody>${rows}</tbody></table>` : '',
v.elsewhereTotal ? `<p class="stack-line"><span>Total value</span> <span>${Html.esc(v.elsewhereTotal)}</span></p>` : '',
priceLine,
button
].filter(Boolean).join('\n');
} else if (opts.form) {
const lead = (this.ready && this.biz.get('cta')) || String(v.finalLead || '').trim() || (c.name ? `Start with ${c.name} below.` : 'Get started below.');
stackInner = [
`<p class="offer-lead"><strong>${Html.esc(lead)}</strong></p>`,
priceLine,
this.ready && this.biz.hasChannel() ? this.contactBlock(btnLabel) : this.formBlock(data, btnLabel)
].filter(Boolean).join('\n');
} else {
const lead = String(v.recapLead || '').trim() || (c.name ? `Ready for ${c.name}?` : 'Ready to get started?');
const summary = String(v.recapSummary || '').trim() || items.map((r) => String(r.item || '').trim()).filter(Boolean).join(' · ');
stackInner = [
`<p class="offer-lead"><strong>${Html.esc(lead)}</strong></p>`,
summary ? `<p class="recap-items">${Html.esc(summary)}</p>` : '',
priceLine,
button
].filter(Boolean).join('\n');
}
const boxClass = opts.full ? 'offer-stack' : 'offer-stack offer-recap';
const parts = [
opts.image ? this.placeholder('IMAGE') : '',
stackInner ? `<div class="${boxClass}">\n${stackInner}\n</div>` : ''
].filter(Boolean);
return this.beat(name, parts.join('\n'));
}
featuresBeat(features) {
const f = this.obj(features);
const mediaKind = f.mediaPlaceholder === 'IMAGE' ? 'IMAGE' : 'DEMONSTRATION VIDEO';
const items = this.list(f.items).map((it) => {
const row = typeof it === 'string' ? { name: it } : this.obj(it);
const name = String(row.name || '').trim();
const desc = String(row.description || '').trim();
if (!name && !desc) return '';
return `<li>${name ? `<strong>${Html.esc(name)}.</strong> ` : ''}${Html.esc(desc)}</li>`;
}).filter(Boolean).join('\n');
if (!items && !f.result) return '';
const parts = [
this.subhead(f.subhead),
this.placeholder(mediaKind),
items ? `<ul class="features">${items}</ul>` : '',
f.result ? `<p>${Html.esc(f.result)}</p>` : ''
].filter(Boolean);
return this.beat('features', parts.join('\n'));
}
planBeat(plan) {
const p = this.obj(plan);
const steps = this.list(p.steps).map((s) => this.textOf(s).trim()).filter(Boolean)
.map((text, idx) => `<li><strong>Step ${idx + 1}:</strong> ${Html.esc(text)}</li>`).join('\n');
if (!steps) return '';
const lead = String(p.subhead || '').trim() ? `<p class="lead-in"><strong>${Html.esc(p.subhead)}</strong></p>` : '';
return this.beat('plan', [lead, `<ol class="plan-steps">${steps}</ol>`].filter(Boolean).join('\n'));
}
faqBeat(faq) {
const items = this.list(faq).filter((o) => o && typeof o === 'object').map((o) => {
const q = String(o.question || '').trim();
const a = String(o.answer || '').trim();
if (!q && !a) return '';
return `<div class="faq-item">
<p class="faq-q"><strong>${Html.esc(q)}</strong></p>
<p>${Html.esc(a)}</p>
</div>`;
}).filter(Boolean).join('\n');
if (!items) return '';
return this.beat('faq', `<h2>Common questions</h2>\n${items}`);
}
letterBeat(letter) {
const l = this.obj(letter);
const body = this.paragraphs(l.paragraphs);
if (!body) return '';
const b = this.biz;
const name = this.ready ? (b.get('ownerName') || b.get('name')) : '';
const from = String(l.from || '').trim() || [name, b.get('city')].filter(Boolean).join(', ');
const signoff = String(l.signoff || '').trim() || [name, b.get('ownerTitle')].filter(Boolean).join(', ');
const parts = [
from ? `<p class="from-desk">From the desk of ${Html.esc(from)}</p>` : '',
body,
signoff ? `<p class="signoff">${Html.esc(signoff)}</p>` : ''
].filter(Boolean);
return this.beat('letter', parts.join('\n'), 'closing-letter');
}
contactBlock(btnLabel) {
const b = this.biz;
const shown = (u) => Html.esc(String(u).replace(/^https?:\/\//i, '').replace(/\/$/, ''));
const link = (href, text) => `<a href="${Html.esc(href)}">${text}</a>`;
const items = [
b.url('bookingUrl') ? `<li><strong>Book online</strong> ${link(b.url('bookingUrl'), shown(b.url('bookingUrl')))}</li>` : '',
b.url('landingUrl') && !b.url('bookingUrl') ? `<li><strong>Start here</strong> ${link(b.url('landingUrl'), shown(b.url('landingUrl')))}</li>` : '',
b.tel() ? `<li><strong>Call</strong> ${link(b.tel(), Html.esc(b.get('phone')))}</li>` : '',
b.mailto() ? `<li><strong>Email</strong> ${link(b.mailto(), Html.esc(b.get('email')))}</li>` : '',
b.get('contact') ? `<li>${Html.esc(b.get('contact'))}</li>` : '',
b.get('hours') ? `<li><strong>Hours</strong> ${Html.esc(b.get('hours'))}</li>` : '',
b.get('address') || b.get('serviceArea') ? `<li><strong>Where</strong> ${Html.esc([b.get('address'), b.get('serviceArea')].filter(Boolean).join(' · '))}</li>` : '',
b.url('website') ? `<li><strong>Website</strong> ${link(b.url('website'), shown(b.url('website')))}</li>` : '',
b.social().length ? `<li><strong>Follow</strong> ${b.social().map((s) => link(s.url, Html.esc(s.label))).join(' · ')}</li>` : ''
].filter(Boolean).join('\n');
const href = b.url('bookingUrl') || b.url('landingUrl') || b.tel() || b.mailto();
return `<div id="get-started">
<p class="cta-row"><a class="btn" href="${Html.esc(href)}">${Html.esc(btnLabel)}</a></p>
<ul class="contact-list">${items}</ul>
</div>`;
}
formBlock(data, fallbackBtn) {
const form = this.obj(data.form);
const fields = Array.isArray(form.fields) && form.fields.length ? form.fields : [
{ name: 'name', label: 'Your name', type: 'text' },
{ name: 'email', label: 'Email address', type: 'email' },
{ name: 'message', label: 'How can we help?', type: 'textarea' }
];
const inputs = fields.map((f, idx) => {
const id = `field-${idx + 1}`;
const name = Html.esc((f && f.name) || id);
const label = Html.esc((f && (f.label || f.name)) || 'Field');
const type = Html.safeInputType(f && f.type);
const ctrl = type === 'textarea'
? `<textarea id="${id}" name="${name}" rows="4"></textarea>`
: `<input id="${id}" name="${name}" type="${type}">`;
return `<label class="field" for="${id}"><span>${label}</span>${ctrl}</label>`;
}).join('\n');
const note = data.connectNote || 'Connect this form before publishing: set the form action attribute to your form handler or email tool.';
const btnText = String(form.button || fallbackBtn || 'YES! I want my offer').trim();
return `<div id="get-started">
<!-- HOW TO CONNECT THIS FORM: ${Html.safeComment(note)} -->
<form method="post">
${inputs}
<div class="cta-row"><button class="btn" type="submit">${Html.esc(btnText)}</button></div>
</form>
</div>`;
}
/** Ready mode: the owner's own guarantee from business.js when the copy left only a placeholder. */
guaranteeSection(guarantee) {
const g = this.obj(guarantee);
if (!this.ready || this.paragraphs(g.paragraphs) || !this.biz.get('guarantee')) return g;
return Object.assign({}, g, { paragraphs: [{ text: this.biz.get('guarantee') }] });
}
bodyFlow(data) {
return [
this.openerBeat(data.opener),
this.placeholder('TESTIMONIAL'),
this.proseBeat('cost', data.cost),
this.proseBeat('market-gap', data.marketGap),
this.betterWayBeat(data.betterWay),
this.clarityBeat(data.clarity),
this.benefitsBeat(data.benefits),
this.valueStackBeat('offer-1', data, { full: true, image: true }),
this.featuresBeat(data.features),
this.planBeat(data.plan),
this.valueStackBeat('offer-2', data, { recap: true }),
this.proseBeat('guarantee', this.guaranteeSection(data.guarantee)),
this.placeholder('TESTIMONIAL'),
this.proseBeat('urgency', data.urgency),
this.faqBeat(data.faq),
this.letterBeat(data.letter),
this.placeholder('TESTIMONIAL SECTION'),
this.valueStackBeat('offer-final', data, { form: true })
].filter(Boolean).join('\n');
}
render() {
const page = this.store.getPage('mc-landing');
const data = page && page.landing && typeof page.landing === 'object' ? this.prepare(page.landing) : null;
const m = this.store.marketingData || {};
const o = this.store.overviewData || {};
const business = (this.ready && this.biz.get('name')) || m.business || o.business || '';
const logo = this.ready ? this.biz.path('logo') : '';
const brand = this.ready
? `<p class="brand-line">${logo ? `<img src="${Html.esc(logo)}" alt="">` : ''}<span>${Html.esc(this.biz.get('name'))}</span></p>\n      `
: '';
if (!data) {
return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sales page</title>
<link rel="icon" href="data:,">
<style>${LandingPage.CSS}</style>
</head>
<body>
<main class="letter-wrap"><h1>Sales page</h1><p>Not built yet. Run /marketing to write this page.</p></main>
</body>
</html>`;
}
const title = [String(data.headline || '').trim(), business].filter(Boolean).join(' · ') || 'Sales page';
return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${Html.esc(title)}</title>
<link rel="icon" href="data:,">
<style>${LandingPage.CSS}</style>
</head>
<body>
<main class="letter-wrap">
<header class="letter-head" data-beat="headline">
${brand}<h1>${Html.esc(data.headline || '')}</h1>
${data.subhead ? `<p class="subhead">${Html.esc(data.subhead)}</p>` : ''}
</header>
${this.bodyFlow(data)}
</main>
</body>
</html>`;
}
}
class NavDrawer {
constructor(doc, win) {
this.doc = doc;
this.win = win;
this.button = doc.querySelector('.menu-toggle');
this.nav = doc.getElementById('site-nav');
}
isOpen() {
return this.doc.body.classList.contains('nav-open');
}
focusables() {
return Array.from(this.nav.querySelectorAll('a[href], summary, button')).filter((el) => {
const group = el.closest ? el.closest('details') : null;
return !group || group.open || el.tagName === 'SUMMARY';
});
}
open() {
this.doc.body.classList.add('nav-open');
this.button.setAttribute('aria-expanded', 'true');
const target = this.nav.querySelector('[aria-current="page"]') || this.focusables()[0];
if (target && target.focus) target.focus();
}
close(restoreFocus) {
if (!this.isOpen()) return;
this.doc.body.classList.remove('nav-open');
this.button.setAttribute('aria-expanded', 'false');
if (restoreFocus) this.button.focus();
}
trapTab(event) {
const items = this.focusables();
if (!items.length) return;
const first = items[0];
const last = items[items.length - 1];
if (event.shiftKey && this.doc.activeElement === first) { event.preventDefault(); last.focus(); }
else if (!event.shiftKey && this.doc.activeElement === last) { event.preventDefault(); first.focus(); }
}
bind() {
if (!this.button || !this.nav) return;
this.button.addEventListener('click', () => (this.isOpen() ? this.close(true) : this.open()));
this.doc.querySelectorAll('[data-nav-close]').forEach((el) => el.addEventListener('click', () => this.close(true)));
this.doc.addEventListener('keydown', (event) => {
if (!this.isOpen()) return;
if (event.key === 'Escape') this.close(true);
else if (event.key === 'Tab') this.trapTab(event);
});
const wide = this.win.matchMedia ? this.win.matchMedia('(min-width: 801px)') : null;
if (wide && wide.addEventListener) wide.addEventListener('change', (e) => { if (e.matches) this.close(false); });
const current = this.nav.querySelector('[aria-current="page"]');
if (current && current.scrollIntoView) current.scrollIntoView({ block: 'nearest' });
}
}
class SocialRenderer {
constructor(store, text) { this.store = store; this.text = text; }
render(pageId, data) {
if (pageId === 'sm-places') return this.places(data.places, pageId);
if (SOCIAL.kinds[pageId]) return this.posts(data.posts, pageId);
if (pageId === 'sm-calendar') return this.calendar(data.calendar, data.current);
if (pageId === 'sm-tracker') return this.tracker(data.tracker || {});
return '';
}
list(v) { return Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []; }
notice() { return `<aside class="notice tracker-notice"><p>${Html.esc(SITE_LINKS.notice)} <a href="${SITE_LINKS.offer.href}" target="_blank" rel="noopener">${Html.esc(SITE_LINKS.offer.text)}</a></p><p class="tracker-sheet">${Html.esc(SITE_LINKS.sheet.label)} <a href="${SITE_LINKS.sheet.href}" target="_blank" rel="noopener">${Html.esc(SITE_LINKS.sheet.text)}</a></p></aside>`; }
/** A step's page, plus the first post of its kind. */
stepHref(page, kind) {
const meta = this.store.pageMeta(page);
if (!meta) return '';
const hit = kind ? this.list((this.store.getPage(page) || {}).posts).find((p) => p.kind === kind && p.id) : null;
return hit ? `${meta.file}#${hit.id}` : meta.file;
}
/** Ticks live in data/sm-strategy.js (plan.steps[].done); the AI edits that file. */
cover(plan) {
const byId = new Map(this.list(plan.steps).map((s) => [s.id, s]));
const done = SOCIAL.plan.filter((p) => (byId.get(p[0]) || {}).done === true).length;
const items = SOCIAL.plan.map(([id, title, page, kind], i) => {
const s = byId.get(id) || {}, href = this.stepHref(page, kind), on = s.done === true;
const target = this.store.pageMeta(page);
return `<li class="tl-step${on ? ' tl-done' : ''}" id="step-${id}">
<label class="tl-check"><input type="checkbox"${on ? ' checked' : ''} aria-label="Step ${i + 1} done"><span class="tl-num">${i + 1}</span></label>
<div class="tl-body"><h3>${Html.esc(title)}</h3>${s.text ? `<p>${this.text.inline(s.text)}</p>` : ''}
<p class="tl-meta">${href ? `<a href="${href}">Open ${Html.esc(target.title)} →</a>` : ''}${id === 'S7' ? ' <a href="landing.html">Your sales page →</a>' : ''}${on && s.doneOn ? ` <span class="badge badge-status">Done ${Html.esc(s.doneOn)}</span>` : ''}</p></div>
</li>`;
}).join('\n');
return `<section class="social-section cover" aria-labelledby="cover-heading">
<h2 id="cover-heading" class="section-title">The goal: book more appointments</h2>
<p>This is positive, value-first outreach, not reposting the same content everywhere. Go where your audience already is, help them for free, and move the people who engage into real conversations. Every step leads to one thing: a booked appointment.</p>
<p class="muted">${done} of ${SOCIAL.plan.length} steps done. Tell your AI when you finish a step and it ticks it in <code>data/sm-strategy.js</code>; a tick made on this page goes away when you reload.</p>
<ol class="timeline">${items}</ol>
</section>`;
}
section(id, title, body) {
return body ? `<section class="social-section" aria-labelledby="${id}"><h2 id="${id}" class="section-title">${Html.esc(title)}</h2>${body}</section>` : '';
}
rows(pairs) {
return pairs.filter((r) => String(r[1] || '').trim()).map((r) => `<div class="field-row"><div class="field-label"><span class="label">${r[0]}</span></div><div class="field-value"><p>${this.text.inline(r[1])}</p></div></div>`).join('');
}
places(places, pageId) {
const cards = this.list(places).map((p) => {
const url = Html.safeUrl(p.url);
const rows = this.rows([['Size', p.size], ['Activity', p.activity], ['Self-promotion rules', p.rules], ['Posts that fit', (Array.isArray(p.fits) ? p.fits : []).map((k) => SOCIAL.labels[k] || k).join(', ')], ['Move them to your audience', p.move], ['Checked', p.checked]]);
return `<article class="card place-card" id="${Html.esc(p.id || '')}">
<div class="section-head"><h3>${Html.esc(p.name || '')}</h3><span class="tag">${Html.esc(p.platform || '')}</span><span class="badge badge-status">${Html.esc(p.status || '')}</span>${Html.badge(p.flag)}</div>
${url ? `<p><a class="ext-link" href="${Html.esc(url)}" target="_blank" rel="noopener noreferrer">${Html.esc(Html.hostOf(url) + url.replace(/^https?:\/\/[^/]+/, ''))}</a></p>` : ''}
<div class="fields-list">${rows}</div>
${this.text.quoteRefPills(p.quoteRefs, pageId)}
</article>`;
}).join('\n');
return this.section('places-heading', 'The places', cards);
}
posts(posts, pageId) {
const cards = this.list(posts).map((p) => {
const lines = String(p.text || '').split('\n').map((l) => (l.trim() ? `<p>${this.text.inline(l)}</p>` : '')).join('');
const meta = [['Where', p.where], ['Image', p.image]].filter((r) => String(r[1] || '').trim()).map((r) => `<span><b>${r[0]}</b> ${this.text.inline(r[1])}</span>`).join('') +
(p.next ? `<span><b>Then post</b> <a href="#${Html.esc(p.next)}">${Html.esc(p.next)}</a></span>` : '') +
(p.added ? `<span><b>Added</b> ${Html.esc(p.added)}</span>` : '');
return `<article class="card post-card" id="${Html.esc(p.id || '')}">
<div class="section-head"><h3>${Html.esc(p.id || '')} · ${Html.esc(p.title || '')}</h3><span class="badge badge-format">${Html.esc(SOCIAL.labels[p.kind] || p.kind || '')}</span>${Html.badge(p.flag)}</div>
${meta ? `<div class="post-meta">${meta}</div>` : ''}
<div class="post-text">${lines}</div>
${this.text.quoteRefPills(p.quoteRefs, pageId)}
</article>`;
}).join('\n');
return this.section('posts-heading', pageId === 'sm-scripts' ? 'The scripts' : 'The posts', cards);
}
/** Resolves "sm-group-posts G01" to { file, id, post } so calendar and tracker rows link to the post itself. */
postRef(ref) {
const [pageId, id] = String(ref || '').trim().split(/\s+/);
const meta = this.store.pageMeta(pageId);
const data = this.store.getPage(pageId);
const post = data ? this.list(data.posts).find((p) => p.id === id) : null;
return meta && id ? { pageId, file: meta.file, id, post } : null;
}
postLink(ref) {
const hit = this.postRef(ref);
if (!hit) return `<span class="ref missing">${Html.esc(ref)}</span>`;
const title = hit.post ? `${hit.id} · ${hit.post.title || ''}` : hit.id;
return `<a href="${hit.file}#${Html.esc(hit.id)}">${Html.esc(title)}</a>`;
}
kindOf(ref) {
const hit = this.postRef(ref);
return hit && hit.post ? (SOCIAL.labels[hit.post.kind] || hit.post.kind || '') : '';
}
table(cols, rows, cls) {
return `<div class="table-wrap"><table class="data-table${cls ? ` ${cls}` : ''}"><thead><tr>${cols.map((c) => `<th>${Html.esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
}
day(d) {
const rows = this.list(d.posts).map((p) => `<tr><td>${Html.esc(p.time || '')}</td><td>${this.text.inline(p.where || '')}</td><td>${this.postLink(p.ref)}</td><td>${Html.esc(this.kindOf(p.ref))}</td><td>${this.status(p.status)}</td></tr>`);
const agenda = (Array.isArray(d.agenda) ? d.agenda : []).map((a) => `<li>${this.text.inline(a)}</li>`).join('');
return `<article class="card calendar-day" id="day-${Html.esc(d.date || '')}">
<div class="section-head"><h3>${Html.esc(d.date || '')}${d.day ? ` · ${Html.esc(d.day)}` : ''}</h3></div>
${rows.length ? this.table(['When', 'Where', 'Post', 'Type', 'Status'], rows) : ''}
${agenda ? `<div class="label">Agenda</div><ol class="agenda">${agenda}</ol>` : ''}
</article>`;
}
status(v) {
const k = SOCIAL.postStatus[v] ? v : 'scheduled';
return `<span class="badge badge-${k}">${SOCIAL.postStatus[k]}</span>`;
}
monthName(m) {
const n = Number(m.slice(5, 7));
return n >= 1 && n <= 12 ? `${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][n - 1]} ${m.slice(0, 4)}` : m;
}
calendar(days, current) {
const all = this.list(days), month = (d) => String(d.date || '').slice(0, 7);
const cur = /^\d{4}-\d{2}$/.test(String(current || '')) ? current : '';
if (!cur) return this.section('calendar-heading', 'The calendar', all.map((d) => this.day(d)).join('\n'));
const past = all.filter((d) => month(d) < cur);
const history = [...new Set(past.map(month))].reverse().map((m) => {
const list = past.filter((d) => month(d) === m), posts = list.flatMap((d) => this.list(d.posts));
const n = (k) => posts.filter((p) => (SOCIAL.postStatus[p.status] ? p.status : 'scheduled') === k).length;
return `<details class="card history-month" id="month-${m}"><summary><b>${this.monthName(m)}</b> · ${n('posted')} posted, ${n('skipped')} skipped, ${n('scheduled')} not reported</summary>${list.map((d) => this.day(d)).join('\n')}</details>`;
});
return this.section('calendar-heading', `This month: ${this.monthName(cur)}`, all.filter((d) => month(d) === cur).map((d) => this.day(d)).join('\n')) +
this.section('later-heading', 'Coming up', all.filter((d) => month(d) > cur).map((d) => this.day(d)).join('\n')) +
this.section('history-heading', 'History', history.length ? `<p class="muted">Every earlier post stays here with its status. Tell your AI what you posted or skipped and it marks it in <code>data/sm-calendar.js</code>.</p>${history.join('\n')}` : '');
}
num(v) { return Number.isInteger(v) && v >= 0 ? v : null; }
tracker(t) {
const g = t.goal && typeof t.goal === 'object' ? t.goal : {};
const show = (v, unit) => (this.num(v) === null ? '____' : `${v}${unit || ''}`);
const goal = this.num(g.appointmentsPerWeek), reply = this.num(g.replyRate), book = this.num(g.bookingRate);
const starts = goal !== null && reply && book ? Math.ceil(goal / ((reply / 100) * (book / 100))) : null;
const goalRows = [['Appointments goal per week', show(g.appointmentsPerWeek)], ['Your DM reply rate', show(g.replyRate, '%')], ['Your booking rate (of replies)', show(g.bookingRate, '%')], ['Your show rate', show(g.showRate, '%')],
['DM conversations to start per week', starts === null ? 'Set the goal and both rates to work this out' : `${starts} (about ${Math.ceil(starts / 5)} per weekday)`]]
.map((r) => `<tr><td>${r[0]}</td><td>${Html.esc(r[1])}</td></tr>`);
const rows = this.list(t.rows);
const cell = (v) => `<td class="num">${this.num(v) === null ? '' : v}</td>`;
const logRows = rows.map((r) => `<tr><td>${Html.esc(r.date || '')}</td><td>${this.text.inline(r.where || '')}</td><td>${this.postLink(r.ref)}</td><td>${Html.esc(this.kindOf(r.ref))}</td>${SOCIAL.counts.map((c) => cell(r[c[0]])).join('')}</tr>`);
const blanks = Math.min(Math.max(this.num(t.blankRows) || 0, 0), 40);
for (let i = 0; i < blanks; i += 1) logRows.push(`<tr class="blank-row">${'<td></td>'.repeat(4 + SOCIAL.counts.length)}</tr>`);
const sum = (list) => SOCIAL.counts.map((c) => list.reduce((n, r) => n + (this.num(r[c[0]]) || 0), 0));
const groupOf = (r) => { const p = String(r.ref || '').split(/\s+/)[0]; return p === 'sm-group-posts' ? 'Group posts' : (p === 'sm-profile-posts' ? 'Profile posts' : 'Messages and other'); };
const by = (keyFn) => {
const keys = [...new Set(rows.map(keyFn))];
return keys.map((k) => `<tr><td>${this.text.inline(k)}</td>${sum(rows.filter((r) => keyFn(r) === k)).map((n) => `<td class="num">${n}</td>`).join('')}</tr>`);
};
const countCols = SOCIAL.counts.map((c) => c[1]);
return this.section('pipeline-heading', 'Your pipeline goal', this.table(['Target', 'Number'], goalRows)) +
this.section('log-heading', 'Post log', `<p class="muted">Fill in a row after each post; blank rows are for printing.</p>${this.table(['Date', 'Where', 'Post', 'Type', ...countCols], logRows, 'tracker-log')}`) +
this.section('totals-heading', 'Where appointments come from', `${this.table(['Source', ...countCols], by(groupOf))}${this.table(['Place', ...countCols], by((r) => r.where || ''))}`);
}
}
class EmailRenderer {
constructor(text) { this.text = text; }
render(pageId, data) {
const emails = Array.isArray(data.emails) ? data.emails.filter((e) => e && typeof e === 'object') : [];
const cards = emails.map((email) => this.card(pageId, email)).join('\n');
const heading = pageId === 'em-drip' ? 'The drip sequence' : 'Broadcast emails';
const section = cards ? `<section class="emails-section" aria-labelledby="emails-heading"><h2 id="emails-heading" class="section-title">${heading}</h2>${cards}</section>` : '';
const before = Array.isArray(data.beforePublish) ? data.beforePublish.map((x) => String(x || '').trim()).filter(Boolean) : [];
const checklist = before.length
? `<section class="card honesty before-publish-checklist" aria-labelledby="email-before-publish-heading"><div class="section-head"><h2 id="email-before-publish-heading">Before you publish</h2></div><ul class="notes-list">${before.map((item) => `<li>${this.text.inline(item)}</li>`).join('')}</ul></section>`
: '';
return section + checklist;
}
card(pageId, email) {
const isDrip = pageId === 'em-drip';
const title = isDrip ? `Day ${email.day} · ${email.stage || ''}` : `${email.type || ''} · ${email.title || ''}`;
const fields = [
['Subject', email.subject],
['Alternates', Array.isArray(email.altSubjects) ? email.altSubjects.join(' · ') : ''],
['Preview', email.preview]
];
if (!isDrip) fields.push(['When', email.when], ['Purpose', email.purpose]);
const rows = fields.filter(([, value]) => String(value || '').trim()).map(([label, value]) =>
`<div class="field-row"><div class="field-label"><span class="label">${label}</span></div><div class="field-value"><p>${this.text.inline(value)}</p></div></div>`).join('\n');
const body = this.text.paragraphs(email.body || '');
const sources = this.text.quoteRefPills(email.quoteRefs, pageId);
return `<article class="card email-card" id="${Html.esc(email.id || '')}">
<div class="section-head"><h3>${Html.esc(title)}</h3>${!isDrip ? Html.badge(email.type) : ''}${Html.badge(email.flag)}</div>
<div class="fields-list">${rows}</div>
<div class="email-body">${body}</div>
<div class="email-cta"><span class="label">CTA</span><p>${this.text.inline(email.cta || '')}</p></div>
${sources ? `<div class="email-sources"><span class="label">Sources</span>${sources}</div>` : ''}
</article>`;
}
}
class EmpathySite {
static LEGACY_PAGE_IDS = Object.freeze({ 'email-drip': 'em-drip', 'email-broadcast': 'em-broadcasts', 'mc-emails': 'em-drip' });
static resolvePageId(rawPageId) {
return EmpathySite.LEGACY_PAGE_IDS[rawPageId] || rawPageId;
}
constructor(store, doc) {
this.store = store;
this.doc = doc;
this.layout = new Layout(store);
}
/** Returns the full HTML for one page; used by mount() and by scripts/validate.mjs. */
render(pageId) {
const body = new PageRenderer(this.store, this.layout).render(pageId);
return `${this.layout.header(pageId)}${this.layout.menuBar()}${this.layout.nav(pageId)}<div class="nav-overlay" data-nav-close></div><div class="site-content"><main class="wrap">${body}${this.layout.pager(pageId)}</main>${this.layout.footer()}</div>`;
}
mount() {
const rawPageId = this.doc.body.getAttribute('data-page') || 'overview';
const pageId = EmpathySite.resolvePageId(rawPageId);
const app = this.doc.getElementById('app');
app.innerHTML = this.render(pageId);
const page = PAGES.find((p) => p.id === pageId);
this.doc.title = page && page.id === 'overview'
? this.layout.homeTitle()
: `${page && page.id !== 'overview' ? page.title + ' · ' : ''}${this.layout.title()} · Empathy map`;
new NavDrawer(this.doc, root).bind();
const hash = (root.location && root.location.hash || '').slice(1);
const target = hash && this.doc.getElementById(decodeURIComponent(hash));
if (target && target.scrollIntoView) target.scrollIntoView();
}
}
class ShellScripts {
constructor(doc) { this.doc = doc; }
missing(files) {
const have = new Set(Array.from(this.doc.querySelectorAll('script[src]')).map((el) => el.getAttribute('src')));
return files.filter((src) => src && !have.has(src));
}
loadFiles(files, done) {
const list = this.missing(files);
let left = list.length;
if (!left) { done(); return; }
const settle = () => { left -= 1; if (left === 0) done(); };
for (const src of list) {
const el = this.doc.createElement('script');
el.src = src;
el.async = false;
el.onload = settle;
el.onerror = settle;
this.doc.body.appendChild(el);
}
}
loadRequests(done) {
const src = 'data/requests.js';
const list = this.missing([src]);
if (!list.length) { done(); return; }
const el = this.doc.createElement('script');
el.src = src;
el.async = false;
el.onload = done;
el.onerror = done;
this.doc.body.appendChild(el);
}
load(done) {
this.loadFiles(DATA_FILES, () => this.loadRequests(() => {
const pageFiles = PAGES.filter((page) => page.area).map((page) => page.dataFile);
this.loadFiles(pageFiles, done);
}));
}
}
const store = new MapStore();
root.EmpathyMap = store;
root.EmpathySiteKit = { AREAS, DATA_AREAS, TOP_AREAS, PAGES, STAGES, VOICES, LIKELIHOODS, AVATAR_SECTIONS, POST_FORMATS, DATA_FILES, OWNER_KEYS, BUSINESS_FIELDS, BusinessInfo, SpecialRequests, PERSPECTIVE_AREAS, VERDICTS, CREDIT, SITE_LINKS, MapStore, EmpathySite, LandingPage, Html };
root.EmpathySiteKit.SOCIAL = SOCIAL;
if (root.document && root.document.addEventListener) {
root.document.addEventListener('DOMContentLoaded', () => new ShellScripts(root.document).load(() => new EmpathySite(store, root.document).mount()));
}
})(typeof window !== 'undefined' ? window : globalThis);
````
