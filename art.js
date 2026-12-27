const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d')
let time=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,mode=0
function size(){
canvas.width=Math.min(1920,innerWidth*devicePixelRatio)
canvas.height=Math.round(canvas.width*canvas.clientHeight/canvas.clientWidth)
draw()
}
function draw(){
let w=canvas.width,h=canvas.height,t=time,scale=Math.min(w,h*1.7)
ctx.clearRect(0,0,w,h)
ctx.globalCompositeOperation='lighter'
let seed=75
function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
for(let j=0;j<320;j++){
let v=j/320,phase=v*4+t,drift=Math.sin(phase)*.1
ctx.fillStyle='rgba(202,219,245,'+(.08+.45*random())+')'
let scatter=.002+.03*random()**6
for(let i=0;i<510;i++){
let u=(i+random())/510,x=u*1.22-.11
let y=.50+.19*Math.sin(6*x+v*3+t*.4)+.12*Math.cos(x*10-v*3+t*.7)+.09*Math.sin(4*v+3*x+t*.5)+.028*Math.sin(19*x+phase)
if(mode===1)y=.5+.24*Math.cos(8*x+v*5+t)*Math.sin(4*x+t*.2)+.18*(v-.5);if(mode===2)y=.5+.32*Math.sin(x*5+t+v*2)*Math.cos(6*x-v*3+t*.3);let r=(random()-.5)*scatter
let d=scale*(.00035+.0009*random()**3)
ctx.fillRect((x+r)*w,(y+r)*h,d,d)
}}
}
let last=0
function frame(now){if(playing&&now-last>40){time+=Math.min(now-last,80)*.00032;last=now;draw()}requestAnimationFrame(frame)}
addEventListener('resize',size);size();requestAnimationFrame(frame)
