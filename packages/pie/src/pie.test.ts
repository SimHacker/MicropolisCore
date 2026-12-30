import { test } from "node:test";
import assert from "node:assert/strict";
import { dropdown, fitRadius, BACK, BLENDER_ORDER, withMore, whyDisabled, isPie, CLOCK, CLOCK_ORDER, FIXED_ORDER, packArc, readingOrder, flowAround, withBack, CENTER, Tracker, byDirections, compassOf, fromList, hit, hitDirection, hitTarget, itemOf, pie, placeLabel, put, radial, slicePath, slots, type Item, type Shape } from "./index.js";

const eight = () => pie({ count: 8, center: { radius: 10 } }, [{ label: "N" }, { label: "NE" }, { label: "E" }]);

test("radial: eight slices, the first up, clockwise, 45 degrees each", () => {
	const s = radial({ count: 8 });
	assert.deepEqual(
		s.map((x) => [x.id, x.direction, x.subtend]),
		[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [`s${i}`, i * 45, 45])
	);
	assert.deepEqual(radial({ count: 4, first: 90, clockwise: false }).map((x) => x.direction), [90, 0, 270, 180]);
	assert.deepEqual(radial({ count: 2, ring: 1, gap: 10 }).map((x) => [x.id, x.subtend, x.ring]), [["r1s0", 170, 1], ["r1s1", 170, 1]]);
});

test("a pie keeps its shape while items come and go", () => {
	const p = eight();
	assert.deepEqual(slots(p), { filled: ["s0", "s1", "s2"], empty: ["s3", "s4", "s5", "s6", "s7"] });
	const q = put(put(p, "s6", { label: "W" }), "s1", undefined);
	assert.deepEqual(q.shape, p.shape);
	assert.deepEqual(slots(q).filled, ["s0", "s2", "s6"]);
	assert.equal(hit(q.shape, -50, 0), "s6");
});

test("hit: by angle and distance, the centre, gaps and disabled slices", () => {
	const p = eight();
	assert.equal(hit(p.shape, 0, -50), "s0");
	assert.equal(hit(p.shape, 50, 0), "s2");
	assert.equal(hit(p.shape, 0, 1000), "s4");
	assert.equal(hit(p.shape, 3, 3), null);
	const centred: Shape = { ...p.shape, center: { radius: 10, target: true } };
	assert.equal(hit(centred, 3, 3), CENTER);
	const gappy: Shape = { center: { radius: 10 }, slices: radial({ count: 4, gap: 30 }) };
	assert.equal(hit(gappy, 50, -50), null, "45 degrees falls in the gap between up and right");
	const off: Shape = { center: { radius: 10 }, slices: radial({ count: 4 }).map((s) => (s.id === "s1" ? { ...s, enabled: false } : s)) };
	assert.equal(hit(off, 50, 0), null);
});

test("rings: an inner ring and an outer one by distance", () => {
	const shape: Shape = { center: { radius: 10 }, slices: [...radial({ count: 4, outer: 60 }), ...radial({ count: 8, ring: 1, inner: 60 })] };
	assert.equal(hit(shape, 0, -30), "s0");
	assert.equal(hit(shape, 0, -100), "r1s0");
	assert.equal(hit(shape, 70, -70), "r1s1");
	assert.equal(hitDirection(shape, 44), "s0", "direction alone picks the inner ring");
	assert.equal(hitDirection(shape, 44, 1), "r1s1");
});

test("byDirections: fixed directions, each reaching halfway to its neighbours", () => {
	const s = byDirections([{ id: "up", direction: 0 }, { id: "right", direction: 90 }, { id: "left", direction: 270 }]);
	const by = Object.fromEntries(s.map((x) => [x.id, [x.direction, x.subtend]]));
	assert.deepEqual(by.up, [0, 90]);
	assert.deepEqual(by.right, [112.5, 135]);
	assert.deepEqual(by.left, [247.5, 135]);
	assert.deepEqual(byDirections([{ id: "only", direction: 30 }]).map((x) => x.subtend), [360]);
});

test("placeLabel: justified away from the centre by direction", () => {
	const at = (d: number) => {
		const p = placeLabel(d, 100);
		return [Math.round(p.x) + 0, Math.round(p.y) + 0, p.anchor, p.baseline];
	};
	assert.deepEqual(at(0), [0, -100, "middle", "auto"]);
	assert.deepEqual(at(90), [100, 0, "start", "middle"]);
	assert.deepEqual(at(180), [0, 100, "middle", "hanging"]);
	assert.deepEqual(at(270), [-100, 0, "end", "middle"]);
	assert.equal(placeLabel(300, 100, true).rotate, 390, "rotated on the left, kept right side up");
});

test("slicePath: an annular sector, and a full ring", () => {
	const shape: Shape = { center: { radius: 10 }, slices: radial({ count: 4 }) };
	assert.match(slicePath(shape, shape.slices[0]!, 100), /^M -70.711 -70.711 A 100 100 0 0 1 70.711 -70.711 L 7.071 -7.071 A 10 10 0 0 0 -7.071 -7.071 Z$/);
	assert.match(slicePath(shape, { id: "all", direction: 0, subtend: 360 }, 50), /A 50 50/);
});

test("press, drag and release chooses; released where it began, the menu stays up", () => {
	const t = new Tracker(eight());
	t.press(0);
	t.pointer(40, 0, 10);
	assert.equal(t.current, "s2");
	assert.deepEqual(t.release(20), { chosen: "s2" });
	assert.equal(t.phase, "closed");

	t.press(100);
	t.pointer(1, 1, 110);
	assert.equal(t.release(120), null);
	assert.equal(t.phase, "clicked");
	assert.equal(t.visible, true);
	t.pointer(0, -40, 200);
	t.press(210);
	assert.deepEqual(t.release(220), { chosen: "s0" });
});

test("information (a readout or info) is read, not chosen, and the menu stays up; with a submenu it opens", () => {
	const p = eight();
	const items = { ...p.items, s2: { label: "Speed 1.0x", readout: true }, s4: { label: "About", info: true, about: "What this is" }, s0: { label: "Disk", readout: true, submenu: eight() } };
	const t = new Tracker({ ...p, items });
	t.press(0);
	t.pointer(40, 0, 10);
	assert.deepEqual(t.release(20), { read: "s2" });
	assert.equal(t.phase, "clicked");
	assert.equal(t.visible, true);
	const i = new Tracker({ ...p, items });
	i.press(0);
	i.pointer(0, 40, 10);
	assert.deepEqual(i.release(20), { read: "s4" });
	const d = new Tracker({ ...p, items });
	d.press(100);
	d.pointer(0, -40, 110);
	assert.deepEqual(d.release(120), { chosen: "s0" });
});

test("letting go over an empty slice or in the centre chooses nothing", () => {
	const t = new Tracker(eight());
	t.press(0);
	t.pointer(-40, 0, 10);
	assert.equal(t.current, "s6");
	assert.deepEqual(t.release(20), { cancelled: true });
	const e = new Tracker(eight(), { chooseEmpty: true });
	e.press(0);
	e.pointer(-40, 0, 10);
	assert.deepEqual(e.release(20), { chosen: "s6" });
});

test("a centre target is chosen by a click", () => {
	const p = eight();
	const t = new Tracker({ ...p, shape: { ...p.shape, center: { radius: 10, target: true } } });
	t.press(0);
	assert.equal(t.current, CENTER);
	assert.deepEqual(t.release(50), { chosen: CENTER });
	// Opened from a handle, a click shows the menu; the centre is chosen by a second click.
	const h = new Tracker({ ...p, shape: { ...p.shape, center: { radius: 10, target: true } } }, { clickChoosesCenter: false });
	h.press(0);
	assert.equal(h.release(50), null);
	assert.equal(h.phase, "clicked");
	h.press(100);
	assert.deepEqual(h.release(150), { chosen: CENTER });
});

test("mouse-ahead: a quick flick chooses before the menu is drawn", () => {
	const t = new Tracker(eight(), { showDelay: 250 });
	t.press(0);
	t.pointer(40, 0, 60);
	assert.equal(t.visible, false);
	t.tick(320);
	assert.equal(t.visible, true, "250 ms after the pointer last moved");
	assert.deepEqual(t.release(330), { chosen: "s2" });
});

test("direction: the smoothed motion picks, wherever the pointer is", () => {
	const t = new Tracker(eight(), { selectBy: "direction" });
	t.press(0);
	for (let i = 0; i < 5; i++) t.motion(4, 0, i);
	assert.equal(t.current, "s2");
	for (let i = 0; i < 20; i++) t.motion(0, -4, 10 + i);
	assert.equal(t.current, "s0", "turning upward picks up, though the pointer is off to the right");
	const both = new Tracker(eight(), { selectBy: "both" });
	both.press(0);
	both.motion(3, 0, 1);
	assert.equal(both.current, null, "one small motion smooths to less than minMotion");
	both.motion(3, 0, 2);
	assert.equal(both.current, "s2", "inside the centre, by direction");
	both.motion(0, -60, 3);
	assert.equal(both.current, "s0", "out of it, by angle: (6, -60) is six degrees right of up");
});

test("fromList: Blender's order, opposite pairs first, the rest left empty in place", () => {
	const p = fromList([{ label: "a" }, { label: "b" }, { label: "c" }]);
	assert.deepEqual(BLENDER_ORDER, ["W", "E", "S", "N", "NW", "NE", "SW", "SE"]);
	assert.equal(p.items.W?.label, "a");
	assert.equal(p.items.E?.label, "b");
	assert.equal(p.items.S?.label, "c");
	assert.deepEqual(slots(p).empty, ["N"], "evened to four slices, north left empty");
	assert.deepEqual(slots(fromList([{ label: "a" }, { label: "b" }, { label: "c" }], { evenify: false })).empty, ["N", "NE", "SE", "SW", "NW"]);
	assert.equal(hit(p.shape, -50, 0), "W");
	assert.equal(compassOf(100), "E");
});

test("fromList: past eight, the rest go into lists in the south and north slices", () => {
	const items: Item[] = Array.from({ length: 11 }, (_, i) => ({ label: `i${i}` }));
	const p = fromList(items);
	assert.deepEqual(p.items.S?.list?.map((x) => x.label), ["i8", "i10"]);
	assert.deepEqual(p.items.N?.list?.map((x) => x.label), ["i9"]);
	assert.equal(itemOf(p, "S.1")?.label, "i10");
	assert.equal(itemOf(p, "S")?.label, "i2");
	assert.equal(items[2]!.list, undefined, "the list given is not changed");
});

test("the items as drawn come first: a label reaching into the next slice is still its own", () => {
	const p = eight();
	assert.equal(hitTarget([{ id: "s2", x: 40, y: -8, w: 60, h: 16 }], 50, 0), "s2");
	const t = new Tracker(p);
	// s1's label drawn wide, reaching down into s2's slice.
	t.targets = [{ id: "s1", x: 30, y: -40, w: 80, h: 34 }];
	t.press(0);
	t.pointer(60, -10, 10);
	assert.equal(hit(p.shape, 60, -10), "s2", "by the slices alone it would be s2");
	assert.equal(t.current, "s1", "but the pointer is on s1's label");
	t.pointer(60, 5, 20);
	assert.equal(t.current, "s2", "off every label, the slices decide");
	t.targets.push({ id: "s2.0", x: 50, y: 20, w: 40, h: 16 });
	t.pointer(60, 25, 30);
	assert.equal(t.current, "s2.0", "a list entry is a target of its own");
});

test("flowAround: pinned slices keep their directions, the rest share the arcs between them", () => {
	const one = flowAround([{ id: "back", direction: 180 }], ["a", "b", "c"]);
	const by = Object.fromEntries(one.map((x) => [x.id, x.direction]));
	assert.deepEqual(by, { back: 180, a: 270, b: 0, c: 90 });
	const two = flowAround([{ id: "up", direction: 0 }, { id: "right", direction: 90 }], ["x", "y", "z", "w"]);
	const d = Object.fromEntries(two.map((x) => [x.id, x.direction]));
	const sub = Object.fromEntries(two.map((x) => [x.id, x.subtend]));
	assert.equal(d.up, 0, "pinned exactly");
	assert.equal(d.right, 90, "pinned exactly");
	// Shared by arc size: one in the 90-degree arc, three in the 270-degree one; the flowing
	// slices are centred in what they cover, having taken up the room the pinned ones left.
	assert.ok(d.x! > 0 && d.x! < 90, "x in the small arc");
	for (const k of ["y", "z", "w"]) assert.ok(d[k]! > 90 && d[k]! < 360, `${k} in the big arc`);
	assert.equal(sub.up, 45, "up reaches 22.5 each way, as far as its nearer neighbour allows");
	assert.equal(Math.round(two.reduce((a, x) => a + x.subtend, 0)), 360, "no gaps and no overlaps");
	for (const x of two) assert.equal(hit({ center: { radius: 1 }, slices: two }, Math.sin((x.direction * Math.PI) / 180) * 50, -Math.cos((x.direction * Math.PI) / 180) * 50), x.id);
});

test("withBack: a submenu opened rightward goes back leftward, its items round the rest", () => {
	const sub = pie({ count: 3 }, [{ label: "one" }, { label: "two" }, { label: "three" }]);
	const w = withBack(sub, 90);
	assert.equal(hit(w.shape, -50, 0), BACK);
	assert.equal(w.items[BACK]?.label, "Back");
	assert.deepEqual(slots(w).filled.length, 4);
	const kept = { ...sub, keepShape: true };
	assert.equal(withBack(kept, 90), kept, "a shape stated by hand is kept");
});

test("fromList on a clock: twelve slices named for the hours, filled quarters first", () => {
	const items = Array.from({ length: 5 }, (_, i) => ({ label: `i${i}` }));
	const p = fromList(items, { dial: CLOCK, order: CLOCK_ORDER });
	assert.equal(p.shape.slices.length, 12);
	assert.deepEqual(["12", "6", "9", "3", "10"].map((h) => p.items[h]?.label), ["i0", "i1", "i2", "i3", "i4"]);
	assert.equal(hit(p.shape, 50, 0), "3");
	assert.equal(hit(p.shape, 0, 50), "6");
	assert.ok(p.shape.slices.every((s) => s.subtend === 30));
	const many = fromList(Array.from({ length: 14 }, (_, i) => ({ label: `m${i}` })), { dial: CLOCK, order: CLOCK_ORDER });
	assert.deepEqual([many.items["6"]?.list?.[0]?.label, many.items["12"]?.list?.[0]?.label], ["m12", "m13"], "overflow down, then up");
});

test("packArc: a submenu packed on an outer ring, centred on its parent, the rest of the ring empty", () => {
	const inner: Shape["slices"] = radial({ count: 4, outer: 80 });
	const arc = packArc(["a", "b", "c"], { around: 90, inner: 80, outer: 120, ring: 1, width: 50 });
	const shape: Shape = { center: { radius: 10 }, slices: [...inner, ...arc] };
	const sub = arc.map((x) => Math.round(x.subtend * 10) / 10);
	assert.deepEqual(sub, [28.6, 28.6, 28.6], "50 px at radius 100 is 28.6 degrees each");
	assert.equal(Math.round(arc[1]!.direction), 90, "the middle one faces its parent");
	assert.equal(hit(shape, 100, 0), "b");
	assert.equal(hit(shape, 0, -100), null, "the outer ring is empty away from the arc");
	assert.equal(hit(shape, 0, -50), "s0", "the inner ring is as it was");
});

test("evenify: the fewest even slices that hold the items, two, four or eight", () => {
	const two = fromList([{ label: "a" }, { label: "b" }]);
	assert.deepEqual(two.shape.slices.map((x) => [x.id, x.subtend]), [["E", 180], ["W", 180]]);
	const five = fromList([1, 2, 3, 4, 5].map((i) => ({ label: `${i}` })), { order: FIXED_ORDER });
	assert.equal(five.shape.slices.length, 8);
	const three = fromList([{ label: "a" }, { label: "b" }, { label: "c" }], { order: FIXED_ORDER });
	assert.deepEqual(Object.keys(three.items), ["N", "E", "S"]);
	assert.equal(three.shape.slices.length, 4);
});

test("readingOrder: Don's 1998 order, read like a page", () => {
	assert.deepEqual(readingOrder(3), ["N", "W", "E"]);
	assert.deepEqual(readingOrder(6).slice(0, 6), ["N", "NW", "NE", "W", "E", "SW"]);
});

test("the menu appears when the hand stops, not while it moves", () => {
	const t = new Tracker(pie({ count: 8, center: { radius: 10 } }, [{ label: "a" }]), { showDelay: 250 });
	t.press(0);
	for (let ms = 50; ms <= 600; ms += 50) t.pointer(ms / 10, 0, ms);
	assert.equal(t.visible, false, "moving steadily for 600 ms, still not drawn");
	t.tick(800);
	assert.equal(t.visible, false, "200 ms still is not yet enough");
	t.tick(860);
	assert.equal(t.visible, true, "250 ms still, it appears");
	t.pointer(80, 0, 900);
	assert.equal(t.visible, true, "and once drawn it stays");
});

test("a shaky hand is still: jitter inside stillRadius does not put the menu off", () => {
	const t = new Tracker(pie({ count: 8, center: { radius: 10 } }, [{ label: "a" }]), { showDelay: 250, stillRadius: 3 });
	t.press(0);
	for (let ms = 20; ms <= 300; ms += 20) t.pointer(ms % 40 ? 1 : -1, ms % 60 ? 1 : 0, ms);
	assert.equal(t.visible, true, "wobbling a pixel or two for 300 ms, the menu is drawn");
});

test("withMore: nineteen items become seven and More, and More's seven and More", () => {
	const items = Array.from({ length: 19 }, (_, i) => ({ label: `i${i}` }));
	const top = withMore(items);
	assert.equal(top.length, 8);
	assert.deepEqual(top.slice(0, 7).map((x) => x.label), ["i0", "i1", "i2", "i3", "i4", "i5", "i6"]);
	const more = top[7]!;
	assert.equal(more.label, "More…");
	assert.ok(isPie(more.submenu));
	const second = Object.values(more.submenu.items).filter((x) => x);
	assert.equal(second.length, 8, "seven more and another More: the centre is the way back, so no slice is given up");
	const backed = withMore(items, 8, "More…", undefined, true, true)[7]!;
	assert.ok(isPie(backed.submenu));
	assert.equal(Object.values(backed.submenu.items).filter((x) => x).length, 7, "with back slices, six more and another More, leaving a slice for the way back");
	assert.equal(withBack(backed.submenu, 90).shape.slices.length, 8);
	assert.equal(withMore(items.slice(0, 8)).length, 8, "eight fit as they are");
});

test("from the keyboard: aim by direction, step through every choice, choose", () => {
	const p = fromList(Array.from({ length: 10 }, (_, i) => ({ label: `i${i}` })));
	const t = new Tracker(p);
	t.openClicked(0);
	t.aim(90, 1);
	assert.equal(t.current, "E");
	assert.deepEqual(t.choices().slice(0, 4), ["N", "N.0", "NE", "E"], "round the pie, each slice then its list");
	assert.ok(t.choices().includes("S.0") && t.choices().includes("N.0"), "list entries can be reached");
	t.step(1, 2);
	assert.equal(t.current, "SE");
	t.step(-1, 3);
	t.step(-1, 4);
	assert.equal(t.current, "NE");
	assert.deepEqual(t.choose(5), { chosen: "NE" });
	const none = new Tracker(p);
	none.openClicked(0);
	assert.deepEqual(none.choose(1), { cancelled: true });
});

test("the evenizer: an odd count gets an empty slice, so one item is an on/off switch", () => {
	const one = pie({}, [{ label: "Go" }]);
	assert.equal(one.shape.slices.length, 2, "one item and a cancel as big as it");
	assert.deepEqual(slots(one), { filled: [one.shape.slices[0]!.id], empty: [one.shape.slices[1]!.id] });
	assert.equal(hit(one.shape, 0, -50), one.shape.slices[0]!.id, "the item is up");
	assert.equal(one.items[hit(one.shape, 0, 50)!], undefined, "down is empty: letting go there chooses nothing");
	assert.equal(pie({}, [{ label: "a" }, { label: "b" }, { label: "c" }]).shape.slices.length, 4);
	assert.equal(pie({ count: 7 }).shape.slices.length, 8);
	assert.equal(pie({ count: 8 }).shape.slices.length, 8);
	assert.equal(pie({ evenify: false }, [{ label: "Go" }]).shape.slices.length, 1, "off, the count is kept");
	assert.equal(pie({ count: 11 }).shape.slices.length, 12, "eleven become twelve");
	assert.equal(pie({ count: 13 }).shape.slices.length, 13, "past twelve, no hole is added");
	assert.equal(pie({ count: 7, evenify: 6 }).shape.slices.length, 7, "a lower limit of its own");
	assert.equal(fromList([{ label: "Go" }]).shape.slices.length, 2, "fromList evens on the compass too");
});

test("placeLabel with justify and flow away: each group grows away from the centre by its compass direction", () => {
	const at = (d: number) => {
		const p = placeLabel(d, 100, false, { justify: "away", flow: "away" });
		return `${p.anchor} ${p.justify} ${p.flow}`;
	};
	assert.equal(at(0), "middle bottom up", "north stands on its point, centred, stacking up");
	assert.equal(at(45), "start bottom right", "north-east stands on it, running right");
	assert.equal(at(90), "start middle right", "east is centred on it");
	assert.equal(at(135), "start top right", "south-east hangs from it");
	assert.equal(at(180), "middle top down", "south hangs from it, centred, stacking down");
	assert.equal(at(225), "end top left");
	assert.equal(at(270), "end middle left");
	assert.equal(at(315), "end bottom left");
	assert.equal(placeLabel(45, 100).justify, "first", "by default the first line is level with the point");
});

test("dropdown: a linear menu as a pie; entries chosen by pointing at them, the rest of their slice and the empty slice choose nothing", () => {
	const d = dropdown([{ label: "Cut" }, { label: "Copy" }, { label: "Paste" }]);
	assert.equal(d.shape.slices.length, 2);
	const [up, down] = d.shape.slices;
	assert.equal(up!.direction, 0);
	assert.equal(down!.direction, 180);
	assert.equal(d.items[up!.id], undefined);
	const t = new Tracker(d);
	t.targets = [{ id: `${down!.id}.1`, x: -20, y: 80, w: 40, h: 16 }];
	t.press(0);
	t.pointer(0, 88, 10);
	assert.deepEqual(t.release(20), { chosen: `${down!.id}.1` });
	const bare = new Tracker(d);
	bare.press(0);
	bare.pointer(30, 40, 10);
	assert.deepEqual(bare.release(20), { cancelled: true }, "the list's slice outside its entries");
	const r = dropdown([{ label: "A" }], { toward: "right" });
	assert.equal(r.shape.slices[1]!.direction, 90);
});

test("linear: drawn at once, only the items' boxes choose, no centre", () => {
	const d = dropdown([{ label: "Cut" }, { label: "Copy" }]);
	assert.equal(d.linear, true);
	const down = d.shape.slices[1]!.id;
	const t = new Tracker(d);
	t.targets = [{ id: `${down}.0`, x: -30, y: 6, w: 60, h: 18 }];
	t.press(0);
	assert.equal(t.visible, true, "a pulldown shows at once");
	assert.equal(t.current, null);
	t.pointer(0, 60, 10);
	assert.equal(t.current, null, "below the items, in their slice: nothing");
	t.pointer(0, 12, 20);
	assert.equal(t.current, `${down}.0`);
	assert.deepEqual(t.release(30), { chosen: `${down}.0` });
});

test("colorVars: a profile as CSS custom properties, only what it names", async () => {
	const { colorVars, COLOR_PROFILES, COLOR_KEYS } = await import("./index.js");
	assert.equal(colorVars({ back: "red", currentText: "rgb(0 0 0 / 0.5)" }), "--pie-label-bg:red;--pie-label-current:rgb(0 0 0 / 0.5)");
	assert.equal(colorVars(undefined), "");
	for (const p of Object.values(COLOR_PROFILES)) assert.deepEqual(Object.keys(p).sort(), [...COLOR_KEYS].sort());
});

test("a pull-out: once on its label, again at each notch past it, along its slice, up to its most", () => {
	const p = pie({ count: 4, center: { radius: 10 } }, [{ label: "up" }, { label: "right", pull: { step: 20, most: 4 } }]);
	const t = new Tracker(p, { showDelay: 0 });
	t.openClicked(0);
	t.targets = [{ id: "s1", x: 60, y: -10, w: 40, h: 20 }];
	const at = (x: number, y: number) => (t.pointer(x, y, 1), t.pulled);
	assert.equal(at(0, 0), 0, "nothing is current in the centre");
	assert.equal(at(30, 0), 1);
	assert.equal(at(95, 5), 1, "anywhere on the label");
	assert.equal(at(121, 0), 2);
	assert.equal(at(121, 60), 2, "straying to the side changes nothing");
	assert.equal(at(161, 0), 4);
	assert.equal(at(900, 0), 4, "no further than its most");
	assert.equal(at(0, -200), 1, "an item that doesn't pull is itself, once");
	t.aim(90, 2);
	t.pointer(30, 0, 3);
	t.nudge(1);
	assert.equal(t.pulled, 2, "from the keyboard");
	t.nudge(-1);
	t.nudge(-1);
	assert.equal(t.pulled, 1, "and no less than once");
	assert.deepEqual(t.release(4), { chosen: "s1" });
});

test("a smooth pull-out: every distance its own amount, from the centre out", () => {
	const t = new Tracker(pie({ count: 4, center: { radius: 10 } }, [{ label: "up" }, { label: "right", pull: { step: 50, most: 3, smooth: true } }]), { showDelay: 0 });
	t.openClicked(0);
	t.targets = [{ id: "s1", x: 60, y: -10, w: 50, h: 20 }];
	const at = (x: number) => (t.pointer(x, 0, 1), +t.pulled.toFixed(3));
	assert.deepEqual([10, 60, 110, 135, 160, 500].map(at), [0, 0.5, 1, 1.5, 2, 3]);
	t.pointer(0, 0, 2);
	t.aim(90, 3);
	assert.equal(t.pulled, 1, "from the keyboard, once");
	t.nudge(1);
	assert.equal(+t.pulled.toFixed(3), 1.1);
});

test("a flick before the menu is drawn is one notch, however far", () => {
	const t = new Tracker(pie({ count: 4 }, [{ label: "up", pull: { step: 10 } }]), { showDelay: 250 });
	t.press(0);
	t.pointer(0, -400, 20);
	assert.equal(t.pulled, 1);
});

test("fitRadius pushes crowded labels out, and leaves apart ones where they are", () => {
	// Labels 20 wide and 10 high, measured at radius 60.
	const at = (deg: number) => {
		const a = (deg * Math.PI) / 180;
		const dx = Math.sin(a), dy = -Math.cos(a);
		return { left: dx * 60, right: dx * 60 + 20, top: dy * 60 - 5, bottom: dy * 60 + 5, dx, dy };
	};
	assert.ok(fitRadius([at(80), at(90)], 60, 60) > 60);
	assert.equal(fitRadius([at(0), at(180)], 60, 60), 60);
});

test("evenify 'always' evens any count; the default stops at twelve", () => {
	assert.equal(pie({ count: 13, first: 0, evenify: "always" }).shape.slices.length, 14);
	assert.equal(pie({ count: 13, first: 0 }).shape.slices.length, 13);
});

test("a disabled item says why: a string, a function, a getter; none when enabled", () => {
	assert.equal(whyDisabled({ label: "Land here", disabled: true, whyDisabled: "You are already here" }), "You are already here");
	assert.equal(whyDisabled({ label: "Land here", disabled: false, whyDisabled: "You are already here" }), "");
	let here = "a";
	const item = { label: "Land here", whyDisabled: (it: { label?: string }) => `Already on ${here}, said by ${it.label}`, get disabled() { return here === "a"; } };
	assert.equal(whyDisabled(item), "Already on a, said by Land here");
	here = "b";
	assert.equal(whyDisabled(item), "");
	assert.equal(whyDisabled(undefined), "");
});
