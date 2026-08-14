exports.handler = async (event) => {
  console.log("Function called");

  if (event.httpMethod === "GET") {
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: "Backend is working!"
      })
    };
  }

  if (event.httpMethod === "POST") {
    const data = JSON.parse(event.body || "{}");

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        reply: `I received your message: ${data.message}`
      })
    };
  }

  return {
    statusCode: 405,
    body: JSON.stringify({
      error: "Method not allowed"
    })
  };
};