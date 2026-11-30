/* 덩어리숲 · Korece Kelime Ormanı — © 2026 Wonju (원주). Tüm hakları saklıdır. */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const SPK='<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path class="sb" d="M3.4 9.3c0-.8.6-1.4 1.4-1.4h2.6l4.5-3.5c.9-.7 2.1-.1 2.1 1v13.2c0 1.1-1.2 1.7-2.1 1l-4.5-3.5H4.8c-.8 0-1.4-.6-1.4-1.4z" fill="currentColor"/><path d="M6.2 10.3h1.6" stroke="#fff" stroke-opacity=".55" stroke-width="1.3" stroke-linecap="round"/><path class="w1" d="M16.7 9.3c1.5 1.5 1.5 3.9 0 5.4" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/><path class="w2" d="M19.3 6.7c2.9 2.9 2.9 7.7 0 10.6" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
const CH=window.FOREST_CHAR;
const CFG=window.SITE_CONFIG||{};
const OWNER=CFG.owner||'Wonju Kim (원주)';
const CONTACT=(CFG.contact||'').trim(),KAKAO=(CFG.kakao||'').trim(),KAKAO_OPEN=(CFG.kakaoOpen||'').trim(),ASLI_YT=(CFG.asliYoutube||'').trim(),INSTA=(CFG.instagram||'').trim().replace(/^@/,'');

// ---------- kelimeler ----------
const isVerb=tr=>/m(?:[ae]k|aq|ək)(\b|\s|\)|,|$)/i.test(tr);
const LEVELS=(window.LEVELS||[]).map(L=>{
 const units=[],words=[],seenKo={};let unit=null,n=0;
 for(const raw of L.text.split('\n')){
  const line=raw.trim();if(!line)continue;
  if(line.startsWith('#')){unit={key:line.slice(1).trim(),words:[]};units.push(unit);continue}
  let [ko,tr,ps='',note='']=line.split('|').map(x=>x.trim());if(!ko||!tr)continue;
  if(!unit){unit={key:'1',words:[]};units.push(unit)}
  let id;const mx=ko.match(/^(.+)#(\d+)$/);
  if(mx){ko=mx[1];id=L.id+':'+ko+'#'+mx[2]}else{const base=L.id+':'+ko;seenKo[base]=(seenKo[base]||0)+1;id=seenKo[base]>1?base+'#'+seenKo[base]:base}n++;
  const w={id,ko,tr,lv:L.id,unit:unit.key,ui:units.length-1,verb:isVerb(tr),hanja:!!L.hanja,note,pairs:[]};
  w.pairs=ps.split(';').map(x=>x.trim()).filter(Boolean).map((p,j)=>{const k=p.indexOf('=');const pt=p.slice(k+1).trim();return {id:id+'~'+j,ko:p.slice(0,k).trim(),tr:pt,parent:w,verb:isVerb(pt)}}).filter(p=>p.ko&&p.tr);
  unit.words.push(w);words.push(w);
 }
 return {...L,units,words};
}).filter(L=>L.words.length);
// B1.1–B2.2 tek seviyede (kelime kimlikleri değişmez: ilerleme ve kontrol kayıtları korunur)
const GROUPS=[{id:'B1-B2',name:'B1–B2',parts:['B1.1','B1.2','B2.1','B2.2']}];
for(const G of GROUPS){const parts=G.parts.map(id=>LEVELS.find(L=>L.id===id)).filter(Boolean);if(!parts.length)continue;
 const units=[],words=[];
 // aynı konu başlıkları birleşir (kelime kimlikleri dosyada kalır), 50'den büyük konular eşit parçalara bölünür
 const byKey=new Map();parts.forEach(P=>P.units.forEach(u=>{if(!byKey.has(u.key))byKey.set(u.key,[]);byKey.get(u.key).push(...u.words)}));
 for(const [key,ws] of byKey){const n=Math.ceil(ws.length/50),size=Math.ceil(ws.length/n),cut=key.indexOf(' (');
  for(let k=0;k<n;k++){const part=ws.slice(k*size,(k+1)*size);if(!part.length)continue;
   const nk=n>1?(cut>0?key.slice(0,cut)+' '+(k+1)+key.slice(cut):key+' '+(k+1)):key;const nu={key:nk,words:part};units.push(nu);
   part.forEach(w=>{w.unit=nu.key;w.ui=units.length-1;w.grp=G.id;words.push(w)})}}
 parts.forEach(P=>LEVELS.splice(LEVELS.indexOf(P),1));LEVELS.push({id:G.id,name:G.name,units,words})}
LEVELS.forEach(L=>L.words.forEach(w=>{if(!w.grp)w.grp=L.id}));
const ORDER=['A1-A2','B1-B2','TOPIK1','TOPIK2','HANJA'];
LEVELS.sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id));
const ALL=LEVELS.flatMap(L=>L.words);
const lvOf=w=>(w.parent||w).grp;
const BYID=new Map();ALL.forEach(w=>{BYID.set(w.id,w);w.pairs.forEach(p=>BYID.set(p.id,p))});
const lvById=id=>LEVELS.find(L=>L.id===id)||LEVELS[0];
const norm=s=>s.toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-zçğıöşüâîûəxq0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const clash=(a,b)=>{const x=norm(a),y=norm(b);return !x||!y||x===y||x.includes(y)||y.includes(x)};

// ---------- dil ----------
const TX={
az:{sub:'Koreya dili söz meşəsi · A1–B2 · TOPIK Ⅰ·Ⅱ',a2hsT:'📲 Əsas ekrana əlavə et (tətbiq kimi istifadə et)',igSub:'Əlaqə və əməkdaşlıq',installBtn:'Əsas ekrana əlavə et',
 and1:'Bu səhifəni Chrome-da aç.',and2:'Yuxarı sağdakı ⋮ menyusuna toxun.',and3:'“Əsas ekrana əlavə et” və ya “Tətbiqi quraşdır” seçimini et.',
 ios1:'Bu səhifəni Safari-də aç.',ios2:'Aşağıdakı Paylaş düyməsinə (□↑) toxun.',ios3:'“Əsas ekrana əlavə et” (Add to Home Screen) seçimini et və “Əlavə et”ə toxun.',feedback:'💬 덩어리숲 mütəmadi olaraq yenilənəcək. Öyrənərkən çətinlik çəkdiyin bir şey və ya ehtiyac duyduğun bir funksiya olsa, bizə mütləq yaz!',rvH:'Söz yoxlaması (redaktor)',rvOpen:'Yoxlama rejimini aç',rvTitle:'Söz yoxlaması',rvSend:'Göndər',rvMean:'Azərbaycanca mənası',rvPairs:'Söz birləşmələri (koreyaca = azərbaycanca)',rvAdd:'+ Söz birləşməsi əlavə et',rvNote:'Qeyd (istəyə görə)',rvNotePh:'Məs. bu söz köhnədir, əvəzinə … daha təbiidir',rvEmpty:'Bu süzgəcdə söz yoxdur.',
 rvAll:'Hamısı',rvTodo:'Baxılmayıb',rvOkF:'Düzgün',rvEditF:'Düzəldildi',rvDelF:'Çıxarılacaq',rvNewF:'Yeni əlavə',rvOkBtn:'✓ Düzgün',rvSaveBtn:'✓ Yadda saxla',rvDelBtn:'🗑 Çıxar',rvUndel:'↺ Geri qaytar',
 rvStOk:'Düzgün',rvDraft:'✎ Yadda saxlanmayıb (qaralama)',rvStEdit:'Düzəldildi',rvStDel:'Çıxarılacaq',rvStat:(d,n,e,x)=>`Yoxlama: ${d} / ${n} · düzəldilən ${e} · çıxarılacaq ${x}`,
 rvxTitle:'Yoxlamanı göndər',rvxStat:(d,e,x)=>`Cəmi ${d} sözə baxıldı · ${e} düzəliş · ${x} çıxarma`,rvxHow:'Faylı Wonju-ya KakaoTalk və ya e-poçtla göndər. İşin telefonda yadda qalır, istədiyin vaxt davam edə bilərsən.',rvxShare:'Paylaş (KakaoTalk, e-poçt…)',rvxDown:'Faylı yüklə (.json)',rvxCsv:'Excel üçün yüklə (.csv)',rvxNoShare:'Bu brauzer paylaşmağı dəstəkləmir; faylı yükləyib göndər.',codex:'Bitki kitabçası',storyTitle:'Deongi-nin hekayəsi',
 story1:'Deongi (덩이) Koreyadakı 덩어리숲 meşəsindən gələn balaca bir könül toxumudur. Bir bahar küləyi onu uçurub Bakıya, Xəzər sahilindəki bulvarın nar bağına gətirdi.',
 story2:'Deongi koreyaca sözlərlə qidalanır: hər düzgün cavab bir damla qidadır. Söz öyrəndikcə cücərir, çiçək açır və sonda əfsanəvi bir bitkiyə çevrilir. Bığını Bakıdakı ilk dostu Elvin qardaş hədiyyə edib!',
 pathH:'Böyümə yolu',famH:'Bitki ailələri',
 path:[['Lv.1','Könül Toxumu','Səyahət başlayır. Deongi torpağa düşdü.'],['Lv.2','Könül Cücərtisi','İlk iki yarpaq çıxdı!'],['Lv.3','Ailə seçimi','6 bitki ailəsindən birini seçirsən.'],['Lv.4–9','Böyümə','Hər səviyyədə bir az da böyüyür.'],['Lv.10','Təkamül','Ailənin 3 yolundan birini seçirsən.'],['Lv.15','Sirli çevrilmə','İki sirli formadan birini seçirsən.'],['Lv.20','Əfsanəvi forma','Qədim və əfsanəvi bitkiyə çevrilir.']],
 kakaoOpen:'Açıq söhbət · 덩어리숲',famTxt:(f,mine)=>mine?`Sənin ailən: ${f}`:'Başqa ailə — kölgə kimi görünür.',locked:'Kilidlidir',lvReq:n=>`Lv.${n}`,cur:'İndi',music:'Musiqi',musicOn:'Fon musiqisi: Açıq',musicOff:'Fon musiqisi: Bağlı',notesH:'Yenilik qeydləri',notesBtn:'Nə yenilik var?',kakaoCopied:'Kopyalandı ✓',bizTitle:'Əməkdaşlıq və əlaqə',bizText:'Təşkilat və şirkətlərlə əməkdaşlıq, təhsil və məzmun tərəfdaşlığı üçün bizimlə əlaqə saxlaya bilərsiniz.',myProg:'İrəliləyiş cədvəlim',stLearned:'Öyrənildi',stReview:'Təkrar ediləcək',stNew:'Hələ öyrənilməyib',learned:'Öyrənilən',toReview:'Təkrar',bestStreak:'Ən yaxşı seriya',
 start:'Başla',quiz:'Test',cards:'Kartlar',review:n=>`Təkrar ${n}`,allUnits:'Bütün bölmələr',unitN:k=>{const m=k.match(/^(.+) · (\d+)$/);return m?`${m[1]} · Bölmə ${m[2]}`:/^\d+$/.test(k)?`Bölmə ${k}`:k},
 level:'Səviyyə',unit:'Bölmə',timerOn:'12 saniyə',timerOff:'Vaxt məhdudiyyəti yoxdur',timeLimit:'Vaxt məhdudiyyəti (test)',
 hint:'Düzgün mənaya toxun · klaviatura 1–4',qWord:'Bu sözün mənası nədir?',qPair:'Bu söz birləşməsinin mənası nədir?',qHanja:'Bu Çin heroqlifinin mənası nədir?',
 kNew:'✦ Yeni söz',kBase:'Söz',kRev:'↺ Təkrar',kBonus:'✦ Söz birləşməsi bonusu',kPairRev:'↺ Söz birləşməsi təkrarı',
 modeTimed:'Vaxtlı',modeFree:'Vaxtsız',sec:s=>`${s} san`,
 ok:'Yaxşı',right:'Düzdür!',streakT:n=>`Ardıcıl ${n} düzgün cavab!`,wrong:'Eybi yox, yenidən öyrənək',timeup:'Vaxt bitdi',
 plus:(x,s)=>`+${x} qida`+(s?` (seriya bonusu +${s})`:''),bonusFree:'Bonusda səhv etsən də problem deyil',willRepeat:'Təkrar siyahısına əlavə edildi',
 mine:'Sənin seçimin: ',
 askBonus:'Bu sözlə birlikdə işlənən ifadəni də öyrənək?',sayIt:'Dinlə və ucadan təkrar et.',
 bonusBtn:'Söz birləşməsi bonusu · +3 qida',skip:'Keç →',next:'Növbəti söz →',seeRes:'Nəticələrə bax',
 resTitle:'Tur bitdi!',resSub:(a,b)=>`${b} sualdan ${a} düzgün`,correct:'Düzgün',nutrient:'Qida',streak:'Ən uzun seriya',
 cardRes:'Kartlar bitdi!',cardSub:(a,b)=>`${b} kartdan ${a} dənəsini bilirsən`,known:'Bilirəm',unknown:'Bilmirəm',
 mistakes:'Təkrar ediləcəklər',noMistake:'Hamısı düzdür! Əla iş gördün.',home:'Ana səhifə',retryWrong:'Səhvləri təkrarla',
 tapFlip:'Çevirmək üçün toxun',tapBack:'Ön üzə qayıtmaq üçün toxun',cardHint:'Kartı çevir · sola sürüşdür: bilmirəm · sağa: bilirəm',
 kNoBtn:'↺ Bilmirəm',kYesBtn:'✓ Bilirəm',knownN:n=>`✓ ${n}`,
 welTitle:'덩어리숲-a xoş gəldin!',
 letter:'Əziz azərbaycanlı dostlarım, Koreya dilini həvəslə öyrənib TOPIK imtahanından mütləq keçməyinizi və bütün arzularınıza çatmağınızı diləyirəm!',
 sig:'— Koreyalı dostunuz Wonju (원주)',
 thanksPre:'Hazırlayanlar',roleMake:'Oyunun hazırlanması və dizaynı',roleCheck:'Söz siyahıları, yoxlama və düzəliş',thanksPost:'Zəhmətinə görə Aslıya çox təşəkkür edirik! 💚',
 how1:'Koreyaca sözə bax, dörd variantdan onun mənasını seç.',how2:'Düzgün cavabdan sonra söz birləşməsi bonusuna qatıl. Çevrilən kartlarla da öyrənə bilərsən.',how3:'Hər düzgün cavab qida verir və bitki dostun böyüyür.',
 namePh:'Bitki dostunun adı (istəyə görə)',nmTitle:'Bitki dostuna ad ver',nmSub:'İstədiyin vaxt dəyişə bilərsən. Boş qoysan, adı 덩이 olacaq.',nmSave:'Yadda saxla',nmCancel:'Ləğv et',nmHint:'Toxun, ad ver!',nmEdit:'Adı dəyiş',chromeTxt:'Bir tətbiqin içindəki brauzerdəsən. Səsli oxunuş üçün Chrome-da açmaq daha yaxşıdır.',openChrome:'Chrome-da aç',copy:'Kopyala',copied:'Kopyalandı ✓',
 rights:'Bütün hüquqlar qorunur.',biz:'Əməkdaşlıq',
 credit:'Oyunun hazırlanması və dizaynı: Wonju Kim · Söz siyahıları: Aslıhan Erdoğan',
 settings:'Parametrlər',lang:'Dil',roundSize:'Bir turdakı söz sayı',sizeAll:'Hamısı',sound:'Səs',sfxOn:'Effekt səsləri: Açıq',sfxOff:'Effekt səsləri: Bağlı',autoOn:'Sözü avtomatik oxu: Açıq',autoOff:'Sözü avtomatik oxu: Bağlı',test:'Səsi yoxla',voiceH:'Səs seçimi',vAuto:'Avtomatik (qadın səsi)',vGT:'Google Tərcümə səsi (qadın · internet)',vMale:'Kişi səsi',vLow1:'Bir az qalın səs',vLow2:'Qalın səs',vHQ:'təkmilləşdirilmiş',vHQ2:'premium',vOnline:'onlayn',noVoice:'Bu brauzerdə koreyaca səs tapılmadı. Chrome-da Google 한국의 səsindən istifadə edə bilərsən.',speedH:'Oxuma sürəti',rSlow2:'Çox yavaş',rSlow:'Yavaş',rNorm:'Normal',name:'Bitki dostunun adı',
 look:'Görünüş',guideH:'Tanıtım',guideBtn:'Tanıtıma yenidən bax',stacheOn:'Bığ: Var',stacheOff:'Bığ: Yoxdur',
 reset:'İrəliləyişi sıfırla',resetSure:'Əminsən? Yenidən toxun',msg:'Mesaj',settingsA:'Parametrlər',quit:'Çıx',listen:'Dinlə',
 lvUp:'Səviyyən artdı!',lvSub:n=>`Artıq Lv.${n}`,great:'Əla!',
 pickFam:'Lv.3 · Hansı bitki olsun?',pickFamSub:'Bitki dostunun ailəsini seç. Sonra dəyişmək olmaz.',
 pickRoute:'Lv.10 · Təkamül vaxtıdır!',pickRouteSub:'Hansı yolla böyüsün?',pickBranch:'Lv.15 · Sirli çevrilmə!',pickBranchSub:'İki yoldan birini seç.',
 xpLeft:(a,b)=>`${a} / ${b} qida`,
 seed:'Könül Toxumu',sprout:'Könül Cücərtisi',growing:x=>'Böyüyən '+x,magic:x=>'Sirli '+x,legend:x=>'Əfsanəvi '+x,
 nextGoal:L=>L<3?'Lv.3-də bitki ailəni seçəcəksən':L<10?'Lv.10-da təkamül keçəcək':L<15?'Lv.15-də sirli çevrilmə':L<20?'Lv.20-də əfsanəvi forma':'Ən yüksək formaya çatdın!',
 fam:{petal:'Könül Çiçəyi',mushroom:'Könül Göbələyi',succulent:'Könül Sukulenti',clover:'Könül Yarpağı',berry:'Könül Meyvəsi',tree:'Könül Ağacı'},
 route:{sunflower:'Qızıl Günəbaxan',rose:'Kraliça Qızılgül',hibiscus:'Cəsur Hibiskus',matsutake:'Kral Matsutake',horn:'Zərif Buynuzlu Göbələk',reishi:'Parlaq Reyşi',undulata:'Nəhəng Undulata',euphorbia:'Nazlı Südləyən',cactus:'Əzmkar Kaktus',lucky:'Bəxtəvər Dördyarpaq Yonca',silver:'Ay İşığı Yoncası',crimson:'Mehriban Qırmızı Yonca',strawberry:'Şirin Nəhəng Çiyələk',blueberry:'Ulduzlu Qaragilə',raspberry:'Canlı Moruq',oak:'Möhkəm Palıd',willow:'Küləkli Söyüd',ginkgo:'Qızıl Ginkqo'},
 way:'Yol'},
ko:{sub:'한국어 단어의 숲 · A1–B2 · TOPIK Ⅰ·Ⅱ',a2hsT:'📲 홈 화면에 추가하기 (앱처럼 쓰기)',igSub:'문의 및 협업',installBtn:'홈 화면에 추가',
 and1:'이 페이지를 Chrome에서 열어요.',and2:'오른쪽 위 ⋮ 메뉴를 눌러요.',and3:'“홈 화면에 추가” 또는 “앱 설치”를 골라요.',
 ios1:'이 페이지를 Safari에서 열어요.',ios2:'아래쪽 공유 버튼(□↑)을 눌러요.',ios3:'“홈 화면에 추가”를 고르고 “추가”를 눌러요.',feedback:'💬 덩어리숲은 앞으로도 꾸준히 업데이트돼요. 공부하면서 어려운 점이나 필요한 게 있으면 언제든 건의해 주세요!',rvH:'단어 검수 (편집자)',rvOpen:'검수 모드 열기',rvTitle:'단어 검수',rvSend:'보내기',rvMean:'아제르바이잔어 뜻',rvPairs:'짝꿍어휘 (한국어 = 아제르바이잔어)',rvAdd:'+ 짝꿍어휘 추가',rvNote:'메모 (선택)',rvNotePh:'예: 이 단어는 오래된 말, … 가 더 자연스러움',rvEmpty:'이 필터에 해당하는 단어가 없어요.',
 rvAll:'전체',rvTodo:'안 본 것',rvOkF:'맞음',rvEditF:'고침',rvDelF:'뺄 것',rvNewF:'새로 추가',rvOkBtn:'✓ 맞아요',rvSaveBtn:'✓ 저장',rvDelBtn:'🗑 빼기',rvUndel:'↺ 되돌리기',
 rvStOk:'맞음',rvDraft:'✎ 아직 저장 안 됨 (임시)',rvStEdit:'고침',rvStDel:'뺄 것',rvStat:(d,n,e,x)=>`검수 ${d} / ${n} · 고침 ${e} · 뺄 것 ${x}`,
 rvxTitle:'검수 결과 보내기',rvxStat:(d,e,x)=>`모두 ${d}개 확인 · 고침 ${e} · 뺄 것 ${x}`,rvxHow:'파일을 원주에게 카카오톡이나 이메일로 보내 주세요. 작업 내용은 휴대폰에 저장돼서 언제든 이어서 할 수 있어요.',rvxShare:'공유하기 (카카오톡, 이메일…)',rvxDown:'파일 내려받기 (.json)',rvxCsv:'엑셀용 내려받기 (.csv)',rvxNoShare:'이 브라우저는 공유를 지원하지 않아요. 파일을 내려받아 보내 주세요.',codex:'식물 도감',storyTitle:'덩이의 이야기',
 story1:'덩이는 한국의 덩어리숲에서 온 작은 마음씨예요. 어느 봄바람이 덩이를 바쿠, 카스피해 바닷가 불바르의 석류 정원까지 데려왔어요.',
 story2:'덩이는 한국어 단어를 먹고 자라요. 정답 하나가 양분 한 방울! 단어를 익힐수록 싹이 트고 꽃이 피고, 마침내 전설의 식물이 돼요. 콧수염은 바쿠에서 처음 사귄 친구, 엘빈 동생의 선물이에요!',
 pathH:'성장 단계',famH:'식물 계열',
 path:[['Lv.1','마음씨','여행이 시작돼요. 덩이가 땅에 떨어졌어요.'],['Lv.2','마음싹','첫 떡잎 두 장이 나왔어요!'],['Lv.3','계열 선택','6가지 식물 계열 중 하나를 골라요.'],['Lv.4–9','쑥쑥 성장','레벨마다 조금씩 커져요.'],['Lv.10','진화','계열마다 3가지 길 중 하나를 골라요.'],['Lv.15','신기한 변신','두 갈래 중 하나를 골라요.'],['Lv.20','전설의 모습','고대·전설의 식물로 변신해요.']],
 privacyBtn:'개인정보처리방침', kakaoOpen:'오픈채팅 · 덩어리숲',famTxt:(f,mine)=>mine?`나의 계열: ${f}`:'다른 계열이에요 — 그림자로 보여요.',locked:'잠김',lvReq:n=>`Lv.${n}`,cur:'지금',music:'음악',musicOn:'배경 음악: 켜짐',musicOff:'배경 음악: 꺼짐',notesH:'업데이트 노트',notesBtn:'새로운 내용 보기',kakaoCopied:'복사됨 ✓',bizTitle:'비즈니스 협업 · 문의',bizText:'기관·기업 협업, 교육·콘텐츠 제휴는 아래로 연락 주세요.',myProg:'나의 진도표',stLearned:'익힘',stReview:'다시 볼 단어',stNew:'아직 안 함',learned:'익힌 단어',toReview:'복습',bestStreak:'최고 연속',
 start:'시작하기',quiz:'퀴즈',cards:'카드',review:n=>`복습 ${n}`,allUnits:'전체 단원',unitN:k=>{const m=k.match(/^(.+) · (\d+)$/);return m?`${m[1]} · ${m[2]}단원`:/^\d+$/.test(k)?`${k}단원`:k},
 level:'단계',unit:'단원',timerOn:'12초',timerOff:'시간제한 없음',timeLimit:'제한 시간 (퀴즈)',
 hint:'알맞은 뜻을 누르세요 · 키보드 1–4',qWord:'이 단어의 뜻은 무엇일까요?',qPair:'이 짝꿍어휘의 뜻은 무엇일까요?',qHanja:'이 한자의 뜻은 무엇일까요?',
 kNew:'✦ 새 단어',kBase:'기본 단어',kRev:'↺ 복습 단어',kBonus:'✦ 짝꿍어휘 보너스',kPairRev:'↺ 짝꿍어휘 복습',
 modeTimed:'시간제한',modeFree:'시간제한 없음',sec:s=>`${s}초`,
 ok:'확인',right:'정답이에요!',streakT:n=>`${n}개 연속 정답!`,wrong:'다시 익히면 괜찮아요',timeup:'시간이 다 됐어요',
 plus:(x,s)=>`+${x} 양분`+(s?` (연속 보너스 +${s})`:''),bonusFree:'보너스는 틀려도 괜찮아요',willRepeat:'복습 목록에 넣었어요',
 mine:'내가 고른 답: ',
 askBonus:'이 단어와 함께 쓰는 표현도 익혀 볼까요?',sayIt:'발음을 듣고 한 번 따라 말해 보세요.',
 bonusBtn:'짝꿍어휘 도전 · +3 양분',skip:'건너뛰기 →',next:'다음 단어 →',seeRes:'학습 결과 보기',
 resTitle:'한 판 끝!',resSub:(a,b)=>`${b}문제 중 ${a}개 정답`,correct:'정답',nutrient:'양분',streak:'최고 연속',
 cardRes:'카드 끝!',cardSub:(a,b)=>`${b}장 중 ${a}장 알아요`,known:'알아요',unknown:'몰라요',
 mistakes:'다시 익힐 단어',noMistake:'모두 맞혔어요! 정말 잘했어요.',home:'처음으로',retryWrong:'틀린 것 다시',
 tapFlip:'눌러서 뒤집기',tapBack:'다시 누르면 앞면',cardHint:'카드를 뒤집어요 · 왼쪽으로 밀면 몰라요 · 오른쪽은 알아요',
 kNoBtn:'↺ 몰라요',kYesBtn:'✓ 알아요',knownN:n=>`✓ ${n}`,
 welTitle:'덩어리숲에 어서 오세요!',
 letter:'아제르바이잔 친구들, 한국어 열심히 공부해서 꼭 토픽을 합격하고 원하는 일 모두 이루기 바랍니다!',
 sig:'— 한국 친구 원주',
 thanksPre:'만든 사람들',roleMake:'게임 제작 및 기획',roleCheck:'단어 자료 · 검수 및 교정',thanksPost:'도와준 아슬르에게 정말 고마워요! 💚',
 how1:'한국어 단어를 보고 네 개의 보기에서 알맞은 뜻을 골라요.',how2:'맞히면 짝꿍어휘 보너스에 도전해요. 카드 뒤집기로도 공부할 수 있어요.',how3:'맞힐 때마다 양분이 쌓여 식물 친구가 자라요.',
 namePh:'식물 친구 이름 (선택)',nmTitle:'식물 친구 이름 짓기',nmSub:'언제든지 다시 바꿀 수 있어요. 비워 두면 「덩이」가 돼요.',nmSave:'저장',nmCancel:'취소',nmHint:'눌러서 이름 짓기!',nmEdit:'이름 바꾸기',chromeTxt:'앱 안의 브라우저에서는 음성이 안 나올 수 있어요. Chrome에서 여는 게 좋아요.',openChrome:'Chrome에서 열기',copy:'복사',copied:'복사됨 ✓',
 rights:'All rights reserved.',biz:'비즈니스 협업',
 credit:'게임 제작 및 기획: Wonju Kim · 단어 자료: Aslıhan Erdoğan',
 settings:'설정',lang:'언어',roundSize:'한 판 단어 수',sizeAll:'전체',sound:'소리',sfxOn:'효과음: 켜짐',sfxOff:'효과음: 꺼짐',autoOn:'단어 자동 읽기: 켜짐',autoOff:'단어 자동 읽기: 꺼짐',test:'소리 들어 보기',voiceH:'목소리 선택',vAuto:'자동 (여성 목소리)',vGT:'구글 번역 목소리 (여성 · 인터넷)',vMale:'남자 목소리',vLow1:'조금 낮은 목소리',vLow2:'낮은 목소리',vHQ:'고음질',vHQ2:'프리미엄',vOnline:'온라인',noVoice:'이 브라우저에는 한국어 음성이 없어요. Chrome의 Google 한국의 음성을 쓸 수 있어요.',speedH:'읽기 속도',rSlow2:'아주 느리게',rSlow:'느리게',rNorm:'보통',name:'식물 친구 이름',
 look:'꾸미기',guideH:'소개',guideBtn:'소개 다시 보기',stacheOn:'콧수염: 있음',stacheOff:'콧수염: 없음',
 reset:'기록 초기화',resetSure:'정말요? 한 번 더 누르세요',msg:'메시지',quit:'그만하기',listen:'듣기',
 lvUp:'레벨 업!',lvSub:n=>`이제 Lv.${n}`,great:'좋아요!',
 pickFam:'Lv.3 · 어떤 식물로 자랄까요?',pickFamSub:'식물 친구의 계열을 골라요. 나중에 바꿀 수 없어요.',
 pickRoute:'Lv.10 · 진화할 시간!',pickRouteSub:'어떤 길로 자랄까요?',pickBranch:'Lv.15 · 신기한 변신!',pickBranchSub:'두 갈래 중 하나를 골라요.',
 xpLeft:(a,b)=>`${a} / ${b} 양분`,
 seed:'마음씨',sprout:'마음싹',growing:x=>'쑥쑥 자라는 '+x,magic:x=>'신비한 '+x,legend:x=>'전설의 '+x,
 nextGoal:L=>L<3?'Lv.3에 식물 계열을 골라요':L<10?'Lv.10에 진화해요':L<15?'Lv.15에 신기한 변신':L<20?'Lv.20에 전설의 모습':'가장 높은 모습이에요!',
 fam:{petal:'마음꽃',mushroom:'마음송이',succulent:'마음담이',clover:'마음잎',berry:'마음열매',tree:'마음나무'},
 route:{},
 way:'갈래'}
};
TX.ko.route=Object.fromEntries(Object.values(CH.GROWTH).flatMap(g=>g.routes.map(r=>[r.id,r.final])));
let S={music:true,vol:45,lang:'az',xp:0,level:1,name:'',pet:'',route:'',branch:'',mem:{},retry:[],lv:LEVELS[0].id,unit:'all',timer:true,size:10,auto:true,best:0,stache:true,voice:'',rate:1};
try{Object.assign(S,JSON.parse(localStorage.getItem('deongeoriForestAZ')||'{}'))}catch(e){}
if(S.size!==0&&S.size!==10)S.size=10;
if(/^B[12]\.[12]$/.test(S.lv)){S.lv='B1-B2';S.unit='all'}
S.retry=S.retry.filter(id=>BYID.has(id));if(!LEVELS.some(L=>L.id===S.lv))S.lv=LEVELS[0].id;
const save=()=>{try{localStorage.setItem('deongeoriForestAZ',JSON.stringify(S))}catch(e){}};
// karakterin adı: kullanıcı verdiyse o, yoksa 덩이
const PN=()=>S.name||'덩이';
function josa(n,a,b){const c=n.charCodeAt(n.length-1);if(c>=0xAC00&&c<=0xD7A3)return (c-0xAC00)%28?a:b;return /[aeıioöuüAEIİOÖUÜ]$/.test(n)?b:a}
// Türkçe/Azərbaycanca ilgi eki (ses uyumu): Fıstık'ın, Ayşe'nin, Nar-ın
function gen(n,sep){const hc=n.charCodeAt(n.length-1);if(hc>=0xAC00&&hc<=0xD7A3)return sep+((hc-0xAC00)%28?'in':'nin');const l=n.toLocaleLowerCase('tr'),vs=l.match(/[aeıioöuüə]/g),v=vs?vs[vs.length-1]:'e',x={a:'ı',ı:'ı',e:'i',i:'i',ə:'i',o:'u',u:'u',ö:'ü',ü:'ü'}[v]||'i';return sep+(/[aeıioöuüə]$/.test(l)?'n':'')+x+'n'}
function pn(v){if(!S.name)return v;if(Array.isArray(v))return v.map(pn);if(typeof v!=='string')return v;const N=S.name;
 return v.replace(/Deongi(['-])nin/g,(m,sep)=>N+gen(N,sep)).replace(/Deongi \(덩이\)/g,N).replace(/Deongi/g,N).replace(/덩이는/g,N+josa(N,'은','는')).replace(/덩이가/g,N+josa(N,'이','가')).replace(/덩이를/g,N+josa(N,'을','를')).replace(/덩이(?!어)/g,N)}
const t=(k,...a)=>{const v=TX[S.lang][k];return pn(typeof v==='function'?v(...a):v)};

function applyLang(){
 document.documentElement.lang=S.lang;
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 document.querySelectorAll('[data-al]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.al)));
 document.querySelectorAll('[data-ph]').forEach(el=>el.placeholder=t(el.dataset.ph));
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===S.lang));
 document.querySelectorAll('.copy').forEach(el=>el.textContent=`© 2026 ${OWNER} · ${t('rights')}`);
 renderLinks();
 renderHome();renderSettings();
 if(state&&!$('game').hidden){renderQuestionText();if(!$('fb').hidden)renderFeedback()}
 if(deck&&!$('cards').hidden)renderCard();
 if(!$('result').hidden)renderResult();
 if(!$('prog').hidden)renderProg();
 if(!$('mBook').hidden)renderBook();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(b){S.lang=b.dataset.lang;save();applyLang()}});

// ---------- seviye ----------
const xpStart=L=>{const n=L-1;return Math.round(.4*(100*n+25*n*(n-1)+10*n*(n-1)*(2*n-1)/6))};
const levelOf=xp=>{let L=1;while(xp>=xpStart(L+1))L++;return L};
function growthName(L=S.level){
 if(L===1)return t('seed');if(L===2||!S.pet)return t('sprout');
 const fam=TX[S.lang].fam[S.pet];
 if(L>=10&&S.route){const r=TX[S.lang].route[S.route];return L>=20&&S.branch?t('legend',r):L>=15&&S.branch?t('magic',r):r}
 return L>=4?t('growing',fam):fam;
}
function art(L=S.level,pet=S.pet,route=S.route,branch=S.branch){
 const p=pet||'',r=L>=10?route||null:null,b=L>=15?branch||null:null;
 CH.setProfile({routes:p&&r?{[p]:r}:{},branches:p&&b?{[p]:b}:{}});
 const lv=!p&&L>=3?2:(L>=10&&!r?9:(L>=15&&!b?14:L));
 const svg=CH.creatureSVG(p||'tree',r,lv,undefined,false,b||null);
 if(!S.stache)return svg;
 const g=CH.plantGeometry(p||'tree',r,lv,b||null),[fx,fy]=g.face,k=g.form?(g.form.fs||1):1;
 return svg.replace('<g class="expression-normal">',stache(fx,fy,k)+'<g class="expression-normal">');
}
// büyük bıyık
function stache(x,y,k){
 const m=(sx)=>{const X=d=>x+sx*d*1.15*k,Y=d=>y+(d+4)*k;
  return `M${X(0)} ${Y(5)}C${X(5)} ${Y(1)} ${X(13)} ${Y(1)} ${X(19)} ${Y(5)}C${X(23)} ${Y(8)} ${X(27)} ${Y(8)} ${X(29)} ${Y(3)}C${X(31)} ${Y(9)} ${X(27)} ${Y(15)} ${X(19)} ${Y(14)}C${X(12)} ${Y(13)} ${X(5)} ${Y(11)} ${X(0)} ${Y(10)}Z`};
 return `<g class="stache"><path d="${m(-1)}${m(1)}" fill="#3a2a1f" stroke="#2a1d14" stroke-width="${.8*k}" stroke-linejoin="round"/><path d="M${x-17*k} ${y+9.5*k}Q${x-9*k} ${y+7.5*k} ${x-2*k} ${y+10*k}M${x+17*k} ${y+9.5*k}Q${x+9*k} ${y+7.5*k} ${x+2*k} ${y+10*k}" fill="none" stroke="#6b5140" stroke-width="${1.2*k}" stroke-linecap="round" opacity=".8"/></g>`;
}

const displayName=()=>S.name||growthName();

// ---------- Bakı mənzərəsi ----------
function sceneSVG(){
 // Alov qüllələri (Flame Towers)
 const flame=(x,base,h,w,lean)=>`<path d="M${x-w} ${base}C${x-w} ${base-h*.45} ${x-w*.55} ${base-h*.8} ${x+lean} ${base-h}C${x+w*.35} ${base-h*.78} ${x+w} ${base-h*.5} ${x+w} ${base}Z"/>`;
 const flameWin=(x,base,h,w)=>{let o='';for(let i=1;i<9;i++){const y=base-h*i/10,k=1-Math.pow(i/10,1.6)*.85;o+=`<path d="M${x-w*k} ${y}H${x+w*k*.95}"/>`}return o};
 const gull=(x,y,s)=>`<g class="bal"><path transform="translate(${x} ${y}) scale(${s})" d="M-10 0Q-5 -6 0 0Q5 -6 10 0" fill="none" stroke="#8a6f6a" stroke-width="1.6" stroke-linecap="round"/></g>`;
 const pom=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-16" stroke="#6b4a2f" stroke-width="2.6"/><ellipse cx="0" cy="-26" rx="17" ry="14" fill="#5f8f4a"/><ellipse cx="-7" cy="-30" rx="9" ry="7" fill="#6f9e57"/><circle cx="-8" cy="-22" r="4.2" fill="#c8323f"/><circle cx="7" cy="-27" r="4.6" fill="#d23c48"/><circle cx="2" cy="-17" r="3.6" fill="#b82a38"/><path d="M-9.5 -26.5l1.5 -1.6 1.5 1.6M5.5 -31.8l1.5 -1.6 1.5 1.6" stroke="#8c1f2b" stroke-width=".9" fill="none"/></g>`;
 const flower=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-14" stroke="#4f7d3a" stroke-width="2"/><circle cx="0" cy="-17" r="4" fill="${c}"/><circle cx="0" cy="-17" r="1.6" fill="#f6d36b"/></g>`;
 let houses='';for(let i=0;i<18;i++){const x=i*23-4,h=8+((i*37)%11);houses+=`<rect x="${x}" y="${228-h}" width="20" height="${h}"/>`}
 let walls='';for(const x of [...Array(13).keys()].map(i=>2+i*8).concat([...Array(11).keys()].map(i=>312+i*8)))walls+=`<rect x="${x}" y="${x>300?208:206}" width="5" height="5"/>`;
 return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c9a6"/><stop offset=".55" stop-color="#fbe3c4"/><stop offset="1" stop-color="#fdf0dc"/></linearGradient>
 <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc3cf"/><stop offset="1" stop-color="#7aaab8"/></linearGradient>
 <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9a3a8"/><stop offset="1" stop-color="#9c8590"/></linearGradient></defs>
 <rect width="400" height="300" fill="url(#sky)"/>
 <circle cx="318" cy="132" r="30" fill="#fff4dc" opacity=".9"/><circle cx="318" cy="132" r="48" fill="#fff4dc" opacity=".35"/>
 ${gull(150,120,.9)}${gull(170,110,.6)}${gull(40,120,.8)}${gull(300,170,.8)}${gull(360,110,.6)}
 <g fill="#c7a99f" opacity=".75">${houses}</g>
 <path d="M150 228Q188 184 226 180Q262 178 300 208L316 228Z" fill="#bfa293"/>
 <g fill="url(#glass)">${flame(196,196,80,15,3)}${flame(226,186,108,17,4)}${flame(258,194,86,15,3)}</g>
 <g stroke="#e9d9cf" stroke-width=".7" opacity=".55">${flameWin(196,196,80,15)}${flameWin(226,186,108,17)}${flameWin(258,194,86,15)}</g>
 <g fill="#a98b8a">
  <rect x="0" y="210" width="104" height="18"/><rect x="310" y="212" width="90" height="16"/>${walls}
  <path d="M96 228V160Q96 152 114 152Q132 152 132 160V228Z"/>
  <path d="M130 228V176L144 182V228Z"/>
  <rect x="94" y="150" width="40" height="4" rx="1"/>
  <path d="M104 176h20M104 196h20" stroke="#bea0a0" stroke-width="1.4"/>
  <rect x="110" y="214" width="8" height="14" rx="4" fill="#8e7272"/>
  <rect x="40" y="186" width="18" height="24"/><path d="M38 188h22L49 172Z"/>
  <rect x="372" y="150" width="3" height="78"/><path d="M368 176h11v6h-11z"/>
 </g>
 <rect y="228" width="400" height="30" fill="url(#sea)"/>
 <path d="M20 236h40M120 242h60M240 236h30M300 246h70M60 250h40" stroke="#e6f2f0" stroke-width="2" stroke-linecap="round" opacity=".8"/>
 <g class="ferry"><path d="M0 238h30l-4 7H4Z" fill="#fff"/><path d="M15 236V216L27 234Z" fill="#fff"/><path d="M13 236V220L5 234Z" fill="#f3e6d6"/><rect x="14" y="214" width="1.4" height="22" fill="#8a6142"/></g>
 <path d="M-10 300V262Q80 246 200 250Q320 246 410 262V300Z" fill="#b9cf98"/>
 <path d="M-10 300V276Q100 262 200 266Q300 262 410 276V300Z" fill="#a6c283"/>
 ${pom(30,284,1.05)}${pom(370,286,1.05)}${pom(92,290,.8)}${pom(312,292,.8)}
 ${flower(60,292,.9,'#ef7aa0')}${flower(120,294,.8,'#f2b134')}${flower(286,294,.8,'#ef7aa0')}${flower(344,296,.8,'#f2b134')}${flower(110,284,.7,'#d7263d')}
 </svg>`;
}

$('scene').innerHTML=sceneSVG();

// ---------- ana sayfa ----------
const curLevel=()=>lvById(S.lv);
function pool(){const L=curLevel();return S.unit==='all'?L.words:(L.units.find(u=>u.key===S.unit)||{words:L.words}).words}
function renderHome(){try{npShow(npCur);renderNameTag()}catch(e){}
 const L=S.level,a=xpStart(L),b=xpStart(L+1);
 $('mascot').innerHTML=art();
 $('cName').textContent=PN();
 $('cLv').textContent='Lv.'+L;
 $('cGrowth').textContent=growthName()+' · '+t('nextGoal',L);
 $('xpText').textContent=t('xpLeft',S.xp-a,b-a);
 $('xpBar').style.width=Math.min(100,(S.xp-a)/(b-a)*100)+'%';
 const lw=curLevel().words,ln=lw.filter(w=>status(w)==='ok').length;
 $('progSmall').textContent=`${S.lang==='ko'&&curLevel().nameKo?curLevel().nameKo:curLevel().name} · ${ln} / ${lw.length}`;
 $('progBar').style.width=(ln/lw.length*100)+'%';
 $('selLv').innerHTML=`<option value="__A0">${S.lang==='ko'?'A0 · 한글 (자음·모음)':'A0 · Hangıl (əlifba)'}</option>`+LEVELS.map(L=>`<option value="${esc(L.id)}"${L.id===S.lv?' selected':''}>${esc(S.lang==='ko'&&L.nameKo?L.nameKo:L.name)} · ${L.words.length}</option>`).join('');
 const units=curLevel().units;if(S.unit!=='all'&&!units.some(u=>u.key===S.unit))S.unit='all';
 $('selUnit').innerHTML=`<option value="all">${esc(t('allUnits'))}</option>`+units.map(u=>`<option value="${esc(u.key)}"${u.key===S.unit?' selected':''}>${esc(t('unitN',u.key))} · ${u.words.length}</option>`).join('');
 $('bStart').textContent=t('quiz')+' →';$('bCards').textContent=t('cards');$('bYaz').textContent=S.lang==='ko'?'쓰기':'Yazı';
 $('bReview').textContent=t('review',S.retry.length);$('bReview').disabled=!S.retry.length;
}
$('selLv').onchange=e=>{if(e.target.value==='__A0'){e.target.value=S.lv;openHangul();return}S.lv=e.target.value;S.unit='all';save();renderHome()};
// ---------- A0 · Hangul: harfler, sesler ve örnek kelimeler ----------
const A0G=window.A0||[],A0L=[];A0G.forEach(G=>G.letters.forEach(L=>{L.g=G;A0L.push(L)}));
const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',
 JONG=['','ㄱ','ㄲ','ㄱㅅ','ㄴ','ㄴㅈ','ㄴㅎ','ㄷ','ㄹ','ㄹㄱ','ㄹㅁ','ㄹㅂ','ㄹㅅ','ㄹㅌ','ㄹㅍ','ㄹㅎ','ㅁ','ㅂ','ㅂㅅ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
function jamo(ch){const c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171)return[];return[CHO[Math.floor(c/588)],JUNG[Math.floor(c%588/28)],...JONG[c%28]]}
const hasL=(w,l)=>[...w].some(ch=>jamo(ch).includes(l));
const hiW=(w,l)=>[...w].map(ch=>jamo(ch).includes(l)?`<em>${esc(ch)}</em>`:esc(ch)).join('');
const isV=l=>JUNG.includes(l);
const shufA=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const pickN=(arr,n,ex)=>shufA(arr.filter(x=>!ex.includes(x))).slice(0,n);
const sameKind=L=>A0L.filter(x=>isV(x.l)===isV(L.l));
const sayA=t=>{try{speak(t,true)}catch(e){}try{const bd=$('hlBody'),b=bd&&([...bd.querySelectorAll('[data-say]')].find(x=>x.dataset.say===t)||bd.querySelector('.hbigsay')||$('hlesson').querySelector('.hbigsay'));if(b&&b.offsetParent)sayOn(b)}catch(e){}};
let HL=null;
const tipOf=L=>{try{const r=RV.items['tip:'+L.l];if(r&&r.st==='edit'&&r.tr)return r.tr}catch(e){}return L.tr};
function a0Stars(n){return '<span class="hst">'+[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')+'</span>'}
function openHangul(){S.a0=S.a0||{};renderHangul();show('hangul');$('hList').scrollTop=0}
function renderHangul(){gtPre(A0L.map(x=>x.n),40);const ko=S.lang==='ko';S.a0=S.a0||{};
 $('hTitle').textContent=ko?'A0 · 한글':'A0 · Hangıl';
 $('hSub').textContent=ko?'글자를 눌러 소리와 단어를 배우고, 미니 퀴즈로 확인해요.':'Bir hərfə toxun: səsini və sözlərini öyrən, sonra mini testlə möhkəmləndir.';
 const tot=A0L.reduce((a,L)=>a+(S.a0[L.l]||0),0);$('hStars').innerHTML=`<i class="on"></i><b>${tot}</b><small>/ ${A0L.length*3}</small>`;
 const tab=['c','h'].includes(S.a0tab)?S.a0tab:'v',gs=A0G.filter(G=>G.id[0]===tab),cnt=k=>A0G.filter(G=>G.id[0]===k).reduce((a,G)=>a+G.letters.length,0),st=k=>A0G.filter(G=>G.id[0]===k).reduce((a,G)=>a+G.letters.reduce((b,L)=>b+(S.a0[L.l]||0),0),0);
 $('hTabs').innerHTML=[['v',ko?'모음':'Saitlər','ㅏ'],['c',ko?'자음':'Samitlər','ㄱ'],['h',ko?'음절':'Heca','가']].map(([k,n,ic])=>`<button class="htab${k===tab?' on':''}" type="button" data-ht="${k}" aria-pressed="${k===tab}"><b lang="ko">${ic}</b><span>${n}</span><small>${k==='h'?'14':cnt(k)+' · ⭐'+st(k)}</small></button>`).join('');
 if(tab==='h'){$('hList').innerHTML=ganadaHTML(ko);gtPre(GANADA,14);return}
 $('hList').innerHTML=gs.map(G=>`<section class="hsec"><div class="hsh"><h3>${esc(ko?G.ko:G.tr)}</h3><button class="hsecq" type="button" data-gt="${G.id}">${ko?'단원 테스트':'Bölmə testi'}</button></div>
  <div class="hgrid">${G.letters.map(L=>`<button class="htile${S.a0[L.l]?' done':''}" type="button" data-l="${L.l}"><b lang="ko">${L.l}</b><small lang="ko">${esc(L.n)}</small>${a0Stars(S.a0[L.l]||0)}</button>`).join('')}</div></section>`).join('')}
function openLetter(l){$('hlesson').classList.remove('shake');const L=A0L.find(x=>x.l===l);if(!L)return;HL={L,G:L.g};show('hlesson');renderLearn();setTimeout(()=>sayA(L.n),120)}
function homNote(L,ko){const sib=homSib(L);if(!sib.length)return'';const o=sib.map(x=>x.l).join(', ');
 const ex=[L,...sib].map(x=>x.w[0]).map(w=>`<button class="hcmp" type="button" data-say="${esc(w[0])}"><b lang="ko">${esc(w[0])}</b><small>${esc(w[1])}</small></button>`).join('');
 return `<div class="hhom"><p>${ko?`${o}와(과) 거의 같은 소리예요! 단어로 구분해서 외워요:`:`${o} ilə demək olar ki, eyni səsdir! Sözlərlə fərqləndirərək əzbərlə:`}</p><div>${ex}</div></div>`}
function renderLearn(){const L=HL.L,ko=S.lang==='ko',v=isV(L.l);gtPre([L.n,...L.w.map(w=>w[0])]);
 $('hlProg').style.width='0%';$('hlCount').textContent='';
 $('hlBody').innerHTML=`<div class="hcard"><span class="qkind">${ko?(v?'모음':'자음'):(v?'Sait':'Samit')} · ${esc(ko?L.g.ko:L.g.tr)}</span>
  <div class="hbig" lang="ko">${L.l}</div>
  <button class="hname" type="button" data-say="${esc(L.n)}">${SPK}<span lang="ko">${esc(L.n)}</span></button>
  <p class="htip">${esc(ko?L.ko:tipOf(L))}</p>${homNote(L,ko)}</div>
  <h3 class="hwt">${ko?'이 글자가 들어간 단어 (눌러서 듣기)':'Bu hərfin olduğu sözlər (dinləmək üçün toxun)'}</h3>
  <div class="hwords">${L.w.map(([w,t])=>`<button class="hword" type="button" data-say="${esc(w)}"><b lang="ko">${hiW(w,L.l)}</b><small>${esc(t)}</small>${SPK}</button>`).join('')}</div>
  <div class="hbtns"><button class="secondary" type="button" data-act="quiz">${ko?'퀴즈로 바로':'Testə keç'}</button><button class="primary" type="button" data-act="write">${ko?'써 보기':'Yazmağı sına'} →</button></div>`;
 $('hlBody').scrollTop=0}
// yazma ekranı: harfi vuruş vuruş yaz
function renderWrite(){const L=HL.L,ko=S.lang==='ko',st=STK[L.l];
 $('hlProg').style.width='0%';$('hlCount').textContent='';
 $('hlBody').innerHTML=`<div class="hcard wcard"><span class="qkind">${ko?'써 보기':'Yazı'} · <span lang="ko">${L.l}</span></span>
  <button class="hname" type="button" data-say="${esc(L.n)}">${SPK}<span lang="ko">${L.l} ${esc(L.n)}</span></button>
  <div class="wbox" id="wBox"></div><p class="hfb" id="hFb"></p></div>
  <div class="hbtns"><button class="secondary" type="button" data-act="wdemo">${ko?'순서 보기':'Ardıcıllığı göstər'}</button><button class="secondary" type="button" data-act="wreset">${ko?'다시 쓰기':'Yenidən yaz'}</button></div>
  <button class="primary hgo" type="button" data-act="quiz" id="wGo">${ko?'미니 퀴즈 시작':'Mini testə başla'} →</button>`;
 const fb=(t)=>$('hFb').innerHTML=t,n=st.length;
 fb(ko?`주황색 점에서 시작해 순서대로 써요 (1/${n})`:`Narıncı nöqtədən başla, ardıcıl yaz (1/${n})`);
 HL.w=mkWriter($('wBox'),st,{onStroke:(ok,k)=>{if(ok){if(k<n)fb(ko?`좋아요! 다음 획 (${k+1}/${n})`:`Əla! Növbəti xətt (${k+1}/${n})`)}else fb(ko?'다시 한번! 주황색 점에서 시작해요':'Yenidən cəhd et! Narıncı nöqtədən başla')},
  onDone:m=>{try{BGM.sfx('ok')}catch(e){}sayA(L.n);fb(`<em>${ko?'완성! 잘 썼어요':'Hazırdır! Əla yazdın'}</em>`);$('wGo').classList.add('pulse')}});
 $('hlBody').scrollTop=0}
// soru türleri: dinle → harf, harf → ses, eşleştir, birleştir, kelimedeki harf, eksik hece, dinle → kelime, dikte (yaz)
const syl=(c,v,j=0)=>String.fromCharCode(0xAC00+(CHO.indexOf(c)*21+JUNG.indexOf(v))*28+j);
const rndOf=s=>s[Math.floor(Math.random()*s.length)];
const poolOf=(L,n)=>L.g.letters.length>n?L.g.letters:sameKind(L);
// bugün aynı okunan ünlüler: sesle ayırt edilemez → ses sorularında birlikte seçenek olmaz
const HOM=[['ㅐ','ㅔ'],['ㅒ','ㅖ'],['ㅙ','ㅞ','ㅚ']];
const homOf=l=>HOM.find(g=>g.includes(l))||[l];
const homSib=L=>homOf(L.l).filter(x=>x!==L.l).map(x=>A0L.find(y=>y.l===x)).filter(Boolean);
const same=(a,b)=>homOf(a).includes(b);
// ㅒ/ㅖ: kelime az ve ayırt etmek çok zor → yazılış sorusu yok (yalnızca ses sorularında birlikte çıkmazlar)
const canSpell=L=>false;// sesteş ünlüler için ayırt etme sorusu yok (ㅐ/ㅔ, ㅒ/ㅖ, ㅙ/ㅞ/ㅚ)
// ex: hariç; seçilenlerin hiçbiri birbirinin "sesteşi" değil
function pickD(arr,n,ex){const out=[];for(const x of shufA(arr.filter(y=>!ex.includes(y)))){if(out.length>=n)break;if(ex.concat(out).some(y=>same(y.l,x.l)))continue;out.push(x)}return out}
// kelimenin sesi (sesteş ünlüleri tek biçime indir)
const sndOf=w=>[...w].map(ch=>{const c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171)return ch;const v=JUNG[Math.floor(c%588/28)],h=homOf(v)[0];return String.fromCharCode(0xAC00+(Math.floor(c/588)*21+JUNG.indexOf(h))*28+c%28)}).join('');
function qHearL(L){return{t:'hearL',L,say:L.n,opts:shufA([L,...pickD(poolOf(L,3),3,[L])]).map(x=>({lab:x.l,ok:x===L}))}}
function qSeeL(L){return{t:'seeL',L,opts:shufA([L,...pickD(poolOf(L,2),2,[L])]).map(x=>({say:x.n,ok:x===L}))}}
function qFind(L,w){const pool=sameKind(L).filter(x=>!hasL(w[0],x.l));return{t:'find',L,w,say:w[0],opts:shufA([L,...pickN(pool,3,[L])]).map(x=>({lab:x.l,ok:x===L}))}}
function qHearW(L,w){const all=L.g.letters.flatMap(x=>x.w).filter(y=>y[0]!==w[0]&&sndOf(y[0])!==sndOf(w[0]));
 const near=all.map(y=>[Math.abs(y[0].length-w[0].length)+Math.random()*1.5,y]).sort((a,b)=>a[0]-b[0]).slice(0,6).map(x=>x[1]);
 return{t:'hearW',L,w,say:w[0],opts:shufA([w,...pickN(near,3,[])]).map(y=>({lab:y[0],ok:y===w}))}}
// ünsüz + ünlü = hece
function sylFor(L){return isV(L.l)?{c:rndOf('ㄱㄴㄷㅁㅂㅅㅈㅎ'),v:L.l}:{c:L.l,v:rndOf('ㅏㅓㅗㅜㅣ')}}
function qComb(L){const{c,v}=sylFor(L),ans=syl(c,v),others=pickN(poolOf(L,3),3,[L]).map(x=>isV(L.l)?syl(c,x.l):syl(x.l,v));
 return{t:'comb',L,parts:[c,v],hi:isV(L.l)?1:0,ans,opts:shufA([ans,...others]).map(s=>({lab:s,ok:s===ans}))}}
// eksik hece: kelimede harfin geçtiği hece boş
function qMiss(L,w){const ss=[...w[0]];if(ss.length<2)return qReadW(L,w);
 const idx=ss.findIndex(ch=>{const j=jamo(ch);return isV(L.l)?j[1]===L.l:j[0]===L.l});if(idx<0)return qHearW(L,w);
 const c=ss[idx].charCodeAt(0)-0xAC00,cho=Math.floor(c/588),jung=Math.floor(c%588/28),jong=c%28;
 const mk=x=>String.fromCharCode(0xAC00+((isV(L.l)?cho*21+JUNG.indexOf(x.l):CHO.indexOf(x.l)*21+jung))*28+jong);
 const ans=ss[idx],others=pickD(poolOf(L,3),3,[L]).map(mk).filter(s=>s!==ans);
 return{t:'miss',L,w,idx,say:w[0],opts:shufA([ans,...others]).map(s=>({lab:s,ok:s===ans}))}}
// harfin geçtiği heceyi başka harflerle değiştir (eksik hece / okuma)
function varOf(L,w){const ss=[...w[0]];const idx=ss.findIndex(ch=>{const j=jamo(ch);return isV(L.l)?j[1]===L.l:j[0]===L.l});if(idx<0)return null;
 const c=ss[idx].charCodeAt(0)-0xAC00,cho=Math.floor(c/588),jung=Math.floor(c%588/28),jong=c%28;
 const mk=x=>String.fromCharCode(0xAC00+((isV(L.l)?cho*21+JUNG.indexOf(x.l):CHO.indexOf(x.l)*21+jung))*28+jong);
 return{ss,idx,mk,others:pickD(poolOf(L,3),3,[L]).map(mk).filter(x=>x!==ss[idx])}}
// dinle → hece seç (가/거/고/구 gibi benzer sesler)
function qHearS(L){const{c,v}=sylFor(L),ans=syl(c,v),others=pickD(poolOf(L,3),3,[L]).map(x=>isV(L.l)?syl(c,x.l):syl(x.l,v));
 return{t:'hearS',L,parts:[c,v],ans,say:ans,opts:shufA([ans,...others]).map(x=>({lab:x,ok:x===ans}))}}
// kelimeyi oku → doğru okunuşu seç (나비 / 너비 / 노비)
function qReadW(L,w){const r=varOf(L,w);if(!r||!r.others.length)return qHearW(L,w);
 const alts=r.others.slice(0,2).map(x=>r.ss.map((ch,i)=>i===r.idx?x:ch).join(''));
 return{t:'readW',L,w,opts:shufA([w[0],...alts]).map(x=>({say:x,ok:x===w[0]}))}}
const SPBAD=['뒈지','왜국'];
// sesteş ünlü: anlamdan doğru yazılışı seç (개 köpek / 게 yengeç)
function qSpell(L,w){const sib=homSib(L);if(!sib.length)return qHearS(L);const r=varOf(L,w);if(!r)return qHearS(L);
 const alts=sib.map(x=>r.ss.map((ch,i)=>i===r.idx?r.mk(x):ch).join('')).filter(x=>x!==w[0]&&!SPBAD.includes(x));
 return{t:'spell',L,w,say:w[0],opts:shufA([w[0],...alts]).map(x=>({lab:x,ok:x===w[0]}))}}
function qMatch(L){const lets=[L,...pickD(poolOf(L,3),3,[L])];return{t:'match',L,lets:shufA(lets),auds:shufA(lets)}}
function qDict(L){const{c,v}=sylFor(L),ans=syl(c,v);return{t:'dict',L,parts:[c,v],ans,say:ans}}
const qSays=q=>q?[q.say,q.ans,q.w&&q.w[0],q.L&&q.L.n,...(q.opts||[]).map(o=>o.say),...(q.auds||[]).map(x=>x.n)]:[];
function startLetterQuiz(){const L=HL.L,W=shufA(L.w),w=i=>W[i%W.length];
 HL.qs=canSpell(L)?[qHearL(L),qSeeL(L),qMatch(L),qSpell(L,w(0)),qReadW(L,w(1)),qSpell(L,w(2)),qHearW(L,w(3)),qDict(L)]:[qHearL(L),qSeeL(L),qMatch(L),qHearS(L),qReadW(L,w(0)),qMiss(L,w(1)),qHearW(L,w(2)),qDict(L)];HL.i=0;HL.score=0;renderQ()}
function startGroupTest(id){const G=A0G.find(g=>g.id===id);if(!G)return;HL={G,L:null};const mk=[qHearL,qHearS,qReadW,qMiss,qHearW,qSeeL,qMatch,qDict];
 HL.qs=Array.from({length:10},(_,i)=>{const L=G.letters[Math.floor(Math.random()*G.letters.length)],w=L.w[Math.floor(Math.random()*L.w.length)];const f=mk[i%mk.length];return(canSpell(L)&&(f===qHearS||f===qMiss)?qSpell:f)(L,w)});
 HL.qs=shufA(HL.qs);HL.i=0;HL.score=0;show('hlesson');renderQ()}
// ---- Hangıl yazma: vuruş sırası (100×100 kutu, her vuruş bir çizgi) — Hanzi Writer benzeri ----
const OC=(cx,cy,r)=>{const p=[];for(let i=0;i<=28;i++){const a=-Math.PI/2-i*2*Math.PI/28;p.push([+(cx+r*Math.cos(a)).toFixed(1),+(cy+r*Math.sin(a)).toFixed(1)])}return p};
const STK={
 'ㅏ':[[[45,10],[45,90]],[[45,50],[72,50]]],'ㅓ':[[[28,50],[55,50]],[[55,10],[55,90]]],'ㅗ':[[[50,38],[50,64]],[[14,64],[86,64]]],
 'ㅜ':[[[14,40],[86,40]],[[50,40],[50,72]]],'ㅡ':[[[14,52],[86,52]]],'ㅣ':[[[50,10],[50,90]]],
 'ㅑ':[[[40,10],[40,90]],[[40,38],[66,38]],[[40,62],[66,62]]],'ㅕ':[[[30,38],[56,38]],[[30,62],[56,62]],[[56,10],[56,90]]],
 'ㅛ':[[[38,38],[38,64]],[[62,38],[62,64]],[[14,64],[86,64]]],'ㅠ':[[[14,40],[86,40]],[[38,40],[38,72]],[[62,40],[62,72]]],
 'ㅐ':[[[34,10],[34,90]],[[34,50],[54,50]],[[62,8],[62,92]]],'ㅔ':[[[22,50],[44,50]],[[44,10],[44,90]],[[66,8],[66,92]]],
 'ㅒ':[[[30,10],[30,90]],[[30,38],[50,38]],[[30,62],[50,62]],[[62,8],[62,92]]],'ㅖ':[[[20,38],[40,38]],[[20,62],[40,62]],[[40,10],[40,90]],[[64,8],[64,92]]],
 'ㅘ':[[[30,44],[30,62]],[[8,62],[52,62]],[[66,10],[66,90]],[[66,50],[86,50]]],
 'ㅙ':[[[24,44],[24,62]],[[5,62],[44,62]],[[56,10],[56,90]],[[56,50],[72,50]],[[80,8],[80,92]]],
 'ㅚ':[[[34,44],[34,62]],[[10,62],[60,62]],[[74,10],[74,90]]],
 'ㅝ':[[[8,40],[50,40]],[[29,40],[29,70]],[[54,54],[68,54]],[[70,10],[70,90]]],
 'ㅞ':[[[5,40],[44,40]],[[24,40],[24,70]],[[47,54],[60,54]],[[62,10],[62,90]],[[80,8],[80,92]]],
 'ㅟ':[[[10,40],[58,40]],[[34,40],[34,72]],[[74,10],[74,90]]],'ㅢ':[[[10,55],[58,55]],[[74,10],[74,90]]],
 'ㄱ':[[[20,24],[76,24],[76,86]]],'ㄴ':[[[24,18],[24,76],[82,76]]],'ㄷ':[[[22,24],[76,24]],[[22,24],[22,76],[80,76]]],
 'ㄹ':[[[20,18],[76,18],[76,48]],[[20,48],[76,48]],[[20,48],[20,82],[80,82]]],
 'ㅁ':[[[22,22],[22,78]],[[22,22],[78,22],[78,78]],[[22,78],[78,78]]],
 'ㅂ':[[[26,14],[26,86]],[[74,14],[74,86]],[[26,48],[74,48]],[[26,86],[74,86]]],
 'ㅅ':[[[50,16],[18,86]],[[47,46],[84,86]]],'ㅇ':[OC(50,52,32)],
 'ㅈ':[[[22,22],[72,22],[22,86]],[[47,52],[84,86]]],'ㅊ':[[[40,8],[60,15]],[[22,30],[72,30],[22,90]],[[47,58],[84,90]]],
 'ㅋ':[[[20,24],[76,24],[76,86]],[[20,55],[76,55]]],'ㅌ':[[[24,20],[76,20]],[[24,48],[72,48]],[[24,20],[24,78],[80,78]]],
 'ㅍ':[[[14,22],[86,22]],[[36,22],[36,76]],[[64,22],[64,76]],[[10,78],[90,78]]],
 'ㅎ':[[[40,6],[60,13]],[[16,27],[84,27]],OC(50,63,21)],
 'ㄲ':[[[8,24],[44,24],[44,86]],[[56,24],[92,24],[92,86]]],
 'ㄸ':[[[8,24],[44,24]],[[8,24],[8,76],[46,76]],[[56,24],[92,24]],[[56,24],[56,76],[94,76]]],
 'ㅃ':[[[8,14],[8,86]],[[42,14],[42,86]],[[8,48],[42,48]],[[8,86],[42,86]],[[58,14],[58,86]],[[92,14],[92,86]],[[58,48],[92,48]],[[58,86],[92,86]]],
 'ㅆ':[[[28,16],[8,86]],[[26,46],[46,86]],[[74,16],[54,86]],[[72,46],[94,86]]],
 'ㅉ':[[[6,22],[42,22],[6,86]],[[24,52],[46,86]],[[54,22],[90,22],[54,86]],[[72,52],[94,86]]]};
const pd=p=>p.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('');
const plen=p=>{let s=0;for(let i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return s};
function resample(p,n){const L=plen(p);if(!L)return Array(n).fill(p[0]);const out=[p[0]];let acc=0,j=1,step=L/(n-1),prev=p[0];
 for(let k=1;k<n;k++){const target=step*k;while(j<p.length){const seg=Math.hypot(p[j][0]-prev[0],p[j][1]-prev[1]);if(acc+seg>=target-1e-9){const t=seg?(target-acc)/seg:0;prev=[prev[0]+(p[j][0]-prev[0])*t,prev[1]+(p[j][1]-prev[1])*t];acc=target;out.push(prev);break}acc+=seg;prev=p[j];j++}if(out.length<=k)out.push(p[p.length-1])}return out}
function dSeg(q,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;let t=l?((q[0]-a[0])*dx+(q[1]-a[1])*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(q[0]-a[0]-t*dx,q[1]-a[1]-t*dy)}
const dPoly=(q,p)=>{let m=1e9;for(let i=1;i<p.length;i++)m=Math.min(m,dSeg(q,p[i-1],p[i]));return p.length===1?Math.hypot(q[0]-p[0][0],q[1]-p[0][1]):m};
function strokeOk(U,T,sc,loose){const k=loose?1.45:1,ru0=resample(U,20),rt=resample(T,20),closed=Math.hypot(T[0][0]-T[T.length-1][0],T[0][1]-T[T.length-1][1])<3;
 const lu=plen(U),lt=plen(T);if(lu<lt*(loose?.35:.45)||lu>lt*(loose?2.8:2.2)+10)return false;
 // konum toleransı: çizginin ağırlık merkezini hedefe kaydır (şekil ve yön önemli, birkaç birim kayma önemli değil)
 const cen=p=>p.reduce((a,q)=>[a[0]+q[0]/p.length,a[1]+q[1]/p.length],[0,0]),cu=cen(ru0),ct=cen(rt),off=Math.hypot(cu[0]-ct[0],cu[1]-ct[1]);
 if(off>(loose?30:16))return false;const dx=ct[0]-cu[0],dy=ct[1]-cu[1],ru=ru0.map(q=>[q[0]+dx,q[1]+dy]),Us=U.map(q=>[q[0]+dx,q[1]+dy]);
 if(!closed){const vu=[ru[19][0]-ru[0][0],ru[19][1]-ru[0][1]],vt=[rt[19][0]-rt[0][0],rt[19][1]-rt[0][1]],nu=Math.hypot(...vu),nt=Math.hypot(...vt);if(nu>4&&nt>4&&(vu[0]*vt[0]+vu[1]*vt[1])/(nu*nt)<(loose?.75:.82))return false}
 if(!closed&&(Math.hypot(ru[0][0]-rt[0][0],ru[0][1]-rt[0][1])>22*k||Math.hypot(ru[19][0]-rt[19][0],ru[19][1]-rt[19][1])>22*k))return false;
 const au=ru.reduce((a,q)=>a+dPoly(q,T),0)/20,at=rt.reduce((a,q)=>a+dPoly(q,Us),0)/20;return au<11*k&&at<13*k}
// hece düzeni: ünsüz + ünlü kutuları
const box=(p,b)=>p.map(([x,y])=>[b[0]+x/100*(b[2]-b[0]),b[1]+y/100*(b[3]-b[1])]);
function sylStrokes(c,v){const H='ㅗㅛㅜㅠㅡ',V='ㅏㅐㅑㅒㅓㅔㅕㅖㅣ';let bc,bv;
 if(V.includes(v)){bc=[5,15,50,85];bv=[38,0,100,100]}else if(H.includes(v)){bc=[20,2,80,50];bv=[0,28,100,100]}else{bc=[5,4,48,44];bv=[0,30,100,100]}
 return{st:STK[c].map(s=>box(s,bc)).concat(STK[v].map(s=>box(s,bv))),sc:.62}}
function mkWriter(host,strokes,opt={}){const NS='http://www.w3.org/2000/svg',sc=opt.sc||1,outline=opt.outline!==false;
 host.innerHTML=`<svg class="wsvg" viewBox="0 0 100 100" role="img" aria-label="yazma alanı"><path class="wgrid" d="M50 0V100M0 50H100"/><g class="wg${outline?'':' off'}">${strokes.map(s=>`<path d="${pd(s)}"/>`).join('')}</g><g class="wd"></g><g class="wdemo"></g><g class="wh"></g><path class="wu" d=""/></svg>`;
 const svg=host.querySelector('svg'),gd=svg.querySelector('.wd'),gh=svg.querySelector('.wh'),gdm=svg.querySelector('.wdemo'),wu=svg.querySelector('.wu'),gg=svg.querySelector('.wg');
 let k=0,miss=0,tot=0,pts=null,on=false,locked=false,dT=[];
 const hint=()=>{if(k>=strokes.length){gh.innerHTML='';return}const s=strokes[k][0];gh.innerHTML=`<circle cx="${s[0]}" cy="${s[1]}" r="4.6"/><text x="${s[0]}" y="${s[1]+1.9}">${k+1}</text>`};
 const drawPath=(g,p,cls,dur)=>{const e=document.createElementNS(NS,'path');e.setAttribute('d',pd(p));if(cls)e.setAttribute('class',cls);g.append(e);
  if(dur){const L=e.getTotalLength();e.style.strokeDasharray=L;e.style.strokeDashoffset=L;e.getBoundingClientRect();e.style.transition=`stroke-dashoffset ${dur}s ease-out`;e.style.strokeDashoffset=0}return e};
 const P=e=>{const r=svg.getBoundingClientRect();return[(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100]};
 svg.addEventListener('pointerdown',e=>{if(locked||k>=strokes.length)return;on=true;try{svg.setPointerCapture(e.pointerId)}catch(x){}pts=[P(e)];wu.setAttribute('d','');e.preventDefault()});
 svg.addEventListener('pointermove',e=>{if(!on)return;pts.push(P(e));wu.setAttribute('d',pd(pts));e.preventDefault()});
 const up=()=>{if(!on)return;on=false;if(plen(pts)<4){wu.setAttribute('d','');return}
  if(strokeOk(pts,strokes[k],sc,!!opt.loose)){drawPath(gd,strokes[k],'',.3);wu.setAttribute('d','');k++;miss=0;hint();opt.onStroke&&opt.onStroke(true,k,strokes.length);
   if(k===strokes.length){locked=true;svg.classList.add('done');opt.onDone&&opt.onDone(tot)}}
  else{tot++;miss++;wu.classList.add('bad');setTimeout(()=>{wu.classList.remove('bad');wu.setAttribute('d','')},380);
   if(miss>=2){const f=drawPath(gdm,strokes[k],'wflash',.6);setTimeout(()=>f.remove(),1300)}opt.onStroke&&opt.onStroke(false,k,strokes.length)}};
 svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
 const api={reset(){dT.forEach(clearTimeout);dT=[];k=0;miss=0;tot=0;locked=false;gd.innerHTML='';gdm.innerHTML='';svg.classList.remove('done');hint();gg.classList.toggle('off',!outline)},
  demo(){api.reset();locked=true;gh.innerHTML='';strokes.forEach((s,i)=>dT.push(setTimeout(()=>drawPath(gdm,s,'wdm',.45),i*600)));dT.push(setTimeout(()=>{gdm.innerHTML='';locked=false;hint()},strokes.length*600+700))},
  reveal(){gg.classList.remove('off')},get misses(){return tot},get count(){return strokes.length}};
 hint();return api}
function renderQ(){$('hlesson').classList.remove('shake');const q=HL.qs[HL.i],ko=S.lang==='ko',n=HL.qs.length;gtPre([...qSays(q),...qSays(HL.qs[HL.i+1])]);
 $('hlProg').style.width=(HL.i/n*100)+'%';$('hlCount').textContent=`${HL.i+1} / ${n}`;
 const ins={hearL:ko?'소리를 듣고 글자를 고르세요':'Dinlə və hərfi seç',seeL:ko?'이 글자는 어떻게 읽을까요? 들어 보고 고르세요':'Bu hərf necə oxunur? Dinləyib seç',
  find:ko?'이 단어에 들어 있는 글자는?':'Bu sözdə hansı hərf var?',hearW:ko?'소리를 듣고 단어를 고르세요':'Dinlə və sözü seç',
  comb:ko?'합치면 어떤 글자가 될까요?':'Birləşdir: hansı heca alınır?',miss:ko?'들어 보고 빈칸에 들어갈 글자를 고르세요':'Dinlə və boş hecanı tap',
  match:ko?'소리를 먼저 눌러 듣고, 그 소리의 글자를 고르세요':'Əvvəlcə bir səsə toxun və dinlə, sonra o səsin hərfini seç',
  spell:ko?'뜻을 보고 맞는 철자를 고르세요 (소리는 같아요!)':'Mənasına bax, düzgün yazılışı seç (səsləri eynidir!)',hearS:ko?'소리를 듣고 글자를 고르세요':'Dinlə və hecanı seç',readW:ko?'이 단어는 어떻게 읽을까요? 들어 보고 고르세요':'Bu söz necə oxunur? Dinləyib seç',
  dict:ko?'들리는 글자를 손가락으로 써 보세요':'Eşitdiyin hecanı barmağınla yaz'}[q.t];
 HL.lock=false;HL.sel=null;HL.m=null;
 if(q.t==='match'){HL.m={l:null,r:null,done:0,miss:0};
  $('hlBody').innerHTML=`<div class="hcard q"><p class="qins">${ins}</p><div class="hmatch"><div>${q.auds.map((x,i)=>`<button class="hmbtn hmR" type="button" data-mr="${i}" aria-label="${ko?'소리':'səs'} ${i+1}">${SPK}<span>${i+1}</span></button>`).join('')}</div>
   <div class="hmlets">${q.lets.map((x,i)=>`<button class="hmbtn hmL" type="button" data-ml="${i}" lang="ko">${x.l}</button>`).join('')}</div></div><p class="hfb" id="hFb"></p></div>`;return}
 if(q.t==='dict'){
  $('hlBody').innerHTML=`<div class="hcard q dict"><p class="qins">${ins}</p><button class="hbigsay sm" type="button" data-say="${esc(q.say)}" aria-label="${ko?'다시 듣기':'Yenidən dinlə'}">${SPK}</button>
   <div class="wbox" id="wBox"></div><p class="hfb" id="hFb"></p></div>
   <div class="hbtns"><button class="secondary" type="button" data-act="wreset">${ko?'다시 쓰기':'Yenidən yaz'}</button><button class="secondary" type="button" data-act="wgive">${ko?'모르겠어요':'Bilmirəm'}</button></div>`;
  const ss=sylStrokes(q.parts[0],q.parts[1]);if(homOf(q.parts[1]).length>1)$('hlBody').querySelector('.qins').insertAdjacentHTML('afterend',`<p class="hhint">${ko?'모음':'Sait'}: <b lang="ko">${q.parts[1]}</b></p>`);$('hFb').textContent=ko?'획 순서대로 써요. 틀리면 힌트가 나와요':'Xətləri ardıcıl yaz; səhv olanda ipucu çıxır';
  HL.w=mkWriter($('wBox'),ss.st,{sc:ss.sc,outline:false,loose:true,onDone:m=>{if(HL.lock)return;HL.lock=true;hResult(q,m<=3,`<span lang="ko">${q.parts[0]} + ${q.parts[1]} = <em>${q.ans}</em></span> · ${m<=3?(ko?'잘 썼어요!':'Gözəl yazdın!'):(ko?'완성했어요! 다음엔 더 정확하게':'Tamamladın! Növbəti dəfə daha az səhv')}`,q.ans)}});
  setTimeout(()=>sayA(q.say),120);return}
 let top='';
 if(q.t==='hearL'||q.t==='hearW'||q.t==='hearS')top=`<button class="hbigsay" type="button" data-say="${esc(q.say)}" aria-label="${ko?'다시 듣기':'Yenidən dinlə'}">${SPK}</button>`;
 else if(q.t==='seeL')top=`<div class="hbig" lang="ko">${q.L.l}</div>`;
 else if(q.t==='spell')top=`<div class="hqword hspm">${esc(q.w[1])}</div><button class="say sm" type="button" data-say="${esc(q.w[0])}" aria-label="${ko?'듣기':'Dinlə'}">${SPK}</button>`;
 else if(q.t==='readW')top=`<div class="hqword" lang="ko">${esc(q.w[0])}</div><span class="hmean">${esc(q.w[1])}</span>`;
 else if(q.t==='comb')top=`<div class="hcomb" lang="ko"><b class="${q.hi===0?'hl':''}">${q.parts[0]}</b><i>+</i><b class="${q.hi===1?'hl':''}">${q.parts[1]}</b><i>=</i><b class="qm">?</b></div>`;
 else if(q.t==='miss')top=`<div class="hqword" lang="ko">${[...q.w[0]].map((ch,i)=>i===q.idx?'<span class="hblank">?</span>':esc(ch)).join('')}</div><span class="hmean">${esc(q.w[1])}</span><button class="say sm" type="button" data-say="${esc(q.w[0])}" aria-label="${ko?'듣기':'Dinlə'}">${SPK}</button>`;
 else top=`<div class="hqword" lang="ko">${esc(q.w[0])}</div><span class="hmean">${esc(q.w[1])}</span><button class="say sm" type="button" data-say="${esc(q.w[0])}" aria-label="${ko?'듣기':'Dinlə'}">${SPK}</button>`;
 const aud=q.t==='seeL'||q.t==='readW';const opts=q.opts.map((o,i)=>aud?`<button class="answer haud" type="button" data-i="${i}">${SPK}<span>${i+1}</span></button>`
  :`<button class="answer hopt${q.t==='hearW'||q.t==='spell'?' wd':''}" type="button" data-i="${i}" lang="ko">${esc(o.lab)}</button>`).join('');
 $('hlBody').innerHTML=`<div class="hcard q"><p class="qins">${ins}</p>${top}<p class="hfb" id="hFb"></p></div>
  <div class="answers h${q.opts.length}">${opts}</div>${aud?`<button class="primary hgo" type="button" data-act="pick" disabled>${ko?'이 소리예요':'Bu səs'}</button>`:''}`;
 if(q.say)setTimeout(()=>sayA(q.say),120)}
function hResult(q,ok,fb,say){if(ok){HL.score++;try{BGM.sfx('ok')}catch(e){}}else{try{BGM.sfx('no')}catch(e){}const s=$('hlesson');s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake');s.addEventListener('animationend',()=>s.classList.remove('shake'),{once:true})}
 $('hFb').innerHTML=fb;if(say)setTimeout(()=>sayA(say),250);
 setTimeout(()=>{if(!HL||HL.qs[HL.i]!==q)return;HL.i++;HL.i<HL.qs.length?renderQ():hFinish()},ok?1600:2600)}
function hAnswer(i){if(HL.lock||i==null)return;const q=HL.qs[HL.i],o=q.opts[i],L=q.L;HL.lock=true;
 [...$('hlBody').querySelectorAll('.answer')].forEach((b,k)=>{if(q.opts[k].ok)b.classList.add('ok');else if(k===i)b.classList.add('no');b.disabled=true});
 const pk=$('hlBody').querySelector('[data-act="pick"]');if(pk)pk.disabled=true;
 let fb=`<b lang="ko">${L.l}</b> = <span lang="ko">${esc(L.n)}</span>`+(q.w?` · <span lang="ko">${hiW(q.w[0],L.l)}</span> <small>${esc(q.w[1])}</small>`:''),say=q.w?q.w[0]:L.n;
 if(q.t==='comb'||q.t==='hearS'){fb=`<span lang="ko">${q.parts[0]} + ${q.parts[1]} = <em>${q.ans}</em></span>`;say=q.ans}
 if(q.t==='miss'){const b=$('hlBody').querySelector('.hblank');if(b){b.textContent=[...q.w[0]][q.idx];b.classList.add('in')}}
 hResult(q,o.ok,fb,say)}
function hMatchTap(side,i){const q=HL.qs[HL.i],m=HL.m;if(!m||HL.lock)return;const ko=S.lang==='ko';
 const btn=$('hlBody').querySelector(side==='l'?`[data-ml="${i}"]`:`[data-mr="${i}"]`);if(!btn||btn.disabled)return;
 if(side==='r'){sayA(q.auds[i].n);m.r=i;$('hlBody').querySelectorAll('.hmR').forEach(b=>b.classList.toggle('sel',b===btn));$('hlBody').querySelector('.hmlets').classList.add('ready');$('hFb').textContent='';return}
 if(m.r==null){$('hFb').textContent=ko?'먼저 왼쪽 소리를 눌러 들어 보세요':'Əvvəlcə soldakı bir səsə toxun və dinlə';const r=$('hlBody').querySelector('.hmR:not(:disabled)');if(r){r.classList.remove('nudge');void r.offsetWidth;r.classList.add('nudge')}return}
 const bl=btn,br=$('hlBody').querySelector(`[data-mr="${m.r}"]`);
 if(q.lets[i]===q.auds[m.r]){[bl,br].forEach(b=>{b.classList.remove('sel');b.classList.add('ok');b.disabled=true});br.querySelector('span').textContent=q.auds[m.r].n;m.done++;try{BGM.sfx('ok')}catch(e){}}
 else{m.miss++;bl.classList.add('no');setTimeout(()=>bl.classList.remove('no'),500);try{BGM.sfx('no')}catch(e){}$('hFb').textContent=ko?'다시 들어 보고 골라요':'Yenidən dinlə və seç';return}
 m.r=null;$('hlBody').querySelector('.hmlets').classList.remove('ready');
 if(m.done===q.lets.length){HL.lock=true;const ok=m.miss<=1;hResult(q,ok,m.miss?(ko?`실수 ${m.miss}번`:`${m.miss} səhv`)+(ok?(ko?' · 잘했어요!':' · Əla!'):(ko?' · 다시 연습해 봐요':' · bir az da məşq')):(ko?'모두 맞혔어요!':'Hamısı düzdür!'),null)}}
function hFinish(){const n=HL.qs.length,sc=HL.score,st=sc>=n?3:sc>=Math.ceil(n*.7)?2:sc>0?1:0,ko=S.lang==='ko';S.a0=S.a0||{};
 if(HL.L)S.a0[HL.L.l]=Math.max(S.a0[HL.L.l]||0,st);
 if(sc)gain(sc);save();played=true;try{gcEv('az/a0/'+(HL.L?HL.L.l:'test-'+HL.G.id))}catch(e){}
 const next=HL.L?A0L[A0L.indexOf(HL.L)+1]:null;
 $('hlProg').style.width='100%';$('hlCount').textContent='';
 const title=st===3?(ko?'완벽해요!':'Möhtəşəm!'):st===2?(ko?'잘했어요!':'Çox yaxşı!'):(ko?'조금만 더 연습해요':'Bir az da məşq edək');
 $('hlBody').innerHTML=`<div class="hcard done"><div class="rmini">${art()}</div><h2>${title}</h2>${a0Stars(st)}
  <p>${ko?`${n}문제 중 ${sc}개 정답 · 양분 +${sc}`:`${n} sualdan ${sc} düz · +${sc} qida`}</p></div>
  <div class="hbtns"><button class="secondary" type="button" data-act="again">${ko?'다시 하기':'Yenidən'}</button>${next?`<button class="primary" type="button" data-act="next">${ko?'다음 글자':'Növbəti hərf'} <b lang="ko">${next.l}</b> →</button>`:`<button class="primary" type="button" data-act="hub">${ko?'목록으로':'Siyahıya qayıt'}</button>`}</div>`;
 try{$('hlBody').querySelector('.rmini').classList.add('happy')}catch(e){}}

// ---------- Hece sekmesi: ünsüz × ünlü birleştir (가나다… / 아야어여… / 고노도… / 갸냐댜…) ----------
const GN_C=['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ','ㅂ','ㅅ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'],GN_V=['ㅏ','ㅑ','ㅓ','ㅕ','ㅗ','ㅛ','ㅜ','ㅠ','ㅡ','ㅣ'];
let gnT=null,GANADA=[];
function gnList(){const m=S.gnMode==='v'?'v':'c';return m==='c'?GN_C.map(c=>syl(c,S.gnV||'ㅏ')):GN_V.map(v=>syl(S.gnC||'ㅇ',v))}
function ganadaHTML(ko){const m=S.gnMode==='v'?'v':'c',fixV=S.gnV||'ㅏ',fixC=S.gnC||'ㅇ';GANADA=gnList();
 const chips=(m==='c'?GN_V:GN_C).map(x=>`<button class="gnchip${(m==='c'?fixV:fixC)===x?' on':''} ${m==='c'?'v':'c'}" type="button" data-gfix="${x}" lang="ko">${x}</button>`).join('');
 return `<section class="hsec gnd"><div class="gnmode"><button type="button" class="${m==='c'?'on':''}" data-gmode="c"><b lang="ko">가나다</b><small>${ko?'자음 바꾸기':'Samitləri dəyiş'}</small></button><button type="button" class="${m==='v'?'on':''}" data-gmode="v"><b lang="ko">아야어여</b><small>${ko?'모음 바꾸기':'Saitləri dəyiş'}</small></button></div>
 <p class="tiny gnlab">${m==='c'?(ko?'모음을 고르세요':'Bir sait seç'):(ko?'자음을 고르세요':'Bir samit seç')}</p><div class="gnchips">${chips}</div>
 <div class="hsh gnh"><h3 lang="ko">${GANADA.slice(0,4).join(' ')} …</h3><button class="hsecq" type="button" id="gnAll">${ko?'▶ 전체 듣기':'▶ Hamısını dinlə'}</button></div>
 <div class="gngrid${m==='v'?' g5':''}">${GANADA.map((g,i)=>{const j=jamo(g);return `<button class="gnt" type="button" data-gn="${i}"><b lang="ko">${g}</b><span class="gnp" lang="ko"><i class="c">${j[0]}</i>+<i class="v">${j[1]}</i></span></button>`}).join('')}</div>
 <p class="tiny gntip">${ko?'자음(분홍) + 모음(파랑) = 한 글자. ㅇ은 앞에서 소리가 없어요: ㅇ + ㅏ = 아':'Samit (çəhrayı) + sait (mavi) = bir heca. ㅇ əvvəldə səs vermir: ㅇ + ㅏ = 아 (a)'}</p></section>`}
function gnStop(){clearTimeout(gnT);gnT=null;document.querySelectorAll('.gnt.on').forEach(b=>b.classList.remove('on'));const a=$('gnAll');if(a)a.textContent=S.lang==='ko'?'▶ 전체 듣기':'▶ Hamısını dinlə'}
function gnSay(i){document.querySelectorAll('.gnt.on').forEach(b=>b.classList.remove('on'));const b=document.querySelector(`.gnt[data-gn="${i}"]`);if(b){b.classList.add('on');b.scrollIntoView({block:'nearest',behavior:'smooth'})}try{speak(GANADA[i],true)}catch(e){}}
function gnPlayAll(){if(gnT){gnStop();return}const a=$('gnAll');if(a)a.textContent=S.lang==='ko'?'■ 멈추기':'■ Dayandır';let i=0;
 const step=()=>{if($('hangul').hidden||!document.querySelector('.gnd')){gnStop();return}if(i>=GANADA.length){gnT=setTimeout(gnStop,700);return}gnSay(i++);gnT=setTimeout(step,820)};step()}
function gnRefresh(){gnStop();const ko=S.lang==='ko';$('hList').innerHTML=ganadaHTML(ko);gtPre(GANADA,14)}
$('hTabs').addEventListener('click',e=>{gnStop();const b=e.target.closest('[data-ht]');if(!b)return;S.a0tab=b.dataset.ht;save();renderHangul();$('hList').scrollTop=0});
$('hList').addEventListener('click',e=>{const gm=e.target.closest('[data-gmode]');if(gm){S.gnMode=gm.dataset.gmode;save();gnRefresh();return}const gf=e.target.closest('[data-gfix]');if(gf){if(S.gnMode==='v')S.gnC=gf.dataset.gfix;else S.gnV=gf.dataset.gfix;save();gnRefresh();return}const gn=e.target.closest('[data-gn]');if(gn){if(gnT)gnStop();gnSay(+gn.dataset.gn);return}if(e.target.closest('#gnAll')){gnPlayAll();return}const t=e.target.closest('[data-l]');if(t){openLetter(t.dataset.l);return}const g=e.target.closest('[data-gt]');if(g)startGroupTest(g.dataset.gt)});
$('hlBody').addEventListener('click',e=>{
 const ml=e.target.closest('[data-ml]'),mr=e.target.closest('[data-mr]');if(ml){hMatchTap('l',+ml.dataset.ml);return}if(mr){hMatchTap('r',+mr.dataset.mr);return}
 const a=e.target.closest('.answer');
 if(a){const i=+a.dataset.i,q=HL.qs[HL.i];if(a.classList.contains('haud')){if(HL.lock)return;sayA(q.opts[i].say);HL.sel=i;$('hlBody').querySelectorAll('.haud').forEach(b=>b.classList.toggle('sel',b===a));const pk=$('hlBody').querySelector('[data-act="pick"]');if(pk)pk.disabled=false}else hAnswer(i);return}
 const s=e.target.closest('[data-say]');if(s){sayA(s.dataset.say);s.classList.remove('play');void s.offsetWidth;s.classList.add('play');return}
 const b=e.target.closest('[data-act]');if(!b)return;const act=b.dataset.act;
 if(act==='quiz')startLetterQuiz();else if(act==='pick')hAnswer(HL.sel);
 else if(act==='write')renderWrite();
 else if(act==='wreset'){if(HL.w&&!HL.lock){HL.w.reset();const f=$('hFb');if(f)f.textContent=''}}
 else if(act==='wdemo'){if(HL.w)HL.w.demo()}
 else if(act==='wgive'){const q=HL.qs[HL.i];if(HL.lock||!q)return;HL.lock=true;HL.w.reveal();hResult(q,false,`<span lang="ko">${q.parts[0]} + ${q.parts[1]} = <em>${q.ans}</em></span>`,q.ans)}
 else if(act==='again'){if(HL.L){HL={L:HL.L,G:HL.L.g};startLetterQuiz()}else startGroupTest(HL.G.id)}
 else if(act==='next'){openLetter(A0L[A0L.indexOf(HL.L)+1].l)}else if(act==='hub'){HL=null;openHangul()}});
$('hBack').onclick=()=>{show('home');renderHome();if(played){played=false;setTimeout(waterCheer,350)}};
$('hlBack').onclick=()=>{HL=null;openHangul()};
function openSoon(){const ko=S.lang==='ko';$('soonArt').innerHTML=art();$('soonBadge').textContent=ko?'개발 중':'Hazırlanır';$('soonTitle').textContent=ko?'A0 · 한글':'A0 · Hangıl';
 $('soonTxt').textContent=ko?'자음·모음과 글자마다 대표 단어 5개로 소리와 발음을 익히는 새 게임을 만들고 있어요. 곧 만나요!':'Samitlər, saitlər və hər hərf üçün 5 nümunə sözlə Hangılın səslərini və tələffüzünü öyrədən yeni oyun hazırlayırıq. Tezliklə!';
 $('soonOk').textContent=ko?'확인':'Oldu';$('mSoon').hidden=false}
$('soonOk').onclick=()=>{$('mSoon').hidden=true};$('mSoon').addEventListener('click',e=>{if(e.target.id==='mSoon')$('mSoon').hidden=true});
$('selUnit').onchange=e=>{S.unit=e.target.value;save();renderHome()};

// ---------- seçenekler: aynı bölüm, aynı tür, birbirine yakın ----------
function rankCands(e,list){
 const sc=x=>(x.verb!==e.verb?100:0)+(x.unit!==e.unit?10+Math.min(Math.abs(x.ui-e.ui),20):0)+(x.lv!==e.lv?50:0)+Math.random()*3;
 return list.map(x=>[sc(x),x]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);
}
function optionsFor(e){
 let cand;
 if(e.parent){const w=e.parent,L=lvById(w.grp);
  const sib=shuffle(w.pairs.filter(p=>p!==e));
  const near=rankCands({...w,verb:e.verb},L.words.filter(x=>x!==w&&x.pairs.length));
  const others=near.flatMap(x=>{const ps=shuffle(x.pairs.slice());return ps.filter(p=>p.verb===e.verb).concat(ps.filter(p=>p.verb!==e.verb)).slice(0,1)});
  cand=[...sib,...others];
 }else{const L=lvById(e.grp);cand=rankCands(e,L.words.filter(x=>x!==e&&x.ko!==e.ko))}
 const wrong=[];
 for(const c of cand){if(clash(c.tr,e.tr)||wrong.some(w=>clash(w.tr,c.tr))||c.ko===e.ko)continue;wrong.push(c);if(wrong.length===3)break}
 return shuffle([e,...wrong]);
}

// ---------- test ----------
let state=null,deck=null,timer=null;
const SECONDS=12,BONUS_EXTRA=2,BASE=5,BONUS=3,STREAK_EVERY=5,STREAK_XP=3;
function show(id){['home','game','cards','prog','review','result','hangul','hlesson','yaz'].forEach(s=>$(s).hidden=s!==id);try{BGM.study(['game','cards','review','hlesson','yaz'].includes(id));BGM.hush(id==='hlesson'||id==='hangul'||(IOSA&&id==='yaz'),IOSA)}catch(e){}document.body.classList.toggle('ywide',id==='yaz')}
function buildQueue(){
 const score=w=>{const m=S.mem[w.id];return (m?m.c*2-m.w:-1)+Math.random()*1.5};
 // önce zayıf ve yeni kelimeler seçilir, sonra seçilen 10 kelimenin sırası tamamen karıştırılır
 return shuffle(pool().slice().sort((x,y)=>score(x)-score(y)).slice(0,S.size||Infinity));
}
function start(kind,items){
 const queue=items||(kind==='review'?shuffle(S.retry.map(id=>BYID.get(id)).filter(Boolean)).slice(0,20):buildQueue());
 if(!queue.length)return;
 state={kind,queue,index:0,phase:'q',bonus:false,entry:null,options:[],correct:0,answered:0,xp:0,streak:0,bestStreak:0,mistakes:new Map(),offerBonus:false,chosen:null};
 deck=null;gtPre(queue.slice(0,3).map(sayText));show('game');ask(false);
}
const sayText=e=>e.hanja?(e.ko.match(/\((.+?)\)/)||[,e.ko])[1]:e.ko;
function ask(bonus){
 clearInterval(timer);
 const item=state.queue[state.index];
 state.bonus=bonus;state.phase='q';state.chosen=null;
 state.entry=bonus?shuffle(item.pairs.slice())[0]:item;
 state.options=optionsFor(state.entry);
 $('fb').hidden=true;
 renderQuestionText();
 $('answers').innerHTML=state.options.map((o,i)=>`<button class="answer" data-o="${esc(o.id)}"><span class="n">${i+1}</span><span>${esc(o.tr)}</span></button>`).join('');
 $('qMini').innerHTML=art();
 const secs=SECONDS+(bonus?BONUS_EXTRA:0);
 $('tLine').hidden=!S.timer;state.secs=secs;
 if(S.timer){state.deadline=performance.now()+secs*1000;tick();timer=setInterval(tick,100)}else $('gTime').textContent='';
 if(S.auto)speak(sayText(state.entry));
 gtPre(state.queue.slice(state.index+1,state.index+3).map(sayText));
 $('answers').querySelector('button').focus({preventScroll:true});
}
function renderQuestionText(){
 const e=state.entry,item=state.queue[state.index],m=S.mem[item.id];
 $('gCount').textContent=`${state.index+1} / ${state.queue.length}`;
 $('gXp').textContent=`+${state.xp} ${t('nutrient').toLowerCase()}`;
 $('gProg').style.width=(state.index/state.queue.length*100)+'%';
 $('gMode').textContent=S.timer?t('modeTimed'):t('modeFree');
 const k=$('qKind'),lvName=lvById(lvOf(item)).name;
 if(state.bonus){k.textContent=t('kBonus');k.className='qkind bonus'}
 else if(item.parent){k.textContent=t('kPairRev');k.className='qkind rev'}
 else if(state.kind==='review'){k.textContent=t('kRev')+' · '+lvName;k.className='qkind rev'}
 else{k.textContent=(m?t('kBase'):t('kNew'))+' · '+lvName;k.className='qkind'}
 $('qIns').textContent=e.parent?t('qPair'):e.hanja?t('qHanja'):t('qWord');
 $('qWord').textContent=e.ko;$('qWord').classList.toggle('long',e.ko.length>6);
}
function tick(){
 if(!state||state.phase!=='q'||!$('mLv').hidden)return;
 const left=Math.max(0,(state.deadline-performance.now())/1000);
 $('gTimer').style.width=(left/state.secs*100)+'%';
 $('gTime').textContent=t('sec',left.toFixed(1));
 $('tLine').classList.toggle('urgent',left<=3);$('gTime').classList.toggle('urgent',left<=3);
 if(left<=0)answer(null);
}
function addRetry(id){if(!S.retry.includes(id))S.retry=[...S.retry,id].slice(-200)}
function gain(n){const before=S.level;S.xp+=n;S.level=Math.max(S.level,levelOf(S.xp));save();if(S.level>before)setTimeout(levelUp,350)}
function answer(id){
 if(!state||state.phase!=='q')return;
 clearInterval(timer);state.phase='fb';
 const e=state.entry,item=state.queue[state.index],bonus=state.bonus,correct=id===e.id;
 state.chosen=id&&!correct?state.options.find(o=>o.id===id):null;state.timeout=id===null;
 document.querySelectorAll('.answer').forEach(b=>{b.disabled=true;const o=b.dataset.o;b.classList.add(o===e.id?'ok':o===id?'no':'dim')});
 if(!bonus){
  state.answered++;
  const m=S.mem[item.id]||(S.mem[item.id]={c:0,w:0});
  if(correct){m.c++;state.correct++}else m.w++;
  if(correct&&state.kind==='review')S.retry=S.retry.filter(x=>x!==item.id);
 }
 if(!correct){state.mistakes.set(e.id,e);addRetry(e.id)}
 else if(bonus)S.retry=S.retry.filter(x=>x!==e.id);
 let g=0,sb=0;
 if(!bonus){state.streak=correct?state.streak+1:0;state.bestStreak=Math.max(state.bestStreak,state.streak);S.best=Math.max(S.best,state.streak);
  if(correct&&state.streak%STREAK_EVERY===0)sb=STREAK_XP}
 if(correct)g=(bonus?BONUS:BASE)+sb;
 state.gain=g;state.sb=sb;state.correctNow=correct;state.xp+=g;
 state.offerBonus=!bonus&&correct&&!item.parent&&item.pairs.length>0;
 if(correct){$('qMini').classList.add('happy');setTimeout(()=>$('qMini').classList.remove('happy'),1500)}
 BGM.sfx(correct?'ok':'no');if(!correct&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const gm=$('game');gm.addEventListener('animationend',()=>gm.classList.remove('shake'),{once:true});gm.classList.remove('shake');void gm.offsetWidth;gm.classList.add('shake');setTimeout(()=>gm.classList.remove('shake'),600)}
 renderFeedback();const fbAt=state;setTimeout(()=>{if(state!==fbAt||state.phase!=='fb')return;$('fb').hidden=false;$('fNext').focus({preventScroll:true})},correct?750:650);
 gain(g);
}
function renderFeedback(){
 const e=state.entry,correct=state.correctNow;
 $('fIcon').textContent=correct?'✓':state.timeout?'◷':'↻';$('fIcon').className='ficon'+(correct?'':' no');
 $('fTitle').textContent=correct?(state.sb?t('streakT',state.streak):t('right')):state.timeout?t('timeup'):t('wrong');
 $('fReward').textContent=correct?t('plus',state.gain,state.sb):state.bonus?t('bonusFree'):t('willRepeat');
 $('fWord').textContent=e.ko;$('fMean').textContent=e.tr;
 const w=e.parent||e;
 $('fPairs').innerHTML=(w.note&&!state.offerBonus?`<span class="note">${esc(w.note)}</span>`:'')+(!state.offerBonus?w.pairs:[]).map(p=>`<span>${esc(p.ko)} · ${esc(p.tr)}</span>`).join('');
 $('fMine').hidden=!state.chosen;if(state.chosen)$('fMine').textContent=t('mine')+state.chosen.tr;
 $('fNote').textContent=state.offerBonus?t('askBonus'):correct?t('sayIt'):'';
 const last=state.index===state.queue.length-1;
 $('fNext').textContent=state.offerBonus?t('bonusBtn'):last?t('seeRes'):t('next');
 $('fSkip').hidden=!state.offerBonus;$('fSkip').textContent=last?t('seeRes'):t('skip');
}
function advance(){if(state.index>=state.queue.length-1){finish();return}state.index++;ask(false)}
$('answers').addEventListener('click',e=>{const b=e.target.closest('.answer');if(b)answer(b.dataset.o)});
$('fNext').onclick=()=>{if(state.offerBonus){state.offerBonus=false;ask(true)}else advance()};
$('fSkip').onclick=()=>advance();
$('qSay').onclick=()=>speak(sayText(state.entry),true);
$('fSay').onclick=()=>speak(sayText(state.entry),true);
$('bQuit').onclick=()=>{clearInterval(timer);if(state.answered)finish();else{state=null;show('home');renderHome()}};

// ---------- kartlar (çevirmeli) ----------
function startCards(items){
 const list=items||buildQueue();if(!list.length)return;
 state=null;deck={list:list.slice(),i:0,known:0,unknown:new Map(),xp:0,again:new Set()};
 show('cards');renderCard();
}
function renderCard(){
 const w=deck.list[deck.i];$('flip').classList.remove('on');
 $('cCount').textContent=`${deck.i+1} / ${deck.list.length}`;$('cKnown').textContent=t('knownN',deck.known);
 $('cProg').style.width=(deck.i/deck.list.length*100)+'%';
 const base=w.parent||w;
 $('cUnit').textContent=w.parent?t('kPairRev'):`${lvById(base.grp).name} · ${t('unitN',base.unit)}`;
 $('cFront').textContent=w.ko;$('cFront').classList.toggle('long',w.ko.length>6);
 $('cBackKo').innerHTML=`<span>${esc(w.ko)}</span><button class="say sm" data-say="${esc(w.id)}" aria-label="${esc(t('listen'))}">${SPK}</button>`;
 $('cBackTr').textContent=w.tr;
 $('cPairs').innerHTML=(w.note?`<li class="note"><div><span>${esc(w.note)}</span></div></li>`:'')+(w.pairs||[]).map(p=>`<li><div><b>${esc(p.ko)}</b><span>${esc(p.tr)}</span></div><button class="say sm" data-say="${esc(p.id)}" aria-label="${esc(t('listen'))}">${SPK}</button></li>`).join('');
 $('kNo').textContent=t('kNoBtn');$('kYes').textContent=t('kYesBtn');
 if(S.auto)speak(sayText(w));
 gtPre([...(w.pairs||[]).map(p=>p.ko),...deck.list.slice(deck.i+1,deck.i+3).map(sayText)]);
}
$('flip').addEventListener('click',e=>{const s=e.target.closest('[data-say]');if(s){e.stopPropagation();speak(sayText(BYID.get(s.dataset.say)),true);return}$('flip').classList.toggle('on')});
function cardAnswer(knew){
 if(!deck||$('cards').hidden)return;const w=deck.list[deck.i];
 const m=S.mem[w.id]||(S.mem[w.id]={c:0,w:0});
 if(knew){m.c++;deck.known++;deck.xp+=1;S.retry=S.retry.filter(x=>x!==w.id);gain(1)}
 else{m.w++;deck.unknown.set(w.id,w);addRetry(w.id);if(!deck.again.has(w.id)){deck.again.add(w.id);deck.list.push(w)}save()}
 if(deck.i>=deck.list.length-1){finishCards();return}
 deck.i++;renderCard();
}
$('kNo').onclick=()=>cardAnswer(false);$('kYes').onclick=()=>cardAnswer(true);
$('cQuit').onclick=()=>{if(deck.i)finishCards();else{deck=null;show('home');renderHome()}};
// GoatCounter: bitirilən oyunları say (kuki yox, şəxsi məlumat yox)
function gcEv(p){try{const g=window.goatcounter;if(g&&g.count)g.count({path:p,title:p,event:true})}catch(e){}}
function finishCards(){played=true;save();gcEv('az/kart/'+S.lv);show('result');renderResult()}
{let sx=null;$('flip').addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
 $('flip').addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>70){e.preventDefault();cardAnswer(dx>0)}})}

// ---------- ilerleme tablosu ----------
function status(w){if(S.retry.includes(w.id))return 'rv';const m=S.mem[w.id];return m&&m.c>0?'ok':m?'rv':'no'}
let progLv=null,openUnits=new Set();
function renderProg(){
 progLv=progLv||S.lv;
 const all=ALL.filter(w=>status(w)==='ok').length;
 $('pTotal').textContent=`${all} / ${ALL.length}`;
 $('pTabs').innerHTML=LEVELS.map(L=>{const n=L.words.filter(w=>status(w)==='ok').length;return `<button data-pl="${esc(L.id)}" aria-pressed="${L.id===progLv}">${esc(S.lang==='ko'&&L.nameKo?L.nameKo:L.name)} · ${Math.round(n/L.words.length*100)}%</button>`}).join('');
 const L=lvById(progLv);
 $('pList').innerHTML=L.units.map(u=>{
  const st=u.words.map(status),ok=st.filter(x=>x==='ok').length,rv=st.filter(x=>x==='rv').length,k=L.id+'|'+u.key,open=openUnits.has(k);
  return `<div class="unit${open?' open':''}" data-u="${esc(k)}"><button><b>${esc(t('unitN',u.key))}</b><small>✓ ${ok}${rv?` · ↺ ${rv}`:''} / ${u.words.length}</small><span class="pbar"><i style="width:${ok/u.words.length*100}%"></i></span></button>
  <div class="ws">${open?u.words.map((w,i)=>{const m=S.mem[w.id];return `<div class="wrow" data-w="${esc(w.id)}"><i class="st ${st[i]}"></i><b>${esc(w.ko)}</b><span>${esc(w.tr)}</span>${m?`<small>${m.c}✓ ${m.w}✗</small>`:''}</div>`}).join(''):''}</div></div>`}).join('');
}
$('bProg').onclick=()=>{progLv=S.lv;show('prog');renderProg()};
$('pQuit').onclick=()=>{show('home');renderHome()};
$('pTabs').addEventListener('click',e=>{const b=e.target.closest('[data-pl]');if(b){progLv=b.dataset.pl;renderProg();$('pList').scrollTop=0}});
$('pList').addEventListener('click',e=>{
 const r=e.target.closest('.wrow');if(r){speak(sayText(BYID.get(r.dataset.w)),true);return}
 const u=e.target.closest('.unit>button');if(u){const k=u.parentElement.dataset.u;openUnits.has(k)?openUnits.delete(k):openUnits.add(k);const y=$('pList').scrollTop;renderProg();$('pList').scrollTop=y}
});


// ---------- Yazma: kelimeyi gri harflerin üzerinden yaz (sıra serbest, kapsama ile kontrol) ----------
let YZ=null;
const YZ_OK=w=>/^[가-힣]{1,5}$/.test(sayText(w));
// Yazma: hayvan resimleri (kendi çizimimiz, SVG)
const YZPIC=(()=>{const O='#5b3d22',E=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="4.6" ry="5.6" fill="#2b2420"/><circle cx="${x+1.6}" cy="${y-2}" r="1.6" fill="#fff"/>`,
 B=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="4.5" fill="#f2a097" opacity=".75"/>`,S=b=>`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round">${b}</svg>`;
return{
'강아지':S(`<path d="M30 40 Q14 46 18 78 Q22 90 32 84 Q38 64 40 46Z" fill="#9a6a3e" stroke="${O}" stroke-width="3"/><path d="M90 40 Q106 46 102 78 Q98 90 88 84 Q82 64 80 46Z" fill="#9a6a3e" stroke="${O}" stroke-width="3"/>
 <ellipse cx="60" cy="64" rx="34" ry="32" fill="#f1d6a8" stroke="${O}" stroke-width="3"/><ellipse cx="74" cy="50" rx="11" ry="9" fill="#e3b77e"/>
 ${E(48,60)}${E(72,60)}<ellipse cx="60" cy="76" rx="14" ry="10" fill="#fbecd2"/><ellipse cx="60" cy="71" rx="6" ry="4.5" fill="#2b2420"/>
 <path d="M60 75 V80 M53 80 Q60 85 67 80" stroke="#2b2420" stroke-width="2.4" fill="none"/><path d="M56 83 Q60 93 64 83Z" fill="#ef6f6c"/>${B(40,72)}${B(80,72)}`),
'고양이':S(`<path d="M28 52 L30 18 L54 36Z" fill="#f0a24a" stroke="${O}" stroke-width="3"/><path d="M92 52 L90 18 L66 36Z" fill="#f0a24a" stroke="${O}" stroke-width="3"/><path d="M33 42 L34 27 L45 36Z M87 42 L86 27 L75 36Z" fill="#f6b7b0"/>
 <ellipse cx="60" cy="66" rx="36" ry="32" fill="#f6b25e" stroke="${O}" stroke-width="3"/><path d="M50 36 Q52 44 50 48 M60 34 V46 M70 36 Q68 44 70 48" stroke="#d9822f" stroke-width="3.4" fill="none"/>
 ${E(47,64)}${E(73,64)}<path d="M56 74 L64 74 L60 79Z" fill="#e07070"/><path d="M60 79 Q55 85 50 82 M60 79 Q65 85 70 82" stroke="#2b2420" stroke-width="2.2" fill="none"/>
 <path d="M24 72 L42 74 M24 80 L42 78 M96 72 L78 74 M96 80 L78 78" stroke="${O}" stroke-width="2" opacity=".7"/>${B(38,76)}${B(82,76)}`),
'토끼':S(`<path d="M44 52 Q30 10 42 8 Q54 8 54 50Z" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M76 52 Q90 10 78 8 Q66 8 66 50Z" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M45 46 Q38 18 43 15 Q49 16 50 46Z M75 46 Q82 18 77 15 Q71 16 70 46Z" fill="#f6b7b0"/>
 <ellipse cx="60" cy="74" rx="34" ry="30" fill="#fff" stroke="${O}" stroke-width="3"/>${E(48,70)}${E(72,70)}<ellipse cx="60" cy="80" rx="4.5" ry="3.5" fill="#ef8f8a"/>
 <path d="M60 83 Q55 89 50 86 M60 83 Q65 89 70 86" stroke="#2b2420" stroke-width="2.2" fill="none"/><rect x="56" y="86" width="8" height="8" rx="2" fill="#fff" stroke="${O}" stroke-width="2"/><path d="M60 86 V94" stroke="${O}" stroke-width="1.5"/>${B(38,82)}${B(82,82)}`),
'호랑이':S(`<circle cx="30" cy="38" r="13" fill="#f39233" stroke="${O}" stroke-width="3"/><circle cx="90" cy="38" r="13" fill="#f39233" stroke="${O}" stroke-width="3"/><circle cx="30" cy="38" r="6" fill="#2b2420"/><circle cx="90" cy="38" r="6" fill="#2b2420"/>
 <ellipse cx="60" cy="66" rx="38" ry="34" fill="#f39233" stroke="${O}" stroke-width="3"/>
 <path d="M60 33 V44 M50 34 Q52 40 49 45 M70 34 Q68 40 71 45 M23 60 L35 63 M23 70 L34 70 M97 60 L85 63 M97 70 L86 70" stroke="#2b2420" stroke-width="3.4" fill="none"/>
 <ellipse cx="60" cy="80" rx="20" ry="15" fill="#fff6e6"/>${E(46,62)}${E(74,62)}<path d="M54 74 L66 74 L60 80Z" fill="#2b2420"/><path d="M60 80 Q55 87 49 84 M60 80 Q65 87 71 84" stroke="#2b2420" stroke-width="2.2" fill="none"/>${B(36,76)}${B(84,76)}`),
'사자':S(`<g fill="#b8732e" stroke="${O}" stroke-width="3">${Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2,x=60+Math.cos(a)*38,y=62+Math.sin(a)*38;return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15"/>`}).join('')}</g>
 <circle cx="60" cy="62" r="40" fill="#b8732e"/><circle cx="38" cy="36" r="8" fill="#f5c75c" stroke="${O}" stroke-width="3"/><circle cx="82" cy="36" r="8" fill="#f5c75c" stroke="${O}" stroke-width="3"/>
 <ellipse cx="60" cy="64" rx="29" ry="28" fill="#f5c75c" stroke="${O}" stroke-width="3"/>${E(49,60)}${E(71,60)}<ellipse cx="60" cy="76" rx="13" ry="9" fill="#fbe3a4"/><path d="M54 70 L66 70 L60 76Z" fill="#7a4a22"/>
 <path d="M60 76 Q55 82 50 79 M60 76 Q65 82 70 79" stroke="#2b2420" stroke-width="2.2" fill="none"/>${B(40,72)}${B(80,72)}`),
'코끼리':S(`<ellipse cx="24" cy="60" rx="20" ry="26" fill="#a9b4c2" stroke="${O}" stroke-width="3"/><ellipse cx="96" cy="60" rx="20" ry="26" fill="#a9b4c2" stroke="${O}" stroke-width="3"/><ellipse cx="25" cy="60" rx="12" ry="17" fill="#f2b6b0" opacity=".8"/><ellipse cx="95" cy="60" rx="12" ry="17" fill="#f2b6b0" opacity=".8"/>
 <ellipse cx="60" cy="56" rx="30" ry="30" fill="#bcc6d2" stroke="${O}" stroke-width="3"/><path d="M52 74 Q50 98 64 106 Q74 110 74 102 Q66 98 68 74Z" fill="#bcc6d2" stroke="${O}" stroke-width="3"/>
 <path d="M58 86 H66 M58 94 H68" stroke="${O}" stroke-width="1.8" opacity=".6"/>${E(48,54)}${E(72,54)}${B(40,68)}${B(80,68)}<path d="M44 76 Q40 84 46 86" stroke="#fff" stroke-width="5" fill="none"/><path d="M76 76 Q80 84 74 86" stroke="#fff" stroke-width="5" fill="none"/>`),
'원숭이':S(`<circle cx="22" cy="60" r="14" fill="#8a5a33" stroke="${O}" stroke-width="3"/><circle cx="98" cy="60" r="14" fill="#8a5a33" stroke="${O}" stroke-width="3"/><circle cx="22" cy="60" r="7" fill="#f0c9a0"/><circle cx="98" cy="60" r="7" fill="#f0c9a0"/>
 <ellipse cx="60" cy="60" rx="36" ry="36" fill="#8a5a33" stroke="${O}" stroke-width="3"/><path d="M60 50 Q50 34 38 46 Q28 58 36 74 Q44 92 60 92 Q76 92 84 74 Q92 58 82 46 Q70 34 60 50Z" fill="#f0c9a0"/>
 ${E(48,58)}${E(72,58)}<ellipse cx="57" cy="70" rx="1.8" ry="2.4" fill="#2b2420"/><ellipse cx="63" cy="70" rx="1.8" ry="2.4" fill="#2b2420"/><path d="M48 78 Q60 88 72 78" stroke="#2b2420" stroke-width="2.6" fill="none"/>${B(40,72)}${B(80,72)}`),
'곰':S(`<circle cx="30" cy="34" r="14" fill="#8b5a2b" stroke="${O}" stroke-width="3"/><circle cx="90" cy="34" r="14" fill="#8b5a2b" stroke="${O}" stroke-width="3"/><circle cx="30" cy="34" r="7" fill="#d9a46a"/><circle cx="90" cy="34" r="7" fill="#d9a46a"/>
 <ellipse cx="60" cy="64" rx="38" ry="35" fill="#8b5a2b" stroke="${O}" stroke-width="3"/><ellipse cx="60" cy="78" rx="18" ry="14" fill="#e2b47d"/>${E(46,60)}${E(74,60)}
 <ellipse cx="60" cy="73" rx="6.5" ry="5" fill="#2b2420"/><path d="M60 77 V82 M53 82 Q60 88 67 82" stroke="#2b2420" stroke-width="2.4" fill="none"/>${B(36,74)}${B(84,74)}`),
'여우':S(`<path d="M24 54 L26 14 L52 36Z" fill="#ec7a2c" stroke="${O}" stroke-width="3"/><path d="M96 54 L94 14 L68 36Z" fill="#ec7a2c" stroke="${O}" stroke-width="3"/><path d="M26 20 L27 30 L35 27Z M94 20 L93 30 L85 27Z" fill="#3b2a20"/>
 <path d="M18 50 Q24 30 60 30 Q96 30 102 50 Q96 78 60 98 Q24 78 18 50Z" fill="#ec7a2c" stroke="${O}" stroke-width="3"/><path d="M20 54 Q40 58 52 72 Q56 86 60 98 Q24 78 20 54Z M100 54 Q80 58 68 72 Q64 86 60 98 Q96 78 100 54Z" fill="#fff6ea"/>
 ${E(45,58)}${E(75,58)}<ellipse cx="60" cy="88" rx="5.5" ry="4.2" fill="#2b2420"/>${B(38,70)}${B(82,70)}`),
'거북이':S(`<ellipse cx="96" cy="64" rx="14" ry="12" fill="#9bd36f" stroke="${O}" stroke-width="3"/>${E(99,61)}<path d="M93 69 Q98 72 104 69" stroke="#2b2420" stroke-width="2" fill="none"/>
 <ellipse cx="34" cy="90" rx="10" ry="7" fill="#9bd36f" stroke="${O}" stroke-width="3"/><ellipse cx="74" cy="90" rx="10" ry="7" fill="#9bd36f" stroke="${O}" stroke-width="3"/><path d="M14 78 L6 82 L14 84Z" fill="#9bd36f" stroke="${O}" stroke-width="2.4"/>
 <path d="M12 80 Q14 34 54 32 Q92 34 90 80Z" fill="#4f9a55" stroke="${O}" stroke-width="3"/><path d="M12 80 H90" stroke="${O}" stroke-width="3"/>
 <path d="M51 42 L63 49 L63 62 L51 69 L39 62 L39 49Z" fill="#6cb86a" stroke="#2f6b3a" stroke-width="2.4"/><path d="M39 49 L26 46 M63 49 L76 46 M39 62 L26 70 M63 62 L76 70 M51 69 V80 M51 42 V34" stroke="#2f6b3a" stroke-width="2.4"/>${B(102,68)}`)
}})();
// konulara göre yazma kelimeleri
const YZT=[{id:'animals',pic:'강아지',ko:'동물',tr:'Heyvanlar',w:[['강아지','it balası'],['고양이','pişik'],['토끼','dovşan'],['호랑이','pələng'],['사자','şir'],['코끼리','fil'],['원숭이','meymun'],['곰','ayı'],['여우','tülkü'],['거북이','tısbağa']]}];
function startYaz(){const ko=S.lang==='ko';YZ=null;show('yaz');$('yBody').hidden=true;$('yEnd').hidden=false;$('yCount').textContent='';$('yProg').style.width='0%';
 $('yEnd').innerHTML=`<div class="hcard ytopics"><h3>${ko?'주제 고르기':'Mövzu seç'}</h3><p class="ysub">${ko?'회색 글씨 위에 단어를 따라 써요. 순서는 상관없어요 ✍️':'Sözü boz hərflərin üzərindən yaz. Ardıcıllıq önəmli deyil ✍️'}</p>
  <p class="ytip">${standalone?(ko?'✍️ 태블릿·터치펜을 쓰면 더 편하게 쓸 수 있어요':'✍️ Planşet və qələmlə daha rahat yazarsan'):(ko?'📱↔️ 폰을 가로로 돌리거나 태블릿·터치펜을 쓰면 더 편하게 쓸 수 있어요':'📱↔️ Telefonu yana çevirsən və ya planşet və qələm istifadə etsən, daha rahat yazarsan')}</p>
  <div class="ytgrid">${YZT.map(tp=>`<button class="ytbtn" type="button" data-yt="${tp.id}"><span class="yti">${YZPIC[tp.pic]||''}</span><b>${esc(ko?tp.ko:tp.tr)}</b><small>${tp.w.length} ${ko?'단어':'söz'}</small></button>`).join('')}</div></div>`;
 $('yEnd').querySelectorAll('[data-yt]').forEach(b=>b.onclick=()=>startYazTopic(b.dataset.yt))}
function startYazTopic(id){const tp=YZT.find(x=>x.id===id);if(!tp)return;
 const list=shuffle(tp.w.map(([k,m])=>({id:'yz_'+k,ko:k,tr:m})));
 YZ={list,i:0,stage:0,score:0,topic:tp};const go=()=>{if(YZ&&YZ.list===list)renderYaz()};$('yBody').hidden=false;$('yEnd').hidden=true;try{document.fonts.load('800 80px "Noto Sans KR"').then(go,go)}catch(e){go()}}
function yzSize(){const pad=$('yPad'),r=pad.getBoundingClientRect();return{W:Math.max(200,Math.round(r.width)),H:Math.max(140,Math.round(r.height))}}
function renderYaz(){const ko=S.lang==='ko',w=YZ.list[YZ.i],word=sayText(w);
 $('yCount').textContent=`${YZ.i+1} / ${YZ.list.length}`;$('yProg').style.width=(YZ.i/YZ.list.length*100)+'%';
 $('yMean').textContent=w.tr;$('yPic').innerHTML=YZPIC[word]||'';$('yPic').hidden=!YZPIC[word];$('yStep').textContent=ko?'회색 글씨를 따라 쓰고 「다음」을 눌러요':'Boz hərflərin üzərindən yaz, sonra \'Növbəti\' düyməsinə bas';
 $('yFb').textContent=ko?'순서는 상관없어요. 편하게 써 봐요 ✍️':'Ardıcıllıq önəmli deyil, rahat yaz ✍️';$('yFb').className='hfb';
 $('yClear').textContent=ko?'지우기':'Sil';$('ySkip').textContent=ko?'다음 →':'Növbəti →';
 $('yBody').hidden=false;$('yEnd').hidden=true;$('ySay').innerHTML=SPK;
 requestAnimationFrame(()=>{yzSetup(word);if(!YZ.stage)setTimeout(()=>{try{speak(word,true);sayOn($('ySay'))}catch(e){}},200)})}
function yzSetup(word){const{W,H}=yzSize(),dpr=Math.min(3,window.devicePixelRatio||1),g=$('yGuide'),ink=$('yInk');
 [g,ink].forEach(c=>{c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px';c.getContext('2d').setTransform(dpr,0,0,dpr,0,0)});
 // her hece kendi karesinde (Kore yazı defteri gibi): yatayda tek sıra, dikeyde 3+ hecede 2'şerli satırlar
 const chars=[...word],n=chars.length,cols=(W/H>1.25||n<=2)?n:Math.min(n,2),rows=Math.ceil(n/cols),gap=Math.max(8,Math.min(W,H)*.03);
 const S=Math.min((W-gap*(cols+1))/cols,(H-gap*(rows+1))/rows),ox=(W-(cols*S+(cols-1)*gap))/2,oy=(H-(rows*S+(rows-1)*gap))/2;
 const boxes=chars.map((ch,k)=>{const r=Math.floor(k/cols),inRow=Math.min(cols,n-r*cols),rx=(W-(inRow*S+(inRow-1)*gap))/2;return{x:rx+(k-r*cols)*(S+gap),y:oy+r*(S+gap),s:S}});
 const fs=S*.8,font=`800 ${fs}px "Noto Sans KR","Noto Sans CJK KR",sans-serif`,m=document.createElement('canvas').getContext('2d');m.font=font;
 const pos=chars.map((ch,k)=>{const mt=m.measureText(ch),b=boxes[k],asc=mt.actualBoundingBoxAscent||fs*.8,desc=mt.actualBoundingBoxDescent||0;
  return[b.x+(b.s-mt.width)/2,b.y+b.s/2+(asc-desc)/2]});
 YZ.cur={word,chars,fs,font,boxes,pos,W,H,dpr,done:chars.map(()=>false),complete:false,lw:Math.max(3.5,fs*.055)};
 // maske: harf pikselleri (4 px hücre)
 const C=4,gw=Math.ceil(W/C),gh=Math.ceil(H/C),mc=document.createElement('canvas');mc.width=gw;mc.height=gh;const mx=mc.getContext('2d');
 mx.scale(1/C,1/C);mx.font=font;mx.textBaseline='alphabetic';mx.fillStyle='#000';chars.forEach((c,k)=>mx.fillText(c,pos[k][0],pos[k][1]));
 const md=mx.getImageData(0,0,gw,gh).data,mask=new Uint8Array(gw*gh);for(let i=0;i<gw*gh;i++)mask[i]=md[i*4+3]>90?1:0;
 YZ.cur.grid={C,gw,gh,mask,near:yzDil(mask,gw,gh,3)};
 yzDrawGuide();ink.getContext('2d').clearRect(0,0,W,H);
 if(cols<n&&!standalone)$('yFb').textContent=S.lang==='ko'?'📱↔️ 가로로 돌리면 칸이 더 커져요':'📱↔️ Telefonu yana çevirsən, xanalar böyüyər'}
function yzDil(a,gw,gh,r){const o=new Uint8Array(gw*gh);for(let y=0;y<gh;y++)for(let x=0;x<gw;x++)if(a[y*gw+x])for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<gw&&Y<gh)o[Y*gw+X]=1}return o}
function yzDrawGuide(){const c=YZ.cur,g=$('yGuide').getContext('2d');g.clearRect(0,0,c.W,c.H);
 c.boxes.forEach((b,k)=>{const r=Math.min(14,b.s*.08);g.fillStyle='#fff';g.strokeStyle=c.done[k]?'rgba(120,100,60,.55)':'rgba(160,130,80,.45)';g.lineWidth=2;
  g.beginPath();g.roundRect?g.roundRect(b.x,b.y,b.s,b.s,r):g.rect(b.x,b.y,b.s,b.s);g.fill();g.stroke();
  g.strokeStyle='rgba(160,130,80,.25)';g.lineWidth=1.2;g.setLineDash([5,5]);g.beginPath();g.moveTo(b.x+b.s/2,b.y+6);g.lineTo(b.x+b.s/2,b.y+b.s-6);g.moveTo(b.x+6,b.y+b.s/2);g.lineTo(b.x+b.s-6,b.y+b.s/2);g.stroke();g.setLineDash([]);
  if(c.done[k]){g.fillStyle='#3f8a5a';g.font=`900 ${Math.max(14,b.s*.14)}px sans-serif`;g.textBaseline='top';g.fillText('✓',b.x+b.s-b.s*.16,b.y+b.s*.03)}});
 g.font=c.font;g.textBaseline='alphabetic';
 c.chars.forEach((ch,k)=>{g.fillStyle=YZ.stage?'rgba(70,70,70,.10)':'rgba(70,70,70,.28)';g.fillText(ch,c.pos[k][0],c.pos[k][1])})}
function yzCheck(final){const c=YZ.cur,{C,gw,gh,mask,near}=c.grid,ink=$('yInk'),sc=document.createElement('canvas');sc.width=gw;sc.height=gh;
 const sx=sc.getContext('2d');sx.drawImage(ink,0,0,gw,gh);const id=sx.getImageData(0,0,gw,gh).data,inkG=new Uint8Array(gw*gh);for(let i=0;i<gw*gh;i++)inkG[i]=id[i*4+3]>25?1:0;
 const inkD=yzDil(inkG,gw,gh,Math.max(1,Math.round(c.fs*.075/C)));let changed=false,inkN=0,outN=0;for(let i=0;i<gw*gh;i++)if(inkG[i]){inkN++;if(!near[i])outN++}
 const out=inkN>30&&outN/inkN>.4;
 if(!out)c.chars.forEach((ch,k)=>{if(c.done[k])return;const b=c.boxes[k],x0=Math.floor(b.x/C),x1=Math.ceil((b.x+b.s)/C),by0=Math.floor(b.y/C),by1=Math.ceil((b.y+b.s)/C);let tot=0,cov=0;
  let y0=gh,y1=0;for(let y=by0;y<by1&&y<gh;y++)for(let x=x0;x<x1&&x<gw;x++){const i=y*gw+x;if(mask[i]){tot++;if(inkD[i])cov++;if(y<y0)y0=y;if(y>y1)y1=y}}
  if(!tot||cov/tot<.88)return;
  // harfi 3×3 parçaya böl: içinde harf olan her parça da yazılmış olmalı (ör. 끝'teki ㅌ bitmeden tamamlanmasın)
  const bw=(x1-x0)/3,bh=(y1-y0+1)/3;for(let by=0;by<3;by++)for(let bx=0;bx<3;bx++){let t=0,v=0;
   for(let y=Math.floor(y0+by*bh);y<Math.floor(y0+(by+1)*bh)&&y<gh;y++)for(let x=Math.floor(x0+bx*bw);x<Math.floor(x0+(bx+1)*bw)&&x<gw;x++){const i=y*gw+x;if(mask[i]){t++;if(inkD[i])v++}}
   if(t>=6&&v/t<.75)return}
  c.done[k]=true;changed=true});
 if(changed){yzDrawGuide();try{BGM.sfx('ok')}catch(e){}}
 if(out&&final){$('yFb').textContent=S.lang==='ko'?'글자 밖으로 너무 많이 나갔어요. 지우고 다시 써 봐요':'Hərflərin xaricinə çox çıxdın. Sil və yenidən cəhd et';$('yFb').className='hfb no'}
 if(!c.complete&&c.done.every(Boolean)&&!out){c.complete=true;yzDone()}}
function yzDone(){const ko=S.lang==='ko',c=YZ.cur;$('yFb').textContent=ko?'잘 썼어요! ✨':'Əla! ✨';$('yFb').className='hfb ok';
 try{speak(c.word,true);sayOn($('ySay'))}catch(e){}
 setTimeout(()=>{if(!YZ||YZ.cur!==c)return;if(YZ.stage===0){YZ.stage=1;renderYaz()}else{YZ.score++;yzNext()}},1300)}
function yzNext(){YZ.stage=0;YZ.i++;if(YZ.i>=YZ.list.length)yzFinish();else renderYaz()}
function yzFinish(){const ko=S.lang==='ko',n=YZ.list.length,sc=YZ.score;$('yProg').style.width='100%';
 if(sc)gain(sc);played=true;save();try{gcEv('az/yaz/'+(YZ.topic?YZ.topic.id:'x'))}catch(e){}
 const st=sc>=n?3:sc>=Math.ceil(n*.6)?2:sc>0?1:0;
 $('yBody').hidden=true;$('yEnd').hidden=false;
 $('yEnd').innerHTML=`<div class="hcard yend done"><div class="rmini">${art()}</div><h3>${st>=3?(ko?'완벽해요!':'Möhtəşəm!'):st>=2?(ko?'아주 잘했어요!':'Çox yaxşı!'):(ko?'조금 더 연습해요':'Bir az da məşq edək')}</h3>${a0Stars(st)}
  <p>${ko?`${n}개 중 ${sc}개를 썼어요 · +${sc} 양분`:`${n} sözdən ${sc} dənəsini yazdın · +${sc} qida`}</p>
  <div class="ywords">${YZ.list.map(w=>`<span lang="ko">${esc(sayText(w))}</span>`).join('')}</div></div>
  <div class="hbtns"><button class="secondary" type="button" id="yAgain">${ko?'다시 하기':'Yenidən'}</button><button class="secondary" type="button" id="yTopics">${ko?'주제':'Mövzular'}</button><button class="primary" type="button" id="yHome">${ko?'로비로':'Lobbiyə qayıt'}</button></div>`;
 $('yAgain').onclick=()=>startYazTopic(YZ.topic.id);$('yHome').onclick=()=>{YZ=null;show('home');renderHome()};$('yTopics').onclick=startYaz}
// X: her zaman doğrudan lobiye (yazılan kelimelerin besini korunur)
$('yQuit').onclick=()=>{if(YZ&&YZ.score&&$('yEnd').hidden){gain(YZ.score);played=true;save()}YZ=null;show('home');renderHome()};
$('yClear').onclick=()=>{if(!YZ||!YZ.cur)return;YZ.cur.inked=false;const c=YZ.cur;$('yInk').getContext('2d').clearRect(0,0,c.W,c.H);c.done=c.chars.map(()=>false);yzDrawGuide();$('yFb').className='hfb'};
$('ySkip').onclick=()=>{if(!YZ)return;if(YZ.cur&&YZ.cur.inked)YZ.score++;yzNext()};
window.addEventListener('resize',()=>{clearTimeout(window.__yzR);window.__yzR=setTimeout(()=>{if(YZ&&YZ.cur&&!$('yaz').hidden&&!YZ.cur.complete){const c=YZ.cur,r=$('yPad').getBoundingClientRect();if(Math.abs(r.width-c.W)>20||Math.abs(r.height-c.H)>20)yzSetup(c.word)}},250)});
$('ySay').onclick=()=>{if(YZ&&YZ.cur)speak(YZ.cur.word,true)};
// kalem / parmak: basınca kalınlaşan çizgi, kalem kullanılırken avuç içi dokunuşları yok sayılır
{let pid=null,last=null,penAt=0,chkT=0;const ink=$('yInk');
 const pos=e=>{const r=ink.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 const wid=e=>{const c=YZ.cur;return e.pointerType==='pen'?Math.max(2.5,c.lw*(.55+(e.pressure||.5)*.9)):c.lw*1.15};
 ink.addEventListener('pointerdown',e=>{if(!YZ||!YZ.cur||YZ.cur.complete)return;if(e.pointerType==='pen')penAt=Date.now();else if(e.pointerType==='touch'&&Date.now()-penAt<4000)return;
  if(pid!==null)return;pid=e.pointerId;try{ink.setPointerCapture(pid)}catch(_){}last=pos(e);const x=ink.getContext('2d');x.fillStyle='#2b2b2b';x.beginPath();x.arc(last[0],last[1],wid(e)/2,0,7);x.fill();e.preventDefault()});
 ink.addEventListener('pointermove',e=>{if(e.pointerId!==pid||!last)return;const p=pos(e),x=ink.getContext('2d');x.strokeStyle='#2b2b2b';x.lineCap=x.lineJoin='round';x.lineWidth=wid(e);
  x.beginPath();x.moveTo(last[0],last[1]);x.lineTo(p[0],p[1]);x.stroke();last=p;e.preventDefault()});
 const up=e=>{if(e.pointerId!==pid)return;pid=null;last=null;if(YZ&&YZ.cur)YZ.cur.inked=true};ink.addEventListener('pointerup',up);ink.addEventListener('pointercancel',up)}

// ---------- sonuç ----------
function finish(){played=true;clearInterval(timer);gcEv('az/test/'+(state&&state.kind||'normal')+'/'+S.lv);state.phase='done';save();show('result');renderResult()}
let lastList=[];
function renderResult(){
 $('rMini').innerHTML=art();
 if(deck){$('rTitle').textContent=t('cardRes');$('rSub').textContent=t('cardSub',deck.known,deck.list.length);
  $('rCorrect').textContent=deck.known;$('rL1').textContent=t('known');$('rXp').textContent='+'+deck.xp;$('rStreak').textContent=deck.unknown.size;$('rL3').textContent=t('unknown');lastList=[...deck.unknown.values()]}
 else{$('rTitle').textContent=t('resTitle');$('rSub').textContent=t('resSub',state.correct,state.answered);
  $('rCorrect').textContent=state.correct;$('rL1').textContent=t('correct');$('rXp').textContent='+'+state.xp;$('rStreak').textContent=state.bestStreak;$('rL3').textContent=t('streak');lastList=[...state.mistakes.values()]}
 $('rList').innerHTML=lastList.length?lastList.map(e=>`<div class="ritem"><div><strong>${esc(e.ko)}</strong><small>${esc(e.tr)}</small></div><button class="say sm" data-s="${esc(e.id)}" aria-label="${esc(t('listen'))}">${SPK}</button></div>`).join(''):`<div class="empty">${esc(t('noMistake'))}</div>`;
 $('rHome').textContent=t('home');$('rRetry').textContent=t('retryWrong');$('rRetry').disabled=!lastList.length;
}
$('rList').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)speak(sayText(BYID.get(b.dataset.s)),true)});
$('rHome').onclick=()=>{state=null;deck=null;show('home');renderHome();if(played){played=false;setTimeout(waterCheer,350)}};
$('rRetry').onclick=()=>{const list=shuffle(lastList.slice());if(deck)startCards(list);else start('review',list)};
$('bStart').onclick=()=>start('normal');
$('bCards').onclick=()=>startCards();$('bYaz').onclick=()=>startYaz();
$('bReview').onclick=()=>start('review');

document.addEventListener('keydown',e=>{
 if(!$('mSoon').hidden||!$('mSong').hidden||!$('mName').hidden||!$('mLv').hidden||!$('mSet').hidden||!$('mWel').hidden||!$('mNotes').hidden||!$('mBook').hidden||!introDone||!$('review').hidden||!$('guide').hidden)return;
 if(state&&!$('game').hidden){
  if(state.phase==='q'&&/^[1-4]$/.test(e.key))answer(state.options[+e.key-1].id);
  else if(state.phase==='fb'&&e.key==='Enter'&&document.activeElement.tagName!=='BUTTON')$('fNext').click();
 }else if(deck&&!$('cards').hidden){
  if(e.key===' '||e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();$('flip').classList.toggle('on')}
  else if(e.key==='ArrowLeft')cardAnswer(false);else if(e.key==='ArrowRight')cardAnswer(true);
 }
});

// ---------- seviye atlama / evrim ----------
function levelUp(){
 const L=S.level;const box=$('lvBody');$('mLv').hidden=false;
 const need=L>=3&&!S.pet?'fam':L>=10&&!S.route?'route':L>=15&&!S.branch?'branch':null;
 if(need==='fam'){
  $('lvTitle').textContent=t('pickFam');$('lvSub').textContent=t('pickFamSub');
  box.innerHTML=`<div class="choice c3">${Object.keys(CH.GROWTH).map(p=>`<button class="pick" data-pet="${p}">${art(3,p,'','')}<span>${esc(TX[S.lang].fam[p])}</span></button>`).join('')}</div>`;
 }else if(need==='route'){
  $('lvTitle').textContent=t('pickRoute');$('lvSub').textContent=t('pickRouteSub');
  box.innerHTML=`<div class="choice c3">${CH.GROWTH[S.pet].routes.map(r=>`<button class="pick" data-route="${r.id}">${art(10,S.pet,r.id,'')}<span>${esc(TX[S.lang].route[r.id])}</span></button>`).join('')}</div>`;
 }else if(need==='branch'){
  $('lvTitle').textContent=t('pickBranch');$('lvSub').textContent=t('pickBranchSub');
  const r=CH.GROWTH[S.pet].routes.find(x=>x.id===S.route);
  box.innerHTML=`<div class="choice c2">${r.branches.map((b,i)=>`<button class="pick" data-branch="${b.id}">${art(15,S.pet,S.route,b.id)}<span>${esc(t('way'))} ${i+1}</span></button>`).join('')}</div>`;
 }else{
  $('lvTitle').textContent=t('lvUp');$('lvSub').textContent=t('lvSub',L);
  box.innerHTML=`<div class="rmini">${art()}</div><p style="font-weight:800;margin:4px 0 0">${esc(growthName())}</p><button class="primary" id="lvOk" style="margin-top:12px">${esc(t('great'))}</button>`;
  $('lvOk').onclick=closeLv;
 }
}
function closeLv(){$('mLv').hidden=true;renderHome();if(state&&state.phase==='q'&&S.timer)state.deadline=performance.now()+state.secs*1000}
$('lvBody').addEventListener('click',e=>{const b=e.target.closest('.pick');if(!b)return;
 if(b.dataset.pet)S.pet=b.dataset.pet;if(b.dataset.route)S.route=b.dataset.route;if(b.dataset.branch)S.branch=b.dataset.branch;save();
 const L=S.level;if((L>=3&&!S.pet)||(L>=10&&!S.route)||(L>=15&&!S.branch))levelUp();else closeLv();
});

// ---------- ayarlar ----------
function renderSettings(){try{$('rvSet').hidden=!(RV.unlocked||Object.keys(RV.items||{}).length)}catch(e){}
 $('sizeChips').innerHTML=[10,0].map(n=>`<button class="chip" data-size="${n}" aria-pressed="${n===S.size}">${n?n:t('sizeAll')+' · '+pool().length}</button>`).join('');
 $('bTimer').textContent=S.timer?t('timerOn'):t('timerOff');$('bTimer').setAttribute('aria-pressed',S.timer);
 $('bAuto').textContent=S.auto?t('autoOn'):t('autoOff');$('bSfx').textContent=S.sfx===false?t('sfxOff'):t('sfxOn');$('bAuto').setAttribute('aria-pressed',S.auto);
 $('bMusic').textContent=S.music?t('musicOn'):t('musicOff');$('bMusic').setAttribute('aria-pressed',S.music);$('vol').value=S.vol;
 $('bStache').textContent=S.stache?t('stacheOn'):t('stacheOff');$('bStache').setAttribute('aria-pressed',S.stache);
 renderVoices();
 $('rateChips').innerHTML=RATES.map(([r,k])=>`<button class="chip" data-rate="${r}" aria-pressed="${S.rate==r}">${t(k)}</button>`).join('');
 $('nameSet').value=S.name;$('bReset').textContent=t('reset');
}
$('sizeChips').addEventListener('click',e=>{const b=e.target.closest('[data-size]');if(b){S.size=+b.dataset.size;save();renderSettings()}});
$('bTimer').onclick=()=>{S.timer=!S.timer;save();renderSettings()};
$('bStache').onclick=()=>{S.stache=!S.stache;save();renderSettings();renderHome()};
$('bAuto').onclick=()=>{S.auto=!S.auto;save();renderSettings()};
$('bSfx').onclick=()=>{S.sfx=S.sfx===false;save();renderSettings();if(S.sfx)BGM.sfx('ok')};
$('bTest').onclick=()=>speak('안녕하세요. 토픽 합격을 응원해요!',true);
$('voiceSel').onchange=e=>{S.voice=e.target.value;save();pickVoice();speak('안녕하세요. 반가워요!',true)};
$('rateChips').addEventListener('click',e=>{const b=e.target.closest('[data-rate]');if(!b)return;S.rate=+b.dataset.rate;save();renderSettings();speak('천천히 따라 읽어 보세요.',true)});
$('nameSet').addEventListener('input',e=>{S.name=e.target.value.trim();S.named=true;save();renderHome();nameIntro=!!S.name});
$('bSet').onclick=()=>{renderSettings();$('mSet').hidden=false};
$('bSetOk').onclick=()=>{$('mSet').hidden=true;if(nameIntro)setTimeout(()=>cheer(),350)};
let resetArm=false;
$('bReset').onclick=()=>{if(!resetArm){resetArm=true;$('bReset').textContent=t('resetSure');setTimeout(()=>{resetArm=false;$('bReset').textContent=t('reset')},3000);return}
 Object.assign(S,{xp:0,level:1,pet:'',route:'',branch:'',mem:{},retry:[],best:0});save();resetArm=false;$('mSet').hidden=true;renderHome()};

// ---------- iletişim bağlantıları ----------
function chromeURL(u){return /Android/i.test(navigator.userAgent)?'intent://'+u.replace(/^https?:\/\//,'')+'#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(u)+';end':u}
function renderLinks(){
 const h=[];
 if(INSTA)h.push(`<a class="lk ig" href="${esc(chromeURL('https://www.instagram.com/'+encodeURIComponent(INSTA)+'/'))}" target="_blank" rel="noopener"><span class="ic"><svg><use href="#i-ig"/></svg></span><span class="tx"><b>Instagram<span class="igs"> · ${t('igSub')}</span></b><small>@${esc(INSTA)}</small></span></a>`);
 if(KAKAO_OPEN)h.push(`<a class="lk kk" href="${esc(KAKAO_OPEN)}" target="_blank" rel="noopener"><span class="ic"><svg><use href="#i-kk"/></svg></span><span class="tx"><b>KakaoTalk</b><small>${esc(t('kakaoOpen'))}</small></span></a>`);
 else if(KAKAO)h.push(`<button class="lk kk" data-copy="${esc(KAKAO)}"><span class="ic"><svg><use href="#i-kk"/></svg></span><span class="tx"><b>KakaoTalk</b><small>ID · ${esc(KAKAO)}</small></span></button>`);
 if(CONTACT)h.push(`<a class="lk ml" href="${esc(chromeURL('https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(CONTACT)+'&su='+encodeURIComponent('덩어리숲')))}" target="_blank" rel="noopener"><span class="ic"><svg><use href="#i-mail"/></svg></span><span class="tx"><b>E-mail</b><small>${esc(CONTACT)}</small></span></a>`);
 ['links','linksW','linksN'].forEach(id=>{$(id).innerHTML=h.join('')});
 if(ASLI_YT&&$('asliYt')){const a=$('asliYt');a.href=chromeURL(ASLI_YT);a.hidden=false;const m=ASLI_YT.match(/@[\w.-]+/);if(m)a.querySelector('span').innerHTML='<i class="ytp">YouTube · </i>'+esc(m[0])}
}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;const sm=b.querySelector('small');
 try{await navigator.clipboard.writeText(b.dataset.copy);sm.textContent=t('kakaoCopied');sm.classList.add('ok')}catch(err){}
 setTimeout(()=>{sm.textContent='ID · '+b.dataset.copy;sm.classList.remove('ok')},2200)});
// logo: bıyıklı gönül tohumu
function logoSVG(){CH.setProfile({routes:{},branches:{}});const g=CH.plantGeometry('tree',null,1,null),[fx,fy]=g.face;
 return CH.creatureSVG('tree',null,1).replace(/viewBox="[^"]*"/,'viewBox="57 119 66 74"').replace('<g class="expression-normal">',stache(fx,fy,1)+'<g class="expression-normal">')}
document.querySelectorAll('.logo-seed').forEach(el=>el.innerHTML=logoSVG());

// ---------- bitki rehberi (도감) ----------
let bookFam=null;
function svgAt(pet,lv,route,branch,lock){CH.setProfile({routes:route?{[pet]:route}:{},branches:branch?{[pet]:branch}:{}});return CH.creatureSVG(pet,route||null,lv,undefined,lock,branch||null)}
function renderBook(){
 $('bkMascot').innerHTML=art();
 const L=S.level,stageIdx=L>=20?6:L>=15?5:L>=10?4:L>=4?3:L>=3?2:L>=2?1:0,mins=[1,2,3,4,10,15,20];
 $('bkPath').innerHTML=t('path').map(([lv,n,d],i)=>`<li class="${L>=mins[i]?'on':''}${i===stageIdx?' now':''}"><span class="lv">${esc(lv)}</span><div><b>${esc(n)}${i===stageIdx?` · ${esc(t('cur'))}`:''}</b><small>${esc(d)}</small></div></li>`).join('');
 const fams=Object.keys(CH.GROWTH);bookFam=bookFam||S.pet||fams[0];
 $('bkFam').innerHTML=fams.map(f=>`<button data-bf="${f}" aria-pressed="${f===bookFam}">${esc(TX[S.lang].fam[f])}${f===S.pet?' ★':''}</button>`).join('');
 const mine=bookFam===S.pet;
 $('bkFamTxt').textContent=t('famTxt',TX[S.lang].fam[bookFam],mine);
 const card=(svg,name,sub,ok)=>`<div class="ccard ${ok?'mine':'lock'}">${svg}<b>${esc(name)}</b><small>${esc(sub)}</small></div>`;
 const reach=(lv,route,branch)=>mine&&L>=lv&&(!route||S.route===route)&&(!branch||S.branch===branch);
 let h=`<div class="sep">Lv.3 · Lv.6</div>`;
 h+=card(svgAt(bookFam,3,null,null,!reach(3)),TX[S.lang].fam[bookFam],t('lvReq',3),reach(3));
 h+=card(svgAt(bookFam,6,null,null,!reach(6)),t('growing',TX[S.lang].fam[bookFam]),t('lvReq',6),reach(6));
 h+=`<div class="sep">Lv.10</div>`;
 const routes=CH.GROWTH[bookFam].routes;
 routes.forEach(r=>{const ok=reach(10,r.id);h+=card(svgAt(bookFam,10,r.id,null,!ok),TX[S.lang].route[r.id],t('lvReq',10),ok)});
 routes.forEach(r=>{h+=`<div class="sep">${esc(TX[S.lang].route[r.id])} · Lv.15 / Lv.20</div>`;
  r.branches.forEach((b,i)=>{
   const n15=S.lang==='ko'?b.name:t('magic',TX.az.route[r.id])+' '+(i+1),n20=S.lang==='ko'?b.final:t('legend',TX.az.route[r.id])+' '+(i+1);
   const o15=reach(15,r.id,b.id),o20=reach(20,r.id,b.id);
   h+=card(svgAt(bookFam,15,r.id,b.id,!o15),o15?n15:'?',t('lvReq',15),o15);
   h+=card(svgAt(bookFam,20,r.id,b.id,!o20),o20?n20:'?',t('lvReq',20),o20);
  })});
 $('bkGrid').innerHTML=h;
}
function openBook(){bookFam=S.pet||null;$('mBook').querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));renderBook();$('mBook').hidden=false;$('mBook').querySelector('.box').scrollTop=0}
$('bBook').onclick=openBook;$('mascot').addEventListener('click',()=>cheer(true));$('nameTag').addEventListener('click',openName);
$('bBookX').onclick=()=>{$('mBook').hidden=true};
$('bkFam').addEventListener('click',e=>{const b=e.target.closest('[data-bf]');if(b){bookFam=b.dataset.bf;renderBook()}});

// ---------- kelime kontrolü (editör modu) ----------
let RV={items:{}};try{RV=JSON.parse(localStorage.getItem('deongeoriReviewAZ')||'{"items":{}}')}catch(e){}
RV.drafts=RV.drafts||{};
const rvSave=()=>{try{localStorage.setItem('deongeoriReviewAZ',JSON.stringify(RV))}catch(e){}};
let rvLv=null,rvUnit='all',rvFilter='all',rvList=[],rvI=0;
// A0 tələffüz ipucları da yoxlanıla bilər (yalnız ipucu mətni)
const TIPLV=(()=>{const units=(window.A0||[]).map(G=>({key:G.tr,words:G.letters.map(L=>({id:'tip:'+L.l,lv:'A0-tip',ko:L.l,n:L.n,tr:L.tr,pairs:[],unit:G.tr}))}));return{id:'__TIP',name:'A0 · Tələffüz ipucları',units,words:units.flatMap(u=>u.words)}})();
const rvL=id=>id==='__TIP'?TIPLV:lvById(id);const rvTip=()=>rvLv==='__TIP';
const NEWSET=new Set(window.NEW_WORDS||[]);const isNew=w=>NEWSET.has(w.id);
// nerede kaldığını hatırla
function rvSavePos(){const w=rvList[rvI];RV.pos={lv:rvLv,unit:rvUnit,filter:rvFilter,id:w?w.id:null};rvSave()}
// yazılan ama kaydedilmeyen değişiklikler (taslak)
function rvDraft(){const w=rvList[rvI];if(!w)return;const v=rvRead(),r=RV.items[w.id]||{},c=rvCur(w);
 if(v.tr===c.tr&&JSON.stringify(v.pairs)===JSON.stringify(c.pairs)&&(v.note||'')===(r.note||''))delete RV.drafts[w.id];else RV.drafts[w.id]=v;rvSave()}
const rvOrig=w=>({tr:w.tr,pairs:w.pairs.map(p=>[p.ko,p.tr])});
function rvCur(w){const r=RV.items[w.id];return r&&r.st!=='del'&&r.tr!=null?{tr:r.tr,pairs:r.pairs}:rvOrig(w)}
function rvBuild(){
 const L=rvL(rvLv);let ws=rvUnit==='all'?L.words:(L.units.find(u=>u.key===rvUnit)||L).words;
 if(rvFilter==='new')ws=ws.filter(isNew);else if(rvFilter!=='all')ws=ws.filter(w=>{const st=(RV.items[w.id]||{}).st;return rvFilter==='todo'?!st:st===rvFilter});
 rvList=ws;if(rvI>=rvList.length)rvI=Math.max(0,rvList.length-1);
}
function rvRender(){
 const L=rvL(rvLv);
 $('rvLv').innerHTML=LEVELS.concat([TIPLV]).map(x=>`<option value="${esc(x.id)}"${x.id===rvLv?' selected':''}>${esc(x.name)}</option>`).join('');
 $('rvUnit').innerHTML=`<option value="all">${esc(t('allUnits'))}</option>`+L.units.map(u=>`<option value="${esc(u.key)}"${u.key===rvUnit?' selected':''}>${esc(t('unitN',u.key))}</option>`).join('');
 $('rvFil').innerHTML=(L.words.some(isNew)?[['new','rvNewF']]:[]).concat([['all','rvAll'],['todo','rvTodo'],['ok','rvOkF'],['edit','rvEditF'],['del','rvDelF']]).map(([k,l])=>`<button data-rf="${k}" aria-pressed="${k===rvFilter}"${k==='new'?' class="rvnew"':''}>${esc(t(l))}${k==='new'?' · '+L.words.filter(isNew).length:''}</button>`).join('');
 const all=rvFilter==='new'?L.words.filter(isNew):L.words,st=all.map(w=>(RV.items[w.id]||{}).st),d=st.filter(Boolean).length;
 $('rvBar').style.width=(d/all.length*100)+'%';
 $('rvStat').textContent=t('rvStat',d,all.length,st.filter(x=>x==='edit').length,st.filter(x=>x==='del').length);
 const w=rvList[rvI];
 ['rvTr','rvNote','rvAdd','rvPairs'].forEach(id=>$(id).hidden=!w);$('rvEmpty').hidden=!!w;
 document.querySelectorAll('#rvCard .rvl,#rvCard .rvhead').forEach(el=>el.hidden=!w);
 if(!w){$('rvOk').disabled=$('rvDel').disabled=true;return}
 $('rvOk').disabled=$('rvDel').disabled=false;
 const r=RV.items[w.id]||{},dr=RV.drafts[w.id],c=dr?{tr:dr.tr,pairs:dr.pairs}:rvCur(w);
 $('rvKo').textContent=w.ko;$('rvWhere').textContent=`${L.name} · ${t('unitN',w.unit)} · ${rvI+1}/${rvList.length}`;
 $('rvSt').className='rvst '+(r.st||'');$('rvSt').textContent=r.st?t({ok:'rvStOk',edit:'rvStEdit',del:'rvStDel'}[r.st]):'';
 $('rvTr').value=c.tr;$('rvNote').value=dr?(dr.note||''):(r.note||'');
 $('rvSt').hidden=false;if(dr){$('rvSt').className='rvst edit';$('rvSt').textContent=t('rvDraft')}
 $('rvPairs').innerHTML=c.pairs.map(([k,v],i)=>`<div class="rvpair" data-i="${i}"><input value="${esc(k)}" lang="ko"><input value="${esc(v)}"><button aria-label="sil">✕</button></div>`).join('');
 $('rvDel').textContent=r.st==='del'?t('rvUndel'):t('rvDelBtn');
 const tip=rvTip();$('rvPairs').hidden=$('rvAdd').hidden=tip;const lb=document.querySelectorAll('#rvCard .rvl');if(lb[1])lb[1].hidden=tip;if(lb[0])lb[0].textContent=tip?(S.lang==='ko'?'아제르바이잔어 발음 팁':'Tələffüz ipucu (azərbaycanca)'):t('rvMean');$('rvDel').hidden=tip;
 if(tip)$('rvWhere').textContent=`${w.n} · ${w.unit} · ${rvI+1}/${rvList.length}`;
 rvRefreshOk();rvSavePos();
}
function rvRead(){return {tr:$('rvTr').value.trim(),pairs:[...document.querySelectorAll('#rvPairs .rvpair')].map(r=>{const [a,b]=r.querySelectorAll('input');return [a.value.trim(),b.value.trim()]}).filter(p=>p[0]&&p[1]),note:$('rvNote').value.trim()}}
function rvChanged(w,v){const o=rvOrig(w);return v.tr!==o.tr||JSON.stringify(v.pairs)!==JSON.stringify(o.pairs)}
function rvRefreshOk(){const w=rvList[rvI];if(!w)return;$('rvOk').textContent=rvChanged(w,rvRead())?t('rvSaveBtn'):t('rvOkBtn')}
function rvStore(st){const w=rvList[rvI];if(!w)return;const v=rvRead();
 const ch=rvChanged(w,v);const rec={st:st||(ch?'edit':'ok'),lv:w.lv,ko:w.ko,otr:w.tr,note:v.note||undefined};
 if(rec.st==='edit'){rec.tr=v.tr;rec.pairs=v.pairs}
 if(rec.st==='del'&&ch){rec.tr=v.tr;rec.pairs=v.pairs}
 RV.items[w.id]=rec;delete RV.drafts[w.id];RV.updated=new Date().toISOString();rvSave()}
function rvGo(d){rvBuild();rvI=Math.max(0,Math.min(rvList.length-1,rvI+d));rvRender();$('rvCard').scrollTop=0}
function openReview(){if(!RV.unlocked){RV.unlocked=true;rvSave()}$('rvSet').hidden=false;
 if(!RV.newStart&&NEWSET.size){RV.newStart=1;rvSave();rvLv='A1-A2';rvUnit='all';rvFilter='new';rvI=0}
 if(!rvLv&&RV.pos&&(RV.pos.lv==='__TIP'||LEVELS.some(L=>L.id===RV.pos.lv))){const P=RV.pos;rvLv=P.lv;rvUnit=P.unit||'all';rvFilter=P.filter||'all';rvBuild();const i=rvList.findIndex(w=>w.id===P.id);rvI=i>=0?i:0}
 rvLv=rvLv||S.lv;rvBuild();show('review');rvRender()}
$('bReview2').onclick=()=>{$('mSet').hidden=true;openReview()};
window.addEventListener('hashchange',()=>{if(location.hash==='#kontrol'&&introDone)openReview()});
$('rvQuit').onclick=()=>{show('home');renderHome()};
$('rvLv').onchange=e=>{rvLv=e.target.value;rvUnit='all';rvI=0;if(rvFilter==='new'&&!rvL(rvLv).words.some(isNew))rvFilter='all';rvBuild();rvRender()};
$('rvUnit').onchange=e=>{rvUnit=e.target.value;rvI=0;rvBuild();rvRender()};
$('rvFil').addEventListener('click',e=>{const b=e.target.closest('[data-rf]');if(b){rvFilter=b.dataset.rf;rvI=0;rvBuild();rvRender()}});
$('rvPrev').onclick=()=>rvGo(-1);$('rvNext').onclick=()=>rvGo(1);
$('rvOk').onclick=()=>{const w=rvList[rvI];rvStore();const keep=rvFilter!=='all';rvBuild();if(!keep||rvList[rvI]===w)rvGo(1);else rvRender()};
$('rvDel').onclick=()=>{const w=rvList[rvI];if((RV.items[w.id]||{}).st==='del'){delete RV.items[w.id];delete RV.drafts[w.id];rvSave();rvRender()}else{rvStore('del');rvBuild();if(rvList[rvI]===w)rvGo(1);else rvRender()}};
$('rvAdd').onclick=()=>{const d=document.createElement('div');d.className='rvpair';d.innerHTML='<input lang="ko"><input><button aria-label="sil">✕</button>';$('rvPairs').append(d);d.querySelector('input').focus();rvRefreshOk()};
$('rvPairs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){b.parentElement.remove();rvRefreshOk();rvDraft()}});
$('rvCard').addEventListener('input',()=>{rvRefreshOk();rvDraft()});
addEventListener('pagehide',()=>{if(!$('review').hidden)rvDraft()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!$('review').hidden)rvDraft()});
$('rvSay').onclick=()=>{const w=rvList[rvI];if(w)speak(w.lv==='A0-tip'?w.n:sayText(w),true)};
// gönderme
function rvPayload(){const items=RV.items;return {app:'덩어리숲',kind:'review',reviewer:S.name||'',updated:RV.updated||new Date().toISOString(),count:Object.keys(items).length,items}}
function rvFileName(ext){const d=new Date();return `deongeori-kontrol-${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}-${String(d.getHours()).padStart(2,'0')}${String(d.getMinutes()).padStart(2,'0')}.${ext}`}
function rvCSV(){const q=x=>'"'+String(x??'').replace(/"/g,'""')+'"';const rows=[['seviye','korece','eski_anlam','durum','yeni_anlam','yeni_es_kelimeler','not']];
 for(const [id,r] of Object.entries(RV.items))rows.push([r.lv,r.ko,r.otr,r.st,r.tr||'',(r.pairs||[]).map(p=>p.join('=')).join('; '),r.note||'']);
 return '﻿'+rows.map(r=>r.map(q).join(',')).join('\r\n')}
function rvDownload(text,name,type){const b=new Blob([text],{type});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
$('rvSend').onclick=()=>{const its=Object.values(RV.items);$('rvxStat').textContent=t('rvxStat',its.length,its.filter(x=>x.st==='edit').length,its.filter(x=>x.st==='del').length);$('mRvx').hidden=false};
$('rvxClose').onclick=()=>{$('mRvx').hidden=true};
$('rvxDown').onclick=()=>rvDownload(JSON.stringify(rvPayload(),null,1),rvFileName('json'),'application/json');
$('rvxCsv').onclick=()=>rvDownload(rvCSV(),rvFileName('csv'),'text/csv');
$('rvxShare').onclick=async()=>{const f=new File([JSON.stringify(rvPayload(),null,1)],rvFileName('json'),{type:'application/json'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'덩어리숲 kontrol'})}catch(e){}}
 else{alert(t('rvxNoShare'));rvDownload(JSON.stringify(rvPayload(),null,1),rvFileName('json'),'application/json')}};

// ---------- güncelleme notları ----------
const NOTES=[
 ['3.9','2026-12-01',{az:["Heca bölməsi böyüdü: '가나다' rejimində bir sait seç (가나다… 고노도… 갸냐댜…), '아야어여' rejimində bir samit seç (아야어여… 가갸거겨…); hər birini dinlə və ya ▶ ilə ardıcıl dinlə"],ko:['음절 탭 확장: 가나다 모드(모음 골라 가나다/고노도/갸냐댜…), 아야어여 모드(자음 골라 아야어여/가갸거겨…), 눌러 듣기·전체 듣기']}],
 ['3.8','2026-12-01',{az:["Hangıla yeni bölmə: Heca · 가나다라마바사아자차카타파하 — hər hecaya toxun və dinlə, ▶ ilə hamısını ardıcıl dinlə; samit + sait rəngli göstərilir"],ko:['한글에 음절 탭 추가: 가나다라마바사아자차카타파하, 눌러서 듣기·전체 듣기, 자음+모음 색깔 표시']}],
 ['3.7','2026-12-01',{az:["Hangıl ekranı səliqəyə salındı: Saitlər və Samitlər ayrı bölmələrdə (uzun sürüşdürmə yoxdur)"],ko:['한글 화면 정리: 모음 탭 / 자음 탭으로 나눔 (긴 스크롤 없음)']}],
 ['3.6','2026-11-30',{az:["Düzəliş: 배탈 = mədə pozğunluğu, həzm pozğunluğu (ishal deyil; ishal = 설사)"],ko:['수정: 배탈 뜻에서 ishal(설사) 삭제 → 배가 아픔·소화불량']}],
 ['3.5','2026-11-30',{az:["Yazı sadələşdi: avtomatik yoxlama yoxdur; sözü rahat yaz, sonra 'Növbəti →' ilə davam et"],ko:['쓰기 단순화: 자동 판정 없이 자유롭게 써 보고 「다음 →」으로 넘기기']}],
 ['3.4','2026-11-30',{az:["Yazı: X düyməsi artıq həmişə birbaşa lobbiyə qayıdır (yazdığın sözlərin qidası saxlanılır)"],ko:['쓰기: X 버튼을 누르면 항상 바로 로비로 (쓴 단어의 양분은 유지)']}],
 ['3.3','2026-11-30',{az:["Yazı: hər heca öz xanasında (Koreya yazı dəftəri kimi, ortada köməkçi xətlər); yana çevirəndə xanalar bir sırada böyüyür, şaquli rejimdə 2-li; bitən xananın küncündə ✓"],ko:['쓰기: 한 글자씩 네모 칸(십자 보조선)에 쓰기, 가로 화면이면 한 줄로 크게, 세로면 2칸씩 줄바꿈, 다 쓴 칸에 ✓']}],
 ['3.2','2026-11-30',{az:["Yazı: qələm xətti daha incə və real; hərfin hər hissəsi yazılmadan söz tamamlanmır (məs. 끝-dəki ㅌ)"],ko:['쓰기: 펜 선을 얇게, 글자의 모든 부분을 써야 완성 (끝의 ㅌ을 다 쓰기 전에 완성되던 문제 수정)']}],
 ['3.1','2026-11-30',{az:["Yazı artıq mövzulara görədir: ilk mövzu Heyvanlar (10 söz), hər sözün yanında şəkli; telefonu yana çevirəndə yazı sahəsi bütün ekranı tutur"],ko:['쓰기 모드 주제별 구성: 첫 주제 동물 10단어, 단어 옆에 직접 그린 그림, 가로 화면에서 쓰기 칸을 화면 전체로 넓힘']}],
 ['3.0','2026-11-30',{az:["YENİ OYUN: Yazı ✍️ Sözü boz hərflərin üzərindən barmağınla və ya qələmlə yaz (ardıcıllıq sərbəstdir). 1-ci addım boz hərflər, 2-ci addım solğun hərflər; hər turda 8 söz. Qələm təzyiqi və ovuc toxunuşundan qoruma dəstəklənir"],ko:['새 게임 쓰기 ✍️: 회색 글씨 위에 손가락이나 터치펜으로 단어 따라 쓰기(획순 자유), 1단계 회색 글씨 → 2단계 흐린 글씨, 한 판 8단어, 펜 필압·손바닥 무시 지원']}],
 ['2.16','2026-11-30',{az:["Deongi-yə toxunanda yenə danışıq balonu və hərəkət çıxır; adı dəyişmək üçün kartdakı ada toxun"],ko:['덩이를 누르면 다시 말풍선과 동작이 나옴, 이름 변경은 카드의 이름을 눌러서']}],
 ['2.15','2026-11-29',{az:["Windows kompüterdə səs düzəldi: avtomatik rejimdə birbaşa Google-un Koreya dili səsi çalır (qəribə və ya robot səsi yoxdur); başqa səs istəsən, Ayarlardan seçə bilərsən"],ko:['윈도우 PC 음성 개선: 자동 모드에서 Google 한국어 음성 파일을 바로 재생 (이상한 소리·로봇 음성 방지), 다른 음성은 설정에서 선택 가능']}],
 ['2.14','2026-11-29',{az:["ㅙ/ㅞ/ㅚ üçün də fərqləndirmə (yazılış) sualı çıxarıldı; eyni oxunan saitlər səs suallarında birlikdə çıxmır"],ko:['ㅙ/ㅞ/ㅚ 구별(철자 고르기) 문제도 제외 — 소리가 같은 모음은 이제 구별 문제 없음']}],
 ['2.13','2026-11-29',{az:["ㅐ/ㅔ üçün də fərqləndirmə (yazılış) sualı çıxarıldı; bu hərflər səs suallarında yenə birlikdə çıxmır"],ko:['ㅐ/ㅔ 구별(철자 고르기) 문제도 제외, 소리 문제 보기에 함께 나오지 않는 것은 유지']}],
 ['2.12','2026-11-29',{az:["Hangıl (A0) ekranlarında fon musiqisi artıq tamamilə bağlıdır; lobbiyə qayıdanda musiqi geri gəlir"],ko:['A0 한글 화면에서는 배경음악을 끔 (로비로 나오면 다시 재생)']}],
 ['2.11','2026-11-29',{az:["Cihazda Koreya dili səsi yoxdursa (məs. bəzi Windows brauzerləri) tətbiq artıq qəribə səs çıxarmır, avtomatik olaraq Google-un Koreya dili səsindən istifadə edir"],ko:['기기에 한국어 음성이 없으면(일부 윈도우 브라우저 등) 이상한 소리 대신 자동으로 Google 한국어 음성 사용']}],
 ['2.10','2026-11-29',{az:["iPhone-da Hangıl dərsində oxunuş artıq təmiz və sürətlidir: dərs zamanı fon musiqisi və effekt səsləri susur, siyahıya qayıdanda musiqi geri gəlir"],ko:['아이폰에서 한글 레슨 음성 끊김·지연 개선: 레슨 중에는 배경음악과 효과음을 멈추고, 목록으로 나오면 음악이 다시 나옴']}],
 ['2.9','2026-11-29',{az:['Hangıl: bu gün eyni oxunan saitlər (ㅐ/ㅔ, ㅒ/ㅖ, ㅙ/ㅞ/ㅚ) səs suallarında artıq birlikdə çıxmır','ㅐ/ㅔ və ㅙ/ㅞ/ㅚ üçün yeni sual: mənasına bax, düzgün yazılışı seç (개 it / 게 krab); ㅒ/ㅖ fərqləndirmə sualı yoxdur; öyrənmə kartında müqayisə sözləri, diktədə sait ipucu'],ko:['한글: 소리가 같은 모음(ㅐ/ㅔ, ㅒ/ㅖ, ㅙ/ㅞ/ㅚ)은 소리 문제에서 함께 나오지 않음','ㅐ/ㅔ, ㅙ/ㅞ/ㅚ는 뜻을 보고 철자 고르기 문제(개/게)로 연습(ㅒ/ㅖ 구별 문제는 없음), 배우기 카드에 비교 단어, 받아쓰기에 모음 힌트']}],
 ['2.8','2026-11-29',{az:['YENİ: A0 · Hangıl! 40 hərf (saitlər və samitlər), hər hərfin oxunuşu, azərbaycanca tələffüz ipucları və 192 nümunə söz','Hər hərf üçün mini test: dinlə → hərfi seç, səs-hərf cütləşdirmə (əvvəlcə səsi dinlə), sözü oxu → düzgün tələffüzü seç, eşitdiyin hecanı barmağınla yaz; bölmə testləri və ulduzlar','Yazı: hərfi xətt-xətt düzgün ardıcıllıqla yazanda hərf tamamlanır','Yeni fon musiqisi: "Apardı selər Saranı" ilə yanaşı Koreya xalq mahnıları "Arirang", "Miryang Arirang" və "Doraji Taryeong" təsadüfi ardıcıllıqla çalır; lobbidə indi çalan mahnı görünür, toxunanda mahnı haqqında məlumat və çal / dayandır / növbəti düymələri','Bitki dostunun adı artıq lobbidə: 덩이-yə və ya kartdakı adına toxun, istədiyin vaxt adını dəyiş','Səs çalanda dinamik düyməsi işıldayır; növbəti sualların səsləri əvvəlcədən yüklənir, səs daha tez çıxır'],ko:['새 기능: A0 · 한글! 40글자(모음·자음), 글자 이름, 아제르바이잔어 발음 팁, 예시 단어 192개','글자별 미니 퀴즈(듣고 글자 고르기, 소리 먼저 듣고 짝 맞추기, 단어 읽고 발음 고르기, 받아쓰기)와 단원 테스트·별','쓰기: 획순대로 쓰면 글자가 완성돼요','새 배경음악: 「Apardı selər Saranı」와 한국 민요 아리랑·밀양아리랑·도라지타령 랜덤 재생, 로비에 지금 곡 표시 + 곡 설명/재생·일시정지·다음 곡','식물 친구 이름을 로비에서 바로 변경','소리 재생 중 스피커 버튼 표시, 다음 문제 음성 미리 받기']}],
 ['2.7','2026-11-28',{az:["Oyun bitib lobbiyə qayıdanda: suvarma animasiyası, sevinc reaksiyası və 10 fərqli danışıq balonu"],ko:['한 판을 마치고 로비로 돌아오면 물 주기 애니메이션 + 행복한 반응 + 말풍선 10종']}],
 ['2.6','2026-11-27',{az:["B1–B2 də artıq mövzulara görə: 19 mövzu, 51 bölmə (irəliləyişin qorunur)"],ko:['B1–B2도 주제별로 정리: 19개 주제, 51단원 (단어 학습 기록은 그대로)']}],
 ['2.5','2026-11-27',{az:["Yoxlama rejimində 'Yeni əlavə' filtri: yalnız yeni əlavə olunan 651 söz yoxlanıla bilər"],ko:['검수 모드에 \'새로 추가\' 필터: 새로 들어간 651개 단어만 골라서 검수할 수 있어요']}],
 ['2.4','2026-11-27',{az:["TOPIK II artıq mövzulara görə: 20 mövzu (hisslər, sağlamlıq, iqtisadiyyat, cəmiyyət, mədəniyyət, elm, fellər…), 82 bölmə"],ko:['TOPIK Ⅱ를 주제별로 정리: 감정·건강·경제·사회·문화·과학·자주 쓰는 동사 등 20개 주제, 82단원']}],
 ['2.3','2026-11-27',{az:["Söz sayları yuvarlaqlaşdırıldı: A1–A2 1000 (ailə və əsas fellər daxil 62 yeni), B1–B2 2000, TOPIK I 2000, TOPIK II 3500, Hanca 400"],ko:['단어 수 정리: A1–A2 1000 (가족·기본 동사 등 62개 새로), B1–B2 2000, TOPIK Ⅰ 2000, TOPIK Ⅱ 3500, 한자 400']}],
 ['2.2','2026-11-27',{az:["Yeni şrift: Nunito — ə, ş, ğ, ı kimi hərflər artıq düzgün və uyğun görünür"],ko:['새 글꼴 Nunito 적용: 튀르키예어·아제르바이잔어 특수 글자(ş, ğ, ı, ə 등)가 깔끔하게 보여요']}],
 ['2.1','2026-11-27',{az:["Açılış bələdçisinə Azərbaycan dilində səsli izah əlavə olundu; keçəndə növbəti səs dərhal başlayır, bitəndə avtomatik irəliləyir (AZ altyazıda Azərbaycan dilində, 한 altyazıda Korece; 🔊/🔇 ilə bağlana bilər)"],ko:['오프닝 안내에 음성 내레이션 추가 (AZ 자막은 아제르바이잔어, 한 자막은 한국어). 넘기면 다음 음성이 바로 나오고, 끝나면 자동으로 넘어가요']}],
 ['2.0','2026-11-27',{az:["Bitki dostuna verdiyin ad hər yerdə istifadə olunur (balon, bələdçi, hekayə); sürüşdürmə, böyütmə və kopyalama bağlandı; lobidə versiya məlumatı"],ko:['식물 친구 이름을 정하면 말풍선·오프닝 안내·이야기에서 그 이름으로 불러요. 화면 스크롤·확대·복사 방지, 로비 아래 버전 표시']}],
 ['1.9','2026-11-27',{az:["Bitki dostuna ad verəndə özünü tanıdır, toxunanda adını deyir; xoş gəldin başlığı tək sətir"],ko:['식물 친구에게 이름을 지어 주면 그 이름으로 자기소개를 하고, 누르면 이름을 말해요. 환영 인사 한 줄로']}],
 ['1.8','2026-11-27',{az:["Oxuyarkən fon musiqisi həmişə alçaq çalır, söz səsi dərhal və aydın çıxır; effekt səsləri oxunuşla toqquşmur"],ko:['공부 화면에서는 배경 음악을 계속 작게 틀고, 단어 음성은 크게 바로 나와요. 효과음이 음성과 부딪히지 않아요']}],
 ['1.7','2026-11-27',{az:["Lobidə 덩이 danışır: 20 motivasiya cümləsi, tullanma, mayallaq, gülmə kimi hərəkətlərlə; 덩이-ya toxunanda cavab verir (Bitki bələdçisi: yuxarıdakı kitab düyməsi)"],ko:['로비의 덩이가 말풍선으로 응원해요: 시험·공부 응원 20문장, 점프·구르기·웃음 등 랜덤 동작, 덩이를 누르면 대답해요 (식물 도감은 위쪽 책 버튼)']}],
 ['1.6','2026-11-27',{az:["Fon musiqisi söz oxunduqdan sonra yavaşca geri qayıdır, iPhone-da kəsiləndə özü davam edir"],ko:['단어를 읽은 뒤 배경 음악이 부드럽게 다시 커지고, 아이폰에서 끊겨도 스스로 다시 나와요']}],
 ['1.5','2026-11-27',{az:["Düzgün cavabda qanun səsi ilə parlaq effekt və qalın çərçivə, səhvdə bağlama səsi və ekran silkələnməsi (Parametrlər → Effekt səsləri)"],ko:['정답이면 카눈 소리 띠리링과 굵은 테두리, 오답이면 바을라마 소리 또롱과 화면 흔들림 (설정 → 효과음)']}],
 ['1.4','2026-11-26',{az:["A1–A2-yə 45 yeni söz: istiqamətlər (동·서·남·북…), bədən, rənglər, heyvanlar, zaman"],ko:['A1–A2 초급 어휘 45개 추가: 방향(동·서·남·북…), 몸, 색깔, 동물, 시간']}],
 ['1.3','2026-11-26',{az:['Yeni açılış bələdçisi: 덩이 tullanaraq, fırlanaraq 덩어리숲-u tanıdır (Parametrlər → Tanıtıma yenidən bax)','Xoş gəldin pəncərəsi sadələşdirildi','Bələdçidə altyazı seçimi: AZ · 한'],ko:['새 오프닝 안내: 덩이가 점프·회전하며 덩어리숲을 소개해요 (설정 → 소개 다시 보기)','환영 창 간소화 (사용법 부분 삭제)','오프닝 자막 선택: AZ · 한']}],
 ['1.2','2026-11-26',{az:['TOPIK Ⅱ-yə 3–4-cü səviyyə üçün 627 yeni söz əlavə olundu (bölmə 54–66), hər sözə söz birləşmələri','TOPIK Ⅱ-yə mövzu bölmələri əlavə olundu: 경제 (iqtisadiyyat), 감정 (hisslər), 의성어·의태어 (təqlidi sözlər), 건강 (sağlamlıq), 과학 기술 (elm və texnologiya) — 143 yeni söz','TOPIK Ⅱ artıq 3.459 sözdür','Giriş ekranında TOPIK Ⅰ · TOPIK Ⅱ nişanları'],ko:['TOPIK Ⅱ에 3–4급 단어 627개 추가 (54–66단원), 모든 단어에 짝꿍어휘','TOPIK Ⅱ 주제별 단원 추가: 경제·감정·의성어·의태어·건강·과학 기술 (143개)','TOPIK Ⅱ 총 3,459단어','첫 화면에 TOPIK Ⅰ · TOPIK Ⅱ 배지']}],
 ['1.1','2026-11-25',{az:['Bütün səviyyələr azərbaycancadır: A1–A2 (893), B1–B2 (1.791), TOPIK Ⅰ (1.671), TOPIK Ⅱ (2.689) və Hanca (390) — sözlərin mənası, söz birləşmələri və qeydlər','Giriş ekranında TOPIK Ⅰ · TOPIK Ⅱ yazısı','Fon musiqisi: Azərbaycan xalq mahnısı “Apardı selər Saranı”'],ko:['모든 레벨 아제르바이잔어 완료: A1–A2(893)·B1–B2(1,791)·TOPIK Ⅰ(1,671)·TOPIK Ⅱ(2,689)·한자(390) — 뜻, 짝꿍어휘, 설명까지','첫 화면에 TOPIK Ⅰ · TOPIK Ⅱ 표시','배경 음악: 아제르바이잔 민요 “Apardı selər Saranı”']}],
 ['1.0','2026-11-25',{az:['덩어리숲 azərbaycanlı dostlar üçün açıldı! 🇦🇿','Səviyyələr: A1–A2, B1–B2, TOPIK Ⅰ (1.671 söz), TOPIK Ⅱ (2.689 söz), Hanca (Çin heroqlifləri)','Hər sözə söz birləşmələri (짝꿍어휘), çevrilən kartlar, irəliləyiş cədvəli','Bakı mənzərəli arxa fon: Alov qüllələri, Qız qalası, Xəzər dənizi və nar ağacları','Fon musiqisi: Azərbaycan xalq mahnısı “Apardı selər Saranı” — balaban, kamança, tar, qanun, qaval və Xəzər dalğalarının səsi ilə sakit düzənləmə','Sözlərin mənalarının azərbaycancaya tərcüməsi başladı'],ko:['아제르바이잔 친구들을 위한 덩어리숲이 열렸어요! 🇦🇿','레벨: A1–A2, B1–B2, TOPIK Ⅰ (1,671단어), TOPIK Ⅱ (2,689단어), 한자','단어마다 짝꿍어휘, 카드 뒤집기, 나의 진도표','바쿠 풍경 배경: 불꽃 타워, 처녀의 탑, 카스피해, 석류나무','배경 음악: 아제르바이잔 전통 민요 “Apardı selər Saranı”를 발라반·카만차·타르·가눈·가발과 카스피해 파도 소리로 잔잔하게 편곡','단어 뜻 아제르바이잔어 번역 시작']}]
];
function renderNotes(){$('notesBody').innerHTML=NOTES.map(([v,d,n])=>`<div class="nver"><b>v${v}</b><small>${d}</small><ul>${n[S.lang].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}
$('mBook').addEventListener('click',e=>{if(e.target.id==='mBook')$('mBook').hidden=true});
$('bNotes').onclick=()=>{renderNotes();$('mSet').hidden=true;$('mNotes').hidden=false;$('mNotes').querySelector('.box').scrollTop=0};
$('bNotesOk').onclick=()=>{$('mNotes').hidden=true};

// ---------- arka plan müziği (WebAudio ile üretilir) ----------
let lastSpeak=-1e9;
// iOS: web sesi (müzik/efekt) ile cihaz okuması aynı anda çalınca okuma gecikir ve cızırdar
const IOSA=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
const BGM=(()=>{
 // Rastgele sırayla çalınan xalq mahnıları (WebAudio ile üretilir):
 //  · Azərbaycan xalq mahnısı "Apardı selər Saranı" (3/8) — balaban, kamança, tar, qanun, qaval, Xəzər dalğaları
 //  · "아리랑 (Arirang)", "밀양아리랑 (Miryang Arirang)", "도라지타령 (Doraji Taryeong)" — Kore xalq mahnıları: daegeum, gayageum, janggu
 let hushSfx=false,hushOn=false,hushWas=false,hushT=null,studyOn=false,duckWatch=null,ctx=null,master=null,duckG=null,bus=null,timer=null,next=0,on=false,noise=null,waves=null,pass=0,song=null,fi=0,lastSong=-1;
 const E=0.42,S16=E/2;// Saranı: səkkizlik 0,42 san
 const BAR=6;
 const N=m=>440*Math.pow(2,(m-69)/12);
 const Fs=66,G4=67,A4=69,B4=71,R=null;
 const UP={66:67,67:69,69:71,71:73};// trel/bəzək üçün üst qonşu nota
 // [nota, uzunluq(on altılıq), bəzək] — 't' = trel, 'g' = aşağıdan sürüşmə
 const M={
  a1:[[A4,4],[A4,2]],a2:[[A4,3],[A4,1],[G4,2]],a3:[[A4,4,'t'],[G4,2]],a4:[[G4,4],[Fs,2]],a5:[[A4,6,'g']],a6:[[A4,2],[R,4]],
  a7:[[Fs,4],[G4,2]],a9:[[A4,4],[G4,2]],a10:[[G4,4,'t'],[Fs,2]],a11:[[Fs,6]],a12:[[Fs,2],[R,4]],
  b0:[[A4,2],[A4,4]],b2:[[A4,3],[B4,1],[A4,2]],b3:[[G4,4,'t'],[Fs,2]],b6:[[Fs,2],[G4,4]],
  c2:[[A4,2],[A4,2],[G4,2]],r:[[R,6]]};
 M.a8=M.a2;M.b1=M.a2;M.b4=M.a5;M.b5=M.a6;M.b7=M.a2;M.b8=M.b2;M.b9=M.b3;M.b10=M.a11;M.b11=M.a12;M.c1=M.a7;M.c3=M.b2;M.c4=M.b3;M.c5=M.b2;M.c6=M.b3;M.c7=M.b2;M.c8=M.b3;M.c9=M.a11;M.c10=M.a12;
 const SA=['a1','a2','a3','a4','a5','a6','a7','a8','a9','a10','a11','a12'];
 const SB=['b0','b1','b2','b3','b4','b5','b6','b7','b8','b9','b10','b11'];
 const SC=['c1','c2','c3','c4','c5','c6','c7','c8','c9','c10'];
 const FORM=[...SA,...SA,...SB,...SB,...SC,'r','r','r','r'];
 // burdon: notaya görə Re, Mi və ya Fa# üzərində
 const CH={69:[38,45,50],67:[40,47,52],66:[42,49,54],71:[43,50,55]};
 let lead='balaban',prevM=null;
 const G=[43,50,55],C=[36,43,48],D=[38,45,50],Bm=[35,42,47],Ems=[40,47,52];
 // --- 3) 아리랑 (3/4, birim = sekizlik) — kaynak: geleneksel bonjo Arirang, Sol majör pentatonik ---
 const T3=2/3;
 const AM={
  1:[[62,3],[64,1],[62,1],[64,1]],
  2:[[67,3],[69,1],[67,1],[69,1]],
  3:[[71,2],[69,T3],[71,T3],[69,T3],[67,1],[64,1]],
  6:[[71,1],[69,1],[67,1],[64,1],[62,1],[64,1]],
  7:[[67,3],[69,1],[67,2]],
  8:[[67,6]],
  9:[[74,4],[74,2]],
  10:[[74,2],[71,2],[69,2]],
  0:[[R,6]]};
 AM[4]=AM[1];AM[5]=AM[2];AM[11]=AM[3];AM[12]=AM[1];AM[13]=AM[2];AM[14]=AM[6];AM[15]=AM[7];AM[16]=AM[8];
 // --- 4) 밀양아리랑 (9/8 세마치, birim = sekizlik) — kaynak: 김경호·신인자 창, 서정매 채보 notası ---
 const MM={
  1:[[74,1],[74,2],[72,1],[74,1],[72,1],[69,3]],
  3:[[74,3],[72,1],[74,1],[72,1],[69,1],[67,1],[69,1]],
  4:[[72,3],[72,1],[74,1],[72,1],[69,3]],
  5:[[69,1],[69,2],[67,2],[65,1],[62,1],[65,2]],
  6:[[69,1],[69,2],[67,2],[72,1],[69,2],[67,1]],
  7:[[65,3],[65,1],[67,1],[65,1],[62,2],[60,1]],
  8:[[62,3],[62,2],[65,1],[62,2],[R,1]],
  9:[[62,2],[60,1],[62,2],[64,1],[62,3]],
  11:[[74,1],[74,2],[72,1],[74,1],[72,1],[69,1],[67,1],[69,1]],
  13:[[69,3],[67,2],[65,1],[62,1],[65,2]],
  14:[[69,3],[67,2],[72,1],[69,2],[67,1]],
  0:[[R,9]]};
 MM[2]=MM[1];MM[10]=MM[9];MM[12]=MM[4];MM[15]=MM[7];MM[16]=MM[8];
 const Dmk=[38,45,50],Fk=[41,48,53],Ck=[36,43,48];
 // --- 7) 도라지타령 (경기민요, 세마치 9/8, birim = sekizlik) ---
 const TM={
  1:[[69,3],[69,3],[69,3]],
  2:[[69,3],[69,2],[67,1],[65,3]],
  3:[[72,3],[72,3],[74,2],[72,1]],
  5:[[67,2],[69,1],[69,3],[69,3]],
  6:[[67,2],[69,1],[67,2],[65,1],[62,1],[60,2]],
  7:[[62,3],[65,3],[65,2],[62,1]],
  8:[[60,3],[60,3],[R,3]],
  9:[[62,3],[62,2],[65,1],[60,3]],
  11:[[65,3],[65,3],[65,2],[67,1]],
  12:[[65,3],[65,3],[67,3]],
  15:[[72,2],[72,1],[72,3],[74,2],[72,1]],
  19:[[62,3],[65,3],[62,3]],
  0:[[R,9]]};
 TM[4]=TM[2];TM[10]=TM[9];TM[13]=TM[1];TM[14]=TM[2];TM[16]=TM[2];TM[17]=TM[5];TM[18]=TM[6];TM[20]=TM[8];
 const SONGS=[
  {name:'sarani'},
  {name:'arirang',kit:'ko',u:.42,bar:6,M:AM,scale:[67,69,71,74,76],
   CH:{1:G,2:G,3:G,4:D,5:G,6:Ems,7:C,8:G,9:Bm,10:D,11:G,12:D,13:G,14:Ems,15:C,16:G,0:G},
   FORM:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,0],
   perc(t,u){kung(t,.09);deok(t,.02);deok(t+2*u,.018);kung(t+3*u,.06);deok(t+4*u,.016);if(Math.random()<.5)deok(t+5*u,.012)}},
  {name:'miryang',kit:'ko',u:.28,bar:9,M:MM,scale:[62,65,67,69,72,74],
   CH:{1:Dmk,2:Dmk,3:Dmk,4:Fk,5:Dmk,6:Ck,7:Fk,8:Dmk,9:Dmk,10:Dmk,11:Dmk,12:Fk,13:Dmk,14:Ck,15:Fk,16:Dmk,0:Dmk},
   FORM:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,0],
   perc(t,u){kung(t,.08);deok(t,.018);deok(t+2*u,.014);kung(t+3*u,.05);deok(t+4*u,.016);kung(t+6*u,.05);deok(t+7*u,.016);if(Math.random()<.5)deok(t+8*u,.011)}},
  {name:'doraji',kit:'ko',u:.26,bar:9,M:TM,scale:[60,62,65,67,69,72],
   CH:{1:Fk,2:Fk,3:Ck,4:Fk,5:Fk,6:Ck,7:Dmk,8:Ck,9:Dmk,10:Dmk,11:Fk,12:Fk,13:Fk,14:Fk,15:Ck,16:Fk,17:Fk,18:Ck,19:Dmk,20:Ck,0:Fk},
   FORM:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,0],
   perc(t,u){kung(t,.08);deok(t,.018);deok(t+2*u,.014);kung(t+3*u,.05);deok(t+4*u,.016);kung(t+6*u,.05);deok(t+7*u,.016);if(Math.random()<.5)deok(t+8*u,.011)}}
 ];
 function pick(){let i;do i=Math.floor(Math.random()*SONGS.length);while(i===lastSong&&SONGS.length>1);lastSong=i;song=SONGS[i];fi=0;pass++;
  const nm=song.name,d=ctx?Math.max(0,(next-ctx.currentTime)*1000):0;setTimeout(()=>{if(song&&song.name===nm)try{npShow(nm)}catch(e){}},d)}
 function reverb(){const len=ctx.sampleRate*3.5,b=ctx.createBuffer(2,len,ctx.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.2)}const r=ctx.createConvolver();r.buffer=b;return r}
 function init(){
  ctx=new (window.AudioContext||window.webkitAudioContext)();
  ctx.onstatechange=()=>{if(on&&ctx.state!=='running'&&!document.hidden)setTimeout(()=>BGM.wake(),300)};
  master=ctx.createGain();master.gain.value=0;duckG=ctx.createGain();duckG.gain.value=studyOn?.32:1;bus=ctx.createGain();bus.connect(duckG);
  const rv=reverb(),wet=ctx.createGain();wet.gain.value=.6;duckG.connect(master);duckG.connect(rv);rv.connect(wet);wet.connect(master);master.connect(ctx.destination);
  const len=ctx.sampleRate*2;noise=ctx.createBuffer(1,len,ctx.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
 }
 // Xəzər dalğaları: yavaş gəlib-gedən yumşaq səs
 function startWaves(){
  if(waves)return;const n=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain(),lfo=ctx.createOscillator(),lg=ctx.createGain();
  n.buffer=noise;n.loop=true;f.type='lowpass';f.frequency.value=520;f.Q.value=.4;g.gain.value=.016;lfo.frequency.value=.085;lg.gain.value=.013;
  lfo.connect(lg);lg.connect(g.gain);n.connect(f);f.connect(g);g.connect(master);n.start();lfo.start();waves=[n,lfo];
 }
 // burdon: isti, yumşaq fon
 function pad(ch,t,dur){
  ch.forEach((m,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter();
   o.type=i?'triangle':'sawtooth';o.frequency.value=N(m);o.detune.value=i*4-3;f.type='lowpass';f.frequency.value=i?800:320;
   const v=[.035,.026,.015][i];
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+1.2);g.gain.setValueAtTime(v,t+dur-.5);g.gain.linearRampToValueAtTime(0,t+dur+.8);
   o.connect(f);f.connect(g);g.connect(bus);o.start(t);o.stop(t+dur+.9)});
 }
 // balaban: yumşaq, isti nəfəsli qamış səsi; notlar arasında sürüşmə
 function balaban(m,t,dur,v=.05,from=null){
  const o=ctx.createOscillator(),o2=ctx.createOscillator(),f=ctx.createBiquadFilter(),g=ctx.createGain(),lfo=ctx.createOscillator(),lg=ctx.createGain();
  o.type='sawtooth';o2.type='sine';o.frequency.value=N(m);o2.frequency.value=N(m);
  if(from!==null&&from!==m){const c=(from-m)*100;o.detune.setValueAtTime(c,t);o.detune.linearRampToValueAtTime(0,t+.12);o2.detune.setValueAtTime(c,t);o2.detune.linearRampToValueAtTime(0,t+.12)}
  f.type='lowpass';f.frequency.value=1150;f.Q.value=1.2;
  lfo.frequency.value=5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(9,t+Math.min(.7,dur*.7));lfo.connect(lg);lg.connect(o.detune);lg.connect(o2.detune);
  const og=ctx.createGain();og.gain.value=.45;const o2g=ctx.createGain();o2g.gain.value=.7;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.12);g.gain.setValueAtTime(v*.9,t+Math.max(.15,dur-.15));g.gain.linearRampToValueAtTime(0,t+dur+.25);
  const n=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),ng=ctx.createGain();n.buffer=noise;n.loop=true;bp.type='bandpass';bp.frequency.value=N(m)*1.5;bp.Q.value=3;ng.gain.value=.012;
  o.connect(og);og.connect(f);o2.connect(o2g);o2g.connect(f);n.connect(bp);bp.connect(ng);ng.connect(f);f.connect(g);g.connect(bus);
  [o,o2,lfo,n].forEach(x=>{x.start(t);x.stop(t+dur+.35)});
 }
 // kamança: yayla çalınan, dərin vibratolu
 function kamanca(m,t,dur,v=.045,from=null){
  const o=ctx.createOscillator(),o2=ctx.createOscillator(),f=ctx.createBiquadFilter(),g=ctx.createGain(),lfo=ctx.createOscillator(),lg=ctx.createGain();
  o.type='sawtooth';o2.type='sawtooth';o.frequency.value=N(m);o2.frequency.value=N(m);o2.detune.value=5;
  if(from!==null&&from!==m){const c=(from-m)*100;o.detune.setValueAtTime(c,t);o.detune.linearRampToValueAtTime(0,t+.18)}
  f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.linearRampToValueAtTime(1900,t+.35);f.Q.value=2;
  lfo.frequency.value=5.8;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(14,t+Math.min(.6,dur*.6));lfo.connect(lg);lg.connect(o.detune);lg.connect(o2.detune);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.25);g.gain.setValueAtTime(v,t+Math.max(.3,dur-.2));g.gain.linearRampToValueAtTime(0,t+dur+.35);
  const og=ctx.createGain();og.gain.value=.4;o.connect(og);o2.connect(og);og.connect(f);f.connect(g);g.connect(bus);
  [o,o2,lfo].forEach(x=>{x.start(t);x.stop(t+dur+.45)});
 }
 // tar: parlaq, metal telli çəkmə
 function tar(m,t,v=.05,len=1){
  const f=ctx.createBiquadFilter();f.type='lowpass';f.Q.value=4;f.frequency.setValueAtTime(5200,t);f.frequency.exponentialRampToValueAtTime(1100,t+.35);
  const g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.003);g.gain.exponentialRampToValueAtTime(.0006,t+len);
  [[0,'sawtooth',.45,1],[7,'square',.12,1],[-3,'triangle',.25,2]].forEach(([det,ty,gv,mul])=>{const o=ctx.createOscillator();o.type=ty;o.frequency.value=N(m)*mul;o.detune.value=det;
   const og=ctx.createGain();og.gain.value=gv;o.connect(og);og.connect(f);o.start(t);o.stop(t+len+.1)});
  f.connect(g);g.connect(bus);
 }
 // qanun: işıltılı, incə
 function qanun(m,t,v=.026){const o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o2.type='sine';o.frequency.value=N(m);o2.frequency.value=N(m)*2;
  const g2=ctx.createGain();g2.gain.value=.3;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.003);g.gain.exponentialRampToValueAtTime(.0005,t+1.1);
  o.connect(g);o2.connect(g2);g2.connect(g);g.connect(bus);o.start(t);o2.start(t);o.stop(t+1.2);o2.stop(t+1.2)}
 // qaval: yumşaq bas və kənar zərbəsi
 function dum(t,v=.09){const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(88,t);o.frequency.exponentialRampToValueAtTime(52,t+.3);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(g);g.connect(bus);o.start(t);o.stop(t+.55)}
 function tek(t,v=.02){const n=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();n.buffer=noise;f.type='bandpass';f.frequency.value=3000;f.Q.value=1.3;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);n.connect(f);f.connect(g);g.connect(bus);n.start(t);n.stop(t+.09)}
 // daegeum: derin nefesli bambu flüt, geniş vibrato ve aşağıdan kayarak giriş (sigimsae)
 function daegeum(m,t,dur,v=.05){
  const o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),lfo=ctx.createOscillator(),lg=ctx.createGain();
  o.type='sine';o2.type='triangle';o.frequency.value=N(m);o2.frequency.value=N(m);lfo.frequency.value=5.2;
  lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(4,t+Math.min(.3,dur*.4));lg.gain.linearRampToValueAtTime(14,t+Math.max(.35,dur*.9));lfo.connect(lg);lg.connect(o.detune);lg.connect(o2.detune);
  o.detune.setValueAtTime(-70,t);o.detune.linearRampToValueAtTime(0,t+.14);o2.detune.setValueAtTime(-70,t);o2.detune.linearRampToValueAtTime(0,t+.14);
  const g2=ctx.createGain();g2.gain.value=.3;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.1);g.gain.setValueAtTime(v,t+Math.max(.12,dur-.15));g.gain.linearRampToValueAtTime(0,t+dur+.2);
  const n=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),ng=ctx.createGain();n.buffer=noise;n.loop=true;bp.type='bandpass';bp.frequency.value=N(m)*1.5;bp.Q.value=1.6;ng.gain.value=.018;
  o.connect(g);o2.connect(g2);g2.connect(g);n.connect(bp);bp.connect(ng);ng.connect(g);g.connect(bus);
  [o,o2,lfo,n].forEach(x=>{x.start(t);x.stop(t+dur+.3)});
 }
 // gayageum: yumuşak çekilen ipek tel; sonunda hafif titreşim (nonghyeon)
 function gayageum(m,t,v=.06,len=1.6){
  const o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter(),g2=ctx.createGain();
  o.type='triangle';o2.type='sine';o.frequency.value=N(m);o2.frequency.value=N(m)*2;g2.gain.value=.25;
  [o,o2].forEach(x=>{x.detune.setValueAtTime(0,t+.18);x.detune.linearRampToValueAtTime(35,t+.4);x.detune.linearRampToValueAtTime(-10,t+.62);x.detune.linearRampToValueAtTime(0,t+.8)});
  f.type='lowpass';f.frequency.setValueAtTime(3000,t);f.frequency.exponentialRampToValueAtTime(700,t+.6);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.005);g.gain.exponentialRampToValueAtTime(.0006,t+len);
  o.connect(f);o2.connect(g2);g2.connect(f);f.connect(g);g.connect(bus);o.start(t);o2.start(t);o.stop(t+len+.1);o2.stop(t+len+.1)}
 // janggu: kung (sol, derin) ve deok (sağ, çubuk)
 function kung(t,v=.1){const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(70,t+.3);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(g);g.connect(bus);o.start(t);o.stop(t+.55)}
 function deok(t,v=.02){const n=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();n.buffer=noise;f.type='bandpass';f.frequency.value=1800;f.Q.value=2.2;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.06);n.connect(f);f.connect(g);g.connect(bus);n.start(t);n.stop(t+.08)}
 // Saranı: bir ölçüyü (3/8 = 6 on altılıq) planla
 function saraniBar(t0){
  for(let k=0;k<BAR;k++){
   const pos=k,id=FORM[fi],t=t0+k*S16,notes=M[id];
   if(fi===0&&pos===0)lead=pass%2?'balaban':'kamanca';
   const first=(notes.find(n=>n[0]!==null)||[66])[0],ch=CH[first];
   if(pos===0)pad(ch,t,S16*BAR);
   const play=id!=='r';
   // 3/8 ritm: DUM . . tek . tek
   if(play&&pass>1){if(pos===0)dum(t,.08);else if(pos===4)tek(t,.018);else if(pos===2&&Math.random()<.4)tek(t,.012)}
   // tar: yumşaq arpecio
   if(pos===0)tar(ch[0]+12,t,play?.038:.028,1.2);else if(pos===2||pos===4)tar(ch[pos/2]+12,t,.024,.7);
   if(pos===5&&Math.random()<.4)qanun(ch[Math.random()*3|0]+36,t,.018);
   // melodiya
   let acc=0;for(const [m,l,o] of notes){if(acc===pos){if(m!==null){let st=t,dur=l*S16;
     const L=lead==='balaban'?balaban:kamanca,v=lead==='balaban'?.05:.042;
     if(o==='t'){L(UP[m],st,.1,v*.8,prevM);st+=.1;dur-=.1;L(m,st,dur*.97,v,UP[m])}
     else L(m,st,dur*.97,v,o==='g'?m-2:(prevM!==null&&Math.abs(prevM-m)<=2&&Math.random()<.4?prevM:null));
     if(l>=6)qanun(m+12,t+E,.016);
     prevM=m}break}acc+=l}
  }
 }
 function schedule(){
  if(!song)pick();
  while(next<ctx.currentTime+1.6){
   const s=song;
   if(s.name==='sarani'){saraniBar(next);next+=S16*BAR;fi++;if(fi>=FORM.length)pick();continue}
   const id=s.FORM[fi],t=next,u=s.u,bd=s.bar*u,ch=s.CH[id]||s.CH[0],lead=pass%2?'a':'b';
   pad(ch,t,bd);
   if(id)s.perc(t,u);
   // arpej: gayageum
   for(let p=1;p<s.bar;p+=2)if(Math.random()<.55){const sc=s.scale;gayageum(sc[Math.random()*sc.length|0]+12,t+p*u,.018,1.1)}
   // melodi: daegeum / gayageum
   let acc=0;for(const[m,l]of s.M[id]){const tt=t+acc*u,dur=l*u;
    if(m!==null){if(lead==='a'){daegeum(m,tt,dur*.97,.04);if(l>=3)gayageum(m-12,tt,.024)}else{gayageum(m,tt,.055,Math.max(1.2,dur*1.2));if(l>=3)daegeum(m-12,tt,dur*.9,.022)}}
    acc+=l}
   next+=bd;fi++;if(fi>=s.FORM.length)pick();
  }
 }
 function vol(){return (S.vol/100)*.8}
 return{
  start(fast){if(!S.music||hushOn)return;try{if(!ctx)init();ctx.resume();if(on)return;on=true;startWaves();next=ctx.currentTime+.1;schedule();try{npShow(song&&song.name)}catch(e){}timer=setInterval(schedule,300);
   master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setValueAtTime(master.gain.value,ctx.currentTime);master.gain.linearRampToValueAtTime(vol(),ctx.currentTime+(fast?.6:3))}catch(e){}},
  stop(){if(!ctx||!on)return;on=false;clearInterval(timer);master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setValueAtTime(master.gain.value,ctx.currentTime);master.gain.linearRampToValueAtTime(0,ctx.currentTime+.8)},
  setVol(){if(ctx&&on){master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(vol(),ctx.currentTime,.1)}},
  // ses/okuma sırasında müziği yumuşakça kıs, bitince yavaşça geri aç; iOS'ta bitiş olayı gelmezse kendisi fark eder
  // çalışma ekranlarında müzik hep kısık kalır, okuma için açılıp kapanmaz (iOS'ta gecikme olmasın)
  study(v){studyOn=v;clearInterval(duckWatch);if(ctx&&duckG){const g=duckG.gain,t=ctx.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.setTargetAtTime(v?.32:1,t,.6)}},
  duck(d){if(!ctx||!duckG||studyOn)return;const g=duckG.gain,t=ctx.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.setTargetAtTime(d?.3:1,t,d?.12:.5);
   clearInterval(duckWatch);if(d){let n=0;duckWatch=setInterval(()=>{n++;if(n>2&&!voiceBusy()||n>40)BGM.duck(false)},400)}else this.wake()},
  wake(){if(hushOn)return;if(ctx&&on&&!document.hidden&&ctx.state!=='running'&&!voiceBusy()&&performance.now()-lastSpeak>2500)try{ctx.resume().catch(()=>{})}catch(e){}},
  // efekt sesleri: doğru = kanun ile Hicaz'da parlak çıkış (띠리링), yanlış = bağlamada inen iki tel (또롱)
  sfx(kind){if(S.sfx===false||hushOn&&hushSfx)return;try{if(!ctx)init();if(ctx.state!=='running'){if(voiceBusy())return;ctx.resume()}
   const t0=ctx.currentTime+.02,out=ctx.createGain();out.gain.value=.9;out.connect(ctx.destination);
   const pl=(m,t,v,len,bright,tri)=>{const f=ctx.createBiquadFilter();f.type='lowpass';f.Q.value=2;f.frequency.setValueAtTime(bright,t);f.frequency.exponentialRampToValueAtTime(bright*.25,t+len*.6);
    const g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0005,t+len);
    [[0,tri?'triangle':'sawtooth',.6,1],[5,'triangle',.5,1],[-3,'sine',.25,2]].forEach(([dt,ty,gv,mul])=>{const o=ctx.createOscillator();o.type=ty;o.frequency.value=N(m)*mul;o.detune.value=dt;const og=ctx.createGain();og.gain.value=gv;o.connect(og);og.connect(f);o.start(t);o.stop(t+len+.05)});
    f.connect(g);g.connect(out)};
   if(kind==='ok'){[74,75,78,79,81,86].forEach((m,i)=>pl(m,t0+i*.055,i===5?.16:.11,i===5?1.4:.7,6500,true));
    // zil (parmak zili) ışıltısı
    [2637,3520].forEach((fq,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=fq;const tt=t0+.3+i*.02;g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(.035,tt+.005);g.gain.exponentialRampToValueAtTime(.0004,tt+1.1);o.connect(g);g.connect(out);o.start(tt);o.stop(tt+1.2)})}
   else{pl(69,t0,.16,.5,2600,false);pl(64,t0+.17,.17,.9,1800,false);
    const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(110,t0+.17);o.frequency.exponentialRampToValueAtTime(55,t0+.4);g.gain.setValueAtTime(.18,t0+.17);g.gain.exponentialRampToValueAtTime(.001,t0+.45);o.connect(g);g.connect(out);o.start(t0+.17);o.stop(t0+.5)}
  }catch(e){}},
  // iOS Hangıl dersi: müziği ve web sesini tamamen sustur (okuma temiz ve hızlı çıksın), çıkınca geri aç
  hush(v,quiet){hushSfx=!!quiet;if(v===hushOn)return;hushOn=v;clearTimeout(hushT);
   if(v){hushWas=on;if(on)this.stop();if(ctx&&quiet)hushT=setTimeout(()=>{try{if(hushOn)ctx.suspend()}catch(e){}},900)}
   else if(hushWas&&S.music){hushWas=false;this.start(true)}},
  pause(){if(ctx)ctx.suspend()},resume(){if(ctx&&on)ctx.resume()},
  // kullanıcı kontrolleri: çal/duraklat, sonraki türkü
  playing(){return on},cur(){return song&&song.name},
  toggle(){if(on){this.stop();try{npShow(song&&song.name)}catch(e){}}else{S.music=true;save();this.start(true)}return on},
  skip(){try{if(!ctx)init();if(on){const t=ctx.currentTime,old=bus;old.gain.cancelScheduledValues(t);old.gain.setValueAtTime(old.gain.value,t);old.gain.linearRampToValueAtTime(0,t+.35);setTimeout(()=>{try{old.disconnect()}catch(e){}},1500);
    bus=ctx.createGain();bus.connect(duckG);next=t+.45;pick();schedule()}else{pick();this.start(true)}}catch(e){}}
 };
})();
$('bMusic').onclick=()=>{S.music=!S.music;save();renderSettings();if(S.music)BGM.start();else{BGM.stop();npShow(null)}};
$('vol').addEventListener('input',e=>{S.vol=+e.target.value;save();BGM.setVol()});
document.addEventListener('visibilitychange',()=>{document.hidden?BGM.pause():BGM.resume()});
function voiceBusy(){try{return speechSynthesis.speaking||(!GTcur.paused&&!GTcur.ended)||(typeof GDA!=='undefined'&&!GDA.paused&&!GDA.ended)}catch(err){return false}}
document.addEventListener('pointerdown',()=>setTimeout(()=>BGM.wake(),1500),{capture:true});
setInterval(()=>BGM.wake(),2500);

// ---------- şu an çalan türkü (küçük durum çubuğu) ----------
const NP={sarani:["Apardı selər Saranı","Apardı selər Saranı",'az'],
 arirang:["Arirang (아리랑)","아리랑",'ko'],miryang:["Miryang Arirang (밀양아리랑)","밀양아리랑",'ko'],doraji:["Doraji Taryeong (도라지타령)","도라지타령",'ko']};
const songOrg=(d,ko)=>d[2]==='az'?(ko?'아제르바이잔 민요':'Azərbaycan xalq mahnısı'):(ko?'한국 민요':'Koreya xalq mahnısı');
let npCur=null;
function npShow(n){npCur=n;const e=$('nowPlay');if(!e)return;const d=n&&NP[n];if(!d||!S.music){e.classList.remove('on');if(!$('mSong').hidden)$('mSong').hidden=true;return}
 const ko=S.lang==='ko',org=songOrg(d,ko),pl=BGM.playing();
 e.innerHTML=`<i aria-hidden="true">${pl?'♪':'❚❚'}</i><b>${esc(ko?d[1]:d[0])}</b><small>· ${esc(org)}</small>`;e.classList.add('on');e.classList.toggle('paused',!pl);
 e.setAttribute('aria-label',(ko?'곡 정보 보기: ':'Mahnı haqqında: ')+(ko?d[1]:d[0]));
 if(!$('mSong').hidden)renderSong()}
// mahnı izahları (öz sözlərimizlə)
const SONG_INFO={
 sarani:{az:"Azərbaycanın ən çox sevilən xalq mahnılarından biri. Sel sularına qapılan Sara adlı gənc qızdan bəhs edən kədərli bir sevgi mahnısıdır. Burada balaban, kamança və tarla, Xəzər dalğalarının səsi ilə çalınır.",
  ko:"아제르바이잔에서 가장 사랑받는 민요 중 하나예요. 불어난 강물에 휩쓸려 간 사라라는 젊은 여인을 그리는 슬픈 사랑 노래예요. 여기서는 발라반·카만차·타르와 카스피해 파도 소리로 연주해요."},
 arirang:{az:"Koreyanın ən məşhur xalq mahnısı; ona 'qeyri-rəsmi milli himn' də deyirlər. Yüzlərlə bölgə variantı var və 2012-ci ildə UNESCO-nun Qeyri-maddi Mədəni İrs siyahısına daxil edilib. Bu, Seul bölgəsinin 'bonjo' Arirangıdır.",
  ko:"한국을 대표하는 민요로 '비공식 국가'라고도 불려요. 지역마다 수많은 아리랑이 있고, 2012년 유네스코 인류무형문화유산에 올랐어요. 이 곡은 서울·경기 지역의 본조 아리랑이에요."},
 miryang:{az:"Jeongseon və Jindo Arirangları ilə birlikdə Koreyanın 'üç böyük Arirangı'ndan biri. Gyeongsang bölgəsindəki Miryang şəhərinin sürətli və şən mahnısıdır (9/8 semachi ritmi).",
  ko:"정선·진도 아리랑과 함께 3대 아리랑으로 꼽혀요. 경상도 밀양의 노래로, 경쾌한 세마치장단 곡이에요."},
 doraji:{az:"Gyeonggi bölgəsinin xalq mahnısı. Dağda doraji (zəngçiçəyi kökü) yığmağı təsvir edir. Şimali və Cənubi Koreyada, həmçinin Çin və Yaponiyada çox sevilir.",
  ko:"경기민요예요. 깊은 산에서 도라지를 캐는 모습을 노래하고, 남북한은 물론 중국·일본에서도 널리 사랑받아요."}};
const IC_PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',IC_PAUSE='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5.5" width="4" height="13" rx="1.3" fill="currentColor"/><rect x="13.5" y="5.5" width="4" height="13" rx="1.3" fill="currentColor"/></svg>',
 IC_NEXT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6v12l8.5-6z" fill="currentColor"/><path d="M12 6v12l8.5-6z" fill="currentColor" opacity=".55"/></svg>';
function renderSong(){const n=npCur||BGM.cur(),d=NP[n],I=SONG_INFO[n];if(!d||!I)return;const ko=S.lang==='ko',pl=BGM.playing();
 $('sgNow').textContent=pl?(ko?'지금 나오는 곡':'İndi çalır'):(ko?'일시정지됨':'Dayandırılıb');
 $('sgTitle').textContent=ko?d[1]:d[0];$('sgOrg').textContent=songOrg(d,ko);
 $('sgDesc').textContent=ko?I.ko:I.az;
 $('sgPlay').innerHTML=pl?IC_PAUSE:IC_PLAY;$('sgPlay').setAttribute('aria-label',pl?(ko?'일시정지':'Dayandır'):(ko?'재생':'Çal'));$('sgNext').innerHTML=IC_NEXT;$('sgNext').setAttribute('aria-label',ko?'다음 곡':'Növbəti mahnı');

 $('sgClose').textContent=ko?'닫기':'Bağla'}
function openSong(){renderSong();$('mSong').hidden=false;$('mSong').querySelector('.box').scrollTop=0}
$('nowPlay').addEventListener('click',openSong);
$('sgPlay').onclick=()=>{BGM.toggle();renderSettings&&renderSettings();npShow(BGM.cur());renderSong()};
$('sgNext').onclick=()=>{BGM.skip();setTimeout(()=>{npShow(BGM.cur());renderSong()},500)};
$('sgClose').onclick=()=>{$('mSong').hidden=true};
$('mSong').addEventListener('click',e=>{if(e.target.id==='mSong')$('mSong').hidden=true});
// ---------- 덩이 응원 말풍선 ----------
const CHEERS=[["오늘도 한 걸음!", "Bu gün də bir addım!"], ["TOPIK 합격을 응원해요!", "TOPIK-də uğurlar arzulayıram!"], ["천천히 해도 괜찮아요.", "Yavaş getmək də olar."], ["할 수 있어요!", "Bacararsan!"], ["꾸준함이 실력이에요.", "Davamlılıq ən böyük güçdür."], ["틀려도 괜찮아요. 다시 하면 돼요!", "Səhv etmək problem deyil, yenidən sına!"], ["오늘은 단어 10개, 어때요?", "Bu gün 10 sözə nə deyirsən?"], ["시험 잘 볼 거예요!", "İmtahanın çox yaxşı keçəcək!"], ["어제보다 오늘 더 잘하고 있어요.", "Bu gün dünənkindən daha yaxşısan."], ["한국어 실력이 쑥쑥 자라고 있어요!", "Koreya dilin sürətlə böyüyür!"], ["파이팅!", "Haydı, sən bacararsan!"], ["조금씩, 매일매일.", "Az-az, hər gün."], ["포기하지 마세요!", "Təslim olma!"], ["잠깐 쉬어도 괜찮아요.", "Bir az fasilə vermək də yaxşıdır."], ["열심히 하는 모습이 멋져요!", "Bu qədər çalışmağın əladır!"], ["시험 날까지 같이 가요!", "İmtahan gününə qədər birlikdəyik!"], ["단어 하나가 모여 문장이 돼요.", "Sözlər birləşib cümlə olur."], ["오늘의 노력이 내일의 합격!", "Bu günün zəhməti, sabahın uğurudur!"], ["{N}도 같이 공부할게요!", "{N} də səninlə oxuyur!"], ["물 한 잔 마시고 시작해요!", "Bir stəkan su iç, sonra başlayaq!"]];
const TAPS=[["히히, 간지러워요!", "Hihi, qıdıqlanıram!", "laugh"], ["불렀어요?", "Məni çağırdın?", "jump"], ["같이 공부할까요?", "Birlikdə oxuyaq?", "bounce"], ["{N} 여기 있어요!", "{N} buradadır!", "wiggle"], ["오늘 기분 어때요?", "Bu gün necəsən?", "squish"], ["한 문제만 더 풀어요!", "Bir sual də həll edək!", "excited"], ["우와, 반가워요!", "Vay, səni görməyimə şadam!", "spin"], ["공부할수록 저도 자라요!", "Sən oxuduqca mən də böyüyürəm!", "jump"], ["데굴데굴~ 구르기 보여 줄게요!", "Bax, sənə mayallaq aşıram!", "roll"], ["콧수염 멋있죠?", "Bığım yaraşıqlı deyil?", "laugh"]];
const M_ACTS=['jump','spin','wiggle','squish','bounce','roll','laugh','excited'];
let chLast=-1,tpLast=-1,chHide=null,mActT=null;
function mAct(a){const m=$('mascot');clearTimeout(mActT);m.className='mascot';void m.offsetWidth;m.className='mascot happy m-'+a;mActT=setTimeout(()=>m.className='mascot',a==='roll'?1300:1100)}
function cheerY(){const m=$('mascot'),hab=m.parentElement,hr=hab.getBoundingClientRect();
 try{const sv=m.querySelector('svg'),bb=sv.getBBox(),vb=sv.viewBox.baseVal,r=sv.getBoundingClientRect();
  if(vb&&vb.height){const k=Math.min(r.width/vb.width,r.height/vb.height),oy=(r.height-vb.height*k)/2;return Math.max(40,Math.round(hr.bottom-(r.top+oy+(bb.y-vb.y)*k)+18))}}catch(e){}
 return hab.clientHeight-m.offsetTop+4}
const NM_INTRO=[["안녕! 내 이름은 {N}! 앞으로 잘 부탁해요!", "Salam! Mənim adım {N}. Tanış olduğumuza çox şadam!", "excited"], ["새 이름 {N}, 정말 마음에 들어요!", "Yeni adım {N}, çox xoşuma gəldi!", "spin"], ["저는 {N}! 같이 쑥쑥 자라요!", "Mən {N}! Birlikdə böyüyək!", "jump"]],NM_TAP=[["저 {N} 여기 있어요!", "Mən {N}, buradayam!", "wiggle"], ["제 이름 기억하죠? {N}!", "Adımı xatırlayırsan? {N}!", "bounce"], ["{N}도 오늘 열심히 자랄게요!", "{N} də bu gün çalışıb böyüyəcək!", "excited"]];
let nameIntro=false,played=false,wTimer=[];
// bir oyun bitince lobiye dönüşte: sulama + mutlu tepki + konuşma balonu
const WATER=[["시원하다~ 고마워요!", "Oh, sərinlədim! Təşəkkürlər!"], ["물 맛있어요! 꿀꺽꿀꺽", "Su çox dadlıdır! Qurt-qurt…"], ["{N} 쑥쑥 자라는 중!", "{N} sürətlə böyüyür!"], ["오늘도 수고했어요!", "Bu gün də çox zəhmət çəkdin!"], ["한 판 더 할까요?", "Bir dəfə də oynayaq?"], ["덕분에 힘이 나요!", "Sənin sayəndə güc topladım!"], ["온몸이 반짝반짝해졌어요!", "Hər yerim parıl-parıl oldu!"], ["정답 하나하나가 다 양분이에요!", "Hər düzgün cavab mənə qida oldu!"], ["와, 키가 조금 큰 것 같아요!", "Vay, deyəsən bir az böyüdüm!"], ["물이 신선하네요~ 더 줄 수 있나요?", "Su çox təzədir~ Bir az da verə bilərsən?"]];let wLast=-1;
const WCAN='<svg viewBox="0 0 80 60" aria-hidden="true"><path d="M22 20h34a4 4 0 0 1 4 4v24a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6V24a4 4 0 0 1 4-4z" fill="#6fb6e6" stroke="#2f6b4f" stroke-width="3"/><path d="M60 26c12 0 14 18 2 20" fill="none" stroke="#2f6b4f" stroke-width="4" stroke-linecap="round"/><path d="M19 30L4 14" stroke="#2f6b4f" stroke-width="7" stroke-linecap="round"/><path d="M19 30L4 14" stroke="#6fb6e6" stroke-width="3" stroke-linecap="round"/><ellipse cx="3" cy="13" rx="5" ry="3.4" transform="rotate(-45 3 13)" fill="#2f6b4f"/><path d="M26 28h24" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/></svg>';
function waterCheer(){
 const h=$('home'),m=$('mascot');if(!m||h.hidden||document.querySelector('.modal:not([hidden])')||!$('guide').hidden)return;
 const hab=m.parentElement,hr=hab.getBoundingClientRect(),mr=m.getBoundingClientRect();
 wTimer.forEach(clearTimeout);wTimer=[];hab.querySelectorAll('.wcan,.wdrops').forEach(e=>e.remove());
 $('cheer').classList.remove('show');
 const cx=mr.left+mr.width/2-hr.left,top=hr.height-(cheerY()-18);
 const can=document.createElement('div');can.className='wcan';can.innerHTML=WCAN;can.style.left=(cx+6)+'px';can.style.top=Math.max(0,top-92)+'px';
 const dr=document.createElement('div');dr.className='wdrops';dr.style.left=(cx-34)+'px';dr.style.top=Math.max(0,top-62)+'px';dr.style.height=Math.max(40,Math.min(70,top))+'px';
 dr.innerHTML=[0,1,2,3,4,5,6].map(i=>`<i style="left:${4+i*9}px;animation-delay:${(i%4)*.12+(i>3?.06:0)}s"></i>`).join('');
 hab.append(can,dr);
 wTimer.push(setTimeout(()=>dr.classList.add('on'),450));
 wTimer.push(setTimeout(()=>{m.classList.add('happy');try{BGM.sfx('ok')}catch(e){}},1100));
 wTimer.push(setTimeout(()=>{can.classList.add('out');dr.classList.remove('on')},1900));
 wTimer.push(setTimeout(()=>{can.remove();dr.remove();let i;do i=Math.floor(Math.random()*WATER.length);while(i===wLast&&WATER.length>1);wLast=i;
  cheer(false,[WATER[i][0],WATER[i][1],Math.random()<.5?'excited':'jump']);hab.querySelectorAll('.wspark').forEach(e=>e.remove());
  const sp=document.createElement('div');sp.className='wspark';sp.style.left=(cx-60)+'px';sp.style.top=(top-10)+'px';sp.innerHTML='<i></i><i></i><i></i><i></i>';hab.append(sp);wTimer.push(setTimeout(()=>sp.remove(),1400))},2300));
}
function cheer(tap,line){
 const b=$('cheer'),h=$('home'),m=$('mascot');if(!b||h.hidden||document.querySelector('.modal:not([hidden])')||!$('guide').hidden)return;
 let ko,tr,act;
 if(tap){let i;do i=Math.floor(Math.random()*TAPS.length);while(i===tpLast&&TAPS.length>1);tpLast=i;[ko,tr,act]=TAPS[i]}
 else{let i;do i=Math.floor(Math.random()*CHEERS.length);while(i===chLast&&CHEERS.length>1);chLast=i;[ko,tr]=CHEERS[i];act=M_ACTS[Math.floor(Math.random()*M_ACTS.length)]}
 if(nameIntro&&S.name){nameIntro=false;[ko,tr,act]=NM_INTRO[Math.floor(Math.random()*NM_INTRO.length)]}
 else if(tap&&S.name&&Math.random()<.35)[ko,tr,act]=NM_TAP[Math.floor(Math.random()*NM_TAP.length)];
 if(line)[ko,tr,act]=line;
 ko=ko.split('{N}').join(PN());tr=tr.split('{N}').join(PN());
 b.innerHTML=`<b>${esc(ko)}</b>`+(S.lang==='ko'?'':`<small>${esc(tr)}</small>`);
 b.style.bottom=cheerY()+'px';
 b.classList.remove('show');void b.offsetWidth;b.classList.add('show');mAct(act);
 clearTimeout(chHide);chHide=setTimeout(()=>b.classList.remove('show'),6000);
}
$('cheer').addEventListener('click',e=>{e.stopPropagation();cheer(true)});
setInterval(()=>{if(!document.hidden&&!$('cheer').classList.contains('show'))cheer()},10000);

// ---------- isim etiketi + isim değiştirme ----------
function renderNameTag(){const b=$('nameTag');if(!b)return;$('cName').textContent=PN();b.classList.toggle('new',!S.named);$('ntHint').textContent=t('nmHint');b.setAttribute('aria-label',t('nmEdit')+': '+PN())}
function openName(){const m=$('mName');m.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));$('nmIn').value=S.name;$('nmIn').placeholder='덩이';$('nmArt').innerHTML=art();
 $('cheer').classList.remove('show');m.hidden=false;setTimeout(()=>{try{$('nmIn').focus({preventScroll:true})}catch(e){}},80)}
function saveName(){const n=$('nmIn').value.trim().slice(0,14),changed=n!==S.name;S.name=n;S.named=true;save();$('mName').hidden=true;renderHome();
 if(changed)nameIntro=!!n;setTimeout(()=>cheer(),350)}
$('nmOk').onclick=saveName;$('nmNo').onclick=()=>{$('mName').hidden=true};
$('nmIn').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();saveName()}});
$('mName').addEventListener('click',e=>{if(e.target.id==='mName')$('mName').hidden=true});
// ---------- hoş geldin ----------
$('bMsg').onclick=()=>{$('mWel').hidden=false};
$('bWel').onclick=()=>{$('mWel').hidden=true;renderHome();setTimeout(()=>cheer(),400)};

// ---------- ses (kadın sesi öncelikli) ----------
let voice=null,KOV=[],maleReal=null;
const RATES=[[.4,'rSlow2'],[.65,'rSlow'],[1,'rNorm']];
if(!RATES.some(([r])=>r===S.rate))S.rate=S.rate<.6?.4:S.rate<.8?.65:1;
// doğal/kaliteli sesler önce (Windows'taki eski Microsoft Heami sesi robotik ve garip duyulur)
const GOODV=/google|online|natural|premium|enhanced|neural/i;
const FEMALE=/yuna|sora|sunhi|heami|jimin|seoyeon|female|여성|google 한국의|standard-a|wavenet-a|neural2-a/i;
const MALE=/injoon|minsu|hyunsu|bongjin|gookmin|\bmale\b|남성|standard-c|standard-d|wavenet-c|wavenet-d|neural2-c/i;
function pickVoice(){try{KOV=speechSynthesis.getVoices().filter(v=>/^ko/i.test(v.lang));
 maleReal=KOV.find(v=>MALE.test(v.name))||null;
 const fem=KOV.find(v=>GOODV.test(v.name+' '+v.voiceURI)&&!MALE.test(v.name))||KOV.find(v=>FEMALE.test(v.name))||KOV.find(v=>!MALE.test(v.name))||KOV[0]||null;
 voice=S.voice==='male'?(maleReal||fem):(S.voice&&KOV.find(v=>v.voiceURI===S.voice||v.name===S.voice))||fem}catch(e){}
 if($('mSet')&&!$('mSet').hidden)renderVoices()}
function voiceLabel(v){let n=v.name.replace(/^Microsoft\s+/,'').replace(/\s*\(.*?\)\s*/g,' ').replace(/Online|Natural/g,'').replace(/\s*-\s*Korean.*$/i,'').replace(/\s+/g,' ').trim();
 if(/google/i.test(v.name))n='Google 한국의 (Chrome)';
 if(/premium/i.test(v.voiceURI+v.name))n+=' · '+t('vHQ2');else if(/enhanced/i.test(v.voiceURI+v.name))n+=' · '+t('vHQ');
 return n+(v.localService===false&&!/google/i.test(v.name)?' · '+t('vOnline'):'')}
function renderVoices(){const sel=$('voiceSel');if(!sel)return;
 const seen=new Set(),vs=[...KOV].sort((a,b)=>(/google/i.test(b.name)-/google/i.test(a.name))).filter(v=>{const k=voiceLabel(v);if(seen.has(k))return false;seen.add(k);return true});
 sel.innerHTML=`<option value="">${esc(t('vAuto'))}</option><option value="low1">${esc(t('vLow1'))}</option><option value="low2">${esc(t('vLow2'))}</option>`+(maleReal?`<option value="male">${esc(t('vMale'))}</option>`:'')+`<option value="gt">${esc(t('vGT'))}</option>`
  +vs.map(v=>`<option value="${esc(v.voiceURI)}">${esc(voiceLabel(v))}</option>`).join('');
 if(S.voice==='male'&&!maleReal)S.voice='low2';
 sel.value=(['gt','low1','low2'].includes(S.voice)||(S.voice==='male'&&maleReal)||vs.some(v=>v.voiceURI===S.voice))?S.voice:''}
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice;setTimeout(pickVoice,800)}catch(e){}
// Google Çeviri sesi (internet gerekir; olmazsa cihaz sesine döner)
const GTA=new Audio();GTA.preload='auto';try{GTA.referrerPolicy='no-referrer';GTA.crossOrigin=null}catch(e){}
let gtUnlocked=false;
// Google ses önbelleği: sıradaki sesleri önceden indir, dokununca hemen çal
const GTC=new Map();let GTcur=GTA;
const gtSrc=t=>'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ko&q='+encodeURIComponent(String(t).slice(0,190));
// otomatik modda yalnızca eski/robotik bir Korece ses varsa (ör. Windows Heami) Google sesini kullan
// Windows'ta otomatik mod: Chrome'un çevrimiçi sesi bazen takılıp İngilizce sese düşer → doğrudan Google ses dosyası (daha kararlı)
function weakAuto(){try{return !S.voice&&/Windows/i.test(navigator.userAgent)}catch(e){return false}}
function noKoVoice(){try{return speechSynthesis.getVoices().length>0&&!KOV.length||!('speechSynthesis' in window)}catch(e){return true}}
function gtPre(list,max){try{if((S.voice!=='gt'&&!noKoVoice()&&!weakAuto())||navigator.onLine===false)return;
 [...new Set((list||[]).filter(Boolean).map(String))].slice(0,max||14).forEach((t,i)=>{const src=gtSrc(t);if(GTC.has(src)){const a=GTC.get(src);GTC.delete(src);GTC.set(src,a);return}
  const a=new Audio();a.preload='auto';try{a.referrerPolicy='no-referrer'}catch(e){}GTC.set(src,a);setTimeout(()=>{if(GTC.get(src)!==a)return;a.src=src;try{a.load()}catch(e){}},i*60);
  while(GTC.size>90){const k=GTC.keys().next().value,o=GTC.get(k);if(o===GTcur)break;GTC.delete(k);try{o.removeAttribute('src');o.load()}catch(e){}}})}catch(e){}}
const SILENT=(()=>{const n=800,b=new ArrayBuffer(44+n),d=new DataView(b),w=(o,t)=>{for(let k=0;k<t.length;k++)d.setUint8(o+k,t.charCodeAt(k))};
 w(0,'RIFF');d.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);w(36,'data');d.setUint32(40,n,true);for(let k=0;k<n;k++)d.setUint8(44+k,128);
 return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))})();
document.addEventListener('pointerdown',()=>{if(gtUnlocked)return;gtUnlocked=true;
 try{GTA.src=SILENT;GTA.play().catch(()=>{})}catch(e){}
 try{if(!GDA.src||GDA.src===location.href){GDA.src=SILENT;GDA.play().catch(()=>{})}}catch(e){}},{capture:true});
// iOS ses motorunu önceden ısıt: ilk dokunuşta sessiz kısa okuma (ilk kelimede gecikme olmasın)
let ttsWarm=false;function ttsWarmUp(){if(ttsWarm)return;ttsWarm=true;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;u.lang='ko-KR';if(voice)u.voice=voice;speechSynthesis.speak(u)}catch(e){}}
document.addEventListener('pointerdown',()=>ttsWarmUp(),{capture:true,once:true});
// basılan hoparlör düğmesi: ses bitene kadar dalgalar oynar
let sayBtn=null,sayPoll=null;
function sayOn(btn){if(sayBtn)sayBtn.classList.remove('on');sayBtn=btn;btn.classList.add('on');clearInterval(sayPoll);const t0=performance.now();
 sayPoll=setInterval(()=>{const el=performance.now()-t0;if(el>8000||(el>700&&!voiceBusy())){clearInterval(sayPoll);btn.classList.remove('on');if(sayBtn===btn)sayBtn=null}},150)}
document.addEventListener('click',e=>{const b=e.target.closest('.say,.hbigsay,.haud,.hmR');if(b&&!b.disabled)sayOn(b)},true);
let ttsT=null;function ttsWait(on){clearTimeout(ttsT);document.body.classList.toggle('tts-wait',on);if(on)ttsT=setTimeout(()=>document.body.classList.remove('tts-wait'),2500)}
function speakDevice(text,male){
 const busy=speechSynthesis.speaking||speechSynthesis.pending;if(busy)speechSynthesis.cancel();try{if(speechSynthesis.paused)speechSynthesis.resume()}catch(e){}const u=new SpeechSynthesisUtterance(text);u.lang='ko-KR';
 const v=male?(maleReal||voice):voice;if(v)u.voice=v;
 const r=+S.rate||1;u.rate=r;
 u.pitch=male?(maleReal?1:.65):S.voice==='low1'?.8:S.voice==='low2'?.62:(v&&FEMALE.test(v.name)||S.voice)?1:1.15;
 window.__utt=u;BGM.duck(true);ttsWait(true);u.onstart=()=>ttsWait(false);u.onend=u.onerror=()=>{if(window.__utt===u)window.__utt=null;ttsWait(false);BGM.duck(false)};
 if(busy)setTimeout(()=>{if(window.__utt===u)speechSynthesis.speak(u)},IOSA?150:60);else speechSynthesis.speak(u)}
function speakGT(text){
 try{if(speechSynthesis.speaking)speechSynthesis.cancel()}catch(e){}
 const src=gtSrc(text),r=+S.rate||1;let done=false;
 const fail=()=>{if(done)return;done=true;BGM.duck(false);if(noKoVoice())return;try{speakDevice(text,false)}catch(e){}};
 const playOn=(a,onFail)=>{GTcur=a;a.onended=()=>{done=true;BGM.duck(false)};a.onerror=onFail;
  try{a.preservesPitch=true;a.playbackRate=Math.max(.35,r)}catch(e){}try{a.currentTime=0}catch(e){}
  BGM.duck(true);const p=a.play();if(p&&p.catch)p.catch(onFail)};
 const pre=GTC.get(src);
 // önceden indirilmiş ses varsa onu çal (iOS engellerse normal yola dön)
 if(pre&&pre.readyState>=2&&!pre.error){playOn(pre,()=>{if(done)return;pre.onerror=null;GTA.src=src;playOn(GTA,fail)});return}
 if(GTA.src!==src||GTA.readyState<2)GTA.src=src;playOn(GTA,fail)}
function speak(text,force){
 if(!S.auto&&!force)return;lastSpeak=performance.now();
 try{try{GTA.pause();if(GTcur!==GTA)GTcur.pause()}catch(e){}
  // cihazda Korece ses yoksa (ör. Windows'ta Firefox) yabancı ses Hangıl'ı garip okur → Google sesine geç
  if((S.voice==='gt'||noKoVoice()||weakAuto())&&navigator.onLine!==false)speakGT(text);else speakDevice(text,S.voice==='male')}catch(e){}
}

// ---------- uygulama içi tarayıcı → Chrome ----------
const URL0='https://jindam1799.github.io/koreya_dili_TOPIK/';
const ua=navigator.userAgent||'';
const inApp=/KAKAOTALK|Instagram|FBAN|FBAV|FB_IAB|Line\/|NAVER|DaumApps|everytimeApp|Twitter|Snapchat|TikTok|musical_ly|WhatsApp|Telegram|; wv\)/i.test(ua);
const isAndroid=/Android/i.test(ua),isIOS=/iPhone|iPad|iPod/i.test(ua);
const bare=URL0.replace(/^https?:\/\//,'');
$('openChrome').href=/KAKAOTALK/i.test(ua)?'kakaotalk://web/openExternal?url='+encodeURIComponent(URL0)
 :isAndroid?'intent://'+bare+'#Intent;scheme=https;package=com.android.chrome;end'
 :isIOS?'googlechromes://'+bare:URL0;
// Uygulama içi tarayıcıdan (KakaoTalk, Instagram…) otomatik olarak Chrome'a geç (bir kez)
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(inApp&&!standalone&&(isAndroid||/KAKAOTALK/i.test(ua))){
 let tried=false;try{tried=sessionStorage.getItem('toChrome')==='1';sessionStorage.setItem('toChrome','1')}catch(e){}
 if(!tried)setTimeout(()=>{location.href=$('openChrome').href},300);
}
// Ana ekrana ekleme
let deferredPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;$('bInstall').hidden=false});
$('bInstall').onclick=async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice.catch(()=>{});deferredPrompt=null;$('bInstall').hidden=true};
if(standalone)$('a2hs').hidden=true;

// ---------- başlat ----------
S.level=Math.max(S.level,levelOf(S.xp));
applyLang();

$('iScene').innerHTML=sceneSVG();$('iMascot').innerHTML=art();
/* ── 오프닝 안내 (덩이의 소개) ── */
const GD={"az": {"ui": {"skip": "Ötür ›", "tap": "toxun ›", "start": "Başla! 🌱", "l1": "başlanğıc", "l2": "orta", "l3": "yüksək", "soon": "tezliklə!", "sun": "gün · günəş"}, "s": [["hello", "Hamıya salam! <b>덩어리숲</b>-a xoş gəlmisiniz!", "jump"], ["wonju", "<b>덩어리숲</b> Azərbaycanda Koreya dilini öyrənən hər kəs üçün <b>Wonju</b> tərəfindən yaradılmış Koreya dili öyrənmə tətbiqidir.", "wave"], ["roof", "<b>Koreya dili öyrənmə yolunuzda ehtiyac duya biləcəyiniz hər şey bir dam altında!</b> Bu şüarla yola çıxaraq tətbiqimizdəki məzmunu müxtəlif öyrənmə məqsədlərinə görə bölmələrə ayırdıq.", "squish"], ["levels", "Koreya dilini yeni öyrənməyə başlayanlar və hobbi kimi öyrənənlər üçün <b>A1-A2, B1-B2</b> və <b>C1-C2</b> səviyyələrində söz məşqləri hazırladıq. (C1-C2 tezliklə!)", "bounce"], ["topik", "TOPIK imtahanına hazırlaşanlar, Koreyada oxumaq və ya işləmək istəyənlər üçün isə <b>TOPIK I (1-2급)</b> və <b>TOPIK II (3-6급)</b> söz bölmələrini yaratdıq.", "jump"], ["hanja", "Həmçinin TOPIK II-də 5-ci və 6-cı səviyyələrə çatmaq istəyənlər üçün <b>Hanca (한자)</b> məşqlərinə də yer verdik.", "wiggle"], ["grow", "Üstəlik, məzmunumuz <b>daim yenilənir</b> və hər gün təkmilləşir.", "spin"], ["all", "Koreya dilini öyrənmək üçün ehtiyac duya biləcəyiniz belə geniş məzmunu əvvəllər bir yerdə görmüşdünüzmü?", "wave"], ["end", "İndi kəşf etmə növbəsi sizdədir! Koreya dili öyrənmə yolunuzda yeni yol yoldaşınız: <b>덩어리숲</b>!", "spin"]]}, "ko": {"ui": {"skip": "건너뛰기 ›", "tap": "터치 ›", "start": "시작! 🌱", "l1": "입문", "l2": "중급", "l3": "고급", "soon": "곧 출시!", "sun": "날 · 해"}, "s": [["hello", "여러분 안녕하세요. <b>덩어리숲</b>에 오신 것을 환영합니다.", "jump"], ["wonju", "<b>덩어리숲</b>은 아제르바이잔에 살면서 한국어 공부에 마음을 쏟는 모든 분들을 위해 제가 만든 한국어 학습 앱입니다.", "wave"], ["roof", "<b>한국어 공부 여정에 필요한 모든 것을 한곳에 넣었습니다.</b> 이 모토로 출발해서 앱의 내용을 학습 목적에 따라 나눴어요.", "squish"], ["levels", "한국어를 처음 시작하거나 취미로 배우는 분들을 위해 <b>A1, A2, B1, B2, C1, C2</b> 단어를 준비했습니다. (C1, C2는 곧 업데이트돼요!)", "bounce"], ["topik", "TOPIK을 준비하거나 한국에서 공부하고 일하고 싶은 분들을 위해 <b>TOPIK Ⅰ</b>과 <b>TOPIK Ⅱ</b> 단어를 만들었어요.", "jump"], ["hanja", "고급 한국어를 배우고 TOPIK Ⅱ 5, 6급을 목표로 하는 분들을 위해 <b>한자</b> 공부도 넣었습니다.", "wiggle"], ["grow", "게다가 내용은 계속 업데이트될 거고요. 날마다 저희가 개선하고 수정하고 있습니다.", "spin"], ["all", "한국어 공부에 필요한 이렇게 풍부한 내용을 한곳에서 보기가 쉽지 않거든요. 특히 아제르바이잔어로 된 자료는 많이 없을 거예요.", "wave"], ["end", "자, 이제 여러분이 한국어 탐험을 할 차례입니다. 한국어 여정의 친구가 되어 드리겠습니다. <b>덩어리숲!</b>", "spin"]]}};
let gdLang=null;
const gdT=()=>GD[gdLang]||GD[S.lang]||GD[Object.keys(GD)[0]];
/* 음성 나레이션: audio/guide/<언어>/01.mp3 … 09.mp3 를 올린 뒤 해당 언어를 true 로 바꾸세요. */
const GD_VOICE={az:true,ko:true};
const GDA=new Audio();GDA.preload='auto';let gdAuto=null;
function gdStopVoice(){clearTimeout(gdAuto);try{GDA.pause()}catch(e){}GDA.onended=GDA.onerror=GDA.onloadedmetadata=null;BGM.duck(false)}
const GDPRE={};function gdPre(i){const g=gdT();if(i>=g.s.length)return;const src=`audio/guide/${gdLang}/${String(i+1).padStart(2,'0')}.mp3`;if(!GDPRE[src]){const a=new Audio();a.preload='auto';a.src=src;GDPRE[src]=a}}
function gdVoice(n,len){
 gdStopVoice();if(!GD_VOICE[gdLang]||S.gdMute)return 26;
 GDA.src=`audio/guide/${gdLang}/${String(n+1).padStart(2,'0')}.mp3`;
 GDA.onended=()=>{BGM.duck(false);const g=gdT();if(gdI===n&&n<g.s.length-1)gdAuto=setTimeout(()=>{if(gdI===n&&!$('guide').hidden){gdFinishType();gdShow(n+1)}},1400)};
 GDA.onerror=()=>BGM.duck(false);
 GDA.onloadedmetadata=()=>{if(isFinite(GDA.duration)&&gdI===n)gdSpeed=Math.max(18,Math.min(90,GDA.duration*1000*.85/Math.max(1,len)))};
 BGM.duck(true);const pr=GDA.play();if(pr&&pr.catch)pr.catch(()=>BGM.duck(false));
 gdPre(n+1);
 return 40;
}
let gdSpeed=26;
let gdI=0,gdTy=null,gdFull='',gdDone=null,gdBusy=false;
function gdAct(kind){
 const m=$('gdM');if(!m)return;const acts=['jump','spin','wiggle','squish','bounce','wave'];
 kind=kind||acts[Math.random()*acts.length|0];
 m.className='gm';void m.offsetWidth;
 if(kind==='jump'||kind==='spin'){m.classList.add('f-lift',kind==='spin'?'a-spin':'a-jump');setTimeout(()=>{m.classList.remove('f-lift');m.classList.add('f-land')},430);setTimeout(()=>{m.classList.remove('f-land');m.classList.add('happy')},620)}
 else{m.classList.add('a-'+kind,'happy')}
 clearTimeout(m._t);m._t=setTimeout(()=>{m.className='gm'+(gdTy?' talk':'')},1500);
}
function gdSparks(n){const ph=$('guide');for(let k=0;k<n;k++){const s=document.createElement('span');s.className='gsp';s.textContent=['✨','🌱','⭐','🍃'][k%4];s.style.left=(38+Math.random()*24)+'%';s.style.top=(58+Math.random()*10)+'%';s.style.setProperty('--x',(Math.random()*240-120)+'px');s.style.setProperty('--y',(-90-Math.random()*170)+'px');s.style.animationDelay=(k*.05)+'s';ph.appendChild(s);setTimeout(()=>s.remove(),2400)}}
function gdVis(v){
 const g=gdT(),st=$('gdStage');st.innerHTML='<div class="gvis"></div>';const box=st.firstChild;
 const add=(h,d=0)=>{const e=document.createElement('div');e.className='gpop';e.style.animationDelay=d+'s';e.innerHTML=h;box.appendChild(e);return e};
 if(v==='hello')gdSparks(10);
 if(v==='wonju')add(`<div class="gcard gwj"><span class="gheart">💚</span><b>덩어리숲</b><small>by Wonju</small></div>`);
 if(v==='roof')add(`<div class="groof"><svg viewBox="0 0 250 170"><path d="M15 80L125 12L235 80" fill="none" stroke="#a5523a" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><rect x="30" y="74" width="190" height="92" rx="12" fill="#fffaf1" stroke="#e2c3a4" stroke-width="3"/><circle cx="125" cy="52" r="9" fill="#f2b134"/></svg><div class="gin"><span>A1–C2</span><span>TOPIK Ⅰ</span><span>TOPIK Ⅱ</span><span>漢字</span></div></div>`);
 if(v==='levels'){add(`<div class="gcard glv">A1–A2<small>${g.ui.l1}</small></div>`,.1);add(`<div class="gcard glv">B1–B2<small>${g.ui.l2}</small></div>`,.4);add(`<div class="gcard glv gsoon">C1–C2<small>${g.ui.l3}</small><i>${g.ui.soon}</i></div>`,.7)}
 if(v==='topik'){add('<div class="gcard gtk"><b>TOPIK Ⅰ</b><span>1–2급</span></div>',.1);add('<div class="gcard gtk"><b>TOPIK Ⅱ</b><span>3–6급</span></div>',.45)}
 if(v==='hanja')add(`<div class="gflip"><div class="gf"><div>日</div><div class="gb">${g.ui.sun}<small>일 (날, 해)</small></div></div></div>`);
 if(v==='grow'){const pet=S.pet||'petal';add(`<div class="ggrow"><div class="gp">${art(1,pet,'','')}</div><span class="gar">›</span><div class="gp">${art(3,pet,'','')}</div><span class="gar">›</span><div class="gp">${art(7,pet,'','')}</div><span class="gar">›</span><div class="gp gbig">${art(12,pet,S.route||(pet==='petal'?'sunflower':''),'')}</div></div>`);[...box.querySelectorAll('.ggrow>*')].forEach((e,k)=>{e.classList.add('gpop');e.style.animationDelay=(.15+k*.3)+'s'})}
 if(v==='all'){['A1–A2','B1–B2','C1–C2','TOPIK Ⅰ','TOPIK Ⅱ','漢字','짝꿍어휘','🌱'].forEach((x,k)=>add(`<span class="gtag">${x}</span>`,.08*k))}
 if(v==='end')gdSparks(16);
 $('gdGo').hidden=v!=='end';
}
function gdType(h){
 clearInterval(gdTy);const b=$('gdBub'),t=$('gdTxt'),m=$('gdM');b.classList.remove('done');gdFull=h;
 const parts=h.split(/(<[^>]+>)/).filter(Boolean);let out='',pi=0,ci=0;m.classList.add('talk');
 gdTy=setInterval(()=>{
  while(pi<parts.length&&parts[pi].startsWith('<')){out+=parts[pi];pi++}
  if(pi>=parts.length){clearInterval(gdTy);gdTy=null;t.innerHTML=gdFull;b.classList.add('done');m.classList.remove('talk');return}
  out+=parts[pi][ci++];if(ci>=parts[pi].length){pi++;ci=0}
  t.innerHTML=out+'<span class="gcur">▍</span>';
 },gdSpeed);
}
function gdFinishType(){if(gdTy){clearInterval(gdTy);gdTy=null;$('gdTxt').innerHTML=gdFull;$('gdBub').classList.add('done');$('gdM').classList.remove('talk')}}
function gdShow(n){
 const g=gdT();gdI=n;[...$('gdDots').children].forEach((d,k)=>d.classList.toggle('on',k===gdI));
 const [v,txt,act]=g.s[gdI];gdVis(v);gdSpeed=gdVoice(gdI,txt.replace(/<[^>]+>/g,'').length);gdType(txt);setTimeout(()=>gdAct(act),120);
}
function gdApplyLang(){const g=gdT();$('gdLang').innerHTML=Object.keys(GD).map(k=>`<button data-gl="${k}" class="${k===gdLang?'on':''}">${k==='ko'?'한':k.toUpperCase()}</button>`).join('');$('gdMute').textContent=S.gdMute?'🔇':'🔊';$('gdMute').hidden=!GD_VOICE[gdLang];$('gdSkip').textContent=g.ui.skip;$('gdNext').textContent=g.ui.tap;$('gdGoB').textContent=g.ui.start;$('gdDots').innerHTML=g.s.map(()=>'<i></i>').join('')}
function openGuide(done){try{document.querySelector('#gdBub .gname').textContent=PN()}catch(e){}
 gdDone=done||null;gdLang=GD[S.lang]?S.lang:Object.keys(GD)[0];$('gdScene').innerHTML=sceneSVG(1);$('gdM').innerHTML=art();gdApplyLang();$('guide').hidden=false;requestAnimationFrame(()=>$('guide').classList.add('in'));gdShow(0);
}
function closeGuide(){
 if($('guide').hidden)return;clearInterval(gdTy);gdTy=null;gdStopVoice();S.guideSeen=true;save();
 $('guide').classList.remove('in');setTimeout(()=>{$('guide').hidden=true;$('gdStage').innerHTML='';const f=gdDone;gdDone=null;if(f)f()},350);
}
$('guide').addEventListener('click',e=>{
 if(e.target.closest('#gdSkip'))return closeGuide();
 const gl=e.target.closest('[data-gl]');if(gl){gdLang=gl.dataset.gl;gdApplyLang();gdShow(gdI);return}
 if(e.target.closest('#gdMute')){S.gdMute=!S.gdMute;save();gdApplyLang();if(S.gdMute)gdStopVoice();else gdShow(gdI);return}
 if(e.target.closest('#gdGo'))return closeGuide();
 if(e.target.closest('#gdMw')){gdAct();return}
 if(gdTy){clearInterval(gdTy);gdTy=null;$('gdTxt').innerHTML=gdFull;$('gdBub').classList.add('done');$('gdM').classList.remove('talk');return}
 clearTimeout(gdAuto);const g=gdT();if(gdI<g.s.length-1)gdShow(gdI+1);
});
document.addEventListener('keydown',e=>{if($('guide').hidden)return;if(e.key==='Escape')closeGuide();else if(e.key==='Enter'||e.key===' '||e.key==='ArrowRight'){e.preventDefault();$('guide').click()}});
$('bGuide').onclick=()=>{$('mSet').hidden=true;openGuide(()=>{})};

let introDone=false;
function closeIntro(){if(introDone)return;introDone=true;$('intro').classList.add('out');BGM.start();setTimeout(()=>{$('intro').remove();if(location.hash==='#kontrol')openReview();else openGuide(()=>{$('mWel').hidden=false})},550)}
$('intro').addEventListener('click',closeIntro);
document.addEventListener('keydown',e=>{if(!introDone){e.preventDefault();closeIntro()}},{capture:true});
$('intro').focus();
// lobi alt bilgisi: telif · sürüm · güncelleme tarihi (dokununca yenilikler)
function renderFoot(){const f=$('hFoot');if(!f||!NOTES.length)return;f.textContent=`© 2026 Wonju Kim (원주) · v${NOTES[0][0]} · ${NOTES[0][1].replace(/-/g,'.')}`}
renderFoot();$('hFoot').onclick=()=>$('bNotes').click();
// kaydırma, yakınlaştırma ve kopyalama engeli (yazı alanları hariç)
{const ed=el=>el&&el.closest&&el.closest('input,textarea,select,[contenteditable]');
 const scrollable=el=>{for(;el&&el!==document.body;el=el.parentElement){const cs=getComputedStyle(el),o=cs.overflowY,ox=cs.overflowX;if(((o==='auto'||o==='scroll')&&el.scrollHeight>el.clientHeight+1)||((ox==='auto'||ox==='scroll')&&el.scrollWidth>el.clientWidth+1))return true}return false};
 ['gesturestart','gesturechange','gestureend'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault(),{passive:false}));
 document.addEventListener('touchmove',e=>{if(e.touches.length>1||(!scrollable(e.target)&&!ed(e.target)))e.preventDefault()},{passive:false});
 document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});
 ['contextmenu','copy','cut','dragstart','selectstart'].forEach(ev=>document.addEventListener(ev,e=>{if(!ed(e.target))e.preventDefault()}));
 document.addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['+','-','=','0'].includes(e.key))e.preventDefault()});}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
