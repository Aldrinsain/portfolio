/* Image viewer: click a photo or certificate to open it larger. */

const viewer = document.getElementById('viewer');
const viewerImg = document.getElementById('viewer-img');

// Open the dialog with the clicked image
document.querySelectorAll('.gallery-item button').forEach((button) => {
  button.addEventListener('click', () => {
    const img = button.querySelector('img');
    viewerImg.src = img.src;
    viewerImg.alt = img.alt;
    viewer.showModal();
  });
});

// Click anywhere on the dialog to close it (Esc also works by default)
viewer.addEventListener('click', () => viewer.close());
