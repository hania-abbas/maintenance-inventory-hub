// src/state/inventory.ts
//aren't the inventory or app store the same thing? delete or keep one
export type Item = {
    id: string;
    name: string;
    partNumber: string;
    site: string;
    storeroom: string;
    balance: number;
};

export type PR = {
    id: string;
    mode: "existing" | "new";
    status: "New Request";
    itemId?: string;
    newItem?: {
        partNumber: string;
        description: string;
        site: string;
        storeroom: string;  
    };
    qty: number;
    needBy: string; // yyyy-mm-dd
    notes?: string;
    createdAt: string;
    createdBy: string; // email

};

export type Role = "Viewer" | "Partner" | "Admin" ;