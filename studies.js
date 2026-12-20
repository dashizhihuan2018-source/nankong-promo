// 上海住宅总图实验。顺序为石门二路、曹家渡，各含 R0–R5。值为百分数。
const metrics=[[[0, 53.9007, 61.8553, 27.6118], [67.9128, 67.3759, 65.3275, 25.7747], [91.0874, 44.6809, 66.1552, 24.7603], [87.8845, 48.9362, 66.4682, 24.6341], [90.579, 46.0993, 66.3067, 24.6846], [90.3284, 60.6383, 66.6498, 24.0436]], [[6.5542, 70.8904, 83.029, 14.9302], [65.9171, 89.3836, 75.4949, 18.2446], [89.0132, 96.9178, 75.3721, 18.0413], [88.868, 98.6301, 74.9808, 18.095], [86.3531, 97.2603, 75.4028, 17.8265], [88.2632, 99.3151, 74.9271, 17.907]]];
const baseURL='https://dashizhihuan2018-source.github.io/';
const books=[
 {id:'pdf',cat:'PDFMaster',line:'三种工具，怎样讲成一个故事？',tag:'产品叙事',color:'#102650',accent:'#ffcf96',title:'PDFMaster 的「三重自由」怎么讲？',dek:'把工具清单改写成一个人的工作过程，再看海报、竖片和官网怎样各讲一段。',demo:'看海报与官网',icon:'page',keys:'pdf master PDF大师 PDF Master 小红书 三重自由 海报 竖片 网站 30秒 朋友圈 无边记 无限画布 阅读 工具集 文案',skills:[8,12,0,10],
 refs:[['PDFMaster','docs/index.html'],['PDFMaster','docs/media/README.md'],['PDFMaster','README.md'],['digital-twin-suite','skills/pdfmaster-moments-poster/references/pdfmaster-example.md'],['digital-twin-suite','skills/product-launch-website/references/pdfmaster-website.md']],
 links:[['官网与介绍片','PDFMaster/'],['原版海报','PDFMaster/media/pdfmaster-poster.png'],['功能与安装说明','PDFMaster/#download']],
 lead:'把三项功能的顺序打乱，如果读者毫无感觉，说明它们还没有连成故事。试着给读者一份明天要汇报的调研报告，看他读到第二页时需要做什么。',
 body:[['@lab'],
 ['主线要能穿过三个界面','官网用“一个应用，三重自由”概括 PDF 工具集、无限画布、无边记。实作时先给它们一份共同的资料。读报告时标一句结论，把几条证据排在一起，再把原页、便签和图片组织成能回看的研究板。每次换工具，上一幕留下的问题都还在。'],
 ['怎么证明三屏属于同一个故事','拍摄时让同一句已获准展示的引文出现三次。第一页在正文，第二页是参与讨论的节点，第三页在结论旁边。观众无需重新认识素材。如果中间靠手动摘录，就把动作交代出来，不能通过跳切暗示工具会自动同步。'],
 ['保留一张大图，还是平均分三栏？','原版朋友圈海报把辨识度最高的 PDF 窗口放大，画布与无边记只补充差异。官网则用深蓝展示区包住竖片，宽屏两侧补阅读情境，窄屏让视频先读。海报让人知道它做什么，官网让人决定要不要装。两处的主次关系随问题改变。'],
 ['把限制写到选择发生的位置','旧案例里“在线画布”的简写容易误导。查本次 Git 快照，节点画布可离线编辑和本机保存，使用 AI 生成功能才涉及联网、自己的密钥和服务商计费。把这个条件紧挨生成入口。Mac 版与 Windows Rust 候选版也要分别写明，不能拿一种系统的画面替另一种背书。'],
 ['怎样迁移到东大','把“同一句引文”换成“同一个看台”。外观、分解和复位三幕里都留着它，读者才会把三个镜头理解成同一座场馆。若是三个彼此独立的下载工具，直接并列比较更清楚，无须虚构跨工具流程。']],
 steps:['相邻两幕能指出同一份资料如何被继续使用','封面有唯一主视觉，次要卖点无需放大才能区分','一眼能区分本地操作、联网生成与版本范围'],near:['poster','red','web','aiplayer']},
 {id:'case',cat:'东大数字孪生',line:'一座体育馆，如何用 23 秒讲清建筑拆解？',tag:'镜头退修',color:'#0e1518',accent:'#7ce6c5',demo:'对看两版镜头',dek:'初版和修订版同为 552 帧。把播放停在第 13 秒，观察一次硬切带走了什么。',icon:'film',near:['fx','film','motion'],links:[['官网完整版','seu-digital-twin/'],['双校区短片','seu-digital-twin/?film=short#premiere'],['官网逐镜课','seu-digital-twin/film-course/'],['模型对照','seu-digital-twin/compare/']]},
 {id:'park',cat:'长丰数字孪生',line:'同一座园区，为什么要剪三种片？',tag:'影片选材',color:'#092f30',accent:'#98eec6',title:'长丰园区该用穿越片，还是操作实录？',dek:'FPV 负责认路，产品片负责概括，实录负责证明。给不同观众选出第一段画面。',demo:'对看三部原片',icon:'film',keys:'长丰 产业园 产品片 穿越机 FPV 漫游 EMS 宣传片 R5 V3.5.5 录屏 特效 海报 版本',skills:[4,3,5,7],
 refs:[['digital-twin-suite','README.md'],['digital-twin-suite','docs/final-selection.md'],['digital-twin-suite','skills/video-cover-poster/references/changfeng-cover.md']],
 links:[['交互园区','https://szls-changfeng.maip.top/EMS-changfeng/?twin=1#/page/ems-overview'],['分享海报 V1.3.0','digital-twin-suite/assets/changfeng-poster-v1.3.0.png'],['作品官网','digital-twin-suite/']],
 lead:'如果客户问“这个剖切能不能自己操作”，一段再流畅的飞行也答不上来。长丰最适合讲选材，因为风格相近的三段画面，承担着完全不同的证明责任。',
 body:[['@lab'],['两个都是 36 秒，剪法为什么相反','V3.5.5 产品片约 35.83 秒，网站另有一段 36 秒静音实录。产品片可以省略菜单寻找过程，把画面压在价值点上。操作实录却要留下触发的那一刻，否则观众只能确认场景变了，无法判断是谁触发的。不要凭时长或分辨率在文件夹里选片。'],
 ['发现运镜不对，先别加景','早期 43 秒候选输出了 1,290 帧，运镜仍被否决。R5 的鸟瞰原生段共 180 帧，其中末尾 45 帧让相机停稳。按 30 fps 算，这 1.5 秒把找路的时间还给观众。换成快节奏转向时，先看目标是否认清，再决定停多久。'],
 ['改一排树为什么要复查五镜','新增林带会在后续机位改变背景和阴影，也会影响低飞净空。案例里五个镜头全部重新出帧。若只改字幕，当然不必重渲场景。返工范围取决于变化会传到哪里。'],
 ['别把三个版本写进同一张封面','分享海报 V1.3.0 对应 R5 鸟瞰，产品片 V3.5.5 的一秒开场取自 1080p 封面，网站录屏对应 V1.4.12。它们的版本号各自独立。本站只链接原作品，R5 的技术出片记录不等于完整人工审看结论。']],
 steps:['先写出观众看完能回答的问题','需证明交互时保留触发动作及结果','海报、产品片、网站演示分别标明版本'],near:['release','film','fx','case']},
 {id:'aiplayer',cat:'万能 AI 播放器',line:'一张 4K 设置截图，能证明什么？',tag:'功能举证',color:'#321a30',accent:'#ffba91',title:'万能 AI 播放器的 4K，标题能写到哪一步？',dek:'从发现、观看到分享。用一个导出问题，判断首页文案什么时候该收住。',demo:'看实机截图',icon:'play',keys:'AIPlayer 万能AI播放器 4K 截图 GIF 录制 功能 版本 证据 分享 图文 承诺 规格',skills:[10,0,14],
 refs:[['AIPlayer-website','media-sources.md'],['AIPlayer-website','features.html'],['AIPlayer-website','README.md'],['AIPlayer','README.md']],
 links:[['播放器官网','AIPlayer-website/'],['GIF 参数与原图','AIPlayer-website/features.html#gif']],
 lead:'用户打开播放器时，通常还没有决定要做动图。他先想找到一段片子，看到某一刻，才想把那一刻留下来。这个先后顺序决定首页讲什么、详情页讲什么。',
 body:[['@app'],['为什么别把 GIF 做成整款产品的标题','网站把发现、观看和分享放在一条线上，GIF 占分享环节的一席。直接面向剪动图的人投放短片时，可以从 GIF 开始。面向第一次见到产品的访客，则要先让人认出这是播放器。'],['@lab'],
 ['三种画面只支持三种说法','设置截图能证明可选 3840 像素宽。连贯录屏能说明怎样开始、停止并找到文件。要说某次真的导出了 3840 × 2160，还需原始片源尺寸、导出文件和解码结果。只拿到第一张截图时，用“可选最高 3840 像素宽”就够了。'],
 ['拍一条经得住追问的短片','用许可清楚的本地视频。先定位想保留的动作，再展开录制设置，开始与结束都保留点击，最后回到文件中回放。若省去编码等待，在剪点标明。帧率控制采样频度，播放倍速控制时间感，两者要分开演示。'],
 ['网站升级不等于拍摄素材升级','官网素材表标注 V1.1.2 / build 18，应用源码仓库本次读取的是 V1.1.11 / build 27。页面里应把捕获版本写在截图旁。旧画面可以解释操作逻辑，但不能拿来证明后续版本的界面和输出。']],
 steps:['首页能复述用户从发现到分享的动机','参数上限、演示设置、输出实测分别表述','展示截图保留捕获版本和示例影片署名'],near:['pdf','wx','web']},
 {id:'motion',cat:'建筑运镜工作台',line:'说清楚“怎么飞”，先规定什么不能动。',tag:'运镜设计',color:'#202545',accent:'#c4c5ff',title:'把“电影感”改成摄影机能执行的指令',dek:'从门洞、湖岸、柱廊三个机位练习，提取可以换建筑复用的镜头约束。',demo:'播放机位模拟',icon:'film',keys:'运镜工作台 建筑运镜 camera motion lab GLB 门洞 柱廊 轨迹 机位 电影感 预演',skills:[4,1,3],
 refs:[['camera-motion-lab','README.md'],['camera-motion-lab','api/catalog.json'],['camera-motion-lab','CREDITS.md']],
 links:[['在线选镜','camera-motion-lab/#library'],['GLB 预演','camera-motion-lab/studio.html']],
 lead:'“慢一点、有电影感”没有告诉摄影机，画面里什么最重要。把这句话改写成“柱子从眼前经过，但远处的入口不要跟着漂”，速度、目标点和验收方式就都有了依据。',
 body:[['@lab'],['先选空间问题，再借镜头','工作台记录 24 段原片节选，来自 14 个来源，另有 8 条电影空间练习、7 条双校区机位模拟。入口要交代门里门外，柱廊要拉开远近层次，总图要保留方向。按空间挑选后，只借视线关系和节奏。'],
 ['顺序对了，速度才有意义','穿门镜先稳住门框，再抬起远处目标。若在门里就抬头，门楣会先压进画面。沿湖接近则相反，前段要多交代弧线，快到入口再减少转向。两种都叫推进，转动的时间完全不同。'],
 ['从模拟到实景还要补一项检查','预演能讨论轨迹与时长，实际项目还要按门楣、树冠和栏杆复核净空。把开始、中间和结尾三帧叠看，再检查相邻帧间的穿插。这里使用原创机位模拟，不能把它当成校园最终渲染。']],
 steps:['写清前景移动方向和不应漂移的参照物','指定结束帧给下一镜留下的目标','实模复查碰撞、净空与转向'],near:['film','case','park']},
 {id:'atlas',cat:'上海住宅总图实验',line:'日照改善了，标题里还缺哪一个数字？',tag:'量化传播',color:'#382820',accent:'#ffcf93',title:'上海住宅总图实验，怎样讲清指标的取舍？',dek:'在两块地、六轮方案中更换比较对象。观察一句“明显提升”如何随基线改变。',demo:'切换地块与轮次',icon:'grid',keys:'住宅设计 上海住宅总图实验 量化成效 日照 石门二路 曹家渡 提升 数据 推文 风场 基线 R4 R5',skills:[14,15,0],
 refs:[['shanghai-housing-atlas','index.html'],['shanghai-housing-atlas','atlas.js'],['shanghai-housing-atlas','shi.json'],['shanghai-housing-atlas','cao.json']],
 links:[['总图与逐轮评测','shanghai-housing-atlas/']],
 lead:'石门二路的 R5 到底有没有改善日照？相对 R4，答案是有。若改和 R1 比，结论会反过来。做技术宣传，选哪个起点本身就是一项需要说明的决定。',
 body:[['@lab'],['比较对象必须服从问题','要回答“最后一步微调值不值得”，用 R4 对 R5。要回答“哪轮南墙日照更高”，把六轮都摆出来。石门二路 R1 的这项指标约 67.4%，超过 R5 的 60.6%，但楼位同号重合仅约 67.9%。单独排一个日照名次会把形态代价抹掉。'],
 ['换一块地，同一句话还成立吗','曹家渡的南墙指标从 R4 约 97.3% 到 R5 约 99.3%，共同室外点的日照覆盖却从约 75.4% 降至 74.9%。墙面和地面的样本不同。把标题改成“南墙日照改善，场地覆盖略降”，比“整体采光全面提升”更准确。'],
 ['把结论写成能复核的图注','说明地块、比较轮次、分母、阈值与单位。南墙统计可动住宅墙面采样点，场地按七案共同室外网格比较。弱风点来自两种来流的简化试算。两块地都参与规则校准，不能据此推断新地块表现，也不能当成合规或现场结论。']],
 steps:['标题能指出比较轮次和指标分母','百分比的差写作百分点，并展示取舍','已交代样本内推演与未测因素'],near:['wx','aiplayer','grade']}
];
Object.assign(review,books[1]);
const studies=books.map(x=>x.id==='case'?review:x);
const further={web:['pdf','aiplayer'],film:['motion','park'],poster:['pdf','park'],fx:['case','park'],red:['pdf','aiplayer'],dy:['park','motion'],wx:['atlas','aiplayer'],grade:['case','motion'],release:['park','pdf']};
const formats=[
 ['朋友圈海报','先认出 PDF，再看到另外两种可能','主标题下只留一句使用利益，真实文档窗口占中央，下面并放两种画布。把手机缩略图遮到只剩上半部，还能认出这是 PDF 产品吗？','把一页批注，变成下一次汇报的起点。'],
 ['30 秒竖片','换界面，不换资料','0–4 秒提出“看完，重点散在哪里”。4–11 秒标记一句原文，11–18 秒展开关联，18–26 秒在研究板整理，26–30 秒回看结果。每次切换让原句留在视线附近。','三屏沿用同一句引文。真正需要手动搬运的步骤，镜头里也保留。'],
 ['产品官网','把下一步放在用户做决定的位置','首屏说明适用人群和系统。中段用竖片演示一条完整路径。功能页回答联网与保存，下载处说明具体版本和安装条件。','在 Mac 上阅读、批注和整理资料。先看 30 秒演示，再选适合的版本。']
];
const edits=[
 ['第一次看园区','FPV R5','30.73 秒','先认识空间','跟一条路线经过建筑，在鸟瞰停下来。看完请对方指出入口和终点。如果只记得飞得快，就减少一次转向。','不要用飞行镜头证明系统可以被操作。'],
 ['听产品介绍','产品片 V3.5.5','35.83 秒','先记住价值','保留一秒开场，再让每个动作对应一句价值。讲到“定位”时画面应到达目标，而非还在园区外绕行。','这一版的 4K 容器不能证明开场图为原生 4K。'],
 ['准备上手','网页实录 V1.4.12','36 秒','先验证操作','保留扫描、聚焦、分层、剖切的触发和反馈。停在展开结果，再接可交互的项目入口。','静音实录演示的是当时的网站，不能推出现场实时接入状态。']
];
const moves=[
 ['门洞','seu-02',98,'四牌楼南门','让左右门框同时退出画面。穿门时压住俯仰，过门后再抬向远处目标。','过门瞬间是否先丢失一侧门柱？'],
 ['湖岸','seu-03',136,'九龙湖图书馆','先让水岸引向建筑，沿弧线逐步收小绕行半径，到入口前减小转向，给题匾近景留接点。','结束前入口是否还在横向滑走？'],
 ['柱廊','seu-08',71,'孟芳图书馆','平行柱列匀速侧移，远景目标只走一小段。留出前景柱子经过的节奏，最后一根柱子离开主体后再切。','柱子离开时，远处主体是否仍在原处？']
];
const entryLinks=d=>'<div class="refs">'+d.links.map(([t,url])=>ext(url.startsWith('https://')?url:baseURL+url,t)).join('')+'</div>';
let primary=0,trial=4;
function setLab(n){primary=n;showLab()}

function baseline(n){trial=Number(n);showLab();$('#trial')?.focus({preventScroll:true})}
function exercise(d){
 primary=0;trial=4;
 return (d.id==='aiplayer'?'<h2>换一个片源，4K 档会怎样？</h2>':'')+'<figure id="lab" class="demo" data-id="'+d.id+'"></figure>'+entryLinks(d)+(d.id==='atlas'?'<figure>'+originalImage(...previews.atlas,baseURL+'shanghai-housing-atlas/')+cap('原站截图 · 石门二路 R5。点击进入总图，逐轮查看楼位和日照。')+'</figure>':'')
}
function showLab(){
 let el=$('#lab'),id=el.dataset.id,i=primary,html='';
 const pick=rows=>tab(rows.map(t=>t[0]),i,'setLab');
 const output=(title,desc)=>'<div class="interpret"><b>'+title+'</b><p>'+desc+'</p></div>';
 if(id==='pdf'){
  let [,t,p,copyline]=formats[i];
  html=pick(formats)+pdfView(i)+output((i===1?'改剪建议 · ':'')+t,p)+'<blockquote>'+copyline+'</blockquote>'+cbtn('formats['+i+'][3]','复制改写示例')
 }else if(id==='park'){
  const [,t,s,z,a,b]=edits[i];
  html=pick(edits)+originalVideo(parkFilms[i],t,'data-human-only')+cap(t+'　·　'+s+'　·　'+ext(parkFilms[i],'打开原片'))+output(z,a)+cap(b)+'<details class="byline"><summary>非商业人工观看 · 作品与配乐署名</summary>'+cap(parkCredit())+'</details>'
 }else if(id==='aiplayer'){
  const tests=[['高清横屏',1920,1080],['超高清横屏',3840,2160],['竖屏',1080,1920],['宽银幕',5120,2160]];
  let [,w,h]=tests[i],bw=Math.min(w,3840),bh=h*bw/w;
  html=pick(tests)+'<div class="ratio"><div style="width:'+bw/43+'%;aspect-ratio:'+bw+'/'+bh+'">'+bw+' × '+bh+'</div></div>'+output('同选 4K 档，输入 '+w+' × '+h,'按最高宽度 3840、保留比例和不放大低分辨率输入推算，结果为 '+bw+' × '+bh+'。'+(w<3840?'原片宽度小于上限，不能凭档位增加原始细节。':'画面高度取决于原片长宽比。'))+cap('尺寸推算示意，未运行导出。采样帧率、色彩和实际编码仍需另验。')
 }else if(id==='motion'){
  let [,name,count,place,dir,check]=moves[i];
  html=pick(moves)+clip(name,name)+cap(place+'　·　原创机位模拟　/　'+count+' 帧　/　24 fps　/　'+(count/24).toFixed(2)+' 秒')+output('给摄影机的指令',dir)+'<blockquote>回看时问一句　'+check+'</blockquote>'+cbtn('moves['+i+'][4]','复制机位指令')
 }else if(id==='atlas'){
  let v=metrics[i][trial],w=metrics[i][5],name=['石门二路','曹家渡'][i];
  let line=name+'样本内推演中，R5 相比 R'+trial+'，南墙连续日照达到一小时的采样点占比从 '+v[1].toFixed(1)+'% 变为 '+w[1].toFixed(1)+'%，同号基底重合率从 '+v[0].toFixed(1)+'% 变为 '+w[0].toFixed(1)+'%。';
  html=tab(['石门二路','曹家渡'],i,'setLab')+'<label class="trial">与 R5 比较<select id="trial" onchange="baseline(this.value)">'+['现有强排','自动分组','形态优先','环境折中','自动复排'].map((s,k)=>'<option value="'+k+'" '+(trial===k?'selected':'')+'>R'+k+'　'+s+'</option>').join('')+'</select></label><table><thead><tr><th>采样指标</th><th>R'+trial+'</th><th>R5</th><th>变化¹</th></tr></thead><tbody>'+['同号基底重合','南墙日照 ≥ 1 h','场地日照 ≥ 1 h','弱风点'].map((x,k)=>'<tr><td>'+x+'</td><td>'+v[k].toFixed(1)+'%</td><td>'+w[k].toFixed(1)+'%</td><th>'+(w[k]>v[k]?'+':'')+(w[k]-v[k]).toFixed(1)+'</th></tr>').join('')+'</tbody></table>'+cap('¹ 单位为百分点，先按原值相减再取一位小数。弱风点占比越低，弱风区域越少。')+'<blockquote id="sentence">'+line+'</blockquote>'+cbtn("document.getElementById('sentence').textContent",'复制图注')
 }
 el.innerHTML=html
}
function guide(id){
 let d=studies.find(x=>x.id===id),other=d?.near||further[id];
 if(!other)return '';
 return '<h2>'+(d?'换个问题继续看':'相关案例')+'</h2><div class="routes">'+other.map(k=>{let x=all.find(o=>o.id===k);return '<a href="#'+k+'"><b>'+x.cat+'</b><span>'+(x.line||x.title)+'</span>'+icon('right')+'</a>'}).join('')+'</div>'
}
function openBook(n){
 slide=(n+studies.length)%studies.length;
 let d=studies[slide],el=$('#hero');
 el.className='hero issue issue-'+d.id;
 el.style.setProperty('--base',d.color);el.style.setProperty('--accent',d.accent);
 el.innerHTML=artwork(d,true)+'<div class="copy">'+label(d.tag,'CASE　/　0'+(slide+1))+'<h1>'+d.cat+'</h1><p>'+d.line+'</p><div class="actions"><a class="pill" href="#'+d.id+'">'+d.demo+icon('right')+'</a>'+(d.id==='case'?'<button onclick="play()">'+icon('play')+'播放 23 秒</button>':d.id==='pdf'?'<button onclick="playPdf()">'+icon('play')+'播放原片</button>':ext(d.id==='park'?parkSite:baseURL+d.links[0][1],d.id==='park'?'进入园区':'查看原作'))+'</div></div><div class="controls"><button class="round" aria-label="上一案例" onclick="openBook(slide-1)">'+icon('left')+'</button><button class="round" aria-label="下一案例" onclick="openBook(slide+1)">'+icon('right')+'</button></div>';
 $('#shelf').innerHTML=studies.map((a,j)=>'<button aria-pressed="'+(slide===j)+'" class="'+(slide===j?'chosen':'')+'" onclick="openBook('+j+')"><small>0'+(j+1)+'</small>'+a.cat+'</button>').join('');
 let strip=$('#shelf'),act=strip.querySelector('.chosen');strip.scrollLeft=act.offsetLeft-(strip.clientWidth-act.offsetWidth)/2
}
function caseTile(d){return '<article class="tile"><a href="#'+d.id+'"><div class="cover study" style="--base:'+d.color+'">'+artwork(d)+'<span class="badge">'+d.tag+'</span></div><div><h3>'+d.cat+'</h3><p>'+d.dek+'</p><span class="tag">'+d.demo+icon('right')+'</span></div></a>'+mark(d)+'</article>'}
function gallery(){
 main.innerHTML='<section class="showroom">'+label('案例复盘','NANKONG　/　FIELD NOTES')+'<h1>下一次宣传，先解决哪个问题？</h1><div class="grid">'+studies.map(caseTile).join('')+'</div></section>'
}
// 复用案例的判断方法，不把旧项目的事实和许可带到新项目。
const transfer={
 pdf:['三种媒介共用一个故事','选一份允许展示的资料，跟踪它从进入、处理到最终结果的全过程。给出一张海报的主次顺序、一条 30 秒竖片的逐秒脚本和网站首屏到行动入口的阅读路径。标出三处必须出现同一份资料的位置。手动转移与自动同步要分清。'],
 case:['看清内外关系','给同一处空间做两版等时长分镜。一版切近景，一版保持参照物连续可见。指出哪一个动作被剪掉、哪一处遮挡让观众迷路。指定两个可复核的相邻帧和一个静音复述问题。'],
 park:['选对宣传片类型','为第一次到访者、决策者和上手操作者分别安排第一镜和最后一镜。只选择最符合本次受众的一版详写。列明哪些动作必须连续保留、哪些等待可省略，并把录制版本与展示用途对应。'],
 aiplayer:['核验功能承诺','把主标题里的每项承诺拆开。分别列出设置页、操作录像、实测输出能够证明的范围，为证据不足的承诺写出更准确的标题与图注。给出最值得补拍的一镜。'],
 motion:['将氛围要求写成机位指令','按入口、线性空间或开阔场景选择一条路径。写清前景运动、固定参照、转向时刻和收尾构图。给出起中止三帧的验收动作与实模净空检查项。'],
 atlas:['用可比较的数字写技术推文','选择能回答当前问题的基线，另用一个基线检验结论会不会逆转。列出分母、统计条件、改善量和至少一项代价。给出一则可核验的标题、一段摘要、一张双指标对照表和注明适用范围的图注。']
};
function reuse(d){
 return '<section class="reuse"><h2>用到我的项目</h2><p>填写项目和受众，生成可复制的工作简报。内容仅留在这一页。</p><div><label>项目<input placeholder="例如，园区能源管理平台" maxlength="90" oninput="brief()"></label><label>受众<input placeholder="例如，首次到访的业主" maxlength="90" oninput="brief()"></label></div><blockquote id="brief"></blockquote>'+cbtn("document.getElementById('brief').textContent",'复制项目简报')+'</section>'
}
function brief(){
 let [project,reader]=document.querySelectorAll('.reuse input'),d=all.find(o=>o.id===go()),[title,body]=transfer[d.id];
 $('#brief').textContent='为「'+(project.value.trim()||'待填写项目')+'」准备宣传材料，面向'+(reader.value.trim()||'待填写受众')+'。目标是'+title+'。\n'+body+'\n可参考 '+d.skills.slice(0,3).map(i=>'$'+S[i][0]).join('、')+'。只使用本项目有依据的资料。缺证处列出待补素材，先交本机预览。'
}
