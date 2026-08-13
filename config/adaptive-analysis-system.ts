/**
 * Adaptive Analysis System for Wine Analysis
 * Adjusts analysis depth and terminology based on user expertise level
 * Makes professional analysis accessible to beginners while satisfying experts
 */

// ============================================
// ADAPTIVE ANALYSIS INTERFACES
// ============================================

export interface AdaptiveConfiguration {
  userLevel: UserLevel;
  analysisDepth: AnalysisDepth;
  terminologyComplexity: TerminologyComplexity;
  statisticalDetail: StatisticalDetail;
  confidenceDisplay: ConfidenceDisplay;
  uncertaintyHandling: UncertaintyHandling;
  learningMode: LearningMode;
}

export type UserLevel = "beginner" | "intermediate" | "advanced" | "expert" | "professional";
export type AnalysisDepth = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
export type TerminologyComplexity = "simple" | "standard" | "technical" | "scientific";
export type StatisticalDetail = "basic" | "moderate" | "comprehensive" | "advanced";
export type ConfidenceDisplay = boolean;
export type UncertaintyHandling = "hide" | "show" | "quantify" | "detailed";
export type LearningMode = "direct" | "educational" | "explanatory" | "tutorial";

export interface AdaptiveAnalysis {
  configuration: AdaptiveConfiguration;
  adjustedAnalysis: AdjustedAnalysisResult;
  learningPoints: LearningPoint[];
  recommendations: string[];
  nextSteps: string[];
}

export interface AdjustedAnalysisResult {
  summary: string;
  detailedAnalysis: string;
  technicalNotes: string;
  simplifiedExplanation: string;
  keyTakeaways: string[];
  confidenceIndicators: ConfidenceIndicator[];
  educationalContext: EducationalContext;
}

export interface LearningPoint {
  topic: string;
  explanation: string;
  examples: string[];
  importance: "critical" | "helpful" | "background";
  relatedTopics: string[];
}

export interface ConfidenceIndicator {
  aspect: string;
  confidence: number;
  displayFormat: "emoji" | "percentage" | "verbal" | "none";
  reasoning?: string;
}

export interface EducationalContext {
  framework: string;
  methodology: string;
  scientificBasis: string;
  practicalApplication: string;
  additionalResources: string[];
}

// ============================================
// USER LEVEL PROFILING
// ============================================

export class UserProfileAnalyzer {
  /**
   * Determine user level from conversation context
   */
  static analyzeUserLevel(context: any): UserLevel {
    const indicators = {
      vocabularyComplexity: this.analyzeVocabulary(context),
      technicalKnowledge: this.analyzeTechnicalKnowledge(context),
      patternRecognition: this.analyzePatternRecognition(context),
      questioningStyle: this.analyzeQuestioningStyle(context),
      previousExperience: this.analyzePreviousExperience(context)
    };

    const score = this.calculateUserScore(indicators);

    if (score >= 90) return "professional";
    if (score >= 75) return "expert";
    if (score >= 60) return "advanced";
    if (score >= 45) return "intermediate";
    return "beginner";
  }

  private static analyzeVocabulary(context: any): number {
    // Analyze vocabulary complexity indicators
    const technicalTerms = [
      "malolactic", "anthocyanin", "phenolic", "tannin polymerization",
      "volatile acidity", "brettanomyces", "reductive", "oxidative",
      "lees contact", "micro-oxygenation", "carbonic maceration"
    ];

    let complexVocabCount = 0;
    if (context.userInput) {
      technicalTerms.forEach(term => {
        if (context.userInput.toLowerCase().includes(term)) {
          complexVocabCount++;
        }
      });
    }

    return Math.min(100, complexVocabCount * 15);
  }

  private static analyzeTechnicalKnowledge(context: any): number {
    // Analyze technical understanding indicators
    const technicalConcepts = [
      "fermentation kinetics", "soil composition", "climate influence",
      "winemaking techniques", "chemical reactions", "molecular interactions"
    ];

    let technicalConceptCount = 0;
    if (context.userInput) {
      technicalConcepts.forEach(concept => {
        if (context.userInput.toLowerCase().includes(concept.toLowerCase())) {
          technicalConceptCount++;
        }
      });
    }

    return Math.min(100, technicalConceptCount * 12);
  }

  private static analyzePatternRecognition(context: any): number {
    // Analyze ability to recognize patterns
    const patternIndicators = [
      "compared to", "similar to", "unlike", "typical of",
      "characteristic", "suggests", "indicates", "resembles"
    ];

    let patternRecognitionScore = 50;
    if (context.userInput) {
      patternIndicators.forEach(indicator => {
        if (context.userInput.toLowerCase().includes(indicator)) {
          patternRecognitionScore += 8;
        }
      });
    }

    return Math.min(100, patternRecognitionScore);
  }

  private static analyzeQuestioningStyle(context: any): number {
    // Analyze question sophistication
    if (!context.userInput) return 30;

    const sophisticatedQuestions = [
      "how does", "why is", "what causes", "explain the mechanism",
      "relationship between", "effect of", "impact on"
    ];

    let questionScore = 30;
    sophisticatedQuestions.forEach(question => {
      if (context.userInput.toLowerCase().includes(question)) {
        questionScore += 12;
      }
    });

    return Math.min(100, questionScore);
  }

  private static analyzePreviousExperience(context: any): number {
    // Analyze previous wine knowledge or experience
    const experienceIndicators = [
      "i've tasted", "in my experience", "i find that", "usually",
      "from what i've seen", "i've noticed", "i prefer"
    ];

    let experienceScore = 40;
    if (context.userInput) {
      experienceIndicators.forEach(indicator => {
        if (context.userInput.toLowerCase().includes(indicator)) {
          experienceScore += 10;
        }
      });
    }

    return Math.min(100, experienceScore);
  }

  private static calculateUserScore(indicators: any): number {
    return (
      indicators.vocabularyComplexity * 0.25 +
      indicators.technicalKnowledge * 0.25 +
      indicators.patternRecognition * 0.2 +
      indicators.questioningStyle * 0.15 +
      indicators.previousExperience * 0.15
    );
  }
}

// ============================================
// ADAPTIVE CONFIGURATION BUILDER
// ============================================

export class AdaptiveConfigurationBuilder {
  /**
   * Build adaptive configuration based on user level
   */
  static buildConfiguration(userLevel: UserLevel, userPreferences?: any): AdaptiveConfiguration {
    const baseConfiguration = this.getBaseConfiguration(userLevel);

    // Apply user preferences if provided
    if (userPreferences) {
      return this.applyUserPreferences(baseConfiguration, userPreferences);
    }

    return baseConfiguration;
  }

  /**
   * Get base configuration for user level
   */
  private static getBaseConfiguration(userLevel: UserLevel): AdaptiveConfiguration {
    switch (userLevel) {
      case "beginner":
        return {
          userLevel: "beginner",
          analysisDepth: 3,
          terminologyComplexity: "simple",
          statisticalDetail: "basic",
          confidenceDisplay: false,
          uncertaintyHandling: "hide",
          learningMode: "educational"
        };

      case "intermediate":
        return {
          userLevel: "intermediate",
          analysisDepth: 6,
          terminologyComplexity: "standard",
          statisticalDetail: "moderate",
          confidenceDisplay: true,
          uncertaintyHandling: "show",
          learningMode: "explanatory"
        };

      case "advanced":
        return {
          userLevel: "advanced",
          analysisDepth: 8,
          terminologyComplexity: "technical",
          statisticalDetail: "comprehensive",
          confidenceDisplay: true,
          uncertaintyHandling: "quantify",
          learningMode: "direct"
        };

      case "expert":
        return {
          userLevel: "expert",
          analysisDepth: 9,
          terminologyComplexity: "scientific",
          statisticalDetail: "advanced",
          confidenceDisplay: true,
          uncertaintyHandling: "detailed",
          learningMode: "direct"
        };

      case "professional":
        return {
          userLevel: "professional",
          analysisDepth: 10,
          terminologyComplexity: "scientific",
          statisticalDetail: "advanced",
          confidenceDisplay: true,
          uncertaintyHandling: "detailed",
          learningMode: "direct"
        };

      default:
        return {
          userLevel: "intermediate",
          analysisDepth: 6,
          terminologyComplexity: "standard",
          statisticalDetail: "moderate",
          confidenceDisplay: true,
          uncertaintyHandling: "show",
          learningMode: "explanatory"
        };
    }
  }

  /**
   * Apply user preferences to base configuration
   */
  private static applyUserPreferences(
    baseConfig: AdaptiveConfiguration,
    preferences: any
  ): AdaptiveConfiguration {
    const adjusted = { ...baseConfig };

    if (preferences.analysisDepth !== undefined) {
      adjusted.analysisDepth = Math.max(1, Math.min(10, preferences.analysisDepth));
    }

    if (preferences.moreTechnical !== undefined && preferences.moreTechnical) {
      adjusted.terminologyComplexity = this.increaseComplexity(adjusted.terminologyComplexity);
      adjusted.statisticalDetail = this.increaseDetail(adjusted.statisticalDetail);
    }

    if (preferences.lessTechnical !== undefined && preferences.lessTechnical) {
      adjusted.terminologyComplexity = this.decreaseComplexity(adjusted.terminologyComplexity);
      adjusted.statisticalDetail = this.decreaseDetail(adjusted.statisticalDetail);
    }

    if (preferences.showConfidence !== undefined) {
      adjusted.confidenceDisplay = preferences.showConfidence;
    }

    if (preferences.showUncertainty !== undefined) {
      if (preferences.showUncertainty) {
        adjusted.uncertaintyHandling = "quantify";
      } else {
        adjusted.uncertaintyHandling = "hide";
      }
    }

    if (preferences.learningMode !== undefined) {
      adjusted.learningMode = preferences.learningMode;
    }

    return adjusted;
  }

  private static increaseComplexity(complexity: TerminologyComplexity): TerminologyComplexity {
    const levels: TerminologyComplexity[] = ["simple", "standard", "technical", "scientific"];
    const currentIndex = levels.indexOf(complexity);
    return levels[Math.min(levels.length - 1, currentIndex + 1)];
  }

  private static decreaseComplexity(complexity: TerminologyComplexity): TerminologyComplexity {
    const levels: TerminologyComplexity[] = ["simple", "standard", "technical", "scientific"];
    const currentIndex = levels.indexOf(complexity);
    return levels[Math.max(0, currentIndex - 1)];
  }

  private static increaseDetail(detail: StatisticalDetail): StatisticalDetail {
    const levels: StatisticalDetail[] = ["basic", "moderate", "comprehensive", "advanced"];
    const currentIndex = levels.indexOf(detail);
    return levels[Math.min(levels.length - 1, currentIndex + 1)];
  }

  private static decreaseDetail(detail: StatisticalDetail): StatisticalDetail {
    const levels: StatisticalDetail[] = ["basic", "moderate", "comprehensive", "advanced"];
    const currentIndex = levels.indexOf(detail);
    return levels[Math.max(0, currentIndex - 1)];
  }
}

// ============================================
// ADAPTIVE ANALYSIS PROCESSOR
// ============================================

export class AdaptiveAnalysisProcessor {
  /**
   * Process analysis with adaptive adjustments
   */
  static processAdaptiveAnalysis(
    originalAnalysis: any,
    configuration: AdaptiveConfiguration
  ): AdaptiveAnalysis {
    const adjustedAnalysis = this.adjustAnalysisDepth(originalAnalysis, configuration);
    const learningPoints = this.generateLearningPoints(originalAnalysis, configuration);
    const terminology = this.adjustTerminology(originalAnalysis, configuration);
    const confidenceIndicators = this.generateConfidenceIndicators(originalAnalysis, configuration);

    const result: AdaptiveAnalysis = {
      configuration,
      adjustedAnalysis: {
        ...adjustedAnalysis,
        confidenceIndicators: confidenceIndicators,
        keyTakeaways: this.extractKeyTakeaways(originalAnalysis, configuration),
        simplifiedExplanation: this.generateSimplifiedExplanation(originalAnalysis, configuration),
        educationalContext: this.generateEducationalContext(originalAnalysis, configuration)
      },
      learningPoints,
      recommendations: this.generateRecommendations(configuration),
      nextSteps: this.generateNextSteps(originalAnalysis, configuration)
    };

    return result;
  }

  /**
   * Adjust analysis depth based on configuration
   */
  private static adjustAnalysisDepth(analysis: any, config: AdaptiveConfiguration): AdjustedAnalysisResult {
    const depth = config.analysisDepth;

    let summary = "";
    let detailedAnalysis = "";
    let technicalNotes = "";

    if (depth <= 4) {
      // Beginner level - focus on key takeaways
      summary = this.generateBeginnerSummary(analysis);
      detailedAnalysis = this.generateBasicAnalysis(analysis);
      technicalNotes = ""; // Hide technical details
    } else if (depth <= 7) {
      // Intermediate level - balanced analysis
      summary = this.generateIntermediateSummary(analysis);
      detailedAnalysis = this.generateStandardAnalysis(analysis);
      technicalNotes = this.generateBasicTechnicalNotes(analysis);
    } else {
      // Advanced/Expert level - comprehensive analysis
      summary = this.generateExpertSummary(analysis);
      detailedAnalysis = this.generateComprehensiveAnalysis(analysis);
      technicalNotes = this.generateDetailedTechnicalNotes(analysis);
    }

    return {
      summary,
      detailedAnalysis,
      technicalNotes,
      simplifiedExplanation: "",
      keyTakeaways: [],
      confidenceIndicators: [],
      educationalContext: this.generateEducationalContext(analysis, config)
    };
  }

  /**
   * Generate beginner-friendly summary
   */
  private static generateBeginnerSummary(analysis: any): string {
    const lines: string[] = [];

    lines.push(`## Wine Summary (Beginner-Friendly)`);
    lines.push(`This wine is **${analysis.conclusions?.qualityAssessment || "good"}** quality`);
    lines.push(`**Main characteristics:**`);

    if (analysis.appearance) {
      lines.push(`- **Appearance:** ${analysis.appearance.color || "standard"} color`);
      lines.push(`- **Clarity:** ${analysis.appearance.clarity || "clear"}`);
    }

    if (analysis.nose) {
      lines.push(`- **Aroma:** ${this.simplifyAromas(analysis.nose.primaryAromas || []).join(", ")}`);
    }

    if (analysis.palate) {
      lines.push(`- **Taste:** ${this.simplifyPalate(analysis.palate)}`);
    }

    if (analysis.conclusions) {
      lines.push(`**Best enjoyed:** ${analysis.conclusions.readinessToDrink || "now"}`);
    }

    return lines.join('\n');
  }

  /**
   * Generate intermediate summary
   */
  private static generateIntermediateSummary(analysis: any): string {
    const lines: string[] = [];

    lines.push(`## Wine Analysis`);
    lines.push(`**Quality:** ${analysis.conclusions?.qualityAssessment || "Good"}`);
    lines.push(`**Readiness:** ${analysis.conclusions?.readinessToDrink || "Drink now"}`);

    lines.push(`\n### Key Characteristics`);
    if (analysis.appearance) {
      lines.push(`**Appearance:** ${analysis.appearance.intensity || "Medium"} intensity, ${analysis.appearance.color || "standard"} color`);
    }

    if (analysis.nose) {
      lines.push(`**Aroma:** ${analysis.nose.intensity || "Medium"} intensity - ${this.formatAromas(analysis.nose.primaryAromas || [])}`);
    }

    if (analysis.palate) {
      lines.push(`**Palate:** ${analysis.palate.sweetness || "Dry"}, ${analysis.palate.acidity || "medium acidity"}, ${analysis.palate.body || "medium body"}`);
    }

    return lines.join('\n');
  }

  /**
   * Generate expert summary
   */
  private static generateExpertSummary(analysis: any): string {
    // Expert level uses standard detailed analysis format
    return this.generateComprehensiveAnalysis(analysis);
  }

  /**
   * Generate basic analysis for beginners
   */
  private static generateBasicAnalysis(analysis: any): string {
    const lines: string[] = [];

    lines.push(`### What This Means`);
    lines.push(`This wine shows **${this.getQualityDescription(analysis.conclusions?.qualityAssessment)}** characteristics.`);
    lines.push(`**Key flavors:** ${this.simplifyAromas(analysis.nose?.primaryAromas || []).join(" and ")}`);
    lines.push(`**Best enjoyed with:** ${this.suggestFoodPairings(analysis)}`);

    return lines.join('\n');
  }

  /**
   * Generate standard analysis for intermediate users
   */
  private static generateStandardAnalysis(analysis: any): string {
    const lines: string[] = [];

    lines.push(`### Detailed Analysis`);
    lines.push(`**Structure:** ${this.analyzeStructure(analysis.palate)}`);
    lines.push(`**Balance:** ${this.assessBalance(analysis.palate, analysis.conclusions)}`);
    lines.push(`**Complexity:** ${this.assessComplexity(analysis.nose, analysis.palate)}`);

    return lines.join('\n');
  }

  /**
   * Generate comprehensive analysis for advanced users
   */
  private static generateComprehensiveAnalysis(analysis: any): string {
    const lines: string[] = [];

    lines.push(`### Comprehensive Analysis`);
    lines.push(`**Appearance:** ${analysis.appearance?.intensity || "Medium"} intensity, ${analysis.appearance?.clarity || "clear"} clarity, ${analysis.appearance?.color || "standard"} color`);

    lines.push(`**Nose:** ${analysis.nose?.condition || "Clean"} condition, ${analysis.nose?.intensity || "medium"} intensity`);
    lines.push(`- **Primary aromas:** ${analysis.nose?.primaryAromas?.join(", ") || "fruit character"}`);
    lines.push(`- **Secondary:** ${analysis.nose?.secondaryAromas?.join(", ") || "winemaking influence"}`);
    lines.push(`- **Tertiary:** ${analysis.nose?.tertiaryAromas?.join(", ") || "aging characteristics"}`);

    lines.push(`**Palate:** ${analysis.palate?.sweetness || "dry"}, ${analysis.palate?.acidity || "medium acidity"}${analysis.palate?.tannin ? `, ${analysis.palate.tannin} tannins` : ""}`);
    lines.push(`- **Body:** ${analysis.palate?.body || "medium"}`);
    lines.push(`- **Flavor intensity:** ${analysis.palate?.flavorIntensity || "medium"}`);
    lines.push(`- **Finish:** ${analysis.palate?.finish?.length || "medium"} - ${analysis.palate?.finish?.description || ""}`);

    lines.push(`**Conclusions:**`);
    lines.push(`- **Quality:** ${analysis.conclusions?.qualityAssessment || "Good"} - ${analysis.conclusions?.qualityReasoning || "balanced and typical"}`);
    lines.push(`- **Readiness:** ${analysis.conclusions?.readinessToDrink || "Drink now"} - ${analysis.conclusions?.readinessReasoning || ""}`);

    if (analysis.conclusions?.identificationReasoning) {
      lines.push(`**Identification:**`);
      lines.push(`- **Variety:** ${analysis.conclusions.identificationReasoning.grapeVariety || "unknown"}`);
      lines.push(`- **Region:** ${analysis.conclusions.identificationReasoning.region || "unknown"}`);
      lines.push(`- **Climate:** ${analysis.conclusions.identificationReasoning.climate || "unknown"}`);
    }

    return lines.join('\n');
  }

  /**
   * Generate basic technical notes
   */
  private static generateBasicTechnicalNotes(analysis: any): string {
    const lines: string[] = [];

    lines.push(`### Technical Notes`);
    lines.push(`**Winemaking influences:** ${this.assessWinemaking(analysis.nose, analysis.palate)}`);
    lines.push(`**Aging potential:** ${this.assessAgingPotential(analysis.palate, analysis.conclusions)}`);

    return lines.join('\n');
  }

  /**
   * Generate detailed technical notes
   */
  private static generateDetailedTechnicalNotes(analysis: any): string {
    const lines: string[] = [];

    lines.push(`### Technical Assessment`);

    if (analysis.nose) {
      lines.push(`**Aroma analysis:**`);
      lines.push(`- **Condition:** ${analysis.nose.condition || "Clean"}`);
      lines.push(`- **Development:** ${analysis.nose.development || "Youthful"}`);
      lines.push(`- **Aroma groups:** ${this.categorizeAromas(analysis.nose.primaryAromas || [])}`);
    }

    if (analysis.palate) {
      lines.push(`**Structural analysis:**`);
      lines.push(`- **Acid-tannin balance:** ${this.assessAcidTanninBalance(analysis.palate)}`);
      lines.push(`- **Alcohol-body relationship:** ${this.assessAlcoholBody(analysis.palate)}`);
      lines.push(`- **Texture:** ${this.assessTexture(analysis.palate)}`);
    }

    lines.push(`**Winemaking assessment:**`);
    lines.push(`- **Oak influence:** ${this.assessOakInfluence(analysis.nose, analysis.palate)}`);
    lines.push(`- **MLF evidence:** ${this.assessMLFEvidence(analysis.palate)}`);
    lines.push(`- **Extraction level:** ${this.assessExtraction(analysis.palate)}`);

    return lines.join('\n');
  }

  /**
   * Generate learning points
   */
  private static generateLearningPoints(analysis: any, config: AdaptiveConfiguration): LearningPoint[] {
    const points: LearningPoint[] = [];

    if (config.userLevel === "beginner") {
      points.push({
        topic: "Understanding Wine Structure",
        explanation: "Wine structure comes from acidity, sweetness, alcohol, and tannins (in reds)",
        examples: [
          "High acidity makes wine taste fresh and crisp",
          "Tannins create the drying sensation in red wines",
          "Alcohol gives wine body and warmth"
        ],
        importance: "critical",
        relatedTopics: ["Balance", "Food Pairing"]
      });

      points.push({
        topic: "Aroma Identification",
        explanation: "Learning to identify wine aromas takes practice and a systematic approach",
        examples: [
          "Start with fruit aromas (citrus, berry, stone fruit)",
          "Look for secondary notes (oak, yeast, herbs)",
          "Notice how aromas change with time in the glass"
        ],
        importance: "helpful",
        relatedTopics: ["Tasting Technique", "Wine Evaluation"]
      });
    }

    if (config.userLevel === "intermediate") {
      points.push({
        topic: "Climate Influence on Wine Style",
        explanation: "Climate dramatically affects wine characteristics through grape ripening",
        examples: [
          "Cool climates produce wines with higher acidity and lower alcohol",
          "Warm climates create riper, jammy fruit with higher alcohol",
          "Moderate climates strike a balance between fresh and ripe"
        ],
        importance: "critical",
        relatedTopics: ["Terroir", "Regional Identification"]
      });
    }

    return points;
  }

  /**
   * Adjust terminology based on complexity level
   */
  private static adjustTerminology(analysis: any, config: AdaptiveConfiguration): string {
    let terminology = "";

    switch (config.terminologyComplexity) {
      case "simple":
        terminology = this.simplifyTerminology(analysis);
        break;
      case "standard":
        terminology = this.standardTerminology(analysis);
        break;
      case "technical":
        terminology = this.technicalTerminology(analysis);
        break;
      case "scientific":
        terminology = this.scientificTerminology(analysis);
        break;
    }

    return terminology;
  }

  private static simplifyTerminology(analysis: any): string {
    // Convert technical terms to simple explanations
    return "Using simple, everyday language to explain wine characteristics";
  }

  private static standardTerminology(analysis: any): string {
    // Use standard wine terminology
    return "Using common wine terminology that most enthusiasts recognize";
  }

  private static technicalTerminology(analysis: any): string {
    // Use precise technical terminology
    return "Using professional wine terminology with precise descriptors";
  }

  private static scientificTerminology(analysis: any): string {
    // Use scientific terminology with references
    return "Using scientific terminology with chemical and physiological references";
  }

  /**
   * Generate confidence indicators
   */
  private static generateConfidenceIndicators(analysis: any, config: AdaptiveConfiguration): ConfidenceIndicator[] {
    const indicators: ConfidenceIndicator[] = [];

    if (!config.confidenceDisplay) {
      return indicators;
    }

    // Add confidence indicators for key assessments
    if (analysis.conclusions?.qualityAssessment) {
      indicators.push({
        aspect: "Quality Assessment",
        confidence: 85,
        displayFormat: config.uncertaintyHandling === "quantify" ? "percentage" : "verbal",
        reasoning: "Based on structural balance and intensity assessment"
      });
    }

    if (analysis.conclusions?.identificationReasoning?.grapeVariety) {
      indicators.push({
        aspect: "Variety Identification",
        confidence: 78,
        displayFormat: config.uncertaintyHandling === "quantify" ? "percentage" : "verbal",
        reasoning: "Based on aroma and palate characteristics"
      });
    }

    return indicators;
  }

  /**
   * Extract key takeaways based on user level
   */
  private static extractKeyTakeaways(analysis: any, config: AdaptiveConfiguration): string[] {
    const takeaways: string[] = [];

    if (config.userLevel === "beginner") {
      takeaways.push("This wine has good balance and is ready to drink");
      takeaways.push("Main flavors are fruit-forward with some complexity");
      takeaways.push("Pairs well with a variety of foods");
    } else if (config.userLevel === "intermediate") {
      takeaways.push("Well-structured wine with typical varietal characteristics");
      takeaways.push("Good acid-tannin balance suggests careful winemaking");
      takeaways.push("Shows both primary fruit and some development");
    } else {
      takeaways.push("Technically sound wine with good structure and typical expression");
      takeaways.push("Balance and intensity suggest quality winemaking and suitable terroir");
      takeaways.push("Complexity and depth indicate premium quality level");
    }

    return takeaways;
  }

  /**
   * Generate simplified explanation
   */
  private static generateSimplifiedExplanation(analysis: any, config: AdaptiveConfiguration): string {
    const lines: string[] = [];

    lines.push(`## In Simple Terms`);
    lines.push(`This wine is **${this.getQualityDescription(analysis.conclusions?.qualityAssessment)}** and shows **${this.getReadinessDescription(analysis.conclusions?.readinessToDrink)}**.`);
    lines.push(`**Main characteristics:** ${this.getSimplifiedCharacteristics(analysis)}`);
    lines.push(`**Enjoy it with:** ${this.suggestSimplePairings(analysis)}`);

    return lines.join('\n');
  }

  /**
   * Generate educational context
   */
  private static generateEducationalContext(analysis: any, config: AdaptiveConfiguration): EducationalContext {
    return {
      framework: config.learningMode === "educational" ? "WSET Systematic Approach to Tasting" : "Court of Master Sommeliers Method",
      methodology: "Four-phase structured analysis (appearance, nose, palate, conclusions)",
      scientificBasis: "Grounded in sensory science and oenology research",
      practicalApplication: "Used by wine professionals worldwide for consistent analysis",
      additionalResources: this.getAdditionalResources(config)
    };
  }

  /**
   * Generate recommendations based on user level
   */
  private static generateRecommendations(config: AdaptiveConfiguration): string[] {
    const recommendations: string[] = [];

    switch (config.userLevel) {
      case "beginner":
        recommendations.push("Practice identifying basic aromas in different wines");
        recommendations.push("Learn the main grape varieties and their typical characteristics");
        recommendations.push("Try tasting wines side-by-side to understand differences");
        break;

      case "intermediate":
        recommendations.push("Focus on identifying winemaking influences (oak, MLF, etc.)");
        recommendations.push("Practice blind tasting to improve identification skills");
        recommendations.push("Learn about different wine regions and their styles");
        break;

      case "advanced":
        recommendations.push("Develop precision in descriptive analysis");
        recommendations.push("Study the impact of terroir on wine characteristics");
        recommendations.push("Practice quality assessment and reasoning");
        break;

      case "expert":
      case "professional":
        recommendations.push("Refine analytical precision and expand reference database");
        recommendations.push("Study advanced wine chemistry and sensory analysis");
        recommendations.push("Consider formal sommelier or wine certification pathways");
        break;
    }

    return recommendations;
  }

  /**
   * Generate next steps for learning
   */
  private static generateNextSteps(analysis: any, config: AdaptiveConfiguration): string[] {
    const steps: string[] = [];

    steps.push(`Explore ${analysis.conclusions?.identificationReasoning?.grapeVariety || "this variety"} in more detail`);
    steps.push("Try similar wines to understand regional differences");
    steps.push("Practice pairing with different foods to experience interactions");

    return steps;
  }

  // ============================================
  // HELPER METHODS
  // ============================================

  private static simplifyAromas(aromas: string[]): string[] {
    return aromas.map(aroma => {
      const simplified: any = {
        "blackcurrant": "blackberry/cassis",
        "green pepper": "herbal/vegetal",
        "cedar": "woody/spicy",
        "leather": "earthy/complex",
        "rose": "floral"
      };
      return simplified[aroma.toLowerCase()] || aroma;
    });
  }

  private static simplifyPalate(palate: any): string {
    const sweetness = palate.sweetness === "Dry" ? "not sweet" : "somewhat sweet";
    const body = palate.body === "Full" ? "rich and full" : palate.body === "Light" ? "light and delicate" : "medium-bodied";
    return `${sweetness}, ${body}`;
  }

  private static getQualityDescription(quality: string): string {
    const descriptions: any = {
      "Outstanding": "exceptional",
      "Very Good": "high quality",
      "Good": "solid",
      "Acceptable": "decent"
    };
    return descriptions[quality] || "good";
  }

  private static getReadinessDescription(readiness: string): string {
    const descriptions: any = {
      "Drink now": "ready to enjoy now",
      "Hold": "can improve with aging",
      "Needs time": "will be better after aging"
    };
    return descriptions[readiness] || "ready to drink";
  }

  private static getSimplifiedCharacteristics(analysis: any): string {
    const characteristics: string[] = [];

    if (analysis.nose?.primaryAromas) {
      characteristics.push(`aromas of ${this.simplifyAromas(analysis.nose.primaryAromas).slice(0, 3).join(", ")}`);
    }

    if (analysis.palate) {
      characteristics.push(`${this.simplifyPalate(analysis.palate)} texture`);
    }

    return characteristics.join(", ");
  }

  private static suggestSimplePairings(analysis: any): string {
    return "a variety of dishes depending on your preference";
  }

  private static suggestFoodPairings(analysis: any): string {
    return "foods that complement its body and flavor profile";
  }

  private static formatAromas(aromas: string[]): string {
    return aromas.slice(0, 4).join(", ");
  }

  private static analyzeStructure(palate: any): string {
    if (!palate) return "Standard structure";

    const components: string[] = [];
    if (palate.acidity) components.push(`acidity: ${palate.acidity}`);
    if (palate.tannin) components.push(`tannins: ${palate.tannin}`);
    if (palate.body) components.push(`body: ${palate.body}`);

    return components.join(", ") || "balanced structure";
  }

  private static assessBalance(palate: any, conclusions: any): string {
    if (!palate || !conclusions) return "Well-balanced";

    if (conclusions.qualityAssessment === "Good" || conclusions.qualityAssessment === "Very Good") {
      return "Good balance between components";
    }
    return "Acceptable balance";
  }

  private static assessComplexity(nose: any, palate: any): string {
    const totalAromas = (nose?.primaryAromas?.length || 0) +
                        (nose?.secondaryAromas?.length || 0) +
                        (nose?.tertiaryAromas?.length || 0);

    if (totalAromas >= 5) return "High complexity";
    if (totalAromas >= 3) return "Moderate complexity";
    return "Simple but focused";
  }

  private static assessWinemaking(nose: any, palate: any): string {
    const influences: string[] = [];

    if (nose?.secondaryAromas?.some((a: string) =>
      a.includes("oak") || a.includes("vanilla") || a.includes("toast"))) {
      influences.push("oak aging evident");
    }

    if (palate?.sweetness === "Dry" && palate?.acidity === "Low") {
      influences.push("possible malolactic fermentation");
    }

    return influences.length > 0 ? influences.join(", ") : "minimal winemaking influence detected";
  }

  private static assessAgingPotential(palate: any, conclusions: any): string {
    if (conclusions?.readinessToDrink === "Needs time") {
      return "good aging potential, will improve with cellaring";
    }
    if (conclusions?.readinessToDrink === "Hold") {
      return "can age further but enjoyable now";
    }
    return "best enjoyed young, no significant aging benefit";
  }

  private static categorizeAromas(aromas: string[]): string {
    const categories: string[] = [];
    if (aromas.some(a => a.includes("fruit") || a.includes("berry") || a.includes("citrus"))) {
      categories.push("fruit");
    }
    if (aromas.some(a => a.includes("oak") || a.includes("vanilla") || a.includes("spice"))) {
      categories.push("oak/spice");
    }
    if (aromas.some(a => a.includes("earth") || a.includes("forest") || a.includes("mushroom"))) {
      categories.push("earth/development");
    }
    return categories.join(", ") || "primary fruit focus";
  }

  private static assessAcidTanninBalance(palate: any): string {
    if (!palate) return "balance assessment unavailable";

    const acid = palate.acidity || "medium";
    const tannin = palate.tannin || "medium";

    if ((acid.includes("High") || acid.includes("+")) && (tannin.includes("High") || tannin.includes("+"))) {
      return "high acid and high tannin - needs time to integrate";
    }
    if ((acid.includes("Low") || acid.includes("-")) && (tannin.includes("Low") || tannin.includes("-"))) {
      return "low acid and low tannin - approachable style";
    }
    return "good acid-tannin balance";
  }

  private static assessAlcoholBody(palate: any): string {
    if (!palate) return "relationship assessment unavailable";

    const alcohol = palate.alcohol || "medium";
    const body = palate.body || "medium";

    if ((alcohol.includes("High") || alcohol.includes("+")) && body === "Full") {
      return "consistent - high alcohol supports full body";
    }
    if ((alcohol.includes("Low") || alcohol.includes("-")) && body === "Light") {
      return "consistent - light body with lower alcohol";
    }
    return "standard alcohol-body relationship";
  }

  private static assessTexture(palate: any): string {
    if (!palate) return "texture assessment unavailable";

    let texture = "medium texture";

    if (palate.body === "Full") texture = "rich, coating texture";
    if (palate.body === "Light") texture = "light, delicate texture";
    if (palate.finish?.length === "Long") texture += " with persistent finish";
    if (palate.finish?.length === "Short") texture += " with brief finish";

    return texture;
  }

  private static assessOakInfluence(nose: any, palate: any): string {
    const oakIndicators = ["vanilla", "toast", "spice", "clove", "cinnamon", "coconut"];
    let oakLevel = "minimal";

    if (nose?.secondaryAromas?.some((a: string) => oakIndicators.some(oi => a.toLowerCase().includes(oi)))) {
      oakLevel = "moderate";
    }

    if (palate?.flavorCharacteristics?.secondary?.some((f: string) => oakIndicators.some(oi => f.toLowerCase().includes(oi)))) {
      oakLevel = oakLevel === "moderate" ? "significant" : "evident";
    }

    return oakLevel + " oak influence";
  }

  private static assessMLFEvidence(palate: any): string {
    if (!palate) return "MLF assessment unavailable";

    const mlfIndicators = ["butter", "cream", "yogurt", "nutty"];
    const softAcid = palate.acidity === "Low" || palate.acidity === "Medium-";

    if (palate.flavorCharacteristics?.secondary?.some((f: string) => mlfIndicators.some(mi => f.toLowerCase().includes(mi)))) {
      return "MLF evident - buttery/creamy characteristics";
    }

    if (softAcid && !palate.acidity.includes("+")) {
      return "MLF likely - reduced acidity typical";
    }

    return "no clear MLF indicators";
  }

  private static assessExtraction(palate: any): string {
    if (!palate) return "extraction assessment unavailable";

    if (palate.tannin === "High" || palate.tannin === "High+") {
      return "high extraction - significant skin contact";
    }
    if (palate.tannin === "Medium+" || palate.flavorIntensity === "Pronounced") {
      return "moderate-high extraction - good skin contact";
    }
    if (palate.tannin === "Low" || palate.tannin === "Light") {
      return "light extraction - minimal skin contact";
    }

    return "standard extraction";
  }

  private static getAdditionalResources(config: AdaptiveConfiguration): string[] {
    const resources: string[] = [];

    if (config.userLevel === "beginner") {
      resources.push("Wine Folly introductory guides", "Wine Spectator beginner articles");
    } else if (config.userLevel === "intermediate") {
      resources.push("WSET educational materials", "Court of Master Sommeliers study guides");
    } else {
      resources.push("Academic wine journals", "Oenology textbooks", "Research papers in viticulture");
    }

    return resources;
  }
}

// ============================================
// EXPORTS
// ============================================

export {
  UserProfileAnalyzer,
  AdaptiveConfigurationBuilder,
  AdaptiveAnalysisProcessor
};
