// 'use client';

// import { Box, Button, Card, Input, Text } from '@/components/elements';
// import { useTranslation } from 'react-i18next';
// import { useState } from 'react';

// type DownloadFormProps = {
//   onVideoFetched: (url: string) => Promise<void>; // ← Takes URL parameter!
//   loading: boolean;
//   error: string | null;
// };

// export function DownloadForm({
//   onVideoFetched,
//   loading,
//   error,
// }: DownloadFormProps) {
//   const { t } = useTranslation();
//   const [url, setUrl] = useState('');
//   const handleFetch = async () => {
//     if (!url.trim()) {
//       alert('Please enter a URL');
//       return;
//     }

//     // console.log('📝 DownloadForm: Calling onVideoFetched with URL:', url);

//     try {
//       // Call parent function with URL
//       await onVideoFetched(url); // ← Pass the URL!

//     //   console.log('✅ DownloadForm: onVideoFetched completed');

//       // Clear input after successful fetch
//       setUrl('');
//     } catch (err) {
//     //   console.error('❌ DownloadForm: Error in onVideoFetched:', err);
//     }
//   };

//   const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === 'Enter' && !loading) {
//       handleFetch();
//     }
//   };
//   return (
//     <Card
//       css={{ padding: '$px$15 $px$20', gap: '$px$17' }}
//       layout={'flexColumn'}
//       align={'center'}
//     >
//       <Text heading={'h3'} fontWeight={'bold'} css={{ textAlign: 'center' }}>
//         {t('heading')}
//       </Text>
//       <Box>
//         <Input
//           placeholder={t('inputText')}
//           value={url}
//           onChange={(e) => setUrl(e.target.value)}
//           onKeyPress={handleKeyPress}
//           disabled={loading}
//           contentRight={
//             <Button
//               onClick={handleFetch}
//               disabled={loading || !url.trim()}
//               size="md"
//               variant="green"
//             >
//               {loading ? `${t('fetching')}` : `{t('fetch')}`}
//             </Button>
//           }
//         />
//       </Box>
//       <Text>{error}</Text>
//       <Box>
//         <Text
//           heading={'h6'}
//           color={'muted'}
//           css={{ textAlign: 'center', display: 'block', width: '$percent$100' }}
//         >
//           {t('supportedPlatforms')}
//         </Text>
//       </Box>
//     </Card>
//   );
// }
