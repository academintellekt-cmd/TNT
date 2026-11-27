const fs=require('fs'),path=require('path'),{EventEmitter}=require('events');
const LANGUAGES=['ru','en','de','fr','zh','ja'];
class Technician extends EventEmitter{
  constructor({file,language='ru',ledPort='auto'}={}){
    super();this.file=file;
    this.settings={language,ledPort,sideSwap:false};
    this.staff=null;this.blocked=false;this.error='';this.ports=[];this.led={connected:false};this.sideTest=null;
    if(file&&fs.existsSync(file))try{
      const saved=JSON.parse(fs.readFileSync(file,'utf8'));
      this.validate({...this.settings,...saved});
      this.settings={...this.settings,...saved};
    }catch{this.error='SETTINGS_INVALID'}
  }
  validate(s){
    if(!LANGUAGES.includes(s.language))throw Error('INVALID_LANGUAGE');
    if(!/^(off|auto|COM[1-9]\d*)$/i.test(s.ledPort))throw Error('INVALID_PORT');
    if(typeof s.sideSwap!=='boolean')throw Error('INVALID_SETTINGS');
  }
  save(patch){
    const next={...this.settings,...patch};this.validate(next);
    if(this.file){fs.mkdirSync(path.dirname(this.file),{recursive:true});const tmp=this.file+'.tmp';fs.writeFileSync(tmp,JSON.stringify(next,null,2)+'\n');fs.renameSync(tmp,this.file)}
    this.settings=next;this.emit('settings',next);
  }
  snapshot(){return{staff:this.staff,blocked:this.blocked,settings:this.settings,error:this.error,ports:this.ports,led:this.led,sideTest:this.sideTest}}
  publish(){this.emit('change',this.snapshot())}
  gateway({staff=null,blocked=false,error=''}={}){
    const was=!!this.staff;this.staff=staff?.role==='technician'?staff:null;this.blocked=!!blocked;this.error=error;
    if(this.staff&&!was){this.sideTest=null;this.emit('enter')}
    if(!this.staff)this.sideTest=null;
    this.publish();
  }
  ledStatus(status){this.led=status;this.publish()}
  command(x){
    if(!this.staff)throw Error('STAFF_REQUIRED');this.error='';
    if(x.type==='language')this.save({language:String(x.language||'')});
    else if(x.type==='port'){this.save({ledPort:String(x.port||'').trim().toUpperCase().replace(/^OFF$/,'off').replace(/^AUTO$/,'auto')});this.emit('port',this.settings.ledPort)}
    else if(x.type==='ports')this.emit('ports');
    else if(x.type==='side-test'){this.sideTest=['left','right'].includes(x.side)?x.side:null;this.emit('side-test',this.sideTest)}
    else if(x.type==='side-swap'){this.save({sideSwap:!!x.value});this.emit('side-swap',this.settings.sideSwap)}
    else if(['close','block','unblock'].includes(x.type))this.emit('gateway-command',x.type);
    else throw Error('UNKNOWN_COMMAND');
    this.publish();return this.snapshot();
  }
}
module.exports={Technician,LANGUAGES};
