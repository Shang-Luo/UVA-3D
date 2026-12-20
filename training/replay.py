"""Write a self-contained Canvas replay of one training or evaluation episode."""

import argparse
import json
from pathlib import Path

import numpy as np

from backend.geometry import rotation


def _vertices(obj):
    """Sample both ends in local coordinates, then match World’s rotated base."""
    if obj["kind"] in ("column", "rock"):
        theta = np.arange(32) * np.pi / 16
        xy = np.column_stack((np.cos(theta), np.sin(theta))) * obj["w"] / 2
    else:
        xy = np.array([[-1, -1], [1, -1], [1, 1], [-1, 1]]) * [obj["w"], obj["d"]] / 2
    points = np.vstack(
        [np.column_stack((xy, np.full(len(xy), z))) for z in (0, obj["h"])]
    )
    axes = rotation(np.deg2rad([obj.get("rotation", (0, 0, 0))]))[0]
    points = points @ axes.T
    points += [obj["x"], obj["y"], obj.get("z", 0) - points[:, 2].min()]
    return points.round(6).tolist()


def save_replay(trace: dict, path: Path):
    """Keep the spectator outside inference. Only recorded positions are needed."""
    scene = trace["scene"]
    p = np.asarray(trace["positions"], dtype=float)
    if p.ndim != 3 or p.shape[2] != 3 or not p.size or not np.isfinite(p).all():
        raise ValueError("回放需要非空的 [帧数, 飞机数, 3] 位置数组")
    times = np.asarray(trace.get("times", np.arange(len(p)) / 10), dtype=float)
    if (
        times.shape != (len(p),)
        or not np.isfinite(times).all()
        or np.any(np.diff(times) <= 0)
    ):
        raise ValueError("回放时间必须与帧数一致且严格递增")
    data = {
        k: trace[k]
        for k in (
            "stage",
            "action_space",
            "valid",
            "success",
            "collision",
            "reason",
            "executed",
            "timeout",
            "interrupted",
        )
        if k in trace
    }
    data.update(
        title=(scene.get("problem") or {}).get("title"),
        positions=p.tolist(),
        times=times.tolist(),
        names=[d["id"] for d in scene.get("drones", [])],
        obstacles=[_vertices(obj) for obj in scene.get("obstacles", [])],
        routes=trace.get("routes", [scene.get("waypoints", [])]),
        ceiling=scene.get("ceiling"),
    )
    # Inline JSON is inert, including strings containing an HTML script end tag.
    payload = json.dumps(data, separators=(",", ":"), allow_nan=False).replace(
        "<", r"\u003c"
    )
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(_HTML.replace("__TRACE__", payload), encoding="utf-8")


def main(argv=None):
    parser = argparse.ArgumentParser(description="将单回合轨迹 JSON 转为离线 HTML 回放")
    parser.add_argument("trace", type=Path)
    parser.add_argument("--out", type=Path)
    args = parser.parse_args(argv)
    path = args.out or args.trace.with_suffix(".html")
    if args.trace.resolve() == path.resolve():
        parser.error("请选择与轨迹 JSON 不同的输出路径")
    save_replay(json.loads(args.trace.read_text(encoding="utf-8")), path)
    print(path)


_HTML = """<!doctype html>
<html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>飞行回放 · AeroSwarm</title>
<style>
*{box-sizing:border-box}
body{color-scheme:dark;margin:0 auto;max-width:1440px;padding:clamp(12px,3vw,36px);background:#0d131b;
  color:#dee8ed;font:14px system-ui,sans-serif;font-variant-numeric:tabular-nums}
header,footer,section,nav{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
header,section{justify-content:space-between}header{margin-bottom:20px}h1{font-size:24px;margin:0}
h2{font-size:15px;margin:0}small,#stage,#legend{color:#99acbd}#result{color:#5fe2c7}
main{display:grid;grid-template-columns:1.1fr 1fr;gap:14px}
article,footer{border:1px solid #283642;border-radius:12px;background:#141e29;overflow:hidden}
article{display:flex;flex-direction:column;min-width:0}section{padding:12px 16px;min-height:56px}
canvas{display:block;width:100%;height:clamp(320px,53vh,600px);background:#101921}
#legend{line-height:1.8;margin:12px 0}nav{gap:8px 24px;margin:12px 0}nav span{font-weight:500}
footer{padding:14px}button,select{font:inherit;background:#1f2d3b;color:inherit;border:1px solid #354656;
  padding:6px 12px;border-radius:7px;cursor:pointer}button:hover,select:hover{border-color:#64dfc7}
#play{background:#52dabe;color:#0b2c26;font-weight:650;min-width:76px}
input{width:100%;accent-color:#52dabe;cursor:pointer;margin:0}output{margin-left:auto}
@media(max-width:740px){main{grid-template-columns:1fr}canvas{height:34vh}#side{height:25vh}
section{padding:6px 12px;min-height:40px}footer{gap:6px;padding:8px}output{font-size:12px}
button,select{padding:5px 9px}#play{min-width:60px}}
</style>
<header><h1>飞行回放</h1><span id="stage"></span><strong id="result"></strong></header>
<main>
<article><section><h2>俯视图</h2><small>东 X →　北 Y ↑</small></section><canvas id="plan"></canvas></article>
<article><section><h2>侧视图</h2><select aria-label="侧视方向" id="axis">
<option value="0">东 X →　高度 Z ↑</option><option value="1">北 Y →　高度 Z ↑</option>
</select></section><canvas id="side"></canvas></article>
</main>
<div id="legend">实线为飞行轨迹，虚线连接起点和航点。圆环表示航点范围，H 表示降落点。灰色为障碍物投影。</div>
<footer><input type="range" min="0" value="0" id="seek" aria-label="进度">
<button id="play">播放</button><button id="prev" aria-label="上一帧">−1 帧</button>
<button id="next" aria-label="下一帧">+1 帧</button>
<select id="speed" aria-label="速度"><option value=".5">0.5×</option><option value="1" selected>1×</option>
<option value="2">2×</option><option value="4">4×</option></select><output id="clock"></output></footer>
<nav id="fleet"></nav>
<script id="trace" type="application/json">__TRACE__</script>
<script>
'use strict';
const el=id=>document.getElementById(id), data=JSON.parse(el('trace').textContent);
const {positions:P,times,routes,obstacles}=data, last=P.length-1;
const reasons={acceleration_changed:'物理加速度不一致', emergency_brake:'紧急制动',coverage:'感知覆盖不足',
  scaled_0:'停车','scaled_0.25':'限速至 25%','scaled_0.5':'限速至 50%','scaled_0.75':'限速至 75%'};
const colors=['#58e2c2','#ffc169','#61afff','#fe8398','#c790ff','#c0eb7c','#71d3f5','#fca271'];
const axis=el('axis'), seek=el('seek'), play=el('play');
const labels=P[0].map((_,i)=>{
  const span=document.createElement('span');
  span.style.color=colors[i%colors.length];
  el('fleet').append(span);
  return span;
});
el('stage').textContent=(data.title||data.stage||'训练回合')+' · '+labels.length+' 架';
el('result').textContent=data.collision?(data.collision==='peer'?'机间碰撞':'环境碰撞'):
  data.success?'任务完成':data.timeout?'超时':data.interrupted?'信标中断':data.success===false?'未完成':'';
if(data.success===false||data.collision||data.interrupted||data.timeout)el('result').style.color='#f9ab86';
seek.max=last;
let frame=0, timer=0;

// Convex silhouettes for both inclined boxes and finite cylinders.
function hull(points){
  const sorted=points.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  function chain(seq){
    const arr=[];
    for(const p of seq){
      while(arr.length>1){
        const a=arr[arr.length-2],b=arr[arr.length-1];
        if((b[0]-a[0])*(p[1]-a[1])>(b[1]-a[1])*(p[0]-a[0]))break;
        arr.pop();
      }
      arr.push(p);
    }
    arr.pop();
    return arr;
  }
  return chain(sorted).concat(chain(sorted.reverse()));
}
const lo=[Infinity,Infinity,0], hi=[-Infinity,-Infinity,0];
function expand(p,r=0){
  for(let i=0;i<3;i++){
    lo[i]=Math.min(lo[i],p[i]-r);
    hi[i]=Math.max(hi[i],p[i]+r);
  }
}
for(const row of P)for(const p of row)expand(p);
for(const route of routes)for(const w of route)expand(w.position||w,w.radius||.4);
axis.value=hi[0]-lo[0]>=hi[1]-lo[1]?'0':'1';
for(const obj of obstacles)for(const p of obj)expand(p);
if(data.ceiling?.enabled)hi[2]=Math.max(hi[2],data.ceiling.height);

function view(id,a,b){
  const canvas=el(id),ctx=canvas.getContext('2d'),W=canvas.clientWidth,H=canvas.clientHeight;
  const dpr=window.devicePixelRatio||1;
  canvas.width=W*dpr;canvas.height=H*dpr;ctx.scale(dpr,dpr);
  const s=Math.min((W-48)/(hi[a]-lo[a]+1),(H-48)/(hi[b]-lo[b]+1));
  if(!(s>0))return;
  const x=v=>W/2+s*(v-(hi[a]+lo[a])/2),y=v=>H/2-s*(v-(hi[b]+lo[b])/2);
  const point=p=>[x(p[a]),y(p[b])];
  function line(points,color,width=1,fill=null){
    ctx.beginPath();
    for(const p of points)ctx.lineTo(...p);
    if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill();}
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
  }
  function circle(p,r,color,fill){
    ctx.beginPath();ctx.arc(...point(p),r,0,2*Math.PI);
    ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=color;ctx.lineWidth=2;ctx.stroke();
  }
  const interval=[.5,1,2,5,10,20,50,100].find(v=>v*s>32)||40/s;
  const grid='#233340';
  for(let px=x(0)%(s*interval);px<W;px+=s*interval)line([[px,0],[px,H]],grid);
  for(let py=y(0)%(s*interval);py<H;py+=s*interval)line([[0,py],[W,py]],grid);
  if(b===2){
    line([[0,y(0)],[W,y(0)]],'#577387');
    if(data.ceiling?.enabled){
      const h=y(data.ceiling.height);
      ctx.fillStyle='#e9647615';ctx.fillRect(0,0,W,h);
      line([[0,h],[W,h]],'#ea6874',2);
    }
  }
  for(const obj of obstacles)line(hull(obj.map(point)),'#677a8b',1,'#425468aa');
  ctx.font='12px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
  labels.forEach((label,i)=>{
    const color=label.style.color, route=routes[i]||[];
    ctx.setLineDash([5,5]);
    line([point(P[0][i]),...route.map(w=>point(w.position||w))],color);
    ctx.setLineDash([]);
    for(const w of route){
      const p=w.position||w;
      circle(p,(w.radius||.4)*s,color,'#0d151e80');
      if(w.kind==='land'){ctx.fillStyle=color;ctx.fillText('H',...point(p));}
    }
  });
  labels.forEach((label,i)=>line(P.slice(0,frame+1).map(row=>point(row[i])),label.style.color,2.5));
  labels.forEach((label,i)=>{
    const color=label.style.color, p=P[frame][i];
    circle(p,10,color,'#0d151e');
    ctx.fillStyle=color;ctx.fillText(i+1,...point(p));
  });
  ctx.textAlign='left';ctx.fillStyle='#a7bfd1';ctx.fillText('每格 '+interval+' m',12,H-13);
}

function show(n){
  frame=Math.min(last,Math.max(0,n));seek.value=frame;
  view('plan',0,1);view('side',+axis.value,2);
  el('clock').textContent=times[frame].toFixed(2)+' / '+times[last].toFixed(2)+' s';
  labels.forEach((label,i)=>{
    const reason=data.reason?.[frame-1]?.[i], cmd=data.executed?.[frame-1]?.[i];
    label.textContent=(i+1)+' · '+(data.names[i]||'无人机')+
      '　高度 '+P[frame][i][2].toFixed(2)+' m'+(data.valid?.[frame-1]?.[i]===false?'　自动起降':cmd?'　指令 '+Math.hypot(...cmd).toFixed(2)+(data.action_space?' m/s²':' m/s'):'')+
      (reason?'　'+(reasons[reason]||reason):'');
  });
}
function pause(){clearTimeout(timer);timer=0;play.textContent=frame===last?'重播':'播放';}
function schedule(){
  if(frame===last){pause();return;}
  timer=setTimeout(()=>{show(frame+1);schedule();},
    1000*(times[frame+1]-times[frame])/+el('speed').value);
}
play.onclick=()=>{
  if(timer){pause();return;}
  if(frame===last)show(0);
  play.textContent='暂停';schedule();
};
function jump(n){show(n);pause();}
el('prev').onclick=()=>jump(frame-1);el('next').onclick=()=>jump(frame+1);
seek.oninput=()=>jump(+seek.value);
window.onresize=axis.onchange=()=>show(frame);
show(0);
</script></html>"""


if __name__ == "__main__":
    main()
