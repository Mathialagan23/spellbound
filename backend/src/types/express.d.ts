import "express-serve-static-core";

/**
 * Extend Express Request interface with custom properties
 * This allows TypeScript to recognize custom properties attached to req in middleware
 */
declare module "express-serve-static-core" {
  interface Request {
    /**
     * User ID extracted from JWT token by verifyToken middleware
     * @type {string}
     */
    userId?: string;

    /**
     * User role extracted from JWT token (e.g., "admin", "user")
     * Can be extended based on your authorization needs
     * @type {string}
     */
    role?: string;
  }
}

