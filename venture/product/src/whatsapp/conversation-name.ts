/** One conversation object per member. Stored objects have this name, so it must not change. */
export function conversationName(companyId: string, subject: string): string {
  return `company:${companyId}:conversation:whatsapp-${subject}`;
}
