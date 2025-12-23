// // src/services/api.ts

// import { DownloadFormat, VideoInfo } from "@/utils/types/api";

// type FetchVideoInfoParams = {
//   url: string;
// };

// type FetchVideoInfoResponse = {
//   success: boolean;
//   data?: VideoInfo;
//   error?: string;
// };

// export const fetchVideoInfo = async (
//   params: FetchVideoInfoParams
// ): Promise<FetchVideoInfoResponse> => {
//   try {
//     const response = await fetch('/api/video-info', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(params),
//     });

//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }

//     const data = await response.json();
//     return { success: true, data };
//   } catch (error) {
//     return {
//       success: false,
//       error: error instanceof Error ? error.message : 'Failed to fetch video info',
//     };
//   }
// };

// type StartDownloadParams = {
//   url: string;
//   format: DownloadFormat;
//   quality?: string;
//   onProgress: (progress: {
//     progress: number;
//     speed: string | null;
//     eta: string | null;
//   }) => void;
//   onComplete: (data: { downloadUrl: string; filename: string }) => void;
//   onError: (error: string) => void;
// };

// export const startDownload = async (params: StartDownloadParams): Promise<void> => {
//   const { url, format, quality, onProgress, onComplete, onError } = params;

//   try {
//     const response = await fetch('/api/download', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ url, format, quality }),
//     });

//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }

//     const reader = response.body?.getReader();
//     if (!reader) {
//       throw new Error('No response body');
//     }

//     const decoder = new TextDecoder();

//     while (true) {
//       const { done, value } = await reader.read();
//       if (done) break;

//       const chunk = decoder.decode(value);
//       const lines = chunk.split('\n').filter((line) => line.trim());

//       for (const line of lines) {
//         try {
//           const data = JSON.parse(line);

//           if (data.type === 'progress') {
//             onProgress({
//               progress: data.progress,
//               speed: data.speed,
//               eta: data.eta,
//             });
//           } else if (data.type === 'complete') {
//             if (data.success) {
//               onComplete({
//                 downloadUrl: data.downloadUrl,
//                 filename: data.filename,
//               });
//             } else {
//               onError(data.error || 'Download failed');
//             }
//           } else if (data.type === 'error') {
//             onError(data.error);
//           }
//         } catch (parseError) {
//           console.error('Failed to parse stream data:', parseError);
//         }
//       }
//     }
//   } catch (error) {
//     onError(error instanceof Error ? error.message : 'Download failed');
//   }
// };
