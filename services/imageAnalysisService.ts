// Mock service for image analysis
export class ImageAnalysisService {
  static async analyzeFundusImages(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    leftImage: File,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    rightImage: File,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    age: number,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    gender: string
  ): Promise<{ 
    condition: string; 
    riskLevel: 'low' | 'medium' | 'high'; 
    recommendations: string[] 
  }> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // In a real application, this would call an actual backend API
    // For now, we'll return mock results
    return {
      condition: "diabetic retinopathy",
      riskLevel: "low",
      recommendations: [
        "Continue regular eye examinations",
        "Maintain good blood sugar control",
        "Follow up with your eye care professional annually"
      ]
    };
  }
}

export default ImageAnalysisService;