// MiWebPocket · Misma escala y anclaje para la vista previa y la portada.
const WPTitle = (() => {
  const fonts = ["system-ui","Georgia, serif","Trebuchet MS, sans-serif","Courier New, monospace",
    "Impact, sans-serif","Verdana, sans-serif","Garamond, serif","Arial Black, sans-serif"];
  const limit = (v,min,max,fallback) => Number.isFinite(Number(v)) ? Math.max(min,Math.min(max,Number(v))) : fallback;
  const color = (v,fallback) => /^#[0-9a-f]{6}$/i.test(v) ? v : fallback;
  const cache = new Map();
  let serial = 0;
  function defaults(s, fallback="#ffffff"){
    const t=s.tituloPortada||{};
    return {
      text:String(t.text||"").slice(0,100), x:limit(t.x,0,100,50), y:limit(t.y,0,100,25),
      size:limit(t.size??s.tituloSize,12,80,34), stroke:limit(t.stroke??s.tituloBordeW,0,4,0),
      glow:limit(t.glow,0,30,8), fill:color(t.fill||s.tituloFondo,color(fallback,"#ffffff")),
      edge:color(t.edge||s.tituloBorde,"#38bdf8"), light:color(t.light||s.tituloSombra||s.tituloBorde,"#38bdf8"),
      font:fonts.includes(t.font||s.font)?(t.font||s.font):fonts[0],
      custom:t.custom===true, url:String(t.url||""), name:String(t.name||"").slice(0,120)
    };
  }
  async function register(data){
    const family="MiWPTitulo"+(++serial);
    const face=new FontFace(family,data);
    await face.load();
    document.fonts.add(face);
    return family;
  }
  async function load(url){
    const u=new URL(url);
    if(u.protocol!=="https:"||!u.pathname.includes("/storage/v1/object/public/webpocket/"))throw Error("Fuente no disponible");
    if(!cache.has(u.href)){
      const pending=register("url("+JSON.stringify(u.href)+")").catch(e=>{cache.delete(u.href);throw e});
      cache.set(u.href,pending);
    }
    return cache.get(u.href);
  }
  function paint(el,t,label,customFont=""){
    const x=limit(t.x,0,100,50), y=limit(t.y,0,100,25);
    el.textContent=t.text.trim()||label;
    Object.assign(el.style,{
      position:"absolute",margin:"0",padding:"0",width:"max-content",maxWidth:"100%",
      left:x+"%",top:y+"%",transform:`translate(-${x}%,-${y}%)`,whiteSpace:"pre-line",
      fontFamily:customFont||t.font,fontWeight:customFont?"400":"800",fontStyle:"normal",fontSynthesis:"none",
      fontSize:`min(${t.size/3.66}cqw,${t.size/5.6}cqh)`,letterSpacing:"normal",lineHeight:"1.14",
      textAlign:"center",overflowWrap:"anywhere",textWrap:"balance",textTransform:"none",
      color:t.fill,webkitTextStroke:`${t.stroke/3.66}cqw ${t.edge}`,paintOrder:"stroke fill",
      textShadow:t.glow?`0 0 ${t.glow/3.66}cqw ${t.light},0 2px 4px #0008`:"none"
    });
    // Un nombre largo puede requerir varias líneas, sobre todo en horizontal.
    for(let n=0;n<4&&el.parentElement?.clientHeight&&el.offsetHeight>el.parentElement.clientHeight;n++){
      const ratio=el.parentElement.clientHeight/el.offsetHeight;
      el.style.fontSize=Math.max(1,parseFloat(getComputedStyle(el).fontSize)*ratio*.98)+"px";
    }
  }
  function layer(host,preview=false){
    const box=document.createElement("div"),el=document.createElement("h2");
    box.className="wp-title-area";
    Object.assign(box.style,{position:"absolute",inset:"3%",containerType:"size",pointerEvents:"none",zIndex:"5"});
    el.className="wp-cover-title";
    if(preview)Object.assign(el.style,{pointerEvents:"auto",touchAction:"none",userSelect:"none",cursor:"grab"});
    box.appendChild(el);
    host.appendChild(box);
    return el;
  }
  let observer;
  function mount(host,s,name){
    observer?.disconnect();
    if(!s.tituloPortada)return;
    const t=defaults(s), el=layer(host);
    let family="";
    const redraw=()=>paint(el,t,name,family);
    redraw();
    if(window.ResizeObserver){
      observer=new ResizeObserver(redraw);
      observer.observe(el.parentElement);
    }
    if(t.custom&&t.url)load(t.url).then(f=>{if(el.isConnected){family=f;redraw()}}).catch(()=>{});
  }
  return {fonts,defaults,register,load,paint,layer,mount};
})();
