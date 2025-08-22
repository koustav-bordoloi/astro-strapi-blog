import { z } from "zod";

export const LandingPageSchema = z.object({
    id: z.number(),
    documentId: z.string(),
    title: z.string(),
    description: z.string(),
});
export type LandingPage = z.infer<typeof LandingPageSchema>;

export type StrapiResponse<T = null> = {
    success: boolean;
    data?: T;
    error?: {
        status: number;
        name: string;
        message: string;
        details?: Record<string, unknown>;
    };
    meta?: {
        pagination: {
            page: number;
            pageSize: number;
            pageCount: number;
            total: number;
        };
    };
};
