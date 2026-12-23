export const TRACK={length:6000,segments:120,curve(i){return Math.sin(i*.071)*.8+Math.sin(i*.023)*.55},height(i){return Math.sin(i*.05)*.8}};
export function roadPoint(progress,lateral=0){let z=(progress%TRACK.length)/TRACK.length*TRACK.segments,i=Math.floor(z),f=z-i;let curve=TRACK.curve(i)+TRACK.curve(i+1)*f;return {x:curve*230+lateral*520,y:0,curve,index:i}}
export function drawCoast(c,t){let sky=c.createLinearGradient(0,0,0,460);[['#321b63',0],['#b63d82',.42],['#ff7656',.77],['#ffc36a',1]].forEach(([v,p])=>sky.addColorStop(p,v));c.fillStyle=sky;c.fillRect(0,0,1280,470);c.fillStyle='#ffe47d';c.beginPath();c.arc(960,245,84,0,7);c.fill();c.fillStyle='#ea6a7c';c.fillRect(0,340,1280,185);for(let i=0;i<48;i++){let x=(i*173+t*12)%1280;c.fillStyle=`rgba(255,244,166,${.2+(i%4)*.1})`;c.fillRect(x,360+i%8*17,26,3)}
// layered coastal cliffs
for(let a=0;a<3;a++){c.fillStyle=['#603765','#442c58','#302b4b'][a];c.beginPath();c.moveTo(0,400+a*18);for(let x=0;x<=1280;x+=70)c.lineTo(x,330+a*22+Math.sin(x*.013+a)*48);c.lineTo(1280,510);c.lineTo(0,510);c.fill()}
// pseudo perspective road bands with bending horizon
c.fillStyle='#252a3c';c.fillRect(0,500,1280,220);let horizon=400;for(let row=0;row<20;row++){let y=horizon+row*16,w=130+row*34,shift=Math.sin(t*.25+row*.12)*22;let bend=shift+Math.sin(row*.15)*row*3;c.fillStyle=row%2?'#404252':'#363a4a';c.beginPath();c.moveTo(640-w+bend,y);c.lineTo(640+w+bend,y);c.lineTo(640+w+18+bend,y+16);c.lineTo(640-w-18+bend,y+16);c.fill();c.fillStyle=row%2?'#fff1d5':'#e44c60';c.fillRect(640-w-17+bend,y,16,16);c.fillStyle=row%2?'#e44c60':'#fff1d5';c.fillRect(640+w+bend,y,16,16)}
// curve edges and center dashes
c.strokeStyle='#ffe9c7';c.lineWidth=4;c.setLineDash([25,24]);c.beginPath();c.moveTo(640,405);c.lineTo(640,720);c.stroke();c.setLineDash([]);
// palm silhouettes
for(let i=0;i<9;i++){let side=i%2?-1:1,x=side*(70+i*63),y=390+(i%3)*19;c.strokeStyle='#342843';c.lineWidth=8;c.beginPath();c.moveTo(x,y+75);c.lineTo(x+side*12,y);c.stroke();for(let k=0;k<6;k++){c.strokeStyle=k%2?'#184f51':'#22665b';c.lineWidth=5;c.beginPath();c.moveTo(x+side*12,y);c.quadraticCurveTo(x+side*(35+k*4),y-34-k%2*8,x+side*(54+k*8),y-18);c.stroke()}}
// lighthouse and grandstand silhouette
c.fillStyle='#f8dfbc';c.fillRect(1130,310,30,105);c.fillStyle='#f4c354';c.fillRect(1124,300,42,14);c.fillStyle='#fff';c.fillRect(1137,320,13,12);c.fillStyle='#30223f';c.fillRect(60,391,190,64);for(let x=68;x<245;x+=18){c.fillStyle='#ff576b';c.fillRect(x,402,10,48)}c.fillStyle='#ffe56a';c.font='bold 15px sans-serif';c.fillText('SHORELINE GP',78,389)}
