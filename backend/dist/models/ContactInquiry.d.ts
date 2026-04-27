type ContactStatus = "new" | "in_review" | "closed";
export interface ContactInquiryDocument {
    projectType: string;
    services: string[];
    timeline: string;
    budget: string;
    name: string;
    company: string;
    email: string;
    phone: string;
    brief: string;
    fileUrl?: string;
    status: ContactStatus;
    createdAt: Date;
    updatedAt: Date;
}
export declare const ContactInquiryModel: import("mongoose").Model<ContactInquiryDocument, {}, {}, {}, import("mongoose").Document<unknown, {}, ContactInquiryDocument, {}, {}> & ContactInquiryDocument & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>;
export {};
//# sourceMappingURL=ContactInquiry.d.ts.map