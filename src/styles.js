export const STYLE = `
*{box-sizing:border-box}
ha-card{--paper:var(--ha-card-background,#fff);--tile:#f2f5f8;--sky:#d5eeef;--a:#08766d;--r:#bd402d;--m:#546578;display:block;overflow:hidden;container-type:inline-size;color:#182f42;font:14px Roboto,-apple-system,sans-serif;margin:0;padding:0}
ha-card.dark{background:var(--ha-card-background,#202d39);color:#eef6ff;--paper:#202d39;--sky:#214457;--tile:#2c3b48;--a:#70dfce;--r:#ffa187;--m:#b6c5d5}
header{height:90px;background:linear-gradient(110deg,var(--paper),var(--sky));border-bottom:7px solid #aa7750;border-image:repeating-linear-gradient(#edba83,#ac7249 3px,#865532 4px,#c59369 7px) 7;display:flex;align-items:center;padding:12px;gap:10px;position:relative}
i{display:grid;place-items:center;border-radius:50%;width:40px;height:40px;background:color-mix(in srgb,currentColor 13%,transparent);font:24px system-ui;color:var(--tone)}
strong{font-size:17px}
small{display:block;color:var(--m);margin-top:4px;font-size:13px}
span{margin-left:auto;border-radius:20px;padding:4px 9px;background:color-mix(in srgb,currentColor 12%,transparent);font-weight:600;font-size:13px;align-self:start}
header span{color:var(--tone)}
aside{position:absolute;bottom:0;display:flex;align-items:end;gap:5px}
em{background:linear-gradient(130deg,white,#bdcccf);border-radius:9px;box-shadow:inset 0 2px white,inset -3px -4px #85949c,0 2px 4px #0005;padding:9px 10px 6px}
code{display:block;background:linear-gradient(145deg,#8baba3,#d8e6d6);color:#182e31;padding:4px;border-radius:3px;box-shadow:inset 1px 2px 3px #0005;font:bold 16px monospace}
em:after{content:"";display:block;margin:6px auto;width:26px;height:5px;background:repeating-linear-gradient(90deg,#667780 0 2px,transparent 2px 4px)}
em+em{zoom:.8}
section{padding:16px}
div.row{display:flex;gap:10px;align-items:center;padding:12px;background:var(--tile);border-radius:10px;margin-top:8px;color:var(--a)}
div.row span{align-self:center}
b{color:var(--primary-text-color,#193648)}
.dark b{color:#edf6ff}
p{color:var(--m);margin:10px 0;font-size:13px}
svg{display:block;width:100%}
header{background:linear-gradient(90deg,var(--paper),transparent 80%),repeating-linear-gradient(90deg,transparent 0 23px,#59849a17 23px 24px),linear-gradient(var(--sky) 68%,#78929570 69%,var(--sky) 73%)}
.night em{background:linear-gradient(120deg,#afc3cf,#6a8597);box-shadow:inset 0 2px #cddfea,inset -3px -4px #465869,0 2px 6px #0009}
.night code{background:linear-gradient(120deg,#acffdf,#63cbbd)}
.window{position:absolute;bottom:13px;width:62px;height:65px;border:4px ridge #eff6f7;background:linear-gradient(120deg,#fff5,transparent 60%),linear-gradient(#79c6ed,#fff6cb);box-shadow:0 3px 4px #18394a44;overflow:hidden}
.night .window{background:radial-gradient(circle at 75% 23%,#fff5ce 5px,transparent 6px),linear-gradient(#172754,#696cb3)}
.window:before{content:"";position:absolute;inset:48% 0 0;background:linear-gradient(145deg,#96bc9c,#256768);clip-path:polygon(0 10%,55% 60%,100% 20%,100% 100%,0 100%)}
.night .window:before{background:#193451}
.window:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent 47%,#f0f3f5 47% 53%,transparent 53%),linear-gradient(transparent 46%,#f0f3f5 46% 52%,transparent 52%)}
.plant{position:absolute;bottom:0;width:26px;height:22px;border-radius:2px 2px 7px 7px;background:linear-gradient(90deg,#af5a43,#ffbb82,#bf6844);border-top:4px solid #ec996d;box-shadow:0 2px 3px #0004}
.plant u{position:absolute;bottom:100%;left:9px;transform-origin:bottom;width:8px;height:29px;border-radius:100% 0;background:linear-gradient(90deg,#35795c,#92bd63)}
@container(max-width:345px){aside em+em{display:none}
}
ha-card{--warn:#ad6100;background:var(--paper)}
ha-card:not(.night){--sky:#d5eeef}
ha-card.night{--sky:#214457}
ha-card.dark{--warn:#ffbd66}
header{padding-right:10px}
header>div:first-of-type{align-self:start;margin-top:9.5px}
header.mini span{max-width:15%}
header strong{line-height:20px}
header small{line-height:16px}
header span{line-height:16px}
section{overflow-wrap:anywhere}
header>div:first-of-type{min-width:0;max-width:25%}
header strong,header small,span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
header span{position:relative;max-width:20%;font-size:13px;margin-top:7.5px}
i{flex:none}
.row i{color:inherit}
.row div{min-width:0;overflow-wrap:anywhere}
.row span{max-width:48%;font-size:13px}
.row b{display:block;margin-bottom:3px}
.zoom{all:unset;box-sizing:border-box;cursor:pointer;position:absolute;z-index:2;top:5px;right:5px;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;color:#33506b;background:rgba(255,255,255,.55);box-shadow:inset 0 0 0 1px rgba(255,255,255,.7);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
.night .zoom{color:#fff;background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)}
.zoom:hover{background:rgba(255,255,255,.75)}
.night .zoom:hover{background:rgba(255,255,255,.22)}
.zoom:focus-visible{outline:2px solid currentColor;outline-offset:2px}
.zoom svg{width:16px;height:16px}
header.mini span{margin-right:24px}
p{overflow-wrap:anywhere}
footer{display:flex;justify-content:space-between;color:var(--m);padding:0 2% 5px 9%;font-size:13px}
aside{right:24%}
.window{right:49%}
.plant{right:52%}
em:first-child:after{box-shadow:8px 0 0 -1px var(--tone)}
aside em{position:relative}
aside em:first-child:before{content:"";position:absolute;bottom:10px;right:9px;width:5px;height:5px;background:var(--tone);border-radius:50%;box-shadow:0 0 0 1px #fff8}
code{position:relative}
code .live,code .roll{color:inherit;display:block}
/* The steps are only there while they roll. */
.roll{position:absolute;inset:4px;overflow:hidden;opacity:0}
.roll u{display:block;text-decoration:none;white-space:nowrap}
@media (prefers-reduced-motion: no-preference) {
.live{animation:drift-hide 6s linear infinite}
.roll{animation:drift-show 6s linear infinite}
.roll u{animation:drift-roll 6s ease-in-out infinite}
.off aside em:first-child:before{animation:drift-blink 1.2s linear infinite}
}
@keyframes drift-hide{0%,100%{opacity:0}}
@keyframes drift-show{0%,100%{opacity:1}}
@keyframes drift-roll{0%,10%{transform:none}14%,22%{transform:translateY(-25%)}26%,34%{transform:translateY(-50%)}38%,100%{transform:translateY(-75%)}}
@keyframes drift-blink{0%,45%,100%{opacity:1}50%,95%{opacity:.15}}
@container(max-width:580px){.window,.plant{display:none}
aside{right:28%;zoom:.85}
}
@container(min-width:500px) and (max-width:580px){.window,.plant{display:block}
.window{right:49%}
.plant{right:52%}
aside{right:26%}
}
@container(max-width:499px){aside{right:12px;zoom:.69}
header span{margin-top:0;max-width:36%}
header{padding:7px;gap:6px}
header>div:first-of-type{max-width:37%}
section{padding:10px}
em{padding:5px 6px}
header>i,header>div:first-of-type{align-self:start;margin-top:2px}
header small{margin-top:8px}
header.mini span{max-width:29%}
.plant{display:block;right:37%;transform:scale(.7);transform-origin:bottom}
@container(min-width:400px){.window{display:block;right:41%;width:48px;height:54px}.plant{right:42%}}
}
@container(max-width:345px){aside{zoom:.66}
.plant{right:26%}
header strong{font-size:14px}
header span,header.mini span{max-width:26%}
.row{flex-wrap:wrap}
.row div{max-width:70%}
}
`;
