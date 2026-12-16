import { describe, expect, it } from "vitest";
import { ChatAgent, addressedTo, parseArgs, parseChat, shellWords } from "./chat.js";
import { FileCity } from "./simcity.js";
import { RemoteCity, fromBase64, jsonLines, serveCity, toBase64, type Message } from "./remote.js";

/** A city file with Talk lines: what is said is told back as chat, as SimCity for X11 does. */
class ChattyCity extends FileCity {
	readonly heard: string[] = [];
	private readonly fns = new Set<(kind: string, text: string) => void>();
	async say(text: string, from = "SimCity's angel"): Promise<void> {
		this.talk(`${from}: ${text}`);
	}
	talk(line: string): void {
		this.heard.push(line);
		for (const fn of [...this.fns]) fn("chat", line);
	}
	events(fn: (kind: string, text: string) => void): () => void {
		this.fns.add(fn);
		return () => this.fns.delete(fn);
	}
}

const settle = () => new Promise((r) => setTimeout(r, 0));

describe("chat lines", () => {
	it("parses who said what, and what is addressed to a name", () => {
		expect(parseChat("Don: hi there")).toEqual({ text: "Don: hi there", from: "Don", body: "hi there" });
		expect(parseChat("no speaker").from).toBeUndefined();
		for (const s of ["mayor tax 7", "Mayor: tax 7", "MAYOR, tax 7", "@mayor tax 7"]) expect(addressedTo("mayor", s)).toBe("tax 7");
		expect(addressedTo("mayor", "mayoral race")).toBeNull();
		expect(addressedTo("mayor", "mayor")).toBe("");
	});

	it("splits words as a shell does", () => {
		expect(shellWords(`build "a park" 'a  b' x\\ y "q\\"t"`)).toEqual(["build", "a park", "a  b", "x y", 'q"t']);
		expect(shellWords(`name it Don's park`)).toEqual(["name", "it", "Don's", "park"]);
		expect(shellWords(`a "b`)).toEqual(["a", '"b']);
	});

	it("fills parameters in order or by name, checks and converts them", () => {
		const ps = [
			{ name: "x", type: "integer" as const },
			{ name: "y", type: "integer" as const },
			{ name: "kind", choices: ["park", "road"], default: "park" },
			{ name: "loud", type: "boolean" as const, optional: true },
		];
		expect(parseArgs(ps, ["3", "4"])).toEqual({ x: 3, y: 4, kind: "park" });
		expect(parseArgs(ps, ["--y=4", "--kind", "road", "3", "--loud"])).toEqual({ x: 3, y: 4, kind: "road", loud: true });
		expect(() => parseArgs(ps, ["3"])).toThrow(/y is missing/);
		expect(() => parseArgs(ps, ["3", "x"])).toThrow(/whole number/);
		expect(() => parseArgs(ps, ["3", "4", "lake"])).toThrow(/one of park, road/);
		expect(parseArgs([{ name: "words", rest: true }], ["a", "b"])).toEqual({ words: ["a", "b"] });
	});
});

describe("ChatAgent", () => {
	it("says as itself, hears others but not itself, and answers its name with commands and help", async () => {
		const city = new ChattyCity(undefined, "Haight");
		const agent = new ChatAgent(city, "mayor", { help: "The mayor's agent." });
		const all: string[] = [];
		agent.hear((l) => all.push(`${l.from}|${l.body}`));
		agent
			.command({
				name: "tax",
				help: "set the tax rate",
				params: [{ name: "rate", type: "integer", help: "0 to 20" }],
				run: async ({ args }) => {
					await city.set("tax", args.rate as number);
					return `tax is ${(await city.state()).tax}`;
				},
			})
			.command({ name: "ask", aliases: ["?"], help: "a question in plain words", natural: true, run: ({ text, line }) => `${line.from} asked: ${text}` });
		agent.serve();

		city.talk("Don: hello everyone");
		city.talk("Don: mayor tax 9");
		city.talk("Don: Mayor, ? what's the \"budget\"");
		city.talk("Don: mayor tax nine");
		city.talk("Don: mayor fly");
		city.talk("Don: mayor help tax");
		city.talk("Don: mayor");
		await settle();
		await settle();

		expect(all.filter((l) => l.startsWith("mayor|"))).toEqual([]);
		expect(all[0]).toBe("Don|hello everyone");
		const said = city.heard.filter((l) => l.startsWith("mayor: "));
		expect(said).toEqual([
			"mayor: tax is 9",
			`mayor: Don asked: what's the "budget"`,
			"mayor: tax: rate is a whole number, not nine. mayor tax <rate>",
			`mayor: mayor has no fly. Say "mayor help".`,
			"mayor: mayor tax <rate>: set the tax rate",
			"mayor:   rate (integer): 0 to 20",
			"mayor: The mayor's agent.",
			"mayor: mayor tax <rate>: set the tax rate",
			"mayor: mayor ask …: a question in plain words",
			"mayor: mayor help <command>: more about one",
		]);
	});

	it("passes anything else to otherwise", async () => {
		const city = new ChattyCity();
		new ChatAgent(city, "bot").otherwise(({ text }) => `you said ${text}`).serve();
		city.talk("Ann: bot build me a stadium");
		await settle();
		expect(city.heard.at(-1)).toBe("bot: you said build me a stadium");
	});

	it("needs a SimCity with chat", () => {
		expect(() => new ChatAgent(new FileCity(), "bot")).toThrow(/file\) has no chat/);
	});
});

describe("RemoteCity", () => {
	it("is the shared API over JSON lines, chat and files included", async () => {
		const city = new ChattyCity(undefined, "Faraway");
		const atServer = jsonLines(() => {});
		const atClient = jsonLines(() => {});
		const line = (m: Message) => `${JSON.stringify(m)}\n`;
		const server = serveCity(city, (m) => setTimeout(() => atClient.push(line(m))));
		atServer.listen((q) => server.handle(q));
		const remote = new RemoteCity({ send: (m) => setTimeout(() => atServer.push(line(m))), listen: (fn) => atClient.listen(fn) });

		await remote.set("tax", 3);
		expect((await remote.state()).tax).toBe(3);
		await remote.tile(5, 6, 0x2b);
		expect(await remote.tile(5, 6)).toBe(0x2b);
		const t = await remote.tiles(4, 6, 3, 1);
		expect([...t.tiles]).toEqual([0, 0x2b, 0]);

		const bytes = await remote.save();
		expect(bytes.length).toBe(27120);
		const back = new FileCity(bytes);
		expect(await back.tile(5, 6)).toBe(0x2b);
		await remote.load(bytes, "Moved");
		expect((await city.state()).name).toBe("Moved");

		const agent = new ChatAgent(remote, "angel");
		const lines: string[] = [];
		const stop = agent.hear((l) => lines.push(l.text));
		await new Promise((r) => setTimeout(r, 5));
		city.talk("Don: angel hi");
		await agent.say("hello, Don");
		await new Promise((r) => setTimeout(r, 5));
		expect(lines).toEqual(["Don: angel hi"]);
		expect(city.heard.at(-1)).toBe("angel: hello, Don");
		stop();
		await expect(remote.ask("city.fly")).rejects.toThrow(/no op city.fly/);
	});

	it("base64 round-trips every length", () => {
		for (const n of [0, 1, 2, 3, 4, 255]) {
			const b = Uint8Array.from({ length: n }, (_, i) => (i * 37) & 255);
			expect([...fromBase64(toBase64(b))]).toEqual([...b]);
		}
		expect(toBase64(Uint8Array.of(1, 2))).toBe("AQI=");
	});
});
