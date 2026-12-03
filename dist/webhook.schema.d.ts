import * as z from "zod";
export declare const RecipeDbWebhookClassSchema: z.ZodEnum<{
    playlist: "playlist";
    publish: "publish";
}>;
export type RecipeDbWebhookClass = z.infer<typeof RecipeDbWebhookClassSchema>;
export declare const RecipeDbWebhookTypeSchema: z.ZodEnum<{
    new: "new";
    change: "change";
}>;
export type RecipeDbWebhookType = z.infer<typeof RecipeDbWebhookTypeSchema>;
export declare const RecipeDbWebhookRequestSchema: z.ZodObject<{
    tenant_id: z.ZodUUID;
    ref_id: z.ZodUUID;
    trace_id: z.ZodOptional<z.ZodString>;
    '@type': z.ZodLiteral<"RecipeDbWebhookRequest">;
    class: z.ZodEnum<{
        playlist: "playlist";
        publish: "publish";
    }>;
    type: z.ZodEnum<{
        new: "new";
        change: "change";
    }>;
}, z.core.$strip>;
export type RecipeDbWebhookRequest = z.infer<typeof RecipeDbWebhookRequestSchema>;
export declare const RecipeDbWebhookProgressSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"RecipeDbWebhookProgress">;
}, z.core.$strip>;
export type RecipeDbWebhookProgress = z.infer<typeof RecipeDbWebhookProgressSchema>;
export declare const RecipeDbWebhookResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"RecipeDbWebhookResponse">;
}, z.core.$strip>;
export type RecipeDbWebhookResponse = z.infer<typeof RecipeDbWebhookResponseSchema>;
//# sourceMappingURL=webhook.schema.d.ts.map