// Derleme: node build.js  (terser ve csso gerekir) -> dist/kss.min.js
const fs=require('fs'),r=f=>fs.readFileSync('src/'+f,'utf8');
const nm=process.env.NM?process.env.NM.split(':'):[];
const al=m=>{for(const p of nm){try{return require(p+'/'+m)}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e}}return require(m)};
const {minify}=al('terser'),csso=al('csso');
const V=require('./package.json').version;
const css=csso.minify(r('stil.css')+'\n'+r('ek.css'),{restructure:false}).css;
const src='(function(){'+r('bas.js').replace('VERSION',V).replace('CSS_METNI',()=>JSON.stringify(css)).replace('SABLON',()=>JSON.stringify(r('sablon.html')))+'\n'+r('app.js')+'\n'+r('son.js')+'})();';
minify(src,{compress:true,mangle:true,format:{comments:false,ascii_only:false}}).then(o=>{fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/kss.min.js','/*! Kartvizit Sepeti Siparis Sihirbazi v'+V+' - MIT - https://github.com/msarikayapro/kartvizitsepeti-siparis-sihirbazi */\n'+o.code+'\n');console.log(fs.statSync('dist/kss.min.js').size)});
