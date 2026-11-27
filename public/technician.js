(function(root){
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const LANGS=['ru','en','de','fr','zh','ja'];
  const STR={
    ru:{title:'Режим техника',close:'Закрыть настройки',block:'Заблокировать станцию',unblock:'Снять блокировку',blocked:'Станция заблокирована',waitBracelet:'Приложите браслет техника',port:'Подсветка · COM-порт',auto:'Автоматически',off:'Отключена',apply:'Применить',refresh:'Обновить',connected:'Arduino подключена',disconnected:'Arduino не подключена',sides:'Стороны',sidesHint:'Загорится сторона игрока 1. Проверьте, совпадает ли она со стороной на экране.',sideLeft:'Левая',sideRight:'Правая',sideStop:'Стоп',swap:'Поменять стороны LED',swapNote:'Включите, если победитель подсвечивается на противоположной стороне.',savedNote:'Настройки сохраняются автоматически.',STAFF_REQUIRED:'Требуется браслет техника.',INVALID_PORT:'Некорректный COM-порт.',INVALID_LANGUAGE:'Некорректный язык.',INVALID_SETTINGS:'Некорректные настройки.',UNKNOWN_COMMAND:'Неизвестная команда.',SETTINGS_INVALID:'Не удалось прочитать настройки.',GATEWAY_OFFLINE:'Нет связи с Gateway.'},
    en:{title:'Technician mode',close:'Close settings',block:'Block station',unblock:'Unblock station',blocked:'Station blocked',waitBracelet:'Scan the technician bracelet',port:'Lighting · COM port',auto:'Automatic',off:'Disabled',apply:'Apply',refresh:'Refresh',connected:'Arduino connected',disconnected:'Arduino not connected',sides:'Sides',sidesHint:'Player 1 side lights up. Check that it matches the side on screen.',sideLeft:'Left',sideRight:'Right',sideStop:'Stop',swap:'Swap LED sides',swapNote:'Enable if the winner lights up on the opposite side.',savedNote:'Settings are saved automatically.',STAFF_REQUIRED:'Technician bracelet required.',INVALID_PORT:'Invalid COM port.',INVALID_LANGUAGE:'Invalid language.',INVALID_SETTINGS:'Invalid settings.',UNKNOWN_COMMAND:'Unknown command.',SETTINGS_INVALID:'Settings could not be read.',GATEWAY_OFFLINE:'No connection to Gateway.'},
    de:{title:'Technikmodus',close:'Einstellungen schließen',block:'Station sperren',unblock:'Station entsperren',blocked:'Station gesperrt',waitBracelet:'Techniker-Armband scannen',port:'Beleuchtung · COM-Port',auto:'Automatisch',off:'Aus',apply:'Anwenden',refresh:'Aktualisieren',connected:'Arduino verbunden',disconnected:'Arduino nicht verbunden',sides:'Seiten',sidesHint:'Die Seite von Spieler 1 leuchtet. Prüfe die Übereinstimmung mit dem Bildschirm.',sideLeft:'Links',sideRight:'Rechts',sideStop:'Stopp',swap:'LED-Seiten tauschen',swapNote:'Aktivieren, wenn der Sieger auf der gegenüberliegenden Seite leuchtet.',savedNote:'Einstellungen werden automatisch gespeichert.',STAFF_REQUIRED:'Techniker-Armband erforderlich.',INVALID_PORT:'Ungültiger COM-Port.',INVALID_LANGUAGE:'Ungültige Sprache.',INVALID_SETTINGS:'Ungültige Einstellungen.',UNKNOWN_COMMAND:'Unbekannter Befehl.',SETTINGS_INVALID:'Einstellungen konnten nicht gelesen werden.',GATEWAY_OFFLINE:'Keine Verbindung zum Gateway.'},
    fr:{title:'Mode technicien',close:'Fermer les réglages',block:'Bloquer la station',unblock:'Débloquer la station',blocked:'Station bloquée',waitBracelet:'Scannez le bracelet technicien',port:'Éclairage · Port COM',auto:'Automatique',off:'Désactivé',apply:'Appliquer',refresh:'Actualiser',connected:'Arduino connectée',disconnected:'Arduino non connectée',sides:'Côtés',sidesHint:'Le côté du joueur 1 s’allume. Vérifiez qu’il correspond à l’écran.',sideLeft:'Gauche',sideRight:'Droite',sideStop:'Arrêter',swap:'Inverser les côtés LED',swapNote:'Activez si le gagnant s’allume du côté opposé.',savedNote:'Les réglages sont enregistrés automatiquement.',STAFF_REQUIRED:'Bracelet technicien requis.',INVALID_PORT:'Port COM invalide.',INVALID_LANGUAGE:'Langue invalide.',INVALID_SETTINGS:'Réglages invalides.',UNKNOWN_COMMAND:'Commande inconnue.',SETTINGS_INVALID:'Réglages illisibles.',GATEWAY_OFFLINE:'Pas de connexion au Gateway.'},
    zh:{title:'技术员模式',close:'关闭设置',block:'锁定站点',unblock:'解锁站点',blocked:'站点已锁定',waitBracelet:'请扫描技术员手环',port:'灯光 · COM端口',auto:'自动',off:'关闭',apply:'应用',refresh:'刷新',connected:'Arduino已连接',disconnected:'Arduino未连接',sides:'两侧',sidesHint:'玩家1的一侧会亮起。请检查是否与屏幕方向一致。',sideLeft:'左',sideRight:'右',sideStop:'停止',swap:'交换LED两侧',swapNote:'如果获胜者在相反一侧亮起，请启用。',savedNote:'设置会自动保存。',STAFF_REQUIRED:'需要技术员手环。',INVALID_PORT:'COM端口无效。',INVALID_LANGUAGE:'语言无效。',INVALID_SETTINGS:'设置无效。',UNKNOWN_COMMAND:'未知命令。',SETTINGS_INVALID:'无法读取设置。',GATEWAY_OFFLINE:'未连接 Gateway。'},
    ja:{title:'技術者モード',close:'設定を閉じる',block:'ステーションをロック',unblock:'ロック解除',blocked:'ステーションはロック中',waitBracelet:'技術者リストバンドをスキャン',port:'照明 · COMポート',auto:'自動',off:'オフ',apply:'適用',refresh:'更新',connected:'Arduino接続済み',disconnected:'Arduino未接続',sides:'左右',sidesHint:'プレイヤー1側が点灯します。画面の向きと一致するか確認してください。',sideLeft:'左',sideRight:'右',sideStop:'停止',swap:'LEDの左右を入れ替える',swapNote:'勝者が反対側に点灯する場合に有効にします。',savedNote:'設定は自動的に保存されます。',STAFF_REQUIRED:'技術者リストバンドが必要です。',INVALID_PORT:'COMポートが無効です。',INVALID_LANGUAGE:'言語が無効です。',INVALID_SETTINGS:'設定が無効です。',UNKNOWN_COMMAND:'不明なコマンドです。',SETTINGS_INVALID:'設定を読み取れません。',GATEWAY_OFFLINE:'Gateway に接続されていません。'}
  };
  const portOptions=(current,ports,t)=>{const list=[`<option value="off"${current==='off'?' selected':''}>${esc(t.off)}</option>`,`<option value="auto"${current==='auto'?' selected':''}>${esc(t.auto)}</option>`];for(const port of ports||[])list.push(`<option value="${esc(port)}"${port===current?' selected':''}>${esc(port)}</option>`);return list.join('')};
  class TechnicianView{
    constructor(api,role){
      this.api=api;this.role=role;this.element=document.createElement('div');this.element.className='technician-root';this.element.hidden=true;document.body.append(this.element);
      this.element.addEventListener('click',async e=>{
        if(role!=='control')return;
        const toggle=e.target.closest('[data-tech-lang-toggle]');if(toggle){this.element.querySelector('.tech-language')?.classList.toggle('open');return}
        const language=e.target.closest('[data-tech-language]');if(language){try{this.update(await api.technicianCommand({type:'language',language:language.dataset.techLanguage}))}catch(error){this.err(error)}return}
        const button=e.target.closest('[data-tech]');if(!button||button.disabled)return;
        const command={type:button.dataset.tech};
        if(command.type==='port')command.port=this.element.querySelector('[data-port]').value;
        if(command.type==='side-test')command.side=button.dataset.side||null;
        try{this.update(await api.technicianCommand(command))}catch(error){this.err(error)}
      });
      this.element.addEventListener('change',async e=>{
        if(role!=='control')return;const box=e.target.closest('[data-side-swap]');if(!box)return;
        try{this.update(await api.technicianCommand({type:'side-swap',value:box.checked}))}catch(error){this.err(error)}
      });
      document.addEventListener('click',e=>{const box=this.element.querySelector('.tech-language');if(box?.classList.contains('open')&&!e.target.closest('.tech-language'))box.classList.remove('open')});
    }
    err(error){const box=this.element.querySelector('[data-tech-error]');if(box)box.textContent=error.message}
    update(state){
      this.state=state;const{staff,blocked,settings}=state,t=STR[settings.language]||STR.ru;
      this.element.hidden=this.role!=='control'||(!staff&&!blocked);
      if(this.element.hidden){this.key='';this.element.innerHTML='';return}
      if(!staff){this.key='';this.element.innerHTML=`<section class="tech-blocked"><small>TNT</small><h1>${esc(t.blocked)}</h1><p>${esc(t.waitBracelet)}</p></section>`;return}
      const key=JSON.stringify([staff,blocked,settings,state.error,state.led.connected,state.led.path,state.ports]);
      if(key===this.key)return;
      this.key=key;
      const status=state.led.connected?t.connected:t.disconnected,disabled='';
      this.element.innerHTML=`<section class="tech-screen"><header class="tech-header"><div><small>TNT / SERVICE</small><h1>${esc(t.title)}</h1><p>${esc(staff.name)}</p></div><div class="tech-header-actions"><div class="tech-language"><button class="tech-lang-main" data-tech-lang-toggle aria-label="Language"><span class="flag flag-${settings.language}"></span></button><div class="tech-lang-list">${LANGS.map(code=>`<button data-tech-language="${code}" class="${code===settings.language?'selected':''}" aria-label="${code}"><span class="flag flag-${code}"></span></button>`).join('')}</div></div><button data-tech="close" ${disabled}>${esc(t.close)} ×</button></div></header>
        <div class="tech-toolbar"><label>${esc(t.port)}<div class="tech-port"><select data-port aria-label="COM">${portOptions(settings.ledPort,state.ports,t)}</select><button data-tech="port" ${disabled}>${esc(t.apply)}</button><button data-tech="ports" aria-label="${esc(t.refresh)}" ${disabled}>↻</button></div></label><button data-tech="${blocked?'unblock':'block'}" ${disabled}>${blocked?esc(t.unblock):esc(t.block)}</button></div>
        <div class="tech-status"><span class="${state.led.connected?'connected':''}">● ${status} · ${esc(state.led.path||settings.ledPort)}</span></div>
        <div class="tech-sides"><div><b>${esc(t.sides)}</b><p>${esc(t.sidesHint)}</p></div><div class="tech-sides-actions"><button data-tech="side-test" data-side="left" ${disabled}>← ${esc(t.sideLeft)}</button><button data-tech="side-test" data-side="right" ${disabled}>${esc(t.sideRight)} →</button><button class="secondary" data-tech="side-test" data-side="" ${disabled}>${esc(t.sideStop)}</button><label class="tech-check"><input type="checkbox" data-side-swap ${settings.sideSwap?'checked':''} ${disabled}> ${esc(t.swap)}</label><small>${esc(t.swapNote)}</small></div></div>
        <footer><span>${esc(t.savedNote)}</span><strong data-tech-error role="alert">${esc(t[state.error]||state.error||state.led.error||'')}</strong></footer></section>`;
    }
  }
  root.TntTechnician=TechnicianView;
})(window);
