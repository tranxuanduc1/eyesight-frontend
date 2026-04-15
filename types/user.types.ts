export enum Role {
    ADMIN = 'ADMIN',
    USER = 'USER',
}

export interface User {
    id: number;
    email: string;
    name?: string;
    role?: Role;
    createdAt: string;
    updatedAt: string;
    chats?: { id: number; userId: number; title?: string; createdAt: string; updatedAt: string }[];
}
