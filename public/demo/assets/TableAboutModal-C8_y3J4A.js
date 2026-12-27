const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./diamond-DkzaWrIo.js","./index-vO1Uy1IJ.js","./rolldown-runtime-BLXQ4ufn.js","./index-C6dWDVbM.css","./FullNameTitle-TXSSqty1.js","./FullNameTitle-C5Q_t5o7.css","./gpu-DyTwGIBh.js","./model-BkPKByfk.js","./WalletAppIcon-CDcJtnMi.js","./useTimeout-Be85ouOy.js","./Island-DE5M5m-s.js","./Island-DOFWwqQ1.css","./WalletAppIcon-upKv0NSs.css"])))=>i.map(i=>d[i]);
import{BO as e,Bf as t,Di as n,GO as r,HS as i,Ja as a,Kw as o,MS as s,NS as c,PD as l,QO as u,Qa as d,UO as f,WO as p,ak as m,c as h,cj as g,f as _,hk as v,ig as y,ii as b,j_ as x,m as S,nk as C,pk as ee,qO as w,rk as T,s as E,tk as te}from"./index-vO1Uy1IJ.js";import{l as D}from"./FullNameTitle-TXSSqty1.js";import{t as O}from"./ListItem-C_W2U7pB.js";import{c as k,o as A}from"./Island-DE5M5m-s.js";import{T as j}from"./WalletAppIcon-CDcJtnMi.js";var M=u(({ref:e,id:t,className:n,value:a,label:o,error:s,success:c,disabled:l,readOnly:u,placeholder:f,autoComplete:h,inputMode:y,maxLength:b,maxLengthIndicator:S,hasLengthIndicator:C,tabIndex:w,onChange:E,onInput:D,onKeyPress:O,onKeyDown:k,onBlur:A,onPaste:j,noReplaceNewlines:M})=>{let N=m();e&&(N=e);let P=d(),F=s||c||o,I=i(`input-group`,a&&`touched`,s?`error`:c&&`success`,l&&`disabled`,u&&`disabled`,F&&`with-label`,n),L=m(),R=x(e=>{L.current=e.value,v(()=>{e.style.height=`0`,ee(()=>{let t=e.scrollHeight;return()=>{e.style.height=`${t}px`}})})});T(()=>{let e=N.current;e&&e.value!==L.current&&R(e)},[a]);let z=te(e=>{let t=e.currentTarget;if(!M){let e=t.selectionEnd;t.value=t.value.replace(/\n/g,` `),t.selectionEnd=e}R(t),E?.(e)},[M,E]);return r(`div`,{className:I,dir:P.isRtl?`rtl`:void 0,children:[p(`textarea`,{ref:N,className:`form-control`,id:t,dir:`auto`,value:a||``,tabIndex:w,placeholder:f,maxLength:b,autoComplete:h,spellCheck:!g&&void 0,inputMode:y,disabled:l,readOnly:u,onChange:z,onInput:D,onKeyPress:O,onKeyDown:k,onBlur:A,onPaste:j,"aria-label":F}),F&&p(`label`,{htmlFor:t,children:F}),(S||C&&b!==void 0)&&p(`div`,{className:`max-length-indicator`,children:p(_,{text:S||Math.max(0,b-(a||``).length).toString()})})]})}),N=e(`#0098EA`),P={blue:N,blueGradient:[e(`#0158AF`),e(`#67D0FF`)],purple:e(`#966FFE`),purpleGradient:[e(`#6B93FF`),e(`#E46ACE`)],gold:e(`#FFBF0A`),goldGradient:[e(`#FDEB32`),e(`#D75902`)]},F={particleCount:5,distanceLimit:1,fadeInTime:.05,minLifetime:3,maxLifetime:3,maxStartTimeDelay:0,selfDestroyTime:3,minSpawnRadius:5,maxSpawnRadius:50},I={width:350,height:230,particleCount:100,color:N,speed:18,baseSize:6,minSpawnRadius:35,maxSpawnRadius:70,distanceLimit:.7,fadeInTime:.25,fadeOutTime:1,minLifetime:4,maxLifetime:6,maxStartTimeDelay:3,edgeFadeZone:50,centerShift:[0,0],accelerationFactor:3,selfDestroyTime:0},L=.67,R=1.33,z=2.2,B=new Map;function V(e,t){let n=B.get(e);return n||(n=ne(e),B.set(e,n)),n.addSystem(t)}function ne(e){let t=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!t)throw Error(`WebGL not supported`);let n=H(t,t.VERTEX_SHADER,re),r=H(t,t.FRAGMENT_SHADER,ie);if(!n||!r)throw Error(`Failed to create shaders`);let i=ae(t,n,r);if(!i)throw Error(`Failed to create shader program`);let o=window.devicePixelRatio||1,s=new Map,c={attributes:{startPosition:t.getAttribLocation(i,`a_startPosition`),velocity:t.getAttribLocation(i,`a_velocity`),startTime:t.getAttribLocation(i,`a_startTime`),lifetime:t.getAttribLocation(i,`a_lifetime`),size:t.getAttribLocation(i,`a_size`),baseOpacity:t.getAttribLocation(i,`a_baseOpacity`),color:t.getAttribLocation(i,`a_color`)},uniforms:{resolution:t.getUniformLocation(i,`u_resolution`),time:t.getUniformLocation(i,`u_time`),canvasWidth:t.getUniformLocation(i,`u_canvasWidth`),canvasHeight:t.getUniformLocation(i,`u_canvasHeight`),accelerationFactor:t.getUniformLocation(i,`u_accelerationFactor`),fadeInTime:t.getUniformLocation(i,`u_fadeInTime`),fadeOutTime:t.getUniformLocation(i,`u_fadeOutTime`),edgeFadeZone:t.getUniformLocation(i,`u_edgeFadeZone`),rotationMatrices:t.getUniformLocation(i,`u_rotationMatrices`),spawnCenter:t.getUniformLocation(i,`u_spawnCenter`)}},l,u;function d(e){let n=new oe(e.seed),{config:r}=e,i=new Float32Array(r.particleCount*2),a=new Float32Array(r.particleCount*2),s=new Float32Array(r.particleCount),c=new Float32Array(r.particleCount),l=new Float32Array(r.particleCount),u=new Float32Array(r.particleCount),d=new Float32Array(r.particleCount*3);for(let t=0;t<r.particleCount;t++){let f=n.next()*Math.PI*2,p=n.nextBetween(r.minSpawnRadius,r.maxSpawnRadius),m=Math.cos(f),h=Math.sin(f),g=e.centerX+m*p,_=e.centerY+h*p;i[t*2]=g*o,i[t*2+1]=_*o,c[t]=n.nextBetween(r.minLifetime,r.maxLifetime),s[t]=n.next()*r.maxStartTimeDelay;let v=n.nextBetween(e.avgDistance*r.distanceLimit*.5,e.avgDistance*r.distanceLimit)/c[t]*o;a[t*2]=m*v,a[t*2+1]=h*v;let y=n.next();y<.3?l[t]=r.baseSize*L*o:y<.7?l[t]=r.baseSize*R*o:l[t]=r.baseSize*z*o,u[t]=n.nextBetween(.3,.8);let[b,x,S]=ce(r.color,n).coords;d[t*3]=b||0,d[t*3+1]=x||0,d[t*3+2]=S||0}t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startPosition),t.bufferData(t.ARRAY_BUFFER,i,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.velocity),t.bufferData(t.ARRAY_BUFFER,a,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startTime),t.bufferData(t.ARRAY_BUFFER,s,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.lifetime),t.bufferData(t.ARRAY_BUFFER,c,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.size),t.bufferData(t.ARRAY_BUFFER,l,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.baseOpacity),t.bufferData(t.ARRAY_BUFFER,u,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.color),t.bufferData(t.ARRAY_BUFFER,d,t.STATIC_DRAW)}function f(){let n=0,r=0;s.forEach(e=>{n=Math.max(n,e.config.width),r=Math.max(r,e.config.height)}),s.size===0&&(n=I.width,r=I.height),(e.width!==n*o||e.height!==r*o)&&(e.width=n*o,e.height=r*o,e.style.width=n+`px`,e.style.height=r+`px`),t.viewport(0,0,e.width,e.height)}function p(){t.useProgram(i),t.uniform2f(c.uniforms.resolution,e.width,e.height),t.uniformMatrix2fv(c.uniforms.rotationMatrices,!1,se()),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0)}function m(e){l&&=(t.clear(t.COLOR_BUFFER_BIT),s.forEach(n=>{let r=(e-n.startTime)/1e3;t.uniform1f(c.uniforms.time,r),t.uniform1f(c.uniforms.canvasWidth,n.config.width*o),t.uniform1f(c.uniforms.canvasHeight,n.config.height*o),t.uniform1f(c.uniforms.accelerationFactor,n.config.accelerationFactor),t.uniform1f(c.uniforms.fadeInTime,n.config.fadeInTime),t.uniform1f(c.uniforms.fadeOutTime,n.config.fadeOutTime),t.uniform1f(c.uniforms.edgeFadeZone,n.config.edgeFadeZone*o),t.uniform2f(c.uniforms.spawnCenter,n.centerX*o,n.centerY*o),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startPosition),t.enableVertexAttribArray(c.attributes.startPosition),t.vertexAttribPointer(c.attributes.startPosition,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.velocity),t.enableVertexAttribArray(c.attributes.velocity),t.vertexAttribPointer(c.attributes.velocity,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startTime),t.enableVertexAttribArray(c.attributes.startTime),t.vertexAttribPointer(c.attributes.startTime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.lifetime),t.enableVertexAttribArray(c.attributes.lifetime),t.vertexAttribPointer(c.attributes.lifetime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.size),t.enableVertexAttribArray(c.attributes.size),t.vertexAttribPointer(c.attributes.size,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.baseOpacity),t.enableVertexAttribArray(c.attributes.baseOpacity),t.vertexAttribPointer(c.attributes.baseOpacity,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.color),t.enableVertexAttribArray(c.attributes.color),t.vertexAttribPointer(c.attributes.color,3,t.FLOAT,!1,0,0),t.drawArrays(t.POINTS,0,n.config.particleCount)}),requestAnimationFrame(m))}function h(e){let n=w(),r={...I,...e},i={id:n,config:r,buffers:{startPosition:t.createBuffer(),velocity:t.createBuffer(),startTime:t.createBuffer(),lifetime:t.createBuffer(),size:t.createBuffer(),baseOpacity:t.createBuffer(),color:t.createBuffer()},startTime:performance.now(),seed:Math.floor(Math.random()*1e6),centerX:r.width/2+r.centerShift[0],centerY:r.height/2+r.centerShift[1],avgDistance:(r.width/2+r.height/2)/2};return s.set(n,i),d(i),f(),r.selfDestroyTime&&(i.selfDestroyTimeout=window.setTimeout(()=>{g(n)},r.selfDestroyTime*1e3)),s.size===1&&(p(),u=a.subscribe(()=>{let e=!a();e&&!l?l=requestAnimationFrame(m):!e&&l&&(cancelAnimationFrame(l),l=void 0)}),l=requestAnimationFrame(m)),()=>g(n)}function g(e){let n=s.get(e);n&&(n.selfDestroyTimeout&&clearTimeout(n.selfDestroyTimeout),Object.values(n.buffers).forEach(e=>{e&&t.deleteBuffer(e)}),s.delete(e),s.size===0&&_())}function _(){l!==void 0&&(cancelAnimationFrame(l),l=void 0),u?.(),s.clear(),t.deleteProgram(i),t.deleteShader(n),t.deleteShader(r),B.delete(e)}return{addSystem:h}}var re=`
    attribute vec2 a_startPosition;
    attribute vec2 a_velocity;
    attribute float a_startTime;
    attribute float a_lifetime;
    attribute float a_size;
    attribute float a_baseOpacity;
    attribute vec3 a_color;

    uniform vec2 u_resolution;
    uniform float u_time;
    uniform float u_canvasWidth;
    uniform float u_canvasHeight;
    uniform float u_accelerationFactor;
    uniform float u_fadeInTime;
    uniform float u_fadeOutTime;
    uniform float u_edgeFadeZone;
    uniform mat2 u_rotationMatrices[18];
    uniform vec2 u_spawnCenter;

    varying float v_opacity;
    varying vec3 v_color;

    void main() {
        float totalAge = u_time - a_startTime;
        float age = mod(totalAge, a_lifetime);

        // For the initial animation, fade in all particles
        float globalFadeIn = min(u_time / u_fadeInTime, 1.0);

        float lifeRatio = age / a_lifetime;

        // Calculate rotation based on completed lifecycles
        float lifecycleCount = floor(totalAge / a_lifetime);
        int rotationIndex = int(mod(lifecycleCount, 18.0));

        // Get rotation matrix
        mat2 rotationMatrix = u_rotationMatrices[rotationIndex];

        // Rotate start position around spawn center
        vec2 startOffset = a_startPosition - u_spawnCenter;
        vec2 rotatedStartOffset = rotationMatrix * startOffset;
        vec2 rotatedStartPosition = u_spawnCenter + rotatedStartOffset;

        // Apply rotation matrix to velocity
        vec2 rotatedVelocity = rotationMatrix * a_velocity;

        // Apply shoot-out effect: fast initial speed that slows down
        float speedMultiplier = 1.0 + u_accelerationFactor * exp(-3.0 * lifeRatio);

        vec2 position = rotatedStartPosition + rotatedVelocity * age * speedMultiplier;

        float opacity = 1.0;
        if (lifeRatio < u_fadeInTime / a_lifetime) {
            opacity = (lifeRatio * a_lifetime) / u_fadeInTime;
        } else if (lifeRatio > 1.0 - u_fadeOutTime / a_lifetime) {
            opacity = (1.0 - lifeRatio) * a_lifetime / u_fadeOutTime;
        }
        opacity *= a_baseOpacity * globalFadeIn;

        float distToLeft = position.x;
        float distToRight = u_canvasWidth - position.x;
        float distToTop = position.y;
        float distToBottom = u_canvasHeight - position.y;
        float distToEdge = min(min(distToLeft, distToRight), min(distToTop, distToBottom));

        if (distToEdge < u_edgeFadeZone) {
            opacity *= distToEdge / u_edgeFadeZone;
        }

        vec2 clipSpace = ((position / u_resolution) * 2.0 - 1.0) * vec2(1, -1);
        gl_Position = vec4(clipSpace, 0, 1);
        gl_PointSize = a_size;
        v_opacity = opacity;
        v_color = a_color;
    }
`,ie=`
    precision mediump float;

    varying float v_opacity;
    varying vec3 v_color;

    void main() {
        vec2 coord = gl_PointCoord - vec2(0.5);

        // Create a four-pointed star
        float absX = abs(coord.x);
        float absY = abs(coord.y);

        // Star parameters
        float innerSize = 0.12;    // Size of center square
        float armLength = 0.45;    // Length of star arms
        float armWidth = 0.08;     // Half-width of star arms at base

        float dist = 1.0; // Default to outside

        // Center square
        if (absX <= innerSize && absY <= innerSize) {
            dist = max(absX, absY) - innerSize;
        }
        // Horizontal arms (left and right points)
        else if (absY <= armWidth && absX <= armLength) {
            // Taper the arms - they get narrower toward the tips
            float normalizedX = (absX - innerSize) / (armLength - innerSize);
            float taperFactor = 1.0 - normalizedX * 0.8; // Taper to 20% of original width
            float currentArmWidth = armWidth * taperFactor;
            dist = absY - currentArmWidth;
        }
        // Vertical arms (top and bottom points)
        else if (absX <= armWidth && absY <= armLength) {
            // Taper the arms - they get narrower toward the tips
            float normalizedY = (absY - innerSize) / (armLength - innerSize);
            float taperFactor = 1.0 - normalizedY * 0.8; // Taper to 20% of original width
            float currentArmWidth = armWidth * taperFactor;
            dist = absX - currentArmWidth;
        }

        // Use smoothstep for anti-aliasing to reduce subpixel artifacts
        float alpha = 1.0 - smoothstep(-0.01, 0.01, dist);

        if (alpha <= 0.0) {
            discard;
        }

        gl_FragColor = vec4(v_color * v_opacity * alpha, v_opacity * alpha);
    }
`;function H(e,t,n){let r=e.createShader(t);if(r){if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))e.deleteShader(r);else return r}}function ae(e,t,n){let r=e.createProgram();if(r){if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))e.deleteProgram(r);else return r}}var oe=class{seed;constructor(e){this.seed=e}next(){return this.seed=(this.seed*9301+49297)%233280,this.seed/233280}nextBetween(e,t){return e+(t-e)*this.next()}},U;function se(){if(!U){U=new Float32Array(72);for(let e=0;e<18;e++){let t=220*Math.PI/180*e,n=Math.cos(t),r=Math.sin(t);U[e*4]=n,U[e*4+1]=r,U[e*4+2]=-r,U[e*4+3]=n}}return U}function ce(t,n){if(`coords`in t)return t;let[r,i]=t,[a,o,s]=r.coords,[c,l,u]=i.coords;return e({space:`srgb`,coords:[n.nextBetween(a||0,c||0),n.nextBetween(o||0,l||0),n.nextBetween(s||0,u||0)]})}var le={sparkles:`InteractiveSparkles-module__sparkles`},ue={centerShift:[0,-36]},de=15,W=u(({color:e=`purple`,centerShift:t=ue.centerShift,isDisabled:n,className:r,onRequestAnimation:a})=>{let o=m(),s=m(0);return T(()=>{if(!n)return V(o.current,{color:P[`${e}Gradient`],centerShift:t})},[t,e,n]),C(()=>{a&&a(()=>{if(n)return;let r=Date.now();r-s.current<de||(s.current=r,V(o.current,{color:P[`${e}Gradient`],centerShift:t,...F}))})},[t,e,n,a]),p(`canvas`,{ref:o,className:i(le.sparkles,r)})}),G={root:`WalletDiamond-module__root`,preview:`WalletDiamond-module__preview`,previewHidden:`WalletDiamond-module__previewHidden`,canvas:`WalletDiamond-module__canvas`,ready:`WalletDiamond-module__ready`},K=u(({size:e})=>{let a=m(),s=c(t),[l,u]=n(),[d,f]=n(),g=s&&!d;if(C(()=>{if(!g)return;let e=a.current,t,n=!1;return o(async()=>{let{setupDiamond:e}=await import(`./diamond-DkzaWrIo.js`);return{setupDiamond:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]),import.meta.url).then(({setupDiamond:r})=>{n||(t=r(e,u,f))},f),()=>{n=!0,t?.()}},[g]),!g)return p(k,{tgsUrl:h.BlueDiamond,previewUrl:E.BlueDiamond,size:e,play:s,nonInteractive:!s});let _=Math.round(e*(window.devicePixelRatio||1));return r(`div`,{className:G.root,style:`width: ${e}px; height: ${e}px`,children:[p(`img`,{src:E.BlueDiamond3d,alt:``,draggable:!1,className:i(G.preview,l&&G.previewHidden)}),p(`canvas`,{ref:a,className:i(G.canvas,l&&G.ready),width:_,height:_,style:`width: ${e}px; height: ${e}px`})]})}),q={root:`SwayingStar-module__root`,star:`SwayingStar-module__star`,star_purple:`SwayingStar-module__star_purple`,starPurple:`SwayingStar-module__star_purple`},J=50;function fe({className:e,color:t,centerShift:n,onMouseMove:r}){let a=d(),o=m(),s=x(e=>{let t=e.currentTarget.getBoundingClientRect(),i=t.left+t.width/2+n[0],a=t.top+t.height/2+n[1],s=e.clientX-i,c=e.clientY-a,l=Math.max(-1,Math.min(1,s/J)),u=Math.max(-1,Math.min(1,c/J)),d=l*40,f=-u*40;v(()=>{o.current.style.transform=`scale(1.1) rotateX(${f}deg) rotateY(${d}deg)`}),r()}),c=x(()=>{v(()=>{o.current.style.transform=``})});return p(`div`,{className:i(q.root,e),onMouseMove:s,onMouseLeave:c,children:p(`div`,{ref:o,className:i(q.star,q[`star_${t}`]),role:`img`,"aria-label":a(`TelegramStars`)})})}var pe=u(fe),Y={root:`ParticlesHeader-module__root`,"ai-egg":`ParticlesHeader-module__ai-egg`,aiEgg:`ParticlesHeader-module__ai-egg`,title:`ParticlesHeader-module__title`,description:`ParticlesHeader-module__description`,particles:`ParticlesHeader-module__particles`,stickerWrapper:`ParticlesHeader-module__stickerWrapper`,diamond3d:`ParticlesHeader-module__diamond3d`,diamond3D:`ParticlesHeader-module__diamond3d`,cocoon:`ParticlesHeader-module__cocoon`},me=new URL(`cocoon-BF0OzgfP.avif`,import.meta.url).href,X=8*y,he=130,Z={centerShift:[0,-36]};function ge({model:e,sticker:t,color:n,title:a,description:o,isDisabled:s,className:c,modelClassName:l,titleClassName:u}){let d=m(),f=m(),h=x(()=>{f.current?.()}),g=x(e=>{f.current=e});return r(`div`,{className:i(Y.root,Y[e],c),children:[p(W,{color:n,centerShift:Z.centerShift,isDisabled:s,className:Y.particles,onRequestAnimation:g}),e===`swaying-star`?p(pe,{className:l,color:n,centerShift:Z.centerShift,onMouseMove:h}):e===`ai-egg`?p(`img`,{src:me,alt:``,role:`presentation`,"aria-hidden":`true`,className:i(Y.cocoon,l),draggable:!1,onMouseMove:h}):e===`diamond-3d`?p(`div`,{className:i(Y.diamond3d,l),onMouseMove:h,children:p(K,{size:he})}):e===`sticker`&&t&&p(`div`,{ref:d,className:i(Y.stickerWrapper,l),style:`width: ${X}px; height: ${X}px`,onMouseMove:h,children:p(b,{containerRef:d,sticker:t,size:X,shouldPreloadPreview:!0,shouldLoop:!0})}),p(`h2`,{className:i(Y.title,u),children:a}),p(`div`,{className:Y.description,children:o})]})}var _e=u(ge),Q={table:`TableInfo-module__table`,cell:`TableInfo-module__cell`,title:`TableInfo-module__title`,value:`TableInfo-module__value`,fullWidth:`TableInfo-module__fullWidth`,chatItem:`TableInfo-module__chatItem`,customPeerItem:`TableInfo-module__customPeerItem`},ve=u(({tableData:e,className:t,onChatClick:n})=>{let{openChat:a}=l(),o=x(e=>{n?n(e):a({id:e})});if(!e?.length)return;function s(e){return typeof e==`object`&&`chatId`in e?p(A,{peerId:e.chatId,className:Q.chatItem,forceShowSelf:!0,withEmojiStatus:e.withEmojiStatus,clickArg:e.chatId,onClick:o}):typeof e==`object`&&`customPeer`in e?p(A,{customPeer:e.customPeer,className:i(Q.chatItem,Q.customPeerItem)}):e}return p(`div`,{className:i(Q.table,t),children:e.map(([e,t])=>r(f,{children:[!!e&&p(`div`,{className:i(Q.cell,Q.title),children:e}),p(`div`,{className:i(Q.cell,Q.value,!e&&Q.fullWidth),children:s(t)})]}))})}),$={root:`TableAboutModal-module__root`,secondary:`TableAboutModal-module__secondary`,topIcon:`TableAboutModal-module__topIcon`,premiumGradient:`TableAboutModal-module__premiumGradient`,content:`TableAboutModal-module__content`,listItems:`TableAboutModal-module__listItems`,listItemTitle:`TableAboutModal-module__listItemTitle`,separator:`TableAboutModal-module__separator`},ye=u(({className:e,isOpen:t,listItemData:n,headerIconName:a,headerIconPremiumGradient:o,header:c,footer:l,buttonText:u,hasBackdrop:d,absoluteCloseButtonColor:f,withSeparator:m,isNativeDialog:h,contentClassName:g,onClose:_,onButtonClick:v})=>r(D,{isOpen:t,className:i($.root,e),contentClassName:i($.content,g),hasAbsoluteCloseButton:!0,isNativeDialog:h,absoluteCloseButtonColor:f||(d?`translucent-white`:void 0),onClose:_,children:[a&&p(`div`,{className:i($.topIcon,o&&$.premiumGradient),children:p(s,{name:a})}),c,p(`div`,{className:$.listItems,children:n?.map(([e,t,n])=>r(O,{isStatic:!0,multiline:!0,icon:e,className:$.listItem,children:[p(`span`,{className:i(`title`,$.listItemTitle),children:t}),p(`span`,{className:`subtitle`,children:n})]}))}),m&&p(j,{className:$.separator}),l,!!u&&p(S,{onClick:v||_,children:u})]}));export{W as a,K as i,ve as n,M as o,_e as r,ye as t};