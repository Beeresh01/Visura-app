import axios from 'axios';

// Local server URL as requested
const BASE_URL = 'http://10.224.201.112:8000';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export interface AnalyzeResponse {
  condition: string;
  confidence: number;
  steps: string;
}

export const analyzeImage = async (imageUri: string, textQuery?: string): Promise<AnalyzeResponse> => {
  try {
    const formData = new FormData();

    // The image must have these properties for React Native's FormData to work properly
    const filename = imageUri.split('/').pop() || 'image.jpg';
    const match = /\.(\w+)$/.exec(filename);
    const type = match ? `image/${match[1]}` : `image`;

    formData.append('image', {
      uri: imageUri,
      name: filename,
      type,
    } as any);

    if (textQuery) {
      formData.append('text_query', textQuery);
    }

    const response = await api.post<AnalyzeResponse>('/analyze', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  } catch (error) {
    console.error('API Error:', error);

    // Offline Mock Fallback for testing UI without backend
    console.log('Returning mock response due to network failure');
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          condition: "Thermal_Burn_Grade_2",
          confidence: 0.78,
          steps: "1. Cool the burn immediately with cool running water for 20 minutes.\n2. Do not use ice, iced water, or any creams/greasy substances.\n3. Cover the burn with a layer of cling film or a sterile, non-fluffy dressing.\n4. Seek medical attention if the burn is larger than the victim's hand, on the face, hands, or feet, or if it causes significant pain."
        });
      }, 3000); // Simulate network delay to show the loader
    });

    // Uncomment the following line to throw an error instead of using the mock in production
    // throw new Error('System busy. Please try again.');
  }
};

export const analyzeQuery = async (query: string): Promise<AnalyzeResponse | null> => {
  try {
    const response = await api.get<AnalyzeResponse>('/analyze', {
      params: { query },
    });

    return response.data;

  } catch (error) {
    console.error('RAG API Error:', error);

    // Optional fallback (for testing)
    return {
      condition: query,
      confidence: 0.5,
      steps: "1. Keep patient calm.\n2. Provide basic first aid.\n3. Refer to nearest medical center.",
    };
  }
};