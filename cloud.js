// 雲の層:水面と同じように1枚の板を敷き、雲のような形を網点(丸い点が濃さで大きくなって融け合う)で描く。
// uOpen = まん中から晴れていく半径(m)。uFill = 晴れ間の外を埋める濃さ(1 で一面の雲)。開けながら uFill を下げると「ブワッ」と広がって、外には雲のかたまりだけが残る。あとで遠くの雲としても使う。
export function makeCloudMat(THREE){
  return new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,
    uniforms:{uT:{value:0},uOpen:{value:0},uCen:{value:new THREE.Vector2()},uDen:{value:.7},uCell:{value:3.2},uScale:{value:.011},
      uCol:{value:new THREE.Color('#f6f3ec')},uShade:{value:new THREE.Color('#c3cfcb')},uAl:{value:1},uEdge:{value:70},uFill:{value:1},uScr:{value:0},uRes:{value:new THREE.Vector2(1,1)},uRu:{value:165}},
    vertexShader:'varying vec2 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader:`precision highp float;varying vec2 vP;uniform float uT,uOpen,uDen,uCell,uScale,uAl,uEdge,uFill,uScr,uRu;uniform vec2 uRes;uniform vec2 uCen;uniform vec3 uCol,uShade;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec2(17.1,9.3);a*=.5;}return s;}
    vec2 cell(vec2 p){vec2 i=floor(p),f=fract(p);float d1=8.,g=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)),r=o+vec2(h(i+o),h(i+o+17.))*.7+.15-f;float d=dot(r,r);if(d<d1){d1=d;g=h(i+o+3.1);}}return vec2(sqrt(d1),g);}
    void main(){vec2 q=vP*uScale+vec2(uT*.012,uT*.006);
      // ゆらゆら:雲の形をゆっくり揺らす
      q+=.035*vec2(sin(uT*.55+vP.y*.013),cos(uT*.43+vP.x*.011));
      // 雲のかたまり:もこもこの濃さ
      float c=fbm(q)+.35*fbm(q*2.7-vec2(uT*.02,0.));c=c-1.05+uDen;
      // まん中から晴れる:ふちはもこもことゆがむ
      // uScr=1 のときは画面の形に合わせて晴れる(画面のふち=uRu、すみはその約1.4倍)ので、晴れたあとも画面の端に雲が少し残る
      vec2 sp=(gl_FragCoord.xy/uRes-.5)*2.;float r0=mix(length(vP-uCen),length(sp)*uRu,uScr);
      float r=r0+(fbm(vP*.012+3.+vec2(uT*.03,-uT*.022))-.5)*uEdge*1.6+sin(uT*.5+atan(sp.y,sp.x)*3.)*uEdge*.12*uScr;float op=smoothstep(uOpen-uEdge*1.5,uOpen,max(r,0.));
      float cov=max(clamp(c*2.2,0.,1.),uFill)*op;
      // 網点:点が濃さで大きくなり、となりと融け合う。濃い所(雲の芯)は明るく、うすい所はかげの色
      // 点は大きめで、すぐ融け合ってすき間が少ない。雲の端(うすい所)だけ点が小さくなる
      vec2 ce=cell(vP/uCell);float body=smoothstep(.02,.5,cov);float rad=.95*sqrt(body),aa=fwidth(ce.x)*1.2;float dm=1.-smoothstep(rad-aa,rad+aa,ce.x);if(body>.97)dm=1.;if(cov<.03)dm=0.;
      if(dm<.01)discard;vec3 col=mix(uShade,uCol,clamp(.4+smoothstep(-.45,.45,c)*.6+(ce.y-.5)*.06,0.,1.));
      // 雲の端はうっすら透ける
      gl_FragColor=vec4(col,dm*uAl*mix(.28,1.,smoothstep(.08,.75,cov)));}`});
}
