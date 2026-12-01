const OpenAI = require("openai");

let client = null;

if (process.env.OPENAI_API_KEY) {
    client = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
    });
}

async function analysePassport(buffer) {

    if (process.env.NODE_ENV === "test") {
        return {
            fullName: "Test User",
            nationality: "British",
            dateOfBirth: "1980-01-01",
            gender: "Male",
            passportNumber: "123456789",
            passportIssueDate: "2020-01-01",
            passportExpiry: "2030-01-01",
            issuingCountry: "United Kingdom",
            placeOfBirth: "London"
        };
    }

    if (!client) {
        throw new Error(
            "OPENAI_API_KEY not configured"
        );
    }

    const base64Image =
        buffer.toString("base64");

    const response =
        await client.chat.completions.create({
            model: "gpt-4o",
            messages: [
                {
                    role: "user",
                    content: [
                        {
                            type: "text",
                            text: `
Extract the following passport fields and return valid JSON only:

{
  "fullName": "",
  "nationality": "",
  "dateOfBirth": "",
  "gender": "",
  "passportNumber": "",
  "passportIssueDate": "",
  "passportExpiry": "",
  "issuingCountry": "",
  "placeOfBirth": ""
}
`
                        },
                        {
                            type: "image_url",
                            image_url: {
                                url:
                                    `data:image/jpeg;base64,${base64Image}`
                            }
                        }
                    ]
                }
            ]
        });

    const content =
        response.choices[0]
            .message.content;

    return JSON.parse(content);
}

module.exports = {
    analysePassport
};
