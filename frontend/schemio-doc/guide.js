// Connects handbook examples to the editor. Edit when lesson controls change. Copy for another static handbook.
import "./playground/schemio-playground.js";

function openExample(section) {
  const editor = document.createElement("schemio-playground");
  editor.setAttribute("data-language-version", document.body.dataset.languageVersion ?? "scalar-v1");
  editor.setAttribute("storage-key", "schemio-handbook:" + section.id);
  const source = document.createElement("script");
  source.type = "text/plain";
  source.textContent = section.querySelector("pre code").textContent;
  editor.append(source);
  document.querySelector("#editor").replaceChildren(editor);
  document.querySelector("#selection").textContent = "Example · " + section.querySelector("h2").textContent;
}

for (const block of document.querySelectorAll("pre")) {
  const section = block.closest("section");
  const link = document.createElement("a");
  link.href = "#playground";
  link.className = "run";
  link.textContent = "Open in playground →";
  link.addEventListener("click", () => openExample(section));
  block.after(link);
}
openExample(document.querySelector("main section"));
