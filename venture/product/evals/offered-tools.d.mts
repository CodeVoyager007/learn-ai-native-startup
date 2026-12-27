type OfferedTool = { name: string; description: string; parameters: Record<string, unknown> };
export const OFFERED_TOOLS: OfferedTool[];
export function fingerprintOf(tools?: OfferedTool[]): Promise<string>;
