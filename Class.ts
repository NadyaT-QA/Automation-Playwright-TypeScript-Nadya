import {
  NewRequest,
} from "./NewRequest";

class  TestDataFactory {
 validRequest(overrides?: Partial<NewRequest>): NewRequest {
    const defaultRequest: NewRequest = {
        contactDetails: {
            name: "Ana White",
            email: "ana@white.com",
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
       return { ...defaultRequest, ...overrides };
    }
    };

const factory = new TestDataFactory();

const req1 = factory.validRequest();
console.log("Default request:", req1);

const req2 = factory.validRequest({
  attachments: [{ id: "a1", fileName: "pic.png", fileSize: 500 }],
});
console.log("Modified request:", req2); 