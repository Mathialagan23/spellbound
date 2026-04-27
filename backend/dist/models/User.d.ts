type UserRole = "admin";
export interface UserDocument {
    email: string;
    passwordHash: string;
    role: UserRole;
    refreshToken?: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare const UserModel: import("mongoose").Model<UserDocument, {}, {}, {}, import("mongoose").Document<unknown, {}, UserDocument, {}, {}> & UserDocument & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>;
export {};
//# sourceMappingURL=User.d.ts.map