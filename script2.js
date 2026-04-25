
let prompt = document.querySelector("#prompt");
let submitbtn = document.querySelector("#submit");
let chatContainer = document.querySelector(".chat-container");
let imagebtn = document.querySelector("#image");
let imageinput = document.querySelector("#image input");
let image = document.querySelector("#image img");

const API_KEY = "AIzaSyB4F2VREdrO3gYRbjaC6wxyjC8JRy0V4bM"; 
const Api_Url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${API_KEY}`;

let user = {
    message: null,
    file: {
        mime_type: null,
        data: null
    }
};


async function generateResponse(aiChatBox) {
    let text = aiChatBox.querySelector(".ai-chat-area");

    let RequestOption = {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [
                {
                    parts: [
                        { text: user.message },
                        ...(user.file.data ? [{
                            inline_data: {
                                mime_type: user.file.mime_type,
                                data: user.file.data
                            }
                        }] : [])
                    ]
                }
            ]
        })
    };

    try {
        let response = await fetch(Api_Url, RequestOption);
        let data = await response.json();

        let apiResponse = data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response";
        
       
        
         apiResponse = data.candidates[0].content.parts[0].text

    // Convert bold markdown
    .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")

    // Convert headings
    .replace(/### (.*?)/g, "<h3>$1</h3>")

    // Convert bullet points
    .replace(/\* (.*?)/g, "<li>$1</li>")

    // Fix line breaks
    .replace(/\n/g, "<br>")

    // Improve inline math rendering
    .replace(/\$(.*?)\$/g, "\\($1\\)")   // inline math
    .replace(/\$\$(.*?)\$\$/g, "\\[$1\\]") // block math

    .trim();

    text.innerHTML = apiResponse;

if (window.MathJax) {
    MathJax.typesetPromise([text]);
}

    } catch (error) {
        text.innerHTML = " Error fetching response";
        console.error(error);
    } finally {
        chatContainer.scrollTo({
            top: chatContainer.scrollHeight,
            behavior: "smooth"
        });

        
        image.src = "img.svg";
        image.classList.remove("choose");

        user.file = {
            mime_type: null,
            data: null
        };
    }
}


function createChatBox(html, classes) {
    let div = document.createElement("div");
    div.innerHTML = html;
    div.classList.add(classes);
    return div;
}


function handlechatResponse(userMessage) {
    if (!userMessage.trim() && !user.file.data) return;

    user.message = userMessage;

    let html = `
    <img src="user.png" alt="" id="userImage" width="8%">
    <div class="user-chat-area">
        ${user.message}
        ${user.file.data ? `<img src="data:${user.file.mime_type};base64,${user.file.data}" class="chooseimg"/>` : ""}
    </div>`;

    prompt.value = "";

    let userChatBox = createChatBox(html, "user-chat-box");
    chatContainer.appendChild(userChatBox);

    chatContainer.scrollTo({
        top: chatContainer.scrollHeight,
        behavior: "smooth"
    });

    
    setTimeout(() => {
        let html = `
        <img src="ai.png" alt="" id="aiImage" width="10%">
        <div class="ai-chat-area">Thinking...</div>`;

        let aiChatBox = createChatBox(html, "ai-chat-box");
        chatContainer.appendChild(aiChatBox);

        generateResponse(aiChatBox);

    }, 600);
}


prompt.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        handlechatResponse(prompt.value);
    }
});


submitbtn.addEventListener("click", () => {
    handlechatResponse(prompt.value);
});


imagebtn.addEventListener("click", () => {
    imageinput.click();
});


imageinput.addEventListener("change", () => {
    const file = imageinput.files[0];
    if (!file) return;

    let reader = new FileReader();

    reader.onload = (e) => {
        let base64string = e.target.result.split(",")[1];

        user.file = {
            mime_type: file.type,
            data: base64string
        };

        image.src = `data:${user.file.mime_type};base64,${user.file.data}`;
        image.classList.add("choose");
    };

    reader.readAsDataURL(file);
});
