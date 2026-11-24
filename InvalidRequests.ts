import {
  NewRequest,
} from "./NewRequest";
//Invalid request with missing mandatory property email in contactDetails. It should be considered invalid.
const invalidRequest1: NewRequest = {
    contactDetails: {
        name: "Peter Long",
        phone: "123-456-7890"
    },
    location: {
        street: "123 Main St",
        city: "Redmond",
        zip: "12345"
    },
    requestDetails: {
        id: "req-001",
        title: "Valid Request",
        description: "This is a valid request.",
        category: "General",
        priority: "Medium"
    },
    attachments: [
        {
            id: "att-001",
            fileName: "document.pdf",
            fileSize: 1024
        }
    ]
};

//Invalid request with invalid priority value in requestDetails. It should be considered invalid.
const invalidRequest2: NewRequest = {
    contactDetails: {
        name: "Peter Long",
        email: "peter.long@example.com",
        phone: "123-456-7890"
    },
    location: {
        street: "123 Main St",
        city: "Redmond",
        zip: "12345"
    },
    requestDetails: {
        id: "req-001",
        title: "Valid Request",
        description: "This is a valid request.",
        category: "General",
        priority: "Mediu"
    },
    attachments: [
        {
            id: "att-001",
            fileName: "document.pdf",
            fileSize: 1024
        }
    ]
};


//Invalid request with missing mandatory property attachments. It should be considered invalid.
const invalidRequest3: NewRequest = {
    contactDetails: {
        name: "Peter Long",
        email: "peter.long@example.com",
        phone: "123-456-7890"
    },
    location: {
        street: "123 Main St",
        city: "Redmond",
        zip: "12345"
    },
    requestDetails: {
        id: "req-001",
        title: "Valid Request",
        description: "This is a valid request.",
        category: "General",
        priority: "Medium"
    }
};