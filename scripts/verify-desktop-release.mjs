import {createHash} from 'node:crypto';
import {createReadStream,existsSync,mkdirSync,mkdtempSync,readdirSync,readFileSync,rmSync,statSync,writeFileSync} from 'node:fs';
import {join,resolve,basename} from 'node:path';
import {tmpdir} from 'node:os';
import {execFileSync,spawn} from 'node:child_process';
import {once} from 'node:events';
const platform=process.platform;if(!['darwin','win32'].includes(platform))throw Error('Native release verification requires macOS or Windows');
const evidence=resolve('release-evidence');mkdirSync(evidence,{recursive:true});const scratch=mkdtempSync(join(tmpdir(),'prepatlas-release-'));
const report={platform,arch:process.arch,commit:process.env.GITHUB_SHA||'local',installer:null,sha256:null,bytes:0,packageCheck:false,frontendReady:false,launchMs:null,limitations:'Administrative extraction or read-only DMG mount and native IPC startup acknowledgement; Gatekeeper approval on a fresh Mac, clean-machine installation, offline native launch and interactive UI checks require separate testing.'};
const walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(d,e.name)):[join(d,e.name)]);
const run=(bin,args)=>execFileSync(bin,args,{encoding:'utf8',timeout:180000,stdio:['ignore','pipe','pipe']});
const hash=async p=>{const h=createHash('sha256');for await(const chunk of createReadStream(p))h.update(chunk);return h.digest('hex')};
const delay=ms=>new Promise(r=>setTimeout(r,ms));
let mounted=false,child=null;const mount=join(scratch,'mount');
try{
 const ext=platform==='darwin'?'.dmg':'.msi',files=walk(resolve('src-tauri/target/release/bundle')).filter(p=>p.toLowerCase().endsWith(ext));if(files.length!==1)throw Error('Expected exactly one '+ext+' installer, found '+files.length);
 const installer=files[0];report.installer=basename(installer);report.bytes=statSync(installer).size;report.sha256=await hash(installer);writeFileSync(join(evidence,'SHA256SUMS.txt'),report.sha256+'  '+report.installer+'\n');
 let executable;
 if(platform==='darwin'){
  run('hdiutil',['verify',installer]);mkdirSync(mount);run('hdiutil',['attach','-readonly','-nobrowse','-mountpoint',mount,installer]);mounted=true;
  const app = join(mount, 'PrepAtlas.app');
  if (!existsSync(join(app, 'Contents', '_CodeSignature', 'CodeResources'))) {
    throw Error('Missing app bundle resource signature in the packaged DMG');
  }
  run('codesign', ['--verify', '--deep', '--strict', '--verbose=2', app]);
  report.bundleSignatureVerified = true;
  const plist=join(app,'Contents','Info.plist');const name=run('/usr/libexec/PlistBuddy',['-c','Print CFBundleExecutable',plist]).trim();executable=join(app,'Contents','MacOS',name);report.binary=run('file',[executable]).trim();const identifier=run('/usr/libexec/PlistBuddy',['-c','Print CFBundleIdentifier',plist]).trim();if(identifier!=='com.prepatlas.desktop')throw Error('Unexpected bundle identifier');
 }else{
  const extracted=join(scratch,'extract');mkdirSync(extracted);const log=join(evidence,'msi-extraction.log');
  run('msiexec.exe',['/a',installer,'/qn','TARGETDIR='+extracted,'/l*v',log]);const bins=walk(extracted).filter(p=>basename(p).toLowerCase()==='prepatlas.exe');if(bins.length!==1)throw Error('Expected one packaged PrepAtlas executable');executable=bins[0];
 }
 if(!existsSync(executable)||statSync(executable).size===0)throw Error('Missing application binary');
 report.packageCheck=true;
 const marker=join(scratch,'frontend-ready.txt'),start=Date.now();child=spawn(executable,[],{cwd:scratch,env:{...process.env,PREPATLAS_SMOKE_READY_FILE:marker},stdio:'ignore',windowsHide:false});
 let spawnError=null;child.on('error',e=>{spawnError=e});for(let i=0;i<120;i++){if(spawnError)throw spawnError;if(existsSync(marker)&&readFileSync(marker,'utf8')==='prepatlas-frontend-ready-v1\n'){report.frontendReady=true;report.launchMs=Date.now()-start;break}if(child.exitCode!==null)throw Error('Native process exited before frontend ready: '+child.exitCode);await delay(500)}
 if(!report.frontendReady)throw Error('Native frontend did not acknowledge startup within 60 seconds');
 console.log(JSON.stringify(report,null,2));
}catch(e){report.error=String(e);process.exitCode=1}
finally{
 if(child&&child.exitCode===null&&child.signalCode===null&&child.pid){const stopped=once(child,'exit').catch(()=>{});child.kill();await Promise.race([stopped,delay(5000)]);}
 if(mounted){try{run('hdiutil',['detach',mount])}catch(e){report.cleanupError=String(e);process.exitCode=1}}
 writeFileSync(join(evidence,'native-release-report.json'),JSON.stringify(report,null,2));try{rmSync(scratch,{recursive:true,force:true,maxRetries:3,retryDelay:300})}catch(e){console.warn(String(e))}
}
