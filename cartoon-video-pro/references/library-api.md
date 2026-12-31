# Library API

Canvas is 1920x1080. Every function returns an SVG string; join with `+`. `T` below is absolute time.
Contents: timing, shapes, camera, characters, signs, sets, props, sounds, writing new props.

## Timing (engine.js)
| Function | Use |
|---|---|
| `sh(start, (t,d,T)=>svg)` | add a shot, in time order; the first must start at 0 |
| `cue('word', nth=1, offset=0)` | second when a word or phrase is spoken. Words under 4 letters match exactly, longer ones by prefix. Throws, listing all words, if not found |
| `seg(T,a,b)` | 0 to 1 between two times |
| `es(p)` `eo(p)` | ease in-out / ease out |
| `mix(a,b,p)` `cl(x)` | interpolate / clamp 0..1 |
| `pop(T,t0,d=.35)` | 0 to 1 with overshoot |
| `rnd(i)` | repeatable random 0..1 |
| `DUR`, `WORDS` | video length, timed words |

## Shapes
`P(d, fill, width, stroke, extra)` path, `R(x,y,w,h,fill,radius,width,stroke)` rectangle, `C(x,y,r,fill,width,stroke)` circle, `E(x,y,rx,ry,fill,width,stroke)` ellipse, `txt(x,y,size,text,fill,font)` centred text, `g(x,y,scale,rotate,content)` group.
Outline colour is `K`. Widths: 7-9 large things, 5-6 normal, 3-4 small details, 0 none.
Fonts: `Kalam` (handwritten signs, default), `ArchivoB` (heavy, stamps), `Marker` (shop names). Escape `&` as `&amp;`.
Gradients as fill: `url(#sky)` `url(#sunset)` `url(#night)` `url(#grass)` `url(#wood)` `url(#iron)` `url(#cloth)`. Blur: `<g filter="url(#b6)">` or `#b14`.

## Camera and transitions
- `push(t,d,z0,z1,cx,cy,content)`: slow zoom; (cx,cy) stays centred
- `cam(zoom,cx,cy,content)`: fixed or custom camera
- `split(left,right,p)`: draw left in x 0-960; wrap right in `<g transform="translate(960 0)">` and draw it in x 0-960 too
- At zoom z the visible width is 1920/z. Draw sets from x -300 to 2300 so edges never show, and keep signs 100 px inside the frame

## Characters
`ch({...}, T)`: origin is the centre of the head. Head radius 120, body to y 312, feet at y 440 (all times `s`). So for feet on ground line G use `y: G - 440*s`.

| Option | Values |
|---|---|
| `x y s flip rot` | position, scale, 1 to face left, lean in degrees |
| `m` mood | smile grin wink sus worried sad shock happy angry |
| `hair` | victor fedora bald cap grey ginger kepi conv; `hc` colour for cap |
| `mus` | thin big beard (`mc` beard colour) |
| `skin` | skin skin2 skin3 |
| `suit tie bow hank stripes conv glasses` | colours or 1; `conv` = prison stripes |
| `aL aR` arms | `[handX, handY, bendX, bendY]` relative to head centre; `[200,40,30,60]` raised, `[150,250,20,20]` relaxed, `[14,66,80,70]` hand on mouth. `aLb`/`aRb` draw behind the body |
| `legs` | `true` standing, or a phase such as `T*8` walking, `T*14` running; omit when behind a desk |
| `look` | `[dx,dy]` pupils, up to 16 |
| `talk sweat warm tilt seed over` | mouth moves; drops; firelight; head tilt; different idle rhythm per character; extra SVG drawn on top in character space (held items) |

Presets: `VIC`, `POI`, `officer`, `folk[0..5]`. Define a new cast for each story: `const ANNA = {hair:'ginger', suit:'#2f6b6b', seed:4}`. Give the hero a unique silhouette (hat, colour) so viewers recognise them in 0.2 s. Add hairstyles by adding a function to `HAIR`.

## Signs and emphasis
`sign(w,h,['LINE 1','LINE 2'],colour,size)`, `stamp('TEXT',size)`, `popg(x,y,pop(T,when),angle,content)`, `slam(T,when,x,y,angle,content)`, `bubble(w,h,content,direction)`, `burst(x,y,seg(T,a,a+.5),radius,colour)`, `glow(x,y,r,opacity,id)` with id `gw` warm, `gwh` white, `gr` red, `gb` blue.
Sign width is roughly `characters * size * 0.62 + 60`.

## Ready sets (full background, pass T)
Outdoor: `plaza(T,{tx,tower})` busy Paris day, `cafe(T)`, `ny(T)` city sunset, `row(y,lit)` street of houses.
Indoor: `resto(T)` candlelit restaurant, `dine2(T, leftOpts, rightOpts, extra, clink)` complete two-shot, `salon(T)` hotel hall, `room(T)` cosy room, `wallp(c1,c2)` striped wall, `wallR()` wood wall, `sunb(T)` red sunburst.
Panels: `nightwin(x,y,w,h,T)`, `frameP(x,y,w,h)`, `sconce(x,y,T)`, `lampT(x,y)`, `desk(y)`, `plant(x,y,s)`, `chair(x,y,s)`.

## Ready props
Life: `walker(i,x,y,s,T,dir,mood)`, `bird`, `pigeon`, `cat` as `(x,y,s,T)`.
Nature: `cloud(x,y,s)`, `sun(x,y)`, `tree(x,y,s)`, `bush(x,y,s,colour)` blurred foreground, `ground(y)`.
Things: `tower()`, `lamp(x,y,s,on)`, `bill()`, `cash(x,y,layers,s)`, `suitcase(open)`, `candle(x,y,T,s)`, `roses`, `glass`, `steak`, `news(x,y,s,T,title)`, `letterP(s,rot,x,y)`, `paper(w,h,content)`, `lines(x,y,w,n)`, `pile(x,y)` iron, `tbl(x,y,s,T)`, `shadow(x,y,width)`.
Definitions are in `lib/props.js`; read one before using unusual arguments.

## Sounds
`fx(type, second, gain=1)` at the top level of shots.js: `pop` sign, `thud` stamp, `whoosh` split, `ching` money, `ding` idea, `clang` metal, `scribble` writing, `train`, `phone`, `whistle`, `run` footsteps, `press` machine. Each cut already gets a quiet swish. Do not stack more than two sounds on one moment.

## Writing a new prop
1. Put the origin at the feet or base, so `g(x, groundY, s, 0, ...)` just works.
2. Silhouette first with one thick path, then 3-6 details in thinner lines, then one highlight.
3. Add one moving part: spinning blades, swinging sign, steam.
4. Shift control points a little off perfect symmetry; it should look hand-drawn.
5. View it large with `render.js frames` before building shots around it.

## Motion kit (lib/motion.js)
See every function in use in `examples/tesla-chapter/shots.js`.

**Acting.** Characters must change pose inside a shot, on a word:
```js
ch({ ...EDI, x: 900, y: 500, s: 2, m: T > cue('problem') ? 'worried' : 'smile',
     ...act(T, [[start, 'hips'], [cue('problem'), 'head']]) }, T)       // snaps into the pose with overshoot
const w = walk(T, 21.5, 22.5, -80, 420);                                // walks in and stops
ch({ ...TES, ...w, y: 598 + w.dy, s: 1, ...act(T, [[21, 'rest'], [cue('money'), 'offer']]) }, T)
```
Poses: `rest point pointUp hips shrug cheer think offer hold lift belly head mouth fists`, or your own `[[l...],[r...]]`. Arms move; give them something to hold with `over`.

| Function | Use |
|---|---|
| `key(T, [[t,v],...])` | keyframes for any number or array |
| `shake(T, t0, amp, svg)` | camera shake on an impact |
| `parallax(p, dist, [[depth, svg],...])` | layers at different speeds |
| `says(T, x, y, size, [['FIX',t1],['THEM!',t2,'#ffd84d']])` | words punch in one by one |
| `ink(x,y,size,text,colour)` | heavy outlined text |
| `tally(T,t0,t1,from,to,x,y,size,fmt)` | racing number |
| `nameCard(T,t0,x,y,NAME,'joke',colour,dir)` | sliding name ribbon |
| `headline(T,t0,x,y,s,PAPER,['LINE','LINE'],pic)` | spinning newspaper |
| `source(T,t0,t1,"Source: SEC filing, 2001")` | small source label, bottom left |
| `typeOn(T,t0,text,charsPerSecond)` | typed text (returns a string) |
| `draw(path,p,width,colour)` `ring(T,t0,x,y,rx,ry,colour)` | self-drawing route, graph, underline; red circle round a detail |
| `bars(T,t0,x,y,w,h,[['DC',.3,'#..'],...])` | growing chart |
| `zap(x1,y1,x2,y2,T)` `sparks(T,t0,x,y,n,r)` `smoke(T,x,y,n,colour,s)` `rain(T,n)` | energy and weather |
| `fling(T,t0,x,y,n,i=>svg,power)` | throw papers, gears, coins, earth |

**Transitions:** `sh(start, fn, { cut: 'whip' })`. `whip` new place, `iris` new scene, `wipe` time passes, `up` going down or pages, `zoom` into a thought, `flash` impact, `none` hard cut in a fast run; default is a small punch. Use a special one about every 5th-8th cut.
