import getAIResponse from "./js/responseai.js";
import { marked } from 'https://cdn.jsdelivr.net/npm/marked/lib/marked.esm.js';

const chatContent = document.querySelector("#content");
const chatHero = document.querySelector("#hero");
const promptBtn = document.querySelector("#promptBtn");
const promptTextarea = document.querySelector("#promptTextarea");

let chatHistory = [];

promptBtn.addEventListener("click", main);

async function main() {
    const query = promptTextarea.value;
    if (query.replace(/\s+/g, ' ').trim() == "")
        return;

    chatHero.style.display = "none";
    chatContent.insertAdjacentHTML('beforeend', `<div class="right">${marked.parse(query)}</div>`);
    promptTextarea.value = "";

    chatHistory.push({ role: 'user', content: query });

    try {
        const recentHistory = chatHistory.slice(-3);
        const output = await getAIResponse(recentHistory);

        chatHistory.push({ role: 'assistant', content: output });

        chatContent.insertAdjacentHTML('beforeend', `<div class="left">${marked.parse(output)}</div>`);
    } catch (error) {
        chatHistory.pop();
        chatContent.insertAdjacentHTML('beforeend', `<div class="left error">Error: ${error.message}</div>`);
    }
}
