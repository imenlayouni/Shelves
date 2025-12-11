
export interface Item {
    id?: number | string;
    name: string;
    qt: number;
    category: string;
    expDate: Date | string;
    shelfId: number;
    // optional image stored as a data URL or image path
    image?: string;
}