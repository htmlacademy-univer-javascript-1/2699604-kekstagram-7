const previewElement = document.querySelector('.img-upload__preview img');
const effectPreviewElements = document.querySelectorAll('.effects__preview');
const defaultSource = previewElement.getAttribute('src');

let photoUrl;

const releasePhotoUrl = () => {
  if (photoUrl) {
    URL.revokeObjectURL(photoUrl);
  }
};

const showUploadPreview = (photo) => {
  const nextUrl = URL.createObjectURL(photo);
  const backgroundImage = `url("${nextUrl}")`;

  previewElement.src = nextUrl;
  effectPreviewElements.forEach((effectPreviewElement) => {
    effectPreviewElement.style.backgroundImage = backgroundImage;
  });

  releasePhotoUrl();
  photoUrl = nextUrl;
};

const resetUploadPreview = () => {
  previewElement.src = defaultSource;
  effectPreviewElements.forEach((effectPreviewElement) => {
    effectPreviewElement.style.removeProperty('background-image');
  });

  releasePhotoUrl();
  photoUrl = undefined;
};

export { showUploadPreview, resetUploadPreview };
