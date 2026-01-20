export async function handler(event) {
  const url = event.queryStringParameters.url;

  const res = await fetch(url);
  const text = await res.text();

  return {
    statusCode: 200,
    headers: {
      "Access-Control-Allow-Origin": "*"
    },
    body: text
  };
}