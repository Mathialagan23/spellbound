type Role = "admin";
type TokenPayload = {
    sub: string;
    role: Role;
};
export declare function signAccessToken(payload: TokenPayload): string;
export declare function signRefreshToken(payload: TokenPayload): string;
export declare function verifyRefreshToken(token: string): TokenPayload;
export {};
//# sourceMappingURL=tokens.d.ts.map