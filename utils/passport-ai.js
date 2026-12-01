const OpenAI = require("openai");

let client = null;

if (process.env.OPENAI_API_KEY) {
    client = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
    });
}

async function analysePassport(imageBuffer) {

    if (process.env.NODE_ENV === "test") {
        return JSON.stringify({
            passportNumber: "123456789",
            fullName: "Test User",
            nationality: "British",
            dateOfBirth: "1980-01-01",
            gender: "Male",
            placeOfBirth: "London",
            issueDate: "2020-01-01",
            expiryDate: "2030-01-01",
            issuingCountry: "United Kingdom"
        });
    }

    if (!client) {
        throw new Error(
            "OPENAI_API_KEY not configured"
        );
    }

    const base64 =
        imageBuffer.toString("base64");

    const response =
        await client.responses.create({
            model: "gpt-4.1",
            input: [
                {
                    role: "user",
                    content: [
                        {
                            type: "input_text",
                            text: `
Extract passport details.

Return raw JSON only.

All dates must use ISO format:

YYYY-MM-DD

Examples:
1983-04-20
2025-05-07
2035-05-07

Do not return dates as:
20 APR 83
07 MAY 25
07/05/2025

Gender must be returned as:

Male
Female

Never return M or F.

Return:
{
  "passportNumber":"",
  "fullName":"",
  "nationality":"",
  "dateOfBirth":"",
  "gender":"",
  "placeOfBirth":"",
  "issueDate":"",
  "expiryDate":"",
  "issuingCountry":""
}
`
                        },
                        {
                            type: "input_image",
                            image_url: `data:image/jpeg;base64,${base64}`
                        }
                    ]
                }
            ]
        });

    return response.output_text
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/* "")
        .replace(/\s*```$/i,"")
        .trim();
}

module.exports = {
    analysePassport,
};