(function(root){
  'use strict';
  // Finger order: left pinky..thumb, right thumb..pinky.
  const fingerNames=Object.freeze(['left little','left ring','left middle','left index','left thumb','right thumb','right index','right middle','right ring','right little']);
  const fingerMap=Object.freeze({q:0,a:0,z:0,'1':0,tab:0,capslock:0,shift:0,w:1,s:1,x:1,'2':1,e:2,d:2,c:2,'3':2,r:3,f:3,v:3,t:3,g:3,b:3,'4':3,'5':3,y:6,h:6,n:6,u:6,j:6,m:6,'6':6,'7':6,i:7,k:7,',':7,'8':7,o:8,l:8,'.':8,'9':8,p:9,';':9,'/':9,'0':9,'[':9,']':9,"'":9,'-':9,'=':9,'\\':9,enter:9,backspace:9});
  function keyFingers(key){const normalized=key.toLowerCase();if(normalized===' ')return [4,5];return fingerMap[normalized]===undefined?[]:[fingerMap[normalized]]}
  function rotation(pointer,yaw=0,pitch=0){return {yaw:yaw+pointer.x*.22,pitch:pitch-pointer.y*.12}}
  function dragRotation(yaw,pitch,dx,dy){return {yaw:Math.max(-.55,Math.min(.55,yaw+dx*.008)),pitch:Math.max(-.55,Math.min(.55,pitch-dy*.006))}}
  function project(x,y,z,angles){const ca=Math.cos(angles.yaw),sa=Math.sin(angles.yaw),cp=Math.cos(angles.pitch),sp=Math.sin(angles.pitch);const xx=x*ca+z*sa,zz=-x*sa+z*ca;return {x:xx,y:y*cp-zz*sp,z:y*sp+zz*cp}}
  function sourceIndex(column,row,cols,rows,width,height){return Math.min(height-1,Math.floor((row+.5)/rows*height))*width+Math.min(width-1,Math.floor((column+.5)/cols*width))}
  function handGeometry(side,flexes){const direction=side==='left'?1:-1,center=side==='left'?-66:66;const palm=[[-24,0],[24,0],[31,-40],[17,-55],[-20,-51],[-31,-33],[-24,0]].map(([x,y])=>[center+x*direction,y]);const fingers=[];for(let f=0;f<5;f++){const index=side==='left'?f:9-f,curl=Math.max(0,Math.min(1,flexes[index]||0));const baseX=center+(f*11-22)*direction,baseY=f===4?-27:-48,length=[31,43,47,38,27][f],tipX=baseX+(f===4?18*direction:0),tipY=baseY-length+curl*length*.68;fingers.push({index,name:fingerNames[index],curl,joints:[[baseX,baseY],[baseX-3*direction,baseY-length*.38+curl*length*.14],[tipX-3*direction,tipY+9],[tipX,tipY],[tipX+4*direction,tipY+2],[baseX+4*direction,baseY]]})}return {side,center,direction,palm,fingers}}
  const model=Object.freeze({fingerNames,fingerMap,keyFingers,rotation,dragRotation,project,sourceIndex,handGeometry});
  if(typeof module!=='undefined'&&module.exports)module.exports=model;else root.PortfolioInput=model;
})(typeof globalThis!=='undefined'?globalThis:this);
