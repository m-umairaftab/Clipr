// import {
//   AppImage,
//   Badge,
//   Box,
//   Flex,
//   ProgressBar,
//   Text,
// } from '@/components/elements';
// import { DownloadCardContainer } from './style';
// import { Download } from '@/utils/types/api';

// type DownloadCardProps = {
//   download: Download;
// };

// export function DownloadCard({ download }: DownloadCardProps) {
//   const { videoInfo, format, quality, status, progress } = download;
//   const getBadgeStatus = () => {
//     switch (status) {
//       case 'downloading':
//       case 'pending':
//         return 'info';
//       case 'completed':
//         return 'completed';
//       case 'failed':
//         return 'error';
//       default:
//         return 'info';
//     }
//   };

//   const getBadgeText = () => {
//     switch (status) {
//       case 'downloading':
//         return 'DOWNLOADING';
//       case 'pending':
//         return 'PENDING';
//       case 'completed':
//         return 'COMPLETED';
//       case 'failed':
//         return 'FAILED';
//       default:
//         return status.toUpperCase();
//     }
//   };
//   const handleDownloadFile = () => {
//     if (download.downloadUrl && status === 'completed') {
//       window.open(download.downloadUrl, '_blank');
//     }
//   };

//   return (
//     <DownloadCardContainer align={'center'}>
//       <Box css={{ flexShrink: 0 }}>
//         <AppImage
//           borderRadius={6}
//           size={50}
//           src={videoInfo.thumbnail}
//           alt={videoInfo.title}
//         />
//       </Box>

//       <Flex direction={'column'} flex={'1'} css={{ gap: '$rem$0_37' }}>
//         <Flex align={'center'} justify={'between'} css={{ gap: '$rem$0_37' }}>
//           <Text fontWeight="bold" truncate title={videoInfo.title}>
//             {videoInfo.title}
//           </Text>
//           <Badge status={getBadgeStatus()}>{getBadgeText()}</Badge>
//         </Flex>

//         <Flex css={{ gap: '$rem$0_37', color: '$muted' }}>
//           <Text>{quality}</Text>
//           <Text>•</Text>
//           <Text>{format.toUpperCase()}</Text>
//         </Flex>

//         {(status === 'downloading' || status === 'pending') && (
//           <>
//             <ProgressBar
//               status={status === 'downloading' ? 'downloading' : 'pending'}
//               progress={progress.progress}
//             />
//             <Box
//               css={{
//                 display: 'flex',
//                 gap: '$2',
//                 fontSize: '$xs',
//                 color: '$muted',
//               }}
//             >
//               <Text>{Math.round(progress.progress)}%</Text>
//               {progress.speed && <Text>• {progress.speed}</Text>}
//               {progress.eta && <Text>• ETA {progress.eta}</Text>}
//             </Box>
//           </>
//         )}

//         <ProgressBar status="completed" progress={progress.progress} />
//         {status === 'completed' && (
//           <ProgressBar status="completed" progress={100} />
//         )}

//         {status === 'failed' && download.error && (
//           <Text css={{ fontSize: '$px$6', marginTop: '$1' }}>
//             {download.error}
//           </Text>
//         )}
//       </Flex>
//     </DownloadCardContainer>
//   );
// }
