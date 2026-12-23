'use strict';
const $=s=>document.querySelector(s);
const groupFold=new Map();let personOn=false,personSeg=null,personBusy=false,personLast=0;let quality=1,srcDims=[1920,1080];const QUALITIES=[[540,.5],[720,2/3],[1080,1],[1440,4/3],[2160,2]];let scrubbing=false,scrubResume=false;
const groups={
 bend:[['Resonant bend','Tune into edges. Push the gain until the picture rings.',[
 ['frequency','Frequency',.25,2,.001,1.02,'× carrier'],['resonance','Resonance',0,1,.001,.66,''],['drive','Drive',0,12,.01,2.8,''],['secondary','Second band',0,1,.001,.25,''],['fold','Signal fold',0,1,.001,.3,'']]],
 ['Relief','Lose the slow brightness and keep the edges: flat areas go grey, outlines emboss.',[['relief','Relief',0,1,.001,0,''],['flatten','Flatten to grey',0,1,.001,.65,''],['reliefGain','Edge gain',.5,8,.01,3,''],['droop','Droop length',0,1,.001,.45,''],['streak','Line streaks',0,2,.01,0,'']]],
 ['Self-oscillation','The bent sharpness circuit breaks into oscillation near the colour carrier (set by Frequency above). At 1.00 it tints, a little off it makes colour bars, and brightness pulls its colours round the picture.',[['selfOsc','Oscillation',0,1,.001,0,''],['selfStep','Line step',0,1,.001,.5,''],['selfFM','Picture pulls colour',0,1,.001,.4,''],['selfLo','Only above brightness',0,1,.001,0,''],['selfHi','Only below brightness',0,1,.001,1,'']]],
 ['Voltage window','Choose which signal levels enter the bend.',[['threshold','Lower threshold',-.5,1.2,.01,-.1,'V'],['windowWidth','Window width',.1,2,.01,1.5,'V']]],
 ['Signal memory','A delayed waveform from the previous frame.',[['feedback','Feedback',0,.9,.001,.15,''],['delay','Sample offset',-80,80,.1,7,'px']]]],
 sync:[['Dirty mixer','Sum two signals with independent timing.',[['mixB','Interferer level',0,1,.001,0,''],['mixDrift','Interferer drift',-3,3,.01,.6,'']]],
 ['Receiver lock','Release the lock and let damaged sync move the raster.',[['safety','Protect sync',0,1,.001,1,''],['lock','Hard lock',0,1,.001,1,''],['drift','Receiver drift',0,3,.01,.3,'']]],
 ['Analog signal','Imperfections of real video gear. They are in the signal itself, so the receiver blurs and colours them.',[['snow','Noise',0,1,.001,0,''],['hum','Hum bar',0,1,.001,0,''],['ring','Ringing',0,1,.001,0,''],['ghost','Ghost',0,1,.001,0,''],['cdelay','Chroma delay',0,1,.001,0,''],['lineJit','Line jitter',0,1,.001,0,''],['tape','Tape',0,1,.001,0,'']]],
 ['Time base','Bend individual lines or roll the whole field.',[['tear','Line bending',0,2,.001,0,''],['roll','Vertical roll',-1,1,.001,0,'']]]],
 output:[['Crystal display','Sharpen the picture. RGB mask size and strength are on the tube tab.',[['sharpness','Edge sharpness',0,2,.01,.65,''],['detail','Source detail',0,2,.01,.8,'']]],
 ['Oscillator','A wave locked to the screen, written into the video signal. The picture bends its lines.',[['oscAmt','Oscillator',0,1,.001,0,''],['oscLines','Lines',4,260,1,55,''],['oscSlant','Slant',-1,1,.001,.12,''],['oscWave','Wave',0,1,.001,.4,''],['oscBend','Picture bends lines',0,1,.001,.5,''],['oscHard','Hard edges',0,1,.001,.3,''],['oscSolo','Lines only',0,1,.001,0,''],['oscDrift','Roll',-1,1,.001,.05,'']]],
 ['Screen','Brightness becomes a pattern before the signal is made: scattered dots that crowd together where the picture is bright, or groups of vertical lines.',[['dith','Screen',0,1,.001,0,''],['dithSize','Cell size',.3,12,.05,1,'px'],['dithMode','Pattern: 0 dots · 1 lines',0,1,1,0,'']]],
 ['Hue from brightness','The analogue colouriser: brightness turns the colour phase, so hue sweeps smoothly from dark to bright.',[['hueAmt','Amount',0,1,.001,0,''],['hueSpread','Hue range',.1,8,.001,1.2,''],['hueTop','Only below brightness',0,1,.001,1,''],['huePhase','Hue start',0,1,.001,0,'']]],
 ['Video synth','A scan processor and a colouriser, as on analogue video synthesisers.',[['scanDisp','Scan displacement',0,1,.001,0,''],['scanCount','Scan lines',40,300,1,110,''],['colorize','Colouriser',0,1,.001,0,''],['colorBands','Colour bands',2,12,1,6,''],['colorShift','Colour shift',0,1,.001,.55,'']]],
 ['Frame feedback','Recirculate the decoded picture through a transform.',[['frameFeedback','Return',0,.95,.001,0,''],['zoom','Zoom',-1,1,.001,.3,''],['rotation','Rotation',-1,1,.001,.2,'']]],
 ['Picture','Grade before encoding and after decoding.',[['sourceGain','Input gain',.2,2,.01,1,''],['tint','Colour phase',-3.14,3.14,.01,0,'rad'],['saturation','Chroma',0,3,.01,1.2,''],['comb','Colour cleanup (comb filter)',0,1,.001,0,''],['contrast','Contrast',.5,2,.01,1,'']]],
 ['Final stage','Keep the screen texture as subtle as you like.',[['scanlines','Scanlines',0,1,.01,.06,''],['wet','Dry / wet',0,1,.001,1,'']]]],
 tube:[['Carrier texture','Let the colour carrier show as a dot pattern, and let it wander.',[['leak','Carrier texture',0,2,.01,0,''],['weave','Weave',0,1,.001,0,''],['crawl','Crawl (the pattern creeps and shimmers)',0,1,.001,.3,''],['disorder','Disorder',0,1,.001,.8,''],['carrierScale','Carrier size',1,5,.01,1,'×'],['smear','Chroma smear',0,1,.001,0,'']]],
 ['Tube','How the screen makes light. Pick a set above, then adjust.',[['crt','Cathode-ray tube',0,1,1,0,''],['mask','Mask: 0 none · 1 stripes · 2 slots · 3 dots',0,3,1,1,''],['pixelSize','Mask pitch',3,24,.25,6,'px'],['phosphor','Mask strength',0,1,.01,.25,''],['beam','Scanline beam',0,1,.001,.7,''],['lines','Visible lines',180,576,1,288,''],['picture','Picture (contrast)',.6,2.5,.01,1.2,''],['black','Black level cut',0,.4,.001,.07,''],['focus','Focus',0,1,.001,.6,''],['vivid','Phosphor colour',0,1,.001,.6,''],['cool','White point 6500K → 9300K',0,1,.001,0,''],['mono','Monochrome tube',0,1,1,0,''],['monoTint','Mono phosphor: 0 white · 1 green · 2 amber · 3 ice blue',0,3,1,0,''],['persist','Phosphor persistence',0,.95,.001,0,''],['converge','Convergence error',0,1,.001,0,'']]],
 ['Glass','The faceplate in front of the phosphor.',[['shape','Screen shape 16:9 → 4:3',0,1,1,0,''],['curve','Screen curve',0,1,.001,0,''],['cylinder','Cylindrical tube',0,1,1,0,''],['bloom','Glow',0,1,.001,0,''],['halation','Halation',0,1,.001,.4,''],['glass','Glass reflection',0,1,.001,.4,''],['vignette','Dark corners',0,1,.001,0,''],['grille','Flat stripe mask (tube off)',0,1,.001,0,'']]]]
 ,mask:[['Key from the picture','Select by brightness, by colour, or just the drawn lines (the outlines in a cartoon). It follows moving video.',[['keyMode','Key: 0 off · 1 brightness · 2 colour · 3 lines · 4 shadows',0,4,1,0,''],['keyLow','Brightness from',0,1,.001,.5,''],['keyHigh','Brightness to',0,1,.001,1,''],['keyTol','Colour tolerance',0,1,.001,.18,''],['keySoft','Edge softness',0,.5,.001,.06,''],['lineWidth','Lines: widest line',1,24,.1,10,'px'],['lineSens','Lines: sensitivity',0,1,.001,.8,'']]],
 ['Light and shadow','Key 4. Place a light: the effect lands where its shadows fall. Invert puts it on the lit side.',[['lightMode','Light: 0 far away · 1 lamp · 2 follows the pointer · 3 follows the brightest point',0,3,1,0,''],['lightAngle','Far light: direction',0,360,1,135,'°'],['lightX','Lamp: across',-.5,1.5,.001,.3,''],['lightY','Lamp: down',-.5,1.5,.001,.25,''],['lightHeight','Light height',5,85,1,30,'°'],['lightSpin','Light orbit',-2,2,.01,0,''],['lightSource','Shape from: 0 brightness · 1 the subject as a cut-out · 2 real depth',0,2,1,0,''],['lightDepth','Relief depth',0,1,.001,.5,''],['lightReach','Shadow length',0,1,.001,.4,''],['lightDetail','Shape size',0,1,.001,.5,''],['lightEdge','Shadow edge only: width',0,30,.1,0,'px'],['lightShow','Show the light',0,1,.001,0,'']]],
 ['Cloak','Fill the selection with the picture beside it, so the subject vanishes into its background.',[['cloak','Cloak',0,1,.001,0,''],['cloakMode','Fill: 0 background · 1 shifted copy',0,1,1,0,''],['cloakX','Fill offset across',-.5,.5,.001,0,''],['cloakY','Fill offset up / down',-.5,.5,.001,0,'']]],
 ['Selection','How clicked areas are found and blended.',[['wandTol','Wand tolerance',0,1,.001,.14,''],['maskFeather','Feather',0,30,.5,3,'px'],['maskInvert','Invert selection',0,1,1,0,''],['trackFollow','Follow in video',0,1,1,1,''],['trackReach','Follow reach',0,1,.001,.35,'']]]],
 parts:[['Split','How the picture is divided.',[['partSpread','Keep parts together',0,3,.01,.2,'']]]],
 hidden:[['','',[['keyR','',0,1,.001,1,''],['keyG','',0,1,.001,0,''],['keyB','',0,1,.001,0,'']]]]
};
const maskKeys=['cloak','cloakMode','cloakX','cloakY','keyMode','keyLow','keyHigh','keyTol','keySoft','lineWidth','lineSens','lightAngle','lightHeight','lightDepth','lightReach','lightSpin','lightDetail','lightMode','lightX','lightY','lightSource','lightEdge','lightShow','wandTol','maskFeather','maskInvert','trackFollow','trackReach','keyR','keyG','keyB'];
// Tube types. Mask pitch follows published figures where they exist: a 20-inch PVM (0.25 to 0.31 mm stripe pitch, 800 TV lines) has
// roughly 415 to 515 RGB triads across the screen, which is about 3 px per triad on the 1440 px wide 4:3 picture; consumer sets
// resolve around 300 TV lines, so their triads are nearly twice as wide. The rest is the general character of each kind of set.
const tubes=[
 ['Sony PVM','Studio Trinitron: fine stripes, sharp beam, neutral white.',{crt:1,picture:1.15,black:.06,mask:1,pixelSize:3,phosphor:.6,beam:.85,lines:288,focus:.85,vivid:.55,cool:.12,mono:0,cylinder:1,bloom:.25,halation:.25,glass:.3,vignette:.25}],
 ['Trinitron TV','Living-room Trinitron: coarser stripes, cooler and more saturated, more glow.',{crt:1,picture:1.25,black:.08,mask:1,pixelSize:5,phosphor:.65,beam:.7,lines:288,focus:.6,vivid:.8,cool:.75,mono:0,cylinder:1,bloom:.45,halation:.5,glass:.5,vignette:.4}],
 ['Slot-mask TV','Typical consumer set: staggered slots, softer beam, bulging glass.',{crt:1,picture:1.2,black:.08,mask:2,pixelSize:5.5,phosphor:.65,beam:.6,lines:288,focus:.45,vivid:.6,cool:.6,mono:0,cylinder:0,bloom:.5,halation:.6,glass:.6,vignette:.55}],
 ['Dot-mask set','Older shadow-mask tube: round phosphor dots, soft and very curved.',{crt:1,picture:1.15,black:.06,mask:3,pixelSize:5,phosphor:.7,beam:.5,lines:288,focus:.5,vivid:.5,cool:.4,mono:0,cylinder:0,bloom:.5,halation:.55,glass:.65,vignette:.6}],
 ['Mono monitor','Black-and-white monitor: no mask, crisp lines, cool white phosphor.',{crt:1,picture:1.25,black:.08,mask:0,phosphor:0,beam:.85,lines:288,focus:.75,vivid:0,cool:.3,mono:1,cylinder:0,bloom:.4,halation:.7,glass:.5,vignette:.5}],
 ['Broadcast monitor','Sony BVM style: the finest stripes, sharpest beam and flattest glass, studio white.',{crt:1,picture:1.15,black:.06,mask:1,pixelSize:3,phosphor:.45,beam:.9,lines:288,focus:.95,vivid:.5,cool:0,mono:0,cylinder:1,bloom:.15,halation:.15,glass:.2,vignette:.15,converge:0,persist:0}],
 ['Arcade monitor','Low-resolution game monitor: big dot triads, bold scanlines, bright and curved.',{crt:1,picture:1.4,black:.1,mask:3,pixelSize:7,phosphor:.75,beam:1,lines:240,focus:.55,vivid:.9,cool:.3,mono:0,cylinder:0,bloom:.6,halation:.5,glass:.5,vignette:.45,converge:.15,persist:0}],
 ['Projection TV','Rear projection: three tubes that never quite line up, no mask, soft and glowing.',{crt:1,picture:1.3,black:.1,mask:0,phosphor:0,beam:.45,lines:288,focus:.35,vivid:.7,cool:.5,mono:0,cylinder:0,bloom:.85,halation:.8,glass:.2,vignette:.6,converge:.8,persist:0}],
 ['Portable B&W','Small portable black-and-white set: soft, very curved, blue-white.',{crt:1,picture:1.35,black:.12,mask:0,phosphor:0,beam:.75,lines:240,focus:.4,vivid:0,cool:.4,mono:1,monoTint:0,cylinder:0,bloom:.5,halation:.6,glass:.7,vignette:.7,converge:0,persist:.15}],
 ['Green terminal','Green-phosphor (P1) terminal or scope: green light that lingers.',{crt:1,picture:1.5,black:.12,mask:0,phosphor:0,beam:.85,lines:288,focus:.8,vivid:0,cool:0,mono:1,monoTint:1,cylinder:0,bloom:.6,halation:.5,glass:.3,vignette:.4,converge:0,persist:.6}],
 ['Amber terminal','Amber-phosphor (P3) monitor: warm orange light with a slight afterglow.',{crt:1,picture:1.45,black:.12,mask:0,phosphor:0,beam:.85,lines:288,focus:.8,vivid:0,cool:0,mono:1,monoTint:2,cylinder:0,bloom:.5,halation:.45,glass:.3,vignette:.4,converge:0,persist:.35}]
];
const definitions=Object.values(groups).flatMap(gs=>gs.flatMap(g=>g[2]));
const defaults=Object.fromEntries(definitions.map(d=>[d[0],d[5]]));
// None: every setting a tube type touches goes back to its default, so the picture is exactly as before a tube was chosen.
tubes.push(['None','No tube: back to the plain picture.',Object.fromEntries([...new Set(tubes.flatMap(t=>Object.keys(t[2])))].map(k=>[k,defaults[k]]))]);
let state={...defaults,bypass:0},tab='output',running=true,simTime=0,sourceA=null,sourceB=null,sourceAURL=null,sourceBURL=null;
let engine,recorder=null,recordStream=null,recordStart=0,toastTimer,takes=0;
const patches=[
 {name:'Relief tube',tone:'#7fd7e9',values:{relief:1,flatten:1,reliefGain:6,droop:.45,streak:.3,frequency:.42,resonance:.55,drive:.3,secondary:.2,fold:0,feedback:0,leak:.6,weave:.8,carrierScale:3,smear:.35,saturation:1.7,contrast:1.25,detail:0,sharpness:1,scanlines:0,crt:1,picture:1.25,black:.08,mask:1,pixelSize:5,phosphor:.65,beam:.7,lines:288,focus:.6,vivid:.8,cool:.75,cylinder:1,bloom:.45,halation:.5,glass:.5,vignette:.4}},
 {name:'Clean emboss',tone:'#e4e4e1',values:{comb:1,relief:1,flatten:.9,reliefGain:6.5,droop:.5,streak:.25,frequency:.5,resonance:.5,drive:.2,secondary:0,fold:0,feedback:0,leak:0,weave:0,smear:.15,saturation:1.6,contrast:1.45,detail:0,sharpness:1.1,scanlines:0,crt:1,picture:1.4,black:.14,mask:1,pixelSize:3,phosphor:.3,beam:.75,lines:288,focus:.8,vivid:.7,cool:.35,cylinder:1,bloom:.35,halation:.2,glass:.15,vignette:.3}},
 {name:'Silver emboss',tone:'#e4e4e1',values:{relief:1,flatten:.85,reliefGain:8,droop:.55,streak:.5,frequency:.5,resonance:.7,drive:.5,secondary:.3,fold:0,feedback:0,leak:.5,weave:.6,carrierScale:2.6,smear:.5,saturation:2.3,contrast:1.5,detail:0,sharpness:1.2,scanlines:0,crt:1,picture:1.15,black:.06,mask:1,pixelSize:3,phosphor:.6,beam:.85,lines:288,focus:.85,vivid:.55,cool:.12,cylinder:1,bloom:.25,halation:.25,glass:.3,vignette:.25}},
 {name:'Blue bend',tone:'#3a7bff',values:{tear:0,roll:0,drift:0,leak:0,weave:0,smear:0,streak:0,resonance:.4,secondary:0,fold:0,feedback:0,detail:0,sharpness:.5,scanlines:0,comb:0,frequency:1.03,drive:.25,relief:.9,flatten:.55,reliefGain:6,droop:.45,selfOsc:.11,selfStep:.5,selfFM:.1,hueAmt:.85,hueSpread:.06,huePhase:.47,snow:.12,ring:.3,lineJit:.15,saturation:1.5,tint:0,contrast:1.2,crt:1,mask:1,pixelSize:3.5,phosphor:.5,beam:.7,lines:288,focus:.8,picture:1.45,black:.08,vivid:.75,cool:1,mono:0,cylinder:1,bloom:.25,halation:.25,glass:.15,vignette:.2}},
 {name:'Contour wire',tone:'#3a7bff',values:{tear:0,roll:0,drift:0,leak:0,weave:0,smear:0,streak:0,resonance:.4,secondary:0,fold:0,feedback:0,detail:0,sharpness:.5,scanlines:0,comb:1,frequency:.6,drive:.1,oscAmt:1,oscSolo:1,oscLines:260,oscSlant:-.58,oscWave:0,oscBend:.5,oscHard:.8,oscDrift:1,hueAmt:1,hueSpread:.03,huePhase:.5,saturation:1.6,contrast:1.2,crt:1,mask:0,pixelSize:3.5,phosphor:0,beam:0,lines:288,focus:.8,picture:1.6,black:.14,vivid:.75,cool:.3,mono:0,cylinder:1,bloom:.9,halation:.8,glass:.15,vignette:.2}},
 {name:'Star dust',tone:'#39d7ff',values:{tear:0,roll:0,drift:0,leak:0,weave:0,smear:0,resonance:.4,secondary:0,fold:0,feedback:0,detail:0,sharpness:.5,scanlines:0,streak:0,comb:1,frequency:.6,drive:.1,dith:1,dithSize:1,dithMode:0,hueAmt:1,hueSpread:.1,huePhase:.46,saturation:1.6,contrast:1.2,crt:1,mask:0,pixelSize:3.5,phosphor:0,beam:0,lines:288,focus:.8,picture:1.9,black:.08,vivid:.75,cool:.3,mono:0,cylinder:1,bloom:1,halation:.8,glass:.15,vignette:.2}},
 {name:'Chrome',tone:'#e4e4e1',values:{comb:1,relief:1,flatten:.55,reliefGain:7.5,droop:.5,streak:.2,frequency:.5,resonance:.5,drive:.2,secondary:0,fold:0,feedback:0,tear:0,leak:0,smear:0,saturation:0,contrast:1.5,detail:0,sharpness:1.2,scanlines:0,crt:1,picture:1.6,black:.16,mask:0,phosphor:0,beam:.8,lines:288,focus:.8,vivid:0,cool:.3,mono:1,bloom:.5,halation:.5,glass:.2,vignette:.35}},
 {name:'Oil slick',tone:'#b36bff',values:{tear:0,roll:0,drift:0,leak:0,weave:0,smear:0,streak:0,resonance:.4,secondary:0,fold:0,feedback:0,detail:0,sharpness:.5,scanlines:0,comb:0,frequency:1.004,drive:.15,selfOsc:.28,selfStep:.5,selfFM:1,selfLo:.15,selfHi:.8,snow:.1,ring:.2,lineJit:.1,saturation:1.5,contrast:1.05,crt:1,mask:1,pixelSize:3.5,phosphor:.5,beam:.7,lines:288,focus:.8,picture:1.3,black:.08,vivid:.75,cool:.3,mono:0,cylinder:1,bloom:.25,halation:.25,glass:.15,vignette:.2}},
 {name:'Clean tube',tone:'#39ff88',values:{comb:1,relief:0,frequency:.6,resonance:.4,drive:.35,secondary:0,fold:0,feedback:0,leak:0,weave:0,smear:0,streak:0,saturation:1.45,contrast:1.1,detail:.6,sharpness:.8,scanlines:0,crt:1,picture:1.35,black:.12,mask:1,pixelSize:3,phosphor:.3,beam:.75,lines:288,focus:.85,vivid:.75,cool:.2,cylinder:1,bloom:.3,halation:.2,glass:.15,vignette:.25}},
 {name:'Line loom',tone:'#ff4fd8',values:{tear:0,roll:0,drift:0,leak:0,weave:0,smear:0,streak:0,frequency:.6,resonance:.4,drive:.2,secondary:0,fold:0,feedback:0,detail:0,sharpness:.5,scanlines:0,comb:0,oscAmt:.49,oscLines:101,oscSlant:.14,oscWave:.55,oscBend:.7,oscHard:.6,oscDrift:.06,snow:.22,ring:.45,cdelay:.15,lineJit:.25,saturation:2.1,contrast:1.2,crt:1,mask:1,pixelSize:3.5,phosphor:.5,beam:.7,lines:288,focus:.8,picture:1.3,black:.08,vivid:.75,cool:.3,mono:0,cylinder:1,bloom:.25,halation:.25,glass:.15,vignette:.2}},
 {name:'Acid plate',tone:'#39ff88',values:{tear:0,roll:0,drift:0,leak:0,weave:0,smear:0,resonance:.4,secondary:0,fold:0,feedback:0,detail:0,sharpness:.5,scanlines:0,streak:1.2,comb:1,frequency:.6,drive:8,relief:.5,flatten:.2,reliefGain:5,droop:.4,hueAmt:1,hueSpread:.9,huePhase:.15,ring:.3,saturation:2,contrast:1.6,crt:1,mask:1,pixelSize:3.5,phosphor:.5,beam:.7,lines:288,focus:.8,picture:1.3,black:.08,vivid:.75,cool:.3,mono:0,cylinder:1,bloom:.25,halation:.25,glass:.15,vignette:.2}},
 {name:'Herringbone',tone:'#fba0dc',values:{relief:.8,flatten:1,reliefGain:3,droop:.35,streak:.2,frequency:1,resonance:.8,drive:.4,secondary:.1,fold:0,feedback:0,leak:1.8,weave:1,carrierScale:3.6,smear:.25,saturation:1.4,contrast:1.3,detail:0,sharpness:.8,scanlines:0,crt:1,picture:1.2,black:.08,mask:2,pixelSize:5.5,phosphor:.65,beam:.6,lines:288,focus:.45,vivid:.6,cool:.6,cylinder:0,bloom:.5,halation:.6,glass:.6,vignette:.55}},
 {name:'Etch',tone:'#e4e4e1',values:{frequency:0.541,resonance:0.459,drive:3.41,secondary:0,fold:0.139,relief:0.637,flatten:0.529,reliefGain:5.88,droop:0.624,streak:0.15,selfOsc:0,selfStep:0.5,selfFM:0.4,selfLo:0,selfHi:1,threshold:-0.1,windowWidth:1.5,feedback:0,delay:7,mixB:0,mixDrift:0.6,safety:1,lock:1,drift:0.18,snow:0,hum:0,ring:0.124,ghost:0,cdelay:0,lineJit:0,tape:0,tear:0,roll:0,sharpness:0.85,detail:0,oscAmt:0,oscLines:70,oscSlant:0.12,oscWave:0.4,oscBend:0.5,oscHard:0.34,oscSolo:0.28700000000000003,oscDrift:-0.036000000000000004,dith:0,dithSize:1.8,dithMode:0,hueAmt:0.023,hueSpread:0.235,hueTop:0.519,huePhase:0.442,scanDisp:1,scanCount:300,colorize:0,colorBands:12,colorShift:0.55,frameFeedback:0,zoom:0.3,rotation:0.2,sourceGain:0.67,tint:-0.79,saturation:1.19,comb:0.675,contrast:1.6600000000000001,scanlines:0,wet:1,leak:0,weave:0,crawl:0.3,disorder:0.8,carrierScale:1,smear:0.088,crt:1,mask:1,pixelSize:3.25,phosphor:0.38,beam:0.729,lines:288,picture:1.36,black:0.115,focus:0.8,vivid:0.721,cool:0.329,mono:0,monoTint:0,persist:0,converge:0,shape:0,curve:0,cylinder:1,bloom:0.309,halation:0.221,glass:0.15,vignette:0.259,grille:0}},
 {name:'Scan processor',tone:'#39ff88',values:{scanDisp:1,scanCount:300,colorize:0,colorBands:6,colorShift:1,comb:1,frequency:.6,resonance:.4,drive:.2,secondary:0,fold:0,feedback:0,tear:0,saturation:.9,contrast:1.2,detail:.5,sharpness:.6,scanlines:0,crt:1,picture:1.45,black:.1,mask:0,phosphor:0,beam:0,focus:.7,vivid:.4,cool:.35,mono:1,bloom:.7,halation:.7,glass:.3,vignette:.3}},
 {name:'Ember',tone:'#ff8a2a',values:{frequency:0.6,resonance:0.4,drive:8,secondary:0,fold:0.338,relief:0.118,flatten:0,reliefGain:5,droop:0.801,streak:0,selfOsc:0,selfStep:0.5,selfFM:0.4,selfLo:0,selfHi:1,threshold:-0.1,windowWidth:1.5,feedback:0,delay:7,mixB:0,mixDrift:0.6,safety:1,lock:1,drift:0,snow:0,hum:0,ring:0.3,ghost:0,cdelay:0,lineJit:0,tape:0,tear:0,roll:0,sharpness:0.5,detail:0,oscAmt:0,oscLines:92,oscSlant:0.12,oscWave:0.4,oscBend:0.5,oscHard:0.398,oscSolo:0.696,oscDrift:-0.158,dith:0,dithSize:3,dithMode:0,hueAmt:1,hueSpread:0.9,hueTop:1,huePhase:0.15,scanDisp:0,scanCount:110,colorize:0,colorBands:6,colorShift:0.55,frameFeedback:0,zoom:0.3,rotation:0.2,sourceGain:0.2,tint:-1.91,saturation:0.6,comb:0.212,contrast:1.97,scanlines:0,wet:1,leak:0,weave:0,disorder:0.8,carrierScale:1,smear:0,crt:1,mask:1,pixelSize:3.5,phosphor:0.5,beam:0.7,lines:288,picture:1.3,black:0.08,focus:0.8,vivid:0.75,cool:0.3,mono:0,monoTint:0,persist:0,converge:0,shape:0,curve:0,cylinder:1,bloom:0.25,halation:0.25,glass:0.15,vignette:0.2,grille:0}},
 {name:'Vanish',tone:'#b36bff',subject:true,values:{cloak:1,cloakMode:0,cloakX:0,cloakY:0,comb:0,frequency:1.1,resonance:.75,drive:1.6,secondary:.4,fold:.15,feedback:.2,delay:9,tear:.35,roll:0,leak:.9,weave:.8,carrierScale:1.6,smear:.5,saturation:2.1,contrast:1.1,detail:0,sharpness:.8,scanlines:0,crt:0}},
 {name:'Colouriser',tone:'#b36bff',values:{colorize:1,colorBands:6,colorShift:.55,frameFeedback:.5,zoom:.55,rotation:.18,comb:1,frequency:.6,resonance:.5,drive:.4,secondary:.1,fold:0,feedback:.1,delay:4,tear:0,saturation:1.3,contrast:1.15,detail:.4,sharpness:.8,scanlines:0,crt:1,picture:1.25,black:.08,mask:1,pixelSize:5,phosphor:.5,beam:.7,lines:288,focus:.6,vivid:.8,cool:.5,cylinder:1,bloom:.5,halation:.5,glass:.4,vignette:.35}},
 {name:'Hot circuit',tone:'#d8f76b',values:{}},
 {name:'Tape ghost',tone:'#7fd7e9',values:{comb:0,frequency:.45,resonance:.75,drive:1.1,secondary:.2,fold:0,feedback:.42,delay:22,tear:0,streak:.6,smear:.85,leak:.25,weave:.5,carrierScale:2,saturation:1.9,tint:.25,contrast:1.15,detail:0,sharpness:.25,scanlines:0,crt:1,picture:1.3,black:.1,mask:2,pixelSize:5.5,phosphor:.55,beam:.6,lines:288,focus:.35,vivid:.7,cool:.55,bloom:.6,halation:.7,glass:.5,vignette:.45}},
 {name:'Green print',tone:'#39ff88',values:{tear:0,roll:0,drift:0,leak:0,weave:0,smear:0,streak:0,resonance:.4,secondary:0,fold:0,feedback:0,detail:0,sharpness:.5,scanlines:0,comb:1,frequency:.6,drive:.2,relief:.3,flatten:0,reliefGain:5,droop:.2,snow:.15,saturation:0,contrast:1.7,crt:1,mask:3,pixelSize:9,phosphor:1,beam:0,lines:288,focus:.8,picture:2.1,black:.3,vivid:.75,cool:.3,mono:1,monoTint:1,cylinder:1,bloom:.7,halation:.25,glass:.15,vignette:.2}},
 {name:'Edge bloom',tone:'#fba0dc',values:{frequency:.64,resonance:.9,drive:5.4,fold:.12,secondary:.1,tint:.8,feedback:.25,delay:14,saturation:1.9}},
 {name:'Tape mono',tone:'#e4e4e1',values:{tear:0,roll:0,drift:0,leak:0,weave:0,smear:0,streak:0,frequency:.6,resonance:.4,drive:.2,secondary:0,fold:0,feedback:0,detail:0,sharpness:.5,scanlines:0,comb:1,tape:.8,lineJit:.6,snow:.3,ring:.5,ghost:.2,hum:.2,relief:.25,flatten:.1,reliefGain:3,droop:.3,saturation:0,contrast:1.25,crt:1,mask:0,pixelSize:3.5,phosphor:0,beam:.7,lines:288,focus:.45,picture:1.3,black:.08,vivid:.75,cool:.3,mono:1,monoTint:0,cylinder:1,bloom:.25,halation:.25,glass:.15,vignette:.2}},
 {name:'Lost lock',tone:'#ff875a',values:{frequency:.75,drive:2.7,resonance:.8,fold:.3,safety:0,lock:0,drift:2.1,tear:.7,mixB:.35,mixDrift:1.1,feedback:.3}},
 {name:'Afterimage',tone:'#7fd7e9',values:{drive:1.2,fold:.12,feedback:.1,frameFeedback:.86,zoom:.75,rotation:.55,saturation:1.6}}
];
// A message may carry a link (a saved take): it then shows as a green link, and stays longer. The take opens in a
// viewer inside the page, never by leaving it: on phones a file opened in the tab leaves no way back to the tool.
const takeFiles=new Map();function takeURL(blob,name){const u=URL.createObjectURL(blob);takeFiles.set(u,{blob,name});return u;}
async function shareTake(url){const t=takeFiles.get(url);if(!t)return;const file=new File([t.blob],t.name,{type:t.blob.type});try{if(navigator.canShare?.({files:[file]}))await navigator.share({files:[file]});else download(t.blob,t.name);}catch(e){if(e?.name!=='AbortError')download(t.blob,t.name);}}
function openViewer(url,kind){$('#viewerSave').onclick=()=>shareTake(url);$('#viewerSave').hidden=!takeFiles.has(url);const d=$('#viewer'),body=$('#viewerBody');const el=document.createElement(kind==='image'?'img':'video');if(kind!=='image'){el.controls=true;el.loop=true;el.playsInline=true;el.setAttribute('playsinline','');el.autoplay=true;el.muted=true;}el.src=url;body.replaceChildren(el);d.showModal();}
function closeViewer(){const d=$('#viewer'),v=d.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load();}$('#viewerBody').replaceChildren();if(d.open)d.close();}
function toast(message,href){if(busyCount)return void(busyAfter=[message,href]);const t=$('#toast'),m=t.querySelector('.msg');if(href){const l=document.createElement('a');l.href=href;l.textContent=message;l.onclick=e=>{e.preventDefault();openViewer(href,/\.png\b/i.test(message)?'image':'video');};m.replaceChildren(l);}else m.textContent=message;t.classList.toggle('linked',!!href);t.classList.remove('loading');t.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('visible'),href?12000:4500);}
// Loading: a message with a turning indicator in the top bar until the work is done. busy() waits one frame so the
// indicator is on screen before any heavy work starts; the returned function ends it.
let busyCount=0,busyAfter='';
async function busy(label){busyCount++;const t=$('#toast');clearTimeout(toastTimer);t.querySelector('.msg').textContent=label;t.classList.add('visible','loading');
 await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,30)));let done=false;
 return ()=>{if(done)return;done=true;busyCount=Math.max(0,busyCount-1);if(busyCount)return;t.classList.remove('loading');const m=busyAfter;busyAfter='';if(m)toast(...m);else t.classList.remove('visible');};}
function valueLabel(d){return state[d[0]].toFixed(d[4]>=.1?1:2)+(d[6]?' '+d[6]:'');}
function renderControls(){const panel=$('#controls');panel.replaceChildren();if(tab==='mask')maskTools(panel);if(tab==='parts')partsTools(panel);
if(tab==='tube'){const qg=document.createElement('section');qg.className='control-group';const qh=document.createElement('h2');qh.className='group-title';qh.textContent='QUALITY';const qt=document.createElement('p');qt.className='group-hint';qt.textContent='How large the picture is rendered and recorded. Smaller runs faster, which helps on phones and with the live cam. Larger gives finer scanlines, carrier detail and mask cells, at about double the work per step.';const qr=document.createElement('div');qr.className='tube-types';{const cur=Math.max(0,QUALITIES.findIndex(x=>x[1]===quality)),lab=document.createElement('label');lab.className='control';const top=document.createElement('div');top.className='control-top';const nm=document.createElement('span');nm.textContent='Render size';const out=document.createElement('output');const r=document.createElement('input');r.type='range';r.min=0;r.max=QUALITIES.length-1;r.step=1;r.value=cur;
 const show=()=>{const [hh,k]=QUALITIES[+r.value],[W,H]=outputFor(srcDims[0],srcDims[1],k);out.textContent=`${hh===2160?'4K':hh+'p'} · ${W} × ${H}`;r.style.setProperty('--pct',(+r.value/(QUALITIES.length-1)*100)+'%');};show();r.oninput=show;r.onchange=()=>setQuality(QUALITIES[+r.value][1]);top.append(nm,out);lab.append(top,r);qr.append(lab);qr.className='';}qg.append(qh,qt,qr);panel.append(qg);const group=document.createElement('section');group.className='control-group';const heading=document.createElement('h2');heading.className='group-title';heading.textContent='TUBE TYPE';const text=document.createElement('p');text.className='group-hint';text.textContent='Choose the set the signal is shown on.';const row=document.createElement('div');row.className='tube-types';for(const [name,hint,values]of tubes){const b=document.createElement('button');b.textContent=name.toLowerCase();b.title=hint;b.className=Object.entries(values).every(([k,v])=>state[k]===v)?'on':'';b.onclick=()=>{Object.assign(state,values);edited();renderControls();};b.oncontextmenu=e=>{e.preventDefault();const load={...defaults,...patches[0].values},back=Object.fromEntries(tubes.flatMap(t=>Object.keys(t[2])).map(k=>[k,load[k]]));if(Object.entries(back).every(([k,v])=>state[k]===v))return;Object.assign(state,back);$('#patchName').textContent='CUSTOM PATCH';document.querySelectorAll('.preset').forEach(x=>x.classList.remove('selected'));renderControls();};row.append(b);}group.append(heading,text,row);panel.append(group);}let first=!['mask','parts','tube'].includes(tab);for(const [title,hint,controls]of groups[tab]){const group=document.createElement('section');group.className='control-group';const heading=document.createElement('h2');heading.className='group-title';heading.textContent=title.toUpperCase();const text=document.createElement('p');text.className='group-hint';text.textContent=hint;group.append(heading,text);foldGroup(group,heading,title,first);first=false;for(const d of controls){const label=document.createElement('label');label.className='control';label.style.display='block';const top=document.createElement('span');top.className='control-top';const name=document.createElement('span');name.textContent=d[1];const output=document.createElement('output');output.textContent=valueLabel(d);const range=document.createElement('input');Object.assign(range,{type:'range',min:d[2],max:d[3],step:d[4],value:state[d[0]],id:d[0]});range.setAttribute('aria-label',d[1]);const paintRange=()=>range.style.setProperty('--pct',((Number(range.value)-d[2])/(d[3]-d[2])*100)+'%');paintRange();range.oninput=()=>{state[d[0]]=Number(range.value);if(d[0]==='maskFeather')maskCommit();else if(d[0]==='keyMode')maskStatus();paintRange();output.textContent=valueLabel(d);edited();};const reset=e=>{e?.preventDefault();state[d[0]]=d[5];range.value=d[5];paintRange();output.textContent=valueLabel(d);};range.ondblclick=reset;range.oncontextmenu=reset;top.append(name,output);label.append(top,range);group.append(label);}panel.append(group);}}
// Each look remembers how it was dialled in for this visit: switching away and back returns to the same settings.
// A fresh visit, or reset, gives the look's own settings again.
const lookEdits=new Map();let currentLook=null;
const freshLook=i=>({...defaults,...Object.fromEntries(maskKeys.map(k=>[k,state[k]])),...patches[i].values,bypass:0});
function markEdited(){document.querySelectorAll('.preset').forEach((b,n)=>{const e=lookEdits.get(n);b.classList.toggle('edited',n===currentLook?Object.keys(defaults).some(k=>state[k]!==freshLook(n)[k]):!!e&&Object.keys(defaults).some(k=>e[k]!==freshLook(n)[k]));});}
function edited(){$('#patchName').textContent=currentLook!=null?patches[currentLook].name.toUpperCase()+' · EDITED':'CUSTOM PATCH';clearTimeout(edited.t);edited.t=setTimeout(markEdited,200);}
const snapKeys=new Set(definitions.filter(d=>d[4]===1&&d[2]-d[1]<=3).map(d=>d[0]));
// Looks are toggled on and off. With one selected it behaves as a normal look; with several, every setting is the
// weighted mix of the selected looks and the blend bar sets the weights. Switches follow the heaviest look.
let sel=[],wts=[];const MAXBLEND=4;let blendMode=false;
// Blend mode is off by default: a click switches to that look alone. With it on, clicks add and remove looks from the mix.
function setBlendMode(on,quiet){blendMode=on;const b=$('#blendMode');b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));if(!on&&sel.length>1){const top=sel[wts.indexOf(Math.max(...wts))];currentLook=null;setPatch(top);}if(on&&!quiet)toast('Blend on: click more looks to mix them in');}
function lookState(i){return lookEdits.has(i)?lookEdits.get(i):freshLook(i);}
function applyBlend(){const S=sel.map(lookState),top=wts.indexOf(Math.max(...wts));
 for(const k of Object.keys(defaults)){if(maskKeys.includes(k)||k==='bypass')continue;if(snapKeys.has(k)){state[k]=S[top][k];continue;}let v=0,ok=true;S.forEach((x,n)=>{if(typeof x[k]!=='number')ok=false;else v+=x[k]*wts[n];});if(!ok)continue;const d=definitions.find(d=>d[0]===k),st=d?d[4]:.001;state[k]=+(Math.round(v/st)*st).toFixed(4);}
 renderBlendBar();renderControls();}
function renderBlendBar(){const bar=$('#blendBar');if(!bar)return;bar.hidden=sel.length<2;if(sel.length<2)return;bar.replaceChildren();
 sel.forEach((i,n)=>{const seg=document.createElement('div');seg.className='seg s'+n%2;seg.style.flex=`${wts[n]} 1 0`;seg.innerHTML=`<span>${patches[i].name.toLowerCase()} ${Math.round(wts[n]*100)}%</span>`;bar.append(seg);
  if(n<sel.length-1){const h=document.createElement('i');h.className='grip';h.onpointerdown=e=>{e.preventDefault();h.setPointerCapture(e.pointerId);const r=bar.getBoundingClientRect(),before=wts.slice(0,n).reduce((a,b)=>a+b,0),pair=wts[n]+wts[n+1];
    h.onpointermove=ev=>{const t=Math.min(pair-.02,Math.max(.02,(ev.clientX-r.left)/r.width-before));wts[n]=t;wts[n+1]=pair-t;const segs=bar.querySelectorAll('.seg');[n,n+1].forEach(m=>{segs[m].style.flex=`${wts[m]} 1 0`;segs[m].firstChild.textContent=`${patches[sel[m]].name.toLowerCase()} ${Math.round(wts[m]*100)}%`;});const keep=bar;applyBlendLive();};
    h.onpointerup=()=>{h.onpointermove=null;applyBlend();};};bar.append(h);}});}
function applyBlendLive(){const S=sel.map(lookState),top=wts.indexOf(Math.max(...wts));for(const k of Object.keys(defaults)){if(maskKeys.includes(k)||k==='bypass')continue;if(snapKeys.has(k)){state[k]=S[top][k];continue;}let v=0,ok=true;S.forEach((x,n)=>{if(typeof x[k]!=='number')ok=false;else v+=x[k]*wts[n];});if(ok)state[k]=v;}}
function toggleLook(i){if(sel.length===1&&currentLook!=null)lookEdits.set(currentLook,{...state,bypass:0});const k=sel.indexOf(i);
 if(k>=0){if(sel.length===1)return;sel.splice(k,1);}else{if(sel.length>=MAXBLEND){toast(`Up to ${MAXBLEND} looks can be blended`);return;}sel.push(i);}
 if(sel.length===1){const only=sel[0];currentLook=null;setPatch(only);return;}
 currentLook=null;wts=sel.map(()=>1/sel.length);const top=sel[0];setSubject(sel.some(n=>patches[n].subject));$('#patchName').textContent=sel.map(n=>patches[n].name.toUpperCase()).join(' + ');document.querySelectorAll('.preset').forEach((b,n)=>b.classList.toggle('selected',sel.includes(n)));applyBlend();markEdited();engine?.clear();}
function setPatch(i){sel=[i];wts=[1];renderBlendBar();if(currentLook!=null)lookEdits.set(currentLook,{...state,bypass:0});state=lookEdits.has(i)?{...lookEdits.get(i),bypass:0}:freshLook(i);currentLook=i;setSubject(!!patches[i].subject);markEdited();$('#bypass').classList.remove('on');$('#bypass').setAttribute('aria-pressed','false');$('#patchName').textContent=patches[i].name.toUpperCase();document.querySelectorAll('.preset').forEach((b,n)=>b.classList.toggle('selected',n===i));renderControls();engine?.clear();}
// Your looks: a saved or loaded patch joins the grid after the built-in looks, with a thumbnail taken from the monitor,
// and is kept in this browser's storage. The downloaded file is the copy that moves between devices.
const BUILTIN=patches.length,MAXUSER=40;
const cleanValues=v=>{const out={};for(const d of definitions){const x=v?.[d[0]]??d[5];if(typeof x!=='number'||!Number.isFinite(x))return null;out[d[0]]=Math.max(d[2],Math.min(d[3],x));}return out;};
const okThumb=t=>typeof t==='string'&&t.length<60000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(t);
const userLooks=()=>patches.slice(BUILTIN);
function storeUser(){try{localStorage.setItem('fault-looks',JSON.stringify(userLooks().map(p=>({name:p.name,values:p.values,thumb:p.thumb||''}))));return true;}catch{return false;}}
try{for(const u of JSON.parse(localStorage.getItem('fault-looks')||'[]').slice(0,MAXUSER)){const values=cleanValues(u.values);if(values&&typeof u.name==='string'&&u.name)patches.push({name:u.name.slice(0,24),tone:'#8d8d8d',values,thumb:okThumb(u.thumb)?u.thumb:'',user:true});}}catch{}
function buildGrid(){const box=$('#presets');box.replaceChildren();patches.forEach((p,i)=>{const b=document.createElement('button');b.className='preset'+(p.user?' mine':'');b.style.setProperty('--tone',p.tone);b.dataset.look=p.user?'u':i;b.innerHTML=`<span class="thumb"><span class="num">${String.fromCharCode(65+i)}</span></span><span class="caption"><strong></strong></span>`;b.querySelector('strong').textContent=p.name;
  if(p.user){const t=b.querySelector('.thumb');if(p.thumb)t.style.backgroundImage=`url(${p.thumb})`;const x=document.createElement('span');x.className='del';x.setAttribute('role','button');x.setAttribute('aria-label',`Remove ${p.name} from your looks`);x.title='Remove from your looks';x.textContent='×';x.onclick=e=>{e.stopPropagation();removeUser(patches.indexOf(p));};t.append(x);}
  b.onclick=e=>{if(e.shiftKey&&!blendMode)setBlendMode(true,true);if(blendMode)toggleLook(i);else setPatch(i);};box.append(b);});
 document.querySelectorAll('.preset').forEach((b,n)=>b.classList.toggle('selected',sel.includes(n)));}
function addUser(name,values,thumb){if(patches.length-BUILTIN>=MAXUSER){toast(`Your grid holds ${MAXUSER} of your own looks. Remove one to add another.`);return -1;}
 patches.push({name,tone:'#8d8d8d',values,thumb:thumb||'',user:true});const kept=storeUser();buildGrid();setPatch(patches.length-1);if(!kept)toast('Added for now, but this browser would not store it. Keep the downloaded file.');return kept?patches.length-1:-2;}
function removeUser(i){const p=patches[i];if(!p?.user||!confirm(`Remove “${p.name}” from your looks?`))return;if(otherLook===i)otherLook=-1;else if(otherLook>i)otherLook--;const was=sel.includes(i);patches.splice(i,1);
 const edits=[...lookEdits];lookEdits.clear();for(const [k,v] of edits)if(k!==i)lookEdits.set(k>i?k-1:k,v);
 if(was){currentLook=null;sel=[];wts=[];$('#patchName').textContent='CUSTOM PATCH';}else{if(currentLook>i)currentLook--;sel=sel.map(n=>n>i?n-1:n);}
 storeUser();buildGrid();renderBlendBar();markEdited();toast(`“${p.name}” removed`);}
function lookThumb(){try{const o=$('#output'),c=document.createElement('canvas'),m=Math.min(o.width,o.height);c.width=c.height=200;c.getContext('2d').drawImage(o,(o.width-m)/2,(o.height-m)/2,m,m,0,0,200,200);const t=c.toDataURL('image/jpeg',.8);return okThumb(t)?t:'';}catch{return '';}}
buildGrid();
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;document.querySelectorAll('[data-tab]').forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-selected',String(x===b));});renderControls();});
const demo=document.createElement('canvas'),bars=document.createElement('canvas');demo.width=bars.width=1920;demo.height=bars.height=1080;
function drawBars(c,t){const ctx=c.getContext('2d'),colours=['#dfdfdf','#dddd00','#00cccc','#00bb00','#c000bb','#dd0000','#0000bb'];colours.forEach((color,i)=>{ctx.fillStyle=color;ctx.fillRect(i*c.width/7,0,c.width/7+1,c.height*.76);});ctx.fillStyle='#111';ctx.fillRect(0,c.height*.76,c.width,c.height*.24);for(let i=0;i<12;i++){ctx.fillStyle=`rgb(${i*23},${i*23},${i*23})`;ctx.fillRect(i*c.width/12,c.height*.79,c.width/12+1,c.height*.15);}ctx.fillStyle='white';ctx.fillRect((t*80)%c.width,0,3,c.height);}
function drawDemo(t){const c=demo.getContext('2d');c.setTransform(demo.width/640,0,0,demo.width/640,0,0);const w=640,h=360,mode=$('#generator').value;c.fillStyle='#08090e';c.fillRect(0,0,w,h);if(mode==='bars'){c.setTransform(1,0,0,1,0,0);drawBars(demo,t);return;}if(mode==='type'){c.fillStyle='#ebe9e0';c.font='900 124px sans-serif';c.textAlign='center';c.fillText('FAULT',w/2+Math.sin(t*.6)*50,217);c.font='12px monospace';c.fillStyle='#b6f95b';c.fillText('THE SIGNAL IS THE MATERIAL',w/2,265);for(let x=0;x<w;x+=24){c.fillStyle=`hsl(${x},70%,55%)`;c.fillRect(x,30,12,10);}return;}if(mode==='grid'){c.strokeStyle='#d6f775';c.lineWidth=2;for(let i=-20;i<30;i++){c.beginPath();c.moveTo(w/2+(i*50)+Math.sin(t)*30,0);c.lineTo(w/2+(i*130),h);c.stroke();}for(let y=0;y<h;y+=24){c.beginPath();c.moveTo(0,(y+t*25)%h);c.lineTo(w,(y+t*25)%h);c.stroke();}c.fillStyle='#ef73c8';c.beginPath();c.arc(320+100*Math.cos(t),180+60*Math.sin(t),65,0,Math.PI*2);c.fill();return;}
 c.strokeStyle='#242936';c.lineWidth=1;for(let x=0;x<w;x+=32){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}for(let y=0;y<h;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}
 c.save();c.translate(w*.5,h*.49);c.rotate(t*.12);for(let i=12;i>=0;i--){c.strokeStyle=`hsl(${195+i*13+t*9},75%,${45+i*2}%)`;c.lineWidth=2.5;c.beginPath();c.ellipse(0,0,38+i*10,30+i*9,Math.sin(t*.33)*.8+i*.065,0,Math.PI*2);c.stroke();}c.restore();
 const x=320+125*Math.cos(t*.6),y=175+70*Math.sin(t*.7),grad=c.createRadialGradient(x-12,y-18,3,x,y,53);grad.addColorStop(0,'#fffde8');grad.addColorStop(.45,'#d6f76a');grad.addColorStop(1,'#254639');c.fillStyle=grad;c.beginPath();c.arc(x,y,51,0,Math.PI*2);c.fill();c.fillStyle='#e9e8df';c.font='bold 14px monospace';c.textAlign='left';c.fillText('SIGNAL / 001',24,32);c.font='10px monospace';c.fillStyle='#8e939e';c.fillText('OSCILLATING TEST FIELD',24,335);c.fillStyle='#e9e8df';for(let i=0;i<9;i++)c.fillRect(472+i*15,316,7,19);
}
const VIDEO_EXT=/\.(mp4|m4v|mov|qt|webm|mkv|ogv|ogg|avi|3gp|3g2|mpe?g|ts|mts|m2ts|wmv|flv)$/i,IMAGE_EXT=/\.(png|apng|jpe?g|jfif|pjpeg|gif|webp|avif|bmp|ico|svg|heic|heif|tiff?|jxl)$/i,ANIMATED_EXT=/\.(gif|webp|png|apng|avif)$/i,MAX_SIDE=4096;
function outputFor(w,h,q=quality){if(!(w>0&&h>0))return[Math.round(960*q)*2,Math.round(540*q)*2];const a=w/h;let W=Math.sqrt(1920*1080*q*q*a),H=W/a;const k=Math.min(1,1920*q/Math.max(W,H));W*=k;H*=k;return[Math.round(W/2)*2,Math.round(H/2)*2];}
function frameTo(w,h){if(!engine)return;srcDims=[w,h];const [W,H]=outputFor(w,h);engine.quality=quality;if(W===$('#output').width&&H===$('#output').height)return;stopRecord();engine.resize(W,H);$('#outSize').textContent=`${W} × ${H}`;$('#monitor').style.setProperty('--ar',W/H);document.body.classList.toggle('tall-src',H>W*1.15);maskResize();}
function mediaKind(f){const t=f.type||'';if(t.startsWith('video/')||(!t&&VIDEO_EXT.test(f.name)))return'video';if(t.startsWith('image/')||IMAGE_EXT.test(f.name))return'image';if(t.startsWith('audio/'))return'audio';return VIDEO_EXT.test(f.name)?'video':'';}
function ext(f){return(f.name.match(/\.([^.]+)$/)?.[1]||'file').toUpperCase();}
function fitSize(w,h){const k=Math.min(1,MAX_SIDE/Math.max(w,h));return[Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k))];}
// Animated images are decoded frame by frame (WebCodecs ImageDecoder) and drawn into a canvas the engine reads like any source.
async function decodeAnimation(file){if(!window.ImageDecoder||!ANIMATED_EXT.test(file.name)&&!/gif|webp|png|avif/.test(file.type))return null;const type=file.type||{GIF:'image/gif',WEBP:'image/webp',PNG:'image/png',APNG:'image/apng',AVIF:'image/avif'}[ext(file)];try{if(!await ImageDecoder.isTypeSupported(type))return null;const decoder=new ImageDecoder({data:await file.arrayBuffer(),type});await decoder.tracks.ready;const track=decoder.tracks.selectedTrack;if(!track?.animated||track.frameCount<2){decoder.close();return null;}const count=Math.min(track.frameCount,1200),frames=[];let total=0,budget=1.2e9;for(let i=0;i<count;i++){const {image}=await decoder.decode({frameIndex:i});const [w,h]=fitSize(image.displayWidth,image.displayHeight),k=Math.min(1,Math.sqrt(budget/(count*w*h*4)));const bitmap=await createImageBitmap(image,{resizeWidth:Math.max(1,Math.round(w*k)),resizeHeight:Math.max(1,Math.round(h*k))});const d=Math.max(.02,(image.duration||100000)/1e6);image.close();frames.push({bitmap,start:total});total+=d;}decoder.close();const canvas=document.createElement('canvas');canvas.width=frames[0].bitmap.width;canvas.height=frames[0].bitmap.height;const g=canvas.getContext('2d');let time=0,shown=-1;canvas._anim={get duration(){return total;},get time(){return time;},set time(t){time=((t%total)+total)%total;},step(dt){this.time=time+dt;let i=frames.length-1;while(i>0&&frames[i].start>time)i--;if(i!==shown){shown=i;g.clearRect(0,0,canvas.width,canvas.height);g.drawImage(frames[i].bitmap,0,0);}},close(){frames.forEach(f=>f.bitmap.close());}};canvas._anim.step(0);return canvas;}catch(e){console.warn(e);return null;}}
// Stills are drawn into a canvas: handles SVG, EXIF rotation and photos larger than a GPU texture.
async function decodeStill(file,url){const img=new Image();img.decoding='async';await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(Error(/HEIC|HEIF/.test(ext(file))?`${ext(file)} pictures only open in Safari. Export as JPEG or PNG for other browsers.`:`This ${ext(file)} picture could not be decoded by your browser. Try PNG, JPEG, GIF or WebP.`));img.src=url;});const [w,h]=fitSize(img.naturalWidth||1920,img.naturalHeight||1080),canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;canvas.getContext('2d').drawImage(img,0,0,w,h);return canvas;}
// Video: iPhone and iPad Safari do not fetch any picture data until playback starts, so waiting for 'loadeddata' alone
// times out there. Once the size is known the clip is started (muted and inline, which needs no tap) and the first
// frame, whichever event announces it, resolves. The element sits in the page, unseen, because some Safari versions
// only hand frames of an attached video to WebGL.
function decodeVideo(file,url){const el=document.createElement('video');el.muted=true;el.defaultMuted=true;el.loop=true;el.playsInline=true;el.setAttribute('playsinline','');el.setAttribute('webkit-playsinline','');el.setAttribute('muted','');el.preload='auto';el.style.cssText='position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;pointer-events:none;z-index:-1';document.body.append(el);
 const hevc=/MOV|QT|MP4|M4V/.test(ext(file)),fail=why=>Error(why==='slow'?`${file.name} took too long to open. Try a shorter or smaller clip.`:/MOV|QT|MKV|AVI|WMV|FLV|MTS|M2TS|TS|MPG|MPEG/.test(ext(file))?`This ${ext(file)} uses a codec your browser can't play (often HEVC from an iPhone, or ProRes). Open it in Safari or Chrome, or export it as H.264 MP4.`:`This ${ext(file)} video could not be decoded${hevc?' (it may be HEVC, which this browser cannot play)':''}. Try an H.264 MP4 or WebM.`);
 return new Promise((resolve,reject)=>{let done=false,meta=false;const finish=(ok,why)=>{if(done)return;done=true;clearTimeout(timer);clearTimeout(soft);if(ok)resolve(el);else{el.remove();reject(fail(why));}};
  let soft=0;const timer=setTimeout(()=>finish(meta&&el.videoWidth>0,'slow'),20000);
  const ready=()=>{if(el.videoWidth&&el.readyState>=2)finish(true);};
  el.onloadedmetadata=()=>{meta=true;if(!el.videoWidth){/* audio only, or a video track the browser cannot decode */soft=setTimeout(()=>finish(false),1500);return;}el.play().catch(()=>{});soft=setTimeout(()=>finish(el.videoWidth>0),4000);};
  el.onloadeddata=ready;el.oncanplay=ready;el.onplaying=ready;el.ontimeupdate=ready;el.onerror=()=>finish(false);el.src=url;el.load();});}
function releaseSource(el,url){el?.pause?.();if(el?.srcObject){el.srcObject.getTracks().forEach(t=>t.stop());el.srcObject=null;}el?._anim?.close();if(url)URL.revokeObjectURL(url);if(el instanceof HTMLVideoElement){el.removeAttribute('src');el.load();el.remove();}}
async function loadMedia(file,slot){if(!file)return;const kind=mediaKind(file);if(kind!=='video'&&kind!=='image'){toast(kind==='audio'?'Audio files are not used yet. Choose a picture, GIF or video.':'Choose a picture, GIF or video.');return;}const url=URL.createObjectURL(file);let el,video=kind==='video';const end=await busy(`loading ${file.name}…`);try{el=video?await decodeVideo(file,url):await decodeAnimation(file)||await decodeStill(file,url);if(video){if(running)await el.play().catch(()=>{});else el.pause();}const anim=el._anim,label=video?formatTime(el.duration):anim?'LOOP '+formatTime(anim.duration):'STILL';if(slot==='A'){frameTo(el.videoWidth||el.width,el.videoHeight||el.height);releaseSource(sourceA,sourceAURL);sourceA=el;sourceAURL=video?url:null;maskClear();engine?.clearPlate();cameraButton();$('#sourceName').textContent=file.name;$('#seek').disabled=!(video||anim);$('#duration').textContent=label;}else{releaseSource(sourceB,sourceBURL);sourceB=el;sourceBURL=video?url:null;$('#loadB').textContent=file.name.slice(0,18);if(state.mixB===0)state.mixB=.3;renderControls();}if(!video)URL.revokeObjectURL(url);engine?.clear();end();toast(`${slot==='A'?'Source':'Interferer'} loaded · ${anim?'animated ':''}${ext(file)}`);}catch(e){end();URL.revokeObjectURL(url);el?._anim?.close();toast(e.message);}}
$('#loadA').onclick=()=>$('#fileA').click();$('#loadB').onclick=()=>$('#fileB').click();$('#fileA').onchange=e=>{loadMedia(e.target.files[0],'A');e.target.value='';};$('#fileB').onchange=e=>{loadMedia(e.target.files[0],'B');e.target.value='';};
// Camera: a live source. It records like record live (from now until stop), since it has no start or end.
let camFacing='user',camCount=0;
async function startCamera(facing){const back=cameraButton;if(facing)camFacing=facing;
 if(!navigator.mediaDevices?.getUserMedia){toast('This browser cannot use a camera here.');back();return;}
 const end=await busy('starting live cam…');try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:camFacing},width:{ideal:1920},height:{ideal:1080},frameRate:{ideal:30}},audio:false}),el=document.createElement('video');el.muted=true;el.playsInline=true;el.srcObject=stream;el._live=true;
  await new Promise((res,rej)=>{el.onloadeddata=res;el.onerror=rej;setTimeout(res,4000);});await el.play().catch(()=>{});
  try{camCount=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='videoinput').length;const f=stream.getVideoTracks()[0]?.getSettings?.().facingMode;if(f)camFacing=f;}catch{}
  frameTo(el.videoWidth||1920,el.videoHeight||1080);releaseSource(sourceA,sourceAURL);sourceA=el;sourceAURL=null;maskClear();
  $('#sourceName').textContent='LIVE / CAMERA';$('#seek').disabled=true;$('#duration').textContent='CAMERA';if(!running)togglePlay();engine?.clear();cameraButton();end();toast(facing?(camFacing==='environment'?'Back camera':'Front camera'):'Live cam on');}
 catch(e){end();back();toast(e?.name==='NotAllowedError'?'Camera access was refused. Allow it from the camera icon in the address bar.':e?.name==='NotFoundError'?'No camera found.':'The camera could not be started. Check that this page is allowed to use the camera and that no other app is using it.');}}
// Flip key: sits in the bottom-right corner of the monitor, clear of a portrait picture, while the live cam is on and the device has two cameras.
function placeFlip(){}
new ResizeObserver(()=>placeFlip()).observe($('#output'));
$('#camFlip').onclick=()=>{if(sourceA?._live)startCamera(camFacing==='environment'?'user':'environment');};
function cameraButton(){const on=!!sourceA?._live,b=$('#camera');const fk=$('#camFlip');fk.hidden=!(on&&camCount>1);placeFlip();b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));b.textContent=on?'live cam on':'live cam';}
$('#camera').onclick=()=>{if(sourceA?._live){$('#generator').onchange();toast('Live cam off');}else startCamera();};
$('#generator').onchange=()=>{releaseSource(sourceA,sourceAURL);engine?.clearPlate();frameTo(1920,1080);sourceA?.pause?.();sourceA=null;if(sourceAURL)URL.revokeObjectURL(sourceAURL);sourceAURL=null;$('#sourceName').textContent='INTERNAL / '+$('#generator').value.toUpperCase();cameraButton();$('#seek').disabled=true;$('#duration').textContent='LIVE';engine?.clear();};
function clearB(){releaseSource(sourceB,sourceBURL);sourceB=null;sourceBURL=null;$('#loadB').textContent='+ clip';}
$('#resetB').onclick=()=>{clearB();if(!state.mixB)state.mixB=.3;renderControls();engine?.clear();toast('Interferer: colour bars');};
$('#noneB').onclick=()=>{clearB();state.mixB=0;renderControls();engine?.clear();toast('Interferer off');};
// Scrubbing: hold the slider (mouse or touch) and the video follows; it pauses while held and resumes after.
$('#seek').addEventListener('pointerdown',()=>{scrubbing=true;scrubResume=sourceA instanceof HTMLVideoElement&&!sourceA.paused;if(scrubResume)sourceA.pause();});
const endScrub=()=>{if(!scrubbing)return;scrubbing=false;if(scrubResume&&running&&sourceA instanceof HTMLVideoElement)sourceA.play().catch(()=>{});scrubResume=false;};
for(const ev of['pointerup','pointercancel','change'])$('#seek').addEventListener(ev,endScrub);addEventListener('pointerup',endScrub);
$('#seek').oninput=()=>{if(sourceA instanceof HTMLVideoElement&&Number.isFinite(sourceA.duration))sourceA.currentTime=Number($('#seek').value)*sourceA.duration;else if(sourceA?._anim){sourceA._anim.time=Number($('#seek').value)*sourceA._anim.duration;sourceA._anim.step(0);}};
function togglePlay(){running=!running;document.body.classList.toggle('paused',!running);$('#play').textContent=running?'Ⅱ':'▶';$('#play').setAttribute('aria-label',running?'Pause':'Resume');$('#play').classList.toggle('on',!running);for(const s of[sourceA,sourceB])if(s instanceof HTMLVideoElement){if(running)s.play().catch(()=>toast('Press play again to resume the source.'));else s.pause();}}
$('#play').onclick=togglePlay;$('#bypass').onclick=()=>{state.bypass=1-state.bypass;$('#bypass').classList.toggle('on',!!state.bypass);$('#bypass').setAttribute('aria-pressed',String(!!state.bypass));};function clearMemory(){engine?.clear();toast('Signal and frame memory cleared');};function resetLook(){if(sel.length>1){sel.forEach(i=>lookEdits.delete(i));applyBlend();markEdited();toast('Reset the blended looks to their own settings');return;}const c=currentLook??0;lookEdits.delete(c);currentLook=null;setPatch(c);toast('Reset '+patches[c].name+' to its own settings');}
$('#reset').onclick=resetLook;
document.addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||e.target.closest?.('.jb-menu')||$('#guide').open||$('#viewer').open)return;if(e.code==='Space'){e.preventDefault();togglePlay();}if(e.key.toLowerCase()==='b')$('#bypass').click();if(e.key.toLowerCase()==='c')clearMemory();});
// Right-click returns a setting to its state when the page loaded (sliders and console keys do this where they are built).
const generatorAtLoad=$('#generator').value;$('#generator').oncontextmenu=e=>{e.preventDefault();if($('#generator').value===generatorAtLoad)return;$('#generator').value=generatorAtLoad;$('#generator').dispatchEvent(new Event('change'));};
$('#bypass').oncontextmenu=e=>{e.preventDefault();if(state.bypass)$('#bypass').click();};
$('#fullscreen').onclick=async()=>{try{await $('#monitor').requestFullscreen();}catch{toast('Fullscreen is unavailable in this window.');}};
$('#help').onclick=()=>$('#guide').showModal();$('#closeGuide').onclick=()=>$('#guide').close();$('#closeViewer').onclick=closeViewer;$('#viewerBack').onclick=closeViewer;$('#viewer').addEventListener('close',closeViewer);$('#viewer').addEventListener('click',e=>{if(e.target===$('#viewer'))closeViewer();});
// Files can be dropped anywhere. Default drop handling is always blocked so the browser never opens or downloads a file.
// The highlight uses an enter/leave depth count (child elements fire their own leave events) plus a watchdog for missed leaves.
let dragDepth=0,dragTimer;const hasFiles=e=>[...(e.dataTransfer?.types||[])].includes('Files'),endDrag=()=>{dragDepth=0;clearTimeout(dragTimer);document.body.classList.remove('drag','drag-b');};
addEventListener('dragenter',e=>{if(!hasFiles(e))return;e.preventDefault();dragDepth++;document.body.classList.add('drag');});
addEventListener('dragover',e=>{e.preventDefault();if(!hasFiles(e)){e.dataTransfer.dropEffect='none';return;}e.dataTransfer.dropEffect='copy';document.body.classList.add('drag');document.body.classList.toggle('drag-b',!!e.target.closest?.('.source-secondary'));clearTimeout(dragTimer);dragTimer=setTimeout(endDrag,600);});
addEventListener('dragleave',e=>{if(hasFiles(e)&&--dragDepth<=0)endDrag();});
addEventListener('drop',e=>{e.preventDefault();const toB=!!e.target.closest?.('.source-secondary');endDrag();const files=[...(e.dataTransfer?.files||[])];if(!files.length)return;const patch=files.find(f=>/\.json$/i.test(f.name)||f.type==='application/json'),media=files.filter(f=>f!==patch);if(patch)loadPatch(patch);if(toB){loadMedia(media[0],'B');return;}loadMedia(media[0],'A');if(media[1])loadMedia(media[1],'B');});
function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);}
$('#savePatch').onclick=()=>{const asked=prompt('Name this look',`My look ${patches.length-BUILTIN+1}`);if(asked==null)return;const name=asked.trim().slice(0,24)||`My look ${patches.length-BUILTIN+1}`,values=cleanValues(state),thumb=engine?lookThumb():'';
 download(new Blob([JSON.stringify({app:'FAULT',version:3,name,parameters:values,thumb},null,2)],{type:'application/json'}),`fault-${name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'look'}.json`);
 if(addUser(name,values,thumb)>=0)toast(`“${name}” downloaded and added to your looks`);};
$('#loadPatch').onclick=()=>$('#patchFile').click();async function loadPatch(f){if(!f)return;try{if(f.size>100000)throw Error();const p=JSON.parse(await f.text());if(p.app!=='FAULT'||![1,2,3].includes(p.version)||!p.parameters)throw Error();const next={...defaults,bypass:0};for(const d of definitions){const v=p.parameters[d[0]]??d[5];if(typeof v!=='number'||!Number.isFinite(v))throw Error();next[d[0]]=Math.max(d[2],Math.min(d[3],v));}let name=String(p.name||'').replace(/\s*·\s*EDITED$/i,'').trim();if(!name||/^(custom|imported) patch$/i.test(name))name=f.name.replace(/\.json$/i,'').replace(/^fault[-_ ]?/i,'').replace(/[-_]+/g,' ').trim();if(!name||/^patch( ?\(?\d+\)?)?$/i.test(name))name=`My look ${patches.length-BUILTIN+1}`;if(name===name.toUpperCase())name=name[0]+name.slice(1).toLowerCase();name=name.slice(0,24);
 const values=cleanValues(next),same=patches.findIndex(q=>q.user&&q.name===name&&JSON.stringify(q.values)===JSON.stringify(values));
 if(same>=0){lookEdits.delete(same);if(currentLook===same)currentLook=null;setPatch(same);toast(`“${name}” is already in your looks`);return;}
 const made=addUser(name,values,okThumb(p.thumb)?p.thumb:'');
 if(made===-1){state=next;renderControls();$('#bypass').classList.remove('on');$('#bypass').setAttribute('aria-pressed','false');$('#patchName').textContent=name.toUpperCase();currentLook=null;sel=[];wts=[];renderBlendBar();document.querySelectorAll('.preset').forEach(b=>b.classList.remove('selected'));engine?.clear();return;}
 const look=patches[patches.length-1];if(!look.thumb&&engine)setTimeout(()=>{const i=patches.indexOf(look);if(i<0||currentLook!==i)return;look.thumb=lookThumb();if(look.thumb){storeUser();const t=document.querySelectorAll('.preset')[i]?.querySelector('.thumb');if(t)t.style.backgroundImage=`url(${look.thumb})`;}},700);
 if(made>=0)toast(`“${name}” loaded and added to your looks`);}catch{toast('Not a valid FAULT patch. Your settings are unchanged.');}}
$('#patchFile').onchange=e=>{const f=e.target.files[0];e.target.value='';loadPatch(f);};
function formatTime(t){if(!Number.isFinite(t))return '00:00';return String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0');}
function stopRecord(){if(recorder?.state==='recording')recorder.stop();}
// WebCodecs recorder: each rendered frame is encoded as H.264 and muxed into an MP4 in memory. Timestamps come from
// the clock, so the take plays at real speed even when frames are dropped.
async function mp4Encoder(w,h){if(!window.VideoEncoder||!window.VideoFrame||!window.Mp4Muxer)return null;
 for(const codec of w*h>2.2e6?['avc1.640033','avc1.4d0033','avc1.640034']:['avc1.640028','avc1.4d0028','avc1.42e028']){const cfg={codec,width:w,height:h,bitrate:w*h>2.2e6?45e6:16e6,framerate:30,avc:{format:'avc'}};let ok=false;try{ok=(await VideoEncoder.isConfigSupported(cfg)).supported;}catch{}if(!ok)continue;
  return done=>{const muxer=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:w,height:h},fastStart:'in-memory',firstTimestampBehavior:'offset'});let failed=null,n=0,last=-1e9;
   let out=0;const encoder=new VideoEncoder({output:(chunk,meta)=>{try{const data=new Uint8Array(chunk.byteLength);chunk.copyTo(data);muxer.addVideoChunkRaw(data,chunk.type,chunk.timestamp,chunk.duration>0?chunk.duration:33333,meta);out++;}catch(e){if(!failed){failed=e;console.error(e);toast('Recording problem: '+(e?.message||e));}}},error:e=>{failed=e;console.error(e);toast('Recording problem: '+(e?.message||e));}});encoder.configure(cfg);
   const rec={state:'recording',frame(ms){if(rec.state!=='recording'||failed||encoder.encodeQueueSize>6)return;const us=Math.round(ms*1000);if(us-last<30000)return;last=us;const f=new VideoFrame($('#output'),{timestamp:us,duration:33333});encoder.encode(f,{keyFrame:n%60===0});f.close();n++;},
    // frame-by-frame export: wait for room in the encoder, then add the frame that was just rendered at an exact time
    get failed(){return failed;},async ready(){while(encoder.encodeQueueSize>3&&!failed&&rec.state==='recording')await new Promise(r=>setTimeout(r,8));},
    add(us,dur){if(rec.state!=='recording'||failed)return;const f=new VideoFrame($('#output'),{timestamp:us,duration:dur});encoder.encode(f,{keyFrame:n%60===0});f.close();n++;},
    async stop(){if(rec.state!=='recording')return;rec.state='inactive';const end=await busy('finishing the video…');try{await encoder.flush();encoder.close();if(!out)return done(new Blob([]),'mp4',failed);muxer.finalize();done(new Blob([muxer.target.buffer],{type:'video/mp4'}),'mp4');}catch(e){console.error(e);toast('Recording failed: '+e.message);done(new Blob([]),'mp4');}finally{end();}}};
   return rec;};}
 return null;}
// iPhone and iPad browsers do not let a page start a download by itself once the tap that began the recording is over,
// so there the finished take waits on the record key ("save video") and is handed to the share sheet (Save Video,
// Save to Files, AirDrop) on the next tap. Other browsers download straight away as before.
const needsTap=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
// Saving a finished take or still. On iPhone and iPad the share sheet (Save Video, Save to Files, AirDrop) is offered
// straight away: it is allowed while the tap that stopped the recording still counts. If the browser refuses (a clip
// that ended by itself has no tap), the file is downloaded instead. Either way the top bar links to the take, and the
// viewer it opens has its own save key.
async function saveFile(blob,name,note=''){const url=takeURL(blob,name);
 if(needsTap){const file=new File([blob],name,{type:blob.type});if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});toast(`Saved ${name}${note} · open`,url);window.jbAfterExport?.();return;}catch(e){if(e?.name==='AbortError'){toast(`Not saved yet: ${name} · open to save`,url);return;}}}}
 download(blob,name);toast(`Downloaded ${name}${note} · open`,url);window.jbAfterExport?.();}
// Capture: a still source saves one PNG straight away; anything that moves (video, animated picture, built-in demo) records.
let stills=0,recordArming=false,recordUntil=0,recordClip=null;
function captureStill(){if(!engine)return;try{engine.render(sourceA,sourceB||bars,state,simTime,0);}catch(e){toast('Capture failed: '+e.message);return;}
 $('#output').toBlob(blob=>{if(!blob){toast('Capture failed.');return;}stills++;const base=($('#sourceName').textContent||'picture').replace(/\.[^.]+$/,'').replace(/[^\w-]+/g,'_').slice(0,40),name=`fault_${base}_${String(stills).padStart(2,'0')}.png`;saveFile(blob,name);},'image/png');}
// live: record whatever is on screen from now until stop, without rewinding.
async function capture(live,exact){if(recorder?.state==='recording'){stopRecord();return;}if(recordArming)return;if(exact&&(sourceA?._live||sourceA instanceof HTMLVideoElement&&!(sourceA.duration>0&&Number.isFinite(sourceA.duration)))){toast('Every-frame export cannot be used with the camera: it is live. Use record.');return;}if(!live&&!exact&&sourceA&&!(sourceA instanceof HTMLVideoElement)&&!sourceA._anim){captureStill();return;}if(!engine)return;try{
 // MP4 is made here with WebCodecs (H.264) wherever the browser can encode it, which includes Chrome, Brave and Edge on
 // phones that cannot record MP4 with MediaRecorder. MediaRecorder is the fallback.
 const mp4=await mp4Encoder($('#output').width,$('#output').height),type=mp4?'':window.MediaRecorder&&$('#output').captureStream?['video/mp4;codecs=avc1.640028','video/mp4;codecs=avc1.42E028','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(t=>MediaRecorder.isTypeSupported(t)):'';if(!mp4&&!type)throw Error('Recording is unavailable in this browser. Try current Chrome or Safari.');if(exact&&!mp4)throw Error('Every-frame export needs a browser that can encode MP4 itself (current Chrome, Edge, Brave or Safari). Use record instead.');
 // A clip is recorded once through, from its first frame: rewind, start, and stop by itself when the clip ends.
 const clip=!live&&sourceA instanceof HTMLVideoElement&&!sourceA._live?sourceA:null;recordArming=true;recordUntil=0;
 if(clip){clip.pause();clip.loop=false;if(clip.currentTime>0)await new Promise(r=>{clip.addEventListener('seeked',r,{once:true});clip.currentTime=0;setTimeout(r,3000);});}
 else if(!live&&sourceA?._anim){sourceA._anim.time=0;sourceA._anim.step(0);recordUntil=sourceA._anim.duration*1000;}
 if(!running)togglePlay();engine.clear();if(exact)clip?.pause();else if(clip)await clip.play().catch(()=>{});recordArming=false;recordClip=exact?null:clip;const done=(blob,ext,why)=>{recordStream?.getTracks().forEach(t=>t.stop());recordStream=null;recordClip=null;if(clip){clip.loop=true;if(running)clip.play().catch(()=>{});}$('#record').classList.remove('recording');$('#recordLive').textContent='record live';$('#recordExact').textContent='export every frame';$('#record').innerHTML='<span class="rec-dot"></span>record';$('#recInfo').textContent='record saves the picture, or the whole clip start to end · downloads when finished';if(blob.size){takes++;const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=`fault_${(sourceA?._live?'camera':$('#sourceName').textContent||'take').replace(/\.[^.]+$/,'').replace(/[^\w-]+/g,'_').slice(0,40)}_${String(takes).padStart(2,'0')}.${ext}`;link.textContent=`↓ Take ${String(takes).padStart(2,'0')} · ${(blob.size/1e6).toFixed(1)} MB · ${ext.toUpperCase()}`;$('#takes').prepend(link);recorder=null;saveFile(blob,link.download,ext==='mp4'?'':' (WebM: this browser cannot make MP4)');}else toast(why?'Recording failed: '+(why?.message||why):'Nothing was recorded: the picture rendered too slowly. Try a lighter look.');recorder=null;};
 if(mp4)recorder=mp4(done);else{const chunks=[];recordStream=$('#output').captureStream(30);const r=new MediaRecorder(recordStream,{mimeType:type,videoBitsPerSecond:$('#output').width*$('#output').height>2.2e6?45000000:16000000});recorder=r;r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};r.onerror=()=>{toast('Recording failed. Try a shorter take.');stopRecord();};r.onstop=()=>done(new Blob(chunks,{type:r.mimeType}),type.includes('mp4')?'mp4':'webm');r.start(1000);}recordStart=performance.now();$('#record').classList.add('recording');$('#recordLive').textContent='stop';$('#recordExact').textContent='stop';$('#record').innerHTML='<span class="rec-dot"></span>stop';if(exact){toast(clip||recordUntil?'Exporting every frame · slower than playing, nothing is skipped · stop keeps what is done':'Exporting every frame · press stop when the video is long enough');exportFrames(clip,recorder);return;}toast(clip||recordUntil?'Recording the clip from its start · stops at the end':'Recording · press stop to finish');}catch(e){recordArming=false;recordStream?.getTracks().forEach(t=>t.stop());toast(e.message);}}
// Every-frame export, for anything but the camera. Record plays the clip and keeps whatever frames the computer manages to draw in
// time, so a slow computer skips some. This instead steps through the clip: show one frame, draw it, encode it, move on.
// It takes as long as it takes and the file has every frame at a steady rate. No sound, like record.
let exporting=false,exportFps=0;
// The clip's own frame rate is not exposed to a page, so find it from the clip itself: step forward in small moves until
// the second frame shows, which gives the gap between frames, then check that gap across six frames and again across sixty. Nothing is
// played, so a slow computer reads the same answer. Rates above 30 are halved (60 becomes 30), which keeps the file
// inside what every H.264 encoder here accepts. If the browser cannot report frame times, 30 is used.
function frameAt(v,t){return new Promise(r=>{if(!v.requestVideoFrameCallback)return r(null);let fin=false;const end=x=>{if(fin)return;fin=true;clearTimeout(cap);r(x);},cap=setTimeout(()=>end(null),4000);v.requestVideoFrameCallback((now,m)=>end(m.mediaTime));v.currentTime=t;});}
async function clipRate(clip){let fps=30;try{const far=await frameAt(clip,Math.min(.5,clip.duration/2)),m0=far===null?null:await frameAt(clip,0);let gap=0;
  if(m0!==null)for(let k=1;k<=16&&!gap;k++){const m=await frameAt(clip,m0+k/120);if(m===null)break;if(m-m0>1e-4)gap=m-m0;}
  if(gap){for(const span of[6.5,60.5]){const m=await frameAt(clip,Math.min(m0+gap*span,clip.duration-gap*1.5)),n=m===null?0:Math.round((m-m0)/gap);if(n>=2)gap=(m-m0)/n;}const raw=1/gap,near=[10,12,12.5,15,20,23.976,24,25,29.97,30,48,50,59.94,60].reduce((a,r)=>Math.abs(r-raw)<Math.abs(a-raw)?r:a);fps=Math.abs(near-raw)/near<.004?near:Math.min(60,Math.max(8,raw));}}catch(e){console.error(e);}
 while(fps>31)fps/=2;return fps;}
// Move a paused clip to a time and wait until that frame is really the one on show.
function seekTo(v,t){return new Promise(r=>{let fin=false,shown=false,sought=false,late;const end=()=>{if(fin)return;fin=true;clearTimeout(late);clearTimeout(cap);v.removeEventListener('seeked',onSeek);r();},cap=setTimeout(end,4000),onSeek=()=>{sought=true;if(shown||!v.requestVideoFrameCallback)end();else late=setTimeout(end,90);};v.addEventListener('seeked',onSeek);v.requestVideoFrameCallback?.(()=>{shown=true;if(sought)end();});v.currentTime=t;});}
// clip is a video file, or null for everything else that is not live: an animated picture is exported once through, a
// still picture or the built-in demo has no end, so those run until stop is pressed.
async function exportFrames(clip,rec){exporting=true;const second=sourceB instanceof HTMLVideoElement&&!sourceB._live&&sourceB.duration>0?sourceB:null,anim=clip?null:sourceA?._anim||null;let i=0,total=0,why=null;try{
  if(clip)$('#recInfo').textContent='exporting · reading the frame rate…';const fps=clip?await clipRate(clip):30;exportFps=fps;const step=1/fps,dur=Math.round(1e6/fps),cap=Math.floor(600*fps),open=!clip&&!anim;total=Math.min(clip?Math.floor(clip.duration*fps+.01):anim?Math.max(1,Math.round(anim.duration*fps)):cap,cap);second?.pause();engine.clear();const t0=performance.now();
  for(;i<total&&rec.state==='recording'&&!rec.failed&&engine;i++){if(clip){if(!clip.paused)clip.pause();await seekTo(clip,Math.min((i+.5)*step,Math.max(0,clip.duration-.001)));}else if(i%4===3)await new Promise(r=>setTimeout(r,0));if(second)await seekTo(second,(i*step)%second.duration);
   if(rec.state!=='recording'||!engine)break;simTime+=step;drawDemo(simTime);drawBars(bars,simTime*.7);if(anim&&i)anim.step(step);if(sourceB!==sourceA)sourceB?._anim?.step(step);
   // the subject, depth and parts maps are worked out in the background; give them a moment to catch up with this frame
   const maps=personOn||state.keyMode===4&&state.lightSource>0;for(let k=0;k<(maps?3:1);k++){partsTick();personTick();shadowTick();if(maps)await new Promise(r=>setTimeout(r,60));}
   await rec.ready();if(rec.state!=='recording'||!engine)break;const view=lightView(viewState());otherTick(view,simTime,step);engine.render(sourceA||demo,sourceB||bars,{...view,maskView:0},simTime,step);rec.add(i*dur,dur);
   if(i%5===0){const left=(performance.now()-t0)/(i+1)*(total-i-1)/1000;$('#recInfo').textContent=open?`exporting · ${formatTime((i+1)*step)} of video so far · press stop to finish`:`exporting frame ${i+1} of ${total} · about ${formatTime(left)} left`;$('#clock').textContent=formatTime(clip?clip.currentTime:anim?anim.time:simTime);if(!scrubbing&&!open)$('#seek').value=clip?clip.currentTime/clip.duration:anim.time/anim.duration;}}
  if(i>=total&&total>=cap)toast('10-minute take limit reached. The export stops there.');}catch(e){console.error(e);why=e;}
 exporting=false;last=performance.now();if(second&&running)second.play().catch(()=>{});if(why)toast('Export problem: '+(why?.message||why));await rec.stop();}
$('#record').onclick=()=>capture(false);$('#recordLive').onclick=()=>capture(true);$('#recordExact').onclick=()=>capture(false,true);
window.addEventListener('beforeunload',e=>{if(recorder?.state==='recording'){e.preventDefault();e.returnValue='';}});
let last=performance.now(),lastRender=0,fpsTime=last,frames=0;
// The stage usually shows the 1080p canvas scaled down, where a fine mask and thin scanlines would beat against
// the screen's pixels. While not recording, coarsen both so each still covers a few screen pixels. Recordings
// and fullscreen-size views keep the exact settings.
function viewState(){if(!state.crt||recorder?.state==='recording')return state;const c=$('#output'),r=c.getBoundingClientRect(),fit=Math.min(r.width/c.width,r.height/c.height)*(window.devicePixelRatio||1);if(!(fit>0)||fit>=.95)return state;return {...state,pixelSize:Math.max(3,Math.round(state.pixelSize*fit))/fit,lines:Math.min(state.lines,Math.round(1080*fit/3))};}
function tick(now){if(!engine)return;requestAnimationFrame(tick);if(exporting||now-lastRender<30)return;lastRender=now;const dt=Math.min((now-last)/1000,.1);last=now;if(running)simTime+=dt;drawDemo(simTime);drawBars(bars,simTime*.7);partsTick();personTick();shadowTick();for(const s of[sourceA,sourceB])s?._anim?.step(running?dt:0);try{if(recorder?.frame)queueMicrotask(()=>recorder?.frame?.(performance.now()-recordStart));const view=lightView(viewState());otherTick(view,simTime,running?dt:0);engine.render(sourceA||demo,sourceB||bars,{...view,maskView:showMask&&recorder?.state!=='recording'?1:0},simTime,running?dt:0);frames++;}catch(e){$('#perf').textContent='ENGINE ERROR';console.error(e);engine=null;toast('Rendering stopped: '+e.message);return;}$('#clock').textContent=formatTime(sourceA instanceof HTMLVideoElement?sourceA.currentTime:sourceA?._anim?sourceA._anim.time:simTime);if(sourceA?._anim&&!scrubbing)$('#seek').value=sourceA._anim.time/sourceA._anim.duration;if(sourceA instanceof HTMLVideoElement&&!scrubbing&&sourceA.duration)$('#seek').value=sourceA.currentTime/sourceA.duration;if(now-fpsTime>1000){fpsTime=now;frames=0;}if(recorder?.state==='recording'){$('#recInfo').textContent=`recording ${formatTime((now-recordStart)/1000)}`;if(recordUntil&&now-recordStart>=recordUntil||recordClip&&now-recordStart>400&&(recordClip.ended||recordClip.currentTime>=recordClip.duration-.03))stopRecord();else if(now-recordStart>600000){stopRecord();toast('10-minute take limit reached. Save this take and start another.');}}}
try{engine=new FaultEngine($('#output'));setPatch(0);document.querySelector('[data-tab="output"]').click();requestAnimationFrame(tick);}catch(e){renderControls();$('#perf').textContent='GPU UNAVAILABLE';toast(e.message);$('#record').disabled=true;console.error(e);}
$('#output').addEventListener('webglcontextlost',e=>{e.preventDefault();engine=null;stopRecord();toast('Graphics context lost. Reload FAULT to restart.');});
// Read-only diagnostic access for local smoke tests.
window.fault={get state(){return {...state};},get engine(){return engine;},get time(){return simTime;}};

function setTheme(theme){
 document.body.dataset.ui=theme;
 $('#theme').setAttribute('aria-label',theme==='dark'?'Switch to light theme':'Switch to dark theme');
 try{localStorage.setItem('fault-ui-theme',theme);}catch{}
}
try{setTheme(localStorage.getItem('fault-ui-theme')==='light'?'light':'dark');}catch{setTheme('dark');}
$('#theme').onclick=()=>setTheme(document.body.dataset.ui==='dark'?'light':'dark');
document.addEventListener('keydown',e=>{
 if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||e.target.closest?.('.jb-menu')||$('#guide').open||e.metaKey||e.ctrlKey||e.altKey)return;
});

// ---- Selection: apply the effect to part of the picture ----
// The painted mask lives in picture space at MW x MH. Clicks on the stage add to it (Alt-click removes), using either
// a colour wand (connected area of similar colour) or smart select (a small Segment Anything model, loaded on first use).
let MW=960,MH=540,maskSel=new Uint8Array(MW*MH);const maskHard=document.createElement('canvas'),maskSoft=document.createElement('canvas'),snap=document.createElement('canvas');
for(const c of[maskHard,maskSoft,snap]){c.width=MW;c.height=MH;}
function maskResize(){const c=$('#output'),q=engine?.quality||1;MW=Math.round(c.width/2/q);MH=Math.round(c.height/2/q);maskSel=new Uint8Array(MW*MH);for(const x of[maskHard,maskSoft,snap]){x.width=MW;x.height=MH;}samEmbed=null;samFor=null;maskCommit();}
const shapeK=()=>{const c=$('#output'),a=c.width/c.height;return 1+(Math.max(a/(4/3),1)-1)*(state.shape||0);};
let showMask=false,maskTool=null,maskCount=0,sam=null,samBusy=false,samFor=null,samInputs=null,samEmbed=null;
const SAM_LIB='https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js',SAM_MODEL='Xenova/slimsam-77-uniform';
function maskStatus(text){const el=$('#maskStatus');if(el)el.textContent=text||(maskCount?`${Math.round(maskCount/(MW*MH)*100)}% of the picture selected`+(sourceMoves()&&state.trackFollow?' · following it by colour':''):state.keyMode?'key active':'nothing selected: the effect covers the whole picture');}
function maskCommit(){maskCount=0;const g=maskHard.getContext('2d'),img=g.createImageData(MW,MH),d=img.data;for(let i=0;i<maskSel.length;i++){const v=maskSel[i]?255:0;if(v)maskCount++;d[i*4]=d[i*4+1]=d[i*4+2]=v;d[i*4+3]=255;}g.putImageData(img,0,0);
 const s=maskSoft.getContext('2d');s.filter=state.maskFeather>0?`blur(${state.maskFeather}px)`:'none';s.fillStyle='#000';s.fillRect(0,0,MW,MH);s.drawImage(maskHard,0,0);s.filter='none';engine?.setMask(maskCount?maskSoft:null);engine?.setTrack(!personOn&&maskCount&&sourceMoves()?colourTable():null);maskStatus();}
const sourceMoves=()=>!(sourceA&&!(sourceA instanceof HTMLVideoElement)&&!sourceA._anim);
// Colour table for following: for each of 16 x 16 x 16 colours, how much more common it is inside the selection than
// outside, on the frame the selection was made on. Blurred once so nearby shades count too.
const lutCanvas=document.createElement('canvas');lutCanvas.width=256;lutCanvas.height=16;
function colourTable(){const d=snap.getContext('2d',{willReadFrequently:true}).getImageData(0,0,MW,MH).data,fg=new Float32Array(4096),bg=new Float32Array(4096);let nf=0,nb=0;
 for(let i=0;i<maskSel.length;i++){const j=i*4,bin=(d[j]>>4)+((d[j+1]>>4)<<4)+((d[j+2]>>4)<<8);if(maskSel[i]){fg[bin]++;nf++;}else{bg[bin]++;nb++;}}
 const blur=src=>{const out=new Float32Array(4096);for(let b=0;b<16;b++)for(let g=0;g<16;g++)for(let r=0;r<16;r++){let sum=0;for(let z=-1;z<=1;z++)for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){const rr=r+x,gg=g+y,bb=b+z;if(rr<0||rr>15||gg<0||gg>15||bb<0||bb>15)continue;sum+=src[rr+(gg<<4)+(bb<<8)]*(x||y||z?.35:1);}out[r+(g<<4)+(b<<8)]=sum;}return out;},F=blur(fg),B=blur(bg);
 const c=lutCanvas.getContext('2d'),img=c.createImageData(256,16),o=img.data;for(let bin=0;bin<4096;bin++){const pf=F[bin]/Math.max(nf,1),pb=B[bin]/Math.max(nb,1),v=pf+pb>0?255*pf/(pf+pb):0,k=((bin>>8)*256+(bin&255))*4;o[k]=o[k+1]=o[k+2]=v;o[k+3]=255;}c.putImageData(img,0,0);return lutCanvas;}
// On/off keys that hold a setting (all off when the page loads): right-click turns them back off.
const OFF_KEYS=['invert','show mask','split into parts','show parts','cut-out holes'];
function offKey(b,label,on){if(OFF_KEYS.includes(label))b.oncontextmenu=e=>{e.preventDefault();if(on)b.click();};}
function maskClear(){maskSel.fill(0);maskCommit();}
// The source as the engine frames it, so stage clicks, the wand and the model all see the same picture.
function snapshot(){const src=sourceA||demo,w=src.videoWidth||src.naturalWidth||src.width,h=src.videoHeight||src.naturalHeight||src.height,aspect=$('#output').width/$('#output').height/shapeK(),r=w/h/aspect,fx=r>1?1:r,fy=r>1?1/r:1,g=snap.getContext('2d',{willReadFrequently:true});g.fillStyle='#000';g.fillRect(0,0,MW,MH);g.drawImage(src,(1-fx)/2*MW,(1-fy)/2*MH,fx*MW,fy*MH);return g;}
function stagePoint(e){const c=$('#output'),r=c.getBoundingClientRect(),k=Math.min(r.width/c.width,r.height/c.height),dw=c.width*k,dh=c.height*k,sx=(e.clientX-r.left-(r.width-dw)/2)/dw,sy=(e.clientY-r.top-(r.height-dh)/2)/dh,x=((sx*2-1)*shapeK())*.5+.5;return x<0||x>1||sy<0||sy>1?null:[x,sy];}
function wandSelect(x,y,value){const d=snapshot().getImageData(0,0,MW,MH).data,px=Math.min(MW-1,Math.floor(x*MW)),py=Math.min(MH-1,Math.floor(y*MH)),seed=(py*MW+px)*4,r0=d[seed],g0=d[seed+1],b0=d[seed+2],tol=state.wandTol*255,seen=new Uint8Array(MW*MH),stack=[py*MW+px];seen[stack[0]]=1;
 while(stack.length){const i=stack.pop(),j=i*4;if(Math.max(Math.abs(d[j]-r0),Math.abs(d[j+1]-g0),Math.abs(d[j+2]-b0))>tol)continue;maskSel[i]=value;const cx=i%MW;if(cx>0&&!seen[i-1]){seen[i-1]=1;stack.push(i-1);}if(cx<MW-1&&!seen[i+1]){seen[i+1]=1;stack.push(i+1);}if(i>=MW&&!seen[i-MW]){seen[i-MW]=1;stack.push(i-MW);}if(i<MW*(MH-1)&&!seen[i+MW]){seen[i+MW]=1;stack.push(i+MW);}}
 maskCommit();}
async function samLoad(){if(sam)return sam;maskStatus('loading smart select (about 36 MB, first time only)…');const end=await busy('loading smart select…');try{const T=await import(SAM_LIB);const [model,processor]=await Promise.all([T.SamModel.from_pretrained(SAM_MODEL,{dtype:'q8'}),T.AutoProcessor.from_pretrained(SAM_MODEL)]);sam={T,model,processor};return sam;}finally{end();}}
async function smartSelect(x,y,value){if(samBusy)return;samBusy=true;const end=await busy('selecting…');try{const {T,model,processor}=await samLoad(),src=sourceA||demo,still=sourceA&&!(sourceA instanceof HTMLVideoElement)&&!sourceA._anim;
  if(!samEmbed||samFor!==src||!still){maskStatus('reading the picture…');snapshot();const image=await T.RawImage.fromCanvas(snap);samInputs=await processor(image);samEmbed=await model.get_image_embeddings(samInputs);samFor=src;}
  maskStatus('selecting…');const size=samInputs.reshaped_input_sizes[0],points=new T.Tensor('float32',[x*size[1],y*size[0]],[1,1,1,2]),labels=new T.Tensor('int64',[1n],[1,1,1]);
  const out=await model({...samEmbed,input_points:points,input_labels:labels}),masks=await processor.post_process_masks(out.pred_masks,samInputs.original_sizes,samInputs.reshaped_input_sizes),m=masks[0][0],[n,h,w]=m.dims,scores=out.iou_scores.data;let best=0;for(let i=1;i<n;i++)if(scores[i]>scores[best])best=i;
  const data=m.data,off=best*h*w;for(let yy=0;yy<MH;yy++){const sy=Math.min(h-1,Math.floor(yy*h/MH))*w+off;for(let xx=0;xx<MW;xx++)if(data[sy+Math.min(w-1,Math.floor(xx*w/MW))])maskSel[yy*MW+xx]=value;}
  maskCommit();}catch(e){console.error(e);sam=null;maskStatus('');toast('Smart select could not load (it needs an internet connection the first time). Using the colour wand instead.');maskTool='wand';if(tab==='mask')renderControls();wandSelect(x,y,value);}finally{samBusy=false;end();}}
function setMaskTool(t){maskTool=maskTool===t?null:t;document.body.classList.toggle('selecting',!!maskTool);if(maskTool==='smart')samLoad().then(()=>maskStatus()).catch(()=>{});if(tab==='mask')renderControls();}
$('#monitor').addEventListener('click',e=>{if(!maskTool||maskTool==='light'||e.target.closest('button'))return;const pt=stagePoint(e);if(!pt)return;const [x,y]=pt;
 if(maskTool==='pick'){const c=snapshot().getImageData(Math.min(MW-1,Math.floor(x*MW)),Math.min(MH-1,Math.floor(y*MH)),1,1).data;state.keyR=c[0]/255;state.keyG=c[1]/255;state.keyB=c[2]/255;state.keyMode=2;maskTool=null;document.body.classList.remove('selecting');if(tab==='mask')renderControls();toast('Key colour picked');return;}
 const value=e.altKey?0:1;if(maskTool==='smart')smartSelect(x,y,value);else wandSelect(x,y,value);});
function maskTools(panel){const group=document.createElement('section');group.className='control-group';const heading=document.createElement('h2');heading.className='group-title';heading.textContent='SELECT ON THE PICTURE';const text=document.createElement('p');text.className='group-hint';text.textContent='Pick a tool, then click the picture to add an area. Alt-click removes. The effect shows only where selected.';const row=document.createElement('div');row.className='tube-types';
 for(const [label,hint,on,action]of[['subject','Find the main subject in every frame automatically: a person, an animal or an object. Follows video and the live cam. Loads small models the first time.',personOn,()=>setPerson(!personOn)],['smart select','Click an object to select it. Loads a small model the first time.',maskTool==='smart',()=>setMaskTool('smart')],['colour wand','Click to select the connected area of similar colour.',maskTool==='wand',()=>setMaskTool('wand')],['pick key colour','Click a colour: the effect follows that colour, also in video.',maskTool==='pick',()=>setMaskTool('pick')],['place light','Press or drag on the picture to put a lamp there. The effect lands in its shadows (key 4).',maskTool==='light',()=>{setMaskTool('light');if(maskTool==='light'&&state.keyMode!==4){state.keyMode=4;state.lightMode=1;renderControls();}}],['invert',"Swap what is selected and what isn't.",!!state.maskInvert,()=>{state.maskInvert=state.maskInvert?0:1;renderControls();}],['clear selection','Remove the clicked areas.',false,()=>{maskClear();toast('Selection cleared');}],['show mask','Tint the areas the effect reaches in purple. Only on screen, never in captures.',showMask,()=>{showMask=!showMask;renderControls();}],['mask off','Clear the selection and turn the key off.',false,()=>{otherLook=-1;setPerson(false);state.keyMode=0;state.maskInvert=0;maskTool=null;document.body.classList.remove('selecting');maskClear();renderControls();}]]){const b=document.createElement('button');b.textContent=label;b.title=hint;b.className=on?'on':'';b.onclick=action;offKey(b,label,on);row.append(b);}
 const side=document.createElement('label');side.className='other-side';const st=document.createElement('span');st.textContent='outside the selection';const pick=document.createElement('select');pick.title='What shows where the effect does not reach: the clean picture, or a second look. A second look renders everything twice, so it is slower.';pick.append(new Option('clean picture','-1'),...patches.map((q,n)=>new Option(q.name.toLowerCase(),String(n))));pick.value=String(otherLook);pick.onchange=()=>{otherLook=+pick.value;if(otherLook>=0&&!state.keyMode&&!maskCount&&!personOn)toast('Select something first: the second look shows outside the selection');};side.append(st,pick);
 const status=document.createElement('p');status.className='hint';status.id='maskStatus';group.append(heading,text,row,side,status);panel.append(group);maskStatus();}

// ---- Parts: split any picture into ten parts and treat each one separately ----
// The split is a running k-means over colour and position on a small copy of the frame: ten centres that keep
// adjusting as the video moves, so each part stays with its region. The shader assigns every pixel to its nearest centre.
const NP=10,pc=document.createElement('canvas'),cCol=new Float32Array(NP*3),cPos=new Float32Array(NP*2),lXf=new Float32Array(NP*4),lHue=new Float32Array(NP);pc.width=96;pc.height=54;
const partDefaults=()=>({amount:1,scale:1,x:0,y:0,hue:0}),parts=Array.from({length:NP},partDefaults);
let partsOn=false,partsView=false,partsCut=false,partSel=0,partsSeeded=false,partsFor=null,partsSwatchAt=0;
function partsPixels(){const src=sourceA||demo,w=src.videoWidth||src.naturalWidth||src.width,h=src.videoHeight||src.naturalHeight||src.height,aspect=$('#output').width/$('#output').height/shapeK(),r=w/h/aspect,fx=r>1?1:r,fy=r>1?1/r:1,g=pc.getContext('2d',{willReadFrequently:true});g.fillStyle='#000';g.fillRect(0,0,96,54);g.drawImage(src,(1-fx)/2*96,(1-fy)/2*54,fx*96,fy*54);return g.getImageData(0,0,96,54).data;}
function partNearest(r,g,b,x,y){let best=1e9,k=0;const w=state.partSpread;for(let i=0;i<NP;i++){const dr=r-cCol[i*3],dg=g-cCol[i*3+1],db=b-cCol[i*3+2],dx=x-cPos[i*2],dy=y-cPos[i*2+1],m=dr*dr+dg*dg+db*db+w*(dx*dx+dy*dy);if(m<best){best=m;k=i;}}return k;}
function partsStep(d,blend){const sum=new Float32Array(NP*6);for(let j=0;j<54;j++)for(let i=0;i<96;i++){const o=(j*96+i)*4,r=d[o]/255,g=d[o+1]/255,b=d[o+2]/255,x=(i+.5)/96,y=1-(j+.5)/54,k=partNearest(r,g,b,x,y)*6;sum[k]+=r;sum[k+1]+=g;sum[k+2]+=b;sum[k+3]+=x;sum[k+4]+=y;sum[k+5]++;}
 for(let k=0;k<NP;k++){const n=sum[k*6+5];if(!n)continue;for(let c=0;c<3;c++)cCol[k*3+c]+=(sum[k*6+c]/n-cCol[k*3+c])*blend;for(let c=0;c<2;c++)cPos[k*2+c]+=(sum[k*6+3+c]/n-cPos[k*2+c])*blend;}}
// Start: spread the ten centres out (each new one on the pixel least like those already chosen), then settle.
function partsSeed(){const d=partsPixels(),at=(k,i,j)=>{const o=(j*96+i)*4;cCol[k*3]=d[o]/255;cCol[k*3+1]=d[o+1]/255;cCol[k*3+2]=d[o+2]/255;cPos[k*2]=(i+.5)/96;cPos[k*2+1]=1-(j+.5)/54;};at(0,48,27);const w=state.partSpread;
 for(let k=1;k<NP;k++){let far=-1,fi=0,fj=0;for(let j=1;j<54;j+=2)for(let i=1;i<96;i+=2){const o=(j*96+i)*4,r=d[o]/255,g=d[o+1]/255,b=d[o+2]/255,x=(i+.5)/96,y=1-(j+.5)/54;let near=1e9;for(let q=0;q<k;q++){const dr=r-cCol[q*3],dg=g-cCol[q*3+1],db=b-cCol[q*3+2],dx=x-cPos[q*2],dy=y-cPos[q*2+1];near=Math.min(near,dr*dr+dg*dg+db*db+w*(dx*dx+dy*dy));}if(near>far){far=near;fi=i;fj=j;}}at(k,fi,fj);}
 for(let n=0;n<10;n++)partsStep(d,1);partsSeeded=true;partsFor=sourceA||demo;}
function partsTick(){if(!engine)return;if(!partsOn){engine.layers=null;return;}if(!partsSeeded||partsFor!==(sourceA||demo))partsSeed();else if(running)partsStep(partsPixels(),.25);
 for(let k=0;k<NP;k++){const q=parts[k];lXf[k*4]=q.x*.5;lXf[k*4+1]=q.y*.5;lXf[k*4+2]=q.scale;lXf[k*4+3]=q.amount;lHue[k]=q.hue;}
 engine.layers={cCol,cPos,lXf,lHue,partSpread:state.partSpread,partsView:partsView&&recorder?.state!=='recording'?1:0,partsCut:partsCut?1:0};
 if(tab==='parts'&&performance.now()-partsSwatchAt>400){partsSwatchAt=performance.now();document.querySelectorAll('.part-swatch').forEach((b,k)=>b.style.setProperty('--c',`rgb(${[0,1,2].map(c=>Math.round(cCol[k*3+c]*255)).join(',')})`));}}
// Clicking the picture on the parts tab picks the part under the pointer.
$('#monitor').addEventListener('click',e=>{if(maskTool||!partsOn||tab!=='parts'||e.target.closest('button'))return;const pt=stagePoint(e);if(!pt)return;const d=partsPixels(),i=Math.min(95,Math.floor(pt[0]*96)),j=Math.min(53,Math.floor(pt[1]*54)),o=(j*96+i)*4;partSel=partNearest(d[o]/255,d[o+1]/255,d[o+2]/255,(i+.5)/96,1-(j+.5)/54);renderControls();});
function partsTools(panel){const group=document.createElement('section');group.className='control-group';const heading=document.createElement('h2');heading.className='group-title';heading.textContent='PARTS';const text=document.createElement('p');text.className='group-hint';text.textContent='Split the picture into ten parts by colour and place. Each part can have its own amount of the effect, size, position and colour. Click a part on the picture to choose it.';const row=document.createElement('div');row.className='tube-types';
 for(const [label,hint,on,action]of[['split into parts','Turn the ten-part split on or off.',partsOn,()=>{partsOn=!partsOn;partsSeeded=false;renderControls();}],['show parts','Show each part as a flat colour.',partsView,()=>{partsView=!partsView;renderControls();}],['re-split','Divide the current frame afresh.',false,()=>{partsSeeded=false;toast('Parts re-split from this frame');}],['cut-out holes','Leave black where a moved or resized part used to be.',partsCut,()=>{partsCut=!partsCut;renderControls();}],['reset this part','Put the chosen part back.',false,()=>{parts[partSel]=partDefaults();renderControls();}],['reset all parts','Put every part back.',false,()=>{for(let k=0;k<NP;k++)parts[k]=partDefaults();renderControls();}]]){const b=document.createElement('button');b.textContent=label;b.title=hint;b.className=on?'on':'';b.onclick=action;offKey(b,label,on);row.append(b);}
 group.append(heading,text,row);panel.append(group);if(!partsOn)return;
 const pick=document.createElement('section');pick.className='control-group';const h2=document.createElement('h2');h2.className='group-title';h2.textContent=`PART ${partSel+1}`;const sw=document.createElement('div');sw.className='part-swatches';
 for(let k=0;k<NP;k++){const b=document.createElement('button');b.className='part-swatch'+(k===partSel?' on':'');b.textContent=k+1;b.title=`Part ${k+1}`;b.style.setProperty('--c',`rgb(${[0,1,2].map(c=>Math.round(cCol[k*3+c]*255)).join(',')})`);b.onclick=()=>{partSel=k;renderControls();};sw.append(b);}
 pick.append(h2,sw);const q=parts[partSel];
 for(const [key,name,min,max,step,def]of[['amount','Effect amount',0,1,.01,1],['scale','Size',.2,3,.01,1],['x','Move across',-1,1,.01,0],['y','Move up / down',-1,1,.01,0],['hue','Colour shift',0,1,.01,0]]){const label=document.createElement('label');label.className='control';label.style.display='block';const top=document.createElement('span');top.className='control-top';const nm=document.createElement('span');nm.textContent=name;const out=document.createElement('output');const range=document.createElement('input');range.type='range';range.min=min;range.max=max;range.step=step;range.value=q[key];const paint=()=>{out.textContent=Number(range.value).toFixed(2);range.style.setProperty('--pct',((range.value-min)/(max-min)*100)+'%');};paint();range.oninput=()=>{q[key]=Number(range.value);paint();};const reset=e=>{e?.preventDefault();q[key]=def;range.value=def;paint();};range.ondblclick=reset;range.oncontextmenu=reset;top.append(nm,out);label.append(top,range);pick.append(label);}
 panel.append(pick);}

// Phone layout: panel titles fold their panels (desktop ignores the folded state). The console's controls sit
// outside its panel, so they fold with it.
for(const panel of document.querySelectorAll('.panel.foldable'))panel.querySelector('.panel-title').addEventListener('click',e=>{if(e.target.closest('button'))return;panel.classList.toggle('folded');if(panel.classList.contains('inspector-head'))document.body.classList.toggle('console-folded',panel.classList.contains('folded'));});
document.body.classList.toggle('console-folded',$('.inspector-head').classList.contains('folded'));

// On phones each console group folds under its title too; only the first opens by default. Desktop ignores it.
function foldGroup(group,heading,key,open){group.classList.add('foldable');const k=tab+'/'+key;if(!groupFold.has(k))groupFold.set(k,!open);group.classList.toggle('folded',groupFold.get(k));heading.onclick=()=>{groupFold.set(k,!groupFold.get(k));group.classList.toggle('folded',groupFold.get(k));};}

// HD: render at 4K. Every stage already scales with the frame size, so the same look gets twice the scanlines,
// signal samples, carrier cycles and mask cells across the picture. The demos are redrawn at the same resolution.
async function setQuality(q){if(q===quality)return;const hh=QUALITIES.find(x=>x[1]===q)?.[0]||1080,name=hh===2160?'4K':hh+'p';if(engine&&engine.maxTex<1920*q){toast(`This graphics card cannot render ${name}.`);renderControls();return;}const end=await busy(`switching to ${name}…`);quality=q;try{localStorage.setItem('fault-quality',String(hh));}catch{}
 demo.width=bars.width=Math.round(1920*q/2)*2;demo.height=bars.height=Math.round(1080*q/2)*2;frameTo(...srcDims);renderControls();end();toast(`Rendering at ${name}`);}
try{const saved=+localStorage.getItem('fault-quality')||(localStorage.getItem('fault-hd')==='1'?2160:0),q=QUALITIES.find(x=>x[0]===saved);if(q&&q[1]!==1)setQuality(q[1]);}catch{}

// ---- Person: an automatic per-frame mask of the people in the picture (MediaPipe selfie segmenter, in the browser) ----
const MP_VER='1.2.3',MP_LIB=`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MP_VER}`,MP_MODEL='https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite';

function setSubject(on){if(on===personOn)return;setPerson(on);}
async function loadPersonSeg(){if(personSeg)return personSeg;const V=await import(MP_LIB+'/vision_bundle.mjs'),files=await V.FilesetResolver.forVisionTasks(MP_LIB+'/wasm');
 const make=d=>V.ImageSegmenter.createFromOptions(files,{baseOptions:{modelAssetPath:MP_MODEL,delegate:d},runningMode:'VIDEO',outputConfidenceMasks:true,outputCategoryMask:false});
 personSeg=await make('GPU').catch(()=>make('CPU'));return personSeg;}
async function setPerson(on){const was=personOn;personOn=on;if(tab==='mask')renderControls();if(!on){if(was)maskClear();return;}loadSalient().catch(()=>{});
 let end=()=>{};try{if(!personSeg){maskStatus('loading subject finder (first time only)…');end=await busy('loading subject finder…');await loadPersonSeg();}
  end();if(personOn){toast('Subject finder on: the selection follows the main subject');maskStatus();}}
 catch(e){end();console.error(e);personOn=false;if(tab==='mask')renderControls();toast('The subject finder could not load (it needs an internet connection the first time).');}}
function personTick(){if(!personOn||!personSeg||personBusy)return;const now=performance.now();if(now-personLast<(running?33:250))return;personLast=now;personBusy=true;
 try{snapshot();const r=personSeg.segmentForVideo(snap,now),m=r.confidenceMasks?.[0];if(m){const d=m.getAsFloat32Array(),w=m.width,h=m.height;
   let n=0;for(let y=0;y<MH;y++){const sy=Math.min(h-1,Math.floor(y*h/MH))*w;for(let x=0;x<MW;x++){const v=d[sy+Math.min(w-1,Math.floor(x*w/MW))]>.5?1:0;maskSel[y*MW+x]=v;n+=v;}}
   r.close?.();
   // No person in view: use the salient-object mask instead (the most prominent thing in the picture).
   if(n<MW*MH*.01&&salientMask){maskSel.set(salientMask);}maskCommit();if(n<MW*MH*.01)salientTick();}}
 catch(e){console.error(e);}finally{personBusy=false;}}

// ---- Phone layout: a bottom sheet with one tab per section. On desktop the panels stay where they are. ----
const sheetSecs=[['looks','.looks-panel'],['source','.source-panel'],['bend','#controls'],['break','#controls','sync'],['display','#controls','output'],['tube','#controls'],['mask','#controls'],['parts','#controls'],['record','.capture-panel','','.memory-panel']];
const sheet=document.createElement('div');sheet.id='sheet';sheet.innerHTML='<div class="sheet-grab" aria-label="Drag to resize the settings"></div><div class="sheet-tabs" role="tablist"></div><div id="sheetBody"></div>';$('main').append(sheet);
const sheetBody=sheet.querySelector('#sheetBody'),homes=new Map();let sheetSec='looks';
for(const [name]of sheetSecs){const b=document.createElement('button');b.textContent=name;b.dataset.sec=name;b.onclick=()=>showSec(name);sheet.querySelector('.sheet-tabs').append(b);}
function showSec(name){sheetSec=name;const sec=sheetSecs.find(x=>x[0]===name);
 if(sec[1]==='#controls'){const t=sec[2]||name;if(tab!==t)document.querySelector(`[data-tab="${t}"]`)?.click();}
 for(const el of sheetBody.children)el.classList.toggle('sec-on',el.matches(sec[1])||(!!sec[3]&&el.matches(sec[3])));
 sheet.querySelectorAll('.sheet-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.sec===name));sheetBody.scrollTop=0;
 if(sheet.offsetHeight<130)sheet.style.setProperty('--sheet','54dvh');}
function placeSheet(on){document.body.classList.toggle('sheet-on',on);
 for(const sel of['.looks-panel','.source-panel','#controls','.capture-panel','.memory-panel']){const el=$(sel);
  if(on){if(!homes.has(el))homes.set(el,{parent:el.parentNode,next:el.nextSibling,folded:el.classList.contains('folded')});el.classList.remove('folded');sheetBody.append(el);}
  else if(homes.has(el)){const h=homes.get(el);h.parent.insertBefore(el,h.next);el.classList.toggle('folded',h.folded);el.classList.remove('sec-on');homes.delete(el);}}
 if(on){document.body.classList.remove('console-folded');showSec(sheetSec);}else document.body.classList.toggle('console-folded',$('.inspector-head').classList.contains('folded'));}
const phoneQuery=matchMedia('(max-width:700px),(orientation:landscape) and (max-height:520px)');placeSheet(phoneQuery.matches);phoneQuery.addEventListener('change',e=>placeSheet(e.matches));
// Drag the handle to resize the sheet; a tap folds it down to just its tabs, or opens it again.
{const grab=sheet.querySelector('.sheet-grab');let y0=0,h0=0,moved=false;
 grab.addEventListener('pointerdown',e=>{y0=e.clientY;h0=sheet.offsetHeight;moved=false;sheet.classList.add('dragging');grab.setPointerCapture(e.pointerId);});
 grab.addEventListener('pointermove',e=>{if(!sheet.classList.contains('dragging'))return;const d=y0-e.clientY;if(Math.abs(d)>4)moved=true;if(moved)sheet.style.setProperty('--sheet',Math.max(76,Math.min(innerHeight*.8,h0+d))+'px');});
 grab.addEventListener('pointerup',()=>{sheet.classList.remove('dragging');if(!moved)sheet.style.setProperty('--sheet',sheet.offsetHeight>130?'76px':'54dvh');});}

// Salient object: U-2-Netp (Apache 2.0, 4.5 MB) run with onnxruntime-web. It marks whatever stands out as the subject
// (an animal, an object, a person seen from behind). It runs in the background and its latest mask is used.
const ORT='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.20.1/dist/',U2='https://huggingface.co/BritishWerewolf/U-2-Netp/resolve/main/onnx/model.onnx';
let salient=null,salientBusy=false,salientMask=null,salientAt=0;const u2c=document.createElement('canvas');u2c.width=u2c.height=320;
async function loadSalient(){if(salient)return salient;const ort=await import(ORT+'ort.wasm.min.mjs');ort.env.wasm.wasmPaths=ORT;ort.env.wasm.numThreads=1;salient={ort,session:await ort.InferenceSession.create(U2,{executionProviders:['wasm']})};return salient;}
async function salientTick(){if(!salient||salientBusy||performance.now()-salientAt<120)return;salientBusy=true;salientAt=performance.now();
 try{const {ort,session}=salient,g=u2c.getContext('2d',{willReadFrequently:true}),k=320/Math.max(MW,MH),w=Math.round(MW*k),h=Math.round(MH*k);g.fillStyle='#000';g.fillRect(0,0,320,320);g.drawImage(snap,0,0,w,h);
  const px=g.getImageData(0,0,320,320).data,inp=new Float32Array(3*320*320),mean=[.485,.456,.406],sd=[.229,.224,.225];
  for(let i=0;i<320*320;i++)for(let c=0;c<3;c++)inp[c*102400+i]=(px[i*4+c]/255-mean[c])/sd[c];
  const out=await session.run({[session.inputNames[0]]:new ort.Tensor('float32',inp,[1,3,320,320])}),o=out[session.outputNames[0]].data;
  let lo=1e9,hi=-1e9;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=o[y*320+x];if(v<lo)lo=v;if(v>hi)hi=v;}
  const m=new Uint8Array(MW*MH),t=lo+(hi-lo)*.5;for(let y=0;y<MH;y++){const sy=Math.min(h-1,Math.floor(y*k))*320;for(let x=0;x<MW;x++)m[y*MW+x]=o[sy+Math.min(w-1,Math.floor(x*k))]>t?1:0;}
  salientMask=m;}catch(e){console.error(e);}finally{salientBusy=false;}}

// ---- Light and shadow (mask key 4) ----
// The engine finds the shadows; this part feeds it. Where the lamp is (dragged on the picture, under the pointer, or at
// the brightest point), and what the picture's shape is taken from: its brightness, the subject as a raised cut-out,
// or a depth estimate (Depth Anything V2 Small, Apache 2.0, run with onnxruntime-web and loaded on first use).
let lightDrag=false,pointerAt=null,lightBright=null,brightAt=0,heightKind=0;
function lightSet(e){const pt=stagePoint(e);if(!pt)return false;state.lightX=+pt[0].toFixed(3);state.lightY=+pt[1].toFixed(3);return true;}
$('#monitor').addEventListener('pointerdown',e=>{if(maskTool!=='light'||e.target.closest('button'))return;if(!lightSet(e))return;state.keyMode=4;state.lightMode=1;lightDrag=true;try{$('#monitor').setPointerCapture(e.pointerId);}catch{}e.preventDefault();});
$('#monitor').addEventListener('pointermove',e=>{pointerAt=stagePoint(e)||pointerAt;if(lightDrag)lightSet(e);});
for(const ev of['pointerup','pointercancel'])$('#monitor').addEventListener(ev,()=>{if(!lightDrag)return;lightDrag=false;if(tab==='mask')renderControls();edited();});
function lightView(v){if(v.keyMode!==4)return v;const at=v.lightMode===2?pointerAt:v.lightMode===3?lightBright:null;return at?{...v,lightX:at[0],lightY:at[1]}:v;}
const tiny=document.createElement('canvas');tiny.width=48;tiny.height=27;
function brightTick(){const now=performance.now();if(now-brightAt<100)return;brightAt=now;snapshot();const g=tiny.getContext('2d',{willReadFrequently:true});g.drawImage(snap,0,0,48,27);const d=g.getImageData(0,0,48,27).data;let best=-1,bx=24,by=13;
 for(let y=1;y<26;y++)for(let x=1;x<47;x++){let v=0;for(const o of[0,-4,4,-192,192]){const i=(y*48+x)*4+o;v+=d[i]*.3+d[i+1]*.59+d[i+2]*.11;}if(v>best){best=v;bx=x;by=y;}}
 const p=[(bx+.5)/48,(by+.5)/27];lightBright=lightBright?[lightBright[0]+(p[0]-lightBright[0])*.3,lightBright[1]+(p[1]-lightBright[1])*.3]:p;}
// Where the source sits inside the picture-sized canvases (the same placing as snapshot()).
function srcRect(W,H){const src=sourceA||demo,w=src.videoWidth||src.naturalWidth||src.width,h=src.videoHeight||src.naturalHeight||src.height,aspect=$('#output').width/$('#output').height/shapeK(),r=w/h/aspect,fx=r>1?1:r,fy=r>1?1/r:1;return [(1-fx)/2*W,(1-fy)/2*H,fx*W,fy*H,w/h];}
function heightFail(what){console.error(what);state.lightSource=0;if(tab==='mask')renderControls();toast(what+' could not load (it needs an internet connection the first time). Using brightness instead.');}
const cut=document.createElement('canvas');let cutLoad=null,cutLast=0;
function cutTick(){if(!personSeg){cutLoad||=(async()=>{const end=await busy('loading subject finder…');try{await loadPersonSeg();loadSalient().catch(()=>{});}catch(e){console.error(e);heightFail('The subject finder');}finally{end();cutLoad=null;}})();return;}
 const now=performance.now();if(personBusy||now-cutLast<(running?66:400))return;cutLast=now;
 try{snapshot();const r=personSeg.segmentForVideo(snap,now),m=r.confidenceMasks?.[0];if(!m)return;const d=m.getAsFloat32Array(),w=m.width,h=m.height;if(cut.width!==MW||cut.height!==MH){cut.width=MW;cut.height=MH;}
  const g=cut.getContext('2d'),img=g.createImageData(MW,MH),px=img.data;let n=0;
  for(let y=0;y<MH;y++){const sy=Math.min(h-1,Math.floor(y*h/MH))*w;for(let x=0;x<MW;x++){const v=d[sy+Math.min(w-1,Math.floor(x*w/MW))],i=(y*MW+x)*4;if(v>.5)n++;px[i]=px[i+1]=px[i+2]=v*255;px[i+3]=255;}}
  r.close?.();if(n<MW*MH*.01){salientTick();if(salientMask)for(let i=0;i<MW*MH;i++)px[i*4]=px[i*4+1]=px[i*4+2]=salientMask[i]*255;}
  g.putImageData(img,0,0);engine.setHeight(cut);heightKind=1;}catch(e){console.error(e);}}
const DEPTH_MODEL='https://huggingface.co/onnx-community/depth-anything-v2-small/resolve/main/onnx/model_quantized.onnx';
let depth=null,depthLoad=null,depthBusy=false,depthFor=null,depthRange=null,depthMs=0;const depthIn=document.createElement('canvas'),depthOut=document.createElement('canvas'),depthMap=document.createElement('canvas');
async function loadDepth(){if(depth)return depth;const ort=salient?.ort||await import(ORT+'ort.wasm.min.mjs');ort.env.wasm.wasmPaths=ORT;ort.env.wasm.numThreads=1;depth={ort,session:await ort.InferenceSession.create(DEPTH_MODEL,{executionProviders:['wasm']})};return depth;}
function depthTick(){if(!depth){depthLoad||=(async()=>{const end=await busy('loading depth model (first time only, 27 MB)…');try{await loadDepth();}catch(e){console.error(e);heightFail('The depth model');}finally{end();depthLoad=null;}})();return;}
 if(depthBusy)return;const src=sourceA||demo,key=src,moves=sourceMoves();if(!moves&&depthFor===key&&depthMap._w===MW&&depthMap._h===MH&&heightKind===2)return;depthBusy=true;
 (async()=>{try{const t0=performance.now(),{ort,session}=depth,[rx,ry,rw,rh,ar]=srcRect(MW,MH),long=moves?252:392,W=14*Math.max(4,Math.round((ar>=1?long:long*ar)/14)),H=14*Math.max(4,Math.round((ar>=1?long/ar:long)/14));
   depthIn.width=W;depthIn.height=H;const g=depthIn.getContext('2d',{willReadFrequently:true});g.drawImage(src,0,0,W,H);const px=g.getImageData(0,0,W,H).data,n=W*H,inp=new Float32Array(3*n),mean=[.485,.456,.406],sd=[.229,.224,.225];
   for(let i=0;i<n;i++)for(let c=0;c<3;c++)inp[c*n+i]=(px[i*4+c]/255-mean[c])/sd[c];
   const out=await session.run({[session.inputNames[0]]:new ort.Tensor('float32',inp,[1,3,H,W])}),t=out[session.outputNames[0]],o=t.data,oh=t.dims[t.dims.length-2],ow=t.dims[t.dims.length-1];
   let lo=1e9,hi=-1e9;for(let i=0;i<o.length;i++){const v=o[i];if(v<lo)lo=v;if(v>hi)hi=v;}
   depthRange=depthRange&&moves?[depthRange[0]+(lo-depthRange[0])*.2,depthRange[1]+(hi-depthRange[1])*.2]:[lo,hi];const [a,b]=depthRange,k=255/Math.max(b-a,1e-6);
   depthOut.width=ow;depthOut.height=oh;const og=depthOut.getContext('2d'),img=og.createImageData(ow,oh),q=img.data;for(let i=0;i<ow*oh;i++){const v=Math.max(0,Math.min(255,(o[i]-a)*k));q[i*4]=q[i*4+1]=q[i*4+2]=v;q[i*4+3]=255;}og.putImageData(img,0,0);
   const mw=Math.round(MW/2),mh=Math.round(MH/2);depthMap.width=mw;depthMap.height=mh;const mg=depthMap.getContext('2d');mg.fillStyle='#000';mg.fillRect(0,0,mw,mh);mg.imageSmoothingQuality='high';mg.drawImage(depthOut,rx/2,ry/2,rw/2,rh/2);depthMap._w=MW;depthMap._h=MH;
   if(state.keyMode===4&&state.lightSource===2&&engine){engine.setHeight(depthMap);heightKind=2;depthFor=key;}depthMs=performance.now()-t0;}
  catch(e){console.error(e);depth=null;heightFail('The depth model');}finally{depthBusy=false;}})();}
function shadowTick(){if(!engine)return;const on=state.keyMode===4,want=on?state.lightSource:0;if(on&&state.lightMode===3)brightTick();
 if(!want){if(heightKind){engine.setHeight(null);heightKind=0;depthFor=null;}return;}
 if(want===1){depthFor=null;cutTick();}else depthTick();}
// The other side: a second look for everything outside the selection. A second engine renders it with the selection
// turned inside out, and the first engine uses that picture in place of the clean one.
let otherLook=-1,otherEngine=null,otherCanvas=null,otherBad=false;
function otherTick(view,time,dt){const use=otherLook>=0&&patches[otherLook]&&!otherBad&&(view.keyMode||maskCount);if(!use){if(engine.otherOn)engine.setOther(null);return;}
 try{const out=$('#output');if(!otherEngine){otherCanvas=document.createElement('canvas');otherCanvas.width=out.width;otherCanvas.height=out.height;otherEngine=new FaultEngine(otherCanvas);otherEngine.quality=engine.quality;otherEngine.resize(out.width,out.height,true);}
  if(otherCanvas.width!==out.width||otherCanvas.height!==out.height||otherEngine.quality!==engine.quality){otherEngine.quality=engine.quality;otherEngine.resize(out.width,out.height,true);}
  otherEngine.setMask(maskCount?maskSoft:null);otherEngine.setHeight(heightKind===1?cut:heightKind===2?depthMap:null);
  const look=lookState(otherLook),v={...look,bypass:0,rawOut:1,cloak:0};for(const k of maskKeys)if(k!=='cloak')v[k]=view[k];v.maskInvert=view.maskInvert?0:1;
  otherEngine.render(sourceA||demo,sourceB||bars,v,time,dt);engine.setOther(otherCanvas);}
 catch(e){console.error(e);otherBad=true;engine.setOther(null);toast('The second look could not start on this device.');}}

$('#resetLook').onclick=resetLook;$('#blendMode').onclick=()=>setBlendMode(!blendMode);

// ---- JAS.BLACK family links: the eye menu (updates sign-up, support, jas.black); the message after an export ----
(() => {
  const SLUG = 'fault';
  const OPENED = Date.now();          // the sign-up's 3-second spam trap counts from page load
  const btn = document.getElementById('jbEyeBtn'), pop = document.getElementById('jbMenu');
  const form = document.getElementById('jbUpdForm'), mail = document.getElementById('jbUpdMail');
  const go = document.getElementById('jbUpdGo'), note = document.getElementById('jbUpdNote');
  const NOTE = note.textContent;
  const open = (on) => {
    pop.hidden = !on; btn.setAttribute('aria-expanded', on);
    if (on) { note.textContent = NOTE; note.className = 'jb-pop-note'; }
  };
  btn.addEventListener('click', (e) => { e.stopPropagation(); open(pop.hidden); });
  document.addEventListener('pointerdown', (e) => { if (!pop.hidden && !pop.contains(e.target) && e.target !== btn && !btn.contains(e.target)) open(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !pop.hidden) { open(false); btn.focus(); } }, true);
  // links close the menu
  pop.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => open(false)));
  // keep typing in the box from reaching the tool's keyboard shortcuts
  pop.addEventListener('keydown', (e) => { if (e.key !== 'Escape') e.stopPropagation(); });
  pop.addEventListener('keyup', (e) => e.stopPropagation());
  // Kit: once jas.black has the sign-up, the browser sends it to Kit's form the way Kit's own hosted
  // form does, which sends the double opt-in email (Kit's API adds people without it).
  async function jbKit(email, source) {
    const kf = new FormData();
    kf.append('email_address', email); kf.append('fields[source]', source); kf.append('tags[]', '26946511');
    try { const kr = await fetch('https://app.kit.com/forms/10283940/subscriptions', { method: 'POST', body: kf, headers: { Accept: 'application/json' } }); return await kr.json(); } catch { return { blocked: true }; }
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!mail.checkValidity() || !mail.value.trim()) { note.textContent = 'Please check your email address.'; note.className = 'jb-pop-note err'; return; }
    const fd = new FormData();
    fd.append('email', mail.value.trim()); fd.append('into[]', 'tools'); fd.append('from', SLUG);
    fd.append('t', String(OPENED)); fd.append('website', '');
    go.disabled = true;
    try {
      const r = await fetch('https://jas.black/subscribe.php', { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) {
        const k = j.kit ? await jbKit(String(fd.get('email')), SLUG) : null;
        if (k && k.blocked) {
          const a = document.createElement('a'); a.href = 'https://jas-black.kit.com/list'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'confirm here';
          note.textContent = 'Nearly there: your browser blocked the list service, so please '; note.append(a, '.'); note.className = 'jb-pop-note ok'; mail.value = ''; go.disabled = false; return;
        }
        if (k && k.status === 'quarantined' && /^https:\/\/app\.kit\.com\//.test(k.url || '')) {
          const a = document.createElement('a'); a.href = k.url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'confirm you’re human';
          note.textContent = 'Nearly there: '; note.append(a, ' and you’re in.'); note.className = 'jb-pop-note ok'; mail.value = ''; go.disabled = false; return;
        }
        note.textContent = ''; note.className = 'jb-pop-note ok'; mail.value = '';
        // double opt-in: Kit has just emailed them; the menu stays open until they click away
        const b = document.createElement('b'); b.textContent = 'Almost in.';
        const line = document.createElement('span'); line.className = 'jb-okline'; line.textContent = 'I just sent you an email. Click “Yes, add me” to confirm.';
        note.append(b, line);
      } else { note.textContent = j.error || 'That didn’t work. Please try again in a moment.'; note.className = 'jb-pop-note err'; }
    } catch { note.textContent = 'That didn’t work. Try again, or join at jas.black.'; note.className = 'jb-pop-note err'; }
    go.disabled = false;
  });

  // The message after an export (creative tools only: Code Painter, Fault, Growth, Pinch).
  // Call window.jbAfterExport() once each time a recording or still has been saved.
  // Shown on the 2nd export and then every 5th (2, 7, 12, ...), for 9 s, closable.
  let tagT = 0;
  window.jbAfterExport = () => {
    let n = 0;
    try { n = (+localStorage.getItem('jb-exports') || 0) + 1; localStorage.setItem('jb-exports', n); } catch { n = 2; }
    if (n < 2 || (n - 2) % 5) return;
    let el = document.getElementById('jbTag');
    if (!el) {
      el = document.createElement('div'); el.id = 'jbTag'; el.className = 'jb-tag'; el.setAttribute('role', 'status');
      el.innerHTML = '<span>If you post it, tag <b>@jas___black</b>. I love seeing what people make, and I repost my favourites.</span><button type="button" aria-label="Close">×</button>';
      el.querySelector('button').onclick = () => { el.classList.add('out'); setTimeout(() => { el.hidden = true; }, 300); };
      document.body.appendChild(el);
    }
    el.hidden = false; el.classList.remove('out');
    clearTimeout(tagT); tagT = setTimeout(() => { el.classList.add('out'); setTimeout(() => { el.hidden = true; }, 300); }, 9000);
  };
})();
