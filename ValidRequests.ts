import {
  NewRequest,
} from "./NewRequest";

const validRequest1: NewRequest = {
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
    },
    attachments: [
        {
            id: "att-001",
            fileName: "document.pdf",
            fileSize: 1024
        }
    ]
};
// This is a valid request with no attachments and no phone number provided in the contact details. It should still be considered valid.
const validRequest2: NewRequest = {
    contactDetails:{
        name: "Lisa Smith",
        email: "lisa.smith@example.com",
    },
    location: {
        street: "456 Elm St",
        city: "Seattle",
        zip: "67890"
    },
    requestDetails: {
        id: "req-002",
        title: "Another Valid Request",
        description: "This is another valid request.",
        category: "Technical",
        priority: "High"
},
    attachments: []   
}
// This is a valid request with no priority specified and two attachments. It should still be considered valid.
const validRequest3: NewRequest = {
    contactDetails: {
        name: "Ivan Petrov",
        email: "ivan.petrov@example.com",
        phone: "123456"
    },
    location: {
        street: "789 Oak Ave",
        city: "Boston",
        zip: "54321"
    },
    requestDetails: {
        id: "req-003",
        title: "Yet Another Valid Request",
        description: "This is yet another valid request.",
        category: "General",
    },
    attachments: [
        {
            id: "att-002",
            fileName: "image.png",
            fileSize: 2048
        },
        {
            id: "att-003",
            fileName: "report.docx",
            fileSize: 5120
        }
    ]

};

console.log(`Valid Request is: ${validRequest1.requestDetails.id}`, validRequest1);
console.log(`Valid Request is: ${validRequest2.requestDetails.id}`, validRequest2);
console.log(`Valid Request is: ${validRequest3.requestDetails.id}`, validRequest3);