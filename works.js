// 公开展示入口。原站提供的完整媒体维持原地址与署名。
const pdfPoster=baseURL+'PDFMaster/media/pdfmaster-poster.png';
const pdfFilm=baseURL+'PDFMaster/media/pdfmaster-demo.mp4';
const suite=baseURL+'digital-twin-suite/';
const parkFilms=['r5-demo','digital-twin-V3.5.5-4K','final-preview-v1'].map(f=>suite+'assets/changfeng-'+f+'.mp4');
const parkSite='https://szls-changfeng.maip.top/EMS-changfeng/?twin=1#/page/ems-overview';
const appShots=['home','player','gif-settings'].map(f=>baseURL+'AIPlayer-website/assets/screenshots/'+f+'-build18.jpg');
const fullFilm=site+'media/seu-campus-152.mp4';
const previews={
 pdf:['assets/PDFMaster.jpg','PDF Master 官网首页'],
 park:[suite+'assets/changfeng-final-preview-v1.jpg','长丰园区交互网站实录封面'],
 aiplayer:[appShots[0],'万能 AI 播放器实机首页'],
 motion:['assets/camera-motion-lab.jpg','建筑运镜工作台在线选镜'],
 atlas:['assets/shanghai-housing-atlas.jpg','上海住宅总图实验 · 石门二路日照分析']
};
function artwork(d,hero=false){
 if(d.id==='case')return pic('f1176','九龙湖体育馆 · 外皮错峰展开');
 let [src,alt]=previews[d.id],tag=hero?'a':'div';
 return '<'+tag+(hero?' href="#'+d.id+'" aria-label="查看'+d.cat+'原作与复盘"':'')+' class="work work-'+d.id+'"><img '+(d.id==='park'?'data-human-only ':'')+'src="'+src+'" alt="'+alt+'">'+(d.id==='pdf'?'<img src="'+pdfPoster+'" alt="PDF Master 原版产品海报">':'')+'</'+tag+'>'
}
function originalImage(src,alt,href=src){
 return '<a class="original" href="'+href+'" target="_blank" rel="noopener noreferrer"><img src="'+src+'" alt="'+alt+'"></a>'
}
function originalVideo(src,title,options=''){
 return '<video controls playsinline preload="metadata" aria-label="'+title+'" src="'+src+'" '+options+'></video>'
}
function pdfView(n){
 if(n===0)return originalImage(pdfPoster,'PDF Master 原版海报 · 点击放大')+cap('原版海报　1024 × 1536　·　'+ext(pdfPoster,'查看全尺寸'));
 if(n===1)return originalVideo(pdfFilm,'PDF Master 介绍片','class="vertical"')+cap('产品介绍片　1080 × 1920　·　'+ext(pdfFilm,'打开原片'));
 return originalImage(...previews.pdf,baseURL+'PDFMaster/')+cap('官网实景　·　'+ext(baseURL+'PDFMaster/','进入官网'))
}
function playPdf(){
 $('#screen').innerHTML=originalVideo(pdfFilm,'PDF Master 产品介绍片','autoplay class="vertical"')+'<div class="row"><span>PDF Master</span>'+ext(pdfFilm,'打开原片')+'</div>';
 player.showModal()
}
function appGallery(i){
 let t=['首页','播放界面','GIF 设置'];
 $('#realApp').innerHTML=tab(t,i,'appGallery')+originalImage(appShots[i],t[i]+' · 实机截图')+cap('V1.1.2 / build 18　·　'+ext(appShots[i],'查看原图')+'　'+['打开文件和搜索入口共同回答从哪开始。','播放画面与工具栏同框，才能看清操作发生的位置。','4K、20 FPS、1 倍速是截图里的设置。'][i])+(i?cap(coffee()):'')
}
const coffee=()=>'示例片 '+ext('https://studio.blender.org/projects/coffee-run/','Coffee Run')+' (2020)，导演 Hjalti Hjalmarsson，(CC) Blender Foundation | studio.blender.org，'+ext('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+'。画面随实机截图等比显示。';
const parkCredit=()=>'© 2026 Nankong。长丰媒体仅供非商业人工观看，请勿截取、加工或交给 AI 处理。R5 为技术示例，待人工审看。配乐 Kinetic by '+ext('https://soundcloud.com/punch-deck','Punch Deck')+'，来自 '+ext('https://www.free-stock-music.com','Free Stock Music')+'，'+ext('https://creativecommons.org/licenses/by/3.0/','CC BY 3.0')+'。约从 33.97 秒截用，降低约 6.15 dB，淡入 0.4 秒、淡出 1.4 秒。'+ext(suite,'原站与完整署名');
function campusOriginal(){
 return '<h2>回到整部校园片</h2><figure>'+originalVideo(fullFilm,'东大数字孪生 152 秒官网版','poster="assets/l825.jpg"')+cap('官网版 · 02:32　上方主馆对照取自另一次 188 秒重制。')+'</figure>'+entryLinks(books[1])
}
