/**
 * MCP over a command bus: tools to list, preview, propose, dispatch and approve commands, and to
 * read the recording, for any bus. Every command's arguments come with their JSON Schema.
 */
import { schemaOf } from './args.js';
import type { CommandBus, CommandContext, CommandProposalStatus } from './bus.js';
import type { CommandLog } from './record.js';

export interface McpToolDescriptor {
	name: string;
	description: string;
	inputSchema: { type: 'object'; properties: Record<string, unknown>; required?: string[]; additionalProperties?: boolean };
}

export interface McpToolResult {
	content: Array<{ type: 'text'; text: string }>;
}

type Args = Record<string, unknown>;

const COMMAND_ARGS = {
	commandId: { type: 'string', description: 'The command id (or an alias).' },
	args: { type: 'object', description: "The command's arguments, as its schema in command_list says." },
	actor: { type: 'string', description: 'On whose behalf.' },
	reason: { type: 'string', description: 'Why, for the record.' },
};

export const COMMAND_MCP_TOOLS: McpToolDescriptor[] = [
	{ name: 'command_list', description: 'List the commands: ids, labels, arguments with their JSON Schema, shortcuts and policies.', inputSchema: { type: 'object', properties: {}, additionalProperties: false } },
	{ name: 'command_preview', description: 'Preview what a command would do, and whether it is enabled.', inputSchema: { type: 'object', properties: COMMAND_ARGS, required: ['commandId'], additionalProperties: false } },
	{ name: 'command_propose', description: 'Propose a command for a person to approve.', inputSchema: { type: 'object', properties: COMMAND_ARGS, required: ['commandId'], additionalProperties: false } },
	{ name: 'command_dispatch', description: 'Run a command; one that needs approval becomes a proposal.', inputSchema: { type: 'object', properties: { ...COMMAND_ARGS, source: { type: 'string' } }, required: ['commandId'], additionalProperties: false } },
	{ name: 'command_proposal_list', description: 'List proposals, optionally by status.', inputSchema: { type: 'object', properties: { status: { type: 'string', enum: ['pending', 'approved', 'rejected', 'executed'] } }, additionalProperties: false } },
	{ name: 'command_proposal_approve', description: 'Approve a pending proposal, which runs it.', inputSchema: { type: 'object', properties: { proposalId: { type: 'string' }, actor: { type: 'string' }, reason: { type: 'string' } }, required: ['proposalId'], additionalProperties: false } },
	{ name: 'command_proposal_reject', description: 'Reject a pending proposal.', inputSchema: { type: 'object', properties: { proposalId: { type: 'string' }, reason: { type: 'string' } }, required: ['proposalId'], additionalProperties: false } },
	{ name: 'command_recording_list', description: 'The recorded commands, as stream events [time, "command", "do", id, args, source, actor].', inputSchema: { type: 'object', properties: {}, additionalProperties: false } },
	{ name: 'command_recording_stream', description: 'The recording as a stream (@micropolis/stream), to save or replay.', inputSchema: { type: 'object', properties: {}, additionalProperties: false } },
	{ name: 'command_recording_clear', description: 'Clear the recording.', inputSchema: { type: 'object', properties: {}, additionalProperties: false } },
	{ name: 'command_dispatch_recorded', description: 'Clear the recording, run a command, and return its result with what was recorded.', inputSchema: { type: 'object', properties: { ...COMMAND_ARGS, source: { type: 'string' } }, required: ['commandId'], additionalProperties: false } },
];

export interface CommandMcp {
	tools: McpToolDescriptor[];
	call(name: string, args?: Args): Promise<McpToolResult>;
}

export function commandMcp(bus: CommandBus, log?: CommandLog): CommandMcp {
	const text = (value: unknown): McpToolResult => ({
		content: [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }],
	});
	const need = (v: unknown, name: string): string => {
		if (typeof v !== 'string' || !v) throw new Error(`Expected non-empty string argument: ${name}`);
		return v;
	};
	const context = (a: Args, source: string): CommandContext => ({
		source,
		args: typeof a.args === 'object' && a.args !== null && !Array.isArray(a.args) ? (a.args as Record<string, unknown>) : {},
		...(typeof a.actor === 'string' ? { actor: a.actor } : {}),
		...(typeof a.reason === 'string' ? { reason: a.reason } : {}),
	});
	const dispatch = (a: Args) => bus.dispatch(need(a.commandId, 'commandId'), context(a, typeof a.source === 'string' ? a.source : 'llm'));

	return {
		tools: COMMAND_MCP_TOOLS,
		async call(name, a = {}) {
			switch (name) {
				case 'command_list':
					return text(
						bus.list().map((c) => ({
							id: c.id,
							aliases: c.aliases,
							label: c.label,
							labelKey: c.labelKey,
							description: c.description,
							group: c.group,
							context: c.context,
							shortcut: c.shortcut,
							policy: c.policy,
							inputSchema: schemaOf(c.args),
						})),
					);
				case 'command_preview': {
					const id = need(a.commandId, 'commandId');
					const ctx = context(a, 'llm');
					return text({ commandId: id, enabled: bus.isEnabled(id, ctx), preview: await bus.preview(id, ctx) });
				}
				case 'command_propose':
					return text(await bus.propose(need(a.commandId, 'commandId'), context(a, 'llm')));
				case 'command_dispatch':
					return text(await dispatch(a));
				case 'command_proposal_list':
					return text(bus.listProposals(typeof a.status === 'string' ? (a.status as CommandProposalStatus) : undefined));
				case 'command_proposal_approve':
					return text(await bus.approveProposal(need(a.proposalId, 'proposalId'), context(a, 'button')));
				case 'command_proposal_reject':
					return text(bus.rejectProposal(need(a.proposalId, 'proposalId'), typeof a.reason === 'string' ? a.reason : undefined) ?? null);
				case 'command_recording_list':
					return text(log?.events ?? []);
				case 'command_recording_stream':
					return text(log?.stream() ?? null);
				case 'command_recording_clear':
					log?.clear();
					return text({ handled: true, message: 'Recording cleared' });
				case 'command_dispatch_recorded': {
					log?.clear();
					const result = await dispatch(a);
					return text({ result, events: log?.events ?? [] });
				}
				default:
					throw new Error(`Unknown command MCP tool: ${name}`);
			}
		},
	};
}
