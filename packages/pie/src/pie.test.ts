import { test } from "node:test";
import assert from "node:assert/strict";
import { CENTER, Tracker, byDirections, hit, hitDirection, pie, placeLabel, put, radial, slicePath, slots, type Shape } from "./index.js";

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
});

test("mouse-ahead: a quick flick chooses before the menu is drawn", () => {
	const t = new Tracker(eight(), { showDelay: 250 });
	t.press(0);
	t.pointer(40, 0, 60);
	assert.equal(t.visible, false);
	t.tick(300);
	assert.equal(t.visible, true);
	assert.deepEqual(t.release(310), { chosen: "s2" });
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
