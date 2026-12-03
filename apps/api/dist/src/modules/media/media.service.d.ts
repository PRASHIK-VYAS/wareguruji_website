import { PrismaService } from '../../infra/database/prisma.service';
import { StorageService } from '../../infra/storage/storage.service';
export declare class MediaService {
    private readonly prisma;
    private readonly storage;
    private readonly logger;
    constructor(prisma: PrismaService, storage: StorageService);
    presign(input: {
        contentType: string;
        size: number;
        consentConfirmed?: boolean;
        schoolId?: string;
    }): Promise<{
        key: string;
        uploadUrl: string;
        publicUrl: string;
    }>;
    confirm(input: {
        key: string;
        url: string;
        type: 'IMAGE' | 'VIDEO' | 'DOCUMENT';
        schoolId?: string;
        consentConfirmed: boolean;
        title?: object;
        theme?: string;
        moderationStatus?: 'PENDING' | 'APPROVED' | 'REJECTED';
    }): Promise<{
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
    }>;
    gallery(filters: {
        schoolId?: string;
        districtId?: string;
        theme?: string;
    }): Promise<{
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
    }[]>;
    videos(teacherOnly?: boolean, lang?: string): Promise<{
        id: string;
        youtubeId: string;
        title: string;
        titleJson: import("@prisma/client/runtime/library").JsonValue;
        playlist: string | null;
        teacherOnly: boolean;
    }[]>;
    upsertVideo(data: {
        id?: string;
        youtubeId: string;
        title: object;
        playlist?: string;
        teacherOnly?: boolean;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: import("@prisma/client/runtime/library").JsonValue;
        youtubeId: string;
        playlist: string | null;
        teacherOnly: boolean;
    }>;
    deleteVideo(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: import("@prisma/client/runtime/library").JsonValue;
        youtubeId: string;
        playlist: string | null;
        teacherOnly: boolean;
    }>;
    moderate(id: string, status: 'APPROVED' | 'REJECTED'): Promise<{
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
    }>;
    adminGallery(): Promise<{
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
    }[]>;
    addToPublicGallery(mediaAssetId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        sortOrder: number;
        galleryId: string;
        mediaAssetId: string;
    }>;
    createFromUrl(input: {
        url: string;
        title?: object;
        theme?: string;
    }): Promise<{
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
    }>;
}
