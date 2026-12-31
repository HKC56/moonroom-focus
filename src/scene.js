/* Hand-drawn pixel scene: every object is built from geometric pixel primitives. */
export function drawRoom(canvas,theme,equipped,active=false,t=0){
 const g=canvas.getContext('2d'),W=400,H=244,day=theme==='day';if(canvas.width!==W)canvas.width=W;if(canvas.height!==H)canvas.height=H;g.imageSmoothingEnabled=false;
 const phase=Math.max(0,Math.floor(t/100));const wave=(length,amp)=>Math.round((1-Math.cos((phase%length)/length*Math.PI*2))*amp/2);
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
 const poly=(p,c)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();};
 const px=(x,y,c)=>rect(x,y,1,1,c);
 const rng=(seed)=>()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 const noise=rng(431);
 // blue-lilac plaster and warm lit interior
 rect(0,0,W,H,day?'#b5a694':'#302d4b');
 rect(0,0,W,8,day?'#d7c7b1':'#181b36');
 rect(0,8,400,2,day?'#a89484':'#4f456c');
 rect(0,136,400,6,day?'#8c725f':'#201e30');
 rect(0,142,400,102,day?'#9f775e':'#46364c');
 for(let y=142;y<H;y+=13){rect(0,y,W,1,day?'#6c5549':'#342b40');for(let x=(y%26?25:0);x<W;x+=62)rect(x,y,1,13,day?'#7d6959':'#3b3047');}
 for(let i=0;i<125;i++){let x=Math.floor(noise()*400),y=Math.floor(noise()*134)+7;rect(x,y,1,1,day?'#bcad9b':'#37314e');}
 // right-hand paneled wall
 rect(310,9,90,132,day?'#9a918e':'#29263e');
 rect(310,9,3,132,day?'#82736e':'#211e36');
 for(let x=316;x<W;x+=16)rect(x,10,1,125,day?'#887e7e':'#342e48');
 // left window frame
 rect(17,17,155,110,'#211c34');rect(20,19,149,105,day?'#725a4b':'#65506b');
 rect(24,22,141,98,day?'#f1ca9d':'#181e43');
 // sky bands
 const sky=day?['#e7af91','#efc4a1','#f2d7aa','#b2b6a9']:['#1d214a','#292753','#39305d','#61486f'];
 for(let i=0;i<4;i++)rect(26,24+i*20,137,20,sky[i]);
 // distant moon and clouds
 if(day){rect(113,34,17,17,'#fbe4a7');rect(110,39,23,9,'#fbe4a7');rect(116,31,11,23,'#fbe4a7');}
 else {rect(110,37,22,17,'#ead7b1');rect(115,32,12,27,'#ead7b1');rect(107,42,28,8,'#ead7b1');rect(125,31,13,12,sky[0]);rect(127,43,10,5,sky[1]);for(let i=0;i<36;i++){let x=29+Math.floor(noise()*130),y=27+Math.floor(noise()*61);if(noise()>.2){const bright=(phase+3*i)%38<8;px(x,y,bright?'#f3dbac':'#a5a1c0');if(i%8===0&&bright){rect(x-1,y,3,1,'#d7c9cb');rect(x,y-1,1,3,'#d7c9cb');}}}}
 const cloud=day?'#f6d8b8':'#4a3d67',drift=wave(180,18),drift2=wave(220,12);rect(32+drift,49,32,3,cloud);rect(37+drift,46,19,4,cloud);rect(60-drift2,63,34,3,cloud);rect(66-drift2,60,19,4,cloud);
 // distant hills & harbor buildings
 poly([[26,93],[35,81],[44,81],[44,77],[59,77],[59,82],[73,82],[73,88],[88,88],[88,93],[107,83],[126,83],[126,78],[142,78],[142,86],[163,86],[163,119],[26,119]],day?'#97958d':'#383453');
 rect(26,105,137,14,day?'#769f98':'#242c4b');
 for(let i=0;i<15;i++){let x=26+i*9,h=5+Math.floor(noise()*23);rect(x,104-h,8,h,day?'#857774':'#22223f');if(i%3===0)rect(x+2,105-h,4,1,'#c19b9b');for(let y=104-h+3;y<101;y+=5){if(noise()>.25)rect(x+2,y,2,2,day?'#e8bf8f':'#e3ad7a');if(noise()>.5)rect(x+5,y,1,2,day?'#e6d0aa':'#877796');}}
 for(let i=0;i<28;i++){let x=26+Math.floor(noise()*133),y=106+Math.floor(noise()*12);rect(x,y,2+Math.floor(noise()*5),1,day?'#a7b5a5':'#735877');}
 // center muntins and sill
 rect(91,22,4,98,day?'#846c57':'#63526f');rect(92,22,1,98,day?'#bc9c78':'#a78ca2');rect(24,73,141,3,day?'#8c6e55':'#63526f');
 rect(15,120,160,7,'#201b31');rect(12,119,167,4,day?'#af8568':'#7c647e');
 // desk calendar & art
 rect(187,16,42,33,'#211c34');rect(190,19,36,27,'#ab8a79');rect(193,22,30,21,'#dac5a5');
 rect(196,28,24,12,'#87958f');poly([[196,39],[201,31],[204,31],[204,29],[211,37],[216,30],[220,36],[220,40]],'#6e797a');rect(212,25,4,4,'#f5dfab');
 rect(240,19,47,46,'#211c34');rect(243,22,41,40,day?'#f1d8bf':'#dbbfa7');rect(243,22,41,7,'#946c75');
 for(let row=0;row<4;row++)for(let col=0;col<6;col++)rect(247+col*6,33+row*6,3,3,(row===1&&col===3)?'#ac5469':'#967f83');
 rect(259,12,9,7,'#3b2a43');rect(261,11,5,8,'#ad9d94');
 // hanging shelf and books
 rect(321,17,70,89,'#19192d');rect(325,20,62,84,'#4d4054');
 rect(325,48,62,3,'#80606c');rect(325,76,62,3,'#80606c');
 const books=(x,y,bookset)=>{bookset.forEach(([w,h,c],i)=>{rect(x,y-h,w,h,'#251f37');rect(x+1,y-h,w-2,h-1,c);rect(x+2,y-h+3,w-4,1,'#ccb1a5');rect(x+2,y-4,w-4,1,'#4c3b53');x+=w;});};
 books(327,48,[[7,21,'#a86172'],[8,19,'#627e80'],[7,24,'#d29b6d'],[7,17,'#8f829c'],[8,25,'#9a7e65']]);
 books(329,76,[[9,17,'#758e83'],[6,22,'#bd8a71'],[8,20,'#9b5871'],[9,16,'#9a92ae'],[7,23,'#dcb38a'],[6,20,'#c58177']]);
 rect(331,88,20,9,'#b88e7b');rect(334,84,14,5,'#e0b69a');rect(358,86,22,13,'#3b2848');rect(361,89,16,7,'#afa0a3');rect(366,91,4,3,'#493d58');
 rect(320,106,72,5,'#231d32');
 // paper pendant lamp switch
 rect(299,11,1,62,'#18172a');rect(295,72,9,8,'#6c5063');rect(297,80,5,3,'#d8bd9f');
 // desk floor rug 
 rect(71,181,252,57,'#2a233b');rect(75,178,244,56,day?'#d7a28d':'#946b83');
 rect(80,183,234,46,day?'#b77e78':'#5d496e');rect(85,187,224,38,day?'#d7a28d':'#7e5d79');
 for(let x=80;x<314;x+=7){rect(x,176,3,4,'#d7afac');rect(x,234,3,4,'#d7afac');}
 for(let x=96;x<300;x+=22){rect(x,196,2,20,'#ae8a9b');rect(x-4,205,10,2,'#ae8a9b');}
 // desk shadows & legs
 rect(42,213,282,5,'#2b2338');rect(47,137,10,76,'#231f35');rect(52,142,4,67,'#654969');
 rect(283,137,30,64,'#39283e');rect(285,142,25,53,'#8f636d');rect(287,145,21,15,'#745065');rect(287,163,21,15,'#745065');rect(287,181,21,12,'#745065');
 for(let y of [151,169,187])rect(295,y,6,2,'#d9b39c');
 // desk tabletop
 rect(35,137,285,8,'#2b233b');rect(35,132,285,6,'#ad7b73');rect(39,129,277,4,'#d9ab8b');rect(37,139,281,3,'#75516a');
 // lamp
 rect(65,123,31,7,'#372b3e');rect(70,121,21,3,'#b28d79');
 rect(79,85,4,37,'#a38d83');rect(76,84,6,5,'#362c4b');
 poly([[69,78],[61,95],[97,95],[89,78]],'#e5ae79');rect(70,76,19,3,'#f4d5a4');rect(61,94,36,3,phase%40<4?'#f5cf92':'#fbe0a2');
 if(!day){g.globalAlpha=.058+wave(50,3)*.006;poly([[61,97],[97,97],[141,131],[16,131]],'#fff4bd');g.globalAlpha=.045;poly([[66,97],[92,97],[123,131],[35,131]],'#fff4bd');g.globalAlpha=1;}
 // monitor mechanical keyboard    
 rect(156,73,87,52,'#251f38');rect(160,75,79,44,'#81687c');rect(164,79,71,36,'#1e233f');
 rect(166,80,67,6,'#3d4760');rect(170,82,2,2,'#e8b879');rect(175,82,2,2,'#ca8592');rect(180,82,2,2,'#9bb9ac');
 const ls=['#a9c6ae','#a5a3ce','#e2bb91','#87adbb'];for(let i=0;i<6;i++){rect(169,90+i*3,3,1,'#686c95');rect(175+(i%3)*4,90+i*3,17+(i*7)%25,2,ls[i%4]);}
 if(active&&phase%10<5){rect(204+((Math.floor(phase/10)%3)*4),105,2,3,'#f5d6a4');}else if(!active&&phase%18<9)rect(198,105,1,3,'#d8b48d');
 rect(192,125,14,5,'#4c374d');rect(184,128,30,3,'#2d233c');
 rect(166,127,61,4,'#d2b6a4');for(let x=170;x<224;x+=4)rect(x,127,2,2,'#705a75');
 // books, cup, letter
 rect(111,120,34,9,'#443247');rect(113,121,29,6,'#d9a78b');rect(116,116,28,5,'#936d80');rect(119,115,25,2,'#dcc3ac');
 rect(256,114,14,15,'#2d2337');rect(258,115,10,12,'#b6a790');rect(268,118,6,7,'#b6a790');rect(270,120,2,3,'#382d45');rect(257,114,11,2,'#7d5c4e');rect(253,128,22,2,'#9e8c9a');
 for(let j=0;j<3;j++){const rise=(phase+j*5)%15;const x=260+j*3+((rise%4)>1?1:0);g.globalAlpha=.9-rise*.045;rect(x,111-rise,1,3,day?'#e9d3ad':'#e5c8ad');if(rise>6)rect(x+1,110-rise,1,1,day?'#e9d3ad':'#e5c8ad');}g.globalAlpha=1;
 rect(277,123,30,7,'#3f3049');rect(277,121,28,7,'#d5bda5');rect(281,124,20,1,'#a3838d');
 // tall side plant 
 rect(16,190,25,24,'#31283c');rect(18,189,21,20,'#805969');rect(15,186,27,5,'#b08889');rect(27,154,2,32,'#7e9f84');
 const leaf=(x,y,w,h,c)=>{rect(x+2,y,w-4,h,c);rect(x,y+2,w,h-4,c);};
 leaf(17,153,15,11,'#789988');leaf(26,143,14,12,'#9fba99');leaf(12,163,16,12,'#507d79');leaf(28,163,18,10,'#7f9b83');leaf(20,138,11,14,'#668d7a');
 // character from behind, silhouette at desk
 const breath=wave(active?18:40,1);g.save();g.translate(0,-breath);
 rect(173,139,54,61,'#29223a');
 rect(180,102,36,5,'#1b192a');rect(175,107,46,8,'#271f36');rect(173,115,50,14,'#2a2238');
 rect(178,129,40,12,'#302437');rect(186,138,27,8,'#aa827d');
 rect(176,145,46,13,'#58737b');rect(171,151,56,26,'#476474');rect(175,177,49,14,'#526d79');rect(178,151,7,27,'#66858a');rect(214,151,7,28,'#3d576c');
 // shoulders and hair highlights
 rect(182,106,15,3,'#5c4352');rect(178,112,6,9,'#5b4656');rect(207,107,7,4,'#493949');
 rect(174,156,4,21,'#3b5267');rect(224,156,4,18,'#354b60');
 // shoulders, elbows and visible hands on the keyboard, alternately typing
 rect(165,153,10,9,'#476474');rect(164,140,8,16,'#54727c');rect(162+(active?phase%3:0),137-(active?phase%2:0),10,5,'#b68a80');
 rect(225,152,11,10,'#476474');rect(229,140,8,16,'#54727c');rect(227-(active?phase%3:0),137-(active?(phase+1)%2:0),10,5,'#b68a80');g.restore();
 // back of chair
 rect(169,172,57,5,'#261f38');rect(165,177,65,36,'#251e36');rect(171,178,53,30,'#7c536d');rect(174,181,47,21,'#9a6982');
 rect(179,183,37,2,'#c9989c');rect(182,188,31,2,'#8e5f78');
 rect(168,211,59,5,'#493a50');rect(195,214,7,13,'#251f35');rect(175,226,46,4,'#251f35');rect(176,229,6,5,'#171a31');rect(215,229,6,5,'#171a31');
 // cozy decor unlocked
 if(equipped.includes('fern')){rect(128,130,15,3,'#2c263d');rect(130,122,11,8,'#c37670');rect(134,108,2,14,'#8fa77b');leaf(126,105,10,7,'#85af82');leaf(134,101,10,8,'#a9bd88');leaf(136,111,12,7,'#73987c');}
 if(equipped.includes('cat')){rect(104,211,39,7,'#201e34');rect(109,203,33,12,'#dab28c');rect(104,208,33,6,'#d6a888');rect(137,199,8,14,'#ca9984');rect(137,196,3,5,'#bd8a76');rect(143,198,3,5,'#bd8a76');rect(141,205,2,1,'#483843');rect(106,204-wave(28,1),5,7,'#b1877d');}
 if(equipped.includes('stars')){for(let x=182;x<305;x++){let y=4+Math.floor(7*Math.sin((x-181)*Math.PI/123));px(x,y,'#d8b59f');if(x%18===0){rect(x-2,y+2,5,3,'#e7ba83');rect(x,y+1,1,5,'#ffe6a2');}}}
 if(equipped.includes('globe')){rect(332,126,27,4,'#2f263c');rect(343,118,5,9,'#bc9d89');rect(335,104,23,14,'#738f9a');rect(339,100,15,21,'#738f9a');rect(340,103,7,5,'#93bca1');rect(347,108,7,7,'#819c79');rect(336,111,6,5,'#8caf95');}
 // small floor box and slippers
 rect(346,200,35,26,'#261e34');rect(348,199,31,23,'#9d6e66');rect(348,199,31,6,'#c69580');rect(360,205,7,4,'#d5ae94');rect(330,230,12,4,'#b28894');rect(345,230,12,4,'#b28894');
 // frame edges
 rect(0,0,W,3,'#19182c');rect(0,0,3,H,'#19182c');rect(W-3,0,3,H,'#19182c');rect(0,H-3,W,3,'#19182c');
}
