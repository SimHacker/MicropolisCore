/** Whether the help (keys and where to read more) is showing: the ? key and the HUD's ? share it. */
export const help = $state({ open: false });

export function toggleHelp(): void {
	help.open = !help.open;
}
