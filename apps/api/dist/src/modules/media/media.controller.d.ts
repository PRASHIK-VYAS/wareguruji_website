import { MediaService } from './media.service';
export declare class MediaController {
    private readonly service;
    constructor(service: MediaService);
    presign(body: {
        contentType: string;
        size: number;
        consentConfirmed?: boolean;
        schoolId?: string;
    }): Promise<{
        data: {
            key: string;
            uploadUrl: string;
            publicUrl: string;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    confirm(body: any): Promise<{
        data: {
            type: import("@prisma/client").$Enums.MediaType;
            url: string;
            id: string;
            schoolId: string | null;
            districtId: string | null;
            createdAt: Date;
            updatedAt: Date;
            title: import("@prisma/client/runtime/library").JsonValue | null;
            consentConfirmed: boolean;
            storageKey: string | null;
            thumbnailUrl: string | null;
            theme: string | null;
            moderationStatus: import("@prisma/client").$Enums.MediaModerationStatus;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    gallery(schoolId?: string, districtId?: string, theme?: string): Promise<{
        data: {
            type: import("@prisma/client").$Enums.MediaType;
            url: string;
            id: string;
            schoolId: string | null;
            districtId: string | null;
            createdAt: Date;
            updatedAt: Date;
            title: import("@prisma/client/runtime/library").JsonValue | null;
            consentConfirmed: boolean;
            storageKey: string | null;
            thumbnailUrl: string | null;
            theme: string | null;
            moderationStatus: import("@prisma/client").$Enums.MediaModerationStatus;
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    videos(lang?: string): Promise<{
        data: {
            id: string;
            youtubeId: string;
            title: string;
            titleJson: import("@prisma/client/runtime/library").JsonValue;
            playlist: string | null;
            teacherOnly: boolean;
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    adminGallery(): Promise<{
        data: {
            type: import("@prisma/client").$Enums.MediaType;
            url: string;
            id: string;
            schoolId: string | null;
            districtId: string | null;
            createdAt: Date;
            updatedAt: Date;
            title: import("@prisma/client/runtime/library").JsonValue | null;
            consentConfirmed: boolean;
            storageKey: string | null;
            thumbnailUrl: string | null;
            theme: string | null;
            moderationStatus: import("@prisma/client").$Enums.MediaModerationStatus;
        }[];
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    moderate(id: string, body: {
        status: 'APPROVED' | 'REJECTED';
    }): Promise<{
        data: {
            type: import("@prisma/client").$Enums.MediaType;
            url: string;
            id: string;
            schoolId: string | null;
            districtId: string | null;
            createdAt: Date;
            updatedAt: Date;
            title: import("@prisma/client/runtime/library").JsonValue | null;
            consentConfirmed: boolean;
            storageKey: string | null;
            thumbnailUrl: string | null;
            theme: string | null;
            moderationStatus: import("@prisma/client").$Enums.MediaModerationStatus;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    addGallery(body: {
        mediaAssetId: string;
    }): Promise<{
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            sortOrder: number;
            galleryId: string;
            mediaAssetId: string;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    galleryFromUrl(body: {
        url: string;
        title?: object;
        theme?: string;
    }): Promise<{
        data: {
            type: import("@prisma/client").$Enums.MediaType;
            url: string;
            id: string;
            schoolId: string | null;
            districtId: string | null;
            createdAt: Date;
            updatedAt: Date;
            title: import("@prisma/client/runtime/library").JsonValue | null;
            consentConfirmed: boolean;
            storageKey: string | null;
            thumbnailUrl: string | null;
            theme: string | null;
            moderationStatus: import("@prisma/client").$Enums.MediaModerationStatus;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    upsertVideo(body: any): Promise<{
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: import("@prisma/client/runtime/library").JsonValue;
            youtubeId: string;
            playlist: string | null;
            teacherOnly: boolean;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
    deleteVideo(id: string): Promise<{
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: import("@prisma/client/runtime/library").JsonValue;
            youtubeId: string;
            playlist: string | null;
            teacherOnly: boolean;
        };
        meta: Record<string, unknown> | undefined;
        error: null;
    }>;
}
