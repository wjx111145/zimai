'use strict';

(() => {
  // Semantic illustrations, not reconstructions of particular ancient artifacts.
  const { dark, bone, copper, turn, shape, ellipse, ramp, backdrop } = window.ZimaiArchiveSceneKit;
  const clay = '#b48059';
  const patina = '#809487';
  const shadow = '#273b31';

  function bronze(ctx, x, y, right, bottom) {
    const color = ctx.createLinearGradient(x, y, right, bottom);
    color.addColorStop(0, '#c7c5a0');
    color.addColorStop(.3, patina);
    color.addColorStop(.72, '#54695c');
    color.addColorStop(1, '#b49066');
    return color;
  }

  function display(ctx, t, center, spread = 125) {
    backdrop(ctx, center);
    shape(ctx, 'M48 238 Q300 218 552 238 L600 300 H0 Z', '#27352b');
    ellipse(ctx, 300, 242, spread * (1 + .025 * Math.sin(t * 2)), 9, '#142119b0');
    shape(ctx, 'M104 250 Q300 262 496 250', null, '#e8ceaa28', 1.1);
  }

  function displayTool(ctx, t, scenery, config) {
    if (scenery) display(ctx, t, '#41463a', config.spread);
    ctx.save();
    ctx.translate(300, 149);
    ctx.rotate(config.angle + .085 * Math.sin(t * 2 + config.phase));
    ctx.scale(.94 + .06 * Math.cos(t * 2.3), 1);
    ctx.translate(-300, -149);
    // Broad silhouette, softly lit like an object viewed in a display case.
    const metal = bronze(ctx, 195, 66, 407, 218);
    const p = shape(ctx, config.outline, metal, bone, 2);
    ctx.save();
    ctx.clip(p);
    const sweep = 125 + 350 * ramp(t, .04, 3.1);
    const light = ctx.createLinearGradient(sweep - 65, 0, sweep + 65, 0);
    light.addColorStop(0, '#efe4c300');
    light.addColorStop(.47, '#f8eac14f');
    light.addColorStop(.55, '#f8eac16f');
    light.addColorStop(1, '#efe4c300');
    ctx.fillStyle = light;
    ctx.fillRect(120, 40, 360, 220);
    ctx.restore();
    if (config.focus) {
      // 刃: a gentle halo singles out the edge, rather than showing use.
      const p = config.focus;
      const a = .16 + .68 * ramp(t, .3, 1.2) * (1 - .4 * ramp(t, 2.4, 3.35));
      ctx.globalAlpha = a;
      shape(ctx, p, null, copper, 5.5);
      ctx.globalAlpha = 1;
      const y = 185 + 25 * Math.sin(t * 2.1);
      ellipse(ctx, 366, y, 4, 4, bone);
      shape(ctx, `M373 ${y} h20`, null, copper, 1.3);
    }
    ctx.restore();
  }

  const toolShapes = {
    刀: {outline: 'M166 172 Q223 165 270 145 Q327 107 368 82 Q406 65 439 76 Q420 129 365 168 Q327 194 270 198 L180 209 Q166 203 166 172 Z',
      angle: -.22, phase: 0, spread: 134},
    刃: {outline: 'M173 173 L262 160 Q334 113 405 75 Q419 100 403 126 Q379 173 286 193 L177 211 Z',
      angle: -.08, phase: 2, spread: 109, focus: 'M286 193 Q359 178 397 135'},
    戈: {outline: 'M280 223 L280 83 L203 86 Q211 60 292 59 L383 59 Q368 91 307 98 L306 223 Z',
      angle: -.12, phase: 4, spread: 90},
    斤: {outline: 'M295 226 L280 110 Q270 91 229 101 Q215 75 220 56 L328 61 Q331 87 310 104 L320 225 Z',
      angle: .16, phase: 6, spread: 85},
    斧: {outline: 'M287 228 L281 118 Q240 124 203 153 Q196 124 190 89 Q191 67 203 50 Q247 74 291 66 L326 64 L329 102 L309 116 L319 228 Z',
      angle: -.12, phase: 8, spread: 90}
  };

  // Open mouths have one moving reflection, clipped to the opening.
  function opening(ctx, t, x, y, rx, ry, warm = false) {
    ellipse(ctx, x, y, rx, ry, '#c6b18d');
    ellipse(ctx, x, y, rx - 4, ry - 3, warm ? '#5d4d38' : dark);
    ctx.save();
    const mouth = new Path2D();
    mouth.ellipse(x, y + 1, rx - 5, Math.max(2, ry - 4), 0, 0, turn);
    ctx.clip(mouth);
    ellipse(ctx, x, y + ry * .42, rx - 5, ry * .58, warm ? '#a99065' : '#718d7e');
    for (let i = 0; i < 3; i++) {
      const shift = 8 * Math.sin(t * 2.1 + i);
      const yy = y - ry * .05 + i * ry * .3;
      shape(ctx, `M${x-rx+12+shift} ${yy} q${rx*.35} -3 ${rx*.72} 0 t${rx*.72} 0`, null, '#f0e5be8b', 1.3);
    }
    ctx.restore();
  }

  function pot(ctx, t, scenery) {
    if (scenery) display(ctx, t, '#44483a', 100);
    const glaze = bronze(ctx, 210, 75, 385, 223);
    shape(ctx, 'M270 68 Q263 100 245 114 Q202 141 209 188 Q216 232 300 235 Q384 232 391 188 Q398 141 355 114 Q337 100 330 68 Z', glaze, bone, 2);
    shape(ctx, 'M244 122 Q208 95 198 130 Q192 155 215 168 M356 122 Q392 95 402 130 Q408 155 385 168', null, copper, 6);
    shape(ctx, 'M258 113 Q300 128 342 113 M221 167 Q300 185 379 167 M233 215 Q300 226 367 215', null, '#d2b48a9e', 2.8);
    opening(ctx, t, 300, 68, 34, 10);
  }

  function dish(ctx, t, scenery) {
    if (scenery) display(ctx, t, '#3c4a3b', 142);
    const glaze = bronze(ctx, 175, 128, 425, 220);
    shape(ctx, 'M162 137 Q175 186 227 204 Q299 222 373 204 Q423 186 438 137 Z', glaze, bone, 2);
    shape(ctx, 'M227 204 Q299 219 373 204 L368 218 Q300 231 232 218 Z', shadow, copper, 1.6);
    opening(ctx, t, 300, 137, 139, 32);
    shape(ctx, 'M179 161 Q299 208 421 161', null, '#edd7b36b', 1.7);
  }

  function basin(ctx, t, scenery) {
    if (scenery) display(ctx, t, '#41493d', 125);
    const glaze = bronze(ctx, 205, 105, 400, 235);
    shape(ctx, 'M194 105 Q187 133 205 178 Q221 219 265 235 Q300 241 335 235 Q379 219 395 178 Q413 133 406 105 Z', glaze, bone, 2);
    opening(ctx, t, 300, 105, 108, 27);
    shape(ctx, 'M199 145 Q300 177 401 145 M210 179 Q300 211 390 179', null, '#e5c59a9c', 2.1);
    shape(ctx, 'M248 230 Q300 239 352 230', null, '#423c31', 5);
  }

  function wineCup(ctx, t, scenery) {
    if (scenery) display(ctx, t, '#3e4538', 115);
    const glaze = bronze(ctx, 200, 86, 400, 235);
    shape(ctx, 'M232 148 L255 203 L247 235 L275 235 L296 187 L338 184 L362 234 L389 234 L367 157 Z', glaze, copper, 1.8);
    shape(ctx, 'M332 156 L315 227 L338 227 L353 169 Z', glaze, copper, 1.5);
    shape(ctx, 'M366 104 Q407 94 408 135 Q406 155 377 159', null, copper, 5);
    shape(ctx, 'M181 94 Q240 116 288 107 Q349 93 418 81 L386 119 Q378 168 346 184 Q303 198 263 180 Q232 158 224 133 Z', glaze, bone, 1.8);
    shape(ctx, 'M241 145 Q300 171 373 133 M260 177 Q301 190 342 178', null, '#d9bd8e', 2);
    opening(ctx, t, 302, 106, 77, 12);
    for (const x of [276, 337]) {
      shape(ctx, `M${x} 106 V76`, null, copper, 5);
      ellipse(ctx, x, 74, 9, 4, bone);
    }
  }

  function jar(ctx, t, scenery) {
    if (scenery) display(ctx, t, '#514539', 108);
    const earth = ctx.createLinearGradient(206, 99, 398, 232);
    earth.addColorStop(0, '#c4a37e'); earth.addColorStop(.48, clay); earth.addColorStop(1, '#77523e');
    shape(ctx, 'M245 89 Q245 102 224 125 Q196 160 209 197 Q225 230 300 235 Q375 230 391 197 Q404 160 376 125 Q355 102 355 89 Z', earth, bone, 2);
    shape(ctx, 'M238 106 Q300 121 362 106 M211 162 Q300 184 389 162 M214 187 Q300 209 386 187', null, '#e9c6a17e', 2.3);
    opening(ctx, t, 300, 89, 57, 15, true);
  }

  function foodStand(ctx, t, scenery) {
    if (scenery) display(ctx, t, '#444438', 118);
    const glaze = bronze(ctx, 225, 75, 378, 230);
    shape(ctx, 'M285 136 Q286 171 274 191 Q258 207 230 219 L230 232 Q300 248 370 232 L370 219 Q342 207 326 191 Q314 171 315 136 Z', glaze, bone, 2);
    shape(ctx, 'M243 222 Q300 235 357 222', null, copper, 2);
    shape(ctx, 'M196 91 Q202 130 237 146 Q300 169 363 146 Q398 130 404 91 Z', glaze, bone, 2);
    ellipse(ctx, 300, 91, 106, 23, '#c6b391');
    ellipse(ctx, 300, 91, 100, 18, '#574c37');
    // Food in a shallow pedestal dish; these are abstract morsels, not beans.
    for (let i = 0; i < 9; i++) {
      const x = 250 + i % 3 * 48 + 7 * Math.sin(t * 1.4 + i);
      const y = 83 + Math.floor(i / 3) * 7;
      shape(ctx, `M${x-13} ${y-2} l10 -6 l17 3 l-7 7 Z`,
        i % 2 ? '#ccaf7c' : '#e5cd9c', '#c9a979', .7);
    }
    shape(ctx, 'M198 97 Q300 129 402 97 M227 135 Q300 157 373 135', null, '#e4c49c', 1.7);
  }

  function tripodPot(ctx, t, scenery) {
    if (scenery) display(ctx, t, '#47453a', 121);
    const glaze = bronze(ctx, 190, 90, 395, 235);
    shape(ctx, 'M273 154 Q276 222 307 235 Q344 218 343 164 Z', '#546456', copper, 1.7);
    shape(ctx, 'M209 93 Q202 123 217 151 Q186 208 238 236 Q273 230 295 187 Q318 230 359 236 Q413 208 383 151 Q398 123 391 93 Z', glaze, bone, 2);
    opening(ctx, t, 300, 93, 93, 22);
    shape(ctx, 'M215 130 Q300 164 385 130 M230 164 Q249 175 275 162 M325 162 Q351 175 370 164', null, '#d0b58a', 2.2);
    for (let i = 0; i < 3; i++) {
      const u = (t * .43 + i / 3) % 1;
      ctx.save();
      ctx.globalAlpha = Math.sin(u * Math.PI) * .58;
      const x = 270 + i * 30 + 7 * Math.sin(t * 2 + i);
      const y = 76 - u * 41;
      shape(ctx, `M${x} ${y} q-12 -9 0 -18 t0 -13`, null, bone, 2.4);
      ctx.restore();
    }
  }

  function ripples(ctx, t, x, y, radius) {
    for (let i = 0; i < 3; i++) {
      const age = (t * .9 + i / 3) % 1;
      ctx.save();
      ctx.globalAlpha = (1 - age) * .66;
      ctx.beginPath();
      ctx.ellipse(x, y, radius + 43 * age, 32 + 39 * age, 0, 0, turn);
      ctx.strokeStyle = copper;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }
  }

  function drum(ctx, t, scenery) {
    if (scenery) display(ctx, t, '#42483d', 113);
    shape(ctx, 'M221 230 L243 204 H357 L379 230 M239 230 H361', null, '#b39570', 6);
    const vibration = Math.sin(t * 21) * Math.exp(-((t * 1.3) % 1) * 1.2);
    ctx.save();
    ctx.translate(vibration * 2.4, vibration * 1.4);
    shape(ctx, 'M225 77 Q294 47 375 77 Q406 145 375 206 Q294 238 225 206 Z', clay, copper, 2.2);
    shape(ctx, 'M239 85 Q302 64 361 83 L361 199 Q302 220 239 197 Z', '#976e50', '#d7b087', 1.5);
    ellipse(ctx, 222, 142, 47, 66, '#7c5c41');
    ellipse(ctx, 218, 142, 44, 60, '#d9c7a3');
    ellipse(ctx, 218, 142, 37 + vibration * 1.8, 52 + vibration * 2.2, '#bfa77c');
    for (let i = 0; i < 12; i++) {
      const a = i * turn / 12;
      ellipse(ctx, 219 + 39 * Math.cos(a), 142 + 56 * Math.sin(a), 2.2, 2.2, copper);
    }
    ctx.restore();
    ripples(ctx, t, 218, 142, 49);
  }

  function stoneChime(ctx, t, scenery) {
    if (scenery) display(ctx, t, '#394840', 120);
    shape(ctx, 'M190 236 V49 H410 V236 M172 236 H208 M392 236 H428', null, '#b39a76', 6);
    const x = 300, y = 65;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(.055 * Math.sin(t * 10.7));
    ctx.translate(-x, -y);
    shape(ctx, 'M300 49 V97', null, copper, 3);
    shape(ctx, 'M191 151 L281 83 L407 144 L371 203 L284 152 L222 208 Z', '#b7c1ab', bone, 2.2);
    shape(ctx, 'M194 151 L221 208 L284 152 L371 203 L407 144', null, '#788b7a', 4);
    ellipse(ctx, 300, 102, 6, 6, dark);
    ctx.restore();
    ripples(ctx, t, 300, 151, 102);
  }

  function scene(paint) {
    return { draw: (ctx, t) => paint(ctx, t, true), drawSubject: (ctx, t) => paint(ctx, t, false) };
  }

  const scenes = [];
  for (const [char, outline] of Object.entries(toolShapes)) {
    scenes.push([char, (ctx, t, scenery) => displayTool(ctx, t, scenery, outline)]);
  }
  scenes.push(
    ['壺', pot], ['皿', dish], ['盂', basin], ['爵', wineCup],
    ['缶', jar], ['豆', foodStand], ['鬲', tripodPot], ['鼓', drum], ['磬', stoneChime]
  );
  Object.assign(window.ANCIENT_MEANING_SCENES ??= {}, Object.fromEntries(scenes.map(
    ([char, paint]) => ['u' + char.codePointAt(0).toString(16), scene(paint)]
  )));
})();
