document.addEventListener("DOMContentLoaded", function() {
    const chapterList = document.getElementById("chapter-list");
    for (let i = 1; i <= 30; i++) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = `chapters/chapter${i}.html`;
        a.textContent = `Kapitel ${i}`;
        li.appendChild(a);
        chapterList.appendChild(li);
    }
});
