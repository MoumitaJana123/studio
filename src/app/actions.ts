'use server';

import { summarizeAnnouncement as summarize } from '@/ai/flows/summarize-announcement';
import type { SummarizeAnnouncementInput, SummarizeAnnouncementOutput } from '@/ai/flows/summarize-announcement';

export async function summarizeAnnouncement(input: SummarizeAnnouncementInput): Promise<SummarizeAnnouncementOutput> {
  // Here you could add authentication, logging, etc.
  return await summarize(input);
}
