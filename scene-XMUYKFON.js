import{$ as Fg,$a as dx,A as ix,Aa as Kw,Ab as Ef,B as qw,Ba as k,C as Wx,Ca as W,D as ug,Da as J,E as Xx,Ea as Fv,Eb as Gv,F as Mw,Fa as L,Ga as n,H as Qf,Ha as sw,Hb as Ag,I as yg,Ib as Xf,J as Wf,Jb as EU,K as Cw,Kb as ff,L as Yw,La as $v,Lb as ox,M as Xw,Ma as sx,Mb as uU,N as gw,Na as dv,Nb as Yg,O as ig,Oa as Ix,Ob as Zg,P as uw,Pa as sg,Pb as Xv,Q as Rf,Qa as Ig,Qb as Hv,R as Dv,Rb as sv,S as hv,Sa as jg,T as Fw,Ta as vx,U as Ev,Ua as zf,V as _w,Va as rf,W as uv,Wa as $x,X as Zw,Xa as Cv,Y as af,Ya as tv,Z as DU,Za as Bf,_ as Wg,_a as Sv,a as Uv,ab as Ff,b as rw,ba as Lw,bb as cv,c as eU,ca as $g,cb as $f,da as yv,db as Df,e as Vg,ea as dg,eb as Rw,f as Tg,fa as Cg,fb as mw,g as VU,ga as tg,gb as Jw,hb as hU,i as gf,ia as aw,ib as Rg,j as Dg,ja as Sg,k as gv,kb as rg,l as Hw,la as cg,lb as Gf,m as kw,ma as iv,n as ev,na as Fx,nb as hf,o as hg,oa as zg,ob as jx,p as Vv,pb as nw,q as Pw,qa as Gg,qb as Iw,r as yx,ra as Xg,rb as Tw,s as TU,sa as Hx,sb as Sw,t as wx,ta as Hg,tb as Bg,u as yf,ua as fx,ub as yw,v as jf,vb as wf,w as lw,wb as zw,x as Tv,xa as Wv,xb as Ux,y as Bw,ya as xx,yb as Rx,z as Eg,zb as zv}from"./scene-UNCTFJ4E.js";import{c as N}from"./scene-EYV3AJYB.js";var yU={stance:5.6,walk:3.8,scoot:4.6,stairs:4.8,herring:4.4,fall:3.4,rise:6.4,straight:5.6,wedge:5.4,brake:5,wedgeTurn:5.6,traverse:5,sideSlip:4.8,garland:5.6,stem:4.8,parallel:4.4,stop:3.2,poles:4.2,short:3.6,carve:3.8,linked:4.4,bumps:3.6,chair:10,magic:8,carry:10.8},sT=Object.keys(yU).filter(w=>!["chair","magic","carry"].includes(w)),uf=w=>Object.hasOwn(yU,w)?yU[w]:5,IT=new Set(["traverse","sideSlip","garland","stem","parallel","stop","poles","short","carve","linked","bumps"]);function kx(w,f=!1){let x=w==="chair"||w==="magic"?-1:w==="carry"?1:0,v=!["kit","boots","carry"].includes(w);return{left:v&&(w!=="scoot"||!f),right:v&&(w!=="scoot"||f),poles:IT.has(w)||!!x,...x?{paired:f?-x:x}:{}}}var o=(w,f,x)=>L((w-f)/(x-f)),Af={y:.122,z:.072};function mf(w){let f=o(w,.395,.49)-o(w,.888,.945),x=o(w,.49,.611)-o(w,.82,.883),v=o(w,.51,.619)-o(w,.758,.869);return{seat:f,lift:x,bar:v}}function Jg(){return{hips:W(0,.931,-.128),pelvis:W(.09,0,0),chest:W(.34,0,0),gaze:W(.1,0,0),bend:0,boards:void 0,feet:Kw.map(w=>({s:w,x:.151*w,z:0,lift:0,edge:0,yaw:0,pitch:0})),arms:Kw.map(w=>({s:w,offset:W(.158*w,-.366,.283),fixed:W(),weight:0,hint:W(.51*w,-.43,-.88),palm:0,wrist:void 0,wristWeight:1}))}}function df(w,f){w.hips.set(0,.996-.095*f,-.062-.096*f),w.chest.x=.147+.254*f,w.pelvis.x=.048+.074*f,w.gaze.x=.076+.067*f}function Qw(w,f,x,v){for(let U of w.arms)U.offset.set(f*U.s,-x,v)}function xf(w,f,x=.159,v=0){w.bend=f/.931;for(let U of w.feet)U.x=U.s*x,U.z=U.s*v,U.edge=f}var{sin:Bx,cos:of}=Math,Gw=(w,f,x,v,U)=>o(w,f,x)-o(w,v,U),ww=(w,f,x,v)=>Gw(w,f,x,x,v);function Iv(w,f,x){let v=J((w-f)/(x-f));return Math.max(0,w-x)+(x-f)*v*v*v*(1-.5*v)}function Rv(w){return .94*uf("scoot")*(Iv(w,.28,.405)-Iv(w,.72,.87))}function WU(w){return[.226*o(w,.565,.632),.198*o(w,.678,.736)]}function FU(w){let f=.3*o(w,.246,.331),x=.3*o(w,.328,.412);return{z:uf("magic")*(.876*Iv(w,.272,.415)+.862*Iv(w,.728,.851))+(f+x)*.5,stride:(f-x)*.5}}function lx(w,f){return w==="stairs"?[.18*o(f,.295,.453),.18*o(f,.789,.947)]:w==="herring"?[.195*o(f,.288,.455)+.24*o(f,.765,.853),.39*o(f,.544,.692)+.045*o(f,.902,.977)]:[.272*o(f,.255,.485),.272*o(f,.735,.966)]}function $U(w){let[f,x]=lx("herring",w),v=o(w,.004,.225),U=v-o(w,.765,.853),g=v-o(w,.902,.977),V=.15+(.084+.184*f)*U,e=-.15-(.084+.184*x)*g;return{x:(V+e)/2,width:(V-e)/2,angles:[.182*g,.182*U]}}var dU=w=>o(w,.252,.49)-o(w,.682,.94),rv=.246,ef={parallel:w=>(w-.158)*k/.752,poles:w=>(w-.511)*k/.367,short:w=>2*k*(w-.151),carve:w=>(w-.149)*k/.793,linked:w=>2*k*w},iU=-1.166,ng=12.6,jv=.546;function Cf(w,f){switch(w){case"stairs":case"sideSlip":case"clip":return k/2;case"herring":return k;case"fall":return-.89+(iU+.89)*o(f,.119,.669);case"rise":return iU+(-k/2-iU)*o(f,.256,.47);case"wedgeTurn":return 1.112*o(f,.212,.741)-.704*o(f,.744,1.035);case"traverse":return k/2-.383*o(f,.234,.454)+.553*o(f,.652,.948);case"garland":return 1.335-.612*ww(f,.215,.463,.703)-.414*ww(f,.717,.859,.998);case"stem":return-1.12+1.74*o(f,.335,.986)+.5*rv*(o(f,.252,.49)+o(f,.682,.94));case"parallel":return-.89*of(ef.parallel(f));case"stop":return k/2*o(f,.233,.648);case"poles":return-.593*of(ef.poles(f));case"short":{let x=ef.short(f);return-.688*of(x)+.028*of(3*x)}case"carve":return-.89*of(ef.carve(f));case"linked":return-.922*of(ef.linked(f));case"bumps":return-.215+.575*o(f,.442,.81);default:return 0}}function jT(w,f,x){let v=(U,g,V,e)=>Gw(f,U,g,V,e);switch(w){case"fall":return[1.42*(1-o(f,.374,.789)),x+.07];case"straight":return[3.24*v(.337,.586,.708,.977),0];case"wedge":return[(2.52-.82*v(.239,.57,.759,1))*(1-o(f,.764,.991)),0];case"brake":return[3.15*(1-o(f,.326,.774)),0];case"wedgeTurn":return[2.92-.9*ww(f,.379,.708,.999),x-.094*ww(f,.14,.426,.794)];case"traverse":return[3.12*v(.21,.426,.701,.989),x];case"sideSlip":return[1.47*v(.316,.533,.697,.921),0];case"garland":return[(3.09+.94*(1.335-x))*(1-o(f,.883,.998)),x];case"stem":return[3.56-.7*o(f,.713,.989),x-.105*dU(f)];case"parallel":return[5.72-.74*x*x,x-.173*Bx(ef.parallel(f))];case"stop":return[4.65*(1-o(f,.354,.783)),x*.09];case"poles":return[4.1,x-.118*Bx(ef.poles(f))];case"short":return[4.82,.535*x-.137*Bx(ef.short(f))];case"carve":return[10.46-.77*x*x,x];case"linked":return[9.94-.68*x*x,x];case"bumps":return[ng/uf(w),x];case"chair":return[1.12*v(.166,.24,.326,.397)+1.85*v(.406,.593,.799,.915)+2.46*o(f,.853,.965),0];default:return[0,0]}}var bg=new Map,rx=1200;function RT(w,f){let x=bg.get(w);if(!x){x=new Float64Array(2*(rx+1));let V=uf(w)/rx;for(let e=1;e<=rx;e++){let D=(e-.5)/rx,[T,h]=jT(w,D,Cf(w,D));x[e*2]=x[e*2-2]+V*T*Bx(h),x[e*2+1]=x[e*2-1]+V*T*of(h)}bg.set(w,x)}let v=f*rx,U=Math.min(rx-1,Math.floor(v)),g=v-U;return{x:x[2*U]*(1-g)+x[2*U+2]*g,z:x[2*U+1]*(1-g)+x[2*U+3]*g}}function kf(w,f,x=!1){let v=J(f),U=Cf(w,v),g=x?-1:1;if(w==="carry"){let[D,T]=WU(v);return{x:0,z:.5*(D+T),yaw:0}}if(w==="magic")return{x:0,z:FU(v).z,yaw:0};if(w==="scoot")return{x:0,z:Rv(v),yaw:0};if(w==="walk"||w==="stairs"||w==="herring"){let[D,T]=lx(w,v);return{x:w==="herring"?-g*$U(v).x:0,z:.5*(D+T)*(w==="walk"?1:-1),yaw:U*g}}let{x:V,z:e}=RT(w,v);return{x:V*g,z:e,yaw:U*g}}function CU(w,f,x,v=!1){let U=J(w),g=v?-f:f,V=x,e=(U-jv)*ng,D=Cf("bumps",U)-Cf("bumps",jv),T=V*of(D)-g*Bx(D),h=g*of(D)+V*Bx(D),y=g*g+V*V;if(y>=64||y<=1)return 0;let u=Math.exp(-(e*e)/2.66);return .226*(Math.exp(-((e+T)**2)/2.66-h*h/15.4)-u)*o(y,1,2.56)*(1-o(y,30.25,64))}function Qg(w,f){let[x,v]=WU(f),U=Gw(f,.535,.565,.632,.661),g=Gw(f,.652,.678,.736,.756),V=ww(f,.591,.667,.751)-ww(f,.466,.533,.611),e=o(f,.035,.182),D=o(f,.252,.362),T=o(f,.335,.491),h=o(f,.787,.928),y=o(f,.839,.914),u=o(f,.93,.98),i=o(f,.902,.936),d=ww(f,.518,.556,.626),t=ww(f,.022,.128,.272);w.hips.set(-.035*(1-D)+.052*V-.034*h,.904-.043*t+.048*D-.018*(U+g)-.495*h,-.107-.045*t+.033*D-.181*h),w.pelvis.set(.097+.153*h,-.12*(1-T)-.027*h,-.04*h),w.chest.set(.31+.113*t-.099*D+.559*h,-.241*(1-T)-.1*h,-.047*(1-T)-.44*h),w.gaze.set(.314+.262*t-.199*D+.568*h,-.51*(1-T)+1.131*d-.312*h,.013*V);for(let Q of w.feet){Q.z=Q.s*.5*(x-v),Q.lift=.041*(Q.s===1?U:g);let b=Q.s===1?o(f,.565,.632):o(f,.678,.736);Q.x=(.157+(Q.s===1?.081:.116)*b)*Q.s,Q.yaw=.172*b*Q.s}let F=n(w.chest.x,w.chest.y,-w.chest.z),E=sw(w.hips,F,-.194,.477,.002),$=-k*.5*(1-T)+.049*T*(1-h),C=n($),S=W(0,0,1).applyQuaternion(C),c=ww(f,.287,.404,.49),G=ww(f,.732,.799,.855),z=.568,X=W(-.327-.106*D,.837+z+.116*D,.345).lerp(W(E.x-.007,E.y+.0669,E.z+.247),T).add(W(-.162*c-.122*G,.235*c+.102*G,0));X.x+=(-.517-X.x)*o(f,.748,.825),X.y+=(.168-X.y)*h,X.z+=(.123-X.z)*h;let I=.5*k*y*(1-u);X.y=X.y*(1-i)+.0645*Math.sin(I)*i;let H=X.clone().addScaledVector(S,-z),s=C.clone().multiply(n(0,0,.5*k*y)),r=W(0,1,0).applyQuaternion(s),B=.001+.048*(1-e),A=.024*ww(f,.014,.111,.226);w.boards=[-1,1].map(Q=>{let b=H.clone().addScaledVector(r,-Q*B);Q===1&&b.addScaledVector(S,A),b.x-=Q*.089*Math.sin(.5*k*u);let q=Q===-1?I:k+.5*k*y+.5*k*u,Z=C.clone().multiply(n(0,0,q));return{s:Q,base:b,rot:Z}});let j=w.arms[0];j.weight=1,j.fixed.copy(X).addScaledVector(r,.022*(1-y)+.049*(1-e)),j.fixed.y+=.022*y+.052*i+.087*o(f,.976,1),j.fixed.x-=.027*(1-u),j.hint.set(-.633,-.891,-.134).lerp(W(-.967,-.13,-.47),o(f,.691,.791)).lerp(W(-.633,.071,.996),o(f,.851,.922)),j.wrist=Gf(W(1,0,0),S);let Y=w.arms[1],R=1-o(f,.186,.344);Y.offset.set(.174+.067*h,-.313+.354*h,.183+.136*h),Y.weight=R,Y.fixed.set(-.236+.008*t,1.107+.028*e,.392+.049*(1-e)),Y.hint.set(.698,-.445,-.367)}var{sin:Bv,cos:Av,PI:ag}=Math;function rT(w,f,x){let[v,U]=lx(f,x),g=.5*(v-U),V=-.066*ww(x,.06,.258,.438)+.115*Gw(x,.382,.624,.804,.985);w.hips.set(V,.963-.024*g/.136,-.106-.021*g/.136),w.gaze.y=.256*ww(x,.01,.106,.242),w.pelvis.y=-.65*g,w.chest.set(.242+.078*g/.136,.53*g,-.215*V);for(let e of w.feet)e.z=e.s*g;for(let e of w.arms)e.offset.set(.15*e.s,-.401+.028*g/.136,.257-1.128*e.s*g)}function BT(w,f){let[x,v]=w.feet,U=ww(f,.211,.392,.55),g=Gw(f,.283,.478,.715,.918),V=Gw(f,.402,.495,.695,.807),e=Rv(f),D=o(f,.408,.642),T=o(f,.69,.804);x.lift=.063*V,x.pitch=.379*ww(f,.324,.483,.642)-.066*ww(f,.642,.706,.805),x.yaw=-.115*(1-o(f,.431,.668));let h=.157*(1-Av(x.pitch));x.x=-.207-.029*V+h*Bv(x.yaw),x.z=(.065-e)*(1-D)+.066*D+T*(Rv(.81)-e)+h*Av(x.yaw),v.x=.094,w.hips.set(.024+.081*g+.049*ww(f,.164,.286,.408),.944-.074*U-.039*g,-.114-.023*U),w.chest.set(.274+.153*U+.049*g,.094*(U-g),.04*g),w.pelvis.y=-.037*U+.048*g,w.gaze.set(.113+.18*(1-o(f,.04,.207)),.17*ww(f,.006,.089,.227),0);for(let y of w.arms)y.offset.set(y.s*(.154+.092*g),-.383+.097*g,.254-.152*y.s*U+.065*y.s*g)}function AT(w,f,x){let[v,U]=lx(f,x),g=f==="stairs",V=g?Gw(x,.254,.294,.454,.496):Gw(x,.239,.287,.456,.502)+Gw(x,.724,.764,.853,.882),e=g?Gw(x,.735,.787,.948,.992):Gw(x,.49,.543,.692,.732)+Gw(x,.868,.901,.977,1),D=g?-.085*Gw(x,.061,.224,.339,.491)+.144*Gw(x,.439,.661,.797,.99):-.126*ww(x,.074,.25,.451)+.122*ww(x,.385,.535,.693)-.116*ww(x,.634,.741,.821)+.088*ww(x,.808,.9,.989),T=.5*(v-U),h=$U(x);for(let y of w.feet){let u=y.s,i=u===1?V:e;y.x=u*(g?.15+T:h.width),y.z=g?u*.024:u*T;let d=u===1?.246-.209*Gw(x,.093,.24,.462,.61):.252+.125*Gw(x,.388,.621,.723,.953)-.099*Gw(x,.694,.767,.949,.998);y.yaw=g?0:u*h.angles[u===1?1:0],y.edge=g?d:-y.yaw*(1-.754*i),y.lift=(g?.066:.057)*i,y.pitch=g?0:-.022*i}w.bend=g?(w.feet[0].edge+w.feet[1].edge)/1.862:0,w.hips.set(D,.943-.025*(V+e)-.017*(g?0:o(x,.004,.225)-o(x,.914,1)),-.106-.029*(V+e)),w.chest.set(.296+.07*(V+e),g?-.102:.4*T,.19*D),w.pelvis.set(.094,g?-.087:-.443*T,.114*D),w.gaze.set(.12+.114*(V+e),g?.612*Gw(x,.006,.19,.68,.91):-.064*T,0);for(let y of w.arms){let u=g?.061*(V-e):T;y.offset.set(y.s*(g?.251:.192),-.341+.058*(V+e),.226-y.s*u)}}function YT(w,f){let x=o(f,.207,.428),v=o(f,.701,.951),U=ww(f,.331,.5,.675);df(w,.464+.301*x+.165*U-.238*v+.21*ww(f,.717,.844,.973)),w.gaze.y=.59*ww(f,.007,.074,.148)-.52*ww(f,.125,.181,.254)+.266*ww(f,.88,.956,1.023),w.gaze.x=.076+.041*x,w.pelvis.y=.062*ww(f,.005,.101,.207),w.chest.y=.15*w.gaze.y;for(let g of w.feet)g.x=g.s*(.163-.012*x);Qw(w,.172,.397-.051*x,.178+.151*x-.042*v)}function ZT(w,f){let{seat:x,lift:v,bar:U}=mf(f),g=ww(f,.254,.352,.485),V=ww(f,.801,.9,.984),e=Gw(f,.47,.512,.584,.64)+Gw(f,.731,.758,.846,.919);w.hips.set(0,.957-.363*x+.349*v,-.099-.349*x+.046*V),w.pelvis.x=.104+.091*x,w.chest.set(.287-.167*x+.19*ww(f,.385,.439,.528)+.353*V,-.589*g,0),w.gaze.set(.06+.104*V,-1.492*g+.323*ww(f,.496,.54,.601),0);for(let d of w.feet)d.lift=.349*v,d.pitch=-(.056+.105*o(f,.754,.827))*v,d.x=d.s*(.126+.017*x);w.arms[0].offset.set(-.169,-.349+.025*x,.235+.058*x);let D=w.arms[1];D.offset.set(.093-.061*x,-.319+.114*x+.494*e*(1-U),.234+.105*x+.074*e);let T=sw(w.hips,n(w.chest.x,w.chest.y,-w.chest.z),.194,.477,.002),h=.66*ag*(1-U),y=w.hips.y-Af.y+.495-.13*Av(h)+.737*Bv(h),u=w.hips.z-Af.z-.22+.737*Av(h)+.13*Bv(h),i=W(0,y-T.y,u-T.z).normalize();D.weight=o(U,.021,.53),D.fixed.set(T.x,y,u).addScaledVector(i,-.1588),D.wrist=Gf(W(0,i.z,-i.y),i.clone().negate()),D.wristWeight=D.weight}function mg(w,f,x){switch(f){case"stance":{let v=o(x,.495,.672);df(w,.168+.507*o(x,.213,.465)+.384*ww(x,.734,.854,.985)),w.gaze.x=.091+.16*ww(x,.001,.08,.24),w.hips.x=.068*(ww(x,.865,.938,.998)-ww(x,.743,.813,.885)),w.chest.z=.24*w.hips.x;for(let U of w.feet)U.x=.15*U.s;Qw(w,.132+.05*v,.561-.217*v,.065+.262*v);break}case"walk":rT(w,f,x);break;case"scoot":BT(w,x);break;case"stairs":case"herring":AT(w,f,x);break;case"straight":YT(w,x);break;case"chair":ZT(w,x);break;case"magic":{let v=FU(x).stride;for(let g of w.feet)g.z=v*g.s;let U=ww(x,.235,.352,.494)+ww(x,.762,.876,1.02);df(w,.363+.38*U),w.gaze.y=.47*ww(x,.05,.118,.21),w.hips.x=.044*ww(x,.315,.372,.449)-.044*ww(x,.173,.227,.322),Qw(w,.143,.445-.085*U,.121+.176*U);break}case"carry":Qg(w,x);break;case"boots":case"kit":{let v=f==="boots"?ww(x,.731,.857,1.03):0;df(w,.227+.625*v),w.hips.y-=.036,w.gaze.x=.144+.138*v,Qw(w,.186,.563-.118*v,.04+.143*v);break}default:df(w,.389+.025*Bv(2*ag*x)),Qw(w,.163,.505,.148),f==="clip"&&xf(w,0,.148)}}function og(w,f,x,v){if(["fall","rise","chair","carry","magic","boots","clip","kit"].includes(f))return;let U=f==="linked"||f==="short",g=w.bend,V=L(x/.108)*L((1-x)/.108),e=x*uf(f),D=2*k*x,T=Math.sin(e*1.442+.21)+.235*Math.sin(e*2.742+.641),h=Math.sin(U?D*2-.35:D*1.478-.27),y=Math.cos(U?D+.49:D*.81-.15),u=Math.min(1,Math.abs(g)),d=["walk","scoot","herring","stairs"].includes(f)?.62:1,t=L((v-.038)/.25),F=V*d*t*(f==="stance"?.29:1);w.hips.y+=F*(.0026*T-.0085*u*h),w.hips.z+=F*(.0034*T+.004*h),w.pelvis.y+=F*(.009*y+.007*g),w.chest.x+=F*(.011*T+.012*u*h),w.chest.y+=F*(.019*y-.011*g),w.chest.z+=F*(.0075*Math.sin(3.97*x+.78)+.008*g),w.gaze.y+=F*(.033*y+.019*Math.sin(2.2*e+.3)+.034*g),w.gaze.x+=F*(.016*T-.013*u);for(let E of w.arms){let $=E.s,C=Math.sin(e*1.86-.39*$),S=Math.cos(D+.143*$),c=F*(1-E.weight)*(f==="stance"?.2:1);E.offset.x+=c*(.015*$*u+.009*C),E.offset.y+=c*(.016*C-.012*$*h),E.offset.z+=c*(.019*$*S+.007*T+.012*y),E.hint.x+=$*c*.065*C}}var{sin:gx,cos:kg,abs:JT}=Math;function bT(w,f,x){let v=f==="brake",U=v?o(x,.244,.657):Gw(x,.215,.502,.747,.995),g=U*(v?.276:.168),V=v?o(x,.725,.931):0,e=v?.253*U+.052*ww(x,.418,.715,.846):.118*U,T=.553-.235*ww(x,.14,.252,.384)+U*(v?.521:.285)-.229*V;df(w,T),Qw(w,.166+.039*U,.369-.031*U,.307+.044*U),w.gaze.y=v?.499*ww(x,.801,.956,1.09):0,w.gaze.x=.092+.055*U,w.bend=0;for(let h of w.feet)h.yaw=-h.s*g,h.x=h.s*(.128+.803*gx(g)),h.edge=-h.s*e}function nT(w,f){let x=Gw(f,.107,.471,.641,.811),v=o(f,.799,1.076),U=x-v,g=Cf("wedgeTurn",f),V=.16+.022*x+.016*v,e=.56+.416*ww(f,.181,.618,.815)+.211*v;df(w,e),w.hips.x=-.025*U,w.pelvis.z=.151*U,w.pelvis.y=-.163*g,w.chest.y=-.316*g,w.chest.z=-.077*U,w.gaze.y=.31*U-.265*g+.52*ww(f,.028,.096,.184)-.33*ww(f,.16,.192,.244),w.bend=.224*U;for(let D of w.feet)D.x=D.s*(.108+.824*gx(V)),D.edge=-D.s*.112+.082*U,D.yaw=-D.s*V,D.z=D.s*.021*U;Qw(w,.183,.363,.294)}function QT(w,f,x){let v=0,U=0,g=0,V=0;if(f==="traverse"){let e=o(x,.21,.435),D=o(x,.649,.951);v=.328-.146*e+.266*D,U=.822*ww(x,0,.113,.238)-.217*ww(x,.223,.345,.508)+.127*D,g=.169*(1-e)+.407*D,V=D}else if(f==="sideSlip"){let e=Gw(x,.244,.479,.684,.923);v=.357-.318*e+.055*o(x,.724,.899)+.014*ww(x,.505,.587,.673),U=-.556+.383*ww(x,.039,.15,.29),g=.42-.448*e+.089*ww(x,.744,.884,.99)}else{let e=ww(x,.214,.395,.598)+.94*ww(x,.702,.806,.935),D=ww(x,.463,.636,.738)+.841*ww(x,.832,.953,1.08);v=.218-.171*e+.165*D,U=-.181-.258*e+.367*D,g=.256-.367*e+.192*D,V=D-e}df(w,.525+g),xf(w,v,.159+.011*v,.014+.06*v),w.hips.x=.318*v,w.chest.y=-.353+.106*V,w.chest.z=-.075*v,w.pelvis.y=-.173+.049*V,w.pelvis.z=.053*v,w.gaze.y=U,w.gaze.x=.102,Qw(w,.184,-g*.05+.367,.31)}function aT(w,f){let x=Cf("stem",f),v=dU(f),U=o(f,.267,.567),g=o(f,.687,.953),V=o(f,.141,.386),e=ww(f,.354,.629,.941),D=o(f,.489,.93);df(w,.818-.43*V+.532*D);let[T,h]=w.feet;T.x=-.153-.801*gx(rv)*v,h.x=.153,T.yaw=.5*rv*v,h.yaw=-T.yaw,T.edge=-.227+.414*U+.146*D,h.edge=-.225+.165*V+.393*g,h.z=.032*(D-1+g),T.z=-h.z,w.hips.x=-.069*(1-V)-.104*e+.118*D,w.chest.y=-.282*x,w.chest.z=-.058*e+.027*D,w.pelvis.y=-.125*x,w.gaze.y=-.246*x+.265*e,w.bend=(T.edge+h.edge)*.5/.931,Qw(w,.176,.357,.287)}function mT(w,f){let x=o(f,.23,.653),v=o(f,.423,.768),U=ww(f,.415,.726,.96),g=ww(f,.238,.531,.891),V=.014+.318*v+.242*U;df(w,.373+.735*g+.353*v),xf(w,V,.161+.031*x,.043*x),w.hips.x=.257*V+.072*U,w.chest.y=-1.104*x,w.pelvis.y=-.495*x,w.pelvis.z=.042*v,w.chest.z=.084*U,w.gaze.y=-1.389*x+.329*ww(f,.022,.127,.243)+.427*o(f,.845,.996),w.gaze.x=.096,Qw(w,.179+.068*x,.352,.33)}function oT(w,f){let x=ef.parallel(f),v=gx(x),U=v*v,g=Cf("parallel",f),V=ww(f,.2,.665,.914);xf(w,.466*v,.157+.014*U,.043*v),w.hips.set(.273*v,.947-.105*U-.034*V,-.115-.057*U-.026*V),w.pelvis.set(.103,-.2*g-.031*v,.06*v),w.chest.set(.335+.154*U+.061*V,-.45*g,.057*v),w.gaze.set(.119,-.387*g+.207*v,.011*v),Qw(w,.183+.032*U,.366-.045*U,.319)}function kT(w,f){let x=ef.poles(f),v=gx(x),U=Cf("poles",f),g=v*v;xf(w,.316*v,.16,.032*v),w.hips.set(.167*v,.934-.077*g,-.123-.05*g),w.pelvis.set(.08,-.187*U,.022*v),w.chest.set(.333+.092*g,-.494*U,.047*v),w.gaze.set(.118,.154*v-.57*U,.015*v),Qw(w,.167,.331,.354)}function lT(w,f){let x=ef.short(f),v=gx(x),U=v*v,g=Cf("short",f),V=.5-.5*kg(2*x-.63);xf(w,.513*v,.141+.011*U,.027*v),w.hips.set(.244*v,.905-.084*V,-.153-.031*V),w.pelvis.set(.137,-.328*g,.053*v),w.chest.set(.459+.067*V,-.748*g,.039*v),w.gaze.set(.135,-.825*g+.089*v,.012*v),Qw(w,.171,.343,.351)}function qT(w,f){let x=ef.carve(f),v=gx(x),U=v*v,g=ww(f,.262,.617,.955),V=Cf("carve",f),e=.893*v*(.932+.068*g);xf(w,e,.181,.059*v),w.hips.set(.554*v,.932-.196*U-.044*g,-.139-.062*U-.012*g),w.pelvis.set(.112,-.178*v-.062*V,.128*v),w.chest.set(.384+.205*U+.052*g,-.133*v-.154*V,.176*v),w.gaze.set(.143+.047*U,.209*v-.09*V,.063*v);for(let D of w.arms){let T=D.s*v;D.offset.set(D.s*(.242+.066*U),-.337-.052*T+.033*U,.311-.053*T)}}function KT(w,f){let x=ef.linked(f),v=gx(x),U=v*v,g=.5-.5*kg(2*x-.411),V=Cf("linked",f);xf(w,.779*v,.174+.006*U,.049*v),w.hips.set(.471*v,.921-.129*U-.058*g,-.129-.047*U-.015*g),w.pelvis.set(.118,-.119*v-.081*V,.119*v),w.chest.set(.413+.182*g,-.088*v-.204*V,.131*v),w.gaze.set(.123+.058*g,.189*v-.194*V,.046*v);for(let e of w.arms)e.offset.set(e.s*(.222+.062*U),-.326-.063*e.s*v,.337-.054*e.s*v)}function LT(w,f){let x=ww(f,.235,jv,.907),v=ww(f,.448,.705,.962),U=-.081*(1-o(f,.207,.448))+.297*v;xf(w,U,.153+.013*JT(U),.022*v),w.hips.set(.38*U,.934-.215*x,-.108-.16*x),w.pelvis.set(.099+.082*x,-.103*v,.023*v),w.chest.set(.363+.226*x,-.293*v,.036*v),w.gaze.set(.149-.044*x,.164*v,.012*v),Qw(w,.199+.023*x,.345-.119*x,.315+.077*x)}function lg(w,f,x){switch(f){case"wedge":case"brake":bT(w,f,x);break;case"wedgeTurn":nT(w,x);break;case"traverse":case"sideSlip":case"garland":QT(w,f,x);break;case"stem":aT(w,x);break;case"parallel":oT(w,x);break;case"stop":mT(w,x);break;case"poles":kT(w,x);break;case"short":lT(w,x);break;case"carve":qT(w,x);break;case"linked":KT(w,x);break;case"bumps":LT(w,x);break;default:return!1}return!0}function OT(w){xf(w,-.764,.14,-.018),w.hips.set(-.579,.21725,-.319),w.pelvis.set(.095,.041,-1.068),w.chest.set(.294,.181,-1.24),w.gaze.set(.242,.358,-.968);for(let f of w.arms)f.weight=1,f.s===-1?(f.fixed.set(-1.085,.269,.354),f.hint.set(-.878,-.158,.154)):(f.fixed.set(-.965,.513,.29),f.hint.set(.73,.17,-.107))}function qg(w,f,x){if(OT(w),f==="fall"){let D=o(x,.105,.327),T=o(x,.226,.48),h=o(x,.373,.694),y=o(x,.48,.687),u=1-h,i=ww(x,.062,.197,.324);w.hips.lerp(W(-.072-.135*D,.947-.229*T,-.096-.154*T),u),w.pelvis.lerp(W(.077+.051*T,.061,-.072-.148*D),u),w.chest.lerp(W(.277+.284*T,.21,-.016-.25*D),u),w.gaze.lerp(W(.101+.151*T,.285,-.093*D),u),xf(w,-.147-.213*D-.404*h,.155-.015*h,-.021+.003*h),Qw(w,.155+.073*i-.1*T,.341-.245*T,.272+.149*T);for(let d of w.arms)d.weight=y,d.s===-1?d.hint.lerp(W(-.458,-.411,-.756),1-T):d.hint.lerp(W(.458,-.411,-.756),1-T);return}let v=o(x,.248,.481),U=o(x,.481,.717),g=o(x,.689,.873),V=o(x,.817,.989),e=ww(x,.028,.149,.251);w.hips.lerp(W(-.519,.225,-.315),v).lerp(W(-.383,.278,-.298),U).lerp(W(-.172,.579,-.302),g).lerp(W(-.103,.906,-.143),V),w.pelvis.lerp(W(.167,-.21,-.893),v).lerp(W(.221,-.425,-.32),U).lerp(W(.187,-.088,-.098),g).lerp(W(.094,.147,-.029),V),w.chest.lerp(W(.591,-.167,-.978),v).lerp(W(1.14,-.863,-.433),U).lerp(W(.752,-.571,-.221),g).lerp(W(.382,.29,-.008),V),w.gaze.lerp(W(.493,-.116,-.596),v).lerp(W(.701,-.49,-.195),U).lerp(W(.386,-.104,-.127),g).lerp(W(.151,.263,0),V),w.hips.x-=.058*Gw(x,.481,.693,.764,.95),w.chest.y-=.138*Gw(x,.671,.772,.79,.926),w.gaze.y-=.131*e,w.gaze.x+=.067*e,xf(w,-.764+.105*v+.209*U+.143*g,.14+.014*V,-.018-.006*v),Qw(w,.172,.361,.276);for(let D of w.arms){let T=D.s===-1,h=T?.536:.606,y=T?.764:.738,u=T?W(-.865,.054,.19):W(-.643,.054,.241);D.palm=Gw(x,h-.187,h-.038,y+.023,y+.135),D.fixed.lerp(u,o(x,.261,h)),D.weight=1-o(x,y,y+.125),T?D.hint.lerp(W(-.79,.23,.143),o(x,.258,.475)).lerp(W(-.83,.212,-.183),o(x,.442,.634)):D.hint.lerp(W(.274,.251,.729),o(x,.274,.532)),D.hint.lerp(W(.51*D.s,-.43,-.88),o(x,.769,.97))}}var{sin:qx,cos:SU,sqrt:Kx,abs:lf,min:zU,max:ex}=Math,tU=w=>n(w.x,w.y,-w.z),Kg=Rw+mw-.0045,Yv=Df+$f-.014;function NT(w,f){let{s:x,x:v,z:U,edge:g,pitch:V,yaw:e,lift:D}=w;if(lf(g)>Bf+1e-7)throw Error("Unsupported ski fold");let T=n(V,e,-g),h=f?Sv(0)*lf(qx(g)):-$x*SU(V)+.157*lf(qx(V)),y=W(v,h+D,U),u=sw(y,T,0,$x,0);return{s:x,edge:g,rot:T,base:y,sole:u,ankle:sw(y,T,0,Cv,tv),binding:sw(y,T,0,.014+.022,0),front:sw(u,T,0,.015,.151),back:sw(u,T,0,.015,-.151)}}function pT(w,f){let x=f.clone().sub(w.ankle).applyQuaternion(w.rot.clone().invert()),v=x.length(),U=x.divideScalar(v),g=(Rw*Rw+v*v-mw*mw)/(2*v),V=Kx(ex(0,Rw*Rw-g*g)),e=W(1,0,0).addScaledVector(U,-U.x).normalize(),D=e.clone().cross(U).normalize(),T=J(-.935*g*U.x/ex(1e-5,V*e.x),-.929,.929);return U.multiplyScalar(g).addScaledVector(e,V*T).addScaledVector(D,V*Kx(1-T*T)).applyQuaternion(w.rot).add(w.ankle)}function PT(w,f,x){for(let v of x){let U=W(v.s*.096,0,0).applyQuaternion(f),g=w.x+U.x-v.ankle.x,V=w.z+U.z-v.ankle.z,e=Kx(ex(0,Kg*Kg-g*g-V*V));w.y=zU(w.y,v.ankle.y+e-U.y)}}var Lg={parallel:[{s:1,u:.158},{s:-1,u:.91}],poles:[{s:1,u:.511},{s:-1,u:.878}],short:[{s:1,u:.151},{s:-1,u:.651}],carve:[{s:1,u:.149},{s:-1,u:.942}],linked:[{s:1,u:0},{s:-1,u:.5},{s:1,u:1}],bumps:[{s:1,u:.448}]};function cU(w,f,x){let v=9,U=0;for(let g of Object.hasOwn(Lg,w)?Lg[w]:[]){let V=(f-g.u)*uf(w);g.s===x&&lf(V)<lf(v)&&(v=V,U=g.u)}return{dt:v,anchor:U}}function MT(w,f){let x=Jg();return w==="fall"||w==="rise"?qg(x,w,f):lg(x,w,f)||mg(x,w,f),og(x,w,f,zU(lf(cU(w,f,-1).dt),lf(cU(w,f,1).dt))),x}function Og(w,f){let x=MT(w,f),v=kx(w),{hips:U}=x,g=tU(x.pelvis),V=tU(x.chest),e=tU(x.gaze),D=x.feet.map(i=>NT(i,i.s>0?v.left:v.right));PT(U,g,D);let T=sw(U,V,0,.566,.011),h=sw(T,e,0,.088,.024),y=n(0,x.chest.y,-x.chest.z),u=D.map((i,d)=>{let{s:t}=i,F=x.arms[d],E=sw(U,g,.096*t,0,0),$=pT(i,E),C=sw(U,V,.194*t,.477,.002),S=F.offset.clone().applyQuaternion(y).add(C).lerp(F.fixed,F.weight),{dt:c,anchor:G}=cU(w,f,t),z=Math.exp(-(((c+.052)/.205)**2)),X=lf(c),I=J((X-.014)/.176),H=I*I*(3-2*I);v.poles&&!v.paired&&(S.x+=t*.022*z,S.y+=.067*z,S.z+=.108*z),S.distanceTo(C)>Yv&&S.sub(C).setLength(Yv).add(C);let s=x.bend,r=v.paired?.135+.24*mf(f).lift:.124+.108*s*s-.031*t*s,B=ex(r*H,S.y-Jw+.023),A=Kx(ex(0,Jw*Jw-(S.y-B)**2)),j=.496+.883*Math.exp(-((c/.198)**2)),Y=v.paired?t*.332*A:J(t*qx(j)*A-.32*s**3,-.982*A,.982*A),R=(v.paired?1:-1)*Kx(ex(0,A*A-Y*Y)),Q=v.paired?0:x.chest.y,b=W(S.x+SU(Q)*Y+qx(Q)*R,B,S.z-qx(Q)*Y+SU(Q)*R);return{...i,hip:E,knee:$,shoulder:C,hand:S,tip:b,clearance:B,plantPhase:c,anchor:G}});return{m:x,sleeve:y,kit:v,hips:U,pelvis:g,chest:V,look:e,neck:T,head:h,limbs:u}}function _T(w,f,x,v){let U=Og(w,x).limbs[v].tip,g=kf(w,x),V=kf(w,f);return U.applyQuaternion(n(0,g.yaw,0)).add(W(g.x-V.x,0,g.z-V.z)).applyQuaternion(n(0,-V.yaw,0))}function wD(w){let f=W();function x(v,U,g){f.addScaledVector(v,g*.5).addScaledVector(U,g*.5)}x(w.hips,w.neck,.5),x(w.head,w.head,.08);for(let v of w.legs)x(v.hip,v.knee,.1),x(v.knee,v.ankle,.05),x(v.shoulder,v.elbow,.03),x(v.elbow,v.hand,.02),x(v.ankle,v.ankle,.01);return f}function Ng(w,f){let{m:x,sleeve:v,kit:U,hips:g,pelvis:V,chest:e,look:D,neck:T,head:h,limbs:y}=Og(w,f),u=[],i=y.map(({anchor:F,...E},$)=>{let{s:C,hand:S,shoulder:c,tip:G,plantPhase:z}=E,X=x.arms[$],I=lf(z);if(I<.174){let B=_T(w,f,F,$);B.y=E.clearance;let A=J((I-.014)/.16),j=(1-A*A*(3-2*A))*zU(1,(.014+.011*(1-Math.exp(-ex(0,I-.014)/.012)))/ex(I,1e-6));G.lerp(B,j);let Y=S.clone().sub(G).setLength(Jw).add(G);Y.distanceTo(c)>Yv?S.copy(vx(G,c,S.clone().sub(G),Jw,Yv)):S.copy(Y)}let H=X.hint.clone();w!=="fall"&&w!=="rise"&&H.applyQuaternion(v);let s=vx(c,S,H,$f,Df),r=Gf(W(1,0,0).applyQuaternion(v),s.clone().sub(S));return X.palm&&r.slerp(Gf(W(0,C,0),W(0,0,-1)),X.palm),X.wrist&&r.slerp(X.wrist,X.wristWeight),u.push(r),{...E,elbow:s}}),d=x.bend,t=J((.995-g.y)/.291);return{id:w,u:f,t:f*uf(w),mirrored:!1,kit:U,wrists:u,boards:x.boards,hips:g,pelvis:V,chest:e,look:D,neck:T,head:h,legs:i,c:d,wave:d,depth:t,strength:d*d,studio:!1,late:!1,center:wD({hips:g,neck:T,head:h,legs:i})}}function Cx(w,f){w.update(f);let{left:x,right:v,poles:U,paired:g}=f.kit;for(let e of w.meshes){let D=e.name.includes("_L")?1:-1,T=U&&(!g||g===D);/^(Board|Binding)_/.test(e.name)?e.visible=!!f.boards||(D===1?x:v):e.name.startsWith("Glove_")?e.visible=T||!!f.boards:e.name.startsWith("Pole_")?e.visible=U:e.name.startsWith("OpenHand_")&&(e.visible=!T&&!f.boards)}if(U&&!g)return;let V=w.root.getWorldQuaternion(n());if(f.wrists)for(let e=0;e<2;e++){if(g===f.legs[e].s)continue;let D=w.rig.byName[e?"Hand_L":"Hand_R"];D.quaternion.copy(D.parent.getWorldQuaternion(n()).invert().multiply(V).multiply(f.wrists[e])),D.updateMatrixWorld(!0)}for(let e of f.boards??[]){let D=w.rig.byName[e.s===1?"Ski_L":"Ski_R"],T=D.parent;D.position.copy(T.worldToLocal(w.root.localToWorld(e.base.clone()))),D.quaternion.copy(T.getWorldQuaternion(n()).invert().multiply(V).multiply(e.rot)),D.updateMatrixWorld(!0)}if(g){let e=f.legs[g===1?1:0],D=Gf(W(1,0,-g*.06),e.hand.clone().sub(e.tip)),T=W(.021,0,0).applyQuaternion(D);for(let h of["Pole_R","Pole_L"]){let y=w.rig.byName[h],u=y.parent,i=e.tip.clone().addScaledVector(T,h.endsWith("_L")?1:-1);y.position.copy(u.worldToLocal(w.root.localToWorld(i))),y.quaternion.copy(u.getWorldQuaternion(n()).invert().multiply(V).multiply(D)),y.updateMatrixWorld(!0)}}w.rig.skeleton.update()}function fD(w){w.mirrored=!0,w.kit=kx(w.id,!0),w.c=-w.c,w.wave=-w.wave;for(let f of[w.hips,w.neck,w.head,w.center])f.x*=-1;for(let f of[w.chest,w.look,w.pelvis,...w.wrists??[]])f.y*=-1,f.z*=-1;w.wrists?.reverse(),w.boards?.reverse();for(let f of w.boards??[])f.s*=-1,f.base.x*=-1,f.rot.y*=-1,f.rot.z*=-1;w.legs.reverse();for(let f of w.legs){f.s=-f.s,f.edge=-f.edge,f.rot.y*=-1,f.rot.z*=-1;for(let x of[f.base,f.ankle,f.sole,f.binding,f.front,f.back,f.hip,f.knee,f.shoulder,f.hand,f.tip,f.elbow])x.x*=-1}return w}function qf(w,f,x=!1){let v=Ng(w,J(f));return x?fD(v):v}function TE(w="tail"){return{view:w,angle:0,tilt:0,low:!1,zoom:1,steady:!1}}var{min:Zv,max:Kf,cos:tf,sin:Hf,abs:pg}=Math,xD={left:.028,right:.972,top:.062,bottom:.939},Lx=(w,f,x)=>{let v=J((f-w)*.5/x+.5);return f+(w-f)*v-x*v*(1-v)};function Pg(w,f,x){let v=Kf(1e-6,Zv(.034,(x-f)/3));return Lx(Kf(f,x),-Lx(-f,-w,v),v)}function Mg(w,f,x,v,U){let{view:g,angle:V,zoom:e,tilt:D,low:T}=f,{yaw:h,t:y,speed:u,x:i,z:d}=v,t=x.sim.slopeDeg*k/180,F=n(t),E=n(0,h),$=W(i,0,d).applyQuaternion(F),C=F.clone().multiply(E),S=W(0,1,0).applyQuaternion(F),c=Z=>Z.clone().applyQuaternion(C).add($),G=Z=>Z.applyQuaternion(F),z=W(0,0,1).applyQuaternion(E),X=W(-1,0,0).applyQuaternion(E),I=w.aspect,H=J((1.35-I)/.85),s=J(y/Kf(x.ref.duration,x.duration,.001)),r=v.bend,B=f.steady?0:1,A=f.matte,j=A&&g==="edge"?{left:A.left+.008,right:A.right-.008,top:A.top+.012,bottom:A.bottom-.014}:A??xD,Y=1-L(Kf(pg(V)/.52,pg(D)/.31,(e-1.09)/.34)),R=c(W(U.hips.x*.56,.811-.062*r,.024));w.view?.enabled&&w.clearViewOffset();let Q=Z=>w.fov=J(Z/e,17,115);w.up.set(0,1,0);let b=(Z,a,m)=>{let l=Z+V,O=J(a+D,-.28,1.56),_=W(Hf(l)*tf(O),Hf(O),tf(l)*tf(O)).applyQuaternion(F);w.position.copy(R).addScaledVector(_,m);let fw=w.position.dot(S);fw<.119&&w.position.addScaledVector(S,.119-fw),w.lookAt(R)};if(g==="eyes"){let Z=U.head.clone().add(W(0,.024,.049).applyQuaternion(U.look)),a=W(0,0,1).applyQuaternion(U.look),m=h+Math.atan2(a.x,a.z)*(.54+.26*B)+V,l=T?1.109:.581+.05*H-.026*J(u/4),O=J(l+D+B*(.0145*Hf(1.64*y)+.008*v.turnRate),-.58,1.493);w.position.copy(c(Z));let _=G(W(Hf(m)*tf(O),-Hf(O),tf(m)*tf(O)));R=w.position.clone().addScaledVector(_,3),Q((T?92:106)+6.5*H+1.78*J(u/3)),w.lookAt(R),w.rotateZ(B*J(.061*v.lean+v.yawRate*.019,-.09,.09))}else if(g==="high"){w.up.copy(G(z.clone())),R=$.clone().addScaledVector(G(z.clone()),.075),Q(35.5);let Z=1.38,a=k+h+V,m=J(Z+D,.18,1.57);w.position.copy(R).addScaledVector(G(W(Hf(a)*tf(m),Hf(m),tf(a)*tf(m))),Kf(4.6,3.42/I)),w.lookAt(R)}else if(g==="edge")R=c(W(0,.194,-.018)),w.up.copy(S),Q(40+9*H),b(h+.63,.129,1.98+.74*H);else if(g==="lens"){R=c(U.head.clone().add(W(0,-.04,.012)));let Z=W(0,0,1).applyQuaternion(U.look),a=h+Math.atan2(Z.x,Z.z);Q(29),b(a+.324,.072,1.04+.18*H)}else if(g==="face")Q(29.5+2*H),b(h*.9+.072+.045*B*Hf(y*.72),.116+.021*B*tf(y*.621),5.47);else if(g==="side")Q(31.9+3.9*H),b(h+1.418,.093+.016*B*tf(y*.8),5.26+.67*H);else if(g==="orbit"){let Z=L((s-.034)/.94),a=k+h*.897-.51+Z*4.38,m=Math.exp(-(((s-.442)/.198)**2));Q(37.4+4.25*H),b(a,.02+.238*m+.048*Hf(s*k),4.21+.54*m+.66*H),w.rotateZ(.0097*B*Hf(Z*k*3))}else{let Z=x.at(y-.19),a=k+.67*h+.255*Z.yaw-.172+.046*Hf(y*.55)*B;R.addScaledVector(G(X.clone()),.029*v.turnRate*B);let m=J(u/6);Q(38.1+4.55*H+1.6*m+1.78*J((x.sim.slopeDeg-6)/4)),b(a,.031+.016*B*tf(y*.77)-.009*r-.032*J((x.sim.slopeDeg-6)/4),3.94+.23*m+.19*H),w.rotateZ(.008*B*v.lean)}w.near=.028,w.far=39e3,w.updateMatrixWorld(),w.updateProjectionMatrix();let q=Z=>{let a=c(Z).project(w);return[.5+.5*a.x,.5-.5*a.y]};if(Y>1e-4){let Z=.5,a=.5,m=.5,l=.5,O=(K,xw=0)=>{let[Vw,Uw]=q(K),ew=.5*xw/w.position.distanceTo(c(K))/Math.tan(w.fov*k/360);Z=Zv(Z,Vw-ew/I),a=Kf(a,Vw+ew/I),m=Zv(m,Uw-ew),l=Kf(l,Uw+ew)};if(g!=="eyes"&&g!=="high"){if(g==="lens")O(U.head,.182);else if(g!=="edge"){O(U.head,.201);for(let K of U.legs)O(K.hand,.113),O(K.elbow,.088),O(K.knee,.123),O(K.hip,.144)}}if(g!=="lens")for(let K of U.legs){if(g==="edge"&&(O(K.ankle,.172),A))for(let xw of[-1,1])for(let Vw of[-.792,-.78,.797,.807,.818,.838,.842,.858,.867])O(Ff(Vw,xw,K.edge).applyQuaternion(K.rot).add(K.base));for(let xw of g==="eyes"?[zf]:[rf,-.83,-.81,-.77,-.45,0,.48,.758,.826,.863,.878,.887,zf])for(let Vw of[-1,1])O(Ff(xw,Vw,K.edge).applyQuaternion(K.rot).add(K.base))}let _,fw,M,hw=j.top,vw=j.bottom;if(g==="eyes"){let K=f.matte?1-vw:0;_=T?1-.224*H:Math.min(1-.177*H,1-.79*K),fw=(.5-.5*(Z+a))*_*H*.81,M=Lx(-K*(T?.19:.41),vw-.5-(l-.5)*_,.05)}else{let K=a-Z,xw=l-m,Vw=g==="edge"?.446:g==="lens"?.644:g==="high"?.682:.756,Uw=(g==="lens"?.58:g==="edge"?.88:g==="high"?.54:.61-(f.matte?.164*H:0))/I,ew=Zv(1,(vw-hw)/Vw,(j.right-j.left)/Uw),Dw=Lx((j.right-j.left)/Kf(K,.001),(vw-hw)/Kf(xw,.001),.034);_=J(Lx(ew,Dw,.077),.1,1),fw=Pg((j.left+j.right-1)*.5,j.left-.5-(Z-.5)*_,j.right-.5-(a-.5)*_),M=Pg((hw+vw-1)*.5,hw-.5-(m-.5)*_,vw-.5-(l-.5)*_)}let P=1/(1-(1-_)*Y);w.setViewOffset(I,1,I*((1-P)*.5-fw*Y*P),(1-P)*.5-M*Y*P,I*P,P)}return{root:$,orientation:C,focus:R,floorUp:S,convert:c,project:q}}var _g="./media/valais-0-4GU4EXM3.bin";var we="./media/valais-1-MLFT4QYC.bin";var Jv=[_g,we];var fe=(w,f,x)=>Math.min(f,Math.max(w,x)),ve=(w,f,x)=>f>=w.x&&x>=w.z&&f<=w.x+w.w&&x<=w.z+w.h;function bv(w,f,x){return w*f+(w%4===0?0:x)}function xe(w,f,x){if(!x)return w/f;let v=Math.floor(w/(4*f))*4,U=w-v*f;return U<f+x?v+U/(f+x):U>3*f+x?v+4-(4*f-U)/(f-x):v+(U-x)/f}function nv(w,f,x){for(let v=w.length-1;v>0;v--)if(ve(w[v],f,x))return w[v];return w[0]}function Ox(w,f,x,v="data"){let U=xe(fe(0,w.w,f-w.x),w.step,w.dx),g=xe(fe(0,w.h,x-w.z),w.step,w.dz),V=Math.min(Math.floor(U),w.stride-2),e=Math.min(Math.floor(g),w.h/w.step-1),D=U-V,T=g-e,h=e*w.stride+V,y=w[v],u=h+w.stride;return D+T<=1?y[h]*(1-D-T)+y[h+1]*D+y[u]*T:y[u+1]*(D+T-1)+y[h+1]*(1-T)+y[u]*(1-D)}function gD(w,f,x,v){let U=w.w/w.step+1,g=U*(w.h/w.step+1);if(g>2e6||!Number.isInteger(g)||v.length!==Math.ceil(g/8))throw Error("地形网格参数异常");let V=new Float32Array(g),e=new Float32Array(g),D=0,T=0;for(let h=0;h<g;h++){let y=x[D++];if(y>=128){let u=x[D++];y=y&127|(u&127)<<7,u>=128&&(y|=x[D++]<<14)}if(h%U===0&&(T=0),T+=y>>>1^-(y&1),V[h]=T/f+(h>=U?V[h-U]:0),e[h]=v[h>>3]>>(h&7)&1,!(V[h]>0&&V[h]<5e3))throw Error("地形高程异常")}if(D!==x.length)throw Error("地形数据流未完整读取");return{...w,stride:U,data:V,raw:V,light:e,patches:[]}}function eD(w,f){for(let x=0;x<=w.h/w.step;x++)for(let v=0;v<w.stride;v++){let U=Math.min(v,x,w.stride-1-v,w.h/w.step-x);if(U>2)continue;let g=w.x+bv(v,w.step,w.dx),V=w.z+bv(x,w.step,w.dz),e=U===0?1:U===1?.58:.19,D=x*w.stride+v;w.data[D]+=(Ox(f,g,V)-w.data[D])*e}}async function Ue(w){if(new DataView(w).getUint32(0)!==1095520339)throw Error("雪场数据格式不正确");let f=new DataView(w).getUint32(4,!0);if(f<128||f>1e4)throw Error("雪场数据索引异常");let x=JSON.parse(new TextDecoder().decode(new Uint8Array(w,8,f)));if(x.version!==1||x.epsg!==2056||x.origin[0]!==2625e3||x.origin[1]!==1094e3||x.grids.length!==5||x.maps.length!==4)throw Error("雪场坐标或版本不匹配");let v=8+f;function U(T){let h=new Uint8Array(w,v,T);return v+=T,h}let g=x.maps.map(T=>new Blob([U(T.bytes)],{type:"image/webp"})),V=[];for(let T of x.grids){let h=gD(T,x.scale,U(T.bytes),U(T.lights));T.parent>=0&&eD(h,V[T.parent]),V.push(h)}if(v!==w.byteLength)throw Error("雪场数据长度异常");let e=await Promise.allSettled(g.map(T=>createImageBitmap(T)));if(e.some(T=>T.status==="rejected")){for(let T of e)T.status==="fulfilled"&&T.value.close();throw Error("无法加载地形光照图")}let D=e.map((T,h)=>{if(T.status!=="fulfilled")throw Error("地形光照解码失败");let y=T.value,u=new ix(y);return u.flipY=!1,u.anisotropy=4,u.needsUpdate=!0,{...x.maps[h],bitmap:y,texture:u}});return{grids:V,fields:D,sun:new Bw(...x.sun)}}function VD(w){let f=new Uint16Array(w*w*6),x=0;for(let v=0;v<w;v++)for(let U=0;U<w;U++){let g=v*(w+1)+U,V=g+w+1;f[x++]=g,f[x++]=V,f[x++]=g+1,f[x++]=g+1,f[x++]=V,f[x++]=V+1}return new Cw(f,1)}function Qv(w){let f=w.chunk;for(let{x,z:v,mesh:U}of w.patches){let g=U.geometry.getAttribute("position"),V=0;for(let e=0;e<=f;e++){let D=(v+e)*w.stride+x;for(let T=0;T<=f;T++)g.setY(V++,w.data[D+T])}g.needsUpdate=!0}}function ge(w,f,x){let v=new Map;for(let[U,g]of w.entries()){let V=w.filter(h=>h.parent===U),e=g.chunk,D=g.step*e,T=v.get(e);T||(T=VD(e),v.set(e,T));for(let h=0;h<g.h/g.step;h+=e)for(let y=0;y<g.w/g.step;y+=e){let u=g.x+y*g.step,i=g.z+h*g.step;if(V.some(S=>ve(S,u+D/2,i+D/2)))continue;let d=new Float32Array((e+1)*(e+1)*3),t=0,F=1/0,E=-1/0;for(let S=0;S<=e;S++){let c=(h+S)*g.stride+y;for(let G=0;G<=e;G++){let z=g.data[c+G];d[t++]=g.x+bv(y+G,g.step,g.dx),d[t++]=z,d[t++]=g.z+bv(h+S,g.step,g.dz),F=Math.min(F,z),E=Math.max(E,z)}}let $=new Xw;$.setAttribute("position",new Cw(d,3)),$.setIndex(T),$.boundingSphere=new Xx(new Bw(u+D/2,(F+E)/2,i+D/2),Math.sqrt(D*D*.5+((E-F)/2+3)**2)+Math.abs(g.dx)+Math.abs(g.dz));let C=new gw($,f);C.name="LV95 "+g.step+"m "+u+" / "+i,C.matrixAutoUpdate=!1,x.add(C),g.patches.push({x:y,z:h,mesh:C})}}}function av(w,f){let x=w.stride,v=w.h/w.step+1,U=4,g=(x-1)/U,V=(v-1)/U,e=new Uint8Array(g*V),D=w.data;if(f){for(let y=0;y<V;y++)for(let u=0;u<g;u++){let i=(y*x+u)*U,d=1;if(u&&y&&u<g-1&&y<V-1){let t=!1;for(let F=0;F<=U&&!t;F++)for(let E=0;E<=U;E++)if(Math.abs(f[i+F*x+E])<20){t=!0;break}if(!t){let F=D[i],E=D[i+U],$=D[i+U*x],C=D[i+U*(x+1)],S=i+2*x,c=i+U*x,G=Math.max(Math.abs(D[i+2]-(F+E)/2),Math.abs(D[S]-(F+$)/2),Math.abs(D[S+2]-(E+$)/2),Math.abs(D[S+U]-(E+C)/2),Math.abs(D[c+2]-($+C)/2));d=G<.2?4:G<1.12?2:1}}e[y*g+u]=d}for(let y of[4,2])for(let u=0;u<V;u++)for(let i=0;i<g;i++){if(e[u*g+i]!==y)continue;let d=(u*x+i)*U;for(let t=0;t<U;t+=y)for(let F=1;F<y;F++){let E=d+t,$=d+U*x+t,C=d+t*x,S=d+t*x+U,c=F/y;D[E+F]=D[E]*(1-c)+D[E+y]*c,D[$+F]=D[$]*(1-c)+D[$+y]*c,D[C+F*x]=D[C]*(1-c)+D[C+y*x]*c,D[S+F*x]=D[S]*(1-c)+D[S+y*x]*c}}for(let y=0;y<V;y++)for(let u=0;u<g;u++){let i=e[y*g+u];if(i===1)continue;let d=(y*x+u)*U;for(let t=1;t<U;t++)for(let F=1;F<U;F++){let E=F%i/i,$=t%i/i;if(!E&&!$)continue;let C=d+(t-t%i)*x+F-F%i,S=C+i,c=C+i*x,G=c+i;D[d+t*x+F]=E+$<=1?D[C]*(1-E-$)+D[S]*E+D[c]*$:D[G]*(E+$-1)+D[S]*(1-$)+D[c]*(1-E)}}}else e.fill(1);let T=w.chunk,h=new Uint16Array(T*T*6);for(let y of w.patches){let u=y.mesh.geometry,i=0;for(let t=0;t<T;t+=U)for(let F=0;F<T;F+=U){let E=e[(y.z+t)/U*g+(y.x+F)/U];for(let $=t;$<t+U;$+=E)for(let C=F;C<F+U;C+=E){let S=$*(T+1)+C,c=S+E*(T+1);h[i++]=S,h[i++]=c,h[i++]=S+E,h[i++]=S+E,h[i++]=c,h[i++]=c+E}}u.index.count===i&&i===T*T*6||(u.dispose(),u.setIndex(new Cw(h.slice(0,i),1)))}}var Vf=w=>{let f=Math.min(1,Math.max(0,w));return f*f*(3-2*f)};function TD(w,f,x){let v=f-1554;if(Math.abs(v)>=14)return x;let U=w-(1427+.43*v),g=Vf((Math.abs(v)-3)/7);if(Math.abs(U)>=10.35+3.15*g)return x;let V=3040.86+.164*v-.0085*Math.max(0,v-4)**2,e=U*(.13-.105*Vf((v+8)/17)),D=Vf((10.35+3.15*g-Math.abs(U))/(1.94+3*g))*Vf((14-Math.abs(v))/4);return x+(V+e-x)*D}function DD(w,f,x,v){let U=(3047.04+.184*(w-1427)-f)/(v.y-.184*v.x);if(U<=0)return 0;let g=w+v.x*U,V=x+v.z*U,e=(D,T)=>{let h=(g-D)*.972-(V-T)*.232,y=(g-D)*.232+(V-T)*.972;return Vf((4.84-Math.abs(h))/1.08)*Vf((2.57-Math.abs(y))/.88)};return Math.max(e(1427.075,1552.525),e(1429.73,1555.865))}function ee(w,f){let x=w.stride,v=w.h/w.step+1,U=new Uint8Array(x*v*4),g=new Zw(U,x,v,Pw);g.magFilter=Hw,g.minFilter=kw,g.generateMipmaps=!0,g.anisotropy=4,g.needsUpdate=!0;let V=17,e=5,D=Float64Array.from({length:e*2+1},(u,i)=>Math.exp(-((i-e)**2)/(2*2.2**2))),T=D.reduce((u,i)=>u+i,0)**2,h=w.light;function y(u){w.data===w.raw?w.data=w.raw.slice():w.data.set(w.raw),w.light===h?w.light=h.slice():w.light.set(h),U.fill(0);let i=new Float32Array(x*v).fill(V+4),d=[],t=e+2;for(let E of u)for(let $=1;$<E.length;++$){let[C,S]=E[$-1],[c,G]=E[$],z=c-C,X=G-S,I=z*z+X*X;if(!(I>1e-7&&Number.isFinite(I)))continue;let H=Math.max(t,Math.floor((Math.min(C,c)-w.x-V-3)/w.step)),s=Math.min(x-t-1,Math.ceil((Math.max(C,c)-w.x+V+3)/w.step)),r=Math.max(t,Math.floor((Math.min(S,G)-w.z-V-3)/w.step)),B=Math.min(v-t-1,Math.ceil((Math.max(S,G)-w.z+V+3)/w.step));for(let A=r;A<=B;A++)for(let j=H;j<=s;j++){let Y=w.x+j*w.step-C,R=w.z+A*w.step-S,Q=Math.max(0,Math.min(1,(Y*z+R*X)/I)),b=(Y-Q*z)**2+(R-Q*X)**2,q=A*x+j;b<i[q]*i[q]&&b<(V+3)**2&&(i[q]>V+3&&d.push(q),i[q]=(Y*X-R*z>=0?1:-1)*Math.sqrt(b))}}for(let E of d){let $=Math.min(1,Math.max(0,(V-Math.abs(i[E]))/(V-8))),C=$*$*(3-2*$),S=(.5+i[E]/42)*255,c=Math.abs(i[E-1]+i[E+1]-2*i[E])+Math.abs(i[E+x]+i[E-x]-2*i[E]),G=1-Math.min(1,Math.max(0,(c-.045)/.26));if(U[E*4]=Math.round(255*C*(.72+.28*G)),U[E*4+1]=Math.floor(S),U[E*4+2]=Math.round((S-Math.floor(S))*255),!C)continue;let z=0,X=0,I=w.x+E%x*w.step,H=w.z+Math.floor(E/x)*w.step,s=Math.abs(I-1427)<24&&Math.abs(H-1554)<20;for(let r=-e;r<=e;++r){let B=0,A=E+r*x;for(let j=-e;j<=e;++j){let Y=w.raw[A+j],R=D[j+e];s&&(R*=Vf((3.5-Math.abs(Y-w.raw[E]))/1.5),X+=R*D[r+e]),B+=R*Y}z+=D[r+e]*B}w.data[E]+=Math.min(1.35,Math.max(-1.35,z/(X||T)-w.raw[E]))*C}let F=new Float32Array(d.length);for(let E=0;E<d.length;E++){let $=d[E],C=w.data,S=(4*C[$]+2*(C[$-1]+C[$+1]+C[$-x]+C[$+x])+C[$-x-1]+C[$-x+1]+C[$+x-1]+C[$+x+1])/16,c=Vf((14-Math.abs(i[$]))/6),G=C[$]+(S-C[$])*c;F[E]=w.raw[$]+Math.max(-1.56,Math.min(1.56,G-w.raw[$]))}for(let E=0;E<d.length;E++){let $=d[E],C=w.z+Math.floor($/x)*w.step,S=w.x+$%x*w.step;w.data[$]=Math.abs(i[$])<V&&C>1540&&C<1568?TD(S,C,F[E]):F[E];let c=Math.abs(i[$]);if(c>9&&c<17&&(Math.abs(S-1427)>44||Math.abs(C-1554)>35)){let G=.58+.25*Math.sin(S*.176+C*.13)+.18*Math.cos(.412*S-.232*C),z=.64+.32*Math.sin(S*.31-C*.147)+.29*Math.cos(S*.671+C*.516),X=Vf((c-9)/3.6)*Vf((17-c)/4.4),I=Math.max(Math.abs(w.raw[$+1]-w.raw[$-1]),Math.abs(w.raw[$+x]-w.raw[$-x]));w.data[$]+=.47*G*Math.max(0,z)*X*(1-Vf((I-1.43)/.95))}}for(let E of d){let $=(w.data[E+1]-w.data[E-1])/(2*w.step),C=(w.data[E+x]-w.data[E-x])/(2*w.step),S=w.x+E%x*w.step,c=w.z+Math.floor(E/x)*w.step;if(Math.abs(S-1427)<22&&Math.abs(c-1554)<20){let X=DD(S,w.data[E],c,f);w.light[E]*=1-.94*X;let I=Math.abs(S-1427-.43*(c-1554)),H=Vf((I-2.75)/2.7)*Vf((13-Math.abs(c-1554))/7);U[E*4]=Math.round(U[E*4]*(1-.71*H))}U[E*4]=Math.round(U[E*4]*(1-.56*Vf(($*$+C*C-.3)/.44)));let G=(f.y-f.x*$-f.z*C)/Math.sqrt(1+$*$+C*C),z=G>0?w.light[E]*G**.75:0;U[E*4+3]=Math.round(255*z)}g.needsUpdate=!0,av(w,d.length?i:null),Qv(w)}return{texture:g,setPistes:y}}var Nx={clear:{keyColor:16774887,keyScale:1,skyColor:16448767,skyScale:1,fogColor:10338278,fogDensity:58e-6,exposure:1,warmth:0,cover:.07},gold:{keyColor:16761739,keyScale:1.09,skyColor:14804735,skyScale:.84,fogColor:15252142,fogDensity:8e-5,exposure:.99,warmth:1,cover:.22},snow:{keyColor:15660799,keyScale:.36,skyColor:15068671,skyScale:1.19,fogColor:12439262,fogDensity:51e-5,exposure:.978,warmth:0,cover:.97},mist:{keyColor:16774629,keyScale:.58,skyColor:15726335,skyScale:1.12,fogColor:14148331,fogDensity:.00165,exposure:1.02,warmth:.09,cover:.66}};function hD(){let w=new qw,f=new qw,x={climate:{value:w},aerosol:{value:f},weatherSeconds:{value:0}};function v(e){x.weatherSeconds.value=Number.isFinite(e)?e:0}let U,g=!1;function V(e,D=!1){let T=Nx[e]||Nx.clear;if(U!==e||D!==g){U=e,g=D,w.set(T.warmth,T.cover,T.exposure,T.keyScale);let h=T.fogColor;f.set((h>>16&255)/255,(h>>8&255)/255,(h&255)/255,D?Math.min(T.fogDensity,13e-5):T.fogDensity)}return T}return V("clear"),{uniforms:x,setAtmosphere:V,setTime:v}}var Ve=new WeakMap;function Te(w){let f=Ve.get(w);return f||(f=hD(),Ve.set(w,f)),f}function De(){let x=new Float32Array(1048576),v=new Uint8Array(1024*1024*4),U=748111,g=()=>(U=Math.imul(U,1664525)+1013904223>>>0,U/4294967296);function V(h,y,u,i,d){for(let t=0;t<h;t++){let F=g()*1024,E=g()*1024,$=y+g()**2*u,C=g()*Math.PI,S=Math.cos(C),c=Math.sin(C),G=1+g()*d,z=(.34+g()*.66)*i,X=.4+g()*.63;for(let I=Math.floor(E-$);I<=E+$;I++)for(let H=Math.floor(F-$);H<=F+$;H++){let s=H-F,r=I-E,B=(S*s+c*r)/$,A=(S*r-c*s)*G/$,j=1-B*B-A*A*(1+.3*B);if(j<=0)continue;let Y=(I&1023)*1024+(H&1023),R=Math.min(X+.12*B,j);x[Y]+=Math.max(0,R)*z}}}V(350,8.4,29,.36,2.28),V(1950,5.2,12.5,.41,1.41),V(11900,1.89,4.27,.42,.81),V(43200,.81,1.99,.38,.68);let e=(h,y)=>x[(h&1023)+(y&1023)*1024],D=h=>Math.max(0,Math.min(255,Math.round(h)));for(let h=0;h<1024;h++)for(let y=0;y<1024;y++){let u=y+h*1024;v[u*4]=D(128+(e(y-1,h)-e(y+1,h))*194+(g()-.5)*22),v[u*4+1]=D(128+(e(y,h-1)-e(y,h+1))*194+(g()-.5)*22),v[u*4+2]=D(186*x[u]),v[u*4+3]=D(g()*255)}let T=new Zw(v,1024,1024,Pw);return T.wrapS=T.wrapT=gf,T.magFilter=Hw,T.minFilter=kw,T.generateMipmaps=!0,T.anisotropy=8,T.needsUpdate=!0,T}var he=`
uniform sampler2D crystals;

vec3 snowSurface(vec2 p, vec3 ground, vec3 ray, vec4 run, float d, float side, float stone) {
  vec2 px=dFdx(p),py=dFdy(p);
  float det=px.x*py.y-px.y*py.x;
  vec2 lat=vec2(dFdx(side),dFdy(side));
  vec2 across=vec2(dot(lat,vec2(py.y,-px.y)),dot(lat,vec2(-py.x,px.x)))*sign(det);
  across*=inversesqrt(max(1.e-17,dot(across,across)));
  vec2 broad=n2(.90*p);
  vec2 loose=n2(p*6.2+broad*.17);
  mat2 rotate=mat2(.824,.567,-.567,.824);
  vec2 chips=n2(rotate*p*151.+loose*2.8);
  vec2 uv=rotate*p*.4132+.068*n2(p*.23)+.021*broad+.0033*loose;
  vec4 fleck=texture2D(crystals,uv,-.03);
  vec4 lump=texture2D(crystals,rotate*uv*.343+loose*.0021+.13,-.045);
  float bankMask=smoothstep(.03,.24,run.r)*(1.-smoothstep(.52,.83,run.r));
  float crestLoss=smoothstep(.20,.76,fleck.b+.30*lump.b);
  // Small ridges of loose snow fill the corrugations unevenly. Their
  // orientation follows the crosswind, independent of the groomer lanes.
  vec2 fetchUV=azimuth*p;
  vec2 ribbons=n2(fetchUV*vec2(.42,2.97)+broad*.29);
  vec2 sastrugi=n2(fetchUV*vec2(1.68,11.5)+ribbons*.54+loose*.18);
  float settled=smoothstep(.071,.53,ribbons.g+.43*sastrugi.y+.51*lump.b+.29*broad.x);
  float pitch=(side+.0068*broad.x+.003*loose.y+.0019*fleck.b+.00046*chips.x+.0023*ribbons.y)*22.35;
  float width=fwidth(pitch);
  float visible=(1.-smoothstep(.16,.55,width))*smoothstep(.73,.97,run.r);
  float fine=1.-smoothstep(.102,.243,width);
  float micro=1.-smoothstep(.067,.153,width);
  float phi=6.283185307*pitch;
  // A broad packed crest, a narrow cooler hollow. Fade the harmonics at
  // their individual pixel footprints before the grooves become subpixel.
  float r=sin(phi), slope=cos(phi)-.342*sin(2.*phi)*fine-.144*cos(3.*phi)*micro;
  float windLoss=smoothstep(.11,.42,ribbons.x*.42+broad.y*.68+loose.x*.39);
  float fill=smoothstep(-.16,.37,loose.y*.28+ribbons.g*.42+broad.x*.61+lump.b*.4);
  float grooves=visible*(1.-.68*crestLoss)*(1.-.58*settled)*(1.-.67*windLoss)*(1.-.24*fill);
  vec2 undulation=across*(-.463*slope*grooves);
  vec2 grains=(fleck.rg-.5)*.89+(.52+.64*bankMask)*(lump.rg-.5);
  grains=grains*rotate;
  vec3 n=normalize(ground+vec3(undulation.x+grains.x,0.,undulation.y+grains.y));
  float light=max(.0,dot(ground,sun));
  float front=max(.0,dot(n,sun));
  float direct=mix(smoothstep(.0,.36,light),smoothstep(.012,.24,run.a),smoothstep(.1,.88,run.r));
  float crystalTilt=chips.x*.84+loose.x*.42+fleck.g-.5;
  float ice=dot(normalize(vec3((fleck.a-.5)*3.8,1.,crystalTilt*2.88)),normalize(sun-ray));
  float glint=smoothstep(.982,.9999,max(ice,0.))*smoothstep(.12,.55,fleck.a)*direct;
  float footprint=max(length(px),length(py));
  glint*=smoothstep(-.13,.39,loose.y)*(1.-smoothstep(.002,.014,footprint));
  glint*=1.-smoothstep(2.1,10.,d);
  glint*=1.-smoothstep(.07,.55,climate.y);
  float grating=(r+.171*cos(2.*phi)*fine-.048*sin(3.*phi)*micro)*grooves;
  float trough=.5-.50*r;
  float enclosed=mix(trough,trough*trough*trough,fine)*grooves;
  float grooveShade=grating*.049-.053*enclosed+.014*grooves;
  float clods=(fleck.b-.18)*.123+(lump.b-.18)*(.084+.099*bankMask);
  clods+=chips.g*.037+(fleck.a-.5)*.017;
  clods+=(.041*sastrugi.r+.047*ribbons.x+.041*(settled-.33))*(.66+.72*bankMask);
  float sunlit=(front-light)*.278*direct+glint*.126;
  float rim=abs(fract((side+broad.x*.042)/4.12)-.5);
  float pass=(1.-smoothstep(.006,.023+fwidth(side)*.35,rim))*(1.-smoothstep(.06,.21,fwidth(side)));
  float compaction=(.014*sin(side*1.53)-.036*pass)*run.r+loose.r*.021+broad.g*.026;
  vec3 shade=(grooveShade+clods+compaction)*vec3(1.13,1.,.79);
  shade+=sunlit*vec3(1.05,.98,.8)*(.49+.51*climate.w);
  shade+=vec3(-.021,-.004,.023)*enclosed;
  float sheen=pow(max(dot(n,normalize(sun-ray)),0.),21.);
  shade+=vec3(.067,.077,.092)*sheen*direct;
  return shade*(1.-smoothstep(41.,181.,d))*(1.-stone*.68);
}
`;var Ee=`
const mat2 azimuth=mat2(.988,-.154,.154,.988);
const mat2 turn=mat2(.8,-.6,.6,.8);
const float cloudHeight=5270.;
vec2 eased(vec2 q) {
  vec2 t=fract(q);
  return n2(q+t*(t*(3.-2.*t)-1.));
}
vec2 vapor(vec3 p) {
  vec3 t=fract(p);
  return texture(layers,(p+t*(t*(3.-2.*t)-1.)+.5)/64.).rg-.5;
}
vec2 weatherUV(vec2 metres) {
  // At the beginning of the descent the summit is between cloud banks.
  vec2 start=metres+vec2(1950.,325.);
  return (azimuth*start-vec2(14.2,.42)*weatherSeconds)*vec2(.00053,.00081);
}
// Use exactly the same coarse cells for clouds and their projected shadows.
float stratus(vec2 q) {
  vec2 slow=eased(q*.61+vec2(.0014*weatherSeconds,0.));
  vec2 uv=q+.76*slow;
  return eased(uv).x + .54*eased(turn*uv*2.28).y + .24*n2(uv*5.63).x;
}
float coverAt(float level) {
  return smoothstep(.176-.59*climate.y,.533-.49*climate.y,level);
}
float shadeAt(vec3 surface) {
  vec2 centre=surface.xz+sun.xz*((cloudHeight-surface.y)/sun.y);
  vec2 location=weatherUV(centre);
  float cloud=coverAt(stratus(location)+n2(turn*location*9.96).x*.062);
  return cloud*(.245+.095*golden())*(1.-.77*storm())*(1.-.34*bank());
}
`,ue=`
// Intersect a curved high layer. The stable quadratic form keeps the
// horizontal scale finite both at the horizon and looking straight up.
vec2 sheet(vec3 v,float altitude) {
  float h=max(60.,altitude-cameraPosition.y);
  float up=max(.0,v.y);
  float span=2.*h/(up+sqrt(up*up+3.14e-7*h));
  return cameraPosition.xz+span*v.xz;
}
vec3 skyClouds(vec3 ray,vec3 sky,out float transmission) {
  float horizon=smoothstep(.025,.154,ray.y);
  vec2 q=weatherUV(sheet(ray,cloudHeight));
  vec2 high=(azimuth*sheet(ray,8740.)-weatherSeconds*vec2(27.,3.6))*vec2(.000254,.00078);
  high+=eased(.57*high)*vec2(.31,.77);
  vec2 sweep=turn*high;
  float plume=eased(high).x+.54*eased(sweep*2.54).y+.28*n2(high*6.92).x;
  plume+=.153*n2(sweep*17.+vec2(.01*weatherSeconds,.0)).y+.093*n2(high*44.).x;
  float wisps=.178*smoothstep(.13,.76,plume)+.029*smoothstep(-.19,.36,plume);
  vec3 ice=mix(vec3(.978,.992,1.),vec3(1.,.776,.503),golden());
  sky=mix(sky,ice,wisps*horizon*(1.+.82*golden())*(1.-.94*storm()));
  // Keep the large moisture envelope common to the bank. Erode its
  // boundary in three dimensions so the same cloud edge never repeats
  // on successive planes, especially in a telephoto view of the horizon.
  vec2 parallax=(azimuth*ray.xz)*vec2(.00053,.00081)*307./max(.39,ray.y);
  float directed=max(.0,dot(sun,ray));
  float forward=pow(directed,8.);
  vec3 underside=mix(vec3(.571,.667,.796),vec3(.512,.397,.484),golden());
  vec3 sunlit=mix(ice,vec3(.874,.912,.961),storm());
  vec3 gathered=vec3(0.);
  float pass=1.;
  float stepDepth=.596-.114*clamp(ray.y,0.,1.);
  float litDensity=stratus(q+vec2(.15,.163));
  float ambientLight=clamp(.69-.52*litDensity,.22,.89);
  vec2 fray=vapor(vec3(q*4.93,.0137*weatherSeconds));
  vec2 silk=n2(turn*q*16.77+fray*.92);
  float border=n2(q*49.8+silk).x;
  float humidity=stratus(q+.208*fray)+.146*silk.x+.083*border;
  float center=clamp(.414+.43*fray.g+.29*silk.y,.23,.72);
  for(int i=0;i<5;i++) {
    float layer=(float(i)+.5)/5.;
    vec2 point=q+parallax*(layer-.5);
    float loft=layer+.013*weatherSeconds;
    vec2 cells=vapor(vec3(3.28*point,loft*1.89)+fray.xyy*.69);
    vec2 curls=vapor(vec3(turn*point*8.92,loft*4.15)+cells.yxy*1.02);
    float mass=humidity+.445*cells.x+.296*curls.g+.157*fray.x;
    float edge=abs(layer-center);
    mass-=.61*edge*edge+.032;
    float veil=coverAt(mass);
    float absorb=1.-exp(-veil*stepDepth);
    float sunDisc=clamp(ambientLight+.42*layer+.26*cells.g-.46*veil+.42*curls.x+.23*silk.g,.0,1.);
    vec3 scatter=mix(underside,sunlit,sunDisc);
    scatter+=sunlit*(.27*forward+.053*layer)*(1.-veil);
    gathered+=scatter*(pass*absorb);
    pass*=1.-absorb;
  }
  float fade=horizon*(1.-smoothstep(cloudHeight-270.,cloudHeight,cameraPosition.y));
  fade*=mix(.84,1.,max(storm(),bank()));
  transmission=mix(1.,pass,fade)*(1.-.43*wisps*horizon);
  return mix(sky,sky*pass+gathered,fade);
}
`,GU=`
// A surface-following veil on the last part of the line of sight.
// Retain space around the camera for the separate near-field spray mesh.
vec3 driftColumn(vec3 color,vec3 point,vec3 ray,float distance,float shade){
  if(distance<45.)return color;
  float thick=max(storm(),bank());
  float layer=1.-smoothstep(2670.,3370.,point.y);
  vec3 column=point-ray*min(288.,.29*distance);
  vec2 wind=vec2(8.2+4.5*storm(),.21)*weatherSeconds;
  vec2 uv=(azimuth*column.xz-wind)*vec2(.00229,.00478);
  vec2 air=eased(uv);
  vec2 curl=vapor(vec3(uv*2.75,.009*column.y)+air.xyx*.89);
  float bed=2590.+175.*air.g+74.*curl.x;
  float gap=abs(column.y-bed);
  float low=1.-smoothstep(58.,426.,gap);
  float roll=smoothstep(-.39,.224,air.x+.45*curl.g);
  float dust=low*roll*(.121+.074*golden());
  float loft=smoothstep(-.02,.321,air.y+.48*curl.r);
  dust+=loft*(.05+.11*thick)*(.54+.46*layer);
  vec3 light=mix(vec3(.886,.921,.989),vec3(.956,.798,.746),golden());
  light*=.96+.06*max(.0,dot(sun,ray))-.27*shade;
  return mix(color,light,dust*smoothstep(45.,487.,distance)*(1.-.57*thick));
}
// Evaluate the visible column, not just the point where it hits the
// ground. The same lower wisps can pass in front of different ridgelines.
vec3 wetAir(vec3 color,vec3 ray,float d,float valley,float altitude) {
  vec3 front=cameraPosition+ray*min(.51*d,315.+870.*storm());
  vec3 back=cameraPosition+ray*min(.78*d,946.+1650.*storm());
  vec2 gust=vec2(5.1+4.2*storm(),.31)*weatherSeconds;
  vec3 a=vec3(azimuth*front.xz-gust,front.y)*vec3(.0045,.0081,.013);
  vec3 b=vec3(azimuth*back.xz-gust,back.y)*vec3(.0021,.0044,.0069);
  vec2 slow=vapor(b);
  vec2 scud=vapor(a+vec3(.69*slow,.24*slow.g));
  vec2 curls=vapor(a*vec3(2.51,3.6,3.07)+vec3(slow,scud.g));
  float veil=.73*slow.g+.56*scud.x+.25*curls.y+.137*vapor(a*8.3+scud.yxy).g;
  float density=clamp(.85+1.29*veil+.28*valley,.36,1.7);
  float depth=d*aerosol.a*density;
  float fog=1.-.82*exp(-depth*depth)-.18*exp(-depth*.53);
  float high=smoothstep(2780.,3810.,altitude-668.*veil);
  float parting=(.294*storm()+.269*bank())*high*clamp(.88-1.23*veil+.36*slow.x,.11,1.32);
  vec3 tint=aerosol.rgb+vec3(.115,.116,.108)*veil;
  tint-=vec3(.058,.044,.03)*smoothstep(.066,.39,ray.y);
  tint+=vec3(.106,.087,.052)*pow(max(dot(ray,sun),.0),5.);
  tint+=vec3(.045,.019,.002)*bank()*high;
  return mix(color,tint,fog*(1.-parting));
}
`;var ye=`
vec3 banner(vec3 rgb,vec3 ray,float limit){
  const vec3 summit=vec3(-7951.,4477.21875,2327.);
  const vec3 along=vec3(.316,0.,-.949);
  const vec3 crosswind=vec3(.949,0.,.316);
  vec3 fromEye=summit-cameraPosition;
  float depth=dot(fromEye,ray);
  vec3 nearest=depth*ray-fromEye;
  if(depth<25. || depth>limit+875. || dot(nearest,nearest)>855000.)return rgb;
  float range=dot(ray,crosswind);
  float side=dot(nearest,crosswind);
  float pivot=depth-clamp(side*range/(range*range+.035),-560.,560.);
  vec3 delta=pivot*ray-fromEye;
  float run=dot(delta,along);
  float width=clamp(run*.195+65.,52.,190.);
  float gust=weatherSeconds;
  float alongFlow=run-14.4*gust;
  float arc=54.*sin(clamp(run/784.,0.,1.)*3.14)-.145*max(0.,run);
  float rise=delta.y-arc-11.*sin(alongFlow*.016);
  vec2 eddy=vec2(alongFlow*.009,rise*.023);
  vec2 billow=eased(eddy);
  vec2 plume=n2(turn*eddy*2.67+.85*billow+vec2(.031*gust,.0));
  float grain=n2(eddy*7.58+plume).x;
  float field=.79+.73*billow.y+.69*plume.x+.32*grain;
  float altitude=(rise+width*(.44*billow.x+.31*plume.y))/width;
  float lateral=dot(delta,crosswind)/width;
  float coverage=exp(-2.6*altitude*altitude-1.12*lateral*lateral);
  coverage*=smoothstep(-54.,24.,run)*(1.-smoothstep(131.,693.,run));
  coverage*=smoothstep(-.49,.63,(limit-pivot)/width);
  float amount=coverage*clamp(field,.0,1.)*smoothstep(117.,584.,depth);
  vec3 powder=mix(vec3(.959,.981,1.),vec3(1.,.804,.603),golden());
  return mix(rgb,powder,amount*(.724+.14*golden())*(1.-.8*max(bank(),storm())));
}
`;var ie=`
uniform sampler2D seeds;
uniform highp sampler3D layers;
uniform vec3 sun;
uniform vec4 climate;
uniform vec4 aerosol;
uniform float weatherSeconds;
vec2 n2(vec2 p) {return texture2D(seeds,(p+.5)/256.).rg-.5;}
float golden() { return climate.x; }
float storm() { return smoothstep(.75,.98,climate.y); }
float bank() { return smoothstep(.4,.66,climate.y)*(1.-storm()); }
${Ee}
${ye}

// Display-referred alpine palette. Haze and the lower edge of the sky use
// the same function, even at a wide FOV or while looking down from the lift.
vec3 air(vec3 ray) {
  float h=max(ray.y,0.);
  float sunward=clamp(dot(ray,sun),0.,1.);
  vec3 sky=mix(vec3(.823,.913,.997),vec3(.087,.443,.782),1.-exp(-6.5*h));
  sky=mix(sky,vec3(.022,.171,.376),pow(h,.89));
  float scattering=pow(abs(dot(ray,sun)),3.)*smoothstep(.06,.50,h);
  sky+=vec3(.115,.094,.054)*scattering;
  vec3 apricot=mix(vec3(1.,.855,.619),vec3(.923,.493,.356),smoothstep(.015,.26,h));
  apricot=mix(apricot,vec3(.179,.308,.527),1.-exp(-3.17*h));
  apricot+=vec3(.082,.033,.011)*exp(-65.*(h-.127)*(h-.127));
  apricot+=vec3(.167,.096,.032)*pow(sunward,5.);
  sky=mix(sky,apricot,golden());
  sky+=vec3(.10,.081,.053)*pow(sunward,9.);
  sky+=vec3(.07,.048,.012)*smoothstep(-.04,.2,-ray.y);
  vec3 winter=mix(aerosol.rgb,vec3(.395,.493,.631),smoothstep(.0,.80,h));
  vec3 inversion=mix(aerosol.rgb,vec3(.443,.657,.862),smoothstep(.0,.73,h));
  sky=mix(sky,winter,storm());
  return mix(sky,inversion,bank());
}
vec4 displayColour(vec3 srgb) {
  return sRGBTransferEOTF(vec4(clamp(srgb,0.,1.),1.));
}
`,ED=`
varying vec3 ray;
${ie}
${ue}
${GU}
void main() {
  vec3 v=normalize(ray);
  float transmission;
  vec3 col=skyClouds(v,air(v),transmission);
  float ds=length(sun-v);
  float exposed=(1.-.86*storm())*(1.-.56*bank())*transmission;
  vec3 glint=mix(vec3(1.,.921,.829),vec3(1.,.683,.337),golden());
  col+=glint*(.343*exp(-ds*5.6)+.76*exp(-ds*29.)+.33*exp(-ds*73.))*exposed;
  col+=glint*.056*exp(-pow(abs(ds-.367)*32.,2.))*exposed;
  col=mix(col,vec3(1.,.995,.95),exposed*(1.-smoothstep(.004,.006,ds)));
  col=banner(col,v,38000.);
  float murk=max(storm(),bank());
  if(murk>0.) {
    vec3 low=wetAir(col,v,10900.,.0,2600.);
    col=mix(col,low,murk*(1.-smoothstep(.021,.29,v.y)));
  }
  col+=n2(gl_FragCoord.xy).r/242.;
  gl_FragColor=displayColour(col*climate.z);
  #include <colorspace_fragment>
}
`,uD=`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 world;
uniform sampler2D horizon;
uniform sampler2D alps;
uniform sampler2D piste;
uniform sampler2D horn;
uniform sampler2D prepared;
${ie}
${he}
${GU}
vec2 rock3(vec3 u) { return texture(layers,u/64.,-.26).rg-.5; }
float border(vec2 uv) {
  vec2 d=min(uv,1.-uv);
  return min(d.x,d.y);
}
vec4 relief(sampler2D source, vec2 uv, vec2 dx, vec2 dy) {
  // Do not include the sub-grid material variance in the footprint of a
  // DEM texel. A single chipped ledge otherwise blurs the whole slope.
  vec3 point=textureGrad(source,uv,dx*.89,dy*.89).rgb;
  float width=max(length(dx),length(dy))*float(textureSize(source,0).x);
  float level=max(1.22,log2(max(width,.001))+.94);
  vec3 slope=textureLod(source,uv,level).rgb;
  vec3 contrast=clamp(point-slope,vec3(-.21),vec3(.21));
  // Separate the ridge-scale exposure of the baked LV95 field from its
  // photographic edge detail. Use a true footprint at both magnifications.
  vec3 regional=textureLod(source,uv,max(level+1.41,3.63)).rgb;
  float rise=dot(slope-regional,vec3(.28,.55,.17));
  return vec4(clamp(point+contrast*.414,.032,1.),clamp(rise,-.32,.32));
}
float unpackSide(ivec2 cell) {
  vec2 pair=texelFetch(prepared,cell,0).gb;
  return (pair.x+pair.y/255.-.5)*42.;
}
// Hardware bilinear weights on a metre-scale grid can move in 1/256
// texel steps. Reconstruct the signed metres first and interpolate them
// in highp, avoiding visible blocks across the centimetre-scale grooves.
float sideMetres(vec2 point) {
  vec2 uv=clamp((point+vec2(1000.,0.))*.5,vec2(0.),vec2(1499.99,999.99));
  ivec2 t=ivec2(uv);
  vec2 a=fract(uv);
  float r0=mix(unpackSide(t),unpackSide(t+ivec2(1,0)),a.x);
  float r1=mix(unpackSide(t+ivec2(0,1)),unpackSide(t+ivec2(1,1)),a.x);
  return mix(r0,r1,a.y);
}
void main() {
  #include <logdepthbuf_fragment>
  vec2 p=world.xz;
  vec3 toSurface=world-cameraPosition;
  float d=max(.02,length(toSurface));
  vec3 ray=toSurface/d;
  vec3 planeNormal=normalize(cross(dFdx(world),dFdy(world)));
  vec3 strata=vec3(.837*p.x-.547*p.y,1.64*world.y+.15*p.x+.11*p.y,.547*p.x+.837*p.y);
  vec2 foliation=rock3(strata*.049);
  strata+=vec3(12.2,3.6,9.4)*foliation.xyx;
  vec2 crag=rock3(strata*.16);
  vec2 spall=rock3(strata*.51+crag.xyy*.78);
  vec2 chips=rock3(strata*1.34+spall.yxy*.77);
  vec2 broken=(foliation*.26+crag*.62+spall*.47+chips*.21);
  vec2 mountainUV=(p+broken*5.2)/20000.+.5;
  vec2 localUV=(p+broken*.81+vec2(2000.,1000.))/vec2(5000.,4000.);
  float vertical=1.-smoothstep(.13,.57,planeNormal.y);
  vec2 peakUV=(p+broken*(.83+vertical*3.7)+vec2(9000.,-1000.))/2000.;
  vec2 trailUV=(p+vec2(1001.,1.))/vec2(3002.,2002.);
  vec2 dx=dFdx(p), dy=dFdy(p);
  vec2 extent=vec2(5000.,4000.);
  float local=smoothstep(.001,.019,border(localUV));
  float peak=smoothstep(.001,.039,border(peakUV));
  float outer=1.-smoothstep(.0,.031,border(mountainUV));
  float coarse=1.-max(local,peak);
  // Only sample overlapping DEM fields in their transition belts.
  vec4 dem=vec4(0.);
  if (coarse>0. && outer<1.) dem=relief(alps,mountainUV,dx/20000.,dy/20000.);
  if (outer>0.) dem=mix(dem,relief(horizon,(p+broken*19.)/40000.+.5,dx/40000.,dy/40000.),outer);
  if (local>0.) dem=mix(dem,relief(piste,localUV,dx/extent,dy/extent),local);
  if (peak>0.) dem=mix(dem,relief(horn,peakUV,dx/2000.,dy/2000.),peak);
  vec3 base=dem.rgb;

  vec4 track=texture2D(prepared,trailUV);
  float slopeMask=smoothstep(.0,.74,track.r);
  float lateral=d<195.?sideMetres(p):0.;
  vec3 packed=mix(vec3(.398,.546,.755),vec3(1.084,1.068,1.032),track.a);
  base=mix(base,packed,slopeMask*.96);

  // Surface detail never displaces a vertex. Rock strata, glacier grain and
  // wind-scoured snow use the same LV95 position as the light maps.
  float wall=1.-smoothstep(.47,.836,planeNormal.y);
  float stone=(1.-smoothstep(.26,.815,base.g))*(1.-slopeMask)*(1.-smoothstep(.27,.47,base.b-base.r));
  stone=max(stone,wall*.56*(1.-slopeMask));
  vec2 seams=rock3(strata*vec3(.084,.314,.067)+vec3(foliation,crag.g)*1.07);
  float darkLine=1.-smoothstep(.014,.086,abs(seams.x+spall.y*.28));
  float slate=seams.y*.149-darkLine*.096;
  float etched=foliation.r*.101+crag.g*.165+spall.r*.169+chips.g*.205;
  float frost=smoothstep(.18,.48,foliation.r*.66+crag.r*.65+spall.g*.82+chips.r*.69);
  float illum=smoothstep(.135,.385,base.g);
  vec3 frostColor=mix(vec3(.39,.573,.777),vec3(.908,.956,1.),illum);
  float facet=clamp(dot(planeNormal,sun),-.20,.95);
  vec3 blueFlare=vec3(.116,.195,.286)+max(facet,0.)*vec3(.24,.173,.104);
  base=mix(base,blueFlare,stone*(1.-smoothstep(.065,.31,base.g))*.72);
  base+=(etched+slate+facet*.077)*stone;
  base=mix(base,frostColor,frost*stone*.49);
  base+=stone*(vec3(.013,.011,.007)+vec3(.052,.014,-.026)*(illum-.42));
  // Beyond the 2 m DEM, grain alone disappears at field-camera distances.
  // Follow the slope in metre space with narrow, vertically split rock ribs.
  // The two cloud and rock coordinate systems never share a time offset.
  vec3 rib=vec3(strata.x*.05+.002*world.y,world.y*.008,strata.z*.036-world.y*.006);
  vec2 plates=rock3(rib+foliation.yxy*.22);
  vec2 joints=rock3(rib*2.47+.41*plates.yxy+vec3(.0,world.y*.015,.0));
  float ridge=plates.x+.46*joints.y+.21*foliation.y;
  float crack=abs(plates.g-.45*joints.r+.24*foliation.r);
  float fissure=(1.-smoothstep(.009,.066+min(.12,fwidth(crack)*.48),crack));
  float structure=clamp(1.63*ridge+.34*seams.x,-.81,.76);
  float split=structure*.17+.118*joints.x+.061*foliation.g-.055*fissure;
  float transition=smoothstep(.057,.38,stone)*(1.-smoothstep(.61,.94,stone));
  float outcrop=stone*(.38+.55*coarse)+transition*(.48+.48*outer);
  base+=split*outcrop*(1.-slopeMask);
  float flutes=(.046*joints.g+.074*foliation.g-.026*fissure)*coarse;
  base+=flutes*(1.-stone)*(.28+.72*smoothstep(.087,.48,1.-planeNormal.y));
  float glacier=smoothstep(2940.,3750.,world.y)*smoothstep(.69,.965,planeNormal.y)*(1.-stone);
  float fracture=(1.-smoothstep(.012,.075,abs(seams.g+crag.r*.4)))*smoothstep(.0,.28,foliation.r);
  base+=glacier*vec3(-.049,-.009,.029)*(.55+fracture*2.4);
  vec2 drift=n2(vec2(.16*p.x+.11*p.y,.73*p.y-.66*p.x)+crag);
  vec2 wind=n2(p*.047+drift*.10);
  float bankEdge=smoothstep(.04,.24,track.r)*(1.-smoothstep(.5,.8,track.r));
  float scour=(drift.g*.062+wind.r*.084)*(1.-slopeMask*.84);
  base+=scour*(1.-.5*stone);
  base+=(facet-.6)*bankEdge*.145;
  if(d<865.) {
    float loose=1.-slopeMask;
    float crust=crag.g*.11+spall.r*.13+chips.g*.16;
    float scars=1.-smoothstep(.017,.079,abs(spall.x+crag.g*.35+seams.g*.2));
    float rubble=pow(smoothstep(.0,.16,stone),.75);
    float near=1.-smoothstep(155.,845.,d);
    base+=near*loose*(crust*(.27+.86*rubble)+(.03-scars*.092)*rubble);
    vec3 shadedIce=vec3(.233,.329,.481)+crust*.74+max(.0,facet)*vec3(.251,.233,.19);
    float buried=1.-smoothstep(.028,.258,base.g);
    base=mix(base,shadedIce,near*loose*buried*.75);
  }
  if(d<250.) {
    // Chisel the boundaries between loose snow and the exposed shoulder.
    // Evaluate the same stone face twice along the incoming light, avoiding
    // a view-dependent normal or high-contrast dots on the groomed carpet.
    vec3 cuts=strata*vec3(3.1,4.6,2.93)+chips.yxx*.82;
    vec2 flake=rock3(cuts);
    vec2 dust=rock3(cuts*2.53+flake.yxy*.39);
    vec2 bevel=rock3(cuts+vec3(.138,.43,.381));
    float grit=abs(flake.x+.27*dust.y)-abs(bevel.x+.27*dust.y);
    float crumbled=(.19*chips.x+.133*flake.y+.126*dust.x+.068*spall.y);
    float dusting=smoothstep(-.041,.038,(base.g-.58)*.64+crumbled);
    float reveal=(1.-smoothstep(63.,246.,d))*(1.-slopeMask);
    float rubble=smoothstep(.031,.38,stone);
    float shear=.24*grit+.142*dust.y+.11*flake.y;
    base+=reveal*(shear*(.19+.87*rubble)+.34*(dusting-.5)*transition);
  }
  vec3 face=base;
  /* ARC_SURVEY_DETAIL */
  // Orthophoto pixels cover a longer strip of an almost vertical wall.
  // Keep part of the measurement there and pick up the horizontal bedding.
  base=mix(base,face,.68*vertical);
  base+=vertical*stone*(foliation.g*.09+seams.r*.087+crag.g*.055);
  // The red-blue difference in the baked snow material encodes the
  // warm directional component, so shadowed faces stay cool at dusk.
  float sunRock=smoothstep(.115,.421,dem.g);
  float sunIce=smoothstep(-.36,.022,dem.r-dem.b);
  float litSlope=mix(sunIce,sunRock,stone);
  litSlope=mix(litSlope,smoothstep(.02,.78,track.a),slopeMask);
  float sideLight=clamp(.66*litSlope+.34*max(.0,facet),.0,1.);
  float mineral=smoothstep(.02,.91,stone);
  vec3 shadeStone=mix(vec3(-.024,-.013,.003),vec3(.083,.059,.037),sideLight);
  vec3 shadeSnow=mix(vec3(-.105,-.047,-.002),vec3(.076,.058,.032),sideLight);
  float edgeLight=dem.a*(.253+.135*coarse);
  base+=(mix(shadeSnow,shadeStone,mineral)+edgeLight)*(1.-slopeMask);
  if (d<190.) base+=snowSurface(p,planeNormal,ray,track,d,lateral,stone);
  // A small grazing sheen on the sun-facing snow; blue ambient in hollows.
  float sunward=max(dot(sun,ray),0.);
  base+=vec3(.082,.062,.026)*pow(sunward,10.)*(1.-stone)*smoothstep(0.,18.,d);
  float valley=1.-smoothstep(1510.,3400.,world.y);
  float murk=max(storm(),bank());
  float softness=smoothstep(.15,.94,climate.y);
  vec3 diffuse=vec3(.834,.868,.902);
  float lightMask=smoothstep(.40,.983,base.g);
  // Colder, partially screened valleys retain the sky's diffuse colour
  // while high ice and exposed ridges reflect the warmer key.
  float alpenglow=mix(.48,1.,smoothstep(2360.,3630.,world.y));
  float amber=clamp(.38*lightMask+.62*litSlope,.0,1.)*alpenglow;
  vec3 direct=mix(vec3(.717,.793,1.048),vec3(1.168,.961,.727),amber);
  base=mix(base,base*direct+vec3(.054,.014,.009)*amber,golden());
  base=mix(base,base*vec3(.94,.971,1.04)*.62+diffuse*(.37-stone*.19),softness*.91);
  float cloud=shadeAt(world)*(.32+.68*lightMask)*mix(.31,1.,smoothstep(22.,195.,d));
  base*=1.-vec3(1.16,.87,.48)*cloud;
  float fog=1.-exp(-max(0.,d-69.)*(.000025+valley*.000097));
  vec3 mist=mix(vec3(.27,.505,.795),vec3(.692,.832,.962),valley);
  mist=mix(mist,mix(vec3(.604,.532,.619),vec3(.833,.708,.736),valley),golden());
  mist+=mix(vec3(.164,.133,.099),vec3(.24,.119,.053),golden())*pow(sunward,5.);
  vec3 color=mix(base,mist,fog);
  // A faint, wind-sheared inversion floats above the lower reaches of
  // the valley. Fade it out on the ridges and around the groomed piste.
  vec2 lee=(azimuth*p-vec2(4.7,.14)*weatherSeconds)*vec2(.00134,.00257);
  vec2 wave=eased(lee);
  float rim=1.-smoothstep(2280.,2820.,world.y+196.*wave.x);
  float pooled=rim*smoothstep(520.,3940.,d)*(1.-murk)*(.145+.197*wave.y);
  color=mix(color,mix(vec3(.805,.873,.94),vec3(.885,.794,.818),golden()),pooled);
  color=driftColumn(color,world,ray,d,cloud);
  color=banner(color,ray,d);
  if (murk>.0) color=mix(color,wetAir(color,ray,d,valley,world.y),murk);
  float edge=max(abs(p.x),abs(p.y));
  color=mix(color,air(ray),smoothstep(15300.,19900.,edge));
  vec3 lit=color*climate.z;
  vec3 excess=max(lit-.915,vec3(0.));
  lit=min(lit,vec3(.915))+.085*(1.-exp(-excess*11.7647));
  gl_FragColor=displayColour(lit);
  #include <colorspace_fragment>
}
`;function We(w,f,x){let v=new Uint8Array(131072),U=93913;for(let F=0;F<v.length;F++)U^=U<<13,U^=U>>>17,U^=U<<5,v[F]=U&255;let g=new Zw(v,256,256,TU);g.wrapS=g.wrapT=gf,g.magFilter=Hw,g.minFilter=kw,g.generateMipmaps=!0,g.needsUpdate=!0;let V=new Uint8Array(4096*64*2);for(let F=0;F<V.length;F++)U^=U<<13,U^=U>>>17,U^=U<<5,V[F]=U&255;let e=new ug(V,64,64,64);e.format=TU,e.wrapS=e.wrapT=e.wrapR=gf,e.magFilter=Hw,e.minFilter=kw,e.generateMipmaps=!0,e.needsUpdate=!0;let{uniforms:D,setAtmosphere:T,setTime:h}=Te(f),y={sun:{value:f},seeds:{value:g},layers:{value:e},...D},u=new uw({uniforms:y,vertexShader:`
      varying vec3 ray;
      void main(){
        vec2 coord=(position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0].x,projectionMatrix[1].y);
        ray=vec3(coord,-1.)*mat3(viewMatrix);
        gl_Position=vec4(position.xy,1.,1.);
      }`,fragmentShader:ED,depthTest:!0,depthWrite:!1,toneMapped:!1}),i=new gw(new aw(2,2),u);i.name="Valais · high cirrus",i.frustumCulled=!1,i.renderOrder=1e4;let d=De(),t=new uw({uniforms:{...y,crystals:{value:d},prepared:{value:x},...Object.fromEntries(w.map(F=>[F.name,{value:F.texture}]))},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 world;
      void main(){
        world=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:uD,toneMapped:!1});return{sky:i,material:t,seeds:g,layers:e,crystals:d,setAtmosphere:T,setTime:h}}var Fe="./media/facets-horn-4VOQWMW3.bin";var $e="./media/facets-slope-SPT3CA32.bin";async function de(w,f,x){let v=await fetch(w,{cache:"force-cache"});if(!v.ok)throw Error("地表采样载入失败 "+v.status);let U=new Uint8Array(await v.arrayBuffer());if(U.length*2!==f*x)throw Error("正射地表网格尺寸不匹配");let g=Uint8Array.from({length:16},(D,T)=>Math.min(255,Math.round(128+(T-7)*18))),V=new Uint8Array(f*x);for(let D=0,T=0;D<U.length;D++){let h=U[D];V[T++]=g[h&15],V[T++]=g[h>>4]}let e=new Zw(V,f,x,yx);return e.magFilter=Hw,e.minFilter=kw,e.generateMipmaps=!0,e.anisotropy=6,e.wrapS=e.wrapT=Dg,e.name="SWISSIMAGE 2023 · local surface contrast ©swisstopo",e.needsUpdate=!0,e}var WD=`
 // Actual LV95, 2023 surface variation. Keep prepared snow outside this mask.
 vec2 surveyUvA=(p+vec2(10000.,0.))/vec2(5000.,3000.);
 vec2 surveyUvB=(p+vec2(2000.,1000.))/vec2(5000.,4000.);
 vec2 sidesA=min(surveyUvA,1.-surveyUvA);
 vec2 sidesB=min(surveyUvB,1.-surveyUvB);
 float distanceA=smoothstep(.003,.042,min(sidesA.x,sidesA.y));
 float distanceB=smoothstep(.003,.041,min(sidesB.x,sidesB.y));
 float surveyA=(texture2D(glacierRelief,surveyUvA,-.33).r-.50196)*distanceA;
 float surveyB=(texture2D(ridgeRelief,surveyUvB,-.28).r-.50196)*distanceB;
 float gradeRock=smoothstep(.084,.60,max(stone,1.-planeNormal.y));
 float surveyed=surveyStrength*(1.-smoothstep(.01,.29,slopeMask));
 float reliefBand=surveyA*(.155+.49*gradeRock)+surveyB*(.097+.29*gradeRock);
 float exposedRidge=smoothstep(.061,.40,base.g)*(1.-smoothstep(.82,1.04,base.g));
 base+=vec3(.99,.985,.94)*reliefBand*surveyed*(.34+.66*exposedRidge);
`;async function Ce(w){let[f,x]=await Promise.all([de(Fe,2500,1500),de($e,2500,2e3)]);w.uniforms.glacierRelief={value:f},w.uniforms.ridgeRelief={value:x},w.uniforms.surveyStrength={value:1};let v="/* ARC_SURVEY_DETAIL */";if(!w.fragmentShader.includes(v))throw f.dispose(),x.dispose(),Error("缺少地形材质接入点");return w.fragmentShader=`uniform sampler2D glacierRelief,ridgeRelief;uniform float surveyStrength;
`+w.fragmentShader.replace(v,WD),w.needsUpdate=!0,()=>{f.dispose(),x.dispose()}}async function mv(){let w=Array.isArray(Jv)?Jv:[Jv],f=await Promise.all(w.map(async C=>{let S=await fetch(C,{cache:"force-cache"});if(!S.ok)throw Error("无法载入采尔马特地形 · "+S.status);return S.arrayBuffer()})),x=f.length===1?f[0]:await new Blob(f).arrayBuffer(),{grids:v,fields:U,sun:g}=await Ue(x),V=new Fw;V.name="Zermatt · swissALTI3D + swissALTIRegio · ©swisstopo";let{texture:e,setPistes:D}=ee(v[v.length-1],g),{sky:T,material:h,seeds:y,layers:u,crystals:i,setAtmosphere:d,setTime:t}=We(U,g,e);function F(){for(let C of U)C.texture.dispose(),C.bitmap.close();y.dispose(),u.dispose(),i.dispose(),e.dispose(),h.dispose(),T.geometry.dispose(),T.material.dispose()}let E=await Ce(h).catch(C=>{throw F(),C});V.add(T),ge(v,h,V);let $=!1;return{root:V,sky:T,sun:g,setPistes:D,setAtmosphere:d,setTime:t,pisteGrid:v[v.length-1],height:(C,S)=>Ox(nv(v,C,S),C,S),rawHeight:(C,S)=>Ox(nv(v,C,S),C,S,"raw"),daylight:(C,S)=>Ox(nv(v,C,S),C,S,"light"),dispose(){if(!$){$=!0,V.removeFromParent();for(let C of v)for(let S of C.patches)S.mesh.geometry.dispose();E(),F(),V.clear()}}}}var te=-73*Math.PI/180,FD=n(0,te),HU=n(0,-te),Tf=W(.5254827454987588,.6691306063588582,.5254827454987588).applyQuaternion(HU),px={x:886.85,z:1270.13,lift:38},XU=166;function Vx(w){return()=>(w=Math.imul(w,1664525)+1013904223>>>0)/4294967296}var Ax=(w,f,x)=>L((x-w)/(f-w)),$D=w=>Math.exp(-w*w),Sf=[{x:-26.7,z:41.9,angle:2.03,scale:1},{x:27.4,z:-15.8,angle:-1.03,scale:.86},{x:40.6,z:92.6,angle:-2.14,scale:.83},{x:-36.2,z:105.2,angle:2.38,scale:.69},{x:39.8,z:-35.3,angle:-.51,scale:1.05}];function sU(w,f,x){let v=Math.abs(w),U=Ax(15,20,v),g=Ax(14,21,-f),V=Ax(76,86,f),e=Math.max(U,g,V);if(e===0)return-.096;let D=.49*Math.sin(.171*w+.063*f)+.27*Math.sin(.21*f-.093*w)+.133*Math.cos(.456*w+.381*f)+.065*Math.cos(.812*w-.745*f),T=$D((v-19.15-.96*Math.sin(.153*f+.18*w))/2.06),h=.46+.25*Math.sin(.19*f+.73*w)+.12*Math.cos(.85*f-.18*w),y=.405+T*(.64+h)+.12*Math.sin(.73*f+.26*w)+D*.19,u=2.1*Math.sin(w*.139+f*.041)+1.61*Math.sin(f*.103-.078*w)+1.72*Math.cos(w*.047-.018*f),i=.72+D+Ax(20,52,v)*(.051*v+u),d=-.096+e*(.096+y+Ax(20,25,v)*i);d+=g*(.42+D+.084*(-f-14)),d+=V*(.17+.112*D-.027*Math.max(0,f-87));for(let t of Sf){let F=w-t.x,E=f-t.z;if(Math.abs(F)>12||Math.abs(E)>12)continue;let $=1-Ax(6.25*t.scale,9*t.scale,Math.hypot(F,E));d+=(.79+Math.tan(x)*E-d)*$}return d}function Lf(w,f,x,v=sU(w,f,x)){let U=Math.cos(x),g=Math.sin(x);return W(w,U*v-g*f,g*v+U*f)}function dD(w){let f=W(px.x,w.rawHeight(px.x,px.z)+px.lift,px.z),x=new Mw().compose(f,FD,W(1,1,1)),v=x.clone().invert();return{anchor:f,surveyFromWorld:x,worldFromSurvey:v}}async function Se(w){let f=await mv(),{anchor:x,surveyFromWorld:v,worldFromSurvey:U}=dD(f),g=f.pisteGrid;if(g){g.data=g.raw.slice(),av(g,new Float32Array(g.data.length).fill(100)),Qv(g);for(let{mesh:D}of g.patches){let T=D.geometry,h=T.getAttribute("position"),y=T.index;if(Math.hypot(h.getX(0)-x.x,h.getZ(0)-x.z)>XU+300)continue;let u=[];for(let i=0;i<y.count;i+=3){let d=y.getX(i),t=y.getX(i+1),F=y.getX(i+2),E=(h.getX(d)+h.getX(t)+h.getX(F))/3-x.x,$=(h.getZ(d)+h.getZ(t)+h.getZ(F))/3-x.z;E*E+$*$>XU*XU&&u.push(d,t,F)}u.length!==y.count&&T.setIndex(u)}}f.root.position.copy(x).applyQuaternion(HU).negate(),f.root.quaternion.copy(HU),w.add(f.root);let V=f.sky,e=f.root.children.find(D=>D!==V);for(let D of[V.material,e.material])D.uniforms.surveyFromWorld={value:v},D.fragmentShader=`uniform mat4 surveyFromWorld;
`+D.fragmentShader.replace(/\bcameraPosition\b/g,"(surveyFromWorld*vec4(cameraPosition,1.)).xyz"),D.needsUpdate=!0;return V.material.vertexShader=`uniform mat4 surveyFromWorld;
`+V.material.vertexShader.replace("ray=vec3(coord,-1.)*mat3(viewMatrix);","ray=mat3(surveyFromWorld)*(vec3(coord,-1.)*mat3(viewMatrix));"),e.material.fragmentShader=e.material.fragmentShader.replace("vec3 lit=color*climate.z;",`
    float layer=smoothstep(160.,4800.,d)*(.095+.077*smoothstep(2600.,8900.,d));
    vec3 scatter=mix(vec3(.423,.662,.922),vec3(.874,.656,.603),golden());
    color=mix(color,scatter,layer*(1.-.74*murk)*(.42+.58*(1.-lightMask)));
    vec3 lit=color*climate.z;`),{land:f,sky:V,anchor:x,surveyFromWorld:v,worldFromSurvey:U}}var Tx=1536,Yx=2048,Of=12,ce=Tf.x/Tf.y,ze=Tf.z/Tf.y,IU=class{constructor(){N(this,"pixels",new Uint8Array(Tx*Yx));N(this,"texture",new Zw(this.pixels,Tx,Yx,yx));N(this,"contacts",new Uint8Array(Tx/2*Yx/2));N(this,"ambient",new Zw(this.contacts,Tx/2,Yx/2,yx));for(let f of[this.texture,this.ambient])f.magFilter=Hw,f.minFilter=kw,f.generateMipmaps=!0}clear(){this.pixels.fill(0),this.contacts.fill(0)}commit(){this.texture.needsUpdate=!0,this.ambient.needsUpdate=!0}pool(f,x,v,U){let g=(f+64)*Of*.5,V=(x+42)*Of*.5,e=Math.max(1,v*Of*.5),D=1/(e*e),T=Math.max(0,Math.floor(g-e)),h=Math.min(Tx/2-1,Math.ceil(g+e)),y=Math.max(0,Math.floor(V-e)),u=Math.min(Yx/2-1,Math.ceil(V+e));for(let i=y;i<=u;i++)for(let d=T;d<=h;d++){let t=d+.5-g,F=i+.5-V,E=Math.max(0,1-(t*t+F*F)*D),$=i*Tx/2+d;this.contacts[$]=Math.max(this.contacts[$],255*U*E*E)}}stroke(f,x,v,U,g,V,e,D,T){let h=(f-x*ce+64)*Of,y=(v-x*ze+42)*Of,u=(U-f-(g-x)*ce)*Of,i=(V-v-(g-x)*ze)*Of,d=1/Math.max(1e-5,u*u+i*i),t=Math.max(e,D)*Of+2,F=Math.max(0,Math.floor(h+Math.min(0,u)-t)),E=Math.min(Tx-1,Math.ceil(h+Math.max(0,u)+t)),$=Math.max(0,Math.floor(y+Math.min(0,i)-t)),C=Math.min(Yx-1,Math.ceil(y+Math.max(0,i)+t)),S=T*255;for(let c=$;c<=C;c++)for(let G=F;G<=E;G++){let z=G+.5-h,X=c+.5-y,I=Math.max(0,Math.min(1,(z*u+X*i)*d)),H=z-u*I,s=X-i*I,r=Of*(e+I*(D-e))+.46,B=Math.max(0,Math.min(1,(r*r-H*H-s*s)/(1.8*r))),A=c*Tx+G;this.pixels[A]=Math.max(this.pixels[A],S*B)}}spot(f,x,v){this.stroke(f.x,f.y,f.z,f.x,f.y,f.z,x,x,v)}};function Ge(w){let f=new IU,{seeds:x,climate:v,aerosol:U,weatherSeconds:g}=w.sky.material.uniforms,V={seeds:x,climate:v,aerosol:U,weatherSeconds:g,keyDirection:{value:Tf},canopy:{value:f.texture},contactField:{value:f.ambient}};return{shadow:f,uniforms:V}}var Nf=`
#include <common>
#include <logdepthbuf_pars_vertex>
uniform vec3 keyDirection;
uniform float weatherSeconds;
uniform vec4 climate;
`,pf=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform vec4 climate,aerosol;
uniform float weatherSeconds;
uniform vec3 keyDirection;
uniform sampler2D seeds,canopy;
uniform sampler2D contactField;
vec2 localNoise(vec2 p){return texture2D(seeds,(p+.5)/256.).rg-.5;}
float cloudCover(){return smoothstep(.34,.91,climate.y);}
float shadeAtPoint(vec3 p){
  vec2 tc=(p.xz-p.y*keyDirection.xz/keyDirection.y+vec2(64.,42.))*vec2(12./1536.,12./2048.);
  float blend=smoothstep(.0,.025,min(min(tc.x,1.-tc.x),min(tc.y,1.-tc.y)));
  float fine=texture2D(canopy,tc).r;
  float wide=textureLod(canopy,tc,1.67).r;
  return (.7*fine+.3*wide)*blend;
}
float ambientAtPoint(vec3 p){
  vec2 uv=(p.xz+vec2(64.,42.))*vec2(12./1536.,12./2048.);
  float edge=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
  return texture2D(contactField,uv).r*smoothstep(.0,.031,edge);
}
vec3 inAir(vec3 rgb,vec3 p) {
  float d=distance(cameraPosition,p);
  float wet=smoothstep(.31,.64,climate.y);
  vec3 horizon=mix(vec3(.59,.758,.927),vec3(.912,.731,.665),climate.x);
  horizon=mix(horizon,aerosol.rgb,wet);
  float haze=1.-exp(-max(.0,d-18.)*(.00173+wet*.0024+aerosol.a*2.56));
  return mix(rgb,horizon,haze);
}
vec3 litSnow(float incidence,float obstruction){
  vec3 fill=mix(vec3(.452,.609,.802),vec3(.452,.515,.706),climate.x);
  vec3 bright=mix(vec3(.998,1.,1.),vec3(1.067,.905,.719),climate.x);
  vec3 snow=mix(fill,bright,clamp(incidence*1.18,.0,1.)*(1.-obstruction));
  return mix(snow,vec3(.716,.797,.891)+.116*incidence-.142*obstruction,cloudCover()*.73);
}
vec4 finishMeadow(vec3 rgb,float alpha){
  return sRGBTransferEOTF(vec4(clamp(rgb*climate.z,.0,1.),alpha));
}
`;function Xe(w,f){let x=[];for(let v=w;v<=f;v+=.5)x.push(v);for(let v=w-1.35;v>-228;v-=v<-78?3:1.35)x.unshift(v);for(let v=f+1.35;v<228;v+=v>108?3:1.35)x.push(v);return x}var He=`
${Nf}
varying vec3 p,n;
void main(){
  vec4 at=modelMatrix*vec4(position,1.);
  p=at.xyz;
  n=mat3(modelMatrix)*normal;
  gl_Position=projectionMatrix*viewMatrix*at;
  #include <logdepthbuf_vertex>
}`;function se(w,f,x){let v=Xe(-27,27),U=Xe(-29,94),g=v.length,V=g*U.length,e=new Cw(new Float32Array(3*V),3),D=[];for(let F=0;F<U.length-1;F++)for(let E=0;E<g-1;E++){if(v[E]>=-15&&v[E+1]<=15&&U[F]>=-14&&U[F+1]<=76)continue;let $=E+g*F;D.push($,$+g,$+1,$+1,$+g,$+g+1)}let T=new Xw;T.setAttribute("position",e),T.setIndex(D);let h=new uw({uniforms:x.uniforms,vertexShader:He,toneMapped:!1,fragmentShader:`
    ${pf}
    varying vec3 p,n;
    void main(){
      #include <logdepthbuf_fragment>
      float d=distance(cameraPosition,p);
      vec2 uv=p.xz;
      vec2 longWind=localNoise(uv*vec2(.41,1.37));
      vec2 ripple=localNoise(uv*vec2(4.1,8.7)+longWind);
      vec2 frost=localNoise(uv*51.+ripple*.82);
      vec2 wind=longWind*.044+ripple*.089+frost*.14;
      vec3 N=normalize(n+vec3(wind.x,0.,wind.y));
      float sunlit=max(.0,dot(N,keyDirection));
      float cover=shadeAtPoint(p);
      float open=1.-smoothstep(44.,184.,length(uv));
      float contact=ambientAtPoint(p);
      float shade=min(.96,.59*cover+.142*(1.-N.y)+.87*contact);
      vec3 snow=litSnow(sunlit,shade);
      snow*=1.-contact*vec3(.31,.248,.18);
      snow+=vec3(.038,.032,.022)*(longWind.x+ripple.x+frost.y*.42)*open;
      snow-=vec3(.079,.066,.044)*(1.-open);
      gl_FragColor=finishMeadow(inAir(snow,p),1.);
      #include <colorspace_fragment>
    }`}),y=new gw(T,h);y.frustumCulled=!1,y.name="Meadow · drifted shoulders and reconstructed apron",w.add(y);let u=new uw({uniforms:x.uniforms,vertexShader:He,transparent:!0,depthWrite:!1,toneMapped:!1,fragmentShader:`
    ${pf}
    varying vec3 p;
    void main(){
      #include <logdepthbuf_fragment>
      float shade=max(shadeAtPoint(p),ambientAtPoint(p));
      if(shade<.004)discard;
      vec3 tint=mix(vec3(.259,.403,.602),vec3(.354,.361,.529),climate.x);
      gl_FragColor=finishMeadow(tint,shade*(.447-.249*cloudCover()));
      #include <colorspace_fragment>
    }`}),i=new gw(new aw(40,107),u);i.name="Meadow · projected boughs on the training snow",i.renderOrder=-6,w.add(i);let d=W();function t(F){let E=Math.cos(F),$=Math.sin(F);i.rotation.x=F-Math.PI/2,i.position.set(0,.004*E-32.5*$,32.5*E+.004*$);for(let C=0;C<U.length;C++)for(let S=0;S<g;S++){let c=v[S],G=U[C],z=sU(c,G,F),X=E*G+$*z,I=E*z-$*G,H=Math.hypot(c,X);if(H>122){d.set(c,0,X).applyMatrix4(f.surveyFromWorld);let s=f.land.height(d.x,d.z)-f.anchor.y,r=9-20*L((H-174)/32)-Math.max(0,H-208)*.46;I+=(s+r-I)*L((H-122)/39)}e.setXYZ(C*g+S,c,I,X)}e.needsUpdate=!0,T.computeVertexNormals()}return{mesh:y,shadow:i,setPitch:t}}var CD=W(0,1,0),Aw=class{constructor(){N(this,"positions",[]);N(this,"normals",[]);N(this,"colors",[]);N(this,"inds",[])}add(f,x,v,U=n()){let g=this.positions.length/3,V=f.getAttribute("position"),e=f.getAttribute("normal"),D=new Qf(v),T=W();for(let y=0;y<V.count;y++)T.fromBufferAttribute(V,y).applyQuaternion(U).add(x),this.positions.push(T.x,T.y,T.z),T.fromBufferAttribute(e,y).applyQuaternion(U),this.normals.push(T.x,T.y,T.z),this.colors.push(D.r,D.g,D.b);let h=f.getIndex();for(let y=0;y<(h?.count??V.count);y++)this.inds.push(g+(h?h.getX(y):y));return f.dispose(),this}box(f,x,v,U,g,V,e,D=n(),T=0){let h=T?new rg(U,g,V,2,T):new ig(U,g,V);return this.add(h,W(f,x,v),e,D)}rod(f,x,v,U,g=v,V=10){let e=x.clone().sub(f),D=new Cg(g,v,e.length(),V);return this.add(D,f.clone().lerp(x,.5),U,n().setFromUnitVectors(CD,e.normalize()))}tube(f,x,v,U=9,g=0){return this.add(new cg(new tg(f),g||f.length*4,x,U,!1),W(),v)}ball(f,x,v,U=n(),g=16){let V=new Sg(1,g,Math.max(6,Math.round(g*.58)));return V.scale(x.x,x.y,x.z),this.add(V,f,v,U)}geo(){let f=new Xw;return f.setAttribute("position",new Yw(this.positions,3)),f.setAttribute("normal",new Yw(this.normals,3)),f.setAttribute("color",new Yw(this.colors,3)),f.setIndex(this.inds),f.computeBoundingSphere(),f}mesh(f=.67,x=.12,v=!1){let U=new gw(this.geo(),new Fx({vertexColors:!0,roughness:f,metalness:x}));return U.castShadow=U.receiveShadow=v,U}instances(f,x=!1){let v=new DU(this.geo(),new Fx({vertexColors:!0,roughness:.62,metalness:.12}),f);return v.castShadow=v.receiveShadow=x,v}};function Ie(w=4,f=!0,x=!1){let v=new Aw,U="#425069",g="#abb9c9",V="#152234",e="#dc382e",D=.274*w,T=D*2;v.box(0,-.115,-.02,T+.07,.096,.485,U),v.box(0,.228,-.243,T+.072,.6,.065,U,n(-.12)),v.box(0,.55,-.285,T+.074,.075,.095,e,n(-.12));for(let y=0;y<w;y++){let u=.548*(y-(w-1)/2);if(v.box(u,-.048,0,.528,.096,.516,V,n(),f?.037:0),v.box(u,.233,-.181,.515,.55,.114,V,n(-.125),f?.029:0),v.box(u,.473,-.161,.48,.049,.014,e,n(-.12)),f)for(let i=0;i<4;i++){let d=u+(i-1.5)*.105;v.box(d,.24,-.115,.006,.406,.008,"#48505d",n(-.12)),v.box(d,.001,.026,.004,.003,.383,"#364052")}}for(let y of[-1,1]){let u=y*(D+.058);v.rod(W(u*.86,-.125,-.13),W(u,-.12,-.13),.035,g),v.rod(W(u,-.12,-.13),W(u,1.22,-.28),.039,U),v.rod(W(u,1.22,-.28),W(0,1.75,-.26),.043,U),v.rod(W(y*(D+.022),.075,.211),W(y*(D+.022),.075,-.22),.036,V),v.rod(W(y*(D+.022),.075,.18),W(y*(D+.022),-.126,.18),.018,U),v.rod(W(u,.465,-.22),W(u*1.035,.465,-.22),.067,g)}v.rod(W(0,1.738,-.26),W(0,2.68,0),.064,U),v.rod(W(0,2.68,-.25),W(0,2.68,.312),.072,g),v.box(0,2.625,0,.2,.126,.37,U);let h=new Aw;for(let y of[-1,1])h.rod(W(y*(D+.043),0,0),W(y*(D+.043),-.13,.737),.027,g),f&&h.rod(W(y*(D+.043),-.033,.186),W(y*(D+.043),-.106,.573),.034,V);if(h.rod(W(-D-.043,-.13,.737),W(D+.043,-.13,.737),.035,e),x)for(let y=0;y<w;y+=2){let u=.548*(y-(w-2)/2);h.rod(W(u,-.13,.737),W(u,-.931,.774),.025,g),h.rod(W(u-.44,-.931,.774),W(u+.44,-.931,.774),.034,V)}return{bottom:v,bar:h}}var je=w=>n(-k*.66*(1-w));function Px(w,f,x="#ffffff",v=!1){let U=document.createElement("canvas");U.width=v?256:512,U.height=v?256:144;let g=U.getContext("2d");g.beginPath(),v?g.arc(128,128,126,0,Math.PI*2):g.roundRect(1,1,510,142,16),g.fillStyle=f,g.fill(),g.strokeStyle=x,g.lineWidth=v?10:8,g.stroke(),g.font=v?"800 124px Arial,sans-serif":'650 56px "PingFang SC","Microsoft YaHei",sans-serif',g.fillStyle=x,g.textAlign="center",g.textBaseline="middle",g.fillText(w,U.width*.5,U.height*.51,U.width*.87);let V=new yv(U);return V.colorSpace=wx,V.anisotropy=8,V}function Dx(w){let f=new Set,x=new Set,v=new Set;w.traverse(U=>{if(U instanceof DU&&U.dispose(),U instanceof gw||U instanceof Fg||U instanceof Lw){f.add(U.geometry);let g=Array.isArray(U.material)?U.material:[U.material];for(let V of g)x.add(V)}}),x.forEach(U=>{for(let g of Object.values(U))g instanceof ix&&v.add(g);if(U instanceof uw)for(let{value:g}of Object.values(U.uniforms))g instanceof ix&&v.add(g);U.dispose()}),f.forEach(U=>U.dispose()),v.forEach(U=>U.dispose()),w.clear()}function Re(){let x=Vx(642109),v=new Uint8Array(256*384*4);function U(V,e,D,T,h,y,u){let i=V*256,d=e*384,t=D*256-i,F=T*384-d,E=1/Math.max(1e-7,t*t+F*F),$=Math.max(2,Math.floor(i+Math.min(0,t)-h-1)),C=Math.min(253,Math.ceil(i+Math.max(0,t)+h+1)),S=Math.max(2,Math.floor(d+Math.min(0,F)-h-1)),c=Math.min(381,Math.ceil(d+Math.max(0,F)+h+1));for(let G=S;G<=c;G++)for(let z=$;z<=C;z++){let X=z-i,I=G-d,H=Math.max(0,Math.min(1,(X*t+I*F)*E)),s=X-H*t,r=I-H*F,B=4*(z+256*G),A=Math.max(0,Math.min(1,h*(1-.51*H)+.7-Math.sqrt(s*s+r*r)));A<=0||(v[B]=Math.max(v[B],A*255),v[B+1]=Math.max(v[B+1],y*A*255),v[B+2]=Math.max(v[B+2],u*A*255),v[B+3]=255)}}for(let V=0;V<27;V++){let e=V/27,D=.5+.035*Math.sin(4*e);U(D,e,.5+.035*Math.sin(4*(e+.039)),e+.039,3.9-2*e,0,.19);for(let T of[-1,1]){let h=(.14+.28*x())*(1-.89*e**2),y=D+T*h,u=e+(.05+.18*x())*(1-e**2),i=x()>.55?x()*.85:0;U(D,e,y,u,2.33,i,.48);for(let d=0;d<23;d++){let t=(d+.8*x())/23,F=D+T*h*t,E=e+(u-e)*t,$=(.036+.076*x())*(1-.41*t);for(let C of[-1,1]){let S=F+T*$*(.18+x()),c=E+$*(.39+C*(.28+.53*x()));U(F,E,S,c,.6+x(),i*(1-t),.26+x()*.74)}}if(i>.41)for(let d=0;d<9;d++){let t=x()*.84,F=D+T*h*t,E=e+(u-e)*t;U(F,E,F+T*x()*.076,E+x()*.052,x()*6+.9,i,.86)}}}let g=new Zw(v,256,384,Pw);return g.generateMipmaps=!0,g.minFilter=kw,g.magFilter=Hw,g.needsUpdate=!0,g}function jU(w,f,x){let v=[[0,w.count],[0,w.count],[0,w.count]],U=[...w.array];for(let[V,e]of[x,f].entries())if(!(e.length>=w.count)){v[V]=[U.length,e.length];for(let D of e)U.push(D)}return{packed:new Cw(Uint16Array.from(U),1),ranges:v}}function tD(w,f){let x=[],v=(U,g)=>g*(w+1)+U;for(let U=0;U<w;){let g=U+f>=w-1?w:U+f;for(let V=0;V<w;){let e=V+f>=w-1?w:V+f;if(V>0&&U>0&&e<w&&g<w){let D=v(V,U),T=v(V,g),h=v(e,U),y=v(e,g);x.push(D,T,h,h,T,y)}else{let D=[v(V,U)];if(!V)for(let h=U+1;h<g;h++)D.push(v(V,h));if(D.push(v(V,g)),g===w)for(let h=V+1;h<e;h++)D.push(v(h,g));if(D.push(v(e,g)),e===w)for(let h=g-1;h>U;h--)D.push(v(e,h));if(D.push(v(e,U)),!U)for(let h=e-1;h>V;h--)D.push(v(h,U));let T=v(V+e>>1,U+g>>1);for(let h=0;h<D.length;h++)x.push(T,D[h],D[(h+1)%D.length])}V=e}U=g}return x}function re(w,f){let x=new Map,v=new Map,U=[];function g(e,D){let T=e+":"+D;return v.has(T)||v.set(T,tD(e,D)),v.get(T)}for(let e of w.root.children){if(!(e instanceof gw)||e===w.sky)continue;let D=e.geometry,T=D.getAttribute("position"),h=D.index,y=Math.round(Math.sqrt(T.count))-1,u=T.getX(y)-T.getX(0),i=u/y,d=Math.hypot(T.getX(0)+u/2-f.x,T.getZ(0)+u/2-f.z);if(i===5||d<u*.708+231)continue;let t=x.get(h);t||(t=jU(h,g(y,i===2?4:2),g(y,i===2?8:4)),x.set(h,t)),D.setIndex(t.packed),U.push({g:D,ranges:t.ranges})}let V=-1;return e=>{if(e!==V){V=e;for(let{g:D,ranges:T}of U)D.setDrawRange(...T[e])}}}var Zx=2*Math.PI;function SD(){let w=Vx(153831),f=[];function x(v,U,g,V){let e=.83+.38*w();Sf.some(D=>Math.hypot(v-D.x,U-D.z)<7.7*D.scale+1.3)||U>-19&&U<80&&Math.abs(v)-.292*g*e<16.7||U>=80&&Math.abs(v)<14+(U-80)*.33||Math.abs(v)<17&&U>=-21&&U<79||f.some(D=>(D.x-v)**2+(D.z-U)**2<(.95+.131*(D.height+g))**2)||f.push({x:v,z:U,height:g,radial:e,yaw:Zx*w(),kind:Math.floor(w()*(V===0?4:3)),grade:V,tone:w()})}for(let[v,U,g]of[[22,4,13.8],[24,22,12.1],[21,59,10.6],[-21,16,11.9],[-22,73,12.4],[22,82,13.4],[27,52,17.2],[-25,55,16.3],[-24,-8,14.8],[-21,0,8.9],[25,-31,13.7],[20,36,8.1]])x(v,U,g,0);for(let v of[-1,1]){for(let U=0;U<46;U++){let g=-26+U*2.94+w()*3.3,V=v*(20.4+Math.sin(g*.16+v*.71)*1.34+w()*5.9);x(V,g,3.1+w()**1.28*12.7,0)}for(let U=0;U<75;U++){let g=-47+w()*164,V=v*(26.7+w()*13.7+3.6*Math.sin(g*.107));x(V,g,3.7+w()**1.5*13.8,1)}for(let U=0;U<420;U++){let g=-109+w()*248,V=v*(32+w()*91);Math.hypot(V,g)>143||x(V,g,3.2+w()**1.42*13.5,2)}for(let U=0;U<42;U++){let g=-22-w()*21,V=v*w()*32;x(V,g,3.14+w()**1.7*12.6,1)}for(let U=0;U<76;U++)x(v*w()*45,-46-w()*58,4.5+w()**1.43*14.2,2);for(let U=0;U<26;U++)x(v*(18.5+w()*3.7),w()*114-16,1.45+w()*3.12,1)}return f.filter(v=>!(v.z>22&&v.z<35&&v.x<-17&&v.x>-24&&v.height>5))}function cD(w,f){let x=Vx(774620+w*7919+f*229),v=Vx(19983+w*17+f*347),U=[],g=[],V=[],e=[],D=[],T=[],h=[16,13,9][f],y=[1,.91,1.04,.86][w],u=[],i=[],d=0;function t(z=!0,X=!0){for(let I=d;I<e.length;I++)z&&u.push(e[I]),X&&i.push(e[I]);d=e.length}function F(z,X,I,H,s,r,B,A,j){return U.push(z,X,I),g.push(H,s,r),V.push(B,A,j),T.push(-1,-1),U.length/3-1}function E(z,X,I,H){e.push(z,X,I,z,I,H)}for(let z=0;z<=9;z++){let X=Zx*z/9,I=Math.cos(X),H=Math.sin(X),s=F(I*.014,-.058,H*.014,I,0,H,-1,.48,0);F(I*.001,.932,H*.001,I,.1,H,-1,.99,0),z&&E(s-2,s-1,s+1,s)}t();for(let z=0;z<h;z++){let X=z/(h-.1),I=(.201*Math.pow(1-X,.69)+.015)*y,H=Math.max(4,Math.round(8.8-f*1.72-X*2.32+x())),s=2.39996*z+.36*x();for(let r=0;r<H;r++){let Vw=function(Uw,ew){let Dw=vw+1;for(let Ww=0;Ww<P;Ww+=ew)for(let cw=0;cw<vw;cw+=ew){let iw=Math.min(Ww+ew,P),p=Math.min(cw+ew,vw),Ew=K+Ww*Dw+cw,tw=K+Ww*Dw+p,dw=K+iw*Dw+p,jw=K+iw*Dw+cw;Uw.push(Ew,tw,dw,Ew,dw,jw)}};var c=Vw;let B=s+Zx*(r+.31*x())/H,A=Math.cos(B),j=Math.sin(B),Y=I*(.704+.408*x()),R=.139+.895*X+(x()-.5)*.054,Q=(.187+.471*x())*Y,b=Y*(.081+.159*x()),q=(x()-.5)*Y*.21,Z=Y*(.238+.204*x()+.039*f)+.003,a=(.007+.018*(1-X))*(.69+x()*.72)+.002*f,m=.83+.16*x(),l=Uw=>R-Q*Uw*(1.58-.58*Uw)+b*Math.max(0,(Uw-.704)*3.37)**2,O=(Uw,ew,Dw,Ww,cw,iw,p)=>{let Ew=Uw*Y,tw=ew*Z+q*Uw*Uw;return F(A*Ew-j*tw,l(Uw)+Dw,j*Ew+A*tw,A*.32-j*Ww,cw,j*.32+A*Ww,iw,p*m,Uw)};D.push({x:A*Y-j*q,z:j*Y+A*q,y:l(1),rise:R,width:Z*.78});let _=O(.02,0,0,0,.61,0,.4),fw=O(1.068,0,-.005,0,.75,0,.96),M=O(.41,-.41,-.014,-1,.15,0,.64),hw=O(.46,.41,-.014,1,.2,0,.64);E(_,M,fw,hw),t();for(let Uw of[-1,1]){let ew=[10,6,3][f];for(let Dw=0;Dw<ew;Dw++){let tw=function(dw,jw){let bw=O(Ww+Ew*dw+jw*p,Uw*(.024+cw*dw-.15*jw),-.003-iw*dw+.018*jw*(1-X),Uw*.74,.35-.54*dw,0,.57+.29*Ww);return T[bw*2]=jw*.5+.5,T[bw*2+1]=dw,bw};var G=tw;let Ww=.052+.765*(Dw+.32*x())/ew,cw=(.69+.63*Math.sin(Ww*3.29))*(.73+.43*x()),iw=(.019+.083*x())*(1-X)*(.61+cw*.57)+.007,p=.073+.119*x()+.025*f,Ew=.059+.23*x();E(tw(0,-1),tw(1,-1),tw(1,1),tw(0,1)),t(f===2||Dw%4!==2,Dw%2===0)}}let vw=[7,5,3][f],P=[7,4,3][f],K=U.length/3,xw=x()*Zx;for(let Uw=0;Uw<=P;Uw++){let ew=Uw/P,Dw=Math.sin(Math.PI*ew)**.53,Ww=(.138+.976*Dw)*(.718+.197*x()+.12*Math.sin(ew*10+xw)),cw=(.39+.77*Dw)*a,iw=.17+.18*x();for(let p=0;p<=vw;p++){let Ew=(p/vw-.5)*4.28,tw=Math.sin(Ew),dw=Math.cos(Ew),jw=.56+.42*Math.max(0,dw),bw=Ww*(1+.095*Math.sin(2.1*p+xw+ew*9)),pw=cw*(dw*(1+.16*Math.cos(3.6*p+xw+ew*16))+.34-iw*tw*tw),cf=p===0||p===vw,_f=(.47+.48*ew+.22*X)*(.84+jw*.16),nf=O(.047+.934*ew,tw*bw,pw,tw,dw,cf?.64:.992,_f);p&&Uw&&E(nf-vw-2,nf-vw-1,nf,nf-1)}}if(Vw(u,2),Vw(i,f===0?3:2),t(!1,!1),f<2&&v()<(f===0?.94:.54))for(let Uw of[-1,1]){if(v()<.24)continue;let ew=.258+.406*v(),Dw=.21+.136*v(),Ww=.48+.311*v(),cw=.35+.26*v(),iw=.86+v()*.46,p=O(ew,Uw*Ww,a*iw,Uw*.21,.94,.991,.847),Ew=f===0?7:5,tw=U.length/3;for(let dw=0;dw<Ew;dw++){let jw=(dw+.09*v())*Zx/Ew,bw=Math.cos(jw),pw=Math.sin(jw),cf=ew+Dw*bw+.027*v(),_f=Uw*(Ww+pw*cw),nf=Math.max(.04,.72+.25*bw);O(cf,_f,a*(.272-.31*pw),pw*Uw,.19,.934,nf),O(cf-.012,_f*.94,a*(-.55-.43*v()),pw*Uw,-.37,.8,nf*.81);let mx=tw+2*dw,gU=tw+2*((dw+1)%Ew);e.push(p,mx,gU),E(mx,mx+1,gU+1,gU)}t(f===0&&r%2===0,!1)}}}let $=[[.935,.009],[.958,.017],[.974,.014],[.987,.011],[.994,.004],[.995,0]];for(let[z,[X,I]]of $.entries())for(let H=0;H<=7;H++){let s=H*Zx/7,r=Math.cos(s),B=Math.sin(s),A=I*(1+.19*Math.cos(s*3+w)),j=F(r*A+.003,B*.003+X,B*A,r,.26+.15*z,B,z===0?.25:z===1?.78:1,.72+.051*z,1);z&&H&&E(j-9,j-8,j,j-1)}for(let z=0;z<17;z++){let X=z*2.399+w,I=Math.cos(X),H=Math.sin(X),s=z/17,r=.744+s*.223,B=(.061-.039*s)*(.79+.31*v()),A=.033+(.037-.025*s)*v(),j=U.length/3;for(let Y of[0,1])for(let R of[-1,1]){let Q=B*.58*R,b=F(I*B*Y-H*Q,r-Y*A+.007*R,H*B*Y+I*Q,I,.24,H,0,.76,Y);T[b*2]=R*.5+.5,T[b*2+1]=Y}E(j,j+2,j+3,j+1)}t();let C=new fx;C.setAttribute("position",new Yw(U,3)),C.setAttribute("normal",new Yw(g,3)),C.setAttribute("tint",new Yw(V,3)),C.setAttribute("uv",new Yw(T,2)),C.setIndex(e);let S=jU(C.index,u,i);return C.setIndex(S.packed),{geometry:C,casts:D,ranges:S.ranges}}var zD=`
${Nf}
attribute vec4 tree,form;
attribute vec3 tint;
varying vec3 paint,pointWorld,N;
varying vec3 branch;
varying vec2 sprig;
varying float exposure;
void main(){
  sprig=uv;
  mat2 r=mat2(form.x,form.y,-form.y,form.x);
  float wind=sin(weatherSeconds*1.27+tree.z*.081+tree.x*.17);
  float pulse=sin(weatherSeconds*.73+position.y*7.+tree.x*.113);
  vec2 sway=vec2(.006,.0018)*(wind*.74+pulse*.35)*position.y*position.y;
  float irregular=.052*sin(tree.x*.72+position.y*16.)+.041*cos(tree.z*.56+position.y*21.);
  vec2 off=r*position.xz*form.z*(1.+irregular)+sway;
  vec2 n=r*normal.xz;
  N=normalize(vec3(n.x,normal.y,n.y));
  paint=tint*vec3(1.,form.w,1.);
  float quiver=.0018*tint.z*tint.z*sin(tree.z*2.1+weatherSeconds*2.7+position.y*18.);
  pointWorld=tree.xyz+tree.w*vec3(off.x,position.y+quiver,off.y);
  branch=position*tree.w;
  float radial=dot(normalize(off+vec2(.00001)),keyDirection.xz);
  exposure=clamp(.44+.42*radial+.26*position.y+.18*tint.z,.08,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(pointWorld,1.);
  #include <logdepthbuf_vertex>
}`,GD=`
${pf}
varying vec3 paint,pointWorld,N;
varying vec3 branch;
varying vec2 sprig;
varying float exposure;
uniform sampler2D sprigs;
void main(){
  #include <logdepthbuf_fragment>
  float sky=clamp(.5+.5*N.y,.0,1.);
  float range=distance(cameraPosition,pointWorld);
  float mist=smoothstep(14.,46.,range);
  float outside=smoothstep(33.,104.,range);
  float direct=max(.0,dot(normalize(N),keyDirection))*mix(.56,1.,exposure);
  float openness=clamp(paint.y,.23,1.);
  vec2 uv=branch.xy+branch.zy*vec2(.62,.15);
  vec2 frost=localNoise(uv*8.42);
  vec2 needles=localNoise(uv*vec2(73.,26.)+frost*.97);
  float breakUp=.14*needles.r+.073*frost.r;
  vec3 snow=litSnow(direct,(1.-openness)*.46);
  snow*=.59+.29*openness+.084*sky+breakUp*(.31-.21*mist)+.073*exposure;
  vec3 pine=mix(vec3(.038,.086,.107),vec3(.191,.289,.269),.69*direct+.29*sky);
  pine*=.46+.61*openness;
  pine+=vec3(.075,.091,.076)*(frost.g+needles.r)*(.94-.49*outside);
  if(paint.x<-.5)pine=mix(vec3(.102,.077,.068),vec3(.326,.269,.218),direct)*openness;
  float cover=smoothstep(.41,.84,paint.x+.14*frost.g+.23*needles.g);
  if(sprig.x>=.0){
    vec3 leaf=texture2D(sprigs,sprig,-.29).rgb;
    if(leaf.r<.293-.048*outside)discard;
    pine*=.77+.29*leaf.b;
    cover=smoothstep(.22,.81,leaf.g+.18*frost.x)*.76;
  }
  vec3 color=mix(pine,snow,cover);
  color=mix(color,vec3(.678,.796,.917),cloudCover()*.066);
  // The inner forest still has readable needles. Behind it, intervening
  // cold air closes the contrast range before it washes out the silhouette.
  float soft=.13*mist+.32*outside;
  vec3 shade=mix(vec3(.423,.584,.712),vec3(.691,.642,.626),climate.x);
  vec3 diffuse=mix(shade,vec3(.761,.819,.883),.24*sky+.13*direct);
  color=mix(color,diffuse,soft);
  color+=vec3(.015,.035,.058)*(1.-exposure);
  gl_FragColor=finishMeadow(inAir(color,pointWorld),1.);
  #include <colorspace_fragment>
}`;function Be(w,f){let x=SD(),v=new uw({uniforms:{...f.uniforms,sprigs:{value:Re()}},vertexShader:zD,fragmentShader:GD,side:rw,toneMapped:!1}),U=[];for(let e of[0,1,2])for(let D=0;D<(e===0?4:3);D++){let{geometry:T,casts:h,ranges:y}=cD(D,e),u=new Map;for(let i of x){if(i.kind!==D||i.grade!==e)continue;let d=Math.floor(i.z/(e===2?55:38))*10+(i.x>0?1:0),t=u.get(d);t||u.set(d,t=[]),t.push(i)}for(let i of u.values()){let d=new fx;for(let $ of["position","normal","uv","tint"])d.setAttribute($,T.getAttribute($));d.setIndex(T.index);let t=new af(new Float32Array(i.length*4),4),F=new af(new Float32Array(i.length*4),4);t.setUsage(yf),d.setAttribute("tree",t),d.setAttribute("form",F),d.instanceCount=i.length;let E=new gw(d,v);E.name="Meadow · spruce "+e+" / "+D,w.add(E),U.push({mesh:E,tree:t,form:F,selected:i,casts:h,ranges:y})}}function g(e){for(let{mesh:D,tree:T,form:h,selected:y,casts:u}of U){let i=new Bw(1/0,1/0,1/0),d=new Bw(-1/0,-1/0,-1/0);for(let[t,F]of y.entries()){let E=Lf(F.x,F.z,e),$=F.height,C=.43*$*F.radial;i.x=Math.min(i.x,E.x-C),i.y=Math.min(i.y,E.y-.21*$-.18),i.z=Math.min(i.z,E.z-C),d.x=Math.max(d.x,E.x+C),d.y=Math.max(d.y,E.y+1.076*$),d.z=Math.max(d.z,E.z+C);let S=Math.cos(F.yaw),c=Math.sin(F.yaw);if(T.setXYZW(t,E.x,E.y-.08,E.z,$),h.setXYZW(t,S,c,F.radial,.84+F.tone*.286),Math.abs(F.x)>76||F.z>130||F.z<-66)continue;let{shadow:G}=f;G.spot(E,$*.083,.69),G.pool(E.x,E.z,.46+$*F.radial*.268,.671),G.pool(E.x,E.z,.31+$*.104,.905),G.stroke(E.x,E.y,E.z,E.x,E.y+$*.962,E.z,$*.017,$*.009,.89);for(let z of u){let X=$*F.radial*(S*z.x-c*z.z),I=$*F.radial*(c*z.x+S*z.z),H=$*F.radial*z.width;G.stroke(E.x,E.y+z.rise*$,E.z,E.x+X,E.y+z.y*$,E.z+I,H*.56,H*.39,.84-z.rise*.13)}}D.geometry.boundingSphere=new Xx(i.clone().lerp(d,.5),i.distanceTo(d)*.5+.55),T.needsUpdate=h.needsUpdate=!0}}let V=-1;return{trees:x,setPitch:g,detail(e){if(V!==e){V=e;for(let D of U)D.mesh.geometry.setDrawRange(...D.ranges[e])}}}}var Yf="#485361",vf="#462c22",RU="#f2e7c2",hx="#f6faff";function XD(w,f){let v=Sf.length,U=2*Math.PI/768,g=new Uint8Array(768*v*4),V=new Zw(g,768,v,Pw);V.magFilter=V.minFilter=Hw,V.wrapS=gf;let e=W(),D=new Float32Array(768*v).fill(-2);for(let[h,y]of Sf.entries())for(let u=0;u<768;u++){let i=(u+.5)*U,d=Math.cos(i),t=Math.sin(i),F=-2;for(let E=222;E<=16e3;E*=1.093)e.set(y.x+d*E,0,y.z+t*E).applyMatrix4(w.surveyFromWorld),F=Math.max(F,(w.land.height(e.x,e.z)-w.anchor.y)/E);D[h*768+u]=F}function T(h){for(let[y,u]of Sf.entries()){let i=Lf(u.x,u.z,h).add(W(0,u.scale*2.13));for(let d=0;d<768;d++){let t=y*768+d;g[4*t]=Math.max(0,Math.min(255,128+111*D[t])),g[4*t+1]=0,g[4*t+2]=0,g[4*t+3]=255}for(let d of f){let t=Lf(d.x,d.z,h).sub(i),F=Math.hypot(t.x,t.z);if(F<3||F>140)continue;let E=Math.round(Math.atan2(t.z,t.x)/U),$=Math.max(1,Math.ceil(Math.atan2(d.height*d.radial*.21,F)/U));for(let C=-$;C<=$;C++){let S=t.y+d.height*(1-Math.pow(Math.abs(C/$),1.4)*.87),c=y*768+(E+C+768)%768,G=Math.max(0,Math.min(255,128+111*S/F));G>g[c*4+1]&&(g[c*4+1]=Math.round(G),g[c*4+2]=255*Math.max(0,1-F/151))}}}V.needsUpdate=!0}return{map:V,setPitch:T}}function rU(w,f=w.uniforms.seeds.value,x=-1){return new uw({uniforms:{...w.uniforms,skyline:{value:f},row:{value:x}},vertexColors:!0,toneMapped:!1,side:rw,vertexShader:`
    ${Nf}
    varying vec3 p,N,ink,local;
    void main(){
      local=position;
      vec4 at=modelMatrix*vec4(position,1.);
      p=at.xyz;
      N=normalize(mat3(modelMatrix)*normal);
      ink=pow(max(color,vec3(.0)),vec3(.454545));
      gl_Position=projectionMatrix*viewMatrix*at;
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    ${pf}
    varying vec3 p,N,ink,local;
      uniform sampler2D skyline;
      uniform float row;
    void main(){
      #include <logdepthbuf_fragment>
      vec3 normal=normalize(N);
      float direct=max(.0,dot(normal,keyDirection));
      float sky=.5+.5*normal.y;
      float timber=smoothstep(.017,.147,ink.r-ink.g)*(1.-smoothstep(.65,.94,ink.r));
      vec2 uv=vec2(local.x+.7*local.z,local.y);
      vec2 ring=localNoise(uv*vec2(1.42,67.9)+.86*localNoise(uv*vec2(.56,5.23)));
      vec2 st=localNoise(uv*26.);
      vec3 light=mix(vec3(.588,.658,.784),vec3(1.11,1.052,.956),direct);
      light*=mix(1.,.67+.37*sky,1.-direct);
      light*=mix(vec3(1.),vec3(1.089,.906,.799),climate.x*direct);
      vec3 rgb=ink*(light+st.y*.09+timber*(ring.x*.26+ring.y*.16));
      float eave=5.61-abs(local.x)*.51-local.y;
      float overhang=(1.-smoothstep(.74,1.46,eave))*smoothstep(.0,.14,eave);
      float base=1.-smoothstep(.0,.63,local.y);
      float joins=1.-smoothstep(.0,.17,abs(fract((local.y-.883)/.191)-.5));
      rgb*=1.-.26*overhang-.23*base-.21*joins*timber*step(abs(local.z),3.);
      float cap=smoothstep(.85,.95,ink.b)*smoothstep(.8,.94,ink.r);
      rgb=mix(rgb,litSnow(direct,.016)+st.g*.022,cap);
      bool windowPane=distance(ink,vec3(.949,.775,.469))<.046 ||
                      distance(ink,vec3(.278,.387,.463))<.054 ||
                      distance(ink,vec3(.914,.672,.329))<.042;
      if(windowPane&&row>.0){
        vec3 incident=normalize(p-cameraPosition);
        vec3 skyRay=reflect(incident,normal);
        float longitude=atan(skyRay.z,skyRay.x);
        float angle=localNoise(vec2(longitude*18.,7.)).g;
        float edge=localNoise(vec2(longitude*67.,skyRay.y*32.)).r;
        vec3 relief=texture2D(skyline,vec2(longitude*.159154943,row)).rgb;
        vec2 slopes=(relief.xy*255.-128.)/111.;
        float grade=skyRay.y/max(.15,length(skyRay.xz));
        float high=smoothstep(slopes.x-.021,slopes.x+.014,grade);
        vec3 glass=mix(vec3(.286,.447,.587)+.14*angle,vec3(.354,.593,.779)+.111*edge,high);
        float trees=1.-smoothstep(slopes.y-.024,slopes.y+.014,grade);
        vec3 pine=mix(vec3(.349,.484,.594),vec3(.016,.076,.102),relief.b);
        glass=mix(glass,pine+.16*edge,trees);
        glass=mix(glass,vec3(.711,.835,.927),1.-smoothstep(-.17,-.122,grade));
        float candle=ink.r>.7?1.:.11;
        float inside=clamp(.41+.16*sin(local.y*10.)+.62*climate.x+.21*angle,.09,1.);
        float shade=1.-smoothstep(.0,.13,abs(fract(uv.x*5.73)-.5));
        float reflection=clamp(.59-.35*climate.x+.15*edge+.47*pow(1.-abs(dot(incident,normal)),3.),.24,.96);
        vec3 room=vec3(1.,.636,.241)*inside*candle*(1.-.28*shade);
        rgb=mix(room,glass,reflection)+vec3(.201,.127,.044)*candle;
      }
      gl_FragColor=finishMeadow(inAir(rgb,p),1.);
      #include <colorspace_fragment>
    }`})}function HD(w){let f=new Aw,x=Vx(43805+w*287),v=["#865134","#77452c","#693d26","#754229","#844e32","#6e422c"],U=["#31584a","#8f3922","#384e54","#665643","#843129"][w],g=()=>v[Math.floor(v.length*x())],V=["#605953","#6d6660","#7c7268","#8b8071"];f.box(0,-.18,0,7.26,1.7,5.82,Yf);for(let T of[-1,1]){for(let h=0;h<4;h++)for(let y=0;y<10;y++){let u=(y-4.5)*.716+(h%2?.12:-.12);f.box(u,h*.19-.03,T*2.925,.69,.176,.06+.035*x(),V[Math.floor(x()*4)])}f.box(0,.703,T*2.91,7.48,.178,.209,vf);for(let h=0;h<25;h++){let y=.883+.191*h,u=Math.min(7.43,Math.max(.088,2*(5.61-y)/.51));f.box(0,y,T*2.812,u,.178,.207,g()),h<16&&(f.box(3.56*T,y,0,.218,.179,5.94+.16*(h%2),g()),f.box(3.68*T,y,0,.03,.143,5.98+.16*(h%2),g()))}}function e(T,h,y,u,i=!0){let d=n(0,u),t=x()>.55?"#f3c778":"#456277";function F(E,$,C,S,c,G,z){let X=W(E,$,C).applyQuaternion(d).add(W(T,h,y));f.box(X.x,X.y,X.z,S,c,G,z,d)}F(0,0,.03,1.27,1.317,.143,vf),F(0,0,.112,1.15,1.201,.035,RU),F(0,0,.141,1.012,1.066,.036,t),F(0,0,.17,.044,1.1,.034,RU);for(let E of[-.171,.205])F(0,E,.17,1.05,.045,.034,RU);if(F(0,-.682,.19,1.44,.107,.355,vf),F(0,-.611,.228,1.45,.074,.318,hx),i)for(let E of[-1,1]){F(.884*E,0,.019,.447,1.243,.138,U);for(let $ of[-.45,.45])F(.884*E,$,.117,.45,.084,.044,vf);for(let $=0;$<7;$++)F(.884*E,.089*($-3),.101,.423,.073,.038,U)}}for(let T of[-1,1]){e(T*2.19,1.974,2.962,0),e(T*2.19,1.913,-2.962,Math.PI);for(let h of[-1.49,1.49])e(T*3.709,2.04,h,T*Math.PI/2);e(0,4.175,T*2.973,T>0?0:Math.PI,!1)}f.box(0,1.708,2.973,1.42,2.27,.2,vf),f.box(0,1.739,3.084,1.203,2.2,.087,"#9e603b"),f.box(0,2.177,3.132,.897,.73,.031,"#e9ac54");for(let T of[-.28,.04,.28])f.box(T,2.177,3.167,.034,.76,.042,vf);f.box(.47,1.53,3.159,.212,.045,.07,"#dab575");for(let T of[.984,1.636,2.519])f.box(-.522,T,3.146,.219,.048,.041,Yf),f.rod(W(-.582,T-.06,3.157),W(-.582,T+.06,3.157),.023,Yf);for(let T of[-.43,-.2,.2,.43])f.box(T,1.173,3.14,.014,.889,.021,vf);f.box(0,2.87,3.18,.14,.097,.39,Yf),f.rod(W(0,2.756,3.367),W(0,2.872,3.367),.039,Yf),f.rod(W(0,2.732,3.367),W(0,2.813,3.367),.179,Yf,.064),f.rod(W(0,2.578,3.367),W(0,2.731,3.367),.086,"#f3c778",.109),f.box(0,3.354,3.969,7.837,.232,.23,vf),f.box(0,3.486,4.019,7.86,.053,.189,hx),f.box(0,.526,3.407,7.78,.207,1.265,vf),f.box(0,-.256,3.341,7.47,1.35,1.28,"#4b4542");for(let T=0;T<12;T++)f.box((T-5.5)*.618,.143,3.986,.6,.386,.107,V[T%4]),f.box((T-5.5)*.618,.392,4.026,.61,.116,.137,"#564339");for(let T=0;T<4;T++)f.box(0,.556-T*.154,3.94+T*.27,1.97,.188,.309,g()),f.box(0,.664-T*.154,3.964+T*.27,1.96,.047,.284,hx);for(let T of[-1,1]){for(let u=0;u<15;u++)f.box(T*(1.13+u*.184),1.075,3.972,.071,.935,.09,g());f.box(T*2.46,1.51,3.973,2.78,.124,.187,vf),f.box(T*2.46,1.601,3.973,2.791,.074,.204,hx);for(let u of[1.065,3.794]){let i=5.588-.51*u;f.box(u*T,(i-.411)/2,3.952,.165,i+.411,.168,vf),f.box(u*T,.032,3.952,.242,.398,.246,Yf),f.box(u*T,3.202,3.954,.249,.107,.229,"#805439")}f.box(T*1.567,3.796,3.968,.163,1.34,.165,vf,n(0,0,T*.803)),f.box(T*3.346,2.891,3.966,.157,1.249,.16,vf,n(0,0,T*.811));let h=-Math.atan(.51)*T,y=n(0,0,h);f.box(T*2.18,4.48,.077,4.924,.213,8.52,vf,y),f.box(T*2.18,4.592,.077,4.926,.066,8.562,Yf,y),f.box(T*2.168,4.74,.077,4.984,.276,8.617,hx,y,.109);for(let u=0;u<12;u++){let i=-3.94+u*.712;f.box(T*3.881,3.472,i,.67,.167,.173,g(),y);let d=.41+.14*x();f.ball(W(T*4.302,3.647,i),W(.206,.142+.123*x(),d),hx,y,9),x()>.46&&f.rod(W(T*4.326,3.527,i),W(T*4.326,3.23-.24*x(),i),.033,"#c0d7e5",.002,5)}f.box(0,3.083,T*3.054,7.64,.237,.221,vf),f.box(T*2.154,4.487,4.374,4.947,.18,.152,g(),y)}f.box(0,5.739,.077,.369,.247,8.609,hx,n(),.106);let D=1.984;f.box(D,5.022,-1.514,.645,2.68,.615,"#665f59");for(let T of[6.14,6.347])f.box(D,T,-1.514,.797,.087,.753,Yf);return f.box(D,6.438,-1.514,.783,.128,.719,hx,n(),.046),f.rod(W(D,6.449,-1.514),W(D,6.775,-1.514),.134,Yf),f.geo()}function sD(w,f){let x=new Float32Array(46*Sf.length*3);for(let e=0;e<x.length/3;e++)x.set([e%46,Math.floor(e/46),Math.sin(e*671)],e*3);let v=new Xw;v.setAttribute("position",new Cw(x,3));let U=Sf.map(()=>W()),g=new uw({uniforms:{...f.uniforms,outlets:{value:U}},depthWrite:!1,transparent:!0,toneMapped:!1,vertexShader:`
      ${Nf}
      uniform vec3 outlets[5];
      varying float power;
      void main(){
        float t=weatherSeconds;
        float u=fract(position.x/46.+t*.092+.28*position.y);
        float s=position.z;
        vec3 base=outlets[int(position.y)];
        vec3 shift=vec3(5.6*u*u+.5*u*sin(5.*u+.5*t)+s*u*.66,
          4.68*u+.17*u*sin(16.*u+.8*t)+.29*u*s,.8*u*u+.57*u*s);
        vec4 eye=modelViewMatrix*vec4(base+shift,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp((.26+u*2.21)*820./max(.23,-eye.z),1.,98.);
        power=(1.-u)*smoothstep(.0,.058,u)*(.131+.054*s);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying float power;
      void main(){
        #include <logdepthbuf_fragment>
        float falloff=1.-smoothstep(.0,.496,length(gl_PointCoord-.5));
        gl_FragColor=vec4(vec3(.801,.868,.96),power*falloff*falloff);
      }`}),V=new Lw(v,g);return V.frustumCulled=!1,V.name="Meadow · stove vapour",V.renderOrder=1,w.add(V),U}function Ae(w,f,x,v){let U=XD(x,v),g=sD(w,f),V=Sf.map((D,T)=>{let h=rU(f,U.map,(T+.5)/Sf.length),y=new gw(HD(T),h);return y.name="Meadow · timber lodge "+(T+1),y.rotation.y=D.angle,y.scale.setScalar(D.scale),w.add(y),y});function e(D){U.setPitch(D),V.forEach((T,h)=>{let y=Sf[h];T.position.copy(Lf(y.x,y.z,D));let u=(i,d,t)=>W(i,d,t).multiplyScalar(y.scale).applyQuaternion(T.quaternion).add(T.position);g[h].copy(u(1.984,6.773,-1.514));for(let i of[-1,1])for(let d=0;d<=26;d++){let t=d/26*7.69-3.845,F=u(t,0,i>0?3.956:-2.973),E=u(3.687*i,0,d/26*6.883-2.901);for(let $ of[F,E])f.shadow.pool($.x,$.z,1.78*y.scale,.498),f.shadow.pool($.x,$.z,.697*y.scale,.88);if(Math.abs(t)<1.12){let $=u(t,0,4.818);f.shadow.pool($.x,$.z,.882*y.scale,.69)}}for(let i=-10;i<=10;i++){let d=u(-4.37,3.64,i*.4),t=u(0,5.84,i*.4),F=u(4.37,3.64,i*.4);for(let E of[d,F])f.shadow.stroke(t.x,t.y,t.z,E.x,E.y,E.z,.297,.276,.96)}for(let i=0;i<14;i++){let d=u(-3.55,.25*i,-2.91),t=u(3.55,.25*i,-2.91);f.shadow.stroke(d.x,d.y,d.z,t.x,t.y,t.z,.36,.36,.912)}})}return{cottages:V,setPitch:e}}var ID=[{x:17.21,start:8.5,run:15},{x:-17.46,start:60.2,run:14},{x:-17.36,start:-15,run:11.5}],jD=[[-17.34,5.1],[-17.72,23.5],[-17.4,40.5],[-17.64,54],[17.58,-6],[17.63,32.7],[17.52,49.4],[17.72,66.1],[17.92,79.3]];function Ye(w){let f=new Aw,x="#f7faff",v="#ed501c";if(f.rod(W(0,-.35),W(0,1.81),.041,w?"#b12419":"#105694",.032),f.rod(W(0,1.41),W(0,1.65),.035,x),f.rod(W(0,1.64),W(0,1.82),.038,v),f.ball(W(0,1.82,0),W(.041,.023,.041),x,n(),7),w){f.rod(W(0,-.11),W(0,.85),.138,v,.138,16);for(let U of[.16,.704])f.rod(W(0,U),W(0,U+.041),.142,"#902925",.142,16);f.rod(W(0,.839),W(0,.876),.138,x,.093,14)}return f.geo()}function RD(){let w=new Aw,f="#fbffff";w.rod(W(0,-.42),W(0,1.963),.057,"#515e71",.049),w.rod(W(0,-.18),W(0,.936),.186,"#e56723",.171,16),w.rod(W(0,.9),W(0,.971),.18,f,.138);for(let x of[-1,1]){let v=(U,g,V)=>W(U,1.834+g,x*V);w.rod(v(0,0,.037),v(0,0,.113),.402,"#143963",.404,32),w.rod(v(0,0,.113),v(0,0,.128),.385,f,.385,32),w.rod(v(0,0,.128),v(0,0,.14),.35,"#0766b1",.35,32),w.rod(v(-.23,-.069,.157),v(.24,-.069,.157),.022,f),w.rod(v(-.23,-.069,.157),v(-.066,.145,.157),.022,f),w.rod(v(-.066,.145,.157),v(.059,-.047,.157),.022,f),w.rod(v(.018,.036,.157),v(.122,.142,.157),.022,f),w.rod(v(.122,.142,.157),v(.24,-.069,.157),.022,f)}return w.ball(W(0,2.209,0),W(.248,.065,.15),f,n(),10),w.geo()}function Ze(w,f){let x=rU(f),v=Ye(!1),U=Ye(!0),g=RD(),V=[],e=(h,y,u)=>{let i=new gw(u,x);i.rotation.y=Math.sign(h)*.27,i.name="Meadow · shoulder marker",w.add(i),V.push({x:h,z:y,post:i})};jD.forEach(([h,y],u)=>e(h,y,u===0||u===6?g:v));let D=ID.map((h,y)=>{let u=Math.ceil(h.run/3.25),i=u*10;for(let S=0;S<=u;S++)e(h.x,h.start+h.run*S/u,S===0||S===u?U:v);let d=new Xw,t=new Cw(new Float32Array((i+1)*5*3),3),F=new Cw(new Float32Array((i+1)*5*2),2),E=[];for(let S=0;S<=i;S++)for(let c=0;c<=4;c++){let G=S*5+c;S&&c&&E.push(G-6,G-1,G,G-6,G,G-5),F.setXY(G,S*h.run/i,c/4)}d.setIndex(E),d.setAttribute("position",t),d.setAttribute("uv",F);let $=new uw({uniforms:f.uniforms,side:rw,transparent:!0,depthWrite:!1,forceSinglePass:!0,toneMapped:!1,vertexShader:`
        ${Nf}
        varying vec3 world;
        varying vec2 fabric;
        void main(){
          fabric=uv;
          world=position;
          world.x+=.029*sin(uv.x*3.2+weatherSeconds*1.93)*sin(uv.y*3.14159);
          gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        ${pf}
        varying vec3 world;
        varying vec2 fabric;
        void main(){
          #include <logdepthbuf_fragment>
          vec2 line=vec2(fabric.x+1.17*fabric.y,fabric.x-1.17*fabric.y)*7.33;
          vec2 footprint=max(fwidth(line),vec2(.02));
          vec2 stripe=abs(fract(line+.5)-.5);
          vec2 cord=1.-smoothstep(.021-.5*footprint,.023+.5*footprint,stripe);
          vec2 coverage=mix(cord,vec2(.056),smoothstep(.21,.89,footprint));
          float rim=1.-smoothstep(.02,.046,abs(fabric.y-.961));
          float alpha=mix(max(coverage.x,coverage.y),1.,rim);
          vec3 color=mix(vec3(.746,.192,.112),vec3(.973,.316,.134),rim);
          gl_FragColor=finishMeadow(inAir(color,world),alpha*.88);
          #include <colorspace_fragment>
        }`}),C=new gw(d,$);return C.name="Meadow · woven net "+(y+1),C.frustumCulled=!1,C.renderOrder=2,w.add(C),{n:h,pos:t,points:i}});function T(h){for(let{x:y,z:u,post:i}of V){let d=Lf(y,u,h);i.position.copy(d),f.shadow.pool(d.x,d.z,i.geometry===v?.39:.76,.38),f.shadow.pool(d.x,d.z,i.geometry===v?.16:.32,.63),f.shadow.stroke(d.x,d.y,d.z,d.x,d.y+1.79,d.z,.057,.035,.72),f.shadow.spot(d,.186,.58),i.geometry===g&&f.shadow.spot(d.clone().add(W(0,1.831)),.39,.71)}for(let{n:y,pos:u,points:i}of D){let d;for(let t=0;t<=i;t++){let F=y.start+y.run*t/i,E=Math.sin(t*Math.PI/10)**2,$=Lf(y.x,F,h);f.shadow.pool($.x,$.z,.628,.197);let C=1.19-.104*E;for(let c=0;c<=4;c++){let G=c/4;u.setXYZ(t*5+c,$.x+E*(.119+.05*Math.sin(G*Math.PI)),$.y-.08+C*G,$.z)}let S=$.clone().add(W(0,C-.1));d&&f.shadow.stroke(d.x,d.y,d.z,S.x,S.y,S.z,.047,.047,.45),d=S}u.needsUpdate=!0}}return{setPitch:T,placements:V}}async function Je(w,f){let x=new Fw;x.name="Meadow · training grounds and surveyed skyline";let v=await Se(x),{land:U,sky:g,surveyFromWorld:V,worldFromSurvey:e}=v,D=Ge(v),T=se(x,v,D),h=Be(x,D),y=Ae(x,D,v,h.trees),u=Ze(x,D),i=re(U,v.anchor),d=Tf.clone(),t=Nx.clear,F=!1,E=1/0;function $(S,c="clear",G=1){if(F)return t;let z=Number.isFinite(S)?S:0,X=f.rotation.x;X!==E&&(E=X,d.copy(Tf).applyQuaternion(n(-X)),D.shadow.clear(),T.setPitch(X),h.setPitch(X),y.setPitch(X),u.setPitch(X),D.shadow.commit()),U.setTime?.(z),t=U.setAtmosphere(c);let I=G>=2?2:G<=0?0:1;return h.detail(I),i(I),t}w.add(x),$(0);function C(){F||(F=!0,x.removeFromParent(),U.root.removeFromParent(),x.traverse(S=>{if(S instanceof gw||S instanceof Lw){let c=S.material;c instanceof uw&&(c.uniforms.skyline?.value===g.material.uniforms.seeds.value&&delete c.uniforms.skyline,delete c.uniforms.seeds)}}),Dx(x),U.dispose())}return{root:x,sky:g,land:U,surveyFromWorld:V,worldFromSurvey:e,sunLocal:d,update:$,dispose:C,get profile(){return t}}}var be="./media/snow_02_diff_2k-UEQCURH7.jpg";var ne="./media/snow_02_nor_gl_2k-6QLYLLGV.jpg";var Qe="./media/snow_02_arm_2k-XCNUIWFI.jpg";var ae="./media/snow_02_disp_2k-E3J63LE6.jpg";var{sin:me,cos:oe,abs:BU,round:ke,min:AU}=Math;function ov(w,f,x){let v=[],U=me(f.yaw),g=oe(f.yaw),V=w.sim.forces(f);for(let e of x.legs){let D=e.s>0?V.left:V.right,T=f.x+e.base.x*g+e.base.z*U,h=f.z-e.base.x*U+e.base.z*g;v.push({x:T,z:h,s:me(D.yaw),c:oe(D.yaw),edge:e.edge,load:D.load,slip:D.slip,speed:f.speed})}return v}var ZD=`
attribute vec4 skiBase;
attribute vec4 pressure;
varying vec2 surface;
varying vec4 action;
void main(){
 surface=position.xy*vec2(.172,.825);
 action=pressure;
 vec2 t=skiBase.zw;
 vec2 p=skiBase.xy+surface.x*vec2(t.y,-t.x)+surface.y*t;
 gl_Position=vec4(p.x*.1,(p.y-30.)/32.,0.,1.);
}
`,JD=`
varying vec2 surface;
varying vec4 action;
void main(){
 float d=surface.y,local=surface.x;
 float width=.036+.025*pow(abs(d)*1.197,2.);
 float direction=sign(action.x);
 float lean=smoothstep(.012,.36,abs(action.x));
 float shear=smoothstep(.019,.89,abs(action.z));
 float weight=clamp(.29+action.y*.87,0.,1.);
 float envelope=(1.-smoothstep(.535,.784,abs(d+.021)))*(1.-.19*d*d);
 float centre=local-direction*lean*width*.67;
 float compact=(1.-smoothstep(.002+width*(.74-.46*lean),width*(1.12-.36*lean)+.007,abs(centre)));
 float furrow=(1.-smoothstep(.002,.016+.009*shear,abs(local-direction*width)));
 float border=abs(local)-width-.023-.024*shear;
 float lip=(1.-smoothstep(.0,.017+.026*shear,abs(border)));
 float wake=(1.-smoothstep(.046,.096,abs(local)))*shear;
 gl_FragColor=vec4(compact*weight,furrow*mix(.33,1.,lean)*weight,lip*(.27+.57*shear+.16*lean)*weight,wake)*envelope;
}`;function bD(w){let f=AU(1,w.capabilities.maxTextureSize/4096),x=[Math.floor(1280*f),Math.floor(4096*f)],v=new Wx(x[0],x[1],{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:Hw,magFilter:Hw});v.texture.name="ARC · two-ski deformation history";let U=new fx;U.setAttribute("position",new Yw([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),U.setIndex([0,1,2,0,2,3]);let g=2*10922,V=new af(new Float32Array(4*g),4),e=new af(new Float32Array(4*g),4);U.setAttribute("skiBase",V.setUsage(yf)),U.setAttribute("pressure",e.setUsage(yf));let D=new uw({vertexShader:ZD,fragmentShader:JD,transparent:!0,blending:Vg,blendEquation:Tg,blendSrc:VU,blendDst:VU,depthWrite:!1,depthTest:!1,toneMapped:!1}),T=new gw(U,D);T.frustumCulled=!1;let h=new _w,y=new Hx(-1,1,1,-1,.01,2);h.add(T);let u=-1,i=-1,d=new Qf,t={full:0,partial:0,instances:0,width:x[0],height:x[1]};function F(E,$){let C=AU(E.ticks,Math.floor(120*$+1e-6)),S=u!==E.key||i>C||i<0;if(C===i&&!S)return;let c=0;for(let I=S?0:i+1;I<=C;I++){let H=E.states[I];if(!(I>1&&H.stopped&&E.states[I-1].stopped&&H.wedge===E.states[I-1].wedge))for(let s of ov(E,H,E.pose(I)))V.setXYZW(c,s.x,s.z,s.s,s.c),e.setXYZW(c,s.edge,s.load,s.slip,s.speed),c++}if(i=C,u=E.key,!c&&!S)return;for(let I of[V,e])I.clearUpdateRanges(),I.addUpdateRange(0,c*4),I.needsUpdate=!0;U.instanceCount=c;let G=w.getRenderTarget(),z=w.autoClear,X=w.getClearAlpha();w.getClearColor(d);try{w.autoClear=!1,w.setRenderTarget(v),S?(w.setClearColor(0,0),w.clear(!0,!1,!1),t.full++):t.partial++,w.render(h,y),t.instances+=c}finally{w.setRenderTarget(G),w.autoClear=z,w.setClearColor(d,X)}}return{draw:F,texture:v.texture,counters:t,dispose(){v.dispose(),U.dispose(),D.dispose()}}}var le=`
uniform sampler2D snowPrint;
uniform sampler2D snowZ;
uniform vec4 runnerL,runnerR;
uniform float traceOn;
varying vec3 snowPoint;
vec2 snowUv(vec2 p){return (p+vec2(10.,2.))/vec2(20.,64.);}
vec2 nearRunner(vec2 p,vec4 binding){
 vec2 d=p-binding.xy;
 return vec2(dot(d,vec2(binding.w,-binding.z)),dot(d,binding.zw));
}
float nearBase(vec2 p,vec4 binding){
 vec2 u=abs(nearRunner(p,binding));
 return (1.-smoothstep(.052,.106,u.x))*(1.-smoothstep(.67,.86,u.y));
}
float coreOf(vec2 p){return max(nearBase(p,runnerL),nearBase(p,runnerR));}
float ditch(vec4 d){
 return -.0054*d.x-.0037*d.y+.0132*d.z*(1.-smoothstep(.1,.62,d.x+.48*d.w))-.003*d.w;
}
float corrugation(vec2 p){ return 157.079633*(p.x+.0025*sin(p.y*2.5+p.x*3.26)+.0054*sin(.72*p.y+.78*p.x)+.00068*sin(p.x*13.5+p.y*11.2)); }
`,nD=`
uniform vec2 snowCenter;

`,QD=`
 // Position.xz is shared by the colour, contact depth and diagnostic passes.
 vec2 sPos=transformed.xz;
 vec4 printData=traceOn*texture2D(snowPrint,snowUv(sPos));
 float snowDist=length(snowCenter-sPos);
 float ripples=.0014*(cos(corrugation(sPos))-1.)*(1.-smoothstep(1.45,1.91,snowDist));
 float details=texture2D(snowZ,sPos*.5).r;
 float mound=.0055*(details-.65)+.00042*sin(18.72*sPos.x+1.632*sPos.y);
 float h=smoothstep(1.85,5.2,snowDist);
 float contactMask=coreOf(sPos);
 transformed.y=mix(ditch(printData)*(1.-h)+mound+ripples*(1.-.95*printData.x),-.00017,contactMask);
 snowPoint=transformed;
`,aD=`
uniform sampler2D snowDiffuse;
uniform sampler2D snowARM;
uniform sampler2D snowNor;
uniform vec3 snowAcross,snowFore,snowSun;
uniform float snowSpark,overcast,grainDetail;
float modulateGrain(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float softShade(vec2 q,vec4 ski){
 vec2 local=nearRunner(q,ski);
 vec2 d=vec2(local.x,max(0.,abs(local.y-.007)-.578));
 float b=1.-smoothstep(.019,.111,length(d));
 float boot=1.-smoothstep(.0,.213,length((local-vec2(0.,-.025))*vec2(1.,.56)));
 return .315*b+.182*boot;
}
`,mD=`
 vec2 pSnow=snowPoint.xz;
 vec2 stampUV=snowUv(pSnow);
 vec4 press=texture2D(snowPrint,stampUV)*traceOn;
 vec2 dxSnow=dFdx(pSnow),dySnow=dFdy(pSnow);
 float filterSnow=max(length(dxSnow),length(dySnow));
 float faceDrop=1.-smoothstep(.004,.031,filterSnow);
 float groom=largeScale(pSnow);
 float wave=sin(corrugation(pSnow));
 float pressedCrust=smoothstep(.12,.72,press.x+.25*press.y+.26*press.w);
 float ridge=(1.-smoothstep(.004,.028,fwidth(pSnow.x)))*(1.-smoothstep(.063,.39,filterSnow))*(1.-pressedCrust*.88);
 vec3 colMap=texture2D(snowDiffuse,.5*pSnow).rgb;
 vec3 mra=texture2D(snowARM,.5*pSnow).rgb;
 float pearl=texture2D(snowZ,pSnow*.026+vec2(.4,.71)).r;
 float snowMicro=dot(colMap,vec3(.33))-.71;
 float granular=texture2D(snowZ,pSnow*1.73+vec2(.11,.42)).r;
 float furrows=texture2D(snowZ,pSnow*vec2(.67,.108)+vec2(.35,.51)).r;
 float snowCast=(clamp((granular-.6)*1.53+.75*(furrows-.59),-.5,.5)+.86*snowMicro)*faceDrop;
 float flakes=modulateGrain(floor(pSnow*244.))-.5;
 ridge*=clamp(.934+snowCast*.54+.36*(mra.r-.737),.37,1.18);
 vec3 paint=mix(vec3(.724,.79,.874), vec3(.873,.914,.952),clamp(.38+.29*groom+.54*pearl,0.,1.));
 paint*=.934+.336*snowMicro-.102*(1.-mra.r)+.053*snowCast+(.013+.013*grainDetail)*flakes*faceDrop;
 paint*=1.-ridge*(.05-.048*cos(corrugation(pSnow)));
 paint*=mix(vec3(1.),vec3(.698,.791,.894),.36*pressedCrust+.69*press.y+.23*press.w);
 paint+=vec3(.234,.211,.185)*press.z*(1.-pressedCrust*.7)*max(.36,.90+2.76*snowCast);
 paint*=1.-.126*pressedCrust*(.66+.95*snowCast+.15*flakes*faceDrop)+.055*press.z*(granular-.5);
 float contactAO=clamp(softShade(pSnow,runnerL)+softShade(pSnow,runnerR),0.,.51);
 paint*=1.-contactAO;
 diffuseColor.rgb=paint;
`,oD=`
 vec3 fine=texture2D(snowNor,pSnow*.5).xyz*2.-1.;
 vec2 deriv=vec2(-wave*ridge*.27,0.);
 vec2 printDiff=vec2(
  ditch(texture2D(snowPrint,stampUV+vec2(.00086,0.)))-ditch(texture2D(snowPrint,stampUV-vec2(.00086,0.))),
  ditch(texture2D(snowPrint,stampUV+vec2(0.,.00026)))-ditch(texture2D(snowPrint,stampUV-vec2(0.,.00026)))
 )*29.*traceOn;
 vec2 facets=(deriv+printDiff*1.29+fine.rg*mix(.213,.405,grainDetail)*(.93+.93*press.z)+vec2(snowCast,flakes*faceDrop)*(.037+.087*press.z))*(1.-.67*coreOf(pSnow));
 normal=normalize(normal-mat3(viewMatrix)*(snowAcross*facets.x+snowFore*facets.y));
 roughnessFactor=clamp(.67+.152*mra.g-.23*press.x+.047*abs(wave)*ridge,.46,.91);
`,kD=`
 vec3 sunCam=normalize(mat3(viewMatrix)*snowSun);
 vec3 eyeCam=normalize(vViewPosition);
 float snowFace=max(0.,dot(normal,sunCam));
 float fleck=modulateGrain(floor(pSnow*216.));
 float pointSun=smoothstep(.42,1.,dot(normal,normalize(sunCam+eyeCam)));
 float grains=smoothstep(.988,1.,fleck)*faceDrop*snowFace*pointSun;
 float scatter=pow(max(0.,dot(eyeCam,-sunCam)),4.);
 outgoingLight+=snowSpark*(1.-.94*overcast)*(vec3(1.09,1.04,.938)*grains*(.46+.47*abs(wave))+
 vec3(.105,.092,.077)*scatter*(.5+.5*mra.r))*(1.-contactAO);
`;function lD(){let v=new Float32Array(501843),U=new Float32Array(409*409*3),g=F=>{let E=F-204;return BU(E)<=148?E/148:Math.sign(E)*(1+(BU(E)-148)/56)},V=new Uint32Array(408*408*6),e=0;for(let F=0;F<409;F++)for(let E=0;E<409;E++){let $=F*409+E;v[3*$]=g(E),v[3*$+2]=g(F),U[3*$+1]=1,!(F===408||E===408)&&(V.set([$,$+409,$+1,$+409,$+409+1,$+1],e),e+=6)}let D=new Xw,T=new Cw(v,3).setUsage(yf);D.setAttribute("position",T),D.setAttribute("normal",new Cw(U,3)),D.setIndex(new Cw(V,1));let h=Float64Array.from({length:409},(F,E)=>g(E)),y=new Float32Array(409);function u(F,E,$,C){let S=BU(F);if(S<=1)return C+F*1.96;let c=S-1;return C+Math.sign(F)*(1.96+((F<0?C-E:$-C)-1.96)*c*c*(1.75-.75*c))}let i=1/0,d=1/0;function t(F,E){if(!(i===F&&d===E)){i=F,d=E;for(let $=0;$<409;$++)y[$]=u(h[$],-20,20,F);for(let $=0;$<409;$++){let C=u(h[$],-21,86,E),S=$*409*3;for(let c=0;c<409;c++,S+=3)v[S]=y[c],v[S+2]=C}T.needsUpdate=!0}}return D.boundingSphere=new Xx(new Bw(0,0,32.5),62),{g:D,recenter:t}}async function qe(w,f,x){let v=new Gg,[U,g,V,e]=await Promise.all([be,ne,Qe,ae].map(F=>v.loadAsync(F))),D=[U,g,V,e];U.colorSpace=wx;for(let F of D)F.wrapS=F.wrapT=gf,F.anisotropy=AU(8,f.capabilities.getMaxAnisotropy()),F.needsUpdate=!0;let T=bD(f),h={snowDiffuse:{value:U},snowNor:{value:g},snowARM:{value:V},snowZ:{value:e},snowPrint:{value:T.texture},snowCenter:{value:new lw},runnerL:{value:new qw},runnerR:{value:new qw},snowAcross:{value:new Bw(1,0,0)},snowFore:{value:new Bw(0,0,1)},snowSun:{value:x.clone()},overcast:{value:.1},snowSpark:{value:1},traceOn:{value:1},grainDetail:{value:1}},y=new Fx({roughness:.73,color:15923455,metalness:0,envMapIntensity:.196});y.onBeforeCompile=F=>{Object.assign(F.uniforms,h);let E="float largeScale(vec2 p){return .39+.34*sin(p.x*.21+p.y*.076)+.27*sin(-p.x*.475+p.y*.397);}";F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
`+le+nD).replace("#include <begin_vertex>",`#include <begin_vertex>
`+QD),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
`+le+aD+E).replace("#include <color_fragment>",`#include <color_fragment>
`+mD).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+oD).replace("#include <opaque_fragment>",kD+`
#include <opaque_fragment>`)},y.customProgramCacheKey=()=>"arc-meadow-snow-43";let u=lD(),i=new gw(u.g,y);i.name="Ski school · scanned snow, corduroy and trail compaction",i.frustumCulled=!1,i.receiveShadow=!0,w.add(i);let d=f.capabilities.getMaxAnisotropy(),t=-1;return{surface:i,stats:T.counters,update(F,E,$,C,S,c,G=!0){let z=.013243243243243243;h.snowCenter.value.set(ke(E.x/z)*z,ke(E.z/z)*z),u.recenter(h.snowCenter.value.x,h.snowCenter.value.y),h.snowFore.value.set(0,0,1).applyQuaternion(w.quaternion),h.overcast.value=J(C),h.snowSpark.value=G?1:0,h.grainDetail.value=S===2?1:0,h.traceOn.value=c?1:0;for(let X of ov(F,E,$).entries()){let I=X[1];(X[0]===0?h.runnerR:h.runnerL).value.set(I.x,I.z,I.s,I.c)}if(S!==t){t=S;for(let X of D)X.anisotropy=Math.min(d,[2,4,8][S]??4),X.needsUpdate=!0}c&&T.draw(F,E.t)},dispose(){T.dispose(),i.removeFromParent(),i.geometry.dispose(),y.dispose();for(let F of D)F.dispose()}}}var Ow=.008333333333333333,tx=["stance","open","straight","wedge","brake","left","right","wedgeTurn","stem","parallel"];var JU=9.80665,Mx=.026,pe=.039,bU=.35,{max:Ke,min:Le,sin:YU,cos:ZU,abs:Oe,tan:Ne,hypot:qD}=Math;function KD(w,f,x,v,U,g,V,e){let D=Le(0,V),T=Ke(0,V),h=Le(0,e),y=Ke(0,e),u=v*U-x*g,i=w*x-f*v,d=w*U-f*g,t=x*U+v*g;if(Oe(u)<1e-9&&V*e>=0){let S=J(-i,D+h,T+y),c=V+e?S*V/(V+e):0;return[c,S-c]}if(Oe(u)>1e-11){let S=(w*g+f*U)/u,c=(-w*v-f*x)/u;if(S>=D&&S<=T&&c>=h&&c<=y)return[S,c]}let F=1/0,E=0,$=0;function C(S,c){let G=(w+S*x+c*U)**2+(f-S*v-c*g)**2;G<F&&(F=G,E=S,$=c)}return C(D,J(-d-t*D,h,y)),C(T,J(-d-t*T,h,y)),C(J(-i-t*h,D,T),h),C(J(-i-t*y,D,T),y),[E,$]}function Pe(w,f){let x=f*JU*ZU(w*Math.PI/180),v=f*JU*YU(w*Math.PI/180);function U(g,V=Ow){let{vx:e,vz:D,speed:T,leftYaw:h,rightYaw:y,leftEdge:u,rightEdge:i}=g,d=-bU*T*e,t=-bU*T*D,F=f*e/V+d,E=f*D/V+v+t,$=.5-g.balance,C=.5+g.balance,S=ZU(h),c=YU(h),G=ZU(y),z=YU(y),[X,I]=KD(F,E,S,c,G,z,$*x*Ne(u),C*x*Ne(i)),H=F+X*S+I*G,s=E-X*c-I*z,r=qD(H,s),B=r<=(T===0?pe:Mx)*x,A=B?1:Mx*x/r,j=B?0:(1-A)*H*V/f,Y=B?0:(1-A)*s*V/f,R=-A*H,Q=-A*s;function b(M,hw,vw,P,K,xw){let Vw=xw*P+R*vw,Uw=-xw*K+Q*vw;return{yaw:M,edge:hw,normal:vw*x,load:vw,slip:e*P-D*K,along:Vw*K+Uw*P,across:Vw*P-Uw*K,fx:Vw,fz:Uw}}let q=b(h,u,$,S,c,X),Z=b(y,i,C,G,z,I),a=d+q.fx+Z.fx,m=v+t+q.fz+Z.fz,l=T?e/T:0,O=T?D/T:1,_=-j*a-Y*(m-v),fw={massKg:f,slopeDeg:w,gravityZ:v,normal:x,dragX:d,dragZ:t,netX:a,netZ:m,ax:a/f,az:m/f,along:a*l+m*O,across:a*O-m*l,kinetic:.5*f*T**2,dissipation:_,holding:B&&T===0,left:q,right:Z};return{vx:j,vz:Y,forces:fw}}return U}var LD={stance:5.6,open:6.2,straight:6.6,wedge:8,brake:7.6,left:7.05,right:7.05,wedgeTurn:10.05,stem:7.15,parallel:9.72};function Me(w,f){let x=T=>Math.sin(T*Math.PI/180)-Mx*Math.cos(T*Math.PI/180),v=f?Math.sqrt(x(f)/x(6)):1,U=LD[w]/v,g=J((f-3)/7),V=.618+.26*g,e=.48+.518*g;function D(T){let h=J(T.t/U),y=(F,E)=>L((h-F)/(E-F)),u=0,i=0,d=0,t=0;return w==="open"&&(u=(y(.103,.42)-y(.648,.965))*.967),w==="wedge"&&(u=V*(y(.165,.388)-y(.73,.935))),w==="brake"&&(u=V*y(.059,.211),i=y(.2361,.4031)),(w==="left"||w==="right")&&(u=V*y(.082,.269),d=(w==="left"?1:-1)*e*(y(.285,.49)-y(.819,1.015)*.63)),w==="wedgeTurn"&&(u=V*y(.064,.184),d=e*(.93*y(.17,.317)-2.14*y(.389,.558)+.551*y(.797,.978))),w==="stem"&&(u=V*(y(.065,.241)-y(.517,.787)),d=e*(.882*y(.251,.531)-.61*y(.684,.985)),t=y(.369,.753)),w==="parallel"&&(d=e*(.83*y(.19,.301)-1.861*y(.398,.551)+.611*y(.794,.982))),{wedge:u,brake:i,turn:J(d,-1,1),stem:t}}return{duration:U,operation:D,scale:v}}var _e=w=>[[.202,"轻犁滑行","板尾分开，双手在身前。"],[.421,"引导板头",w?"视线先去左前方，双腿引导两板向左转。":"视线先去右前方，双腿引导两板向右转。"],[.671,"外板承托",w?"右板在弯外，观察右腿怎样承托身体。":"左板在弯外，观察左腿怎样承托身体。"],[.933,"完成弧线","两板保持向前滑行，弯尾逐渐回到平衡。"]],OD={stance:[[.072,"双脚站稳","站在雪鞋中部，双手自然放在身前。"],[.323,"踝膝同屈","踝、膝和髋一起收放，留意小腿与鞋舌的位置。"],[.682,"左右调节","两只脚都留在雪上，身体轻轻移向一侧。"],[.965,"回到中间","放松双肩，回到两板之间。"]],open:[[.049,"平行站立","从板尖分开的平行站姿开始。"],[.344,"转开板尾","两条腿向内转，板尾向两侧滑开。"],[.569,"稳住小犁","留意板尖间还有空隙，两条板尾分开。"],[.992,"收回平行","双腿反向转回，板间保留距离。"]],straight:[[.015,"居中准备","视线向前，踝膝保持可调节。"],[.242,"开始滑行","两板平行，让雪板顺坡滑行。"],[.558,"稳定板距","双手在身前，观察身体怎样随滑行轻轻收放。"],[.909,"看向前方","保持平衡，画面结束时雪板仍在滑行。"]],wedge:[[.145,"直滑进入","先观察两块平行雪板的方向。"],[.342,"轻开板尾","双腿带动板尾向外刷开。"],[.631,"保持小犁","两板内刃接雪，仍可顺坡滑行。"],[.99,"逐渐收小","板尾适当收回，观察滑速变化。"]],brake:[[.258,"小犁滑行","在教学坡上提前留出缓冲空间。"],[.453,"逐渐加大","两条腿同时转动，逐渐加大开口。"],[.587,"持续减速","保持居中，观察板尾与板刃的变化。"],[.962,"停稳保持","检查板和身体都已停住，再观察周围。"]],left:_e(!0),right:_e(!1),wedgeTurn:[[.348,"先向左转","右板逐渐承托，保持小犁形。"],[.489,"释放转向","两腿逐渐放松前一个弯的引导。"],[.719,"换向右转","两板一起向右引导，左板成为外板。"],[.944,"顺弧结束","上身保持稳定，沿弧线滑出。"]],stem:[[.229,"小犁入弯","两块雪板形成滑动的小犁形。"],[.481,"外板承托","向左转时，右侧外板逐渐承托。"],[.692,"内板跟转","左板释放旧刃，整条腿带动它跟随右板。"],[.95,"并行滑出","确认两板平行并留有空隙，继续走弧线。"]],parallel:[[.344,"左弯引导","两板共同转向，观察右腿的支撑。"],[.497,"两板放平","换向中两板同步减小刃角。"],[.683,"共同换边","两板保持平行，继续向右转。"],[.922,"右弯完成","左侧外板承托，允许两板顺势刷雪。"]]};function wV(w,f){let x=f[f.length-1].t,v=OD[w].map(([V,e,D])=>({t:f[Math.round((f.length-1)*V)].t,label:e,cue:D})),U=V=>f.find(V)?.t;if(w==="brake"){let V=U(y=>y.brake>.021),e=f.reduce((y,u)=>u.speed>y.speed?u:y),D=U(y=>y.t>e.t&&y.speed<.57*e.speed),T=U(y=>y.stopped&&y.rest>.48&&y.travel>0),h=U(y=>y.brake>.37);V&&h&&D&&T&&(v[0].t=f[Math.round(.803*V*120)].t,v[1].t=h,v[2].t=D,v[3].t=T)}if(w==="wedgeTurn"||w==="parallel"){let V=f.findIndex(e=>e.phase>.36&&e.turn<0);if(V>1){let e=f[V-1],D=f[V];v[1].t=e.t+(D.t-e.t)*e.turn/(e.turn-D.turn)}}if(w==="stem"){let V=U(e=>e.phase>.5&&e.leftEdge>.009);V&&(v[2].t=V)}if(f.at(-1).reason!=="complete")for(let V of v)V.t>=x-1e-4&&(V.cue="此片段已到演示边界。");return{markers:v,hero:w==="stance"?1:2}}var Zf=[[0,0,0,0,0,0,0],[3e-4,.001,.0024,.0106,-.0027,.0108,-.0447],[-.0292,-.0153,.0254,.0642,.0043,.0721,-.2368],[-.103,-.0831,.0104,.1193,-.013,.1438,-.3693],[-.1535,-.1449,-.0299,.1387,-.0731,.1778,-.3428],[-.191,-.194,-.0535,.1545,-.1426,.225,-.2781],[-.2146,-.2317,-.0772,.1442,-.2087,.2872,-.1746],[-.2401,-.2526,-.1155,.1074,-.2464,.3422,-.0616],[-.2647,-.2792,-.1617,.0502,-.2512,.3699,.0319],[-.2589,-.2844,-.2027,.004,-.2516,.3577,.0895],[-.2242,-.2751,-.2114,-.0258,-.2548,.3071,.0972],[-.1929,-.2482,-.1845,-.0601,-.2517,.2874,.1199],[-.1558,-.2223,-.1643,-.0677,-.2416,.314,.1541],[-.1146,-.1826,-.1467,-.039,-.2309,.3598,.1221],[-.0484,-.095,-.098,-.0109,-.1382,.2547,.0184],[-.0033,-.0142,-.0188,-.0027,-.0224,.0484,-.008],[0,0,0,0,0,0,0],[-.009,-5e-4,.0067,-1e-4,.0126,-.0246,.0191],[-.076,-.027,.0265,-.002,.0525,-.1183,.1125],[-.1769,-.1051,.0623,-.0277,.0752,-.197,.1945],[-.2225,-.1634,.0903,-.0616,.0638,-.2072,.1933],[-.2447,-.1809,.0896,-.09,.0714,-.1938,.1764],[-.2473,-.1741,.0789,-.1208,.1122,-.1628,.1465],[-.2403,-.1666,.095,-.156,.1491,-.1144,.0613],[-.2195,-.1564,.1228,-.1699,.1475,-.0887,-.0224],[-.1959,-.1357,.1207,-.1441,.0792,-.0776,-.0022],[-.1873,-.117,.1102,-.1296,-.0059,-.0378,.1288],[-.1797,-.1117,.124,-.1552,-.0565,.0154,.2744],[-.1556,-.1072,.1155,-.1694,-.0598,.0161,.3772],[-.1275,-.1139,.1072,-.1591,-.0401,-.0085,.4316],[-.0567,-.0672,.0568,-.0876,-.0291,-.0208,.2708],[-.0064,-.008,.0056,-.0143,-.0077,-.0072,.0481]];var{sqrt:fV,max:xV}=Math;function gy(w){let f=w*(16/k),x=Math.floor(f),v=f-x,U=Zf[x-1&31],g=Zf[x&31],V=Zf[x+1&31],e=Zf[x+2&31],D=-.5*v*(1-v)*(1-v),T=1+v*v*(-2.5+1.5*v),h=.5*v*(1+4*v-3*v*v),y=-.5*v*v*(1-v),u=i=>D*U[i]+T*g[i]+h*V[i]+y*e[i];return{drop:-u(0),back:u(1),separation:u(2),rightUp:u(3),leftUp:u(4),rightZ:u(5),leftZ:u(6)}}function vV(w,f,x){let v=x.clone().sub(w).applyQuaternion(f.clone().invert()),U=v.length();v.divideScalar(U);let g=(Rw*Rw+U*U-mw*mw)/(2*U),V=fV(xV(0,Rw*Rw-g*g)),e=W(1,0,0).addScaledVector(v,-v.x).normalize(),D=e.clone().cross(v),T=J(-.923*g*v.x/xV(1e-5,V*e.x),-.923,.923);return v.multiplyScalar(g).addScaledVector(e,V*T).addScaledVector(D,V*fV(1-T*T)).applyQuaternion(f).add(w)}function kv(w,f){let v=w-f;return v<=-.014?w:v>=.014?f:w-(v+.014)*(v+.014)/(4*.014)}function UV(w){let f=(x,v,U)=>w.center.addScaledVector(x,.5*U).addScaledVector(v,.5*U);f(w.hips,w.neck,.5),f(w.head,w.head,.08);for(let x of w.legs)f(x.hip,x.knee,.1),f(x.knee,x.ankle,.05),f(x.shoulder,x.elbow,.03),f(x.elbow,x.hand,.02),f(x.ankle,x.ankle,.01)}var{abs:ND,sin:Nw,cos:nU,sqrt:lv,max:qv}=Math;function gV(w,f,x){let v=(f>0?w.leftYaw:w.rightYaw)-w.yaw,U=f>0?w.leftEdge:w.rightEdge,g=n(0,v,-U),V=W(f*x,Sv(0)*ND(Nw(U)),f*.034*w.lean*(1-w.brake)),e=(T,h,y)=>sw(V,g,T,h,y),D=e(0,$x,0);return{s:f,rot:g,edge:U,base:V,sole:D,ankle:e(0,Cv,tv),binding:e(0,.014+.022,0),front:sw(D,g,0,.015,.151),back:sw(D,g,0,.015,-.151),hand:W(),shoulder:W(),tip:W(),knee:W(),hip:W(),elbow:W(),plantPhase:2,clearance:0}}function eV(w,f,x){let v=sw(w.ankle,w.rot,0,Rw*nU(f),Rw*Nw(f)),U=x.x+w.hip.x-v.x,g=x.z+w.hip.z-v.z;return v.y-w.hip.y+lv(qv(0,mw**2-U*U-g*g))}function VV(w,f,x){let{t:v,phase:U,brake:g,wedge:V,lean:e,opening:D}=f,T=w==="stance",h=T||w==="open",y=(Z,a)=>L((U-Z)/(a-Z)),u=.67*Nw(1.746*v+.233)+.26*Nw(3.118*v+.67)+.15*nU(2.588*v),i=f.release,d=L(f.speed/2.14),t=L(f.speed/.76),F=J(T?.091+.792*(y(.092,.317)-y(.352,.558))+.49*(y(.484,.667)-y(.774,.982)):h?.312+.372*V:.173+.667*f.bend+.183*g-.065*i+.087*e*e+.049*Nw(2.91*v)*d),E=.153-.039*L(D/.265)+.835*Nw(.5*D),$=k*x/180,C=(f.leftEdge+f.rightEdge)*.5,S=f.leftEdge*(.5-f.balance)+f.rightEdge*(.5+f.balance),c=T?-2*E*f.balance:.81*S-1.49*f.balance*E+.029*e,G=W(c+.0045*Nw(1.59*v)*t,.983-.114*F-.042*g-.018*e**2+.0048*u,-.101-.072*F-.035*g+.011*Nw(2.063*v)+.012*f.spread),z=n(.083+.067*F+.039*g,-.159*f.yaw-.041*e,.045*e-.031*f.balance),X=[gV(f,-1,E),gV(f,1,E)];for(let Z of X)Z.hip.set(Z.s*.096,0,0).applyQuaternion(z),G.y=-kv(-G.y,-eV(Z,.409,G));for(let Z of X){let a=G.x+Z.hip.x-Z.ankle.x,m=G.z+Z.hip.z-Z.ankle.z;G.y=kv(G.y,Z.ankle.y-Z.hip.y+lv(qv(0,(mw+Rw-.013)**2-a*a-m*m))),G.y=kv(G.y,eV(Z,.148,G))}let I=-.403*f.yaw-.053*e+.134*f.aim+.018*Nw(v*2.17)+.014*g*nU(1.64*v),H=T?.313*f.balance:.057*e-.022*S+.017*Nw(v*1.62)*d,s=n(.203+.223*F+.036*d+.068*g-.127*$+.013*u,I,H),r=T?.238*(y(.449,.628)-y(.735,.871))-.174*(y(.672,.824)-y(.894,.997)):w==="open"?.107*Nw(1.45*v):.029*Nw(.946*v)+.139*f.glance,B=n(.082+.056*F-.193*$+.009*u,f.aim+r,-.028*e+.012*u),A=sw(G,s,0,.566,.011),j=sw(A,B,.004*e,.09,.035),Y=n(0,I,H),R=[],Q=T?y(.111,.507):h?.448:.45+.345*d+.188*g;for(let Z of X){let a=Z.s;Z.hip.add(G),Z.knee.copy(vV(Z.ankle,Z.rot,Z.hip)),Z.shoulder.copy(sw(G,s,.194*a,.477,.002));let m=.013*Nw(v*2.36+.47*a)+.009*Nw(v*4.185-.68*a),l=Nw(1.473*v+.819*a)*.021+.008*Nw(2.917*v-1.14*a),O=.123+.053*Q+.015*g+.021*e**2;Z.hand.set(a*(O+m)+.011*e,-.54+.147*Q+.03*F+.012*u+.032*a*e+l,.119+.242*Q+.027*g+.013*u-.052*a*e+.026*f.gesture+m-.61*l).applyQuaternion(Y).add(Z.shoulder),Z.hand.distanceTo(Z.shoulder)>$f+Df-.024&&Z.hand.sub(Z.shoulder).setLength($f+Df-.024).add(Z.shoulder),Z.elbow.copy(vx(Z.shoulder,Z.hand,W(.471*a,-.678+l,-.902).applyQuaternion(Y),$f,Df));let _=Z.elbow.clone().sub(Z.hand),fw=Gf(W(1,0,0).applyQuaternion(Y),_);fw.multiply(n(.066+.027*u-l,a*(.096+.077*Q+.82*l),-.087*a)),R.push(fw),Z.clearance=qv(.14,Z.hand.y-Jw+.042);let M=lv(qv(0,Jw**2-(Z.hand.y-Z.clearance)**2));Z.tip.set(Z.hand.x+a*M*.44,Z.clearance,Z.hand.z-M*lv(1-.44**2))}let b=J(C/Bf,-1,1),q={id:w,u:U,t:v,c:b,wave:b,depth:F,strength:b*b,studio:!1,late:!1,kit:{left:!0,right:!0,poles:!1},mirrored:!1,hips:G,pelvis:z,chest:s,neck:A,head:j,look:B,wrists:R,legs:X,center:W()};return UV(q),q}var{sin:pD,exp:hV,min:PD,max:MD,abs:Sx,sign:_D,tanh:Kv,hypot:TV,atan2:DV}=Math,w3=w=>J(w,-1,1),Ex=(w,f=0)=>Number.isFinite(w)?w:f,Pf=(w,f,x,v)=>w+(f-w)*(1-hV(-x*v));function QU(w,f,x,v,U){let g=w-x,V=f+U*g,e=hV(-U*v),D=x+(g+v*V)*e,T=(f-U*v*V)*e;return Sx(D-x)<1e-10&&Sx(T)<1e-9?[x,0]:[D,T]}function EV(w){let f=w.lesson;if(!tx.includes(f))throw new RangeError("Unknown glide lesson");let x=f==="stance"||f==="open",v=x?0:J(Ex(w.slopeDeg??6,6),3,10),U=J(Ex(w.massKg??75,75),35,150),g=J(Ex(w.length??40,40),4,59.5),V=Me(f,v),e=Pe(v,U),D=L((v-6)/4),T=L((6-v)/3),h=.406+.026*D-.038*T,y=.358+.057*D-.054*T,u=()=>({t:0,x:0,z:0,vx:0,vz:0,speed:0,travel:0,yaw:0,course:0,yawRate:0,turnRate:0,brakeRate:0,wedgeRate:0,turn:0,turns:0,wedge:0,brake:0,opening:0,parallel:1,phase:0,stopped:!0,done:!1,reason:"running",leftYaw:0,rightYaw:0,leftEdge:0,rightEdge:0,balance:0,lean:0,bend:0,aim:0,glance:0,gesture:0,release:0,spread:0,stem:0,side:0,rest:0,manual:!1});function i(E,$,C){if(C=J(Ex(C)),!C)return{...E};if(C===1)return{...$};let S={...E};for(let c of Object.keys(S))c==="done"||c==="reason"||c==="manual"||c==="side"||c==="turns"||c==="stopped"||(S[c]=E[c]+($[c]-E[c])*C);return S.speed=TV(S.vx,S.vz),S.stopped=S.speed===0,S.speed&&(S.course=DV(S.vx,S.vz)),S}function d(E,$,C){let{vx:S,vz:c}=e(E,C),G=E.t+C,z=TV(S,c),X=z===0,I=E.x+C*S,H=E.z+C*c,s=E.travel+C*z,r=X?E.course:DV(S,c),B=!$.coach&&!x,A=B?{turn:w3(Ex($.turn)),wedge:J(Ex($.wedge)),brake:J(Ex($.brake)),stem:0}:V.operation(E),[j,Y]=QU(E.turn,E.turnRate,A.turn,C,10.4),[R,Q]=QU(E.brake,E.brakeRate,A.brake,C,10.8),[b,q]=QU(E.wedge,E.wedgeRate,A.wedge,C,10.4),Z=Pf(E.stem,A.stem,10.4,C),a=J(G/V.duration),m=L((z-.09)/1.16),l=j*m*(1-R)**2,O=.172*b*(1-R)+h*R,_=.044*l*b*(1-R),fw=1-L(O/.115),M=x?0:J(.926*r*L(z/.42)*(1-R**2)+l*(.093+.112*fw),-1.16,1.16),hw=1.42*Kv((M-E.yaw)*6.42),vw=E.yaw+hw*C,P=.168*(.397+.603*L((v-3)/1.6)),K=(x?.074:P)*b*(1-R)+y*R,xw=l*(.204*fw+.817*K*(1-fw)),Vw=-K+xw,Uw=K+xw,ew=vw-O+_,Dw=vw+O+_,Ww=f==="stance"?.211*pD(a*Math.PI*4)*L((a-.295)/.13)*L((.958-a)/.129):.17*l,cw=Pf(E.balance,Ww,11,C),iw=Pf(E.lean,l,7.4,C),p=Pf(E.bend,.43*m+.155*b+.362*R+.204*Sx(l),7,C),Ew=Pf(E.aim,J(.385*A.turn*m*(1-R)-.219*vw,-.54,.54),8,C),tw=Pf(E.glance,L((E.rest-.12)/.46),5.68,C),dw=Pf(E.gesture,Kv(Y*.51)*m,10.54,C),jw=Pf(E.release,Kv(Sx(Y)*.55)*m,9.1,C),bw=Pf(E.spread,Kv(.44*q),10.2,C),pw=Sx(l)>.244?_D(l):E.side,cf=E.turns+ +(pw!==E.side);return X&&E.stopped&&E.travel>0&&E.brake>.65&&A.brake>=E.brake-1e-9?{...E,t:G,rest:E.rest+C,phase:a,bend:p,aim:Ew,glance:tw,gesture:dw,release:jw,spread:bw,manual:B,turnRate:0,brakeRate:0,wedgeRate:0,yawRate:0,done:!1,reason:"running"}:{x:I,z:H,t:G,vx:S,vz:c,speed:z,travel:s,course:r,yaw:vw,yawRate:hw,turn:j,turnRate:Y,brake:R,brakeRate:Q,wedge:b,wedgeRate:q,opening:O*2,leftYaw:ew,rightYaw:Dw,leftEdge:Vw,rightEdge:Uw,parallel:1-L(O/.093),stem:Z,phase:a,stopped:X,done:!1,reason:"running",turns:cf,side:pw,balance:cw,lean:iw,bend:p,aim:Ew,glance:tw,gesture:dw,release:jw,spread:bw,rest:X?E.rest+C:0,manual:B}}function t(E,$,C=Ow){if(!(C>0)||!Number.isFinite(C)||E.done&&($.coach||x||E.reason!=="complete"))return{...E};if(C>Ow+1e-11){let z=Math.ceil(C/Ow-1e-10);if(z>18e3)throw new RangeError("Advance in smaller increments");let X=E;for(let I=0;I<z&&(X=t(X,$,Sx(C-z*Ow)<1e-10||I<z-1?Ow:C-I*Ow),!X.done);I++);return X}let S=d(E,$,C),c="running",G=z=>Sx(z.x)>=7.5||z.z>=g;if(G(S)){let z=0,X=C;for(let I=0;I<32;I++){let H=.5*(z+X),s=d(E,$,H);G(s)?(X=H,S=s):z=H}c=S.z>=g?"distance":"boundary"}else!S.manual&&(f==="brake"?S.stopped&&S.travel>0&&S.rest>.965:S.t>=V.duration)?c="complete":S.t>=90&&(c="timeout");return c!=="running"?{...S,done:!0,reason:c}:S}function F(){let E=[u()],$={turn:0,wedge:0,brake:0,coach:!0};for(;!E.at(-1).done;)E.push(t(E.at(-1),$));let C=E.at(-1).t;return{states:E,duration:C,at:c=>{let G=J(Ex(c),0,C);if(G===C)return{...E.at(-1)};let z=PD(E.length-2,MD(0,Math.floor(G/Ow))),X=E[z],I=E[z+1];return Math.abs(G-X.t)<1e-10?{...X}:Math.abs(G-I.t)<1e-10?{...I}:i(X,I,(G-X.t)/(I.t-X.t))},...wV(f,E)}}return{lesson:f,slopeDeg:v,massKg:U,length:g,initial:u,advance:t,mix:i,reference:F,forces:E=>e(E).forces,pose:E=>VV(f,E,v)}}var yV=77,iV=32,uV=yV*iV*2,{abs:Mf,sin:f3,cos:x3,min:Lv,floor:v3,sign:aU,exp:U3,max:mU}=Math;function WV(w){let f=new Xw,x=new Cw(new Float32Array(uV*3),3).setUsage(yf),v=new Cw(new Float32Array(uV*4),4).setUsage(yf);f.setAttribute("position",x),f.setAttribute("arcGrain",v);let U={value:1},g={value:0},V={value:.2},e=new uw({uniforms:{pixels:U,warm:g,cream:V},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    attribute vec4 arcGrain;
    uniform float pixels;
    varying vec4 dust;
    void main(){
      vec4 eye=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*eye;
      float size=arcGrain.y*pixels/max(.15,-eye.z);
      gl_PointSize=clamp(size,1.2,195.);
      dust=arcGrain;dust.x*=min(1.,size*.95);
      if(eye.z>-.19||dust.x<.002)gl_Position=vec4(2.,2.,2.,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    #include <common>
    #include <logdepthbuf_pars_fragment>
    uniform float warm,cream;
    varying vec4 dust;
    void main(){
      #include <logdepthbuf_fragment>
      vec2 u=gl_PointCoord-.5;
      float c=cos(dust.w),s=sin(dust.w);
      u=mat2(c,-s,s,c)*u;
      float mask;
      if(dust.z>1.5){
        float seed=sin(16.*u.x+cos(10.1*u.y)+dust.w)*sin(17.*u.y+dust.w);
        mask=pow(max(0.,1.-dot(u,u*vec2(4.,5.8))),2.46)*(.85+.15*seed);
      }else{
        float r=length(u*vec2(1.06,.87));
        mask=1.-smoothstep(.25,.495,r);
        if(dust.z>1.)mask=max(mask,.63*(1.-smoothstep(.012,.071,min(abs(u.x),abs(u.y))))*(1.-smoothstep(.22,.5,r)));
      }
      if(mask*dust.x<.001)discard;
      vec3 c0=mix(vec3(.62,.776,.972),vec3(1.,.853,.74),warm*.56);
      vec3 tint=mix(c0,vec3(1.13,1.12,1.08),clamp(cream+dust.z*.77,0.,1.));
      gl_FragColor=vec4(tint,mask*dust.x);
      #include <colorspace_fragment>
    }`}),D=new Lw(f,e);D.frustumCulled=!1,D.renderOrder=8,D.name="ARC · snow crystals and lateral wedge drift",w.add(D);let T={alive:0,mist:0,maxY:0,energy:0};function h(y,u,i,d,t,F){if(T.alive=T.mist=T.maxY=T.energy=0,D.visible=F,!F)return;let E=Lv(y.ticks,v3(u.t/Ow+1e-5)),$=0,C=d===2?iV:d===1?20:11,S=y.sim.slopeDeg*Math.PI/180,c=9.80665*x3(S),G=9.80665*f3(S);for(let z=E;z>=mU(0,E-yV+1);z--){let X=y.states[z];if(X.speed<.026&&Mf(X.wedgeRate)+Mf(X.brakeRate)<.022)continue;let I=ov(y,X,y.pose(z)),H=u.t-X.t;for(let s=0;s<2;s++){let r=I[s],B=X.speed,A=Lv(1,Mf(r.slip)*1.87+Mf(X.wedgeRate)*.41+Mf(X.brakeRate)*.47+.072*B),j=J(.123*B+Mf(r.slip)*.84+Mf(r.edge)*1.21+Mf(X.brakeRate)*.32),Y=J((.23+.89*r.load)*A*(.71+.62*j));if(Y<.003)continue;let R=Math.abs(r.slip)>.028?aU(r.slip):Math.abs(r.edge)>.015?-aU(r.edge):s===0?-1:1,Q=Mf(r.edge)>.04?aU(r.edge):R,b=(z+127)*98213+(s+1)*169807>>>0,q=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,Z=(.41+.79*j)*(.55+.8*r.load),a=L(B/1.37);T.energy=mU(T.energy,Y);for(let m=0;m<C;m++){let l=H+q()*Ow,O=q(),_=q(),fw=q(),M=q(),hw=q(),vw=q(),P=q(),K=q(),xw=m%7===0,Vw=xw?.155+.39*j:.051+.93*M*M,Uw=(.44+1.42*j)*(.61+.82*a),ew=Lv(2.02,(.102+Vw*Uw)*(.68+.32*Z)),Dw=xw?.24+.31*M:Lv(.56,2.03*ew/c);if(l>=Dw||l<0)continue;let Ww=l/Dw,cw=xw?.021+ew*l*.53:.005+ew*l-.5*c*l*l;if(cw<=.001)continue;let iw=.43-1.197*Math.pow(fw,.69),p=Q*(.036+.026*(iw/.836)**2)+.017*(hw-.5),Ew=(xw?.46:.19)+_*_*(.91+.93*j),tw=(1-U3(-l*(xw?4.5:2.05)))/(xw?4.5:2.05),dw=R*Ew*Z*tw,jw=(B*(.16+.23*P)-.73*Z*O)*tw,bw=r.x+r.c*(p+dw)+r.s*(iw+jw)+.003*hw+.032*l,pw=r.z-r.s*(p+dw)+r.c*(iw+jw)+.5*G*l*l,cf=(xw?.115:.876)*Y*(1-L((Ww-.17)/.83))*(.57+.54*O);if(cf<.002)continue;let _f=xw?.065+.24*(.42+Ww)*j+.14*l:.0013+.0046*vw*vw+.0039*(K>.969?1:0);x.setXYZ($,bw,cw,pw),v.setXYZW($,cf,_f,xw?2:K>.969?1.28:O,10.7*hw+l*3.2),xw&&T.mist++,T.maxY=mU(T.maxY,cw),$++}}}T.alive=$,D.visible=$>0,U.value=i,g.value=t,V.value=.1+.071*t,f.setDrawRange(0,$);for(let z of[x,v])z.clearUpdateRanges(),z.addUpdateRange(0,$*z.itemSize),z.needsUpdate=!0}return{update:h,pts:D,stats:T,dispose(){D.removeFromParent(),f.dispose(),e.dispose()}}}function FV(w,f){let x=w.part("Balaclava","Head"),v=w.part("AlpineHelmet","Head"),U=w.part("Strap","Head"),g=w.part("Goggles","Head"),V=[[-.122,.019,.018,-.013],[-.112,.044,.064,.013],[-.1,.058,.078,.014],[-.085,.067,.084,.012],[-.067,.074,.087,.009],[-.048,.078,.088,.006],[-.02,.081,.089,.004],[.004,.081,.094,.003],[.033,.081,.096,.001],[.068,.079,.095,-.004],[.096,.055,.067,-.012],[.112,.01,.03,0]],e=(F,E)=>{let[,$,C,S]=Rx(V,E),c=Math.max(0,Sw(F)),G=.021*yw(E+.021,.026)*yw(F,.31),z=.007*yw(E+.026,.027)*yw(Iw(F)-.44,.34),X=(.0022*Tw(305*E+2.5*Sw(F*3+2*E))+.0013*Tw(552*E-3.2*Tw(4*F)))*yw(E+.072,.028);return W(wf(Tw(F),.94)*$,E,S+wf(Sw(F),.87)*C+G+z+X*c)};x.patch(f.lining,60,54,(F,E)=>{let $=nw*(F-.5),C=zw(-.122,.112,E);return{p:e($,C),tint:"#202026",shade:.58+.42*yw(C+.055,.03)}},!0);for(let F of Kw)x.tube(f.lining,"#111317",Ef(21,E=>e(F*(.84+.24*E),-.029-E*.067)),85e-5),x.tube(f.lining,"#37353a",Ef(19,E=>e(F*(.873+.254*E),-.03-E*.067)),48e-5);x.loft(f.lining,Xf,[[-.184,.083,.078,-.032],[-.159,.076,.078,-.028],[-.126,.066,.075,-.017],[-.074,.071,.072,-.017],[-.028,.074,.08,-.012]],.94,36,27,(F,E,$)=>{let C=.0043*Math.sin($*23+E*2);F.z+=C*Sw(E),F.x+=C*Tw(E)});let D=F=>-.0315+.103*L((Sw(F)-.07)/.69)-.008*yw(Iw(F)-1.49,.34)-.007*yw(Iw(F)-2.49,.34),T=(F,E,$=0)=>{let C=D(F),S=E*k/2,c=zw(C,.143,Tw(S)),G=Bg(Math.max(7e-6,1-((c-.029)/.114)**2)),z=yw(F,.77),X=yw(k-Iw(F),.52),I=(.0025+.0095*z)*yw(E,.061),H=.104*G**.88+I+$,s=.129*G**.95+I+.009*z*yw(E,.15)+.004*X+$;return W(H*wf(Tw(F),.97),c+$*J((c-.03)*8),s*wf(Sw(F),.92)-.007)};v.patch(f.matte,100,38,(F,E)=>{let $=(F-.5)*nw;return{p:T($,E),tint:"#fafbff",shade:.75+.25*L(E*13)}},!0),v.patch(f.rubber,100,7,(F,E)=>{let $=(F-.5)*nw,C=T($,0,-.004-E*.011);return C.y-=.007+.002*Tw(E*k),{p:C,tint:"#15181f"}},!0),v.patch(f.polymer,100,6,(F,E)=>{let $=(F-.5)*nw,C=E*k*.95,S=T($,0,-.0035+.0035*Sw(C));return S.y-=.004*Tw(C),{p:S,tint:Ag}},!0,!0),v.tube(f.rubber,ff,Ef(101,F=>T((F-.5)*nw,0,-.003).add(W(0,-.005,0))),.0024,8);function h(F,E,$,C,S){let c=(G,z,X)=>{let I=wf(Tw(G),.68)*$*z,H=wf(Sw(G),.68)*C*z;return T(F+I+H*S,E+H,X)};v.patch(f.matte,18,6,(G,z)=>({p:c(G*nw,z,6e-4+.0018*yw(z-.85,.18)),tint:z<.82?"#181d24":"#868894"}),!0),v.tube(f.rubber,"#383942",Ef(19,G=>c(G*nw,.79,.0013)),66e-5)}for(let F of Kw){h(F*.504,.166,.123,.037,.94*F),h(F*.51,.49,.098,.096,.24*F),h(F*1.162,.394,.11,.044,.56*F),h(F*2.648,.366,.14,.031,.44*F),h(F*2.258,.36,.09,.029,.51*F);let E=Ef(28,S=>T(F*(1.4+S*.98),.29+.018*Tw(S*k),28e-5));v.tube(f.matte,"#adb0bc",E,57e-5),v.tube(f.matte,"#ffffff",E.map(S=>S.clone().add(W(0,.0012,0))),51e-5);for(let S of[.92,1.91,2.57]){let c=T(F*S,.232,.001);v.orb(f.aluminium,"#69707b",c,.0019,.0019,.0019)}let $=U.local(W(F*.087,-.025,-.013),n(0,.04*F,0));$.orb(f.rubber,ff,W(),.019,.06,.05,n(-.17),30),$.orb(f.leather,"#292b30",W(F*.012,-.008,0),.012,.043,.04,n(-.24),32),$.ring(f.rubber,"#121519",W(F*.018,-.006,0),.035,.0025,n(0,k/2,0),1.1);let C=U.local(W(.071*F,-.078,.01),n(.43,0,-F*.25));C.box(f.rubber,ff,W(),.011,.032,.022,.003),C.box(f.matte,"#37383d",W(F*.005,0,0),.003,.019,.016,.001),U.tube(f.rubber,ff,[W(F*.095,-.012,.018),W(F*.085,-.053,.02),W(F*.071,-.083,.009),W(F*.052,-.12,.026),W(F*.01,-.127,.04)],.007)}let y=(F,E,$=0)=>{let C=Tw(F);return W((.111+$)*C,.024+E-.005*Iw(C),(.14+$)*Sw(F)-.007)};U.patch(f.lining,82,14,(F,E)=>{let $=zw(.854,nw-.854,F);return{p:y($,(E-.5)*.05,22e-5*Tw(E*77)),tint:"#191b1e"}});for(let F of[-.025,.025])U.tube(f.leather,"#393b40",Ef(78,E=>y(zw(.854,nw-.854,E),F)),.001);U.box(f.rubber,"#12151a",W(0,.024,-.148),.034,.061,.012,.004),U.box(f.matte,"#36383c",W(0,.024,-.154),.028,.052,.005,.002),U.box(f.rubber,"#16171b",W(0,.024,-.157),.019,.046,.005,.002);function u(F,E,$,C){let S=F*1.1*(1-.11*Math.pow(E,6)),c=.049-.011*Iw(F)**3,G=.028*yw(F,.226)*((1-E)*.5)**2;return W(.1045*$*Tw(S),.017+$*(c*E+G-.0035*F*F),.005+.132*$*Sw(S)-.0105*E*E+C)}let i=(F,E)=>{let $=[];for(let C=0;C<4;C++)for(let S=0;S<28;S++){let c=-1+S/14;$.push(u([c,1,-c,-1][C],[-1,c,1,-c][C],F,E))}return $};g.patch(f.rim,64,22,(F,E)=>({p:u(2*F-1,2*E-1,1.035,-.026),tint:"#090a0e"}));let d=i(1.065,-.029),t=i(1.056,0);g.patch(f.rubber,112,4,(F,E)=>{let $=Math.round(112*F)%112;return{p:d[$].clone().lerp(t[$],E),tint:Xf}},!0),g.tube(f.rim,"#090c10",i(1.043,.002),.0056,9,!0,136),g.tube(f.polymer,"#515054",i(1.022,.005),.00165,6,!0,142),g.patch(f.glass,66,26,(F,E)=>{let $=2*F-1,C=2*E-1,S=new Qf("#ff4704").lerp(new Qf("#ffb216"),J(.13+.85*$*$+.32*C));return{p:u($,C,1.015,.009),tint:S,shade:.81+.17*Sw($*3.6)}});for(let F of Kw)g.box(f.rubber,Xf,W(F*.1,.018,.054),.016,.052,.028,.005,n(0,F*-.29,0))}var oU=(w,f)=>[w/3840,1-f/1280];function _x(w,f,x,v=28,U=1,g="#c62605"){w.patch(f.lining,4,v,(V,e)=>({...x(e,(V-.5)*U),tint:V===.5?g:"#ff6837",shade:V===.5?.62:.79}))}function $V(w,f){let x=w.part("HardShell","Chest").local(W(0,-.314,0)),v=[[-.085,.108,.079,-.009],[-.071,.19,.14,-.009],[-.061,.21,.154,-.009],[-.05,.216,.16,-.007],[-.033,.215,.16,-.005],[.006,.214,.161,-.002],[.051,.201,.148,0],[.089,.198,.144,.003],[.15,.186,.136,.005],[.222,.188,.139,.009],[.305,.191,.139,.009],[.36,.207,.145,.009],[.424,.216,.141,.006],[.463,.214,.133,.002],[.49,.197,.127,-.004],[.507,.165,.116,-.006],[.527,.121,.105,-.008],[.546,.091,.087,-.013],[.55,.06,.071,-.008]],U=u=>u<.108?Ux("Pelvis","Spine",L((u+.068)/.176)):Ux("Spine","Chest",L((u-.108)/.19));function g(u,i,d=0){let[,t,F,E]=Rx(v,i),$=Tw(u),C=Sw(u),S=(1-.55*yw(u,.07))*L((i+.05)*16),c=Iw(u),G=.014*Tw(3.22*u+.62)+.009*Sw(7.1*u+3*i)+.009*Tw(2.8*u+8*i),z=J(.24+.93*$*$)*yw(i-.13,.168),X=(.0045*Tw(56*(i+G)-3.2*c)+.0019*Sw(102*i+1.43*Tw(u*3.6)-3.2*u))*z,I=yw(c-.86,.52)*(-.0063*yw(i-.077-(c-.61)*.09+G,.0125)+.0044*yw(i-.103-(c-.64)*.083+G,.019)-.0051*yw(i-.19+(c-.76)*.066+G,.013)+.0039*yw(i-.213+(c-.81)*.066+G,.017)),H=(.0016*Tw(10.7*u+6*i)+.0011*Sw(15.46*u-6.5*i)+.0012*Sw(22*i-3.66*u))*(.47+.53*Iw($)),s=.0014*yw(i-.382+$*$*.032,.006)+.001*yw(i-.018,.009),r=(X+I+H)*S-s,B=r+d;return{p:W(wf($,.87)*(t+B),i+.0105*C*yw(i,.13),E+wf(C,.88)*(F+B)),b:U(i),wrinkle:r}}function V(u,i,d=0){let t=g(u,i,d),F=k-Iw(u);if(F<.23){let E=g(u-Math.sign(u)*nw,i,d),$=.5*(1-L(F/.23));t.p.lerp(E.p,$),t.wrinkle=zw(t.wrinkle,E.wrinkle,$),F<1e-9&&(t.p.x=0)}return t}let e=(u,i)=>{let d=Tw(u),t=Sw(u)>=0,F=t?(d>0?497:463)+wf(d,.86)*60:2400-wf(d,.84)*83,E=t?J(562-i*514,316,583):J(575-i*535,303,592);return oU(F,E)};x.patch(f.shirt,112,96,(u,i)=>{let d=(u-.5)*nw,t=zw(-.085,.55,i),F=V(d,t),E=J(.92+.057*Sw(2*d)+2.65*F.wrinkle,.74,1.11)*(.72+.28*L(i*8))*(1-.25*yw(t-.515,.062))*(1-.18*yw(Iw(d)-1.57,.43)*yw(t-.356,.11));return{...F,uv:e(d,t),shade:E,tint:"#fff8f2"}},!0);for(let u of[-.054,-.035])x.patch(f.lining,112,5,(i,d)=>({...V((i-.5)*nw,u+(d-.5)*.0025,84e-5),tint:"#a6300f",shade:.95}),!0);for(let u of Kw){let i=(E,$=!0)=>$?1.014+.178*yw(E-.12,.13)+.126*yw(E-.345,.096):1.996-.034*yw(E-.15,.13);x.patch(f.lining,16,56,(E,$)=>{let C=zw(-.066,.392,$),S=zw(i(C),i(C,!1),E),c=V(S*u,C,.0032);return{...c,tint:E<.025||E>.975?"#10151a":"#2c2d31",shade:.85+c.wrinkle*5}},!1,u<0),_x(x,f,(E,$)=>V(u*(i(.385*E-.039)+$),.385*E-.039,.004),44,.012,"#262529"),_x(x,f,(E,$)=>V(u*(1.79*E),.385-.027*E*E+$,.0023),60,.0027),_x(x,f,(E,$)=>V(u*(k-1.47*E),.414-.031*E*E+$,.0022),49,.0032),_x(x,f,(E,$)=>V(u*(.48+E*.681),.528-E*.16+$,.00238),45,.0034);let d=(E,$,C)=>V(u*(.713-.081*E+.017*Sw(E*3)+$),.047+.179*E,C);x.patch(f.lining,10,38,(E,$)=>({...d($,(E-.5)*.092,.0048+.001*Tw(E*k)),tint:E<.16||E>.84?"#de360a":Iw(E-.5)<.1?"#16191c":"#252429"}),!1,u<0);let t=d(.921,0,.0073),F=x.local(t.p,n(0,.37*u,.04*u),t.b);F.box(f.rubber,"#202224",W(),.011,.021,.004,.0017),F.box(f.aluminium,"#444247",W(0,0,.003),.004,.01,.003,.001),F.tube(f.leather,ff,[W(0,-.001,.004),W(u*.002,-.009,.005),W(-u*.001,-.025,.004)],.0014),F.box(f.rubber,"#16191f",W(-u*.002,-.027,.004),.005,.015,.003,.001)}x.patch(f.rubber,14,105,(u,i)=>{let d=zw(-.069,.502,i),t=(u-.5)*.018,F=V(0,d,.002+.002*Sw(t*180));return F.p.x=t,{...F,tint:Iw(t)<.002?"#424448":Iw(t)>.007?"#3a2521":"#19191e",shade:.88+.08*Sw(d*1600)}});for(let u of Kw)_x(x,f,(i,d)=>{let t=V(0,-.06+.562*i,.001);return t.p.x=.0118*u+d,t},80,.0014,"#9f2b0b");let D=(u,i,d=0)=>{let t=Sw(u),F=.487+i*(.097+.009*t-.041*yw(u,.66)),E=W((zw(.127,.11,i)+d)*Tw(u),F,(zw(.154,.127,i)+d)*t-.011+i*.012);return E.z+=.002*Tw(u*6)*i+.0026*Tw(i*14+u*3),E};for(let u of[!1,!0])x.patch(u?f.lining:f.cotton,72,18,(i,d)=>{let t=(i-.5)*nw;return{p:D(t,d,u?-.006:0),tint:u?Xf:"#fc4611",shade:u?.74:.68+.23*Tw(k*d)+.06*Tw(10*t+9*d)}},!0,u);x.tube(f.cotton,"#eb430c",Ef(81,u=>D((u-.5)*nw,1,-.0025)),.0039),x.tube(f.rubber,EU,Ef(16,u=>D(0,u,.003)),.007);let T=x.local(D(0,.86,.006));T.box(f.aluminium,"#353539",W(),.013,.019,.004,.002),T.ring(f.aluminium,Yg,W(0,-.008,.005),.0038,89e-5),T.tube(f.leather,EU,[W(0,-.011,.006),W(.004,-.024,.011),W(.005,-.043,.009)],.0015),T.box(f.rubber,ff,W(.004,-.044,.009),.006,.013,.004,.001);let h=w.part("Hood","Chest").local(W(0,-.314,0));function y(u,i,d=0){let t=Sw(u),F=Tw(u),E=.378+.088*(1-t),$=.574-.036*(1-t)+.009*Tw(4*u),C=F*(.149+.014*Tw(i*k)-.018*(1-i)**4),S=.151+.032*Tw(i*k)-.047*(1-i)**4+.012*i,c=.0043*Tw(15*i+2.7*Tw(3*u))*(.55+.45*Iw(F))+.0026*Sw(9*u+4*i)+d;return W(C+F*c,zw(E,$,i)+.006*Tw(8*u+6*i),-.021-t*(S+c)+.022*Iw(F))}h.patch(f.cotton,74,44,(u,i)=>{let d=(u-.5)*3.74;return{p:y(d,i),tint:"#ff4b13",shade:.55+.36*L(i*6)+.045*Tw(12*d+11*i)}},!1,!0),h.patch(f.lining,62,16,(u,i)=>{let d=(u-.5)*3.74;return{p:y(d,i,-.019),tint:"#b82a0a",shade:.4+.49*i}});for(let u of[0,1])h.tube(f.cotton,"#ee3d09",Ef(51,i=>y((i-.5)*3.74,u,-.008)),u===1?.008:.007);for(let u of Kw){h.tube(f.cotton,ox,Ef(20,d=>y(u*1.84,d,-.01)),.012);for(let d of[-.005,.005])h.tube(f.cotton,d>0?"#c7360c":"#f95219",Ef(35,t=>y(u*(.377+.035*t+d),t,.001)),94e-5);h.local(y(u*1.652,.89)).ring(f.rubber,"#672012",W(),.0047,.0015,n(0,u*1.31,0))}}var g3=[[.111,.048,.046],[.121,.076,.084],[.133,.081,.086],[.151,.079,.086],[.203,.081,.081],[.267,.085,.088],[.317,.081,.081],[.35,.078,.08],[.4,.081,.087],[.435,.082,.086],[.47,.083,.084],[.56,.09,.094],[.666,.095,.106],[.746,.103,.11],[.791,.096,.103],[.834,.087,.099],[.877,.067,.075],[.914,.04,.05],[.942,.006,.009]],e3=[[.039,.04,.039],[.047,.055,.057],[.057,.057,.059],[.093,.058,.061],[.15,.061,.064],[.225,.064,.066],[.268,.064,.065],[.302,.062,.064],[.34,.063,.067],[.383,.064,.065],[.418,.067,.069],[.493,.071,.073],[.565,.077,.081],[.644,.076,.084],[.68,.07,.073],[.705,.056,.054],[.722,.032,.032],[.731,.003,.003]];function dV(w,f,x,v){let U=hf(x),g=(v?"Sleeve":"Trouser")+U,V=(v?"ElbowFold":"KneeFold")+U,e=(v?"UpperArm":"Thigh")+U,D=(v?"Forearm":"Shin")+U,T=(v?"Hand":"Boot")+U,h=v?e3:g3,y=w.rig.rest[V],u=w.world(g,V),i=v?Df:Rw,d=v?Df+$f:Rw+mw,t=w.rig.rest[e].r,F=w.rig.rest[D].r,E=h[0][0],$=h[h.length-1][0],C=W(0,1,0).applyQuaternion(t),S=W(0,1,0).applyQuaternion(F);function c(H){let s=H-i,r=v?.092:.122;if(!v&&H<.266)return Ux(T,D,.21+.79*L((H-.127)/.139));if(v&&H<.115)return Ux(T,D,.87+.13*L((H-.04)/.075));if(!v&&H>.72)return Ux(e,"Pelvis",.96*L((H-.724)/.132));if(v&&H>d-.1)return Ux(e,"Chest",.72*L((H-d+.1)/.158));if(Iw(s)>r)return s>0?e:D;let B=L((s+r)/(r*2)),A=.81*yw(s,.052);return{[e]:B*(1-A),[V]:A,[D]:(1-B)*(1-A)}}function G(H,s,r=0){let B=s-i,A=Tw(H),j=Sw(H),[,Y,R]=Rx(h,s),Q=L((B+.07)/.14),b=S.clone().lerp(C,Q),q=y.o.clone().addScaledVector(b,B),Z=.67*Tw(148*s+4.2*A+3.5*Tw(H*2+3*s))+.33*Tw(243*s+3.3*Sw(5*H+12*s)),a=.63*Tw(85*s+2.35*Tw(3*H-13*s)+5.2*j)+.37*Tw(127*s+5.5*A),m=.55*Tw(7*H+6*s)+.22*Sw(13*H-7*s)+.23*Tw(4*H+9*s),l=(v?.0047:.0049)*(yw(B+.042,.068)+yw(B-.054,.05)),O=(v?.0028:.0042)*yw(s-(v?.16:.243),.088),_=(.0033*m+l*(.59*Z+.73*a)+O*a)*L((s-E)*16)*L(($-s)*10),fw=wf(A,.94)*(Y+_+r),M=wf(j,.94)*(R+_+r);return q.add(W(fw,0,M).applyQuaternion(F.clone().slerp(t,Q))),{p:q,b:c(s),fold:_}}u.patch(v?f.shirt:f.pants,64,84,(H,s)=>{let r=zw(E,$,s),B=(H-.5)*nw,A=Tw(B),j=G(B,r),Y=v?J(569-413*r,300,535):J(1162-649*r,638,1054),R=v?346-(Y-297)*.54+A*24:555+(Y-644)*.078+A*33,Q=(.984+4.84*j.fold)*(.84+.16*L((r-E)*10))*(v?.91+.09*x*A:1-.19*yw(r-.8,.092));return{...j,uv:oU(R,Y),tint:v?"#fffcff":"#edf2ff",shade:Q}},!0);let z=(H,s,r,B,A,j,Y=13,R=14,Q=f.lining)=>{u.patch(Q,Y,R,(b,q)=>{let Z=G(zw(H,s,b),zw(r,B,q),A);return{...Z,tint:j,shade:.92+6*Z.fold}},!1,s<H)};function X(H,s,r,B,A,j=.027,Y=.0013){u.patch(f.lining,3,45,(R,Q)=>({...G(zw(H,s,Q)+(R-.5)*j,zw(r,B,Q),Y),tint:A}))}function I(H,s,r,B,A,j=.0018,Y=.0016){u.patch(f.lining,48,3,(R,Q)=>({...G(zw(H,s,R),zw(r,B,R)+(Q-.5)*j,Y),tint:A}),!1,s<H)}if(v){if(X(x*.475,x*.818,.092,.688,"#b9330a",.024),X(x*2.126,x*1.866,.093,.687,"#b3330b",.023),z(-k,k,.047,.095,.003,ox,64,7,f.cotton),I(-k,k,.089,.089,"#aa2908",.0019,.004),I(-k,k,.052,.052,"#ce420c",.0024,.004),z(x*.615,x*2.39,.059,.083,.0045,Xf),z(x*1.805,x*2.714,.056,.086,.005,ox),x>0){u.patch(f.leather,12,27,(B,A)=>{let j=1-.37*Iw(2*A-1)**18,Y=(B-.5)*.42*j;return{...G(1.06+Y,.421+.146*A,.003+.001*Sw(Y*13)),tint:Iw(Y)<.022?"#34363a":Iw(Y)>.16?"#3d2720":"#151719"}});let s=G(1.06,.548,.0048),r=u.local(s.p,t.clone().multiply(n(0,1.06,0)),s.b);r.box(f.rubber,ff,W(),.009,.013,.004,.001),r.tube(f.aluminium,"#64666c",[W(0,.004,.002),W(0,-.008,.003),W(0,-.022,.004)],.0018),r.box(f.matte,"#414144",W(0,-.021,.004),.005,.011,.002,.001)}}else{X(x*1.41,x*1.46,.14,.832,"#1b273f",.025),X(x*1.466,x*1.506,.14,.832,"#495365",.011),X(-x*1.55,-x*1.53,.135,.797,"#111e30",.023);for(let H of[-1,1])I(H*.999,0,.552,.501,"#14203b",.0038),I(H*1.455,0,.56,.509,"#414b60",.0012),I(H*1.43,0,.389,.401,"#101b32",.0034),I(H*1.43,0,.384,.396,"#435064",.001);u.patch(f.rubber,22,18,(H,s)=>{let r=-x*(.31+1.534*H),B=zw(.127,.188+.042*Math.sin(k*H)+.014*H,s),A=G(r,B,.0027);return{...A,tint:s===1||H===0||H===1?"#090e1a":"#212431",shade:.97+A.fold*5}},!1,x>0),I(-k,k,.135,.135,"#0f192e",.003,.0013),I(-k,k,.149,.149,"#1b263d",.002,.0016)}}function CV(w,f){let x=w.part("Salopettes","Pelvis"),v=w.batch(x.label,f.trouser),U=v.p.length/3,g=[[-.112,.048,.055,-.026],[-.103,.131,.105,-.018],[-.064,.16,.118,-.011],[-.011,.17,.119,-.005],[.042,.155,.111,-.002],[.084,.134,.099,.004]];x.loft(f.trouser,"#1b2b47",g,.82,58,26,(e,D,T)=>{e.z-=.018*yw(e.x,.022)*Math.min(Sw(D),0)*yw(e.y+.069,.06),e.z+=.0025*Tw(16*D+3*T),Iw(Iw(D)-k)<1e-9&&(e.x=0)});let V=v.p.length/3;w.vertex(v,x.pos(W(0,-.116,-.026)),x.r,W(0,-1,0),x.b,"#1b2b47",.88,.5,.01);for(let e=0;e<58;e++)v.i.push(V,U+e+1,U+e);for(let e of Kw)dV(w,f,e,!0),dV(w,f,e,!1)}function V3(w,f,x){let v=w.part("Board"+hf(x),"Ski"+hf(x)),U=(V,e,D,T)=>{let h=Ff(e,V,0,D),y=Ff(e,V,Bf,D).sub(h);return{p:h,tint:T,morph:y}};function g(V,e,D,T=0,h=66){v.patch(f.topsheet,6,h,(y,u)=>{let i=zw(V,e,u),d=2*y-1;return U(d,i,dx(i)+T-8e-4*Iw(d)**4,D)},!1,!0)}g(rf,zf,"#1b2636",0,198),g(.866,zf,"#ff5912",76e-5,14),g(rf,-.818,"#312b31",25e-5,5),g(.864,.866,"#ee5a12",6e-4,3),v.patch(f.basePtex,4,198,(V,e)=>U(2*V-1,zw(rf,zf,e),0,"#171e26"));for(let V of Kw)v.patch(f.aluminium,3,198,(e,D)=>{let T=zw(rf,zf,D);return U(V*(1-e*.073),T,dx(T)-67e-5,"#c5cbcf")},!1,V<0),v.patch(f.aluminium,1,198,(e,D)=>U(V,zw(rf,zf,D),.0029*e,"#cfd1d4"),!1,V<0),v.patch(f.matte,3,198,(e,D)=>{let T=zw(rf,zf,D);return U(V,T,zw(.0029,dx(T)-8e-4,e),T>.845?uU:"#353d48")},!1,V<0),v.patch(f.topsheet,5,1,(e,D)=>{let T=V>0?zf:rf;return U(e*2-1,T,D*(dx(T)-8e-4),V>0?uU:ff)},!1,V<0),v.patch(f.topsheet,2,40,(e,D)=>{let T=zw(.28,.73,D);return U(V*(.806+.024*e),T,dx(T)+22e-5,"#5c6875")},!1,V>0);for(let V=0;V<3;V++)v.patch(f.topsheet,1,8,(e,D)=>{let T=.326+.043*D;return U((V-1)*.156+.076*e+.297*(D-.5),T,dx(T)+32e-5,V===1?"#d65820":"#8a94a3")},!1,!0);sv(w.part("Binding"+hf(x),"Mount"+hf(x)).local(W(0,-$x,0)),f)}function T3(w,f,x){let v=w.part("Pole"+hf(x),"Pole"+hf(x)).local(W(0,Jw,0));v.rod(f.aluminium,"#d4d6da",W(0,-.125,0),W(0,-Jw+.067,0),.0087,.0051,16),v.rod(f.rubber,ff,W(0,-.127,0),W(0,-.177,0),.011,.009),v.rod(f.matte,"#393f4a",W(0,-Jw+.107,0),W(0,-Jw+.03,0),.007,.006),v.rod(f.aluminium,"#484e58",W(0,-Jw+.033,0),W(0,-Jw,0),.006,.002);let U=v.local(W(0,-Jw+.05,0));U.ring(f.rubber,"#16191f",W(),.036,.0045,n(k/2)),U.rod(f.rubber,Xf,W(0,-.01,0),W(0,.009,0),.0085,.011);for(let V=0;V<6;V++){let e=nw*V/6;U.rod(f.rubber,"#181b20",W(0,0,0),W(.036*Tw(e),0,.036*Sw(e)),.0042,.0034,6)}v.loft(f.rubber,ff,[[-.137,.013,.013],[-.131,.017,.018],[-.091,.018,.018],[-.063,.023,.022],[0,.018,.017],[.046,.019,.019],[.065,.023,.021],[.076,.022,.022],[.079,.006,.008]],.91,23,18),v.tube(f.leather,ff,[W(0,.068,-.007),W(.033*x,.042,-.069),W(-.018*x,.015,-.073),W(-.038*x,-.032,-.063),W(-.03*x,-.052,-.025),W(-.018*x,.038,-.02)],.005);let g=w.part("Glove"+hf(x),"Hand"+hf(x));g.orb(f.leather,"#181b20",W(x*.019,0,-.018),.048,.067,.053,n(.08,-x*.24),28),g.orb(f.rubber,"#17181d",W(x*.042,.004,-.015),.031,.054,.046,n(.12,-x*.34)),g.tube(f.leather,"#37393b",[W(x*.036,.031,-.056),W(x*.062,.038,-.033),W(x*.071,.02,-.006),W(x*.061,.008,.017)],.0016);for(let V=0;V<4;V++){let e=.042-V*.028,D=.0152-V*5e-4,T=.024-.004*Iw(1.5-V),h=[W(x*.041,e,-.025),W(x*.047,e,.003),W(x*.033,e,T+.011),W(.005*x,e,T+.014),W(-.019*x,e-.001,T+.007),W(-.028*x,e-.005,T-.006)];g.tube(f.leather,"#202227",h,D,11,!1,16),g.orb(f.rubber,"#191b20",h[2],.019,D*.94,.016),g.orb(f.leather,Xf,h[5],D*.78,D*.82,D*.73),g.tube(f.leather,"#3d4148",[W(x*.057,e,-.013),W(x*.056,e,.012),W(x*.045,e,T+.016),W(x*.021,e,T+.027)],.00136)}g.orb(f.leather,"#202125",W(-x*.028,.022,-.018),.022,.044,.028,n(-.34,x*.27,-x*.16)),g.orb(f.rubber,"#25272c",W(-x*.032,.04,.001),.021,.024,.029)}function tV(w,f){for(let x of Kw)V3(w,f,x),T3(w,f,x),Hv(w,f,x)}function SV(w,f){for(let x of Kw){let v=w.part("OpenHand"+hf(x),"Hand"+hf(x));v.loft(f.leather,"#202126",[[-.053,.017,.031,.001],[-.035,.026,.047,.001],[.008,.032,.05,0],[.044,.031,.042,0],[.068,.036,.047,0]],.85,28,17),v.box(f.leather,"#27282c",W(.025*x,.005,-.005),.019,.064,.074,.009,n(.05,0,x*.054)),v.tube(f.rubber,"#0f1014",[W(x*.026,.033,-.038),W(x*.034,.032,0),W(x*.025,.031,.036)],.00155);for(let U=0;U<4;U++){let g=(U-1.5)*.024,V=[.064,.082,.087,.076][U],e=[.0107,.0118,.012,.012][U],D=[W(.004*x,-.023,g),W(.006*x,-.042,g),W(-.003*x,-.032-V*.54,g+.001),W(-.017*x,-.032-V*.88,g+.003),W(-.025*x,-.032-V,g+.004)];v.tube(f.leather,"#212328",D,e,9,!1,12),v.orb(f.leather,"#1b1d20",D[4],e,e,e,n(),12),v.orb(f.leather,"#34353b",D[1],e*1.24,e*1.31,e*1.01,n(),12)}v.tube(f.leather,"#1e1f21",[W(-.007*x,.018,.022),W(-.014*x,-.006,.049),W(-.029*x,-.034,.054),W(-.039*x,-.061,.052)],.015,10),v.orb(f.rubber,"#191a1e",W(-.039*x,-.061,.052),.015,.016,.015,n(),14)}}function Ov(w,f){let x=new jx,v=new zv(x),U=Zg(f);$V(v,U),CV(v,U),FV(v,U),tV(v,U),SV(v,U);let g=v.finish(),V=x.root;w.add(V);let e=g.filter(h=>h.morphTargetInfluences?.length),D=g.filter(h=>/^(Board|Binding|Pole)/.test(h.name));function T(h,y=-1){x.set(h);for(let u of e)u.morphTargetInfluences[0]=Math.abs(Math.tan(h.legs[u.name.includes("_L")?1:0].edge))/Math.tan(Bf);for(let u of g){let i=u.name.split("__")[0];y===3?u.visible=["Board_L","Boot_L","Binding_L"].includes(i):y===4?u.visible=i==="Board_L":i.startsWith("OpenHand")?u.visible=h.studio:i.startsWith("Glove")?u.visible=!h.studio:u.visible=!h.studio||!D.includes(u)}}return{root:V,update:T,rig:x,meshes:g,skis:e,gear:D,m:U}}var cV=`
    // Distinguish stretched cloth and relaxed fabric at the fold crests.
    vec3 clothView42=normalize(vViewPosition);
    float vel42=clamp(garmentStress.x,0.,1.);
    float ridge42=garmentStress.y;
    float seamBody42=(1.-smoothstep(.19,.247,abs(clothPos.x)))*smoothstep(-.069,.026,clothPos.y);
    float back42=1.-smoothstep(-.122,-.056,clothPos.z);
    float fore42=smoothstep(.064,.111,clothPos.z);
    float side42=smoothstep(.104,.198,abs(clothPos.x));
    // Occlusion below the folded hood, collar, seam overlap and armholes.
    float shadeHood42=back42*(1.-smoothstep(.245,.415,clothPos.y))*
          smoothstep(.149,.352,clothPos.y)*(1.-smoothstep(.054,.154,abs(clothPos.x)));
    float armHole42=side42*(1.-smoothstep(.028,.104,abs(clothPos.z)))*
          (1.-smoothstep(.01,.135,abs(clothPos.y-.312)));
    float band42=1.-smoothstep(.004,.028,abs(abs(clothPos.x)-.008));
    float collar42=smoothstep(.422,.51,clothPos.y)*(1.-smoothstep(.515,.558,clothPos.y));
    modulation+=seamBody42*(-.38*shadeHood42-.41*armHole42-.205*fore42*band42-.185*collar42);
    float crown42=clamp(ridge42*57.,-.24,.165);
    modulation+=(.84*crown42-.122*vel42)*panelScale;
    // Thread crossovers are bandwidth-limited before they reach Nyquist.
    float fine42=1.-smoothstep(.00019,.00069,sampleSize);
    vec3 stitchPos42=clothPos*vec3(1.0,1.0,1.06);
    float tangent42=sin(dot(stitchPos42,vec3(1642.,1221.,-1473.))+.7*coarse);
    float yarn42=sin(3640.*stitchPos42.y+1.28*sin(441.*stitchPos42.x));
    float weave42=(.5+.5*tangent42)*(.53+.47*yarn42)-.27;
    relief+=.000061*weave42*fine42+.000085*midScale*(coarse-.47);
    modulation+=weave42*.114*fine42+.071*(coarse-.5)*panelScale;
    float ring42=1.-clamp(dot(normal,clothView42),0.,1.);
    roughnessFactor=clamp(roughnessFactor-.088*vel42+.066*ring42,.50,.94);
    polish+=.17*vel42;
`,zV=`
    // Edgestitch and hem thread on the modelled tape only.
    float stitch42=cos(dot(clothPos,vec3(1574.,1349.,639.)));
    float raised42=smoothstep(-.34,.45,stitch42);
    float threadDetail42=1.-smoothstep(.00056,.00196,sampleSize);
    float seam42=threadDetail42*(.65*raised42-.19);
    relief+=.000196*seam42;
    modulation+=.36*seam42-.054*panelScale;
    roughnessFactor-=.093*seam42;
`,GV=`
    float knuckle42=glove*smoothstep(.012,.057,abs(clothPos.x)-.493);
    float pad42=glove*(.48+.52*knuckle42);
    float leather42=clamp((fleck-.456)*2.29,-.75,.88);
    float fold42=sin(286.*(clothPos.y-.24*clothPos.z)+textured*1.22+4.*coarse);
    float grooves42=smoothstep(.45,.9,fold42);
    relief+=pad42*(.000272*midScale*(textured-.5)+.00015*closeUp*leather42+.00047*panelScale*(grooves42-.38));
    modulation+=glove*(.36*midScale*(textured-.54)+.197*panelScale*(grooves42-.51));
    float edge42=smoothstep(.24,.87,1.-abs(dot(normal,normalize(vViewPosition))));
    roughnessFactor=clamp(roughnessFactor+pad42*(.142*leather42*closeUp-.096-.097*edge42),.35,.813);
    // Darken the crease between the separate finger reinforcements.
    float finger42=cos((clothPos.y+.099-.16*clothPos.x)*224.4);
    modulation-=.19*pad42*panelScale*smoothstep(.52,.925,finger42);
`,XV=`
    float cap42=smoothstep(.523,.627,clothPos.y);
    float boot42=1.-smoothstep(-.689,-.517,clothPos.y);
    float exterior42=max(cap42,boot42);
    // Short scuffs favour protruding high-contact faces. Break up any long
    // streak before it could read as a printed stripe or an extra seam.
    vec2 wearUV42=vec2(clothPos.x+.493*clothPos.z,clothPos.y+.137*clothPos.x-.202*clothPos.z);
    vec3 scuff42=vec3(wearUV42.x*91.,wearUV42.y*1088.+.62*coarse,clothPos.z*123.);
    float arcs42=clothNoise(scuff42);
    float wear42=smoothstep(.68,.96,arcs42)*smoothstep(.49,.76,coarse)*smoothstep(.37,.63,textured);
    float frostLine42=1.-smoothstep(.00021,.00088,sampleSize);
    float scrape42=wear42*frostLine42*exterior42;
    relief+=.000048*exterior42*smallGrain-.000058*scrape42;
    float whiteShell42=smoothstep(.26,.79,diffuseColor.r)*exterior42;
    float edgeOcclusion42=1.-smoothstep(-.36,.55,smoothN.y);
    modulation+=.078*panelScale*(coarse-.5)*exterior42-.16*scrape42;
    modulation-=whiteShell42*(.056+.163*edgeOcclusion42);
    roughnessFactor=clamp(roughnessFactor+exterior42*(.093*midScale*(textured-.5)-.028)+.26*scrape42,.22,.75);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.477,.549,.606),scrape42*.155);
`,HV=`
    vec3 a42View=normalize(vViewPosition);
    vec3 a42Ray=inverseTransformDirection(reflect(-a42View,normal),viewMatrix);
    float a42Facing=clamp(abs(dot(normal,a42View)),0.,1.);
    float a42Fres=pow(1.-a42Facing,3.);
    float a42Y=clamp(a42Ray.y,-1.,1.);
    vec2 a42UV=vec2(.5+atan(-a42Ray.x,a42Ray.z)*.15915494309-coatFieldOffset.y,.5+asin(a42Y)*.31830988618);
    float a42Slope=smoothstep(-.28,.11,a42Y);
    vec3 a42Horizon=mix(vec3(.62,.707,.815),vec3(.054,.126,.263),a42Slope);
    float a42Level=clamp(2.25+roughnessFactor*3.1,2.,5.);
    vec3 a42Scene=textureLod(coatField,a42UV,a42Level).rgb;
    vec3 a42Field=mix(a42Horizon,a42Scene,clamp(coatFieldOffset.x,0.,1.));
    vec3 a42Glint=mix(vec3(.602,.76,.99),vec3(1.,.772,.464),coatExposure.y);
    float a42Power=pow(max(0.,dot(a42Ray,coatSun)),mix(182.,23.,roughnessFactor));
    float a42Energy=(.135+.39*a42Fres)*(.28+.72*polish)*(.52+.48*panelScale);
    outgoingLight+=a42Field*a42Energy*(.13+.56*metalnessFactor+.42*a42Fres);
    outgoingLight+=a42Glint*(.14+.44*metalnessFactor)*a42Power*(1.-.62*coatExposure.x);
`,sV=`
    // Hemispherical snow bounce and grazing sheen, with no screen-space noise.
    float falloff42=1.-viewDot;
    float azimuth42=clamp(dot(smoothN,coatSun)*.5+.5,0.,1.);
    vec3 cold42=mix(vec3(.38,.548,.793),vec3(1.,.735,.43),coatExposure.y*.67);
    vec3 shellTint42=mix(cold42,normalize(diffuseColor.rgb+vec3(.005)),.35);
    float edge42Sheen=pow(falloff42,2.63)*(.27+.73*azimuth42);
    outgoingLight+=shellTint42*softLayer*edge42Sheen*.108;
    outgoingLight*=1.-softLayer*.039;
`;var Nv=w=>typeof w=="number"&&Number.isFinite(w)?w:0;function jV(){let w={coatDrive:{value:new qw},coatRight:{value:new qw},coatLeft:{value:new qw},coatExposure:{value:new qw},coatSun:{value:W(0,1,0)}},f=W(),x=W(),v=W(),U=(V,e,D)=>{let T=f.subVectors(e,V),h=x.subVectors(D,e);return T.angleTo(h)};function g(V,e,D){let T=D?.pose,h=Nv(D?.time),y=J(Nv(D?.speed),0,35),u=T?L(y/14):0,i=V==="snow"?.87:V==="mist"?.24:.014,d=u*(V==="snow"?1:V==="mist"?.8:.9);if(w.coatSun.value.copy(e).normalize(),w.coatDrive.value.set(h,d,T?J(Nv(T.c),-1,1):0,T?L((T.pelvis.angleTo(T.chest)-.15)/.46):0),w.coatExposure.value.set(i,V==="gold"?1:0,D?.quality===0?.45:1,T?u*J(Nv(T.strength)):0),w.coatLeft.value.set(0,0,0,0),w.coatRight.value.set(0,0,0,0),!!T){v.subVectors(T.neck,T.hips).normalize();for(let t of T.legs){let F=L((U(t.shoulder,t.elbow,t.hand)-.18)/1.22),E=L((U(t.hip,t.knee,t.ankle)-.36)/1.28),$=L((f.subVectors(t.shoulder,t.elbow).angleTo(v)-.62)/.74),C=L((t.hand.distanceTo(t.shoulder)-.49)/.18);(t.s>0?w.coatLeft:w.coatRight).value.set(F,$,E,C)}}}return{uniforms:w,update:g}}var RV=w=>w.map(f=>f.toFixed(8)).join(","),kU=w=>"vec3("+RV(w.toArray())+")",IV=w=>{let f=new Mw().makeRotationFromQuaternion(w);return"mat3("+RV(new Eg().setFromMatrix4(f).transpose().elements)+")"};function rV(w){let{rest:f,index:x}=w,v=(U,g)=>"clothWeight("+x[U]+".0,"+x[g]+".0)";return`
   uniform vec4 coatDrive, coatLeft, coatRight;
   const mat3 armSpace=${IV(f.ElbowFold_L.r)};
   const mat3 legSpace=${IV(f.KneeFold_L.r)};
   const vec3 leftHinge=${kU(f.ElbowFold_L.o)};
   const vec3 leftKnee=${kU(f.KneeFold_L.o)};
   const vec3 waist=${kU(f.Pelvis.o)};
   #ifdef USE_SKINNING
     float clothWeight(float lo,float hi){
       vec4 keys=vec4(skinIndex);
       return dot(skinWeight,step(lo-.125,keys)*(1.-step(hi+.125,keys)));
     }
   #endif
   // Return a signed wave and the derivative of its narrower crest.
   vec2 foldPair(float a){
     float u=sin(a),v=cos(a);
     return vec2(u*(.81+.34*v),.81*v+.34*(v*v-u*u));
   }
   // Local ridge beside a valley. y is its first derivative in metres.
   // Neither the stitch placement nor the garment texture slides with time.
   vec2 gather42(float distanceToSeam,float span){
     float u=clamp(distanceToSeam/span,-4.,4.);
     float k=exp2(-1.44*u*u);
     return vec2(u*k,(1.-1.996*u*u)*k/span);
   }
   void windFold(vec3 restPoint,inout vec3 lift,inout vec3 grad){
     #ifdef USE_SKINNING
      float air=coatDrive.y;
      if(air<.0001)return;
      float armW=${v("UpperArm_L","ElbowFold_L")}+${v("UpperArm_R","ElbowFold_R")};
      float legW=${v("Thigh_L","KneeFold_L")}+${v("Thigh_R","KneeFold_R")};
      float bodyW=${v("Pelvis","Chest")};
      if(armW+legW+bodyW<.0001)return;
      float side=restPoint.x>0.?1.:-1.;
      vec4 articulation=side>0.?coatLeft:coatRight;
      vec3 signs=vec3(side,1.,1.);
      vec3 p=restPoint*signs;
      float time=coatDrive.x;
      float turn=coatDrive.z;
      float tuck=coatDrive.w;
      float pulse=.82+.12*sin(1.13*time+.48)+.06*sin(2.43*time);
      float flow=air*pulse;
      float slip=turn*side;
      float flap=sin(4.37*time+turn*.84)+.41*sin(8.47*time-.29);
      if(armW>.006){
        // Inner elbow compresses as it closes. The outside is drawn taut.
        vec3 s=armSpace*(p-leftHinge);
        float sleeve=smoothstep(-.241,-.173,s.y)*(1.-smoothstep(.212,.303,s.y));
        float flex=articulation.x;
        float joint=1.-smoothstep(.025,.17,abs(s.y));
        float embrace=smoothstep(-.052,.047,s.z);
        float outside=1.-smoothstep(-.042,.054,s.z);
        float cape=smoothstep(.06,.221,s.y);
        vec2 buckle=foldPair(118.*s.y+23.*s.x+12.*s.z+2.1*flex+side*.86);
        vec2 spiral=foldPair(76.*s.y-31.*s.x-17.*s.z+1.74*articulation.y+.62*side);
        vec2 gust=foldPair(58.*s.y+17.*s.x+31.*s.z-7.8*time+1.97*side+.32*sin(2.06*time));
        float jamp=.00268*joint*flex*(.22+.78*embrace);
        float samp=.00184*(.23+.77*articulation.y)*(.34+.66*cape);
        float gustamp=.00346*pulse*(.17+.83*outside)*(.26+.74*(1.-articulation.w*.61));
        float amp=air*sleeve*smoothstep(.03,.62,armW);
        vec3 radial=vec3(s.x,0.,s.z)/max(.04,length(s.xz));
        float value=jamp*buckle.x+samp*spiral.x+gustamp*gust.x;
        vec3 slope=jamp*buckle.y*vec3(23.,118.,12.)+samp*spiral.y*vec3(-31.,76.,-17.)+gustamp*gust.y*vec3(17.,58.,31.);
        // Three elastic, swept elbow folds close up and separate at the joint.
        float at42=s.y+.238*s.x-.144*s.z+.006*slip;
        float spread42=.053-.023*flex;
        vec2 tuck42=gather42(at42+spread42,.0136)+gather42(at42,.0148)*.77+gather42(at42-spread42,.012)*.69;
        float squeeze42=flex*joint*(.15+.85*embrace)*.0059;
        value+=tuck42.x*squeeze42;
        slope+=vec3(.238,1.,-.144)*tuck42.y*squeeze42;
        // Bias-cut outer sleeve under tension. Do not buckle at the pass slot.
        float protect42=1.-smoothstep(.06,.102,s.y)*smoothstep(.016,.052,s.x);
        float flutter42=.0034*outside*protect42*(1.-.62*articulation.w);
        vec2 seam42=gather42(s.y+.128-.3*s.x+.011*flap,.024);
        value+=seam42.x*flutter42;
        slope+=vec3(-.3,1.,0.)*seam42.y*flutter42;
        lift=signs*(transpose(armSpace)*radial)*(amp*value);
        grad=signs*(transpose(armSpace)*slope)*amp;
      }else if(legW>.006){
        // Back-of-knee gathering, with a much quieter leading surface.
        vec3 s=legSpace*(p-leftKnee);
        float flex=articulation.z;
        float sleeve=smoothstep(-.193,-.143,s.y)*(1.-smoothstep(.182,.285,s.y));
        float inside=1.-smoothstep(-.062,.045,s.z);
        vec2 tuckWave=foldPair(89.*s.y-19.*s.x+2.45*flex+.48*side+16.*s.z);
        vec2 liftWave=foldPair(55.*s.y+31.*s.x+19.*s.z-6.71*time+side);
        float amp=air*sleeve*smoothstep(.1,.6,legW);
        float jamp=.00269*flex*(.10+.90*inside)*(1.-smoothstep(.072,.179,abs(s.y)));
        float wamp=.00154*pulse*(.17+.54*inside+.29*smoothstep(-.02,.07,s.x));
        float span42=.059-.026*flex;
        vec2 crease42=gather42(s.y-span42+.36*s.x,.015)+gather42(s.y+span42-.27*s.x,.013);
        float pinch42=.00496*flex*inside;
        vec3 radial=vec3(s.x,0.,s.z)/max(.06,length(s.xz));
        lift=signs*(transpose(legSpace)*radial)*(amp*(jamp*tuckWave.x+wamp*liftWave.x+pinch42*crease42.x));
        grad=signs*(transpose(legSpace)*(jamp*tuckWave.y*vec3(-19.,89.,16.)+wamp*liftWave.y*vec3(31.,55.,19.)+vec3(0.,pinch42*crease42.y,0.)))*amp;
      }else if(bodyW>.4){
        // Left/right body panels join smoothly at the centre back. Protect the
        // zipper, lower binding tape, neck opening and the collar under the helmet.
        vec3 c=restPoint-waist;
        float width=sqrt(c.x*c.x+.000256);
        float polarity=c.x/width;
        float back=1.-smoothstep(-.108,.03,c.z);
        float height=smoothstep(-.058,.028,c.y)*(1.-smoothstep(.394,.513,c.y));
        float frontZip=mix(smoothstep(.018,.066,width),1.,back);
        float backPlane=1.-smoothstep(.371,.452,c.y);
        float seam=height*frontZip*mix(.89,backPlane,back);
        float waistZone=1.-smoothstep(.094,.262,abs(c.y-.098));
        float shoulder=smoothstep(.15,.387,c.y)*smoothstep(.05,.184,width);
        vec2 moving=foldPair(51.*c.y+19.*c.z+12.*c.x-6.1*time+.33*sin(2.23*time)+turn*.79);
        vec2 gathering=foldPair(89.*c.y-27.*width-15.*c.z+1.37*tuck+turn*1.14);
        vec2 tension=foldPair(44.*c.y-23.*width+29.*c.z+1.12*articulation.y+side*.39);
        float wamp=.00444*pulse*(.11+.89*back)*(.32+.68*waistZone);
        float gather=.00292*waistZone*(.22+.78*tuck)*(.56+.44*smoothstep(.024,.15,width));
        float shoulderAmp=.00294*shoulder*(.18+.82*articulation.y);
        vec3 radial=vec3(c.x,.017,c.z)/max(.12,length(vec3(c.x,.017,c.z)));
        lift=radial*(air*seam*(wamp*moving.x+gather*gathering.x+shoulderAmp*tension.x));
        grad=air*seam*(wamp*moving.y*vec3(12.,51.,19.)+gather*gathering.y*vec3(-27.*polarity,89.,-15.)+shoulderAmp*tension.y*vec3(-23.*polarity,44.,29.));
        // Wrinkles fan from the armhole towards the spine and fade at the
        // front zipper. All overlaid shell parts use this same continuous field.
        float waist42=(.097+.044*tuck)+.011*flap+.022*turn*c.x;
        float trail42=width-.095;
        float delta42=c.y-waist42;
        float weave42=sin(17.*c.x+6.*c.z-2.2*time);
        vec2 wave42=gather42(delta42-.42*trail42+.006*weave42,.020);
        vec2 wave43=gather42(delta42+.38*trail42-.072+.008*weave42,.016);
        float cross42=0.36*turn+.31*polarity;
        vec2 yoke42=gather42(c.y-.284+cross42*c.x-.013*weave42,.024);
        float release42=(1.-.42*tuck)*(.82+.18*cos(time*4.23));
        float flank42=1.-smoothstep(.152,.214,width);
        float hold42=.65*back+.35*(1.-smoothstep(.085,.124,width));
        float strength42=air*seam*flank42*hold42;
        vec3 pinch=vec3(.0072*(.5+.5*tuck),.00583,.0066*release42);
        lift+=radial*strength42*dot(pinch,vec3(wave42.x,wave43.x,yoke42.x));
        grad+=strength42*(pinch.x*wave42.y*vec3(-.42*polarity,1.,0.)+pinch.y*wave43.y*vec3(.38*polarity,1.,0.)+pinch.z*yoke42.y*vec3(cross42,1.,0.));
        // The loose hood catches slipstream. Motion tends to zero at the yoke.
        float hood=smoothstep(.395,.526,c.y)*(1.-smoothstep(-.138,-.094,c.z))*smoothstep(-.208,-.16,c.z+.07);
        float bias=19.*c.x+22.*c.y+16.*c.z;
        float ripple=bias-7.87*time+.4*sin(1.83*time);
        lift+=vec3(.00187*sin(ripple+.82),.00187*cos(ripple),-.00348*(.72+sin(ripple))) * hood*flow;
        grad+=vec3(19.,22.,16.)*.00348*cos(ripple)*hood*flow;
      }
      // Soft upper envelope for very bent poses. Leave rigid regions exact.
      lift*=inversesqrt(1.+5400.*dot(lift,lift));
      grad*=inversesqrt(1.+.65*dot(grad,grad));
     #endif
   }
 `}var D3={shirt:"shell",cotton:"shell",pants:"denim",trouser:"denim",lining:"tape",leather:"leather",rubber:"grip",polymer:"shellac",matte:"shellac",rim:"shellac",aluminium:"metal",accent:"metal",topsheet:"sheet",glass:"lens"},h3=new Set(["shirt","pants","cotton","trouser","lining","leather","rubber","aluminium","matte"]),E3=`
   float garmentHash(vec3 p) {
     p=fract(p*vec3(.1089,.1031,.0973));
     p+=dot(p,p.zxy+37.13);
     return fract((p.x+p.y)*p.z);
   }
   float clothNoise(vec3 p) {
      vec3 cell=floor(p);
      vec3 f=fract(p);
      f=f*f*(3.-2.*f);
      const vec3 dx=vec3(1.,0.,0.);
      const vec3 dy=vec3(0.,1.,0.);
      const vec3 dz=vec3(0.,0.,1.);
      return mix(
        mix(mix(garmentHash(cell),garmentHash(cell+dx),f.x),
            mix(garmentHash(cell+dy),garmentHash(cell+dx+dy),f.x),f.y),
        mix(mix(garmentHash(cell+dz),garmentHash(cell+dx+dz),f.x),
            mix(garmentHash(cell+dy+dz),garmentHash(cell+dx+dy+dz),f.x),f.y),f.z);
   }
   // Surface gradient from screen-space derivatives. Back-facing material
   // and glancing angles must not reverse or amplify a micro-height field.
   vec3 threadNormal(vec3 N,vec3 eye,float h,float limit){
      vec3 dx=dFdx(eye),dy=dFdy(eye);
      vec3 tx=cross(dy,N),ty=cross(N,dx);
      float determinant=dot(dx,tx);
      vec3 gradient=sign(determinant)*(tx*dFdx(h)+ty*dFdy(h))/max(1e-11,abs(determinant));
      float amount=min(1.,limit*inversesqrt(max(1e-10,dot(gradient,gradient))));
      return normalize(N-amount*gradient);
   }
`,BV=`
   varying vec3 garmentPoint;
   varying vec3 garmentFacing;
   varying vec2 garmentStress;
`,u3=`
   uniform vec4 coatExposure;
   uniform vec3 coatSun;
`,y3=`
   // Evaluate the true world-space ray for each point of the curved lens.
   // Longitude is periodic, including the gradients passed to mip selection.
   vec3 lensV=normalize(vViewPosition);
   vec3 lensR=inverseTransformDirection(reflect(-lensV,normal),viewMatrix);
   float lensFacing=clamp(dot(normal,lensV),0.,1.);
   float lensEdgeLift=pow(1.-lensFacing,2.);
   float lensSky=smoothstep(-.11,.49,lensR.y);
   float lensUp=clamp(lensR.y,0.,1.);
   float lensShadow=coatExposure.x;
   vec3 lensOrdinary=mix(vec3(.68,.769,.882),vec3(.038,.23,.605),sqrt(lensUp));
   vec3 lensWarm=mix(vec3(.842,.61,.405),vec3(.184,.327,.58),sqrt(lensUp));
   vec3 lensFallback=mix(lensOrdinary,lensWarm,coatExposure.y);
   lensFallback=mix(lensFallback,vec3(.585,.65,.731),lensShadow*.76);
   float lensLongitude=atan(-lensR.x,lensR.z)*.15915494309-coatFieldOffset.y+.5;
   vec2 lensProjection=vec2(lensLongitude,asin(clamp(lensR.y,-1.,1.))*.31830988618+.5);
   vec2 lensDx=dFdx(lensProjection),lensDy=dFdy(lensProjection);
   lensDx.x-=floor(lensDx.x+.5);
   lensDy.x-=floor(lensDy.x+.5);
   vec3 lensSurvey=textureGrad(coatField,lensProjection,lensDx,lensDy).rgb;
   vec3 lensReflection=mix(lensFallback,lensSurvey,coatFieldOffset.x);
   if(coatDetail>.5)lensReflection=textureCube(coatLocal,lensR).rgb;
   float lensBrightness=dot(lensReflection,vec3(.258,.626,.116));
   float lensRadiance=.034+1.38*pow(max(.001,lensBrightness),1.038);
   float lensEdgeColour=smoothstep(.013,.42,lensEdgeLift);
   // Mirror coating retains the amber shape of the jacket reference, with
   // clear highlights at grazing angles. No equirectangular photo is blended.
   vec3 lensHoney=mix(vec3(.965,.101,.002),vec3(1.31,.718,.041),.35*lensSky+.65*lensEdgeColour);
   vec3 lensTint=mix(lensHoney,diffuseColor.rgb,.22);
   float lensCut=1.-.31*smoothstep(.40,.97,-lensR.y);
   vec3 lensOptics=lensTint*lensRadiance*lensCut;
   float lensFres=.022+.69*pow(1.-lensFacing,3.);
   lensOptics=mix(lensOptics,lensReflection*vec3(.97,1.18,1.46),lensFres);
   float lensSunward=max(0.,dot(coatSun,lensR));
   float lensSolar=pow(lensSunward,512.)+.13*pow(lensSunward,83.);
   float lensLimb42=smoothstep(.21,.81,1.-lensFacing);
   float lensPolar42=smoothstep(-.46,.025,lensR.y)*(1.-.72*lensLimb42);
   lensOptics*=mix(vec3(.89,.83,.75),vec3(1.078,1.15,1.),lensPolar42);
   lensOptics=mix(lensOptics,lensReflection*vec3(.72,1.07,1.26),.21*lensLimb42);
   outgoingLight=lensOptics+vec3(1.,.861,.612)*lensSolar*(1.-.95*lensShadow)*.61;
`;function i3(w){let f=w==="shell"||w==="denim"||w==="tape",x=w==="grip"||w==="leather",v=w==="shellac"||w==="sheet"||w==="metal",U=w==="denim"?"1.14":w==="tape"?".71":"1.";return`
   // All frequencies are expressed in metres in the bind pose. The weave
   // fades with its projected footprint, independently of camera motion.
   vec3 clothPos=garmentPoint;
   vec3 smoothN=inverseTransformDirection(normal,viewMatrix);
   float sampleSize=max(length(dFdx(clothPos)),length(dFdy(clothPos)));
   float closeUp=(1.-smoothstep(.00038,.00122,sampleSize))*coatExposure.z;
   float midScale=(1.-smoothstep(.00132,.00465,sampleSize))*coatExposure.z;
   float panelScale=1.-smoothstep(.0048,.014,sampleSize);
   vec3 localN=garmentFacing;
   vec3 basis=abs(localN);
   float top=smoothstep(-.15,.88,smoothN.y);
   float frontal=smoothstep(.045,.122,clothPos.z);
   float glove=1.-smoothstep(.085,.142,length(vec3(abs(clothPos.x)-.497,clothPos.y+.100,clothPos.z-.04)));
   float softLayer=0.;
   float relief=0.;
   float modulation=0.;
   float polish=0.;
   float handGrain=0.;
   float smallGrain=0.;
   float coarse=clothNoise(clothPos*vec3(32.,27.,33.)+vec3(.1,.3,.4));
   float textured=clothNoise(clothPos*vec3(138.,158.,122.));
   const mat3 dustSpace=mat3(.36,-.8,.48,.48,.60,.64,-.80,0.,.60);
   float fleck=clothNoise(dustSpace*clothPos*vec3(391.,439.,377.));
   float cluster=clamp(.26*coarse+.51*textured+.23*fleck,0.,1.);
   ${f?`
     // Two intersecting yarn systems, with a coarser ripstop stripe. Blend
     // local directions on the sides so the grain does not swim over folds.
     softLayer=1.;
     vec2 face=vec2(clothPos.x+.231*clothPos.z,clothPos.y+.184*clothPos.z);
     vec2 side=vec2(clothPos.z-.137*clothPos.x,clothPos.y+.22*clothPos.x);
     vec2 warp=face*vec2(2562.,2268.)*${U};
     vec2 crosswise=side*vec2(2562.,2268.)*${U};
     float blend=clamp(smoothstep(.143,.861,basis.x),0.,1.);
     float woven=mix(sin(warp.x)*sin(warp.y),sin(crosswise.x)*sin(crosswise.y),blend);
     vec2 ribs=cos(face*vec2(841.,885.));
     vec2 reverseRibs=cos(side*vec2(841.,885.));
     float rip=mix(max(ribs.x,ribs.y),max(reverseRibs.x,reverseRibs.y),blend);
     float raised=smoothstep(.72,.992,rip)-.26;
     relief+=.000032*closeUp*woven+.000071*midScale*raised;
     relief+=.000114*(textured-.5)*midScale+.000167*panelScale*(coarse-.5);
     modulation+=.074*closeUp*woven+.034*midScale*raised+.076*midScale*(textured-.5)+.036*panelScale*(coarse-.5)-.037;
     roughnessFactor=clamp(roughnessFactor-.074+.061*midScale*(textured-.5)+.037*closeUp*woven,.56,.93);
   `:""}
   ${x?`
     // Fine pebbling on glove palms and reinforcements. Rubber and leather
     // have separate responses; retain the dark seams around finger panels.
     handGrain=mix(.23,.96,glove);
     float pore=smoothstep(.18,.75,fleck);
     float grain=(pore-.5)*closeUp*.58 + (textured-.5)*midScale;
     float fold=(coarse-.5)*panelScale;
     relief+=handGrain*(.000211*grain+.000146*fold);
     modulation+=handGrain*(.28*grain+.22*fold);
     roughnessFactor=clamp(roughnessFactor+.063+handGrain*(grain*.18+fold*.096),.41,.79);
     diffuseColor.rgb*=1.+glove*${w==="grip"?".088":".21"};
     ${w==="grip"?`
       // Alternating central zip teeth and woven tape, confined to the actual
       // front zipper. The centre and pocket sliders remain real geometry.
       float x=abs(clothPos.x);
       float board=frontal*(1.-smoothstep(.0082,.0103,x))*smoothstep(-.070,-.055,clothPos.y)*(1.-smoothstep(.481,.502,clothPos.y));
       float centre=(1.-smoothstep(.0017,.00365,x))*board;
       float track=smoothstep(.0044,.0055,x)*(1.-smoothstep(.0068,.0076,x))*board;
       float teeth=cos(clothPos.y*1286.+2.54*smoothstep(-.00065,.00065,clothPos.x));
       float zipper=centre*(.72+.28*midScale*teeth);
       float thread=track*midScale*smoothstep(-.23,.22,cos(clothPos.y*852.));
       relief+=.00027*centre*midScale*teeth+.000132*thread;
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.122,.153,.174),zipper*(.73+.25*teeth*midScale));
       diffuseColor.rgb+=vec3(.015,.018,.021)*thread;
       roughnessFactor=mix(roughnessFactor,.386,zipper);
       metalnessFactor=mix(metalnessFactor,.382,zipper);
     `:""}
   `:""}
   ${v?`
     float brushed=sin(700.*(clothPos.z+clothPos.y*.186)+1.16*coarse);
     smallGrain=.65*(textured-.5)*midScale+.27*(fleck-.5)*closeUp;
     polish=${w==="metal"?".78":w==="sheet"?".39":".54"};
     relief+=.000034*smallGrain+.000012*midScale*brushed;
     modulation+=.047*smallGrain+.014*midScale*brushed;
     roughnessFactor=clamp(roughnessFactor+.034+.079*smallGrain,.21,.65);
     ${w==="sheet"?`
       float weave=sin(671.*(clothPos.x+clothPos.z))*sin(724.*(clothPos.x-clothPos.z));
       modulation+=.083*midScale*weave;
       relief+=.000027*midScale*weave;
     `:""}
   `:""}
   ${f?cV:""}
   ${w==="tape"?zV:""}
   ${x?GV:""}
   ${v?XV:""}
   // Powder settles preferentially on upward-facing panels. Soft clusters
   // are tied to the garment so they neither crawl nor blink on replay.
   float lowSurface=1.-smoothstep(-.74,-.19,clothPos.y);
   float spray=coatExposure.w*lowSurface;
   float fineDust=smoothstep(.57,.8,cluster)*(.44+.56*closeUp);
   float pack=smoothstep(.418,.788,coarse)*smoothstep(.527,.80,textured);
   float accumulation=clamp(coatExposure.x*(.075+.925*top)+.034*spray*(.37+.63*top),0.,.92);
   float frosting=accumulation*panelScale*(.086*pack+.19*fineDust)*(.19+.81*midScale);
   float flakes=smoothstep(.59,.831,fleck)*smoothstep(.39,.67,textured);
   frosting+=accumulation*flakes*(.85*closeUp+.23*midScale);
   float plateEdge42=smoothstep(.24,.66,1.-abs(dot(normal,normalize(vViewPosition))));
   float ridgeDust42=smoothstep(.392,.75,coarse)*smoothstep(.49,.81,textured);
   float granular42=(.25+.75*smoothstep(.42,.84,fleck))*(.47+.53*plateEdge42);
   float rimIce42=coatExposure.x*panelScale*(.11+.89*top)*ridgeDust42*granular42;
   frosting+=rimIce42*.48;
   frosting*=1.-.49*(1.-smoothstep(.52,.765,coarse))*(1.-top);
   // Frost accent at boot cuffs and hardware, paint at the shell is intact.
   frosting+=panelScale*lowSurface*ridgeDust42*(.008+.055*spray)*(.31+.69*top)*(.35+.65*granular42);
   frosting=min(.85,frosting);
   relief+=frosting*.000312;
   normal=threadNormal(normal,-vViewPosition,relief,.145);
   diffuseColor.rgb*=max(.34,1.+modulation);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.842,.908,.962),min(.8,frosting));
   metalnessFactor*=1.-frosting;
   roughnessFactor=mix(roughnessFactor,.89,frosting);
 `}var W3=`
   float viewDot=clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
   float fres=pow(1.-viewDot,3.);
   float lightSide=smoothstep(-.32,.74,dot(smoothN,coatSun));
   vec3 diffuseTint=mix(vec3(.64,.745,.881),vec3(1.,.886,.718),lightSide);
   diffuseTint=mix(diffuseTint,vec3(1.,.613,.33),coatExposure.y*.44*lightSide);
   float edge=softLayer*.114+handGrain*.079+polish*.095;
   outgoingLight+=diffuseTint*edge*fres*(.6+.4*lightSide);
   outgoingLight+=diffuseTint*.09*lightSide*frosting;
   ${sV}
`;function pv(w,f,x){let v=x?.uniforms??{coatField:{value:null},coatLocal:{value:null},coatDetail:{value:0},coatFieldOffset:{value:new lw}},{uniforms:U,update:g}=jV(),V=rV(f),D="vec3("+f.rest.Pelvis.o.toArray().map(T=>T.toFixed(8)).join(",")+")";for(let[T,h]of Object.entries(w)){let y=D3[T];if(!y)continue;let u=h3.has(T),i=y==="lens",d=y==="shellac"||y==="metal"||y==="leather"||y==="grip",t=`uniform sampler2D coatField; uniform vec2 coatFieldOffset;
`;i&&(h.emissiveIntensity=0,h.envMapIntensity=0),(T==="shirt"||T==="pants")&&(h.bumpScale=38e-6),T==="polymer"&&(h.roughness=.354,h.metalness=.054),T==="leather"&&(h.roughness=.513),h.onBeforeCompile=F=>{Object.assign(F.uniforms,U),(i||d)&&Object.assign(F.uniforms,v);let E=F.vertexShader.replace("#include <common>",`#include <common>
`+(i?"":BV)+(u?V:"")).replace("#include <beginnormal_vertex>",`
          #include <beginnormal_vertex>
          ${i?"":"garmentPoint=position-"+D+"; garmentFacing=normal; garmentStress=vec2(0.);"}
          ${u?`vec3 garmentLift=vec3(0.),garmentSlope=vec3(0.);
          windFold(position,garmentLift,garmentSlope);
          garmentStress=vec2(clamp(length(garmentSlope)*2.16,0.,1.),dot(garmentLift,objectNormal));
          objectNormal=normalize(objectNormal-.94*(garmentSlope-objectNormal*dot(garmentSlope,objectNormal)));`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(u?"transformed+=garmentLift;":""));F.vertexShader=E,F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
`+u3+(i?`uniform sampler2D coatField; uniform vec2 coatFieldOffset; uniform samplerCube coatLocal; uniform float coatDetail;
`:BV+E3+(d?t:""))).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(i?"":i3(y))).replace("#include <opaque_fragment>",(i?y3:W3+(d?HV:""))+`
#include <opaque_fragment>`)},h.customProgramCacheKey=()=>"arc-garment-6.2-"+y+(u?"-moving":"-rigid"),h.needsUpdate=!0}return g}function AV(w,f,x,v){let U,g,V=new Bw,e="",D=!1,T={texels:0,captures:0,disposals:0,skips:0,lastHidden:0};function h(){v.coatLocal.value=null,v.coatDetail.value=0,U&&(U.dispose(),U=void 0,g=void 0,e="",T.disposals++)}function y(u){if(!u||D)return h(),!1;let i=Math.min(1024,w.capabilities.maxCubemapSize);if(i<512)return h(),!1;let d=x.byName.Head;if(d.updateWorldMatrix(!0,!1),V.set(0,.017,.147).applyMatrix4(d.matrixWorld),g&&U&&e===u&&g.position.distanceToSquared(V)<1e-12)return v.coatLocal.value=U.texture,v.coatDetail.value=1,T.skips++,!0;let t=w.getRenderTarget(),F=w.getActiveCubeFace(),E=w.getActiveMipmapLevel(),$=w.autoClear,C=w.xr.enabled,S=w.shadowMap.autoUpdate,c=w.shadowMap.needsUpdate,G=[];try{if(U||(U=new hv(i,{depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!0,minFilter:kw,magFilter:Hw}),U.texture.name="Visor · local environment",g=new Dv(.025,38500,U),T.texels=6*i*i),!g)return!1;f.traverseVisible(z=>{(z instanceof Lw||/^(AlpineHelmet|Balaclava|Hood|Strap|Goggles)/.test(z.name))&&G.push(z)});for(let z of G)z.visible=!1;return T.lastHidden=G.length,v.coatLocal.value=null,v.coatDetail.value=0,w.autoClear=!0,w.shadowMap.autoUpdate=!1,w.shadowMap.needsUpdate=!0,g.position.copy(V),g.update(w,f),e=u,T.captures++,v.coatLocal.value=U.texture,v.coatDetail.value=1,!0}catch(z){if(w.getContext().isContextLost())throw z;return D=!0,h(),console.warn("镜片近景已改用地形环视采样。"),!1}finally{for(let z of G)z.visible=!0;w.setRenderTarget(t,F,E),w.xr.enabled=C,w.shadowMap.autoUpdate=S,w.shadowMap.needsUpdate=S||c,w.autoClear=$}}return{activate:y,dispose:h,stats:T,get target(){return U}}}function Pv(w){let f=4063,x=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296,v=27600,U=new Float32Array(v*3),g=new Float32Array(v*4);for(let T=0;T<v;T++)U.set([x(),x(),x()],T*3),g.set([x(),x(),x(),x()],T*4);let V=new Xw;V.setAttribute("position",new Cw(U,3)),V.setAttribute("flake",new Cw(g,4));let e=new uw({transparent:!0,depthTest:!0,depthWrite:!1,uniforms:{seconds:{value:0},pixels:{value:940},wind:{value:1},intensity:{value:1},fog:{value:0}},vertexShader:`
   #include <common>
   #include <logdepthbuf_pars_vertex>
   attribute vec4 flake;
   uniform float seconds,pixels,wind,intensity,fog;
   varying float fade,curve,pointScale,brightness;
   void main(){
     float time=seconds;
     float theta=flake.x*6.283185;
     float span=flake.y<.19?11.8:flake.y<.66?28.:64.;
     float wave=.24*sin(time*.95+theta);
     float gust=1.14+wave;
     vec3 disp=vec3((.73+flake.w*.46)*time*wind+sin(time*1.9+theta)*.21,
       -time*(.68+1.47*flake.z)+.14*cos(time*1.67+theta),time*.22+sin(theta+time*.75)*.17);
     vec3 P=mod(position*span+disp-cameraPosition+span*.5,span)-span*.5;
     float radius=length(P);
     float size=(.0028+pow(flake.w,3.)*.0088)*mix(1.,2.2,step(28.1,span));
     vec3 eye=mat3(viewMatrix)*P;
     float depth=max(.1,-eye.z);
     pointScale=clamp(size*pixels/depth,1.,14.);
     float focus=1.-smoothstep(.1,2.85,radius);
     gl_PointSize=clamp(pointScale+focus*focus*15.,1.,29.);
     fade=(.57+.43*flake.y)*intensity*(1.-smoothstep(.34,.5,radius/span))*smoothstep(.21,1.28,radius);
     fade*=mix(1.,.29,focus);
     fade*=min(1.,size*pixels/depth*2.6);
     curve=theta+gust*3.;
     brightness=flake.w-.5;
     gl_Position=projectionMatrix*vec4(eye,1.);
     if(fade<.004||eye.z>-.12)gl_Position=vec4(2.,2.,2.,1.);
     #include <logdepthbuf_vertex>
   }`,fragmentShader:`
   #include <common>
   #include <logdepthbuf_pars_fragment>
   varying float fade,curve,pointScale,brightness;
   void main(){
      #include <logdepthbuf_fragment>
      vec2 uv=gl_PointCoord-.5;
      float c=cos(curve),s=sin(curve);
      uv=mat2(c,-s,s,c)*uv;
      float falloff=1.-smoothstep(.09,.49,length(uv*vec2(1.18,.84)));
      if(falloff<.01)discard;
      gl_FragColor=vec4(vec3(.994,.995,1.)+brightness*.185,falloff*fade);
   }`}),D=new Lw(V,e);return D.frustumCulled=!1,D.renderOrder=11,D.name="Wind • near / field / distant flurries",w.add(D),(T,h,y,u,i,d)=>{D.visible=d&&(u==="snow"||u==="mist"),D.visible&&(e.uniforms.seconds.value=T,e.uniforms.pixels.value=y/Math.tan(h.fov*Math.PI/360),e.uniforms.wind.value=u==="snow"?1.49:.66,e.uniforms.intensity.value=u==="snow"?.99:.64,V.setDrawRange(0,Math.min(v,Math.floor((u==="snow"?24800:5900)*(i===2?1.12:i===0?.59:1)))))}}function YV(w,f,x){if(f)return pv(w,f,x);let v={value:.06},U={value:W()};for(let[g,V]of Object.entries(w)){if(!["shirt","pants","cotton","trouser","leather","rubber","topsheet","polymer"].includes(g))continue;let e=["shirt","pants","cotton","trouser"].includes(g),D=g==="leather"||g==="rubber";V.onBeforeCompile=T=>{T.uniforms.freshSnow=v,T.uniforms.directionSun=U,T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
varying vec3 woven;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 woven=position;`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`
     #include <common>
     varying vec3 woven;
     uniform float freshSnow;
     uniform vec3 directionSun;
     float fibre(vec3 p){
       vec3 f=fract(p*vec3(.1031,.1030,.0973));
       f+=dot(f,f.yxz+33.33);
       return fract((f.x+f.y)*f.z);
     }
     float crystals(vec3 p){
        vec3 id=floor(p),d=fract(p);
        d=d*d*(3.-2.*d);
        vec3 x=vec3(1.,0.,0.),y=x.yxz,z=x.zyx;
        return mix(mix(mix(fibre(id),fibre(id+x),d.x),mix(fibre(id+y),fibre(id+x+y),d.x),d.y),
                   mix(mix(fibre(id+z),fibre(id+x+z),d.x),mix(fibre(id+y+z),fibre(id+x+y+z),d.x),d.y),d.z);
     }`).replace("#include <normal_fragment_maps>",`
     #include <normal_fragment_maps>
     vec3 posW=woven;
     vec3 outerN=inverseTransformDirection(normal,viewMatrix);
     float size=length(fwidth(posW));
     float grain=fibre(floor(posW*521.));
     float speckle=crystals(posW*414.+vec3(0.,0.,2.72));
     float patches=crystals(posW*37.);
     float visibility=1.-smoothstep(.0008,.0042,size);
     float frost=clamp(smoothstep(.58,.91,speckle)*smoothstep(.32,.84,patches)*(.31+.77*smoothstep(-.36,.66,outerN.y))*freshSnow,0.,1.);
     float warp=sin((woven.x+woven.z)*2859.+sin(woven.y*342.))*sin(woven.y*3371.);
     float dusting=(.16+.84*grain)*frost*(1.-smoothstep(.006,.016,size));
     float ripple=(grain-.5)*${e?".115":D?".138":".052"}+warp*${e?".054":".018"};
     diffuseColor.rgb*=1.+ripple*visibility;
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.94,.997),dusting*.94);
     roughnessFactor=clamp(roughnessFactor+visibility*ripple*.66+dusting*.1,.045,1.);
     `).replace("#include <opaque_fragment>",`
     float fres=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
     outgoingLight+=(vec3(.58,.73,.95)*.056+vec3(.95,.84,.67)*.134*smoothstep(.01,.58,dot(outerN,directionSun)))*fres*${e?".83":".62"};
     #include <opaque_fragment>`)},V.customProgramCacheKey=()=>"arc4finish-"+g,V.needsUpdate=!0}return(g,V)=>{v.value=g==="snow"?.72:g==="mist"?.36:.057,U.value.copy(V)}}function ZV(w,f){let x=w.material;x.uniforms.airTint||(x.uniforms.airTint={value:new Bw},x.uniforms.weatherTone={value:new Bw},x.fragmentShader=x.fragmentShader.replace("uniform vec3 sunDir;","uniform vec3 sunDir;uniform vec3 airTint,weatherTone;").replace("gl_FragColor=vec4(col,1.);",`
       col*=mix(vec3(1.),vec3(1.08,.914,.784),weatherTone.y);
       col=mix(col,airTint,1.-exp(-pow(dist*weatherTone.x,2.)));
       gl_FragColor=vec4(col,1.);`));let v=f.fogColor;x.uniforms.airTint.value.set((v>>16&255)/255,(v>>8&255)/255,(v&255)/255),x.uniforms.weatherTone.value.set(f.fogDensity,f.warmth,f.cover)}var F3=`
uniform sampler2D source;
uniform sampler2D depths;
uniform vec2 pixel;
uniform vec2 frame;
uniform vec3 solar;
uniform vec4 focus;
uniform vec4 curve;
uniform float scatter;
uniform float compensation;
uniform float contact;
uniform float farFocus;
uniform vec2 visor;
uniform vec4 rush;
uniform float detail;
uniform float portrait;
varying vec2 screen;
vec3 readAt(vec2 pos){return texture2D(source,pos).rgb;}
float metres(vec2 uv) {
  float z=texture2D(depths,uv).x;
  return focus.w>0.0?exp2(z*focus.w)-1.:focus.z/(1.-z*(1.-focus.z/(-focus.w)));
}
// Reconstruct view-space geometry from the same near-depth pass used for
// focal separation. Bent joints and the lower ski edge darken only neighbours
// that are close in 3D. A distant cliff cannot cast a screen-space halo.
vec3 backproject(vec2 uv,float d){
 return vec3((uv*2.-1.)*frame,-1.)*d;
}
float localShade(vec2 uv,float d) {
 vec2 texel=1./vec2(textureSize(depths,0));
 vec3 origin=backproject(uv,d);
 vec2 px=vec2(texel.x,0.),py=vec2(0.,texel.y);
 vec3 left=origin-backproject(uv-px,metres(uv-px));
 vec3 right=backproject(uv+px,metres(uv+px))-origin;
 vec3 below=origin-backproject(uv-py,metres(uv-py));
 vec3 above=backproject(uv+py,metres(uv+py))-origin;
 vec3 norm=normalize(cross(abs(left.z)<abs(right.z)?left:right,
                           abs(below.z)<abs(above.z)?below:above)+vec3(0.,0.,1.e-12));
 vec2 radius=vec2(.083)/(max(.41,d)*frame);
 float darkness=0.;
 for(int i=0;i<12;i++){
   float theta=float(i)*2.39996323;
   vec2 at=uv+vec2(cos(theta),sin(theta))*radius*(.12+.078*float(i));
   vec3 diff=backproject(at,metres(at))-origin;
   float span=length(diff);
   float cosine=dot(norm,diff)/max(span,.0001);
   float obstruction=max(0.,cosine-.17);
   darkness+=obstruction*(1.-smoothstep(.071,.235,span))*smoothstep(.002,.012,span);
 }
 return min(.285,darkness*.109)*smoothstep(.1,.38,d)*(1.-smoothstep(.60,.94,d/farFocus));
}
float dropHash(vec2 p){
 vec3 z=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 z+=dot(z,z.yzx+33.33);
 return fract((z.x+z.y)*z.z);
}
// Water on the peripheral part of the lens. Source remains untouched at
// the visual axis and droplets never share a world-space coordinate.
vec3 wetEdge(vec2 uv,vec2 q,vec3 color) {
 vec2 st=q*vec2(7.7*frame.x/frame.y,7.7);
 vec2 id=floor(st),p=fract(st);
 float seed=dropHash(id);
 float tick=visor.x*.28+seed*2.91;
 float age=fract(tick);
 float mask=smoothstep(.65,1.11,length(q))*smoothstep(.04,.17,age)*(1.-smoothstep(.62,1.,age));
 mask*=smoothstep(.44,.89,seed);
 vec2 offset=vec2(.19+.59*dropHash(id+floor(tick)*7.),.78-.28*dropHash(id.yx+15.)-.34*age*age);
 vec2 d=(p-offset)*vec2(1.,1.-.25*age);
 float r=.078+.133*dropHash(id+17.);
 float z=length(d)/r;
 float sc=mask*(1.-smoothstep(.52,1.32,z));
 if(sc>.001){
  vec3 behind=readAt(uv-d*vec2(.064,.077)*(.8-z*.41));
  float reflection=pow(max(.0,dot(vec2(-.653,.757),d/r)),2.)*(1.-smoothstep(.55,.96,z));
  color=mix(color,behind*(.99-.18*smoothstep(.52,.93,z))+vec3(.22,.31,.42)*reflection,sc*.78);
 }
 return color;
}
void main(){
  vec2 q=screen*2.-1.;
  float gain=1.+curve.x*(tanh((q.y-curve.y)*curve.z)+.58);
  q.x*=gain;
  vec2 uv=.5+.5*q*vec2(curve.w,1.);
  vec2 dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);
  vec3 c=readAt(uv),n=readAt(uv+dy),s=readAt(uv-dy),w=readAt(uv-dx),e=readAt(uv+dx);
  vec3 mean=(n+s+w+e)*.25;
  float contrast=abs(luminance(n-s))+abs(luminance(e-w));
  vec3 local=c-mean;
  float edge=smoothstep(.103,.425,contrast);
  vec3 tangent=abs(luminance(n-s))>abs(luminance(e-w))?(w+e)*.5:(n+s)*.5;
  vec3 sharpened=c+local*(detail*(1.-edge*.81));
  vec3 color=mix(sharpened,tangent,edge*.075*smoothstep(.0,.15,detail));
  if (focus.x>0.) {
    float dist=metres(uv);
    float blur=smoothstep(1.42,3.55,dist/focus.x);
    if(blur>.01 && focus.y>.001) {
      float r=focus.y*blur;
      if(portrait>.5){
        // Quasi-uniform disc in view pixels. Reject samples from the
        // in-focus subject, so gloves, skis and seams keep their true edges.
        vec3 sum=c*c;float denom=1.;
        vec2 stepper=vec2(1.,0.);
        const mat2 rotateBy=mat2(-.737368878,.675490294,-.675490294,-.737368878);
        for(int j=0;j<21;j++){
          stepper=rotateBy*stepper;
          vec2 loc=uv+pixel*stepper*sqrt((float(j)+.65)/21.)*r*1.52;
          float wgt=smoothstep(focus.x*1.18,focus.x*1.78,metres(loc));
          vec3 val=readAt(loc);sum+=val*val*wgt;
          denom+=wgt;
        }
        color=mix(color,sqrt(sum/denom),.97*smoothstep(0.,.56,blur));
      }else{
      vec3 avg=c; float count=1.;
      for(int i=0;i<8;i++) {
        float theta=float(i)*.78539816;
        vec2 sampleAt=uv+pixel*vec2(cos(theta),sin(theta))*r*(i%2==0?.86:1.12);
        float weight=smoothstep(focus.x*1.15,focus.x*1.83,metres(sampleAt));
        avg+=readAt(sampleAt)*weight;
        count+=weight;
      }
      color=mix(color,avg/count,blur*.44);
      }
    }
  }
  if(contact>.001&&focus.x>0.) {
    float d=metres(uv);
    if(d<farFocus*.93){
      float ambient=localShade(uv,d)*contact;
      color*=1.-ambient*vec3(1.04,.99,.89);
    }
  }
  // Finite, centre-preserving peripheral exposure. Only live training uses
  // this short shutter. Slow motion, stopped frames and photos stay crisp.
  if(rush.x>.001){
   float speed=rush.x;
   vec2 motion=screen-vec2(.50+.057*rush.y,.624);
   float fringe=smoothstep(.088,.419,dot(motion,motion));
   float low=1.-smoothstep(.04,.47,screen.y);
   float lift=fringe*low*speed;
   vec2 delta=motion*(.0083*lift);
   if(lift>.008){
      vec3 fwd=readAt(uv+delta*.59)+readAt(uv+delta);
      vec3 bwd=readAt(uv-delta*.59)+readAt(uv-delta);
      color=mix(color,.25*(fwd+bwd),lift*.59);
   }
   if(rush.w>.5){
     float rim=dot(q,q);
     float lens=smoothstep(.74,1.93,rim);
     color*=vec3(1.016,1.002,.984);
     color*=1.-.128*lens;
     color+=vec3(.027,.016,.002)*smoothstep(.6,1.,screen.y)*lens;
   }
  }
  if(visor.y>.5)color=wetEdge(uv,q,color);
  if(scatter>0.) {
    vec3 ray=normalize(vec3(q*frame,-1.));
    float axis=max(0.,dot(ray,solar));
    float gate=smoothstep(.61,.97,axis)*scatter;
    if(gate>.0001){
      vec2 a=(dx+dy)*4.7,b=(dx-dy)*4.7;
      vec3 lobe=.25*(readAt(uv+a)+readAt(uv-a)+readAt(uv+b)+readAt(uv-b));
      float highlight=smoothstep(.76,.98,luminance(lobe));
      color+=gate*(.105*highlight*max(vec3(0.),lobe-color)+vec3(1.,.899,.693)*(.030*pow(axis,17.)));
    }
  }
  if(abs(compensation)>.001){
    // Approximate relative exposure on an sRGB frame. A soft shoulder protects
    // fine variations in bright snow without blowing out the ice crystals.
    vec3 original=clamp(color,0.,1.);
    float gainEV=exp2(compensation*.50);
    color=compensation<0.?original*gainEV:1.-pow(1.-original,vec3(gainEV));
  }
  if(portrait>.5){
     float l=luminance(color);
     vec3 c1=color+vec3(.038,.022,.014)*(1.-smoothstep(.35,.95,l));
     vec3 c2=c1*(1.+.055*(1.-c1)*(2.*c1-1.));
     float rim=smoothstep(.21,1.99,dot(q,q));
     color=c2*(1.-.064*rim);
  }
  gl_FragColor=vec4(clamp(color,0.,1.),1.);
}
`;function JV(w){let f=new _w,x=new Hx(-1,1,1,-1,0,1),v=new Rf,U=new lw,g={value:null},V={value:null},e=new lw,D=new lw,T=new qw,h=new qw,y=new Bw,u=new qw,i={value:0},d={value:0},t={value:1},F=new lw,E={value:0},$={value:0},C={value:.26},S=new uw({uniforms:{source:g,depths:V,pixel:{value:e},frame:{value:D},curve:{value:T},focus:{value:h},solar:{value:y},rush:{value:u},scatter:$,detail:C,portrait:i,compensation:E,contact:d,farFocus:t,visor:{value:F}},vertexShader:`
      varying vec2 screen;
      void main() {
        screen=position.xy*.5+.5;
        gl_Position=vec4(position.xy,0.,1.);
      }`,fragmentShader:F3,depthTest:!1,depthWrite:!1,toneMapped:!1}),c=new Xw;c.setAttribute("position",new Yw([-1,-1,0,3,-1,0,-1,3,0],3));let G=new gw(c,S);G.frustumCulled=!1,f.add(G);let z,X,I=new zg({colorWrite:!1,depthWrite:!0,depthTest:!0});function H(A,j,Y){let{view:R}=Y;if(Y.enabled===!1||R==="map"||w.getRenderTarget()!==null||w.xr.isPresenting||w.getScissorTest()){T.x=0,w.render(A,j);return}w.getDrawingBufferSize(U);let Q=U.x,b=U.y;if(Q<2||b<2)return;e.set(1/Q,1/b),j.updateMatrixWorld(),D.set(1/j.projectionMatrix.elements[0],1/j.projectionMatrix.elements[5]);let q=jf.clamp(j.matrixWorld.elements[9],0,1),Z=q/Math.max(.25,Math.sqrt(1-q*q)),a=jf.smoothstep(j.fov,70,107),m=1-jf.smoothstep(q,.69,.92),l=R==="eyes"?Math.min(.142,Z*D.y*.174)*a*m*jf.clamp(Y.correction??1,0,1):0;T.set(l,Math.min(.51,Z/D.y*.84),3.08,1/(1+1.58*l));let O=j;l>1e-4&&(v.copy(j,!1),j.matrixWorld.decompose(v.position,v.quaternion,v.scale),v.projectionMatrix.elements[0]*=T.w,v.projectionMatrixInverse.copy(v.projectionMatrix).invert(),v.updateMatrixWorld(!0),O=v),E.value=Y.exposure??0,C.value=Y.detail??.338,d.value=jf.clamp(Y.contact??0,0,1.45),F.set(Y.clock??0,R==="eyes"&&Y.weather==="snow"&&Y.clock!=null?1:0);let _=Y.motion;if(_&&(R==="eyes"||R==="edge"||R==="tail"||R==="film")){let M=jf.smoothstep(_[0],3.3,13.65);u.set(M*(R==="eyes"?1:.37)*(1-.29*_[2]),_[1],_[2],R==="eyes"?1:0)}else u.set(0,0,0,0);if($.value=0,Y.sun){y.copy(Y.sun).transformDirection(j.matrixWorldInverse);let M=Y.weather==="snow"||Y.weather==="mist"?0:1;$.value=M*(Y.scattering??1)}i.value=Y.portrait?1:0;let fw=Y.portrait||R==="film"||R==="edge"?jf.clamp(Y.defocus??1,0,Y.portrait?3:1.3):0;if((!z||z.image.width!==Q||z.image.height!==b)&&(z?.dispose(),z=new $g(Q,b),z.minFilter=z.magFilter=Hw),w.render(A,O),w.copyFramebufferToTexture(z),g.value=z,(fw>0||d.value>0)&&Y.focusDistance&&Number.isFinite(Y.focusDistance)&&Y.focusDistance>0){let M=Math.ceil(Q*.625),hw=Math.ceil(b*.625);X||(X=new Wx(M,hw,{depthBuffer:!0,depthTexture:new dg(M,hw,hg)})),X.setSize(M,hw),v.copy(j,!1),j.matrixWorld.decompose(v.position,v.quaternion,v.scale),v.far=Math.min(j.far,Math.max(12,Y.focusDistance*4.2)),v.updateProjectionMatrix(),v.updateMatrixWorld(!0);let vw=[];Y.depthOmit?.visible&&vw.push(Y.depthOmit),d.value>0&&A.traverseVisible(xw=>{let Vw=xw;Vw.isMesh&&Vw.material instanceof yg&&(!Vw.material.depthWrite||Vw.material.transparent)&&vw.push(Vw),xw.isPoints&&vw.push(xw)});for(let xw of vw)xw.visible=!1;let P=A.overrideMaterial,K=w.shadowMap.autoUpdate;try{A.overrideMaterial=I,w.shadowMap.autoUpdate=!1,w.setRenderTarget(X),w.render(A,v)}finally{w.setRenderTarget(null),w.shadowMap.autoUpdate=K,A.overrideMaterial=P;for(let xw of vw)xw.visible=!0}V.value=X.depthTexture,t.value=v.far,h.set(Y.focusDistance,Math.min(3,b/735)*fw,j.near,w.capabilities.logarithmicDepthBuffer?Math.log2(1+v.far):-v.far)}else V.value=z,h.x=0;w.render(f,x)}function s(A,j,Y){let R=w.info.autoReset;R&&(w.info.reset(),w.info.autoReset=!1);try{H(A,j,Y)}finally{w.info.autoReset=R}}let r=(A,j)=>.5+(A-.5)/(1+T.x*(Math.tanh((1-j*2-T.y)*T.z)+.58));function B(){z?.dispose(),X?.dispose(),c.dispose(),S.dispose(),I.dispose()}return{render:s,projectU:r,dispose:B}}function bV(w){return w.legs[0].sole.clone().lerp(w.legs[1].sole,.5)}function $3(w,f,x,v,U){let g=x.clone().multiply(n(0,U)),V=bV(w).applyMatrix4(f);return{origin:V.clone().sub(bV(v).applyQuaternion(g)),rotation:g,anchor:V}}var d3=`
#include <common>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
uniform mat4 currentPose[BONE_COUNT];
uniform float currentFlex;
uniform float isSki;
varying float departure,albedo;
varying vec3 viewNormal,eye;
void main(){
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  #include <project_vertex>
  vec3 live=position;
  #ifdef USE_MORPHTARGETS
    live+=getMorph(gl_VertexID,0,0).xyz*currentFlex;
  #endif
  vec4 bind=bindMatrix*vec4(live,1.);
  vec4 matched=currentPose[int(skinIndex.x)]*bind*skinWeight.x;
  if(skinWeight.y>0.)matched+=currentPose[int(skinIndex.y)]*bind*skinWeight.y;
  if(skinWeight.z>0.)matched+=currentPose[int(skinIndex.z)]*bind*skinWeight.z;
  if(skinWeight.w>0.)matched+=currentPose[int(skinIndex.w)]*bind*skinWeight.w;
  vec3 delta=skinned.xyz-matched.xyz;
  float moved=length(delta);
  departure=mix(smoothstep(.0018,.049,moved),smoothstep(.0009,.026,moved),isSki);
  viewNormal=transformedNormal;
  eye=-mvPosition.xyz;
  albedo=dot(color,vec3(.37,.52,.11));
}`,C3=`
uniform float zeroDepth;
varying float departure,albedo;
varying vec3 viewNormal,eye;
void main(){
  vec3 n=normalize(viewNormal);
  if(!gl_FrontFacing)n=-n;
  vec3 viewDir=normalize(eye);
  vec3 key=vec3(-.431,.715,.55);
  float rim=1.-clamp(dot(n,viewDir),.0,1.);
  float light=smoothstep(-.13,.9,dot(n,key));
  float sheen=pow(max(0.,dot(n,normalize(key+viewDir))),22.);
  float shade=clamp(.015+.42*light+.20*rim*rim+.27*sqrt(max(.0,albedo))+.18*sheen,0.,1.);
  // Linear depth relative to the soles covers a 4.8 metre span.
  gl_FragColor=vec4(shade,departure,clamp(.5+(eye.z-zeroDepth)/4.8,0.,1.),1.);
}`,t3=`
varying vec2 st;
void main(){
  gl_Position=vec4(position.xy,0.,1.);
  st=position.xy*.5+.5;
}`,S3=`
varying vec2 st;
uniform sampler2D silhouette;
uniform sampler2D surface;
uniform vec2 radius;
uniform float visor[65];
uniform float strength;
uniform bool eyes;
void main(){
  vec2 p=st;
  if(eyes){
    float row=min(st.y*64.,63.999);
    int j=int(row);
    float warp=mix(visor[j],visor[j+1],fract(row));
    p.x=.5+(p.x-.5)*warp;
  }
  vec4 c=texture2D(surface,p);
  vec2 x=vec2(radius.x,0.),y=vec2(0.,radius.y);
  vec4 l=texture2D(surface,p-x),r=texture2D(surface,p+x);
  vec4 b=texture2D(surface,p-y),t=texture2D(surface,p+y);
  vec4 motion=vec4(l.g,r.g,b.g,t.g);
  float next=max(max(l.g,r.g),max(b.g,t.g));
  float change=max(c.g,next);
  if(change<.003)discard;
  vec4 coverage=vec4(l.a,r.a,b.a,t.a);
  float nearMask=dot(coverage,vec4(.25));
  float motionHere=max(c.g,dot(motion,vec4(.25)));
  float occupied=texture2D(silhouette,p).r;
  // A narrow dark under-edge on snow and a brighter rim in the forest.
  // Where both skiers cover a pixel the reference fill is attenuated.
  float outer=min(1.,.72*next+dot(motion,vec4(.30)))*(1.-c.a);
  float inner=c.a*(1.-min(min(l.a,r.a),min(b.a,t.a)));
  float mask=clamp(.86*c.a+.14*nearMask,0.,1.);
  // The field is filtered against transparent black. Unweight edge
  // samples before estimating depth breaks at a crossed arm or boot.
  vec4 dz=abs(vec4(l.b,r.b,b.b,t.b)-coverage*c.b/max(.01,c.a));
  float fold=smoothstep(.012,.044,max(max(dz.x,dz.y),max(dz.z,dz.w)));
  float outline=clamp(max(inner,.86*fold*c.a),0.,1.);
  float light=smoothstep(.095,.805,c.r/max(.01,c.a));
  vec3 tint=mix(vec3(.008,.165,.422),vec3(.16,.904,.983),light);
  tint=mix(tint,vec3(.416,.986,1.),outline);
  vec3 ink=mix(tint,vec3(.008,.167,.278),outer);
  float density=mix(.67,.15,occupied)+outline*mix(.3,.54,occupied);
  float opacity=max(mask*density*motionHere,outer*mix(.83,.395,occupied));
  gl_FragColor=vec4(ink,clamp(opacity*strength,0.,.94));
}`;function nV(w,f,x){let v=new uv(w.geometry,f);return v.name=w.name,v.bind(x,w.bindMatrix),v.frustumCulled=!1,v}function QV(w,f){let x=new jx,v=new _w,U=new _w,g=new _w;v.name="Ski comparison · reference",U.name="Ski comparison · primary coverage",g.name="Ski comparison · overlay",v.add(x.root);let V=new Rf,e=new Hx(-1,1,1,-1,0,1),D={value:new Float32Array(16*x.bones.length)},T={value:0};function h(j){return new uw({defines:{BONE_COUNT:x.bones.length},uniforms:{currentPose:D,zeroDepth:T,currentFlex:{value:0},isSki:{value:j}},vertexShader:d3,fragmentShader:C3,vertexColors:!0,side:rw,blending:eU,toneMapped:!1})}let y=h(0),u=h(1),i=h(1),d=new Wf({color:16777215,side:rw,depthTest:!1,depthWrite:!1,blending:eU,toneMapped:!1}),t=f.meshes.map(j=>{let Y=j.name.startsWith("Board_"),R=Y?j.name.startsWith("Board_L")?u:i:y,Q=nV(j,R,x.skeleton),b=nV(j,d,f.rig.skeleton);return x.root.add(Q),U.add(b),{source:j,ref:Q,mask:b,material:R,board:Y,lower:Y||j.name.startsWith("Boot_")}}),F=t.map(j=>j.ref),E=F.filter(j=>j.morphTargetInfluences?.length),$={root:x.root,rig:x,meshes:F,skis:E,gear:[],m:f.m,update(j){x.set(j);for(let Y of F)Y.visible=!0;for(let Y of E){let R=j.legs[Y.name.includes("_L")?1:0];Y.morphTargetInfluences[0]=Math.abs(Math.tan(R.edge))/Math.tan(Bf)}}},C=new Wx(1,1,{depthBuffer:!0,stencilBuffer:!1}),S=new Wx(1,1,{format:yx,depthBuffer:!1,stencilBuffer:!1});C.texture.name="Ski comparison · surface data",S.texture.name="Ski comparison · silhouette";let c=new Float32Array(65),G={radius:{value:new lw},strength:{value:0},eyes:{value:!1},surface:{value:C.texture},silhouette:{value:S.texture},visor:{value:c}},z=new uw({uniforms:G,vertexShader:t3,fragmentShader:S3,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),X=new Xw;X.setAttribute("position",new Yw([-1,-1,0,3,-1,0,-1,3,0],3));let I=new gw(X,z);I.frustumCulled=!1,g.add(I);let H=new Qf,s=new lw,r=!1;function B(j,Y,R,Q,b,q){if(r||!(j.strength>0))return;let Z=j.run.sim.pose(j.state),{origin:a,rotation:m,anchor:l}=$3(Y,f.root.matrixWorld,R,Z,j.state.yaw);x.root.position.copy(a),x.root.quaternion.copy(m),Cx($,Z);let O=D.value.length;D.value.set(f.rig.skeleton.boneMatrices.subarray(0,O));let _=x.skeleton.boneMatrices,fw=!1;for(let iw=0;iw<O;iw++)if(Math.abs(_[iw]-D.value[iw])>1e-5){fw=!0;break}if(!fw)return;for(let{source:iw,ref:p,mask:Ew,material:tw,board:dw,lower:jw}of t)if(p.visible=p.visible&&(!b||jw),Ew.visible=iw.visible&&iw.material.colorWrite,dw&&iw.morphTargetInfluences){let bw=iw.morphTargetInfluences[0];Ew.morphTargetInfluences[0]=bw,tw.uniforms.currentFlex.value=bw}w.getDrawingBufferSize(s);let M=s.x,hw=s.y,vw=Math.max(1,Math.min(2,Math.sqrt(4e6/(M*hw)),w.capabilities.maxTextureSize/Math.max(M,hw)));if(C.setSize(Math.round(M*vw),Math.round(hw*vw)),S.setSize(M,hw),V.copy(Q,!1),b){let iw=2*(q(1,0)-.5);V.projectionMatrix.elements[0]*=iw,V.projectionMatrixInverse.copy(V.projectionMatrix).invert();for(let p=0;p<=64;p++)c[p]=iw/(2*(q(1,1-p/64)-.5))}T.value=-l.applyMatrix4(V.matrixWorldInverse).z;let P=J(hw/535,1.15,4);G.radius.value.set(P/M,P/hw),G.strength.value=J(j.strength),G.eyes.value=b;let K=w.getRenderTarget(),xw=w.getActiveCubeFace(),Vw=w.getActiveMipmapLevel(),Uw=w.autoClear,ew=w.info.autoReset,Dw=w.getClearAlpha(),Ww=w.shadowMap.autoUpdate,cw=w.shadowMap.needsUpdate;w.getClearColor(H);try{w.info.autoReset=!1,w.shadowMap.autoUpdate=w.shadowMap.needsUpdate=!1,w.setClearColor(0,0),w.autoClear=!0,w.setRenderTarget(S),w.render(U,V),w.setRenderTarget(C),w.render(v,V),w.setRenderTarget(K,xw,Vw),w.autoClear=!1,w.render(g,e)}finally{w.setRenderTarget(K,xw,Vw),w.setClearColor(H,Dw),w.autoClear=Uw,w.shadowMap.autoUpdate=Ww,w.shadowMap.needsUpdate=cw,w.info.autoReset=ew}}function A(){if(!r){r=!0,x.skeleton.dispose(),C.dispose(),S.dispose(),X.dispose();for(let j of[d,y,u,i,z])j.dispose();x.root.clear(),U.clear(),v.clear(),g.clear()}}return{draw:B,dispose:A}}async function o4(w,f=x=>{}){f("载入雪道与光照");let x=new _w,v=new Fw,U=new Fw;x.add(v,U);let g=new Rf(39,1,.028,39e3),V=new Wv({canvas:w,antialias:!0,alpha:!1,preserveDrawingBuffer:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});V.shadowMap.enabled=!0,V.shadowMap.type=Uv,V.outputColorSpace=wx;let[e,D,T]=await Promise.all([Je(x,v),Gv(!0),qe(v,V,Tf)]);f("雪板上雪");let h=Ov(v,D),y=Xv(x,D),{key:u,sky:i,edge:d}=y,t=new Ev(10270418,8e-5);x.fog=t,Object.assign(u.shadow.camera,{near:1,far:27,left:-3.05,right:3.05,top:3.07,bottom:-3.07}),u.shadow.camera.updateProjectionMatrix(),u.shadow.normalBias=.0014,u.shadow.bias=-112e-6;let F=new Map;for(let R of h.meshes){if(!/^(AlpineHelmet|Balaclava|Hood|Strap|Goggles|HardShell)/.test(R.name))continue;let Q=R.material,b=new Wf({colorWrite:!1,depthWrite:!1,depthTest:!1});F.set(R,{original:Q,blank:b})}let E={coatLocal:{value:null},coatField:{value:null},coatDetail:{value:0},coatFieldOffset:{value:new lw}},$=pv(h.m,h.rig,{uniforms:E}),C=AV(V,x,h.rig,E),S=Pv(U),c=WV(v),G=JV(V),z,X,I,H="",s=!1,r=R=>{let Q=w.clientWidth||1,b=w.clientHeight||1,q=[1.05,1.65,3][R.quality],Z=[128e4,285e4,3840*2160][R.quality],a=Math.min(R.maxRatio??3,q,Math.sqrt(Z/(Q*b)),V.capabilities.maxTextureSize/Math.max(Q,b)),m=R.size?.width??Math.max(1,Math.round(Q*a)),l=R.size?.height??Math.max(1,Math.round(b*a));return(w.width!==m||w.height!==l)&&V.setSize(m,l,!1),g.aspect=R.size?m/l:Q/b,{width:m,height:l}};function B(R,Q,b){let{state:q,quality:Z,camera:a,weather:m,run:l}=R,O=[m,l.sim.slopeDeg,l.id,q.t,l.key,R.plume,R.trail].join("/");if(R.details!==!1&&Z===2&&a.view==="lens"&&(!R.passing||R.size)){C.activate(O);return}if(C.activate(""),!b||Z===0||R.details===!1){E.coatLocal.value=null,E.coatDetail.value=0;return}X||(X=new hv(192,{generateMipmaps:!0,minFilter:kw,magFilter:Hw,stencilBuffer:!1}),I=new Dv(.052,39e3,X));let _=Math.floor(q.t/1.35),fw=!!R.passing&&!R.size,M=fw?[l.key,m,Z,R.terrainQuality,_,l.sim.slopeDeg,"preview"].join("/"):[O,Z,R.details,"exact"].join("/");if(H!==M){let hw=V.getRenderTarget(),vw=V.shadowMap.autoUpdate,P=V.shadowMap.needsUpdate,K=c.pts.visible;try{let xw=fw?l.at(_*1.35):q,Vw=W(xw.x,1.446,xw.z).applyQuaternion(v.quaternion);I.position.copy(fw&&Number.isFinite(Vw.y)?Vw:Q),V.shadowMap.autoUpdate=!1,V.shadowMap.needsUpdate=!fw,h.root.visible=!1,U.visible=!1,c.pts.visible=!1,I.update(V,x),H=M}finally{V.setRenderTarget(hw),V.shadowMap.autoUpdate=vw,V.shadowMap.needsUpdate=P||!fw,h.root.visible=!0,U.visible=!0,c.pts.visible=K}}E.coatLocal.value=X.texture,E.coatDetail.value=1}function A(R){if(s)throw Error("雪场已释放");let{run:Q,state:b,camera:q,weather:Z,quality:a}=R,{width:m,height:l}=r(R),{t:O}=b,_=Q.sim.slopeDeg*k/180;v.rotation.x=_;let fw=e.update(O,Z,R.passing?R.terrainQuality??a:a);t.color.setHex(fw.fogColor),t.density=fw.fogDensity;let M=Q.sim.pose(b);h.root.position.set(b.x,0,b.z),h.root.quaternion.copy(n(0,b.yaw)),Cx(h,M);let hw=q.view==="eyes";for(let[Dw,Ww]of F)Dw.material=hw?Ww.blank:Ww.original;let vw=Mg(g,q,Q,b,M);if(R.shutter){let Dw=g.view;if(Dw?.enabled){let{fullWidth:Ww,fullHeight:cw,offsetX:iw,offsetY:p,width:Ew,height:tw}=Dw;g.setViewOffset(Ww,cw,iw+R.shutter.dx*Ew/m,p+R.shutter.dy*tw/l,Ew,tw)}else g.setViewOffset(m,l,R.shutter.dx,R.shutter.dy,m,l)}let P=vw.root.clone().addScaledVector(vw.floorUp,.552);u.position.copy(P).addScaledVector(Tf,12.4),u.target.position.copy(P),u.intensity=2.23*fw.keyScale,u.color.setHex(fw.keyColor),i.intensity=1.55*fw.skyScale,i.color.setHex(fw.skyColor),i.groundColor.setHex(Z==="gold"?14867701:12901626),d.position.set(-6.55,3.51,5.2),d.intensity=.468+.13*fw.warmth,x.environmentIntensity=.415,T.update(Q,b,M,fw.cover,a,R.trail!==!1,R.details!==!1);let K=l*.5/Math.tan(g.fov*k/360);c.update(Q,b,K,a,fw.warmth,R.plume!==!1&&q.view!=="lens"),S(O,g,l,Z,a,!0);let xw=g.position.distanceTo(vw.focus),Vw=vw.convert(M.head),Uw=g.position.clone().sub(Vw).normalize().dot(W(0,0,1).applyQuaternion(M.look).applyQuaternion(vw.orientation))>-.07;$(Z,Tf,{time:O,speed:b.speed,pose:M,quality:a}),B(R,Vw,!hw&&Uw);let ew=q.view==="orbit"||q.view==="lens"?"film":q.view;return G.render(x,g,{view:ew,weather:Z,depthOmit:e.root,sun:Tf,clock:O,focusDistance:xw,contact:hw?0:.87,enabled:a===2,portrait:R.details!==!1,defocus:hw||q.view==="high"?0:q.view==="lens"?2.4:q.view==="edge"?1.88:q.view==="face"?1.67:q.view==="side"?1.53:q.view==="orbit"?1.16:.66,scattering:.79,detail:.332,motion:R.passing&&!q.steady&&!R.size?[b.speed*1.43,b.turn,b.brake]:void 0}),R.ghost&&R.ghost.strength>0&&q.view!=="lens"&&(z??=QV(V,h),z.draw(R.ghost,M,v.quaternion,g,hw,G.projectU)),{state:b,body:M,profile:fw,time:O,slope:_,pose:vw,view:q.view,forces:Q.sim.forces(b),width:m,height:l,power:c.stats.energy,crystals:c.stats.alive,geometry:V.info.render.triangles,draws:V.info.render.calls}}function j(R){let Q=R.clone().project(g),b=.5-.5*Q.y;return{x:G.projectU(.5+.5*Q.x,b),y:b,visible:Q.z>0&&Q.z<=1}}function Y(){s||(s=!0,z?.dispose(),C.dispose(),X?.dispose(),T.dispose(),c.dispose(),G.dispose(),e.dispose(),F.forEach(R=>{R.blank.dispose(),R.original.dispose()}),u.shadow.dispose(),h.rig.skeleton.dispose(),y.env.dispose(),Dx(x),V.dispose())}return{renderer:V,actor:h,scene:x,floor:v,camera:g,bed:T,plume:c,draw:A,project:j,dispose:Y,canvas:w,portrait:C,meadow:e}}var wv=1/Ow,K4={stance:"站姿与平衡",open:"平地摆犁",straight:"直滑初体验",wedge:"滑行小犁式",brake:"犁式刹停",left:"向左转弯",right:"向右转弯",wedgeTurn:"犁式连续弯",stem:"小犁并板",parallel:"平行转弯"};function L4(w,f){return tx[J(tx.indexOf(w)+f,0,tx.length-1)]}function aV(w){return w==="stance"||w==="open"}var O4=[["tail","跟拍","follow"],["face","正面","orbit4"],["side","侧面","tourSide"],["edge","雪板","alpineEdge"],["high","俯视","aerial"],["eyes","雪镜","goggles"],["orbit","环绕","cinema"],["lens","特写","cam"]],N4={stance:"face",open:"high",straight:"side",wedge:"tail",brake:"face",left:"tail",right:"tail",wedgeTurn:"tail",stem:"face",parallel:"orbit"},cx=1e3,c3=0,lU=(w,f=!1)=>Math.round(cx*J(w,f?-1:0,1))||0,mV=w=>({wedge:w[1]/cx,turn:w[2]/cx,brake:w[3]/cx,coach:!1}),oV=90*wv+1,kV=class w{constructor(f,x,v){N(this,"sim");N(this,"key",++c3);N(this,"ref");N(this,"states");N(this,"changes",[]);N(this,"poses",new Map);this.sim="pose"in f?f:EV({...f,length:40}),this.ref=x??this.sim.reference(),this.states=v??this.ref.states}get id(){return this.sim.lesson}get liveFrom(){return this.changes.length?this.changes[0][0]*Ow:1/0}get ticks(){return this.states.length-1}get end(){return this.states[this.ticks]}get duration(){return this.end.t}get flat(){return aV(this.id)}get scripted(){return this.states===this.ref.states}at(f){if(this.scripted)return this.ref.at(f);if(!Number.isFinite(f)||f<=0)return this.states[0];if(f>=this.duration)return this.end;let x=Math.min(this.ticks-1,Math.floor(f*wv)),v=this.states[x],U=this.states[x+1],g=(f-v.t)/(U.t-v.t);return g<1e-8?v:g>1-1e-8?U:this.sim.mix(v,U,g)}pose(f){let x=J(f,0,this.ticks),v=this.poses.get(x);return v||(v=this.sim.pose(this.states[x]),this.poses.size>400&&this.poses.delete(this.poses.keys().next().value),this.poses.set(x,v)),v}fork(f=0){if(this.flat)throw Error("平地分解课仅支持示范");let x=Math.min(Math.max(0,this.ticks-(this.end.done?1:0)),Math.max(0,Math.round(f*wv))),v=new w(this.sim,this.ref,this.states.slice(0,x+1).map(U=>({...U})));for(let U of this.changes)U[0]<x&&v.changes.push([...U]);return v}add(f){if(this.scripted||this.end.done||this.ticks>=oV)throw Error("这一趟已经结束");let x=[this.ticks,lU(f.wedge),lU(f.turn,!0),lU(f.brake)],v=this.changes.at(-1);(!v||x[1]!==v[1]||x[2]!==v[2]||x[3]!==v[3])&&this.changes.push(x);let U=this.sim.advance(this.end,mV(x));if(!(U.t>this.duration&&Number.isFinite(U.speed+U.vx+U.vz+U.z+U.x)))throw Error("运动时钟异常");return this.states.push(U),U}record(){if(!this.changes.length)throw Error("请先手控滑行一段");return{format:"arc-glide",version:1,hz:120,lesson:this.id,slope:this.sim.slopeDeg,mass:this.sim.massKg,ticks:this.ticks,changes:this.changes.map(f=>[...f])}}static restore(f){let x=()=>new Error("需要 4.3 或 4.4 模拟练习记录，当前文件无法重放");if(f.length>42e4)throw x();let v;try{v=JSON.parse(f)}catch{throw x()}if(v?.format!=="arc-glide"||v.version!==1||v.hz!==wv||!tx.includes(v.lesson)||aV(v.lesson)||!Number.isFinite(v.mass)||v.mass<35||v.mass>150||!Number.isFinite(v.slope)||v.slope<3||v.slope>10||!Number.isSafeInteger(v.ticks)||v.ticks<1||v.ticks>oV||!Array.isArray(v.changes)||!v.changes.length||v.changes.length>v.ticks)throw x();let U=-1;for(let D of v.changes){if(!Array.isArray(D)||D.length!==4||!D.every(Number.isSafeInteger)||D[0]<=U||D[0]>=v.ticks||D[1]<0||D[1]>cx||Math.abs(D[2])>cx||D[3]<0||D[3]>cx)throw x();U=D[0]}let g=new w({lesson:v.lesson,slopeDeg:v.slope,massKg:v.mass});if(v.changes[0][0]>=g.ticks)throw x();let V=g.fork(v.changes[0][0]/wv),e=0;for(;V.ticks<v.ticks;){if(V.end.done)throw x();v.changes[e+1]?.[0]===V.ticks&&e++,V.add(mV(v.changes[e]))}return{guide:g,run:V}}};function p4(w,f){let x=w.ref.markers,v=0;for(let U=1;U<x.length;U++)f>=(x[U-1].t+x[U].t)*.5&&(v=U);return v}function P4(w){let f=!1,x=[];for(let v of w.states)v.speed>.08&&(f=!0),v.stopped&&f&&v.rest<.15&&(x.push(v),f=!1);return x}var z3=[1,1,.866,.774,.705,.705,.636,.53],G3=[115e4,182e4,26e5],X3=[1.05,1.65,2.26],H3=[.85,1.07,1.42],lV=class{constructor(){N(this,"band",0);N(this,"samples",0);N(this,"elapsed",0);N(this,"slow",0);N(this,"smooth",0);N(this,"cooldown",0);N(this,"area",-1);N(this,"saturated",0)}reset(){this.band=0,this.samples=0,this.elapsed=0,this.slow=0,this.smooth=0,this.cooldown=0,this.saturated=0}settle(){this.samples=0,this.elapsed=0,this.slow=0,this.cooldown=3}tick(f){if(!Number.isFinite(f)||f<=0)return;if(this.cooldown){this.cooldown--;return}let x=Math.min(.059,f);if(this.samples++,this.elapsed+=x,x>1/35&&this.slow++,this.samples<7||this.elapsed<.54)return;let v=this.elapsed/this.samples,U=this.slow/this.samples,g=this.band,V=v>.037;if(V||v>.0244||U>.46){let e=v>.0315;this.saturated=e?this.saturated+1:0;let D=this.saturated>1?7:5;this.band<D&&(this.band=Math.min(D,this.band+(V?2:1))),this.smooth=0}else this.saturated=0,v<.019&&U<.15?(this.smooth+=this.elapsed,this.smooth>=(this.band>=5?1.65:3.6)&&this.band>0&&(this.band--,this.smooth=0)):this.smooth=Math.max(0,this.smooth-this.elapsed*.74);this.band!==g&&(this.cooldown=7),this.samples=0,this.slow=0,this.elapsed=0}level(f){return Math.min(f,this.band===7?0:this.band>=5?1:2)}background(f){return Math.min(f,this.band>=4?0:this.band>0?1:2)}maxRatio(f,x){let v=Math.max(1,x);this.area>0&&(this.area/v>1.62||v/this.area>1.62)&&this.reset(),this.area=v;let U=Math.min(X3[f],Math.sqrt(G3[f]/v)),g=Math.min(U,Math.sqrt(121e4/v),H3[f]);return J(U*z3[this.band],g*(this.band===7?.77:this.band===6?.89:1),U)}};var Jf={credit:"© OpenStreetMap contributors",license:"ODbL 1.0",terms:"https://www.openstreetmap.org/copyright",linearUnit:"m",originLV95:[2625e3,1094e3],x:"east",z:"south",snapshots:["2026-12-29T18:39:33Z","2026-12-29T18:45:36Z"],paths:[{number:"36",label:"Gornergrat",source:[30833429,22941635],grade:"easy",line:[[1642.69,1542.47],[1628.52,1545.47],[1619.29,1546.24],[1556.83,1518.41],[1548.14,1516.54],[1539.26,1516.4],[1529.74,1517.06],[1520.15,1520.51],[1508.32,1527.54],[1459.05,1561.6],[1455.01,1563.92],[1448.29,1565.94],[1442.89,1566.16],[1437.31,1564.95],[1433.41,1562.05],[1424.35,1550.85],[1421.84,1548.61],[1418.93,1546.39],[1416.4,1544.22],[1399.01,1542.89],[1385.37,1540.06],[1378.88,1537.1],[1373.13,1533.42],[1358.48,1524],[1344.5,1512.82],[1330.73,1498.71],[1305.3,1471.43],[1265.83,1424.79],[1242.26,1408.04],[1191.27,1350.19],[1165.84,1334.38],[1049.18,1300.23],[1004.18,1282.25],[886.85,1270.13],[843.14,1257.79],[802.16,1234.05],[733.31,1130.5],[721.3,1077.36],[692.46,1035.17],[621,974.43],[468.85,810.44],[466.47,798.61],[464.87,770.92],[454.21,746.51],[443.62,726.58],[415.94,707.98],[372.27,682.46],[338.09,659.69],[328.68,654.16],[293.95,633.77],[237.96,618.37],[208.69,618.06],[184.34,621.59],[129.2,647.93],[90.75,666.54],[44.27,670.11],[-7.01,665.1],[-52.24,656.33],[-162.23,614.21],[-243.76,566.26],[-349.19,499.99],[-395.8,472.5],[-412.22,450.57],[-420.58,424.94],[-417.6,401.14],[-417.5,393.94],[-418.37,388.47],[-420.18,384.25],[-421.82,381.49],[-423.47,379.38],[-426.16,377.7]]},{number:"37",label:"Riffelhorn",source:[22941642],grade:"easy",line:[[886.85,1270.13],[806.69,1273.45],[786.7,1278.32],[743.52,1327.56],[728.42,1326.29],[678.15,1314.24],[644.65,1323.45],[511.54,1387.9],[374.63,1364.54],[305.06,1331.94],[200.61,1276.48],[125.47,1205.63],[97.35,1140.83],[87.48,1067.21],[49,1023.66],[-142.95,903.34],[-230.28,828.79],[-300.38,711.72],[-304.12,648.07],[-310.31,577.19],[-349.19,499.99]]},{number:"38",label:"Rotenboden",source:[905070723,28542022],grade:"easy",line:[[313.34,1412.32],[310.55,1415.73],[306.75,1417.8],[300.52,1419.5],[295.51,1417.91],[278.75,1404.23],[250.14,1376.25],[221.03,1339.33],[18.44,1246.34],[-97.02,1244.9],[-135.01,1255.58],[-307.25,1241.93],[-344,1229.63],[-372.13,1203.9],[-470.13,1064.52],[-545.1,1007.38],[-586.82,919.48],[-580.51,831.37],[-565.61,687.89],[-560.46,671.42],[-550.88,654.26],[-527.58,599.49],[-519.88,560.74],[-514.18,530.48],[-500.8,488.42],[-521.12,473.18],[-520.19,464.32],[-518.55,448.77],[-502.09,406.3],[-495.12,379.02],[-498.88,359.68]]},{number:"45",label:"Iglupiste",source:[28542021],grade:"easy",line:[[468.85,810.44],[395.96,802.05],[283.89,799.5],[200.94,833.56],[184.29,866.15],[96.34,910.47],[45.85,882.37],[-30.34,827.29],[-93.24,734.23],[-192.65,646.72],[-243.76,566.26]]},{number:"35",label:"Gifthittli",source:[22941641],grade:"intermediate",line:[[1279.64,1056.95],[1241.18,1052.61],[1197.07,1042.46],[1162.87,1043.22],[1122.67,1052.74],[1087.18,1067.04],[1059.91,1071.88],[1023.48,1067.56],[988.15,1053.71],[953.03,1030.73],[923.96,1002.65],[892.11,982.64],[854.53,962.33],[823.46,942.7],[765.44,914.37],[721.99,901.41],[669.84,890.82],[618.29,883.6],[576.03,873.44],[538.19,858.1],[503.66,836.09],[485.07,819.93],[468.85,810.44]]},{number:"35b",label:"Gifthittli",source:[30833432],grade:"intermediate",line:[[823.46,942.7],[740.17,893.01],[613.83,788.47],[532.2,701.59],[468.21,644.36],[358.47,532.87],[279.48,518.07],[221.8,515.29],[78.87,455.36],[15.09,446.55],[-251.71,446.41],[-395.8,472.5]]}],lift:{ref:"M",name:"Gifthittli",id:22338265,geometry:[[-500.4,332.92],[-485.48,341.25],[-442.05,365.19],[-336.98,424.15],[-197.33,502.11],[-169.08,517.39],[-35.43,592.49],[34.28,631.39],[155.37,698.98],[212.61,730.93],[350.72,808],[430.82,852.72],[548.93,918.62],[692.57,998.78],[797.16,1057.15],[880.19,1103.48],[1052.57,1199.66],[1077.08,1213.34]],towers:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]},rail:[{id:264761941,bridge:!1,line:[[-429.99,381.01],[-430.02,382.49],[-430.36,387.61],[-430.89,391.9],[-431.76,396.36],[-432.93,401],[-434.9,406.86],[-437.6,414.38],[-451.6,450.88],[-454.31,458.01],[-457.02,464.59],[-459.27,469.41],[-461.5,473.71],[-463.98,477.85],[-466.94,482.14],[-470.69,487.8],[-478.12,498.26],[-483.83,506.36],[-486.82,510.94],[-490.88,517.85]]},{id:264865700,bridge:!1,line:[[-504.79,568.41],[-504.04,573.86],[-502.88,578.43],[-501.32,583.53],[-499.48,588.89],[-497.16,594.46],[-494.56,599.98],[-477.07,632.3],[-446.02,690.47],[-392.91,790.01],[-390.51,794.35],[-388.52,798.79],[-386.65,803.04],[-385.02,807.61],[-383.57,812.52],[-382.13,817.81],[-369.46,882.28],[-360.54,926.63],[-338.28,1038.08],[-336.44,1045.71],[-334.89,1051.08],[-333.05,1055.56],[-330.83,1060.75],[-328.08,1065.96],[-325.3,1070.58],[-322.58,1074.56],[-320.1,1077.64],[-316.78,1081.63],[-313.9,1084.53],[-310.9,1087.24],[-306.94,1090.46],[-303.01,1093.28],[-227.22,1145.78],[-218.51,1151.07],[-211.76,1153.89],[-205.31,1156.07],[-199.56,1157.74],[-192.36,1158.94],[-186.39,1159.35],[-180.15,1159.39],[-174.11,1159.11],[-166.72,1158.23],[-24.3,1137.88],[-16.98,1137],[-11.34,1136.48],[-5.5,1136.49],[2.37,1137.04],[9.35,1138.5],[15.45,1140.32],[22.77,1143.17],[29.12,1146.05],[35.11,1149.89],[40.29,1153.96],[87.34,1195.03],[239.54,1327.98],[285.33,1368.03]]},{id:841046969,bridge:!1,line:[[-501.46,567.57],[-500.72,572.74],[-499.15,579.06],[-496.87,585.85],[-494.17,592.12],[-490.99,598.41],[-473.49,630.99],[-442.77,688.64],[-389.14,789.06],[-386.59,794.44],[-384.9,798.03],[-382.98,802.68],[-381.25,807.27],[-379.86,811.82],[-378.69,817.18],[-365.61,882.29],[-356.91,926.13],[-335.64,1033.34],[-334.39,1039.1],[-333.18,1044.11],[-331.71,1049.34],[-329.4,1055.29],[-327.29,1059.83],[-324.75,1064.48],[-322.11,1068.71],[-319.21,1072.69],[-315.46,1077.63],[-311.24,1081.86],[-306.58,1085.91],[-300.85,1090.24],[-226.16,1141.99],[-221.01,1145.26],[-215.82,1148.11],[-210.71,1150.24],[-205.26,1152.16],[-200.4,1153.68],[-194.64,1154.76],[-188.84,1155.57],[-182.67,1155.8],[-175.57,1155.58],[-168.7,1154.8],[-25.07,1134.37],[-17.29,1133.29],[-11.5,1132.87],[-4.75,1132.74],[1.61,1133.13],[7.08,1133.93],[13,1135.52],[19.49,1137.6],[25.11,1140.07],[30.56,1142.85],[35.99,1146.36],[40.54,1149.71],[45.9,1154.1],[89.7,1192.35],[242.45,1325.68],[287.7,1365.34]]},{id:903144515,bridge:!1,line:[[-437.65,288.12],[-440.07,294.41],[-441.51,300.4],[-442.39,306.64],[-442.81,312.34],[-442.87,318.19],[-442.08,325.08],[-440.79,333.01],[-439.23,341.36]]},{id:903144516,bridge:!1,line:[[1632.75,1525.3],[1663.85,1551.14]]},{id:903146841,bridge:!1,line:[[-434.11,379.32],[-434.55,383.66],[-435.29,388.52],[-436.33,393.25],[-437.7,397.78],[-439.6,402.92],[-442.33,409.21],[-444.79,414.01],[-445.64,415.84]]},{id:903146842,bridge:!1,line:[[1483.07,1517.95],[1486.39,1514.37]]},{id:903146843,bridge:!1,line:[[1486.39,1514.37],[1496.56,1504.38],[1501.88,1499.82],[1506.61,1496.5],[1511.28,1493.38],[1517.06,1490.14],[1524.3,1487.13],[1530.18,1485.21],[1536.8,1483.77],[1543.48,1482.94],[1550.99,1482.49],[1557.2,1482.66],[1563.75,1483.22],[1570.37,1484.62],[1577.13,1486.53],[1584.44,1489.21],[1589.43,1491.54],[1594.02,1494.13],[1598.87,1497.49],[1609.51,1506.03],[1624.71,1518.63],[1632.75,1525.3]]},{id:903146844,bridge:!1,line:[[1486.39,1514.37],[1490.63,1509.26],[1495.27,1503.03],[1498.11,1499.47],[1501.15,1496.53],[1504.56,1493.68],[1508,1491.1],[1512.52,1488.27],[1517.27,1485.71],[1523.16,1483.36],[1529.26,1481.52],[1535.32,1479.94],[1542.47,1478.88],[1549.1,1478.38],[1555.82,1478.59],[1561.68,1479.11],[1568.55,1480.18],[1575.35,1481.73],[1580.83,1483.58],[1585.6,1485.46],[1590.94,1488.25],[1596.64,1491.59],[1604.9,1497.6],[1623.32,1511.12],[1634.29,1519.9],[1648.42,1530.2],[1673.4,1545.99]]},{id:905024746,bridge:!1,line:[[294.56,1376.03],[320.39,1398.97],[324.18,1402.32],[330.75,1407.33],[335.69,1410.87],[340.71,1413.7],[345.76,1416.14],[350.81,1418.15],[355.05,1419.73],[359.45,1421.09],[387.1,1428.24],[392.01,1429.19],[397.98,1429.91],[403.87,1430.11],[410.37,1429.91],[415.81,1429.13],[421.55,1427.97],[428.54,1426.16],[527.12,1396.29],[562.23,1385.83],[567.75,1384.04],[574.46,1381.4],[579.58,1378.98],[584.27,1376.46],[589.29,1373.72],[626.65,1348.91],[630.79,1346.2],[635.58,1343.63],[640.22,1341.44],[646.23,1339.32],[650.71,1337.98],[655.15,1336.92],[660.41,1335.92],[665.56,1335.42],[669.76,1335.33],[674.42,1335.61],[679,1335.98],[683.64,1336.6],[688.87,1337.6],[715.13,1344.34],[723.51,1346.23],[729.21,1346.96],[735.01,1347.16],[739.72,1347.03],[745.8,1346.54],[751.23,1345.74],[756.82,1344.57],[836.23,1325.11],[842.94,1323.73],[850.53,1322.59],[855.75,1322.06],[861.42,1322.07],[868.39,1322.38],[874.79,1323.07],[941.8,1331.93],[1044.74,1345.5],[1103.51,1353.18],[1111.66,1354.21],[1120.16,1355.79],[1156.31,1364.8],[1162.96,1366.59],[1168.11,1368.65],[1173.82,1371.21],[1179.77,1374.46],[1185.22,1378.29],[1190.04,1382.11],[1194,1385.58],[1197.73,1389.79],[1200.85,1393.48],[1204.23,1398.21],[1239.27,1453.09],[1243.81,1458.53],[1248.19,1463.06],[1253.76,1467.9],[1258.59,1471.53],[1264.52,1475],[1305.65,1497.95],[1316.36,1504.24],[1324.44,1509.82],[1331.62,1515.37],[1336.99,1520.11],[1349.02,1531.29],[1356.06,1537.62],[1359.82,1540.86],[1364.42,1544.24],[1369.23,1547.2],[1374.74,1550.24],[1382.54,1553.61],[1388.82,1555.4],[1393.64,1556.54],[1397.94,1557.44],[1403.18,1558.04],[1408.67,1558.37],[1414.83,1558.22],[1420.21,1557.73],[1425.67,1556.86]]},{id:905024747,bridge:!0,line:[[285.33,1368.03],[294.56,1376.03]]},{id:905024748,bridge:!1,line:[[296.47,1373.08],[304.18,1379.83],[311.24,1386.03],[322.69,1396.2],[326.51,1399.47],[331.34,1403.34],[335.81,1406.58],[342.72,1410.59],[349.05,1413.44],[357.75,1416.51],[379.51,1422.59],[386.3,1424.19],[391.94,1425.2],[398.97,1426.03],[405.07,1426.24],[412.5,1425.71],[419.54,1424.59],[427.69,1422.66],[527,1392.59],[560.03,1382.57],[565.58,1380.86],[570.14,1379.23],[575.32,1377.08],[580.44,1374.52],[584.94,1371.83],[625.5,1345.29],[630.51,1342.2],[634.57,1340.08],[639.28,1337.96],[644.9,1335.94],[650.08,1334.22],[655.53,1333.09],[660.86,1332.24],[666.22,1331.77],[670.87,1331.7],[676.35,1331.96],[681.87,1332.47],[687.28,1333.33],[692.62,1334.6],[716.76,1340.87],[721.23,1341.92],[725.38,1342.77],[729.49,1343.15],[733.78,1343.44],[738.58,1343.46],[743.11,1343.21],[748.27,1342.59],[754.3,1341.32],[835.36,1321.69],[840.67,1320.55],[845.82,1319.47],[851.19,1318.8],[856,1318.46],[862.17,1318.38],[868.91,1318.86],[875.81,1319.6],[942.24,1328.14],[1045.54,1341.98],[1105.19,1349.64],[1112.99,1350.98],[1120.59,1352.5],[1157.64,1361.46],[1162.47,1362.76],[1166.78,1364.2],[1170.96,1365.86],[1174.82,1367.63],[1180.22,1370.48],[1184.19,1373.2],[1189.41,1377.06],[1194.29,1381.19],[1198.82,1385.75],[1203.01,1390.51],[1208.03,1397.43],[1242.49,1450.54],[1246.15,1455.61],[1249.96,1459.58],[1254.16,1463.46],[1258.74,1466.88],[1264.24,1470.52],[1317.5,1500.47],[1324.4,1505.06],[1330.57,1509.68],[1336.66,1514.92],[1351.2,1528.2],[1359.63,1535.68],[1363.91,1539.11],[1367.84,1541.92],[1372.68,1544.71],[1377.73,1547.28],[1383.93,1549.94],[1388.26,1551.43],[1392.46,1552.56],[1396.69,1553.52],[1401.46,1554.19],[1406.35,1554.59],[1412.15,1554.68],[1416.55,1554.48],[1419.69,1554.12],[1423.02,1553.47]]},{id:905024749,bridge:!0,line:[[287.7,1365.34],[296.47,1373.08]]},{id:964357994,bridge:!1,line:[[1433.79,1554.87],[1438.27,1553.37],[1442.45,1551.46],[1446.75,1549.33],[1451.6,1546.5],[1455.95,1543.6],[1459.86,1540.47],[1463.21,1537.36],[1483.07,1517.95]]},{id:964357995,bridge:!0,line:[[1425.67,1556.86],[1433.79,1554.87]]},{id:964357996,bridge:!1,line:[[1431.13,1551.58],[1436.44,1549.94],[1441.17,1547.98],[1445.02,1546.17],[1449.26,1543.56],[1453.83,1540.35],[1464.36,1532.76],[1472.06,1526.95],[1476.31,1523.62],[1483.07,1517.95]]},{id:964357997,bridge:!0,line:[[1423.02,1553.47],[1431.13,1551.58]]},{id:964362424,bridge:!1,line:[[-445.64,415.84],[-450.02,427.69],[-451.56,433.38],[-453.45,441.57],[-454.76,446.43],[-456.18,451.33],[-457.93,455.75],[-459.91,460.41],[-461.58,463.53],[-463.24,466.53],[-468.91,475.33],[-472.52,481.07],[-474.77,484.96],[-481.53,498.68],[-490.88,517.85],[-494.9,526.34],[-496.76,530.76],[-498.38,535.23],[-499.69,539.47],[-500.58,543.72],[-501.23,548.07],[-501.69,552.94],[-501.87,557.22],[-501.78,560.96]]},{id:964362425,bridge:!0,line:[[-501.78,560.96],[-501.46,567.57]]},{id:964362426,bridge:!1,line:[[-445.64,415.84],[-467.48,460.82],[-478.49,483.13],[-484.15,494.61],[-495.87,518.5],[-498.33,523.72],[-499.89,527.46],[-501.11,530.86],[-502.11,534.27],[-503.38,538.88],[-504.31,543.23],[-505.01,548.11],[-505.51,552.8],[-505.37,557.62],[-505.32,561.52]]},{id:964362427,bridge:!0,line:[[-505.32,561.52],[-504.79,568.41]]},{id:964368236,bridge:!1,line:[[-439.23,341.36],[-435.43,361.17],[-434.43,367.18],[-434.16,370.5]]},{id:964368237,bridge:!0,line:[[-434.16,370.5],[-434.02,372.42],[-434.08,378.36],[-434.11,379.32]]},{id:964368238,bridge:!1,line:[[-439.23,341.36],[-436.93,348.31],[-434.74,353.84],[-433.17,358.76],[-431.62,364.28],[-430.65,369.78],[-430.42,372.07]]},{id:964368239,bridge:!0,line:[[-430.42,372.07],[-429.94,377.11],[-429.99,381.01]]}],carpets:[{id:53658787,line:[[-588.1,541.62],[-569.67,562.23]]},{id:964367292,line:[[-620.5,478.06],[-563.19,521.5]]}],places:[{id:393165629,title:"Riffelhorn",at:[-238.6,1725.75]},{id:3110648198,title:"Riffelberg",at:[-481.33,463.75]},{id:3110648199,title:"Rotenboden",at:[309.47,1397.78]},{id:3400293499,title:"Gifthittli",at:[1077.08,1213.34]},{id:8925949718,title:"Gornergrat",at:[1840.61,1522.08]}]};var Jx=[-.748,-.57,-.28,0,.28,.57,.682],Mv=class{constructor(){N(this,"residual",new Float64Array(14));N(this,"basis",new Mw)}solve(f,x,v,U){let g=Math.sin(v),V=Math.cos(v),e=(P,K)=>f.height(x.x+V*P+g*K,x.z-g*P+V*K),D=(e(.42,0)-e(-.42,0))/.84,T=(e(0,.72)-e(0,-.72))/1.44,h=new Bw,y=new Bw,u=new Bw,i=this.residual,d=U.legs[0].base.x,t=U.legs[1].base.x,F=t-d,E=U.legs[0].base.z,$=U.legs[1].base.z,C=U.legs[0].edge,S=Math.max(-1,Math.min(1,C/.14));function c(){y.set(g,T,V).normalize(),h.set(V,D,-g),u.crossVectors(y,h).normalize(),h.crossVectors(u,y).normalize()}let G=Math.cos(C);c();let z=0,X=0,I=0;for(let P=0;P<14;P++){let K=Jx[P%7],xw=S*(.036*G+.026*(K/.836)**2*(K>0?1.06:.93)/G),Vw=(P<7?d:t)+xw,Uw=K+(P<7?E:$),ew=x.x+h.x*Vw+y.x*Uw,Dw=x.z+h.z*Vw+y.z*Uw,Ww=f.height(ew,Dw),cw=.28*(f.height(ew+.19*y.x,Dw+.19*y.z)+f.height(ew-.19*y.x,Dw-.19*y.z)-2*Ww),iw=i[P]=Ww+cw-x.y-h.y*Vw-y.y*Uw;z+=P<7?-iw:iw,X+=(K+.066/7)*iw,I+=(K+.066/7)**2}let H=-1e9,s=1e9;for(let P=0;P<14;P++)H=Math.max(H,i[P]),s=Math.min(s,i[P]);let r=Math.max(0,Math.min(1,(H-s-.012)/.053)),B=r*r*(3-2*r),A=(.08*B+.09)*(H-s),j=0;for(let P=0;P<6;P++){let K=-1e9,xw=1e9,Vw=1,Uw=1;for(let ew=0;ew<6;ew++)for(let Dw=ew+1;Dw<7;Dw++){let Ww=Jx[Dw]-Jx[ew],cw=(ew===0?A:0)+(Dw===6?A:0),iw=i[Dw]-i[ew]-Ww*j,p=i[Dw+7]-i[ew+7]-Ww*j,Ew=Math.max(iw,p)-cw,tw=Math.min(iw,p)+cw;Ew>K&&(K=Ew,Vw=Ww),tw<xw&&(xw=tw,Uw=Ww)}if(Math.abs(K+xw)<1e-7)break;j+=(K+xw)/(Vw+Uw)}let Y=.37-.24*B;j=(1-Y)*j+Y*X/I;let R=1e9,Q=1e9,b=-1e9,q=-1e9;for(let P=0;P<7;P++){let K=P===0||P===6?A:0,xw=i[P]-j*(Jx[P]+E),Vw=i[P+7]-j*(Jx[P]+$);R=Math.min(R,xw+K),b=Math.max(b,xw-K),Q=Math.min(Q,Vw+K),q=Math.max(q,Vw-K)}let Z=.49+.19*B,a=(Z*.5*(q+Q-b-R)+(1-Z)*(z/7-j*($-E)))/F,m=j/(y.x*g+y.z*V),l=(a-m*(h.x*g+h.z*V))/(h.x*V-h.z*g),O=Math.min(1,.113/Math.max(Math.abs(m),Math.abs(l),1e-10));D+=l*O,T+=m*O,c();let _=1/0,fw=-1/0,M=1/0,hw=-1/0;for(let P=0;P<14;P++){let K=Jx[P%7],xw=P%7===0||P%7===6,Vw=xw?S*(.036*G+.026*(K/.836)**2*(K>0?1.06:.93)/G):Math.sign(C)*.036,Uw=(P<7?d:t)+Vw,ew=K+(P<7?E:$),Dw=f.height(x.x+h.x*Uw+y.x*ew,x.z+h.z*Uw+y.z*ew)-x.y-h.y*Uw-y.y*ew;xw||(_=Math.min(_,Dw),fw=Math.max(fw,Dw)),M=Math.min(M,Dw),hw=Math.max(hw,Dw)}return x.y+=.665*hw+.335*M+.002,{rot:new Tv().setFromRotationMatrix(this.basis.makeBasis(h,u,y)),across:h,up:u,fore:y,deviation:fw-_}}};var{sin:ow,cos:sf,tanh:I3,atan2:NU,abs:qU,exp:KU,sqrt:bx,min:j3,max:bf}=Math,qV=w=>NU(ow(w),sf(w)),LU=mw+Rw-.012,fv=$f+Df-.014,R3=2*k;function LV(w,f){let x=w/k,v=.652*ow(.90431*x+f)+.348*sf(1.7683*x+.382*f),U=f+1.1,g=.76*ow(.4127*x+U)+.24*sf(1.037*x-U),V=.652*ow(.90431*x+U)+.348*sf(1.7683*x+.382*U),e=.72*sf(1.2673*x-f)+.28*ow(2.192*x+f),D=2.8+.16*V+.022*e,T=.15*g;return{phase:w,index:Math.floor(x),progress:x-Math.floor(x),width:D,center:T,effort:v,cadence:e}}function OV(w){let f=w*(16/k),x=Math.floor(f),v=f-x,U=Zf[x-1&31],g=Zf[x&31],V=Zf[x+1&31],e=Zf[x+2&31],D=-.5*v*(1-v)*(1-v),T=1+v*v*(-2.5+1.5*v),h=.5*v*(1+4*v-3*v*v),y=-.5*v*v*(1-v),u=i=>D*U[i]+T*g[i]+h*V[i]+y*e[i];return{drop:-u(0),back:u(1),separation:u(2),rightUp:u(3),leftUp:u(4),rightZ:u(5),leftZ:u(6)}}function NV(w,f,x){let v=x.clone().sub(w).applyQuaternion(f.clone().invert()),U=v.length();v.divideScalar(U);let g=(Rw*Rw+U*U-mw*mw)/(2*U),V=bx(bf(0,Rw*Rw-g*g)),e=W(1,0,0).addScaledVector(v,-v.x).normalize(),D=e.clone().cross(v),T=J(-.923*g*v.x/bf(1e-5,V*e.x),-.923,.923);return v.multiplyScalar(g).addScaledVector(e,V*T).addScaledVector(D,V*bx(1-T*T)).applyQuaternion(f).add(w)}function OU(w,f){let v=w-f;return v<=-.014?w:v>=.014?f:w-(v+.014)*(v+.014)/(4*.014)}function KV(w){let f=(x,v,U)=>w.center.addScaledVector(x,.5*U).addScaledVector(v,.5*U);f(w.hips,w.neck,.5),f(w.head,w.head,.08);for(let x of w.legs)f(x.hip,x.knee,.1),f(x.knee,x.ankle,.05),f(x.shoulder,x.elbow,.03),f(x.elbow,x.hand,.02),f(x.ankle,x.ankle,.01)}function pV(w,f,x,v){let U=w.demo(f),g=w.demo(f-1.8),V=w.demo(f+1.8),e=NU(V.x-g.x,V.z-g.z),D=sf(e),T=ow(e),h=x*(.862+.039*v),y=.369+.028*v;return U.x+=D*h+T*y,U.z+=D*y-T*h,U}function r3(w,f,x,v,U,g,V,e,D){let{s:T,shoulder:h,hand:y,tip:u}=U,i=e===void 0?1/0:f-e,d=qU(i),t=e!==void 0&&d<2.53,F=L((d-.16)/1.84),E=.14+.129*V*V-.038*T*V,$=bf(E*F,y.y-Jw+.017),C=bx(bf(1e-4,Jw**2-(y.y-$)**2)),S=.494+.841*KU(-((i/1.88)**2)),c=J(T*C*ow(S)-.334*V**3,-.983*C,.983*C),G=-bx(bf(1e-4,C*C-c*c)),z=sf(g),X=ow(g);if(u.set(y.x+c*z+G*X,$,y.z+G*z-c*X).applyQuaternion(v).add(x),t){let r=pV(w,e,T,D),B=bf(0,d-.16),A=.16+.12*(1-KU(-B/.12)),j=(1-L(B/2.37))*j3(1,A/bf(1e-9,d));u.x+=(r.x-u.x)*j,u.z+=(r.z-u.z)*j}let I=w.land.height(u.x,u.z),H=u.y-I;U.clearance=F*bf(E*.61,H),u.y=I+U.clearance,u.sub(x).applyQuaternion(v.clone().invert());let s=y.clone().sub(u).setLength(Jw).add(u);s.distanceTo(h)>fv?y.copy(vx(u,h,y.clone().sub(u),Jw,fv)):y.copy(s),U.plantPhase=e===void 0?2:i/w.pace}var T2={cue:OV,knee:NV,upperLimit:OU,fitArm:fv,fitLeg:LU,anchor:pV};function PV(w,f,x,v,U,g,V,e,D,T){let h=w.turnPlan(x),{effort:y,cadence:u}=h,i=D?e:e*L(x/12),d=ow(g),t=g+(.112*u+.056*y)*d*d,F=ow(t)*i,E=OV(t),$=jg(t*2/k),C=D?1:.909+.063*y+.024*u,S=F*C*(.948+.046*$.depth+.006*qU(d)),c=S*S,G=[-1,1].map(p=>({...cv(p,S),hip:W(),knee:W(),shoulder:W(),hand:W(),tip:W(),elbow:W(),clearance:0,plantPhase:2})),z={t:V,c:S,wave:F,strength:c,depth:0,studio:!1,late:!1,hips:W(),pelvis:n(),chest:n(),look:n(),neck:W(),head:W(),center:W(),legs:G},X=f.solve(w.land,v,U,z);if(T)return T(z,X,{amp:i,u:t,plan:h,data:E,old:$}),KV(z),{body:z,...X};let{across:I,fore:H,rot:s}=X,r=w.heading(x,15),B=J(qV(U-r),-.57,.57),A=w.period*(.184+.024*u),j=D?w.center(x+A):w.demo(x+A),Y=J(qV(NU(j.x-v.x,j.z-v.z)-U),-.58,.58)*L((w.length-x)/4),R=ow(U),Q=sf(U),b=p=>w.land.height(v.x+R*p,v.z+Q*p),q=b(0),Z=b(-1.95),a=b(1.95),m=q-.5*(Z+a),l=q-.5*(b(-4.7)+b(4.7)),O=I3(m*12.2+l*2.73),_=J(-H.y,-.24,.55),fw=J(I.y,-.28,.28),M=ow(.15649*x+w.motionSeed)+.29*ow(.3374*x+w.motionSeed),hw=.062*y+.039*u,vw=J(.42*$.depth*i+.48*E.drop*i/.247+.104*c+.08*O);z.depth=vw;let P=ow(2*t+.39)*i,K=z.hips;K.set(.598*S+.018*i*$.bias*c+.017*sf(t)*i,.943-.112*c-.113*vw-.052*O-.035*_-.016*y*i+.0044*M,-.115-.038*vw+.209*E.back*i+.029*P-.021*O+.012*u);let xw=z.pelvis;xw.copy(n(.079+.047*vw+.019*P,-.143*S-.199*B,-.115*S-.094*fw));for(let p of G){p.hip.set(p.s*.096,0,0).applyQuaternion(xw);let Ew=K.x+p.hip.x-p.ankle.x,tw=K.z+p.hip.z-p.ankle.z;K.y=OU(K.y,p.ankle.y-p.hip.y+bx(bf(0,LU*LU-Ew*Ew-tw*tw)));let dw=sw(p.ankle,p.rot,0,Rw*sf(.169),Rw*ow(.169)),jw=K.x+p.hip.x-dw.x,bw=K.z+p.hip.z-dw.z;K.y=OU(K.y,dw.y-p.hip.y+bx(bf(0,mw*mw-jw*jw-bw*bw)))}let Vw=-.077*S-.548*B+.613*E.separation*i+.069*ow(t+.692)*i,Uw=.164*S+.038*sf(t)*i+.266*fw,ew=.331+.227*vw+.046*P+.091*_+.066*O+.018*M;z.chest.copy(n(ew,Vw,-Uw)),z.neck.copy(sw(K,z.chest,0,.566,.011));let Dw=z.look,Ww=J(.706*Y+.18*ow(t+.831)*i-.071*B,-.61,.61);Dw.copy(n(.102+.029*vw+.047*O-.131*_+.011*M,Ww,-.041*S-.493*fw)),z.head.copy(sw(z.neck,Dw,.012*S,.092,.037));let cw=n(0,Vw*.693,-Uw*.48),iw=n(0,Vw,-Uw);for(let p of G){let{s:Ew}=p;p.hip.add(K),p.knee.copy(NV(p.ankle,p.rot,p.hip)),p.shoulder.copy(sw(K,z.chest,.194*Ew,.477,.002));let dw=((2*Math.round((g/k-+(Ew<0))*.5)+ +(Ew<0))*k-.44)*w.period/R3,jw=!D&&dw>3&&dw<w.length-5&&qU(x-dw)<9&&w.width(dw)>.92,bw=jw?x-dw:100,pw=KU(-(((bw+.647)/2.177)**2)),cf=(Ew>0?E.leftZ:E.rightZ)*i,_f=(Ew>0?E.leftUp:E.rightUp)*i,nf=.178+.073*c+.019*u*Ew+.021*y+.017*ow(2*t-.47*Ew)*i;p.hand.set(Ew*(nf+.026*pw),-.376+.291*_f+.038*c+.068*pw-.024*Ew*S+.011*M,.302+.249*cf+.04*P+.105*pw-.033*S*Ew+hw*.352),p.hand.applyQuaternion(cw).add(p.shoulder),p.hand.distanceTo(p.shoulder)>fv&&p.hand.sub(p.shoulder).setLength(fv).add(p.shoulder);let mx=jw?w.turnPlan(dw).effort:0;r3(w,x,v,s,p,Vw,S,jw?dw:void 0,mx),p.elbow.copy(vx(p.shoulder,p.hand,W(.564*Ew,-.466,-.9).applyQuaternion(iw),$f,Df))}return KV(z),{body:z,...X}}var wU=Jf,i2=W(-7951,4477.22,2327),_V=[{id:"36",en:"Gornergrat",cn:"戈尔内格拉特",shade:"blue",from:"戈尔内格拉特上站",to:"利菲尔山",guide:"沿山脊看向马特洪峰，留意前方的缓弯和汇入口。",line:Jf.paths[0].line},{id:"37",en:"Riffelhorn",cn:"利菲尔角",shade:"blue",from:"吉夫特希特利",to:"利菲尔山上方",guide:"沿支线越过开阔坡面，观察下方逐渐靠近的线路。",line:Jf.paths[1].line},{id:"38",en:"Rotenboden",cn:"罗滕博登",shade:"blue",from:"罗滕博登",to:"利菲尔山车站前",guide:"先看远处山肩，经过弯道时将视线转向出口。",line:Jf.paths[2].line},{id:"45",en:"Iglupiste",cn:"冰屋雪道",shade:"blue",from:"吉夫特希特利下方",to:"36 号汇合点",guide:"注意吊椅与雪道的交叉，视线提前找到下一段雪面。",line:Jf.paths[3].line},{id:"35",en:"Gifthittli",cn:"吉夫特希特利",shade:"red",from:"吉夫特希特利东侧",to:"利菲尔山上方",guide:"坡度会变化。提前观察坡折下方，保留减速的空间。",line:[...Jf.paths[4].line.slice(0,13),...Jf.paths[5].line]}],B3={id:"M",en:"Gifthittli Express",cn:"吉夫特希特利吊椅",shade:"lift",from:"利菲尔山",to:"吉夫特希特利上站",guide:"沿实际吊椅路线向上看，拖动可以回望身后的雪道。",line:Jf.lift.geometry},A3=[..._V,B3],Y3=w=>A3.find(f=>f.id===w)||_V[0];var W2=w=>Math.atan2(Math.sin(w),Math.cos(w)),Z3=(w,f)=>Math.hypot(f[0]-w[0],f[1]-w[1]);function _v(w){let f=[0];for(let U=1;U<w.length;U++)f.push(f[U-1]+Z3(w[U],w[U-1]));let x=f[f.length-1];function v(U){let g=J(U,0,x),V=0,e=f.length-1;for(;e-V>1;){let T=V+e>>1;g<f[T]?e=T:V=T}let D=(g-f[V])/Math.max(1e-5,f[e]-f[V]);return[w[V][0]+D*(w[e][0]-w[V][0]),w[V][1]+D*(w[e][1]-w[V][1])]}return{point:v,length:x,ds:f}}function fU(w,f=2){let x=_v(w),v=Math.ceil(x.length/f);return Array.from({length:v+1},(U,g)=>x.point(x.length*g/v))}function F2(w){w.setPistes(Jf.paths.map(f=>fU(f.line)))}function J3(w){let f=_v(w),x=Math.ceil(f.length/2),v=[];for(let U=0;U<=x;U++){let g=U*f.length/x,V=0,e=0,D=0,T=Math.min(1,Math.min(g,f.length-g)/25);for(let h=-24;h<=24;h++){let y=Math.exp(-.5*(h/10)**2),u=f.point(g+h*T);V+=u[0]*y,e+=u[1]*y,D+=y}v.push([V/D,e/D])}return _v(v)}var MV=class{constructor(f,x){this.land=f;this.id=x;N(this,"support",new Mv);N(this,"meta");N(this,"route");N(this,"length");N(this,"period");N(this,"motionSeed");N(this,"start");N(this,"finish");N(this,"graph",[]);N(this,"overview",[]);N(this,"slopeLen");N(this,"duration");N(this,"pace");N(this,"isLift");this.meta=Y3(x),this.isLift=x==="M",this.route=this.isLift?_v(this.meta.line):J3(this.meta.line),this.start=this.isLift?31:x==="36"?49:x==="38"?24:10;let v=this.isLift?48:x==="38"?185:x==="36"?46:12;this.finish=this.route.length-v,this.length=this.finish-this.start,this.period=x==="35"?48:x==="45"?44:56,this.motionSeed=this.isLift?0:(Number(x)-35)*1.073,this.pace=this.isLift?6.4:x==="35"?12:10,this.duration=this.length/this.pace;let U=0,g=W();for(let V=0;V<=Math.ceil(this.length/2);V++){let e=this.center(this.length*V/Math.ceil(this.length/2));V>0&&(U+=e.distanceTo(g)),g=e}this.slopeLen=U;for(let V=0;V<=168;V++){let e=this.center(this.length*V/168);this.graph.push(e.y),this.overview.push([e.x,e.z])}}get drop(){return this.graph[0]-this.graph[this.graph.length-1]}corridor(f){let[x,v]=this.route.point(this.start+J(f,0,this.length));if(this.id!=="36"||x<1390||x>1460)return[x,v];let U=L((x-1391)/29)*L((1454-x)/22),g=J((v-1541)/13),V=1427+.423*(v-1554)-Math.max(0,1547-v)*1.08;return[x+(V-x)*U*(.65+.35*g),v]}width(f){if(this.id!=="36")return 1;let x=this.route.point(this.start+f)[0];return 1-L((x-1388)/25)*L((1465-x)/25)}center(f){let[x,v]=this.corridor(f);return W(x,this.land.height(x,v),v)}heading(f,x=11){let v=this.corridor(f-x),U=this.corridor(f+x);return Math.atan2(U[0]-v[0],U[1]-v[1])}shifted(f,x){let v=this.center(f),U=this.heading(f);return v.x+=Math.cos(U)*x,v.z-=Math.sin(U)*x,v.y=this.land.height(v.x,v.z),v}phase(f){return f/this.period*2*k+.44}turnPlan(f){return LV(this.phase(f),this.motionSeed)}sway(f){let{phase:x,width:v,center:U}=this.turnPlan(f);return(U-v*Math.sin(x))*this.width(f)*L(f/15)*L((this.length-f)/24)}demo(f){return this.shifted(f,this.sway(f))}poseAt(f,x){let v=this.width(f),U=x?this.shifted(f,x.x*v):this.demo(f),g=this.demo(f-1.8),V=this.demo(f+1.8),e=x?this.heading(f)+x.yaw*v:Math.atan2(V.x-g.x,V.z-g.z),D=this.length-f,T=x?Math.asin(J(x.steer,-1,1)):this.phase(f),h=v*L((this.length-f)/12),y=Math.asin(J(Math.sin(T)*h,-1,1)),u=x?T*2/k:h===1?T*2/k:(Math.cos(T)<0?k-y:y)*2/k;if(this.isLift){let i=Rg(u);return{loc:U,yaw:e,body:i,remain:D,d:f,stamp:u,...this.support.solve(this.land,U,e,i)}}return{loc:U,yaw:e,remain:D,d:f,stamp:u,...PV(this,this.support,f,U,e,T,u,x?v:h,!!x)}}},$2=[{name:"马特洪峰",local:"Matterhorn",x:-7951,z:2327},{name:"山顶酒店",local:"Kulmhotel",x:1732,z:1515},{name:"利菲尔山",local:"Riffelberg",x:-481,z:464},{name:"罗滕博登",local:"Rotenboden",x:310,z:1398},{name:"吊椅上站",local:"Gifthittli",x:1077,z:1213}];var wT={stance:[["lt","板尖朝前","re","留出脚距"],["lk","膝盖放松","re","脚踝可动"],["lh","双手前置","head","目光看远"],["hip","髋部随动","re","脚下居中"]],walk:[["head","看向终点","lt","双板顺直"],["le","左脚前送","re","右脚站稳"],["hip","身体跟上","le","左板落稳"],["re","右脚跟进","lt","保持方向"]],scoot:[["le","左板直放","re","右靴靠近"],["re","轻蹬地面","lk","保持弹性"],["hip","跟上左板","re","右脚离地"],["re","小步落地","le","板朝前"]],stairs:[["lr","双板横坡","re","下侧稳住"],["le","左板上移","re","右板保持"],["hip","身体跟上","le","左板踩实"],["re","右脚收回","lr","恢复平行"]],herring:[["rt","板头分开","lb","尾部留缝"],["le","左板前移","re","右脚抓雪"],["re","右板前移","le","左脚接稳"],["lt","慢慢合板","rk","小步收尾"]],fall:[["hip","偏离平衡","re","双脚随行"],["lh","收拢手臂","chest","保护躯干"],["hip","侧向着雪","rk","避免强扭"],["head","确认已停","re","不急起身"]],rise:[["head","停稳自查","rh","先别移动"],["rt","板在坡下","lb","横坡平行"],["hip","贴近雪板","lh","手掌支撑"],["le","抓稳上侧刃","hip","平稳起身"]],straight:[["head","先看停区","lt","检查方向"],["lt","两板对齐","hip","居中起滑"],["head","视线向前","rk","留出余量"],["lt","保持直线","chest","缓冲停稳"]],wedge:[["lt","小步直滑","rb","双板平行"],["lb","左尾打开","rb","右尾打开"],["lt","板尖不交叉","rb","保持小楔"],["lb","慢慢收尾","rt","回到平行"]],brake:[["head","看好停区","re","低速起滑"],["lb","渐开板尾","rt","留出间距"],["le","逐步加刃","rb","稳定开度"],["head","再看上方","hip","确认停稳"]],wedgeTurn:[["head","先看弯向","lb","小楔入弯"],["rk","右腿引导","le","内脚跟随"],["rt","向侧面转","hip","平稳随弯"],["le","逐步换边","re","松开旧刃"]],magic:[["rh","单手收杖","head","观察上带"],["rt","顺直上带","le","双脚平行"],["hip","站稳居中","head","看向出口"],["lt","向前滑离","rh","杖尖离带"]],chair:[["rh","单手收杖","lt","双板向前"],["head","回看来椅","le","停到标线"],["seat","靠后坐稳","bar","配合落杆"],["bar","见标抬杆","lt","板落雪再走"]],traverse:[["head","看上方来人","lt","选好斜线"],["rt","让板头带路","re","微松工作刃"],["re","右脚下侧板","lk","上侧腿调节"],["lt","板头朝山侧","hip","平稳收弧"]],sideSlip:[["le","上侧刃抓雪","rt","双板横住"],["le","逐步放平","re","两板同步"],["lt","头尾同行","hip","身体随板"],["re","逐渐加刃","lk","稳定停住"]],garland:[["head","选择斜线","re","脚下平衡"],["rt","向落线探","le","减小刃角"],["lt","回到横坡","rk","双腿引回"],["head","预留出口","rt","重复浅弧"]],stem:[["head","先看弯向","re","准备外脚"],["rb","右板尾打开","lt","保持滑动"],["rk","右脚接稳","lk","左腿跟着转"],["le","内板并回","rt","双板收圆"]],parallel:[["re","减小旧刃","hip","过渡到中间"],["lk","双腿引导","chest","上身稳定"],["re","右脚外板","lk","左腿收短"],["lt","把弧走圆","re","准备换边"]],stop:[["head","选定停区","rt","两板贴雪"],["lt","一起转横","rb","保留侧滑"],["re","增加抓雪","hip","平稳减速"],["head","看周围","le","停稳再动"]],poles:[["lh","左手在前","rh","右手在前"],["lh","左腕送杖","lp","杖尖在外"],["lp","轻点即离","re","脚下换边"],["rh","右腕接续","rp","观察落点"]],short:[["head","看清路线","chest","上身平稳"],["lk","双腿向左","re","右脚外板"],["hip","平稳过渡","le","松开旧刃"],["rk","双腿向右","le","左脚外板"]],carve:[["re","旧刃松开","le","双板过平"],["le","向左滚动","rb","板尾跟随"],["lk","内腿收短","re","外腿支撑"],["lt","沿弧收尾","hip","平稳释放"]],linked:[["re","右板带弧","lk","内腿收短"],["rk","右腿放松","le","两板趋平"],["le","左脚外板","rk","内腿调节"],["lk","左侧释放","head","确认出口"]],bumps:[["head","看向包后","rk","预留屈伸"],["lk","脚向上收","hip","躯干平稳"],["rt","过顶引向","lk","腿部调节"],["re","顺坡延伸","hip","恢复中间"]],carry:[["grip","并板收拢","heel","两端对齐"],["grip","找平衡点","lh","收稳双杖"],["head","注意周围","heel","留意板尾"],["grip","控制落板","tip","横向放稳"]]};function fT(w,f,x){let v=Math.min(3,Math.floor(4*w.u)),U=w.mirrored?0:1,g=w.legs[U],V=w.legs[1-U],e=(c,G)=>Ff(G,0,c.edge).applyQuaternion(c.rot).add(c.base),D=w.boards?.[0],T=c=>D?W(0,0,c).applyQuaternion(D.rot).add(D.base):V.hand,h=(1-mf(w.u).bar)*.66*Math.PI,y=w.hips.clone().add(W(0,-Af.y,-Af.z)),u={lh:g.hand,rh:V.hand,lk:g.knee,rk:V.knee,lr:g.sole,rr:V.sole,le:g.ankle,re:V.ankle,lt:e(g,.777),rt:e(V,.777),lb:e(g,-.74),rb:e(V,-.74),lp:g.tip,rp:V.tip,head:w.head,hip:w.hips,chest:w.hips.clone().lerp(w.neck,.7),seat:y,bar:y.clone().add(W(.33,.495-.13*Math.cos(h)+.737*Math.sin(h),-.22+.737*Math.cos(h)+.13*Math.sin(h))),grip:T(.035),tip:T(.8),heel:T(-.78)},[i,d,t,F]=(wT[w.id]||wT.stance)[v];if(x){if(!w.kit.left||!w.kit.right||w.boards)return[];i="lr",t="rr",d="左脚",F="右脚"}let E=c=>w.mirrored?c.replace(/左右|左|右/g,G=>G==="左"?"右":G==="右"?"左":G):c,$=u[i],C=u[t],S=$.clone().project(f).x>C.clone().project(f).x?1:-1;return[[$,E(d),S,-35],[C,E(F),-S,C.y<.13?-28:27]]}var xT="./media/stations-BHVWA6SF.bin";async function vT(){let w=await fetch(xT);if(!w.ok)throw new Error("建筑分片未能读取");let f=await w.arrayBuffer(),x=new DataView(f);if(f.byteLength!==386200||x.getUint32(0)!==1128809009)throw Error("建筑分片校验失败");return x}function UT(w,f){let x=[],v=[],U=[],g=[],V=w.getUint32(4,!0),e=8,D=W(),T=W(),h=W(),y=W(),u=W(),i=W();for(let E=0;E<V;E++){let $=w.getUint8(e),C=w.getUint8(e+1),S=w.getUint16(e+2,!0),c=W(w.getFloat32(e+4,!0),w.getFloat32(e+8,!0),w.getFloat32(e+12,!0)),G=w.getFloat32(e+16,!0),z=f.daylight(c.x,c.z);e+=20;let X=I=>{I.set(w.getInt16(e,!0)/100,w.getInt16(e+2,!0)/100,w.getInt16(e+4,!0)/100).add(c),e+=6};for(let I=0;I<S;I++){X(D),X(T),X(h),y.crossVectors(i.subVectors(T,D),u.subVectors(h,D)).normalize(),u.set(-y.z,0,y.x).normalize(),(u.x<-.03||Math.abs(u.x)<.03&&u.z<0)&&u.negate();for(let H of[D,T,h])x.push(H.x,H.y,H.z),g.push(...y.toArray()),v.push(i.subVectors(H,c).dot(u),H.y-G),U.push($,C,z)}}if(e!==w.byteLength)throw Error("建筑几何长度不一致");let d=new Xw;for(let[E,$,C]of[["position",x,3],["aWall",v,2],["aInfo",U,3],["normal",g,3]])d.setAttribute(E,new Yw($,C));let t=new uw({side:rw,uniforms:{sunDir:{value:f.sun}},vertexShader:`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  attribute vec2 aWall; attribute vec3 aInfo;
  varying vec2 w; varying vec3 ni; varying vec3 n; varying vec3 at;
  void main(){
   w=aWall;ni=aInfo;n=normal;at=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   #include <logdepthbuf_vertex>
  }`,fragmentShader:`
  #include <common>
  #include <logdepthbuf_pars_fragment>
  varying vec2 w; varying vec3 ni; varying vec3 n; varying vec3 at;
  uniform vec3 sunDir;
  void main(){
   #include <logdepthbuf_fragment>
   vec3 face=normalize(n+vec3(0.000001))*(gl_FrontFacing?1.:-1.);
   vec3 view=normalize(cameraPosition-at);
   if(dot(view,face)<0.)face=-face;
   float elevation=ni.z;
   float lambert=max(0.,dot(face,sunDir))*mix(.22,1.,elevation);
   vec3 light=mix(vec3(.48,.60,.83),vec3(1.12,1.075,1.04),lambert);
   vec3 solid=ni.y>1.5?vec3(.66,.57,.49):ni.y>.5?vec3(.54,.58,.63):vec3(.55,.41,.32);
   float dist=distance(cameraPosition,at);
   float s=ni.y>.5&&ni.y<1.5?1.:0.;
   float detail=1.-smoothstep(.35,1.55,fwidth(w.x)+fwidth(w.y));
   vec2 wall=vec2(w.x/(2.32-.64*s),w.y/(3.14+.24*s));
   vec2 f=abs(fract(wall)-.5);
   float cover=step(f.x,.269+s*.18)*step(f.y,.266+.118*s)*smoothstep(.5,1.3,w.y);
   vec3 trim=vec3(.135,.165,.205);vec3 glass=mix(vec3(.15,.215,.27),vec3(.52,.694,.84),clamp(.7-.9*view.y,0.,1.));
   float pane=step(.024,f.x)*step(.029,f.y)*step(f.x,.238+.175*s)*step(f.y,.235+s*.114);
   vec3 col=mix(solid,mix(trim,glass,pane),cover);
   float slat=smoothstep(.5,.92,cos(w.y*32.));
   col*=1.-slat*.14*(1.-cover);
   col=mix(solid*.87,col,detail);
   if(ni.x>.5||abs(n.y)>.55){
    col=mix(vec3(.12,.15,.19),vec3(.977,.991,1.),smoothstep(.35,.67,face.y));
   }else if(s>.5&&fract(wall.y)>.92)col=mix(col,vec3(.73,.13,.10),detail);
   col*=light;
   col=mix(col,vec3(.684,.798,.916),1.-exp(-dist*.00021));
   gl_FragColor=vec4(col,1.);
  }`}),F=new gw(d,t);return F.name="swissBUILDINGS3D • surveyed geometry",F}var xv=793,vv=1278,nx=-1.45,eT=.084,vU=W(Math.sin(nx),-eT,Math.cos(nx)).normalize(),PU=W(Math.cos(nx),0,-Math.sin(nx)),n3=vU.clone().cross(PU).normalize(),Q3=new Tv().setFromRotationMatrix(new Mw().makeBasis(PU,n3,vU)),a3=W(xv,0,vv),gT=w=>W(xv,0,vv).addScaledVector(vU,w),pU=38,xU=class w{constructor(f,x){this.land=f;N(this,"world",new _w);N(this,"cam",new Rf(28,1,.07,36e3));N(this,"buildings");N(this,"center",a3.clone());N(this,"sky",new Xg(15661055,16250879,1.55));N(this,"main",new Hg(16775407,1.78));N(this,"fog",new Ev(10338278,58e-6));N(this,"state","");this.center.y=f.rawHeight(xv,vv)+.13;let v=[gT(-69),gT(69)];f.setPistes([...wU.paths.map(U=>fU(U.line)),fU(v.map(U=>[U.x,U.z]))]),this.buildings=UT(x,f),this.main.position.copy(f.sun).multiplyScalar(5),this.world.fog=this.fog,this.world.add(f.root,this.buildings,this.sky,this.main);for(let U of f.root.children){if(!(U instanceof gw)||U===f.sky)continue;let g=U.geometry.boundingSphere;if(!g||Math.hypot(g.center.x-xv,g.center.z-vv)>g.radius+pU+20)continue;let V=U.geometry.getAttribute("position");for(let e=0;e<V.count;e++){let D=V.getX(e)-xv,T=V.getZ(e)-vv,h=Math.hypot(D,T);if(h>pU+17)continue;let y=this.center.y-eT*(D*Math.sin(nx)+T*Math.cos(nx));V.setY(e,jf.lerp(y,V.getY(e),L((h-pU)/17)))}V.needsUpdate=!0,U.geometry.computeBoundingSphere()}}static async create(){let[f,x]=await Promise.all([mv(),vT()]);return new w(f,x)}draw(f,x,v,U){let g=this.land.setAtmosphere(U);this.state!==U&&(this.state=U,this.sky.intensity=g.skyScale*1.55,this.main.intensity=g.keyScale*1.78,this.sky.color.setHex(g.skyColor),this.main.color.setHex(g.keyColor),this.fog.density=g.fogDensity,this.fog.color.setHex(g.fogColor),ZV(this.buildings,g));let V=Q3.clone().multiply(n(0,v.yaw)),e=this.center.clone().addScaledVector(PU,v.x).addScaledVector(vU,v.z);return this.cam.aspect=x.aspect,this.cam.fov=x.fov,this.cam.position.copy(x.position).applyQuaternion(V).add(e),this.cam.quaternion.copy(V).multiply(x.quaternion),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(!0),f.render(this.world,this.cam),{sun:this.land.sun.clone().applyQuaternion(V.invert()),setting:g}}dispose(){this.land.dispose(),Dx(this.world)}};function MU(w){return["stance","straight","wedge","brake","wedgeTurn","traverse","sideSlip","garland","stem","parallel","stop","poles","short","carve","linked","rules","conditions","rescue","scoot","walk","herring","stairs","fall","rise","carry"].includes(w)}function VT(w,f,x){return w!=="conditions"?x:["clear","mist","snow","mist"][Math.min(3,Math.floor(J(f)*4))]}var _U=xx*sx;function TT(w){let f=w;return()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296}function m3(){let w=TT(59113),f=new fx,x=[],v=[],U=[],g=(e,D,T,h,y,u)=>(x.push(e,D,T),v.push(h,y,u),x.length/3-1);for(let e=0;e<8;e++){let D=e*Math.PI/4,T=D+Math.PI/4,h=g(0,.986,0,0,0,0),y=.014;U.push(h,g(Math.cos(D)*y,0,Math.sin(D)*y,0,0,0),g(Math.cos(T)*y,0,Math.sin(T)*y,0,0,0))}for(let e=0;e<14;e++){let D=e/14,T=.149+.849*D,h=.23*(1-D)**.76+.017,y=e<8?8:e<11?7:5,u=e*2.399+w()*.4;for(let i=0;i<y;i++){let z=function(j,Y,R,Q,b){let q=j*$,Z=Y*E,a=S-C*j*(1.4-.45*j)+c*Math.pow(Math.max(j-.74,0)*3.85,2)+R;return g(t*q+F*Z,a,F*q-t*Z,Q,G*(.71+.29*j),b)};var V=z;let d=u+Math.PI*2*(i+.23*w())/y,t=Math.cos(d),F=Math.sin(d),E=h*(.31+.183*w()),$=h*(.63+.5*w()),C=(.088+.496*w())*$+.017,S=T+w()*.055-.028,c=.006+w()*.017,G=.81+.19*w(),X=z(.24,0,.01,.12,0),H=[[-.016,0],[.18,.65],[.3,.58],[.57,1],[.57,.56],[.86,.69],[.72,.21],[1.018,.185],[1.05,0],[.923,-.38],[.71,-.255],[.835,-.72],[.54,-.57],[.63,-.96],[.287,-.54],[.21,-.7]].map(([j,Y],R)=>z(j+.05*w(),Y*(.9+.32*w()),-(.005+.024*(1-D))*(R%2?.69+w():.12+w()*.35),-.17,0));for(let j=0;j<H.length;j++)U.push(X,H[j],H[(j+1)%H.length]);let s=.013+.023*(1-D),r=z(.535,0,s*1.27,1,1),B=-1,A=-1;for(let j=0;j<9;j++){let Y=j*Math.PI*2/9,R=Math.sin(Y),Q=.64+.53*w(),b=.52+.47*Q*Math.cos(Y),q=R*Q*(.94-.35*b),Z=.04+.31*w(),a=z(b,q,s*Z,R*.375+.52,.93),m=z(.96*b,q*.92,-s*.23,R*.32-.04,.45);if(j===0){B=a,A=a;continue}U.push(r,B,a,B,B+1,a,a,m,B+1),B=a}U.push(r,B,A,B,B+1,A,A,A+1,B+1)}}for(let e=0;e<6;e++){let D=e*Math.PI/3,T=D+Math.PI/3,h=.019;U.push(g(.001,.987,-.003,.63,1,.76),g(Math.cos(D)*h,.917,Math.sin(D)*h,.29,.85,.65),g(Math.cos(T)*h,.917,Math.sin(T)*h,.29,.95,.69))}return f.setAttribute("position",new Yw(x,3)),f.setAttribute("tint",new Yw(v,3)),f.setIndex(U),f}function wg(w,f){let x=TT(11682),v=[];for(let i of[-1,1])for(let d=0;d<3;d++){let t=[10,9,9][d];for(let F=0;F<t;F++){let E=(F+.92*x()+.59*Math.sin(F*2.06))*_U/t,$=i*(35.4+d*4.91+x()*5.83),C=(2.87+x()*2.26)*(1+.082*d);v.push({x:$,z:E,height:C,radius:.87+x()*.33,turn:Math.PI*2*x(),tint:x()})}}v.push({x:-34.5,z:29.5,height:5.27,radius:1.16,turn:1.8,tint:.11},{x:-31.97,z:27.4,height:3.86,radius:.95,turn:.18,tint:.61},{x:-34.41,z:25.2,height:4.352,radius:1.11,turn:4.83,tint:.39});let U=m3(),g=v.length*5,V=new af(new Float32Array(g*4),4),e=new af(new Float32Array(g*4),4);V.setUsage(yf),e.setUsage(yf),U.setAttribute("anchor",V),U.setAttribute("variation",e),U.instanceCount=0;let D=new uw({side:rw,transparent:!0,depthWrite:!0,forceSinglePass:!0,uniforms:{frost:{value:f}},vertexShader:`
    attribute vec3 tint;
    attribute vec4 anchor;
    attribute vec4 variation;
    varying vec3 local; varying vec3 colour;
    varying float height;
    varying float mist;
    void main(){
     mat2 turn=mat2(variation.x,variation.y,-variation.y,variation.x);
     float aridity=sin(dot(turn[0],vec2(5.73,7.49))+position.y*18.);
     vec2 twig=turn*position.xz*anchor.w*variation.z*(1.+aridity*.084);
     twig+=turn[0]*(position.y-.5)*.032*anchor.w;
     float face=dot(position,vec3(83.2,45.4,37.5));
     twig+=anchor.w*.0055*vec2(sin(face*3.22),cos(face*4.52));
     local=position;
     height=position.y+.0071*sin(face*1.502);
     vec3 world=anchor.xyz+vec3(twig.x,height*anchor.w,twig.y);
     vec4 cv=modelViewMatrix*vec4(world,1.);
     gl_Position=projectionMatrix*cv;
     
     float direct=dot(normalize(twig+vec2(.0001)),vec2(-.64,.77));
     float shade=clamp(.22+.72*tint.x+.27*direct,.0,1.);
     vec3 leaves=mix(vec3(.039,.099,.159),vec3(.125,.217,.285),shade);
     vec3 snow=mix(vec3(.407,.533,.719),vec3(1.17,1.24,1.335),shade);
     colour=mix(leaves,snow,tint.z)*tint.y*mix(.81,1.04,smoothstep(.04,.83,height));
     mist=variation.w;
    }`,fragmentShader:`
    uniform sampler2D frost;
    varying vec3 local; varying vec3 colour;
    varying float height;
    varying float mist;
    void main(){
     if(height<.094)discard;
     vec2 uv=local.xy+local.zy*vec2(.73,.79);
     vec3 pattern=texture2D(frost,uv*.415).rgb;
     float cluster=texture2D(frost,uv*.124).r;
     float mask=pattern.b*.64+cluster*.36;
     float shade=mix(.60,1.32,mask);
     float twigs=smoothstep(.45,.55,pattern.r)*smoothstep(.38,.46,cluster);
     if(mask<.235&&pattern.r<.522)discard;
     vec3 far=mix(vec3(.73,.825,.94),vec3(.47,.614,.769),height);
     vec3 rgb=mix(colour*shade+vec3(.085,.090,.104)*twigs,far,mist);
     float base=smoothstep(.079,.185,height);
     float coverage=pow(1.-smoothstep(.33,.806,mist-.13*(mask-.5)),2.18);
     if(coverage<.01)discard;
     gl_FragColor=vec4(mix(vec3(.50,.63,.80),rgb,base),coverage);
    }`}),T=new fx;T.setAttribute("anchor",V),T.setAttribute("variation",e),T.setAttribute("position",new Yw([-1,0,-1,-1,0,1,1,0,-1,1,0,1],3)),T.setIndex([0,1,2,1,2,3]);let h=new uw({transparent:!0,depthWrite:!1,depthTest:!0,side:rw,forceSinglePass:!0,vertexShader:`
   attribute vec4 anchor;
   attribute vec4 variation;
   varying vec2 pos;
   varying float amt;
   void main(){
    pos=position.xz;
    vec3 plane=vec3(.47*pos.x+.21,.085,.38*pos.y-.097);
    amt=1.-smoothstep(.22,.86,variation.w);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(anchor.xyz+plane*anchor.w,1.);
   }`,fragmentShader:`
   varying vec2 pos;
   varying float amt;
   void main(){
    float a=1.-smoothstep(.112,1.,length(pos));
    gl_FragColor=vec4(.275,.465,.696,amt*a*.274);
   }`}),y=new gw(T,h);y.frustumCulled=!1,y.renderOrder=-52,y.name="ARC • grove shade",w.add(y);let u=new gw(U,D);return u.name="ARC • seeded alpine fir belt",u.frustumCulled=!1,u.renderOrder=-45,w.add(u),(i,d,t,F,E)=>{if(d.studio){u.visible=y.visible=!1;return}let $=E?.yaw??Ix(i),C=Math.cos($),S=Math.sin($),c=E?.x??-dv*Math.sin(i*$v),G=E?.z??i*sx,z=t.position.x,X=t.position.z,I=t.matrixWorld.elements,H=-I[8],s=-I[10],r=Math.hypot(H,s);if(r<.217){u.visible=y.visible=!1;return}let B=1/t.projectionMatrix.elements[0]/r,A=0;for(let j of v){let Y=Math.round((G-j.z)/_U);for(let R=Y-2;R<=Y+2;R++){let Q=j.x-c,b=j.z-G+R*_U,q=C*Q-S*b,Z=S*Q+C*b,a=q-z,m=Z-X,l=(H*a+s*m)/r;if(l<0||Math.abs(a*s-m*H)>r*((l+3)*B+3))continue;let O=Math.hypot(a,m);if(O>52)continue;let _=Math.max(0,Math.min(1,(O-28)/27)),fw=Math.max(0,Math.min(1,(O-45)/7)),M=fw*fw*(3-2*fw),hw=t.position.y-(F+.012)*O;V.setXYZW(A,q,hw-.104*j.height,Z,j.height),e.setXYZW(A,Math.cos(j.turn+$),Math.sin(j.turn+$),j.radius,.135+.225*_+.056*j.tint+.577*M),A++}}U.instanceCount=T.instanceCount=A,u.visible=y.visible=A>0,A>0&&(V.needsUpdate=e.needsUpdate=!0)}}function DT(w,f,x=!1,v=-.41,U=!1){let g=hU(w,f,x&&!U,U),V=cv(f,g),e=Ff(v,Math.tanh(14*g),V.edge).applyQuaternion(V.rot).add(V.base);return e.y=0,Ig(w,e)}var ux=1024,o3=-.72;function k3(){let w=new Float32Array(4*ux*6);for(let f=0;f<6;f++){let x=f%2===0?-1:1,v=f>=2&&f<4,U=f>=4;for(let g=0;g<ux;g++){let V=g*xx/ux,e=DT(V,x,v,o3,U),D=hU(V,x,v,U),T=(f*ux+g)*4;w[T]=e.x,w[T+1]=e.z-sx*V,w[T+2]=D,w[T+3]=D*D*(1-.29*x*D)}}return w}function l3(){let w=new Zw(k3(),ux,6,Pw,Vv);return w.name="ARC • loaded edges (XZ) and bend",w.minFilter=w.magFilter=gv,w.generateMipmaps=!1,w.needsUpdate=!0,w}var hT=`
 uniform sampler2D edges;
 uniform float seconds;
 uniform float example;
 uniform vec3 poseInSlope;  // world x, cos(yaw), sin(yaw)
 const float hz=${ux/xx}.0;
 const float fall=${sx};
 vec4 contact(float side,float atTime){
   float entry=atTime*hz;
   int cell=int(floor(entry)),row=int(side+example);
   vec4 a=texelFetch(edges,ivec2(cell & ${ux-1},row),0);
   vec4 b=texelFetch(edges,ivec2((cell+1)& ${ux-1},row),0);
   vec4 p=mix(a,b,fract(entry));
   p.xy+=vec2(-poseInSlope.x,(atTime-seconds)*fall);
   return p;
 }
 vec2 localXZ(vec2 point){
  return mat2(poseInSlope.y,poseInSlope.z,-poseInSlope.z,poseInSlope.y)*point;
 }
`;function q3(w,f){let v=[],U=[];for(let D=0;D<2;D++){let T=v.length/3;for(let h=0;h<=236;h++){let y=T+h*2;v.push(h/236,-1,D,h/236,1,D),h<236&&U.push(y,y+2,y+1,y+1,y+2,y+3)}}let g=new Xw;g.setAttribute("position",new Yw(v,3)),g.setIndex(U);let V=new uw({side:rw,transparent:!0,depthWrite:!1,uniforms:f,vertexShader:hT+`
   uniform float marking;
   varying vec3 shade;
   void main(){
    float side=position.z;
    float stamp=seconds-position.x*1.975;
    vec4 p=contact(side,stamp);
    vec2 tangent=normalize(contact(side,stamp+.002).xy-contact(side,stamp-.002).xy);
    float w=mix(.071,.055,marking);
    vec2 xz=localXZ(p.xy+position.y*w*vec2(tangent.y,-tangent.x));
    vec4 cv=modelViewMatrix*vec4(xz.x,.00038,xz.y,1.);
    gl_Position=projectionMatrix*cv;
    shade=vec3(position.y,position.x,(-cv.z)/max(.36,cameraPosition.y));
   }`,fragmentShader:`
   uniform float marking;
   varying vec3 shade;
   float ridge(float d,float s){d/=s;return exp(-d*d);}
   void main(){
    float u=shade.x,age=shade.y;
    float fade=smoothstep(.0,.002,age)*(1.-smoothstep(.54,1.,age))*(1.-smoothstep(8.,13.5,shade.z));
    float fw=min(.57,fwidth(u));
    float groove=1.-smoothstep(.03,.31+.34*fw,abs(u));
    float lit=ridge(u-.38,.205)+.46*ridge(u+.41,.2);
    float weigh=max(.76*groove,lit);
    vec3 physical=mix(vec3(.423,.555,.73),vec3(1.,1.,1.),lit);
    vec3 guide=mix(vec3(.025,.335,.61),vec3(.245,.931,1.),groove);
    gl_FragColor=vec4(mix(physical,guide,marking),mix(weigh,1.-smoothstep(.21,.69+fw*.26,abs(u)),marking)*fade);
   }`});V.forceSinglePass=!0;let e=new gw(g,V);return e.name="ARC • paired edge grooves",e.frustumCulled=!1,e.renderOrder=-7,w.add(e),e}function K3(w,f){let v=new Xw,U=92605;function g(){return U=Math.imul(U,1664525)+1013904223>>>0,U/4294967296}let V=new Float32Array(3*3120),e=new Float32Array(4*3120);for(let h=0;h<3120;h++)V.set([g(),h%2,Math.floor(g()*5)+10],h*3),e.set([g(),g(),g(),g()],h*4);v.setAttribute("position",new Cw(V,3)),v.setAttribute("grain",new Cw(e,4));let D=new uw({transparent:!0,depthWrite:!1,uniforms:f,vertexShader:hT+`
   uniform float resolutionScale;
   attribute vec4 grain;
   varying vec3 detail;
   void main(){
    float age=fract(position.x+seconds*position.z*.25);
    float dt=age*4./position.z;
    float birth=seconds-dt,side=position.y;
    vec4 p=contact(side,birth);
    float rate=p.w;
    float up=(.29+1.79*pow(grain.x,3.2))*sqrt(rate);
    float h=.004+dt*(up-4.905*dt);
    if(h<=0.||rate<.016){
     gl_PointSize=1.;gl_Position=vec4(3.,3.,3.,1.);detail=vec3(0.);return;
    }
    vec2 v=normalize(contact(side,birth+.003).xy-contact(side,birth-.003).xy);
    vec2 outwards=vec2(v.y,-v.x);
    float along=(3.5+4.2*grain.w)*dt+.25*grain.y;
    float lift=-p.z*dt*(.41+grain.z*1.5)+.044*(grain.y-.5);
    vec2 xy=localXZ(p.xy+along*v+outwards*lift);
    vec4 cv=modelViewMatrix*vec4(xy.x,h,xy.y,1.);
    gl_Position=projectionMatrix*cv;
    float soft=step(.81,grain.w);
    float diameter=mix(.0021+grain.z*.0092,(.046+.097*grain.z)*clamp(age*4.,.2,1.),soft);
    float pixels=diameter*resolutionScale/max(.1,-cv.z);
    gl_PointSize=clamp(pixels,1.,47.);
    float fade=(1.-smoothstep(.16,.99,age))*smoothstep(.0,.052,age)*smoothstep(.0,.017,h);
    detail=vec3(soft,clamp(rate*fade*mix(.97,.167,soft)*min(1.,pixels),0.,1.),.55+.45*grain.y);
   }`,fragmentShader:`
   varying vec3 detail;
   void main(){
    vec2 xy=gl_PointCoord-.5;
    float alpha=1.-smoothstep(mix(.223,.017,detail.x),.49,length(xy));
    vec3 colour=mix(vec3(.662,.826,1.),vec3(1.),detail.z);
    gl_FragColor=vec4(colour,alpha*detail.y);
   }`}),T=new Lw(v,D);return T.name="ARC • snow crystals",T.frustumCulled=!1,T.renderOrder=4,w.add(T),T}function ET(w){let f={edges:{value:l3()},seconds:{value:0},example:{value:0},poseInSlope:{value:new Bw},marking:{value:0},resolutionScale:{value:1100}},x=q3(w,f),v=K3(w,f);return(U,g,V,e,D,T)=>{if(x.visible=v.visible=!g.studio,g.studio)return;let h=Fv(U,xx),y=Ix(h);f.seconds.value=h,f.example.value=g.late?4:e?2:0,f.poseInSlope.value.set(-dv*Math.sin(h*$v),Math.cos(y),Math.sin(y)),f.marking.value=V?1:0,f.resolutionScale.value=.5*D*T.projectionMatrix.elements[5]}}function L3(w){return()=>(w=w*1664525+1013904223>>>0)/4294967296}function yT(){let w=L3(311822),f=new Uint8Array(512*512*4);for(let v=0;v<f.length;v++)f[v]=w()*255;let x=new Zw(f,512,512,Pw);return x.wrapS=x.wrapT=gf,x.magFilter=Hw,x.minFilter=ev,x.generateMipmaps=!0,x.needsUpdate=!0,x}function uT(w,f=!1){let x=new ix(w);return f&&(x.wrapS=gf),x.needsUpdate=!0,x}function iT(w,f,x){let v={inverseLens:{value:new Mw},eye:{value:W()},mainPlate:{value:uT(f.ridge)},horizon:{value:uT(f.wide,!0)},hashMap:{value:x},orientation:{value:new lw},travel:{value:new lw},shoe:{value:new qw},lab:{value:0},aim:{value:new Bw}},U=new uw({uniforms:v,depthTest:!1,depthWrite:!1,vertexShader:`
   uniform mat4 inverseLens;
   varying vec3 ray;
   varying vec2 screen;
   void main(){
    screen=position.xy;
    vec4 fp = inverseLens * vec4(position.xy,1.0,1.0);
    ray = fp.xyz;
    gl_Position=vec4(position.xy,0.99999,1.);
   }`,fragmentShader:`
   varying vec3 ray; varying vec2 screen;
   uniform sampler2D mainPlate,horizon,hashMap;
   uniform vec3 eye;
   uniform vec2 orientation,travel;uniform vec3 aim;
   uniform vec4 shoe;
   uniform float lab;
   const float tau = 6.28318530718;
   float bell(float x){return exp(-x*x);}
   float angle(float u){return mod(u+3.14159265,tau)-3.14159265;}
   vec3 mountains(vec3 dir){
    // The wide plate and neighbouring panorama meet at the forest. At
    // treetop height the wipe is narrow, easing into a wider blend in sky.
    float field=angle(atan(dir.x,-dir.z)+aim.x);
    float yaw=atan(orientation.y,orientation.x);
    float centre=angle(.565-aim.x-yaw*.214);
    float panoramic=smoothstep(.69,2.16,abs(centre));
    float aspect=aim.z*mix(1.,1.98,panoramic);
    float a=angle(centre+field*aspect);
    float h=asin(clamp(dir.y,-1.,1.))+aim.y;
    float u=.556+a*.533;
    float hiEdge=min(u,1.-u);
    // Centre the broad, open panoramic valley ahead of the skier. Its
    // equirectangular seam sits entirely behind the primary mountain plate.
    float rear=angle(a-3.14159265);
    float lon=.5+.143*rear+.041*sin(rear);
    float overlap=1.-smoothstep(.016,.206,abs(hiEdge-.026));
    float pscale=max(.964,.396*aspect)+.29*overlap;
    float lat=.427+h*pscale+.044*smoothstep(.138,.344,abs(lon-.5))+.008*overlap;
    vec2 uvP=vec2(lon,lat);
    vec3 panorama=texture2D(horizon,uvP,.64).rgb;
    float air=h*mix(.756,1.,smoothstep(1.18,2.26,aim.z));
    vec3 highSky=mix(vec3(.145,.43,.787),vec3(.051,.219,.492),smoothstep(.194,.625,air));
    vec3 sunlitSky=mix(vec3(.714,.865,1.),highSky,smoothstep(.02,.222,air));
    // Match the ridge hue at the edge of the high-resolution vista.
    float width=.052;
    float edge=hiEdge+.018*sin(h*46.+a*2.3)+.007*cos(h*121.+a*17.);
    float highRes=smoothstep(.008,.008+width,edge);
    vec2 uv=vec2(u,.401+h*(1.416*aim.z));
    vec3 ridge=texture2D(mainPlate,uv,.32).rgb;

    vec3 pine=vec3(.72,.81,.92);
    vec3 colour=mix(panorama,ridge,highRes);
    // One sky across the two source views. A common atmospheric tint
    // suppresses the differently exposed image boundaries without reproducing
    // two overlapping ridges. A small colour difference near the tree line
    // is filtered using a broader band than the thin silhouette itself.
    float blue=smoothstep(.255,.35,colour.b-colour.r)*smoothstep(.723,.83,colour.b);
    float ridgeTop=1.-smoothstep(.018,.152,mix(abs(lon-.596),abs(u-.667),highRes));
    float crest=mix(.078,.123,ridgeTop);
    float wash=smoothstep(crest,crest+.039,air);
    wash=max(wash,blue*smoothstep(.066,.124,air));
    wash=max(wash,.562*overlap*smoothstep(-.007,.061,air));
    colour=mix(colour,sunlitSky,wash);
    return mix(colour,pine,.041+.051*(1.-smoothstep(-.055,.1,h)));
   }
   float ao(vec2 p){
    float r=bell(p.x/.17)*bell(p.y/.33);
    float contact=bell(p.x/.073)*(1.-smoothstep(.38,.85,abs(p.y)));
    return r*.21+contact*.315;
   }
   vec3 snow(vec2 pos,float dist){
    vec2 p=mat2(orientation.x,-orientation.y,orientation.y,orientation.x)*pos+travel;
    // Repeat in the direction of fall every full pair of bends.
    vec4 f=texture2D(hashMap,p*vec2(.78,31./41.));
    vec4 g=texture2D(hashMap,p*vec2(.153,6./41.));
    vec4 b=texture2D(hashMap,p*vec2(.055,1./41.));
    // All patterns are periodic on the 41 m path. Use the pixel footprint to
    // filter high-frequency grooves and sparks when looking along the piste.
    float waves=.46*sin(p.x*4.7+p.y*(tau*3./41.))+.54*sin(p.y*(tau*7./41.)-p.x*7.1);
    float grooves=p.x/.0328+(g.g-.5)*.091+.14*(b.r-.5)+waves*.022;
    float footprint=fwidth(grooves);
    float converge=1.-smoothstep(.145,.587,footprint);
    float sine=sin(tau*grooves);
    float corduroy=.040*sine-.017*(1.-2.*sine*sine)+.008*sin(tau*grooves*3.);
    float fresh=1.-smoothstep(3.,19.,dist);
    float flakes=.146*(f.r-.5)+.084*(g.r-.5)+.056*(b.b-.5);
    vec4 piste=texture2D(hashMap,p*vec2(.304,1./41.));
    float compact=.078*(piste.g-.5);
    float sparkle=smoothstep(.76,.99,f.g)*smoothstep(.46,.81,g.a)*converge;
    float seam=bell((abs(fract(p.x*.216+.53)-.5))/.015);
    float tone=(corduroy*converge+.0098*waves+flakes+compact-.022*seam)*(.68+.32*fresh);
    vec3 color=mix(vec3(.838,.901,.973),vec3(.884,.923,.977),fresh);
    color+=tone*vec3(1.05,.95,.85)+sparkle*.26;
    float ripples=(.5+.5*sin(p.y*tau*2./41.+p.x*.49+2.9*waves))*.8+b.b*.2;
    float cool=smoothstep(3.9,12.6,abs(p.x)+ripples*2.7);
    color-=cool*vec3(.063,.041,.016);
    // Close contact is independent of the directional shadow texel grid.
    color-=vec3(.57,.51,.4)*(ao(pos-shoe.xy)+ao(pos-shoe.zw));
    return color;
   }
   void main(){
    vec3 rd=normalize(ray);
    if(lab>0.5){
     vec3 base=mix(vec3(.695,.733,.774),vec3(.927,.94,.95),smoothstep(-1.05,.78,screen.y));
     base+=.058*exp(-1.7*dot(screen,screen));
     gl_FragColor=vec4(base,1.);return;
    }
    vec3 horizonCol=mountains(rd);
    float slope=-rd.y;
    float range=eye.y/max(.00023,slope);
    vec2 surface=eye.xz+rd.xz*range;
    vec3 nearCol=snow(surface,range);
    vec2 dir=normalize(rd.xz+vec2(.00001));
    float side=abs(dot(orientation,dir));
    float bank=smoothstep(.387,.525,side);
    float edge=aim.y-.010-.011*bank+.002*sin(20.*dir.x+13.*dir.y);
    float merge=smoothstep(edge,aim.y+mix(.07,-.004,bank),slope);
    if(eye.y>1.8)merge=mix(merge,1.,smoothstep(1.8,3.2,eye.y)*smoothstep(.05,.18,slope));
    gl_FragColor=vec4(mix(horizonCol,nearCol,merge),1.);
   }`}),g=new gw(new aw(2,2),U);g.frustumCulled=!1,g.renderOrder=-9999,w.add(g);let V=new gw(new aw(60,60),new iv({color:3562132,opacity:.57,depthWrite:!1}));V.rotation.x=-k/2,V.position.y=1e-4,V.receiveShadow=!0,V.renderOrder=-5,w.add(V);let e=new Mw,D=W();return(T,h,y,u,i)=>{let d=i?.yaw??Ix(T),t=i||sg(T),F=e.copy(y.matrixWorld);F.setPosition(0,0,0),v.inverseLens.value.multiplyMatrices(F,y.projectionMatrixInverse);let E=y.getWorldDirection(D),$=.116-.76*Math.max(0,.113-Math.asin(-E.y));v.aim.value.set(Math.atan2(-E.x,-E.z),$,2.26-Math.min(1,Math.max(0,(y.fov-22)/55))*1.08),v.eye.value.copy(y.position),v.lab.value=+h.studio,v.orientation.value.set(Math.cos(d),Math.sin(d)),v.travel.value.set(t.x,t.z);let[C,S]=h.legs;return v.shoe.value.set(C.base.x+.03*h.c,C.base.z,S.base.x+.03*h.c,S.base.z),V.position.y=h.studio&&u<3?.0359:1e-4,V.material.opacity=h.studio?.21:.5,$}}function k2(w,f){let x=yT(),v=iT(w,f,x),U=ET(w),g=wg(w,x);return(V,e,D,T,h,y,u=-1)=>{let i=Fv(V,xx),d=v(i,e,y,u);U(i,e,D.track,T,h,y),g(i,e,y,d)}}function WT(w,f){let x=yT(),v=iT(w,f,x),U=wg(w,x);return(g,V,e)=>{let D=v(0,g,V,-1,e);U(0,g,V,D,e)}}function O3(w){let f=new gw(new aw(1.21,.34),new Wf({map:Px("排队候椅","#1c4d7b"),alphaTest:.45,side:rw}));return f.position.set(w*1.94+.04,1.36,1.17),f.rotation.y=Math.PI/2,f}function FT(w){let f=new Fw,x=new Fw,v=new Fw;w.add(f,x,v);let U=Ie(4,!0),g=U.bar.mesh(.54,.15,!0);g.position.set(0,.495,-.22),f.add(U.bottom.mesh(.54,.2,!0),g);let V=new Aw,e=new Aw;V.box(0,-.04,2.495,1.44,.078,3.11,"#374650");let D=4.05-.94,T=new Aw().box(0,.001,0,1.406,.003,.029,"#4d6074").instances(58);x.add(T);let h=($,C,S)=>{let c=new gw(new aw(.66,.184),new Wf({map:Px(S,"#186393"),alphaTest:.5,side:rw}));c.position.copy(C),c.position.z-=.035,c.rotation.y=Math.PI,$.add(c);let G=c.clone();G.position.z+=.07,G.rotation.y=0,$.add(G)};for(let $ of[-1,1]){V.box($*.77,.004,2.495,.122,.021,3.16,"#efad1c"),V.box($*.853,.025,2.495,.055,.086,3.13,"#56606d");for(let C of[.94,4.05])V.rod(W($*.85,.023,C),W($*.85,.834,C),.032,"#40627b"),V.rod(W($*.85,.718,C),W($*.85,.93,C),.034,"#ec8729");for(let C of[1.16,1.76,2.36,2.96,3.56,3.88])V.box($*.57,.005,C,.073,.004,.117,"#e6c934",n(0,-$*.54));e.rod(W(1.8*$,0,0),W($*1.8,3.54,0),.084,"#C8DAE1"),e.rod(W(1.8*$,0,0),W($*1.8,1.2,0),.164,"#F06034"),e.box(1.94*$,1.375,1.17,.073,.64,1.38,"#284058"),e.box(1.94*$,1.72,1.17,.077,.053,1.42,"#ef722a");for(let C of[.55,1.79])e.box(1.94*$,.553,C,.065,1.106,.065,"#61717e")}e.rod(W(-1.89,3.49,0),W(1.89,3.49,0),.084,"#5d7488"),e.box(0,.001,0,3.4,.002,.19,"#1571C1"),e.box(0,.001,6.44,3.4,.002,.18,"#42A488"),e.rod(W(-.274,3.31,-7),W(-.274,3.31,11),.024,"#3c4c56"),x.add(V.mesh(.82,.08,!0)),v.add(e.mesh(.71,.17,!0)),h(x,W(-.85,.85,.94),"上  带"),h(x,W(-.85,.85,4.05),"滑  离"),h(v,W(-1.4,1.51,0),"上 椅 线");for(let $ of[-1,1]){let C=O3($);v.add(C)}let y=new aw(16,16,112,112);y.rotateX(-k/2);let u=new Fx({color:"#d8e7fb",roughness:.92,vertexColors:!0}),i=new gw(y,u);i.receiveShadow=!0,w.add(i);let d=y.getAttribute("position"),t=new Float32Array(d.count*3);for(let $=0;$<d.count;$++){let C=.733+Math.sin($*1.73)*.019;t.set([C,C,C],$*3)}y.setAttribute("color",new Cw(t,3));let F=new Mw,E=NaN;return($,C,S)=>{let c=C.u;if(f.visible=v.visible=$==="chair",x.visible=$==="magic",i.visible=$==="bumps",f.visible){let{seat:G,bar:z,lift:X}=mf(c),I=2.94*(1-L((c-.16)/.31)),H=2.98*L((c-.909)/.093),s=C.hips.z-Af.z;f.position.set(-.274,.594-Af.y+.349*X,s-.31*(1-G)-I-H),g.quaternion.copy(je(z)),v.position.set(-S.x,0,3.17-S.z)}if(x.visible){x.position.set(0,0,-S.z);for(let G=0;G<58;G++){let z=.94+(G*D/58+c*8*.876)%D;T.setMatrixAt(G,F.makeTranslation(0,0,z))}T.instanceMatrix.needsUpdate=!0,T.frustumCulled=!1}if(i.visible&&E!==c){E=c;for(let G=0;G<d.count;G++){let z=d.getX(G),X=d.getZ(G);d.setY(G,CU(c,z,X,C.mirrored)-4e-4)}d.needsUpdate=!0,y.computeVertexNormals()}}}var Uf=256,Qx=.145,N3=6200,$T=600,p3=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec4 randoms;
uniform sampler2D turns;
uniform float stamp,travel,rate,pixels,level,weather,lightness;
uniform float rewindPath[11];
uniform float startGap;
uniform float gust;
varying float alpha,style,spin;
varying vec3 tint;
vec4 sampleLog(float i,float row){
  float t=clamp(i,.0,254.);
  vec2 uv=vec2((floor(t)+.5)/256.,(row+.5)/4.);
  return mix(texture2D(turns,uv),texture2D(turns,uv+vec2(1./256.,0.)),fract(t));
}
void main(){
 float a=randoms.x,b=randoms.y,c=randoms.z,r=randoms.w;
 style=position.z;
 float puff=step(.5,style);
 float life=mix(.285+.385*r,.54+.41*b,puff);
 float phase=fract(stamp/life+a);
 float age=phase*life;
 float side=step(.5,position.x);
 float signX=side*2.-1.;
 // Reconstruct metres travelled since release instead of assuming a fixed speed.
 float cue=min(9.999,age*10.);
 int frameIndex=int(cue);
 float lengthBack=mix(rewindPath[frameIndex],rewindPath[frameIndex+1],fract(cue));
 float index=lengthBack<=startGap ? lengthBack/max(.0001,startGap):1.+(lengthBack-startGap)/.145;
 vec4 original=sampleLog(index,side);
 vec4 tangent=sampleLog(index,2.);
 vec4 sideway=sampleLog(index,3.);
 vec3 across=normalize(sideway.xyz+vec3(1.e-6));
 vec3 fore=normalize(tangent.xyz+vec3(1.e-6));
 vec3 up=normalize(cross(fore,across)+vec3(0.,1.e-5,0.));
 float turn=tangent.w;
 float edging=abs(turn);
 float launch=edging*(1.-step(0.,signX*turn)*.64);
 float outer=turn>=0.?-1.:1.;
 float pressure=(.18+1.12*pow(launch,1.16))*clamp(.57+rate*.046,.71,1.26);
 float turbulent=sin(13.*age+6.283*(b+c))*sin(5.94*age+6.283*a);
 pressure*=1.+.087*turbulent;
 float lateral=outer*(.19+1.47*fract(b*2.74+position.y*.675)+.95*c)*pressure;
 float vertical=.22+(.33+1.56*pow(r,2.35))*pressure+.43*c;
 float timeUp=age*(vertical-4.905*age);
 float land=1.-smoothstep(-.016,.065,-timeUp);
 float v0=clamp(timeUp,.0,1.1);
 float vel=.69+3.75*fract(c+.381*b);
 vec3 pos=original.xyz+fore*mix(.22,-.32,position.y);
 float sideways=age*lateral;
 pos+=across*(mix(sideways,sideways*.84,puff)+(.061+.35*age)*(c-.5));
 pos+=fore*age*mix(vel,vel*.48,puff);
 pos+=vec3(.99,.0,.154)*(gust*age*age*(.075+puff*.49));
 pos+=across*(turbulent*age*(.08+.18*puff));
 pos+=up*mix(v0+.011,.015+(.19+.61*r)*age*pressure,puff);
 float grain=mix(.0012,.0066,pow(b,5.))*(.53+.68*c);
 float radius=mix(grain,(.15+.68*phase)*(.62+r*.74),puff);
 vec4 eye=modelViewMatrix*vec4(pos,1.);
 gl_Position=projectionMatrix*eye;
 float dist=max(.02,-eye.z);
 float width=radius*pixels/dist;
 gl_PointSize=clamp(width,1.,mix(12.,156.,puff));
 float fade=1.-smoothstep(.28,1.,phase);
 alpha=mix(.79*land*min(1.,width*1.21),.147*(.71+.51*r),puff)*fade*pressure*level;
 alpha*=step(.01,original.w)*smoothstep(.28,.83,dist)*smoothstep(.0,.045,travel-lengthBack);
 if(alpha<.00031)gl_Position=vec4(2.,2.,2.,1.);
 vec3 sight=normalize(cameraPosition-pos);
 float scattering=pow(max(0.,dot(sight,normalize(vec3(-.52,-.67,-.52)))),5.);
 float facet=pow(abs(sin(age*31.+a*58.5+r*6.28)),17.)*step(.82,b);
 float crystal=(.055+.16*scattering+.286*facet+.092*step(.875,b))*lightness;
 tint=mix(vec3(.66,.78,.914),vec3(.976,.992,1.),.46+.54*c)+vec3(crystal);
 tint=mix(tint,mix(vec3(.779,.855,.947),vec3(.967,.991,1.),.43+.35*c+.22*scattering),puff*.89);
 tint=mix(tint,vec3(1.,.864,.70),weather*.2);
 spin=(r+age*(b-.47))*6.283;
 #include <logdepthbuf_vertex>
}
`,P3=`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 tint;
varying float alpha,style,spin;
uniform sampler2D pattern;
void main(){
 #include <logdepthbuf_fragment>
 vec2 pc=gl_PointCoord-.5;
 float co=cos(spin),si=sin(spin);
 vec2 xy=mat2(co,-si,si,co)*pc;
 float r=length(xy);
 float f=0.;
 if(style>.5){
   vec2 t=xy*.95+.5;
   float tex=texture2D(pattern,t).r+.51*texture2D(pattern,t*2.3).g;
   f=pow(max(0.,1.-2.08*r),1.3)*smoothstep(.22,1.,tex);
 }else{
   float shape=max(max(abs(xy.x)*.86+abs(xy.y)*.55,abs(xy.y)),abs(xy.x)*.88);
   f=1.-smoothstep(.18,.49,shape+.08*abs(xy.x));
 }
 if(alpha*f<.001)discard;
 gl_FragColor=vec4(tint,alpha*f);
}
`;function dT(w){return()=>(w=Math.imul(w,1664525)+1013904223>>>0)/4294967296}function M3(){let w=dT(98231),f=new Uint8Array(16384*4);for(let v=0;v<3;v++){let U=[9,19,44][v],g=Array.from({length:U*U},w),V=(e,D)=>g[e%U+D%U*U];for(let e=0;e<128;e++)for(let D=0;D<128;D++){let T=e*U/128,h=D*U/128,y=Math.floor(T),u=Math.floor(h),i=T-y,d=h-u;f[4*(D*128+e)+v]=Math.round(255*((1-d)*(V(y,u)*(1-i)+V(y+1,u)*i)+d*(V(y,u+1)*(1-i)+V(y+1,u+1)*i))),f[4*(D*128+e)+3]=255}}let x=new Zw(f,128,128,Pw);return x.minFilter=ev,x.magFilter=Hw,x.wrapS=x.wrapT=gf,x.generateMipmaps=!0,x.needsUpdate=!0,x}var _3=`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec2 vuv;
varying float strength;
uniform sampler2D grain;
uniform float shade;
void main(){
 #include <logdepthbuf_fragment>
 float s=vuv.x,t=vuv.y;
 vec3 tex=texture2D(grain,vec2(.33*s,t*.52)).rgb;
 float u=s+.077*(tex.g-.5);
 float trench=1.-smoothstep(.12,.48,abs(u));
 float peak=smoothstep(.15,.49,u)*(1.-smoothstep(.48,.96,u));
 float rim=(1.-smoothstep(.0,.19,abs(u+.43)));
 float snow=(.18+.69*tex.g+.21*tex.r);
 float opaque=clamp(trench*(.67+.42*tex.b)+peak*snow+.66*rim,0.,1.);
 vec3 colour=mix(vec3(.29,.485,.676),vec3(.985,.994,1.),smoothstep(-.14,.34,u));
 colour=mix(colour,vec3(.715,.841,.951),rim);
 colour*=mix(.78,1.,shade)+.105*(tex.r-.34);
 float fade=1.-smoothstep(18.,42.,distance(cameraPosition,vWorld));
 gl_FragColor=vec4(colour,strength*opaque*fade);
}
`.replace("varying float strength;","varying float strength; varying vec3 vWorld;"),wh=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying float strength; varying vec2 vuv;varying vec3 vWorld;
attribute float opacity;
void main(){
  vuv=uv;strength=opacity;vWorld=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  #include <logdepthbuf_vertex>
}
`,fg=[-1,-.43,-.13,.12,.4,.67,1],fh=[.002,.008,.002,.002,.016,.008,.002];function xg(w){let{body:f,loc:x,rot:v}=w,U=f.legs.map(g=>{let V=J(g.edge/.038,-1,1);return Ff(-.505,V,g.edge).applyQuaternion(g.rot).add(g.base).applyQuaternion(v).add(x)});return{d:w.d,val:f.c,loc:U,fore:w.fore,across:w.across}}function CT(w,f){let x=dT(908),v=M3(),U=new Float32Array(Uf*16),g=new Zw(U,Uf,4,Pw,Vv);g.minFilter=g.magFilter=gv,g.needsUpdate=!0;let V=N3+$T,e=new Float32Array(V*3),D=new Float32Array(V*4);for(let I=0;I<V;I++)e.set([I%2,x(),I<$T?1:0],I*3),D.set([x(),x(),x(),x()],I*4);let T=new Xw;T.setAttribute("position",new Cw(e,3)),T.setAttribute("randoms",new Cw(D,4));let h={rewindPath:{value:new Float32Array(11)},startGap:{value:Qx},gust:{value:0},turns:{value:g},pattern:{value:v},stamp:{value:0},rate:{value:1},travel:{value:0},pixels:{value:1e3},weather:{value:0},level:{value:1},lightness:{value:1}},y=new Lw(T,new uw({vertexShader:p3,fragmentShader:P3,uniforms:h,depthWrite:!1,transparent:!0}));y.name="Dry snow • ballistic grains and suspended powder",y.frustumCulled=!1,y.renderOrder=6,w.add(y);let u=new Xw,i=[],d=fg.length,t=Uf*d*2;for(let I=0;I<Uf-1;I++)for(let H=0;H<2;H++)for(let s=0;s<d-1;s++){let r=(I*2+H)*d+s,B=r+d*2;i.push(r,r+1,B,r+1,B+1,B)}let F=new Cw(new Float32Array(3*t),3),E=new Cw(new Float32Array(t),1),$=new Cw(new Float32Array(t*2),2);u.setAttribute("position",F),u.setAttribute("opacity",E),u.setAttribute("uv",$),u.setIndex(i);let C=new gw(u,new uw({uniforms:{grain:{value:v},shade:{value:1}},vertexShader:wh,fragmentShader:_3,transparent:!0,depthWrite:!1,side:rw,forceSinglePass:!0}));C.frustumCulled=!1,C.renderOrder=3,C.name="Ski ribbons • cut, displaced snow and raised lips",w.add(C);let S=[],c=new Map,G="",z=-1;function X(I,H,s,r,B,A,j,Y){let R=I.d,Q=H.id+String(s),b=H.originD??0;if((Q!==G||R<z-1e-5||R-z>5)&&(S=[],c.clear(),G=Q),z=R,s)(!S.length||R-S[0].d>=Qx)&&(S.unshift(xg(I)),S.length=Math.min(Uf,S.length));else{let m=Math.floor((R-b)/Qx);if(c.size>Uf*4)for(let _ of c.keys())(_<m-Uf||_>m+2)&&c.delete(_);let l=R-b-m*Qx>1e-5?m:m-1,O=Math.min(l+2,Uf);S.length=O,S[0]=xg(I);for(let _=1;_<O;_++){let fw=l-_+1,M=c.get(fw);M||(M=xg(H.poseAt(b+fw*Qx)),c.set(fw,M)),S[_]=M}}let q=0;for(let m=0;m<S.length;m++){let l=S[m],O=.27+.38*Math.abs(l.val),_=l.across;for(let fw=0;fw<2;fw++){let M=l.loc[fw],hw=f.height(M.x,M.z),vw=(m+Uf*fw)*4;U[vw]=M.x,U[vw+1]=hw+.009,U[vw+2]=M.z,U[vw+3]=1;let P=fw===0?-1:1;for(let K=0;K<d;K++){let xw=fg[K]*P*(.052+.029*Math.abs(l.val)),Vw=M.x+xw*_.x,Uw=M.z+xw*_.z,ew=hw+xw*_.y+fh[K]*(.5+.63*O);F.setXYZ(q,Vw,ew,Uw),$.setXY(q,fg[K],l.d),E.setX(q++,O*J((Uf-m)/32))}}U.set([l.fore.x,l.fore.y,l.fore.z,l.val],4*(2*Uf+m)),U.set([_.x,_.y,_.z,1],4*(3*Uf+m))}if(S.length<Uf)for(let m=S.length;m<Uf;m++)U[m*4+3]=0,U[(Uf+m)*4+3]=0;g.needsUpdate=!0,F.needsUpdate=!0,E.needsUpdate=!0,$.needsUpdate=!0,u.setDrawRange(0,Math.max(0,S.length-1)*(d-1)*12);let Z=f.daylight(I.loc.x,I.loc.z);C.material.uniforms.shade.value=Z;let a=Y?Y.time(R):R/(s?9:H.pace);h.rate.value=Y?Y.velocity(R):s?9:H.pace,h.stamp.value=a,h.pixels.value=r,h.travel.value=R-b,h.gust.value=(B==="snow"?1.98:.93)*(.93+.41*Math.sin(.79*a)+.13*Math.cos(1.96*a)),h.startGap.value=S.length>1?Math.max(1e-4,S[0].d-S[1].d):Qx;for(let m=0;m<=10;m++)h.rewindPath.value[m]=Y?R-Y.station(a-m*.1):h.rate.value*m*.1;h.level.value=J((R-b)/3)*J((H.length-R)/4)*(B==="snow"?1.28:1),h.weather.value=B==="gold"?1:0,h.lightness.value=Z,T.setDrawRange(0,A===0?2500:A===1?4800:V),y.visible=j&&S.length>1,C.visible=S.length>1}return{dust:y,ribbon:C,update:X,hide(){y.visible=C.visible=!1}}}var xh={parallel:5.6,carve:9,linked:9,short:6.3,garland:3.2,stem:3.4,poles:6.3};function tT(w){let f=new Fw,x=CT(f,{height:()=>0,daylight:()=>1});w.add(f);let v=(U,g,V)=>{let e=n(0,g.yaw);return{body:U,loc:W(g.x,0,g.z),d:V,fore:W(0,0,1).applyQuaternion(e),across:W(1).applyQuaternion(e),rot:e}};return(U,g,V,e,D,T)=>{let h=xh[U.id];if(f.visible=!!h&&!e,!f.visible)return;f.rotation.y=-g.yaw,f.position.copy(W(-g.x,0,-g.z).applyQuaternion(n(0,-g.yaw)));let y=uf(U.id)*h,u={pace:h,length:y,id:U.id+(U.mirrored?"-B":"-A"),poseAt:i=>{let d=J(i/y),t=qf(U.id,d,U.mirrored);return v(t,kf(U.id,d,U.mirrored),i)}};x.update(v(U,g,y*U.u),u,!1,V,T,1,!0),D&&(x.ribbon.visible=!1)}}var UU="#975735",gg="#c59161",Gx="#455066",zx="#145693",vh="#c3342c";function ST(w,f,x=.88){return new gw(new aw(x,x*.28125),new Wf({map:Px(w,f),transparent:!0,alphaTest:.3,side:rw}))}function ax(w,f,x,v,U=zx,g=1.52,V=0){let e=new Fw,D=new Aw().box(0,g*.5,0,.068,g,.068,UU).box(0,g,0,1.058,.32,.05,Gx).box(0,g+.172,0,1.083,.044,.084,"#fff"),T=ST(v,U,1.04);T.position.set(0,g,.026);let h=ST(v,U,1.04);h.position.set(0,g,-.026),h.rotation.y=k,e.add(D.mesh(.84,.05,!0),T,h),e.position.set(f,0,x),e.rotation.y=V,w.add(e)}function Uh(){let w=new Fw,f=new Aw;for(let V of[-1,1])f.box(V*.66,.865,0,.093,1.73,.095,UU),f.box(V*.66,.154,0,.144,.308,.144,Gx);f.box(0,1.204,.025,1.68,.964,.097,gg),f.box(0,1.718,0,1.78,.083,.19,UU),f.box(0,1.769,0,1.82,.034,.207,"#f8fbff");let x=document.createElement("canvas");x.width=890,x.height=484;let v=x.getContext("2d");v.fillStyle="#153757",v.fillRect(0,0,890,484),v.lineCap="round",v.lineJoin="round";for(let[V,e]of wU.paths.entries()){v.strokeStyle=e.grade==="easy"?"#45bcf2":"#ed7d66",v.lineWidth=10,v.beginPath();for(let[D,T]of e.line)v.lineTo(55+(D+650)*.344,83+(T-300)*.283);if(v.stroke(),V<3){let[D,T]=e.line[Math.floor(e.line.length*.68)],h=55+(D+650)*.344,y=83+(T-300)*.283;v.fillStyle="#eaf8ff",v.beginPath(),v.arc(h,y,23,0,2*k),v.fill(),v.fillStyle="#165176",v.font="bold 25px Arial",v.textAlign="center",v.fillText(e.number,h,y+9)}}v.textAlign="left",v.fillStyle="#fff",v.font="600 35px sans-serif",v.fillText("ZERMATT    /    教学示意",28,47),v.fillStyle="#ffdb90",v.font="600 23px sans-serif",v.fillText("集合点",70,71),v.fillText("Gornergrat",692,416),v.fillStyle="#fad750",v.beginPath(),v.arc(115,112,15,0,2*k),v.fill();let U=new yv(x);U.colorSpace=wx,U.anisotropy=8;let g=new gw(new aw(1.598,.88),new Wf({map:U}));return g.position.set(0,1.201,.075),w.add(f.mesh(.87,.08,!0),g),w}function gh(){let w=new Aw;for(let f of[-1,1])w.box(f*.67,.207,0,.084,.414,.427,Gx),w.box(f*.67,.038,0,.182,.068,.532,"#333a47");for(let f=0;f<4;f++)w.box(0,.43,(f-1.5)*.124,1.8,.062,.111,f%2?gg:UU,n(),.007);return w.mesh(.86,.03,!0)}function Ug(w,f,x,v=1){let U=new Fw,g=x===1?"_L":"_R",V=w.rig.rest[(f==="ski"?"Ski":"Boot")+g].o;for(let e of w.meshes){let D=e.name.split("__")[0];if(!(f==="ski"?["Board"+g,"Binding"+g]:["Boot"+g]).includes(D))continue;let T=e.geometry.clone();T.morphAttributes={},T.translate(-V.x,-V.y,-V.z);let h=new gw(T,e.material);h.castShadow=!0,h.receiveShadow=!0,U.add(h)}return U.scale.setScalar(v),U}function eh(w){let f=new Fw,x=new Aw;for(let v of[-.5,.5])x.box(v,.59,0,.052,1.18,.082,Gx),x.box(v,.05,0,.14,.083,.43,"#343b40"),x.rod(W(v,.11,-.14),W(v,.48,.026),.023,Gx);x.box(0,1.16,0,1.09,.091,.078,gg);for(let v=0;v<7;v++)x.box((v-3)*.14,1.205,.045,.023,.054,.176,"#394756");for(let v of[-1,1]){let U=Ug(w,"ski",v);U.position.set(v*.217,.835,.17),U.rotation.set(-1.642,v*.035,v*.04),f.add(U),x.rod(W(v*.43,.012,.08),W(v*.421,1.31,.11),.009,"#999897"),x.rod(W(v*.421,1.23,.11),W(v*.421,1.34,.11),.022,"#283344")}return f.add(x.mesh(.69,.16,!0)),f}function vg(w,f,x){let v=new jx,U=new Map,g=[];for(let V of w.meshes){let e=V.material;if(!U.has(e)){let T=e.clone();(e.name==="Jacket_Ripstop"||e.name==="Shell_Sewing")&&(T.map=null,T.color.set(x)),U.set(e,T)}let D=new uv(V.geometry,U.get(e));D.name=V.name,D.bind(v.skeleton,new Mw),D.frustumCulled=!1,D.castShadow=D.receiveShadow=!0,v.root.add(D),g.push(D)}return f.add(v.root),{rig:v,draw(V,e,D,T){v.root.position.set(V,0,e),v.root.rotation.y=D,v.set(T);for(let h of g){let y=h.name;h.visible=y.startsWith("Pole")||y.startsWith("Glove")?T.kit.poles:y.startsWith("OpenHand")?!T.kit.poles:!0,h.morphTargetInfluences?.length&&(h.morphTargetInfluences[0]=Math.abs(Math.tan(T.legs[y.includes("_L")?1:0].edge)/Math.tan(.931)))}}}}function cT(w,f,x,v,U){let g=new Fw,V=new Aw;for(let e=0;e<=5;e++){let D=(e/5-.5)*v;V.rod(W(D,0,0),W(D,1.12,0),.027,vh),V.rod(W(D,.91,0),W(D,1.066,0),.032,"#ff7036")}for(let e=0;e<10;e++)V.rod(W(-v/2,.126+e*.095,0),W(v/2,.126+e*.095,0),e===9?.022:.006,"#f85f25",void 0,5);for(let e=0;e<v;e+=.1)V.rod(W(e-v/2,.126,0),W(e-v/2,.98,0),.006,"#f85a25",void 0,5);g.rotation.y=U,g.position.set(f,0,x),g.add(V.mesh(.97,.02,!1)),w.add(g)}function zT(w,f){let x=new Fw,v=new Fw,U=new Fw,g=new Fw,V={kit:x,finish:x,rules:U,conditions:g,rescue:v};f.add(x,v,U,g);let e=Uh();e.position.set(-1.29,0,-.79),e.rotation.y=.329;let D=eh(w);D.position.set(1.19,0,-.77),D.rotation.y=-.26;let T=gh();T.position.set(-1.31,0,-.064),x.add(e,D,T);for(let E of[-1,1]){let $=Ug(w,"boot",E);$.position.set(-1.44+E*.115,.565,.05),$.rotation.y=.427,x.add($)}ax(x,1.54,-1.75,"集合点",zx,1.78,-.21);let h=new Aw;for(let E=0;E<10;E++)for(let $ of[-1,1]){let C=-9+2.2*E;h.rod(W(3.73*$,0,C),W(3.73*$,1.17,C),.035,"#3178b1"),h.rod(W(3.73*$,.76,C),W(3.73*$,1.02,C),.038,"#fff")}U.add(h.mesh(.8,.04,!0)),ax(U,-2.5,-1.8,"留出空间"),ax(U,2.25,3.23,"靠边观察",zx,1.45,k),cT(U,2.68,-2.15,3.26,.21);let y=vg(w,U,"#008daa");for(let E of[-1.45,1.45])ax(g,E,-1.18,E<0?"视线不清":"放慢速度",E>0?zx:"#9e3424");cT(g,4.21,3.2,2.24,-.11),ax(g,-2.21,5.9,"返回站区",zx,1.6,k);let u=new Aw;for(let E=0;E<11;E++){let $=-2.5+.1*E,C=6+E*3;u.rod(W($,0,C),W($,1.92,C),.04,zx),u.rod(W($,1.64,C),W($,1.92,C),.047,"#e35a29")}g.add(u.mesh());let i=vg(w,v,"#008daa"),d=vg(w,v,"#e4cd3b");ax(v,-1.62,-1.15,"A3 · 模拟",zx,1.61,.24);let t=new Aw;for(let E of[-1,1]){let $=Ug(w,"ski",E);$.position.set(-.715+E*.025,.731,-2.86),$.rotation.set(-k/2,0,E*.526,"ZXY"),v.add($)}t.box(0,.097,0,.65,.17,1.86,"#ef5c23",n(),.075),t.box(0,.17,0,.56,.072,1.68,"#474d58",n(),.03);for(let E of[-1,1])t.rod(W(E*.303,.14,-.78),W(E*.303,.14,1.34),.027,Gx),t.rod(W(E*.213,.031,-.82),W(E*.213,.031,.82),.036,Gx);let F=t.mesh(.68,.06,!0);return F.position.set(-2.14,0,1.47),F.rotation.y=.54,v.add(F),{dispose(){y.rig.skeleton.dispose(),i.rig.skeleton.dispose(),d.rig.skeleton.dispose()},update(E,$,C){for(let c of[x,v,U,g])c.visible=c===V[E];let S=Math.min(Math.floor($*4),3);if(E==="kit"||E==="finish"){let c=[[[W(-1.29,1.21,-.68),"确认集合点",-1,20],[W(1.22,1.15,-.76),"核对雪具",1,-22]],[[C.head,"头盔与雪镜",1,18],[C.legs[0].hand,"防水手套",-1,-27]],[[W(1.19,.84,-.6),"卡头与制动臂",1,-26],[W(-1.42,.57,0),"核对靴底",-1,25]],[[W(-1.25,1.22,-.6),"约定集合与回程",-1,-24],[C.hips,"活动热身",1,-35]]],G=[[[W(1.23,.9,-.64),"指定放板区",1,-28],[C.legs[0].ankle,"站稳再脱板",-1,-21]],[[W(-1.44,.671,0),"清雪晾干",-1,-30],[W(1.19,1.04,-.76),"分开存放",1,-24]],[[W(1.4,1.13,-.51),"核查板底与刃口",1,-18],[W(-1.38,.61,0),"检查鞋扣",-1,27]],[[W(-1.29,1.2,-.67),"回顾路线",-1,-14],[C.head,"记录一个问题",1,-24]]];return(E==="kit"?c:G)[S]}if(E==="rules"){let c=L(($-.176)/.588),G=-2.01+1.14*Math.sin(k*c),z=-5.2+13.5*c;return y.draw(G,z,.32*Math.cos(k*c),qf("straight",.35+$*.44)),[[W(G,.95,z),"前方与来人",-1,-34],[C.head,"观察后再动身",1,27]]}return E==="rescue"?(i.draw(1.52,1.37,-.376,qf("fall",1)),d.rig.root.visible=$>.69,d.rig.root.visible&&d.draw(-2.33,-.35,-.66,qf("stance",.51)),[[W(-.7,.965,-2.86),"上方警示",-1,-33],[W(1.5,.38,1.35),"等待专业救援",1,25]]):E==="conditions"?[[W(-1.42,1.52,-1.18),"观察标志",-1,-21],[C.head,"确认可视距离",1,32]]:[]}}}var If=(w,f,x)=>L((w-f)/(x-f));function Vh(){let w=new Aw,f="#177598",x="#7ee5e5";return w.ball(W(0,.064,.055),W(.041,.022,.077),f,n(.04),34),w.ball(W(0,.071,-.038),W(.042,.038,.071),f,n(-.19),30),w.ball(W(0,.073,-.089),W(.035,.039,.043),f,n(),24),w.ball(W(0,.113,-.037),W(.041,.045,.067),f,n(.64),28),w.rod(W(0,.099,-.062),W(0,.377,-.007),.036,f,.055,34),w.rod(W(0,.356,-.011),W(0,.365,-.009),.057,x,.057,34),w.rod(W(0,.335,-.015),W(0,.339,-.0142),.0555,x,.0555,34),w.ball(W(0,.054,.104),W(.04,.018,.024),x,n(),24),w.ball(W(0,.066,-.1),W(.034,.031,.027),"#ff9549",n(),22),w.mesh(.85,0,!1)}function GT(w){let f=new Fw,x=new Fw,v=new Fw,U=new Fw,g=new Fw,V=new Fw;f.add(x,v),x.add(U,g),v.add(V);let e=w.rig,D=e.rest.Boot_L.o.clone().add(W(0,-.105,.033)),T=e.rest.Ski_L.o,h=new zv(e);Hv(h,w.m,1,!0),sv(h.part("Binding","Ski_L"),w.m,!0);let y=Vh();x.add(y);let u=new Wg(W(-1),0),i=[],d=new Fw,t=new Fw,F=[new Fw,new Fw],E=[new Fw,new Fw],$=W(.055,.129,.084),C=W(0,.085,-.191),S=W(0,.102,-.042),c=[$,W(.057,.137,.035)];x.add(...F),v.add(...E),g.add(d,t);let G=new gw(new aw(.52,.68),new uw({vertexShader:"varying vec2 z;void main(){z=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 z;void main(){gl_FragColor=vec4(.094,.172,.269,.36*exp(-24.*z.x*z.x-12.*z.y*z.y));}",transparent:!0,depthWrite:!1}));G.rotation.x=-Math.PI/2,G.position.y=2e-4,f.add(G);for(let H of h.finish()){H.removeFromParent();let s=U,r=H.name.split("__")[0],B=["Binding","Brake1","Brake-1","HeelClamp"].includes(r);B&&(s=r==="HeelClamp"?V:r==="Binding"?v:E[r==="Brake1"?1:0]),r==="Cuff"&&(s=g),r==="Tongue"&&(s=d),r==="Belt"&&(s=t),r.startsWith("Buckle")&&(s=F[+r.slice(-1)]);let A=H.geometry,j=B?T:D;A.translate(-j.x,-j.y,-j.z),A.deleteAttribute("skinIndex"),A.deleteAttribute("skinWeight");let Y=H.material.clone();B||i.push(Y);let R=new gw(A,Y);R.castShadow=!0,R.receiveShadow=!0,s.add(R)}for(let H of w.meshes.filter(s=>s.name.startsWith("Board_L"))){let s=H.geometry.clone();s.morphAttributes={},s.translate(-T.x,-T.y,-T.z);let r=new gw(s,H.material);r.castShadow=!0,r.receiveShadow=!0,v.add(r)}function z(H,s,r){H.quaternion.copy(r),H.position.copy(s).sub(s.clone().applyQuaternion(r))}let X=!1;function I(H,s,r){let B=H==="boots",A=B&&r;if(A!==X){X=A;for(let Z of i)Z.clippingPlanes=A?[u]:null,Z.clipShadows=!0,Z.needsUpdate=!0}v.visible=!B;let j=If(s,.036,.21)-If(s,.517,.732),Y=If(s,.259,.483),R=B?.153*Math.sin(J((s-.76)/.24)*Math.PI):0;if(y.visible=B,B){x.position.setScalar(0),x.rotation.set(0,0,0);let Z=1-Y;y.rotation.x=.485*Z+R,y.position.set(0,.254*Z+.058*Math.sin(Y*Math.PI),-.122*Z)}else{let Z=If(s,.21,.455),a=If(s,.516,.659),m=If(s,.769,.867),l=If(s,.87,.986),O=.238+.042*Z-.28*a+.279*m;x.quaternion.copy(n(O));let _=W(0,.036,.147);x.position.copy(_).sub(W(0,0,.147).applyQuaternion(x.quaternion)),x.position.y+=.144*(1-Z)+.133*l,x.position.z+=-.061*(1-Z)-.082*l;let fw=If(s,.614,.683)-If(s,.748,.794);z(V,C,n(-1.09*(1-fw)));for(let M=0;M<2;M++)z(E[M],W(.036*(M?1:-1),.048,-.115),n(-.565*(1-fw),0,0));G.material.opacity=fw*.6}z(g,S,n(R)),z(d,W(0,.157,.035),n(B?.37*j:0)),z(t,W(0,.23,-.025),n(0,B?-.26*j:0));for(let[Z,a]of F.entries()){let m=B?If(s,.035+Z*.076,.127+Z*.075)-If(s,.536+Z*.069,.618+Z*.069):0;z(a,c[Z],n(0,0,m*1.64))}let Q=Math.min(Math.floor(s*4),3),b=(Z,a,m)=>W(Z,a,m).applyQuaternion(x.quaternion).add(x.position);return(B?[[[W(.065,.117,.082),"脚背扣具",1,32],[W(.054,.209,.036),"鞋筒束带",-1,-28]],[[y.position.clone().add(W(0,.066,-.094)),"脚跟落位",-1,-48],[W(.016,.233,.066),"鞋舌",1,-30]],[[W(.06,.122,.077),"扣钩入槽",1,-36],[W(.042,.214,.047),"贴合小腿",-1,-32]],[[W(.006,.093,-.081),"稳住后跟",-1,-28],[W(0,.31,.015),"小腿轻送",1,15]]]:[[[b(.04,.014,-.08),"清理鞋底",-1,27],[W(.047,.045,-.175),"制动臂",1,27]],[[b(0,.012,.14),"鞋头对准",-1,-32],[W(.035,.064,-.17),"后卡头",1,-42]],[[W(.035,.08,-.167),"检查扣合",1,-44],[W(.038,.061,.154),"前卡头",-1,-23]],[[W(.031,.084,-.23),"释放杆",1,32],[b(.03,.032,-.13),"抬跟退出",-1,-27]]])[Q]}return{parent:f,update:I}}var HT=w=>w==="boots"||w==="clip",Th=w=>["kit","rules","conditions","rescue","finish"].includes(w),Hi=w=>!["boots","clip","chair","magic","stance","straight","brake","wedge"].includes(w);function Dh(w){return w==="rules"?"above":{scoot:"rear",stairs:"rear",herring:"rear",wedge:"above",fall:"free",rise:"free",sideSlip:"free",traverse:"rear",parallel:"free",garland:"above",magic:"free",chair:"free",bumps:"side"}[w]||"free"}var si=w=>({id:w,location:MU(w)&&!["walk","scoot","stance","stairs","herring","carry"].includes(w),climate:"clear",u:.125,view:Dh(w),layers:{marks:!0,bones:!1,path:["wedgeTurn","parallel","linked","garland","stop"].includes(w),cut:w==="boots",mirror:!1},tilt:0,yaw:0,zoom:1});function Ii(w,f){return{clip:8,boots:9,kit:12,conditions:12,rules:13,rescue:10,finish:11}[w]||f}var eg=class{constructor(f){N(this,"group",new Fw);N(this,"lines",[]);N(this,"key","");N(this,"samples",228);for(let x=0;x<2;x++){let v=new Xw,U=[];for(let V=0;V<this.samples;V++)U.push(2*V,2*V+1,2*V+2,2*V+1,2*V+3,2*V+2);v.setAttribute("position",new Cw(new Float32Array(6*(this.samples+1)),3)),v.setIndex(U);let g=new gw(v,new Wf({color:x?"#067b9a":"#215587",side:rw,opacity:.67,transparent:!0,depthWrite:!1}));g.frustumCulled=!1,g.renderOrder=4,this.group.add(g),this.lines.push(g)}f.add(this.group)}update(f,x,v){let U=v&&!HT(f.id)&&!["chair","carry","magic"].includes(f.id);if(this.group.visible=U,!U)return;let g=f.id+String(f.mirrored);if(g!==this.key){this.key=g;for(let V=0;V<=this.samples;V++){let e=V/this.samples,D=qf(f.id,e,f.mirrored),T=kf(f.id,e,f.mirrored);for(let[h,y]of D.legs.entries()){let u=Math.max(0,y.base.y-.036*Math.abs(Math.sin(y.edge))),i=this.lines[h].geometry.getAttribute("position");for(let d of[-1,1]){let t=W(d*(u<.005?.022:.001),0,-.044).applyQuaternion(y.rot).add(y.base).applyQuaternion(n(0,T.yaw));i.setXYZ(2*V+(d>0?1:0),t.x+T.x,.003,t.z+T.z)}i.needsUpdate=!0}}}this.group.rotation.y=-x.yaw,this.group.position.copy(W(-x.x,0,-x.z).applyQuaternion(n(0,-x.yaw)));for(let[V,e]of this.lines.entries())e.visible=V===0?f.kit.right:f.kit.left,e.geometry.setDrawRange(0,Math.floor(f.u*this.samples)*6)}},XT=class w{constructor(f,x,v){this.canvas=f;this.hud=x;N(this,"scene",new _w);N(this,"painted",new _w);N(this,"terrain");N(this,"terrainLoading");N(this,"expired",!1);N(this,"receiver",new gw(new aw(46,46),new iv({color:"#254c80",opacity:.58,depthWrite:!1})));N(this,"renderer");N(this,"cam",new Rf(23,1,.03,90));N(this,"person");N(this,"floor");N(this,"lab");N(this,"gear");N(this,"events");N(this,"weather");N(this,"surface");N(this,"grains");N(this,"trace");N(this,"light");N(this,"support",new Fw);N(this,"oldW",-1);N(this,"oldH",-1);let U=this.renderer=new Wv({canvas:f,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});U.shadowMap.enabled=!0,U.shadowMap.type=Uv,U.localClippingEnabled=!0,this.light=Xv(this.scene,v),this.person=Ov(this.scene,v),this.floor=WT(this.painted,v),this.scene.add(this.painted,this.receiver),this.receiver.rotation.x=-k/2,this.receiver.receiveShadow=!0,this.receiver.renderOrder=-6,this.scene.add(this.support),this.lab=FT(this.support),this.events=zT(this.person,this.scene),this.weather=Pv(this.support),this.surface=YV(this.person.m,this.person.rig),this.grains=tT(this.scene),this.gear=GT(this.person),this.scene.add(this.gear.parent),this.trace=new eg(this.scene)}static async create(f,x){let v=await Gv();return new w(f,x,v)}loadHill(){return this.terrainLoading??=xU.create().then(f=>{this.expired?f.dispose():this.terrain=f})}draw(f){let x=f.id,v=J(f.u),U=HT(x),g=f.view==="rear",V=f.view==="eyes"&&!U,e=f.view==="edge",D=!!this.terrain&&!!f.location&&MU(x),T=this.canvas.clientWidth,h=this.canvas.clientHeight;if(!T||!h)return;let y=this.hud.getContext("2d"),u=T/h,i=this.cam;if(T!==this.oldW||h!==this.oldH){this.oldW=T,this.oldH=h;let z=Math.min(2.3,Math.max(devicePixelRatio||1,1.65),Math.sqrt(43e5/(T*h)));this.hud.width=Math.round(T*z),this.hud.height=Math.round(h*z),this.renderer.setSize(this.hud.width,this.hud.height,!1),y.setTransform(z,0,0,z,0,0)}let t=qf(x==="finish"||x==="rescue"?"kit":x==="rules"||x==="conditions"?"stance":x,v,f.layers.mirror),F=Th(x),E=kf(x,v,f.layers.mirror);U&&(t.studio=!0,E.yaw=0,E.x=0,E.z=0),this.person.root.visible=!U,this.support.visible=!U,this.gear.parent.visible=U,this.light.key.intensity=U?2.15:2.45,this.light.key.position.set(-4.4,5.7,5.8),this.light.key.color.setHex(16774887),this.light.sky.color.setHex(16448767),this.light.sky.intensity=1.18;let $=this.events.update(x,v,t);if(U)$=this.gear.update(x,v,f.layers.cut);else{if(Cx(this.person,t),V)for(let z of this.person.meshes)/^(AlpineHelmet|Balaclava|Hood|Strap|Goggles|HardShell)/.test(z.name)&&(z.visible=!1);this.lab(x,t,E)}this.trace.update(t,E,f.layers.path);let C=["rise","fall"].includes(x),S=x==="chair",c=x==="carry";if(i.aspect=u,i.near=V?.018:.035,i.up.set(0,1,0),V){i.position.copy(t.head.clone().add(W(0,.013,.015).applyQuaternion(t.look)));let z=W(0,0,1).applyQuaternion(t.look),X=J((C?.544:.635)+f.tilt,-.64,1.47),I=Math.atan2(z.x,z.z)+f.yaw;i.fov=J((u<1.08?108:101)/f.zoom,60,116),i.lookAt(i.position.clone().add(W(Math.sin(I)*Math.cos(X),-Math.sin(X),Math.cos(I)*Math.cos(X)))),i.rotateZ(t.c*.045)}else{let z=g?k:f.view==="front"?0:f.view==="side"?k*.5:f.view==="above"?.08:e?.81:U?1.18:.59;x==="magic"&&f.view==="free"&&(z=2.52),x==="carry"&&f.view==="free"&&(z=-1.067),["kit","finish"].includes(x)&&f.view==="free"&&(z=.172),x==="rescue"&&f.view==="free"&&(z=-.465),x==="conditions"&&f.view==="free"&&(z=-.02),["fall","rise"].includes(x)&&f.view==="free"&&(z=-.37);let X=f.view==="above";z+=f.yaw;let H=J((X?1.466:U?.237:e?.31:C?.275:x==="magic"?.245:S?.169:.118)+f.tilt-(D&&!X&&!e?.059:0)+(f.view==="free"&&x==="rescue"?.284:0),U?-.34:.02,1.528),s=W(.61*t.hips.x,.79-.085*t.strength,.055),r=Math.max(2.36,2.96/u);if(X?(r=Math.max(2.94,2.9/u),s.set(0,.27,0)):S?(s.set(0,.98,-.08),r=Math.max(3.08,3.66/u)):c?(s.set(0,1,-.05),r=Math.max(3.18,3.4/u)):C?(s.set(.53*t.head.x,.546+.23*J(t.head.y-.55),.04),r=Math.max(2.61,3.28/u)):x==="magic"&&(r=Math.max(2.7,3.14/u)),F){let A=x==="rules"?9.15:x==="rescue"?6.95:x==="conditions"?5.75:4.91;r=Math.max(X?A*.96:A*.74,A/u);let j=x==="rescue"?.59:1;if(s.set(0,j,x==="rules"?1:x==="rescue"?-.35:0),(x==="kit"||x==="finish")&&f.view==="free"){let Y=x==="kit"?Math.pow(Math.sin(Math.PI*J((v-.204)/.314)),2):0;s.y+=Y*.29,s.z-=.145,r*=1-.54*Y}}e&&(r=Math.max(1,1.92/u),s.set(0,.217,.042)),U&&(r=Math.max(x==="clip"?.805:.722,(x==="clip"?.886:.675)/u),X&&(r=Math.max(r,.77)),s.set(0,x==="boots"?.244:.212,0)),f.inspection&&x==="finish"&&f.view==="free"&&(s.set(...f.inspection.target),r=f.inspection.span*Math.max(1,1.45/u),H=f.inspection.tilt,z=f.inspection.yaw),i.fov=U?17:S?30:D&&!X?33:25;let B=r/(2*Math.tan(i.fov*k/360)*f.zoom);i.position.copy(s).addScaledVector(W(Math.sin(z)*Math.cos(H),Math.sin(H),Math.cos(z)*Math.cos(H)),B),i.lookAt(s)}i.updateProjectionMatrix(),i.updateMatrixWorld(!0);let G=VT(x,v,D&&f.climate||"clear");if(this.painted.visible=!D,this.receiver.visible=!!D,this.renderer.autoClear=!D,D){this.renderer.clear(),this.terrain.land.setTime?.(t.t);let{sun:z,setting:X}=this.terrain.draw(this.renderer,i,E,G);this.renderer.clearDepth(),this.light.key.position.copy(z).multiplyScalar(8.5),this.light.key.intensity=X.keyScale*2.42,this.light.key.color.setHex(X.keyColor),this.light.sky.intensity=X.skyScale*1.42,this.light.sky.color.setHex(X.skyColor),this.receiver.material.opacity=X.keyScale*.58}else this.floor(t,i,E);return this.surface(G,this.light.key.position.clone().normalize(),{time:t.t,speed:U||F||S||C?0:5.3+4*Math.abs(t.c),pose:U?void 0:t,quality:2}),this.weather(v*12,i,this.canvas.height,G,1,x==="conditions"||D),this.grains(t,E,this.canvas.height/Math.tan(i.fov*k/360),V||U,f.layers.path,G),this.renderer.render(this.scene,i),y.clearRect(0,0,T,h),!V&&!U&&f.layers.bones&&this.skeleton(y,t,T,h),f.layers.marks&&!V&&f.zoom<1.72&&this.labels(y,U||F?$:fT(t,i,e),T,h),t}project(f,x,v){let U=f.clone().project(this.cam);return[(U.x*.5+.5)*x,(.5-U.y*.5)*v]}labels(f,x,v,U){let g=v<520,V=g?8:15,e=[];for(let[D,T,h,y]of x){let[u,i]=this.project(D,v,U);if(u<0||u>v||i<0||i>U)continue;f.save(),f.font=(g?"550 10.5px ":"540 13px ")+'"PingFang SC",sans-serif';let d=f.measureText(T).width+(g?17:23),t=g?12:15,F=J(u+(h===1?1:-1)*Math.min(v*.158,145)-(h<0?d:0),V,v-d-V),E=J(i+y*(g?.79:1.1),g?57:80,U-(g?68:90));u>=F-10&&u<=F+d+10&&Math.abs(i-E)<35&&(E=J(i+(i>U*.61?-45:45),54,U-62)),e.some(C=>Math.abs(C.y-E)<t*2+6&&C.x+C.size+5>F&&F+d+5>C.x)&&(E=J(E+2*t+13,53,U-62)),e.push({x:F,y:E,size:d});let $=J(u,F+2,F+d-2);f.beginPath(),f.moveTo(u,i),f.lineTo(u+($-u)*.47,E),f.lineTo($,E),f.strokeStyle="#f6fbff",f.lineWidth=1.35,f.shadowColor="#001b4380",f.shadowBlur=4,f.stroke(),f.beginPath(),f.arc(u,i,5.5,0,Math.PI*2),f.fillStyle="#0d4b6696",f.fill(),f.strokeStyle="#d6faff",f.stroke(),f.beginPath(),f.arc(u,i,2.2,0,Math.PI*2),f.fillStyle="#76f1fa",f.fill(),f.beginPath(),f.roundRect(F,E-t,d,2*t,7),f.fillStyle="#0b2036df",f.fill(),f.shadowBlur=0,f.textBaseline="middle",f.textAlign="center",f.fillStyle="white",f.fillText(T,F+d*.5,E+.5),f.restore()}}skeleton(f,x,v,U){let g=x.legs,V=[[x.hips,x.neck,x.head],[g[0].shoulder,g[1].shoulder],[g[0].hip,g[1].hip],...g.flatMap(e=>[[x.neck,e.shoulder,e.elbow,e.hand],[x.hips,e.hip,e.knee,e.ankle]])];f.save(),f.lineCap="round",f.lineJoin="round";for(let e of V){f.beginPath();for(let[D,T]of e.entries()){let h=this.project(T,v,U);D?f.lineTo(...h):f.moveTo(...h)}f.lineWidth=5,f.strokeStyle="#063d53cc",f.stroke(),f.lineWidth=2,f.strokeStyle="#67eefa",f.stroke()}for(let e of new Set(V.flat()))f.beginPath(),f.arc(...this.project(e,v,U),3.5,0,2*k),f.fillStyle="#effbff",f.fill(),f.strokeStyle="#126580",f.lineWidth=1.5,f.stroke();f.restore()}dispose(){this.expired=!0,this.terrain?.dispose(),this.events.dispose(),this.light.env.dispose(),this.light.key.shadow.dispose(),this.person.rig.skeleton.dispose(),Dx(this.scene),this.renderer.dispose()}};export{Nx as a,Te as b,mv as c,Tf as d,Aw as e,Ie as f,je as g,Px as h,Dx as i,tx as j,JU as k,Mx as l,pe as m,gy as n,vV as o,kv as p,UV as q,Ov as r,uf as s,Cx as t,qf as u,AV as v,Pv as w,YV as x,ZV as y,JV as z,TE as A,o4 as B,wv as C,K4 as D,L4 as E,O4 as F,N4 as G,mV as H,oV as I,kV as J,p4 as K,P4 as L,lV as M,Mv as N,T2 as O,PV as P,wU as Q,i2 as R,A3 as S,Y3 as T,W2 as U,_v as V,F2 as W,MV as X,$2 as Y,vT as Z,UT as _,MU as $,k2 as aa,xg as ba,CT as ca,HT as da,Th as ea,Hi as fa,si as ga,Ii as ha,XT as ia};
