import toast from 'react-hot-toast';

export const triggerDownload = async (url: string, filename: string) => {
  try {
    const toastId = toast.loading('Saving to device...');

    const response = await fetch(url);

    if (!response.ok) throw new Error('Network response was not ok');

    const blob = await response.blob();

    const blobUrl = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename || 'video.mp4';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.URL.revokeObjectURL(blobUrl);
    toast.success('Saved! Check your Files app or Photos', { id: toastId });
  } catch {
    // console.error('Download failed:', error);
    toast.error('Failed to save file. Try creating a fake account cookie.');
  }
};
