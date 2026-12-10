/* 사이트 설정 · Sayt ayarları (아제르바이잔 버전)
 * contact: 비즈니스 협업 이메일 (따옴표 안에 직접 넣어 주세요)
 * kakaoOpen: 카카오톡 오픈채팅 주소 (있으면 ID 대신 이 링크로 연결)
 * asliYoutube: 아슬르 유튜브 채널 주소
 * kakao: 카카오톡 ID · instagram: 인스타그램 아이디 (@ 없이)
 */
window.SITE_CONFIG = {
  owner: 'JINDAM LANGUAGE LAB (WONJU)',
  contact: 'wkim5298@gmail.com',
  kakao: 'wj5298',
  kakaoOpen: '',
  instagram: 'turkce_gunlugum52',
  asliYoutube: 'https://www.youtube.com/@gumguri_korean',
  // Google Play 링크 줄 (아제르바이잔판은 Play 앱이 없어서 false)
  // 공유 카드 QR/링크: playLive:true 이고 storeUrl 이 있으면 Google Play 페이지로, 아니면 웹에서 고양이 게임 바로 시작(#cat)
  storeUrl: '',
  playLive: false,
  // 지붕 고양이: true = 하루 1판 무료(그다음은 광고 보고 한 판 더). 테스트 중에는 false (무제한)
  catDaily: false,
  // AI 음성(선희·지민·인준) mp3 주소: 튀르키예판과 같은 파일을 같이 씀 (같은 github.io 주소). 주소에 /audio/ 가 들어가야 해요
  aiVoice: '/korece_Turkce_TOPIK/audio/v1',
  // Google 로그인 기록 저장 (기록은 'az' 칸에 따로 저장돼서 튀르키예판 기록과 섞이지 않아요)
  cloudLive: true,
  // 광고: live:true로 바꾸기 전에는 아무것도 안 보여요
  ads: { live: false, provider: 'h5', client: '', admob: { interstitial: '', rewarded: '' }, every: 1, dailyCap: 0, graceDays: 0, minGapSec: 0, testMode: true }
};
