const markdownInput = document.getElementById("markdownInput");
const preview = document.getElementById("preview");

// Set initial placeholder content
markdownInput.value = `# Welcome to Markdown Editor

Type your markdown here!

## Features
- Live preview
- **Bold text**
- *Italic text*
- \`Inline code\`
- Code blocks:

\`\`\`javascript
console.log("Hello, Markdown!");
\`\`\`
`;

preview.innerHTML = marked.parse(markdownInput.value);

// Update preview as user types
markdownInput.addEventListener("input", () => {
  preview.innerHTML = marked.parse(markdownInput.value);
});
