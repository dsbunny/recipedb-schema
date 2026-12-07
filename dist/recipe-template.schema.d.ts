import * as z from 'zod';
export declare namespace RecipeTemplateSchema {
    const MediaCanvasFilterSchema: z.ZodObject<{
        '@type': z.ZodLiteral<"MediaCanvasFilter">;
        canvas_ids: z.ZodArray<z.ZodUUID>;
        filters: z.ZodArray<z.ZodObject<{
            '@type': z.ZodLiteral<"TranscoderThreeFilter">;
            sx: z.ZodOptional<z.ZodNumber>;
            sy: z.ZodOptional<z.ZodNumber>;
            sWidth: z.ZodNumber;
            sHeight: z.ZodNumber;
            dx: z.ZodOptional<z.ZodNumber>;
            dy: z.ZodOptional<z.ZodNumber>;
            dWidth: z.ZodNumber;
            dHeight: z.ZodNumber;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    const MediaCanvasTranscodeHintSchema: z.ZodObject<{
        '@type': z.ZodLiteral<"MediaCanvasTranscodeHint">;
        canvas_ids: z.ZodArray<z.ZodUUID>;
        mime_type: z.ZodString;
        codecs: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
    type MediaCanvasTranscodeHint = z.infer<typeof MediaCanvasTranscodeHintSchema>;
    const MediaTemplateSchema: z.ZodObject<{
        '@type': z.ZodLiteral<"MediaTemplate">;
        asset_id: z.ZodUUID;
        version: z.ZodNumber;
        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        duration_seconds: z.ZodNumber;
        canvas_filters: z.ZodOptional<z.ZodArray<z.ZodObject<{
            '@type': z.ZodLiteral<"MediaCanvasFilter">;
            canvas_ids: z.ZodArray<z.ZodUUID>;
            filters: z.ZodArray<z.ZodObject<{
                '@type': z.ZodLiteral<"TranscoderThreeFilter">;
                sx: z.ZodOptional<z.ZodNumber>;
                sy: z.ZodOptional<z.ZodNumber>;
                sWidth: z.ZodNumber;
                sHeight: z.ZodNumber;
                dx: z.ZodOptional<z.ZodNumber>;
                dy: z.ZodOptional<z.ZodNumber>;
                dWidth: z.ZodNumber;
                dHeight: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        canvas_transcode_hints: z.ZodOptional<z.ZodArray<z.ZodObject<{
            '@type': z.ZodLiteral<"MediaCanvasTranscodeHint">;
            canvas_ids: z.ZodArray<z.ZodUUID>;
            mime_type: z.ZodString;
            codecs: z.ZodArray<z.ZodString>;
        }, z.core.$strip>>>;
    }, z.core.$strip>;
    type MediaTemplate = z.infer<typeof MediaTemplateSchema>;
    const PlaylistTemplateSchema: z.ZodObject<{
        '@type': z.ZodLiteral<"PlaylistTemplate">;
        name: z.ZodString;
        tags: z.ZodArray<z.ZodString>;
        media_templates: z.ZodArray<z.ZodObject<{
            '@type': z.ZodLiteral<"MediaTemplate">;
            asset_id: z.ZodUUID;
            version: z.ZodNumber;
            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
            duration_seconds: z.ZodNumber;
            canvas_filters: z.ZodOptional<z.ZodArray<z.ZodObject<{
                '@type': z.ZodLiteral<"MediaCanvasFilter">;
                canvas_ids: z.ZodArray<z.ZodUUID>;
                filters: z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"TranscoderThreeFilter">;
                    sx: z.ZodOptional<z.ZodNumber>;
                    sy: z.ZodOptional<z.ZodNumber>;
                    sWidth: z.ZodNumber;
                    sHeight: z.ZodNumber;
                    dx: z.ZodOptional<z.ZodNumber>;
                    dy: z.ZodOptional<z.ZodNumber>;
                    dWidth: z.ZodNumber;
                    dHeight: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>>>;
            canvas_transcode_hints: z.ZodOptional<z.ZodArray<z.ZodObject<{
                '@type': z.ZodLiteral<"MediaCanvasTranscodeHint">;
                canvas_ids: z.ZodArray<z.ZodUUID>;
                mime_type: z.ZodString;
                codecs: z.ZodArray<z.ZodString>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    type PlaylistTemplate = z.infer<typeof PlaylistTemplateSchema>;
    const NDaySchema: z.ZodObject<{
        '@type': z.ZodLiteral<"NDay">;
        day: z.ZodEnum<{
            mo: "mo";
            tu: "tu";
            we: "we";
            th: "th";
            fr: "fr";
            sa: "sa";
            su: "su";
        }>;
        nth_of_period: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
    type NDay = z.infer<typeof NDaySchema>;
    const RecurrenceRuleTemplateSchema: z.ZodObject<{
        '@type': z.ZodLiteral<"RecurrenceRuleTemplate">;
        frequency: z.ZodEnum<{
            secondly: "secondly";
            minutely: "minutely";
            hourly: "hourly";
            daily: "daily";
            weekly: "weekly";
            monthly: "monthly";
            yearly: "yearly";
        }>;
        interval: z.ZodOptional<z.ZodNumber>;
        by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
            '@type': z.ZodLiteral<"NDay">;
            day: z.ZodEnum<{
                mo: "mo";
                tu: "tu";
                we: "we";
                th: "th";
                fr: "fr";
                sa: "sa";
                su: "su";
            }>;
            nth_of_period: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>>;
        by_month_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        by_month: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        times: z.ZodOptional<z.ZodNumber>;
        until: z.ZodOptional<z.ZodISODateTime>;
    }, z.core.$strip>;
    type RecurrenceRuleTemplate = z.infer<typeof RecurrenceRuleTemplateSchema>;
    const ScheduledPlaylistTemplateSchema: z.ZodObject<{
        '@type': z.ZodLiteral<"ScheduledPlaylistTemplate">;
        priority: z.ZodNumber;
        start: z.ZodISODateTime;
        time_zone: z.ZodString;
        duration: z.ZodString;
        playlist: z.ZodObject<{
            '@type': z.ZodLiteral<"PlaylistTemplate">;
            name: z.ZodString;
            tags: z.ZodArray<z.ZodString>;
            media_templates: z.ZodArray<z.ZodObject<{
                '@type': z.ZodLiteral<"MediaTemplate">;
                asset_id: z.ZodUUID;
                version: z.ZodNumber;
                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                duration_seconds: z.ZodNumber;
                canvas_filters: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"MediaCanvasFilter">;
                    canvas_ids: z.ZodArray<z.ZodUUID>;
                    filters: z.ZodArray<z.ZodObject<{
                        '@type': z.ZodLiteral<"TranscoderThreeFilter">;
                        sx: z.ZodOptional<z.ZodNumber>;
                        sy: z.ZodOptional<z.ZodNumber>;
                        sWidth: z.ZodNumber;
                        sHeight: z.ZodNumber;
                        dx: z.ZodOptional<z.ZodNumber>;
                        dy: z.ZodOptional<z.ZodNumber>;
                        dWidth: z.ZodNumber;
                        dHeight: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>>>;
                canvas_transcode_hints: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"MediaCanvasTranscodeHint">;
                    canvas_ids: z.ZodArray<z.ZodUUID>;
                    mime_type: z.ZodString;
                    codecs: z.ZodArray<z.ZodString>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        recurrence_rules: z.ZodOptional<z.ZodArray<z.ZodObject<{
            '@type': z.ZodLiteral<"RecurrenceRuleTemplate">;
            frequency: z.ZodEnum<{
                secondly: "secondly";
                minutely: "minutely";
                hourly: "hourly";
                daily: "daily";
                weekly: "weekly";
                monthly: "monthly";
                yearly: "yearly";
            }>;
            interval: z.ZodOptional<z.ZodNumber>;
            by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
                '@type': z.ZodLiteral<"NDay">;
                day: z.ZodEnum<{
                    mo: "mo";
                    tu: "tu";
                    we: "we";
                    th: "th";
                    fr: "fr";
                    sa: "sa";
                    su: "su";
                }>;
                nth_of_period: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            by_month_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            by_month: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            times: z.ZodOptional<z.ZodNumber>;
            until: z.ZodOptional<z.ZodISODateTime>;
        }, z.core.$strip>>>;
    }, z.core.$strip>;
    type ScheduledPlaylistTemplate = z.infer<typeof ScheduledPlaylistTemplateSchema>;
    const RecipeTemplateSchema: z.ZodObject<{
        '@type': z.ZodLiteral<"RecipeTemplate">;
        scheduled_playlists: z.ZodArray<z.ZodObject<{
            '@type': z.ZodLiteral<"ScheduledPlaylistTemplate">;
            priority: z.ZodNumber;
            start: z.ZodISODateTime;
            time_zone: z.ZodString;
            duration: z.ZodString;
            playlist: z.ZodObject<{
                '@type': z.ZodLiteral<"PlaylistTemplate">;
                name: z.ZodString;
                tags: z.ZodArray<z.ZodString>;
                media_templates: z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"MediaTemplate">;
                    asset_id: z.ZodUUID;
                    version: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    duration_seconds: z.ZodNumber;
                    canvas_filters: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        '@type': z.ZodLiteral<"MediaCanvasFilter">;
                        canvas_ids: z.ZodArray<z.ZodUUID>;
                        filters: z.ZodArray<z.ZodObject<{
                            '@type': z.ZodLiteral<"TranscoderThreeFilter">;
                            sx: z.ZodOptional<z.ZodNumber>;
                            sy: z.ZodOptional<z.ZodNumber>;
                            sWidth: z.ZodNumber;
                            sHeight: z.ZodNumber;
                            dx: z.ZodOptional<z.ZodNumber>;
                            dy: z.ZodOptional<z.ZodNumber>;
                            dWidth: z.ZodNumber;
                            dHeight: z.ZodNumber;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>>;
                    canvas_transcode_hints: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        '@type': z.ZodLiteral<"MediaCanvasTranscodeHint">;
                        canvas_ids: z.ZodArray<z.ZodUUID>;
                        mime_type: z.ZodString;
                        codecs: z.ZodArray<z.ZodString>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            recurrence_rules: z.ZodOptional<z.ZodArray<z.ZodObject<{
                '@type': z.ZodLiteral<"RecurrenceRuleTemplate">;
                frequency: z.ZodEnum<{
                    secondly: "secondly";
                    minutely: "minutely";
                    hourly: "hourly";
                    daily: "daily";
                    weekly: "weekly";
                    monthly: "monthly";
                    yearly: "yearly";
                }>;
                interval: z.ZodOptional<z.ZodNumber>;
                by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    '@type': z.ZodLiteral<"NDay">;
                    day: z.ZodEnum<{
                        mo: "mo";
                        tu: "tu";
                        we: "we";
                        th: "th";
                        fr: "fr";
                        sa: "sa";
                        su: "su";
                    }>;
                    nth_of_period: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
                by_month_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                by_month: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                times: z.ZodOptional<z.ZodNumber>;
                until: z.ZodOptional<z.ZodISODateTime>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    type RecipeTemplate = z.infer<typeof RecipeTemplateSchema>;
}
//# sourceMappingURL=recipe-template.schema.d.ts.map