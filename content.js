(function () {

  const viewer = document.querySelector("iframe");

  if (!viewer) {
    alert("No iframe found on this page.");
    return;
  }

  const viewerUrl = viewer.src;

  if (!viewerUrl.includes("file=")) {
    alert("PDF URL not found.");
    return;
  }

  const pdfUrl = decodeURIComponent(viewerUrl.split("file=")[1].split("&")[0]);

  let fileName = prompt("Enter file name:", "lecture.pdf");

  if (fileName === null) {
    return; // user pressed cancel
  }

  if (fileName.trim() === "") {
    fileName = "lecture.pdf";
  }

  fetch(pdfUrl)
    .then(res => res.blob())
    .then(blob => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
    });

})();