// netlify/functions/hello.js
exports.handler = async (event, context) => {
  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message: "Hello from serverless!",
      author: "Ramil",
      course: "Application and Internet Services",
      student_id: "55394"
    })
  };
};
