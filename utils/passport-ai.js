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
Extract passport details and return ONLY valid JSON.

Return:
{
  "passportNumber":"",
  "fullName":"",
  "nationality":"",
  "dateOfBirth":"",
  "gender":"",
  "issueDate":"",
  "expiryDate":"",
  "issuingCountry":"",
  "placeOfBirth": "",
  "countryOfBirth": ""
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