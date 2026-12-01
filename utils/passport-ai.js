const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function analysePassport(imageBuffer) {
  const base64 = imageBuffer.toString("base64");

  const response = await client.responses.create({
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
  "placeOfBirth": "",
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

  return response.output_text;
}

module.exports = {
  analysePassport,
};