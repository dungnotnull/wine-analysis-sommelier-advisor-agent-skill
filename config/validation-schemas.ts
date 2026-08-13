/**
 * Wine Analysis Skill Validation Schemas
 * Type-safe validation rules and schemas for wine analysis components
 */

// ============================================
// ENUMERATIONS
// ============================================

export enum ClarityLevel {
  CLEAR = "Clear",
  HAZY = "Hazy",
  CLOUDY = "Cloudy"
}

export enum IntensityLevel {
  PALE = "Pale",
  MEDIUM = "Medium",
  DEEP = "Deep",
  DARK = "Dark"
}

export enum SweetnessLevel {
  DRY = "Dry",
 _OFF_DRY = "Off-dry",
  MEDIUM_DRY = "Medium-dry",
  MEDIUM = "Medium",
  SWEET = "Sweet",
  LUSCIOUS = "Luscious"
}

export enum TanninLevel {
  LOW = "Low",
  MEDIUM_MINUS = "Medium-",
  MEDIUM = "Medium",
  MEDIUM_PLUS = "Medium+",
  HIGH = "High",
  HIGH_PLUS = "High+"
}

export enum QualityLevel {
  POOR = "Poor",
  ACCEPTABLE = "Acceptable",
  GOOD = "Good",
  VERY_GOOD = "Very Good",
  OUTSTANDING = "Outstanding"
}

export enum FaultType {
  CORK_TAINT_TCA = "cork_taint_TCA",
  OXIDATION = "oxidation",
  VOLATILE_ACIDITY = "volatile_acidity",
  BRETTANOMYCES = "brettanomyces",
  REDUCED_SULFUR = "reduced_sulfur",
  LIGHT_STRUCK = "light_struck",
  EXCESS_SULFUR = "excess_sulfur"
}

export enum SeverityLevel {
  SUBTLE = "subtle",
  NOTICEABLE = "noticeable",
  SEVERE = "severe"
}

// ============================================
// CORE INTERFACES
// ============================================

export interface AppearanceAssessment {
  clarity: ClarityLevel;
  intensity: IntensityLevel;
  color: string;
  colorDetails?: {
    core?: string;
    rim?: string;
    variations?: string[];
  };
  otherObservations?: {
    viscosity?: string;
    legs?: string;
    bubbles?: string;
  };
}

export interface AromaAssessment {
  condition: string; // "Clean" or fault description
  intensity: IntensityLevel;
  development: string; // "Youthful" | "Fully Developed" | "Anthocyanin-derived" | "Tire-bouché"
  primaryAromas: string[];
  secondaryAromas?: string[];
  tertiaryAromas?: string[];
  faultIndicators?: string[];
}

export interface PalateAssessment {
  sweetness: SweetnessLevel;
  acidity: string; // IntensityLevel with modifications
  tannin?: TanninLevel; // For red wines only
  alcohol: string; // IntensityLevel with modifications
  body: string; // IntensityLevel with modifications
  flavorIntensity: IntensityLevel;
  flavorCharacteristics: {
    primary: string[];
    secondary?: string[];
    tertiary?: string[];
  };
  finish: {
    length: string; // "Short" | "Medium" | "Long"
    description: string;
  };
}

export interface ConclusionAssessment {
  qualityAssessment: QualityLevel;
  qualityReasoning: string;
  readinessToDrink: "Drink now" | "Hold" | "Needs time";
  readinessReasoning: string;
  identificationReasoning?: {
    grapeVariety?: string;
    region?: string;
    climate?: string;
    qualityLevel?: string;
  };
}

export interface TastingAnalysis {
  appearance: AppearanceAssessment;
  nose: AromaAssessment;
  palate: PalateAssessment;
  conclusions: ConclusionAssessment;
  metadata?: {
    wineName?: string;
    vintage?: number;
    analysisDate: Date;
    analyst?: string;
  };
}

export interface FaultDiagnosis {
  faultDetected: boolean;
  faultType?: FaultType;
  severity: SeverityLevel;
  description: string;
  contextualAcceptable: boolean;
  recommendedAction: "Accept" | "Return" | "Discard";
  reasoning: string;
}

export interface WineProfile {
  acidity: string;
  tannin?: string;
  alcohol: string;
  body: string;
  sweetness?: string;
  keyFlavors: string[];
  keyAromas: string[];
}

export interface DishAnalysis {
  protein: string;
  fatContent: string;
  cookingMethod: string;
  sauceCharacteristics: string;
  keyFlavors: string[];
  spiceLevel: string;
}

export interface PairingStrategy {
  approach: "Complementary" | "Contrasting";
  keyInteractions: string[];
  molecularRationale: string;
}

export interface PairingRecommendation {
  wineRecommendation: string;
  confidenceLevel: "Low" | "Medium" | "High";
  alternatives?: string[];
  reasoning: string;
  serviceNotes: {
    temperature: string;
    glassware: string;
    decanting?: string;
  };
}

export interface FoodWinePairing {
  wineProfile: WineProfile;
  dishAnalysis: DishAnalysis;
  pairingStrategy: PairingStrategy;
  recommendation: PairingRecommendation;
}

// ============================================
// VALIDATION FUNCTIONS
// ============================================

export class WineAnalysisValidator {
  /**
   * Validate complete tasting analysis structure
   */
  static validateTastingAnalysis(analysis: TastingAnalysis): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Required sections
    if (!analysis.appearance) errors.push("Missing appearance assessment");
    if (!analysis.nose) errors.push("Missing nose assessment");
    if (!analysis.palate) errors.push("Missing palate assessment");
    if (!analysis.conclusions) errors.push("Missing conclusions assessment");

    // Appearance validation
    if (analysis.appearance) {
      if (!Object.values(ClarityLevel).includes(analysis.appearance.clarity as ClarityLevel)) {
        errors.push(`Invalid clarity level: ${analysis.appearance.clarity}`);
      }
      if (!analysis.appearance.color || analysis.appearance.color.trim().length === 0) {
        errors.push("Appearance missing color description");
      }
    }

    // Nose validation
    if (analysis.nose) {
      if (analysis.nose.condition !== "Clean" && !analysis.nose.faultIndicators) {
        warnings.push("Non-clean condition without fault indicators");
      }
      if (!analysis.nose.primaryAromas || analysis.nose.primaryAromas.length === 0) {
        warnings.push("No primary aromas specified");
      }
    }

    // Palate validation
    if (analysis.palate) {
      if (!Object.values(SweetnessLevel).includes(analysis.palate.sweetness as SweetnessLevel)) {
        errors.push(`Invalid sweetness level: ${analysis.palate.sweetness}`);
      }
      if (!analysis.palate.finish || !analysis.palate.finish.length) {
        errors.push("Palate missing finish assessment");
      }
    }

    // Conclusions validation
    if (analysis.conclusions) {
      if (!Object.values(QualityLevel).includes(analysis.conclusions.qualityAssessment as QualityLevel)) {
        errors.push(`Invalid quality assessment: ${analysis.conclusions.qualityAssessment}`);
      }
      if (!analysis.conclusions.qualityReasoning || analysis.conclusions.qualityReasoning.trim().length === 0) {
        errors.push("Quality assessment missing reasoning");
      }
      if (!analysis.conclusions.readinessReasoning || analysis.conclusions.readinessReasoning.trim().length === 0) {
        errors.push("Readiness assessment missing reasoning");
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
      completeness: this.calculateCompleteness(analysis)
    };
  }

  /**
   * Validate fault diagnosis
   */
  static validateFaultDiagnosis(diagnosis: FaultDiagnosis): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (diagnosis.faultDetected) {
      if (!diagnosis.faultType) {
        errors.push("Fault detected but type not specified");
      } else {
        if (!Object.values(FaultType).includes(diagnosis.faultType)) {
          errors.push(`Invalid fault type: ${diagnosis.faultType}`);
        }
      }

      if (!diagnosis.severity || !Object.values(SeverityLevel).includes(diagnosis.severity)) {
        errors.push("Missing or invalid severity assessment");
      }

      if (!diagnosis.recommendedAction) {
        errors.push("Missing recommended action for fault");
      }

      if (diagnosis.contextualAcceptable && diagnosis.severity === SeverityLevel.SEVERE) {
        warnings.push("Severe fault marked as contextually acceptable - review decision");
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
      completeness: diagnosis.faultDetected ? 1.0 : 0.0
    };
  }

  /**
   * Validate food-and-wine pairing analysis
   */
  static validatePairingAnalysis(pairing: FoodWinePairing): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Wine profile validation
    if (!pairing.wineProfile) {
      errors.push("Missing wine profile");
    } else {
      if (!pairing.wineProfile.acidity) warnings.push("Wine profile missing acidity assessment");
      if (!pairing.wineProfile.body) warnings.push("Wine profile missing body assessment");
      if (!pairing.wineProfile.keyFlavors || pairing.wineProfile.keyFlavors.length === 0) {
        warnings.push("No wine flavor characteristics specified");
      }
    }

    // Dish analysis validation
    if (!pairing.dishAnalysis) {
      errors.push("Missing dish analysis");
    } else {
      if (!pairing.dishAnalysis.protein) warnings.push("Dish analysis missing protein specification");
      if (!pairing.dishAnalysis.fatContent) warnings.push("Dish analysis missing fat content");
    }

    // Pairing strategy validation
    if (!pairing.pairingStrategy) {
      errors.push("Missing pairing strategy");
    } else {
      if (!["Complementary", "Contrasting"].includes(pairing.pairingStrategy.approach)) {
        errors.push(`Invalid pairing approach: ${pairing.pairingStrategy.approach}`);
      }
      if (!pairing.pairingStrategy.molecularRationale || pairing.pairingStrategy.molecularRationale.trim().length === 0) {
        warnings.push("Pairing strategy missing molecular rationale");
      }
    }

    // Recommendation validation
    if (!pairing.recommendation) {
      errors.push("Missing pairing recommendation");
    } else {
      if (!pairing.recommendation.wineRecommendation || pairing.recommendation.wineRecommendation.trim().length === 0) {
        errors.push("Missing wine recommendation");
      }
      if (!pairing.recommendation.confidenceLevel) {
        warnings.push("Missing confidence level for recommendation");
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
      completeness: this.calculatePairingCompleteness(pairing)
    };
  }

  /**
   * Calculate completeness percentage for tasting analysis
   */
  private static calculateCompleteness(analysis: TastingAnalysis): number {
    const requiredFields = [
      analysis.appearance?.clarity,
      analysis.appearance?.intensity,
      analysis.appearance?.color,
      analysis.nose?.condition,
      analysis.nose?.intensity,
      analysis.nose?.primaryAromas?.length,
      analysis.palate?.sweetness,
      analysis.palate?.acidity,
      analysis.palate?.alcohol,
      analysis.palate?.body,
      analysis.palate?.flavorIntensity,
      analysis.palate?.finish?.length,
      analysis.conclusions?.qualityAssessment,
      analysis.conclusions?.qualityReasoning,
      analysis.conclusions?.readinessToDrink,
      analysis.conclusions?.readinessReasoning
    ];

    const filledFields = requiredFields.filter(field => field !== undefined && field !== null && field !== "").length;
    return filledFields / requiredFields.length;
  }

  /**
   * Calculate completeness percentage for pairing analysis
   */
  private static calculatePairingCompleteness(pairing: FoodWinePairing): number {
    let score = 0;
    const maxScore = 10;

    if (pairing.wineProfile?.acidity) score++;
    if (pairing.wineProfile?.body) score++;
    if (pairing.wineProfile?.keyFlavors?.length) score++;
    if (pairing.dishAnalysis?.protein) score++;
    if (pairing.dishAnalysis?.fatContent) score++;
    if (pairing.dishAnalysis?.keyFlavors?.length) score++;
    if (pairing.pairingStrategy?.approach) score++;
    if (pairing.pairingStrategy?.molecularRationale) score++;
    if (pairing.recommendation?.wineRecommendation) score++;
    if (pairing.recommendation?.confidenceLevel) score++;

    return score / maxScore;
  }

  /**
   * Validate terminology usage
   */
  static validateTerminology(text: string): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    const validTerminology = [
      // Clarity
      "Clear", "Hazy", "Cloudy",
      // Intensity
      "Pale", "Medium", "Deep", "Dark",
      // Acidity/Alcohol/Tannin/Body modifiers
      "Low", "Medium-", "Medium", "Medium+", "High", "High+",
      // Sweetness
      "Dry", "Off-dry", "Medium-dry", "Medium", "Sweet", "Luscious",
      // Quality
      "Poor", "Acceptable", "Good", "Very Good", "Outstanding",
      // Condition
      "Clean", "Corked", "Oxidized", "Volatile",
      // Development
      "Youthful", "Fully Developed", "Mature", "Tired"
    ];

    const words = text.split(/\s+/);
    const potentialTerminology = words.filter(word => {
      const upper = word.toUpperCase().replace(/[^A-Z-]/g, "");
      return validTerminology.some(term => term.toUpperCase() === upper);
    });

    if (potentialTerminology.length === 0 && text.length > 100) {
      warnings.push("Analysis may benefit from more structured terminology");
    }

    return {
      valid: true,
      errors,
      warnings,
      completeness: 1.0
    };
  }
}

// ============================================
// RESULT TYPES
// ============================================

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  completeness: number;
}

export interface ValidationReport {
  overallValid: boolean;
  overallCompleteness: number;
  sections: {
    tastingAnalysis?: ValidationResult;
    faultDiagnosis?: ValidationResult;
    pairingAnalysis?: ValidationResult;
    terminology?: ValidationResult;
  };
  summary: {
    totalErrors: number;
    totalWarnings: number;
    criticalIssues: string[];
  };
}

// ============================================
// PIPELINE FUNCTIONS
// ============================================

export class ValidationPipeline {
  /**
   * Complete validation pipeline for wine analysis
   */
  static validateCompleteAnalysis(
    tasting?: TastingAnalysis,
    fault?: FaultDiagnosis,
    pairing?: FoodWinePairing
  ): ValidationReport {
    const report: ValidationReport = {
      overallValid: true,
      overallCompleteness: 0,
      sections: {},
      summary: {
        totalErrors: 0,
        totalWarnings: 0,
        criticalIssues: []
      }
    };

    // Validate tasting analysis
    if (tasting) {
      const tastingResult = WineAnalysisValidator.validateTastingAnalysis(tasting);
      report.sections.tastingAnalysis = tastingResult;
      report.summary.totalErrors += tastingResult.errors.length;
      report.summary.totalWarnings += tastingResult.warnings.length;
      report.overallCompleteness += tastingResult.completeness * 0.6; // 60% weight

      if (!tastingResult.valid) {
        report.overallValid = false;
        report.summary.criticalIssues.push(...tastingResult.errors);
      }
    }

    // Validate fault diagnosis
    if (fault) {
      const faultResult = WineAnalysisValidator.validateFaultDiagnosis(fault);
      report.sections.faultDiagnosis = faultResult;
      report.summary.totalErrors += faultResult.errors.length;
      report.summary.totalWarnings += faultResult.warnings.length;
      report.overallCompleteness += faultResult.completeness * 0.2; // 20% weight

      if (!faultResult.valid) {
        report.overallValid = false;
        report.summary.criticalIssues.push(...faultResult.errors);
      }
    }

    // Validate pairing analysis
    if (pairing) {
      const pairingResult = WineAnalysisValidator.validatePairingAnalysis(pairing);
      report.sections.pairingAnalysis = pairingResult;
      report.summary.totalErrors += pairingResult.errors.length;
      report.summary.totalWarnings += pairingResult.warnings.length;
      report.overallCompleteness += pairingResult.completeness * 0.2; // 20% weight

      if (!pairingResult.valid) {
        report.overallValid = false;
        report.summary.criticalIssues.push(...pairingResult.errors);
      }
    }

    return report;
  }

  /**
   * Generate validation summary message
   */
  static generateSummaryMessage(report: ValidationReport): string {
    const lines: string[] = [];

    lines.push(`## Validation Summary`);
    lines.push(`**Overall Status:** ${report.overallValid ? "✓ PASS" : "✗ FAIL"}`);
    lines.push(`**Overall Completeness:** ${(report.overallCompleteness * 100).toFixed(1)}%`);
    lines.push(`**Total Errors:** ${report.summary.totalErrors}`);
    lines.push(`**Total Warnings:** ${report.summary.totalWarnings}`);

    if (report.summary.criticalIssues.length > 0) {
      lines.push(`\n### Critical Issues:`);
      report.summary.criticalIssues.forEach(issue => {
        lines.push(`- ${issue}`);
      });
    }

    return lines.join("\n");
  }
}
