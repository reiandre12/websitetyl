  // Get elements
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImage");
  const captionText = document.getElementById("caption");
  const closeBtn = document.getElementsByClassName("close")[0];

  // Add click event for all images
  document.querySelectorAll(".images img").forEach(img => {
    img.addEventListener("click", () => {
      modal.style.display = "block";
      modalImg.src = img.src;
      captionText.textContent = img.alt || "No description available.";
    });
  });

  // Close modal on click
  closeBtn.onclick = () => modal.style.display = "none";

  // Close modal when clicking outside the image
  modal.onclick = (e) => {
    if (e.target === modal) modal.style.display = "none";
  };
