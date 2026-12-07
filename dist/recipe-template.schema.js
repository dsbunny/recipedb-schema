// vim: tabstop=8 softtabstop=0 noexpandtab shiftwidth=8 nosmarttab
import * as z from 'zod';
import { BaseParamsSchema } from '@dsbunny/recipe-schema';
import { TranscoderThreeFilterSchema } from '@dsbunny/transcoder-three-schema';
import { dsbunnyRegistry } from '@dsbunny/zod-registry';
export var RecipeTemplateSchema;
(function (RecipeTemplateSchema_1) {
    RecipeTemplateSchema_1.MediaCanvasFilterSchema = z.object({
        '@type': z.literal('MediaCanvasFilter')
            .describe('Type of the media canvas filter object'),
        canvas_ids: z.array(z.uuid()).min(1).max(1000)
            .describe('Array of canvas IDs'),
        filters: z.array(TranscoderThreeFilterSchema).min(1).max(16)
            .describe('Array of filters to apply to the canvas'),
    }).register(dsbunnyRegistry, {
        id: 'MediaCanvasFilterSchema',
        description: 'Media canvas filter schema.',
    });
    RecipeTemplateSchema_1.MediaCanvasTranscodeHintSchema = z.object({
        '@type': z.literal('MediaCanvasTranscodeHint')
            .describe('Type of the media canvas transcode hint object'),
        canvas_ids: z.array(z.uuid())
            .describe('Array of canvas IDs'),
        mime_type: z.string().min(3).max(2048)
            .regex(/^[ \t]*[!#$%&'*+.^_`|~0-9A-Za-z-]+\/[!#$%&'*+.^_`|~0-9A-Za-z-]+[ \t]*(?:;[ \t]*(?!codecs[ \t]*=)[!#$%&'*+.^_`|~0-9A-Za-z-]+[ \t]*=[ \t]*(?:[!#$%&'*+.^_`|~0-9A-Za-z-]+|"(?:[\t\x20-\x21\x23-\x5b\x5d-\x7e]|\\[\t\x20-\x7e])*")[ \t]*)*$/i)
            .describe('Target media type without a codecs parameter'),
        codecs: z.array(z.string().min(3).max(512))
            .describe('Target codecs for the canvas'),
    }).register(dsbunnyRegistry, {
        id: 'MediaCanvasTranscodeHintSchema',
        description: 'Media canvas transcode hint schema.',
    });
    RecipeTemplateSchema_1.MediaTemplateSchema = z.object({
        '@type': z.literal('MediaTemplate')
            .describe('Type of the media template object'),
        asset_id: z.uuid()
            .describe('Asset ID'),
        version: z.number().min(1)
            .describe('The version number of the asset'),
        params: BaseParamsSchema.optional()
            .describe('Runtime parameters for the asset'),
        // WARNING: 86400 seconds is the maximum duration of a media template
        duration_seconds: z.number().min(1).max(86400)
            .describe('Duration of the asset in seconds'),
        // Note `canvas_filters` and `canvas_transcode_hints` can
        // reference different sets of `canvas_id` values.
        canvas_filters: RecipeTemplateSchema_1.MediaCanvasFilterSchema.array().optional()
            .describe('Array of canvas filters'),
        canvas_transcode_hints: RecipeTemplateSchema_1.MediaCanvasTranscodeHintSchema.array().optional()
            .describe('Array of transcode hints for the canvas'),
    }).register(dsbunnyRegistry, {
        id: 'MediaTemplateSchema',
        description: 'Media template schema.',
    });
    RecipeTemplateSchema_1.PlaylistTemplateSchema = z.object({
        '@type': z.literal('PlaylistTemplate')
            .describe('Type of the playlist template object'),
        name: z.string().min(1).max(100)
            .describe('The name of the playlist'),
        tags: z.array(z.string().max(64))
            .describe('The tags of the playlist'),
        // WARNING: 1000 media templates is the maximum number of media templates that can be assigned to a playlist template
        media_templates: z.array(RecipeTemplateSchema_1.MediaTemplateSchema).min(1).max(1000)
            .describe('Array of media templates'),
    }).register(dsbunnyRegistry, {
        id: 'PlaylistTemplateSchema',
        description: 'Playlist template schema.',
    });
    // e.g. MO for Monday, 2MO for the second Monday of the month.
    RecipeTemplateSchema_1.NDaySchema = z.object({
        '@type': z.literal('NDay')
            .describe('Type of the Nth day object'),
        day: z.enum(['mo', 'tu', 'we', 'th', 'fr', 'sa', 'su'])
            .describe('Day of the week'),
        nth_of_period: z.number().int().optional()
            .describe('Nth day of the period'),
    }).register(dsbunnyRegistry, {
        id: 'NDaySchema',
        description: 'Nth day schema.',
    });
    RecipeTemplateSchema_1.RecurrenceRuleTemplateSchema = z.object({
        '@type': z.literal('RecurrenceRuleTemplate')
            .describe('Type of the recurrence rule template object'),
        frequency: z.enum([
            'secondly',
            'minutely',
            'hourly',
            'daily',
            'weekly',
            'monthly',
            'yearly',
        ])
            .describe('Frequency of the recurrence rule'),
        interval: z.number().int().min(1).max(1000).optional()
            .describe('Interval of the recurrence rule'),
        by_day: z.array(RecipeTemplateSchema_1.NDaySchema).optional()
            .describe('Array of Nth days'),
        by_month_day: z.array(z.number().int().min(1).max(31)).optional()
            .describe('Array of month days'),
        by_month: z.array(z.number().int().min(1).max(12)).optional()
            .describe('Array of months'),
        by_set_position: z.array(z.number().int()).optional()
            .describe('Array of set positions'),
        times: z.number().int().min(1).max(1000).optional()
            .describe('Number of times the recurrence rule repeats'),
        until: z.iso.datetime().optional()
            .describe('DateTime until the recurrence rule repeats'),
    }).register(dsbunnyRegistry, {
        id: 'RecurrenceRuleTemplateSchema',
        description: 'Recurrence rule template schema.',
    });
    RecipeTemplateSchema_1.ScheduledPlaylistTemplateSchema = z.object({
        '@type': z.literal('ScheduledPlaylistTemplate')
            .describe('Type of the scheduled playlist template object'),
        priority: z.number().int().min(0).max(10)
            .describe('Priority of the event'),
        start: z.iso.datetime()
            .describe('ISO datetime of the start of the event'),
        time_zone: z.string()
            .describe('Time zone of the event'),
        duration: z.string()
            .describe('Duration of the event'),
        playlist: RecipeTemplateSchema_1.PlaylistTemplateSchema,
        recurrence_rules: z.array(RecipeTemplateSchema_1.RecurrenceRuleTemplateSchema).optional()
            .describe('Array of recurrence rule templates'),
    }).register(dsbunnyRegistry, {
        id: 'ScheduledPlaylistTemplateSchema',
        description: 'Scheduled playlist template schema.',
    });
    RecipeTemplateSchema_1.RecipeTemplateSchema = z.object({
        '@type': z.literal('RecipeTemplate')
            .describe('Type of the recipe template object'),
        scheduled_playlists: z.array(RecipeTemplateSchema_1.ScheduledPlaylistTemplateSchema).min(1).max(1000)
            .describe('Array of scheduled playlist templates'),
    }).register(dsbunnyRegistry, {
        id: 'RecipeTemplateSchema',
        description: 'Recipe template schema.',
    });
})(RecipeTemplateSchema || (RecipeTemplateSchema = {}));
//# sourceMappingURL=recipe-template.schema.js.map