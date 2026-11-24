//Model the New Request wizard data as types: 
// ContactDetails, 
//Location, 
// RequestDetails, 
// Attachment, 
//and one NewRequest that combines them


export type ContactDetails = {
    name: string;
    email: string;
    phone?: string;
};
export type Location = {
    street: string;
    city: string;
    zip: string;
};
export type RequestDetails = {
    readonly id: string;
    title: string;
    description?: string;
    category: string;
    priority?: 'Low' | 'Medium' | 'High';
};
export type Attachment = {
    readonly id: string;
    fileName: string;
    fileSize: number;
};

export type NewRequest = {
    contactDetails: ContactDetails,
    location: Location,
    requestDetails: RequestDetails,
    attachments: Attachment[],
};