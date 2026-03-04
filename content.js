function getEditor() {
  return document.querySelector(".monaco-editor textarea");
}

chrome.runtime.onMessage.addListener((request) => {

  const editor = getEditor();
  if (!editor) return;

  if (request.type === "inject") {
    editor.focus();
    document.execCommand("insertText", false, request.code + "\n");
  }

  if (request.type === "getCode") {
    chrome.runtime.sendMessage({
      type: "currentCode",
      code: editor.value
    });
  }

});