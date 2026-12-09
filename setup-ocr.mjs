// One-time setup: downloads public dependencies only, never financial data.
import {execFileSync} from "node:child_process";
import {mkdirSync,cpSync,readdirSync,existsSync} from "node:fs";
import {join,dirname} from "node:path";
import {fileURLToPath} from "node:url";
const root=dirname(fileURLToPath(import.meta.url)),cache=join(root,".ocr-deps"),vendor=join(root,"vendor");
mkdirSync(cache,{recursive:true});
execFileSync(process.platform==="win32"?"npm.cmd":"npm",["install","--prefix",cache,"--ignore-scripts","--omit=optional","--no-audit","--no-fund","--save-exact","tesseract.js@6.0.1","tesseract.js-core@6.1.0","@tesseract.js-data/eng@1.0.0","pdfjs-dist@4.10.38"],{stdio:"inherit",shell:process.platform==="win32"});
const nm=join(cache,"node_modules"),copy=(a,b)=>{mkdirSync(dirname(b),{recursive:true});cpSync(a,b,{recursive:true});};
for(const file of ["tesseract.min.js","worker.min.js"])copy(join(nm,"tesseract.js","dist",file),join(vendor,"tesseract",file));
for(const file of readdirSync(join(nm,"tesseract.js-core")))if(/\.wasm(\.js)?$/.test(file))copy(join(nm,"tesseract.js-core",file),join(vendor,"tesseract","core",file));
copy(join(nm,"@tesseract.js-data","eng","4.0.0_best_int","eng.traineddata.gz"),join(vendor,"tesseract","lang","eng.traineddata.gz"));
for(const file of ["pdf.mjs","pdf.worker.mjs"])copy(join(nm,"pdfjs-dist","build",file),join(vendor,"pdf",file));
for(const dir of ["cmaps","standard_fonts","wasm"])if(existsSync(join(nm,"pdfjs-dist",dir)))copy(join(nm,"pdfjs-dist",dir),join(vendor,"pdf",dir));
for(const pkg of ["tesseract.js","tesseract.js-core","@tesseract.js-data/eng","pdfjs-dist"])for(const file of readdirSync(join(nm,pkg)))if(/^(license|notice|copying)(\.|$)/i.test(file))copy(join(nm,pkg,file),join(vendor,"licenses",pkg.replaceAll("/","_")+"-"+file));
console.log("Assets installed. Run node serve-local.mjs.");
