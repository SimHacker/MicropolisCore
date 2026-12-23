import { strict as assert } from "node:assert";
import { test } from "vitest";
import { check, defineDialect } from "./dialects.js";

// Toy dialects for the toy machine here; the real machines' dialects live with the machines.
defineDialect({ name: "toy-tty", about: "A test terminal.", kinds: { text: { args: ["text"] } } });
defineDialect({ name: "toy-board", about: "A test board.", kinds: { reset: { args: [] } } });
import { isStream, type Stream } from "./stream.js";
import { Tape, sumOf } from "./tape.js";

/** A machine whose every tick depends on every one before, and on just when each key came. */
function machine(seen: string[] = [], ended: (s: Stream) => void = () => {}) {
	const m = { now: 1000, h: 7, wall: 0 };
	const tape = new Tape({
		now: () => m.now,
		hz: () => 100,
		devices: { tty: { dialect: "toy-tty", kinds: { text: (t) => void (m.h = (m.h * 31 + String(t).charCodeAt(0)) | 0) } } },
		page: (id, json) => seen.push(`${id} ${json}`),
		ended,
	});
	const run = (n: number) => {
		const end = m.now + n;
		while (m.now < end) {
			const stop = tape.until(end);
			while (m.now < stop) (m.now += 3), (m.h = (Math.imul(m.h, 1664525) + m.now) | 0);
			tape.poll();
			if (tape.mode === "idle" && stop < end) return;
		}
	};
	return { m, tape, run };
}

test("a tape played from the same start, in other slices, ends at the same tick in the same state", () => {
	const a = machine();
	a.tape.record("t", "toy");
	a.run(50);
	assert.equal(a.tape.put("tty", "text", "x"), true);
	a.tape.note("outline:mem", '{"open":true}');
	a.run(7);
	a.tape.put("tty", "text", "y");
	a.run(90);
	const s = a.tape.finish()!;
	assert.ok(isStream(JSON.parse(JSON.stringify(s))));
	assert.deepEqual(check(s), []);
	const seen: string[] = [];
	let over = 0;
	const b = machine(seen, () => (over += 1));
	b.tape.play(s);
	assert.equal(b.tape.put("tty", "text", "z"), false);
	for (let i = 0; i < 400 && b.tape.mode === "playing"; i++) b.run(1);
	assert.equal(over, 1);
	assert.deepEqual([b.m.now, b.m.h], [a.m.now, a.m.h]);
	assert.deepEqual(seen, ['outline:mem {"open":true}']);
});

test("an event that takes the machine time is stamped when it began", () => {
	let now = 0;
	const tape = new Tape({ now: () => now, hz: () => 100, devices: { board: { dialect: "toy-board", kinds: { reset: () => void (now += 7) } } } });
	tape.record("t", "toy");
	now = 50;
	tape.put("board", "reset");
	assert.equal(tape.finish()!.events[0]![0], 50);
});

test("with the tape on, the wall's clock is the recording's", () => {
	const a = machine();
	a.tape.record("t", "toy");
	a.run(300);
	const then = a.tape.wall(), s = a.tape.finish()!;
	const b = machine();
	b.tape.play({ ...s, length: 10_000 });
	b.run(300);
	assert.equal(b.tape.wall(), then);
	b.tape.stop();
	assert.ok(Math.abs(b.tape.wall() - Date.now()) < 1000);
});

test("a sum tells two sets of files apart, whatever their order", () => {
	const f = (a: number): [string, Uint8Array][] => [["a", new Uint8Array([a])], ["b", new Uint8Array([2])]];
	assert.equal(sumOf(f(1)), sumOf(f(1).reverse()));
	assert.notEqual(sumOf(f(1)), sumOf(f(3)));
	assert.equal(sumOf(f(1), (p) => p === "a"), sumOf(f(3), (p) => p === "a"));
});
