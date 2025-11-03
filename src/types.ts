export type Role = "Viewer" | "Partner" | "Admin";

export type Item = {
    id: string;
    name: string;
    partNumber: string;
    site: string;
    balance: number;
};

export type PRMode = "exisiting" | "new";

export type PR = {
    id: string;
    mode: PRMode;
    status: "New Request";
    itemId?: string;
    newItem?: {
        partNumber: string;
        description: string;
        site: string;
        storeroom: string;
    };
    qty: number;
    needBy: string; //yyyy-mm-dd
    notes?: string;
    createdAt: string;
    createdBy: string; // email
};

export type Session = {
    email: string;
    role: Role;
    name?: string;
};