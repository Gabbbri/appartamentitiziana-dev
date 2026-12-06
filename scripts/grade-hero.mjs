import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

// Reproducible photographic grade. No generated scenery or removed buildings.
const source='public/photos/Carciato/webp/Tetto-1520.webp';
const out='public/photos';
await mkdir(out,{recursive:true});
const original=await sharp(source).metadata();
const top=Math.round(original.height*.095),bottom=Math.round(original.height*.728);
const {data,info}=await sharp(source).extract({left:0,top,width:original.width,height:bottom-top}).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const smooth=(x,a,b)=>{const z=clamp((x-a)/(b-a));return z*z*(3-2*z)};
for(let i=0;i<data.length;i+=3){
 const r=data[i]/255,g=data[i+1]/255,b=data[i+2]/255;
 const max=Math.max(r,g,b),min=Math.min(r,g,b),delta=max-min;
 let h=0,s=max?delta/max:0,v=max;
 if(delta){h=(max===r?(g-b)/delta:max===g?2+(b-r)/delta:4+(r-g)/delta)/6;h=(h+1)%1}
 const y=(top+Math.floor(i/3/info.width))/original.height;
 const blue=smooth(h,.48,.54)*(1-smooth(h,.68,.74))*smooth(s,.14,.42);
 const veg=smooth(h,.095,.15)*(1-smooth(h,.38,.45))*smooth(s,.10,.31)*smooth(y,.30,.40)*(1-smooth(y,.64,.74))*(1-smooth(v,.72,.92));
 h=(h+.075*veg*(1-smooth(h,.26,.4)))%1;
 s=clamp(s*(1+.19*blue+.24*veg),0,.96);
 v=clamp(v+.18*veg*(1-v)+.055*blue*(1-v));
 v=clamp(v+.13*v*Math.pow(1-v,1.4));
 const c=v*s,x=c*(1-Math.abs((h*6)%2-1)),m=v-c;
 const rgb=[[c,x,0],[x,c,0],[0,c,x],[0,x,c],[x,0,c],[c,0,x]][Math.min(5,Math.floor(h*6))];
 data[i]=Math.round((rgb[0]+m)*255);data[i+1]=Math.round((rgb[1]+m)*255);data[i+2]=Math.round((rgb[2]+m)*255);
}
for(const width of [960,1520,1920]){
 await sharp(data,{raw:{width:info.width,height:info.height,channels:3}})
  .resize({width,kernel:'lanczos3'}).sharpen({sigma:.85,m1:.5,m2:1.6})
  .webp({quality:88,effort:5}).toFile(out+'/hero-carciato-'+width+'.webp');
}
console.log('Hero photo graded:',info.width+'×'+info.height,'source crop; responsive WebP output.');
