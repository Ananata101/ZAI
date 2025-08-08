# Zai - A Beginner-Friendly AI Agent

Zai is a simple, single-page web application that provides a chat interface to interact with a large language model (LLM). It is designed to be easy to understand, modify, and extend, making it a great starting point for anyone interested in building AI-powered applications.

## Features

- **Simple Chat Interface**: A clean and intuitive chat window to send and receive messages.
- **Configurable LLM**: Easily configure your API key and select from different models (e.g., GPT-3.5 Turbo, GPT-4).
- **Frontend-Only**: Runs entirely in the browser, with no backend required.
- **Beginner-Friendly Code**: Written in vanilla HTML, CSS, and JavaScript with extensive comments to explain how everything works.

## How to Use

1.  **Open `index.html`**: Simply open the `index.html` file in your web browser.
2.  **Set Your API Key**:
    - Click on the "Settings" button in the top-right corner.
    - Enter your OpenAI API key in the "API Key" field.
    - Choose the model you want to use from the dropdown menu.
    - Click "Save". Your API key will be saved securely in your browser's local storage.
3.  **Start Chatting**: Type a message in the input box at the bottom and press Enter or click "Send". The AI's response will appear in the chat window.

## Project Structure

-   `index.html`: The main HTML file containing the structure of the application.
-   `style.css`: The CSS file for styling the application's user interface.
-   `script.js`: The JavaScript file that contains all the application's logic, including handling user input, communicating with the API, and managing settings.

## How it Works

The application uses the `fetch` API in JavaScript to send requests to the OpenAI API. When you send a message, the application takes your message, combines it with your API key and chosen model, and sends it to the API. The API's response is then displayed in the chat window.

This project is intended for educational purposes to demonstrate how to build a simple AI chat application. Enjoy exploring and modifying it!