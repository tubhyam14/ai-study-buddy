async function getExplanation() {
  const topic = document.getElementById("topic").value;
  const output = document.getElementById("output");

  output.innerHTML = "Loading...";

  const API_KEY = "AIzaSyD7uDQnROoT-b2k_yfyoyutLaO74LXpdvk";

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Explain ${topic} in this format:

						1. Simple explanation  
						2. Real-life example  
						3. Key points (bullet points)

						Keep it clean and easy to read.`
                }
              ]
            }
          ]
        })
      }
    );

    const data = await response.json();

    console.log(data); // DEBUG

    const text =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response received.";

    const formatted = text
  .replace(/\n/g, "<br>")        // line breaks
  .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>"); // bold text

output.innerHTML = formatted;
  } catch (error) {
    output.innerHTML = "Error: " + error.message;
  }
}
