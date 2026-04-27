type ApplicationStatus = "new" | "shortlisted" | "rejected";
export interface JobApplicationDocument {
    fullName: string;
    email: string;
    phone: string;
    role: string;
    portfolioUrl?: string;
    softwareSkills: string[];
    experience: string;
    resumeUrl?: string;
    coverNote: string;
    status: ApplicationStatus;
    createdAt: Date;
    updatedAt: Date;
}
export declare const JobApplicationModel: import("mongoose").Model<JobApplicationDocument, {}, {}, {}, import("mongoose").Document<unknown, {}, JobApplicationDocument, {}, {}> & JobApplicationDocument & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>;
export {};
//# sourceMappingURL=JobApplication.d.ts.map