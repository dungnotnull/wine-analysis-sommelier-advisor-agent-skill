#!/usr/bin/env python3
"""
Wine Analysis Helper Scripts
Utility scripts for wine analysis calculations and estimations
"""

def estimate_alcohol_from_brix(brix: float, efficiency: float = 0.47) -> dict:
    """
    Estimate alcohol content from Brix reading

    Args:
        brix: Sugar content in degrees Brix
        efficiency: Fermentation efficiency (default 0.47 g ethanol/g sugar)

    Returns:
        Dictionary with estimated ABV and confidence
    """
    # Theoretical maximum: 1° Brix ≈ 0.511% ABV
    # Practical efficiency: ~0.47 (due to yeast biomass, glycerol production)

    estimated_abv = brix * efficiency

    # Confidence assessment
    confidence = "moderate"
    if 18 <= brix <= 28:
        confidence = "high"
    elif brix < 18 or brix > 28:
        confidence = "low"

    return {
        "estimated_abv": round(estimated_abv, 1),
        "confidence": confidence,
        "input_brix": brix,
        "method": "sugar_conversion",
        "note": "Estimate only; actual ABV depends on fermentation conditions"
    }


def calculate_serving_quantities(guest_count: int, duration_hours: float = 2.0,
                                glass_size_ml: int = 150) -> dict:
    """
    Calculate wine quantities for service

    Args:
        guest_count: Number of guests
        duration_hours: Duration of service in hours
        glass_size_ml: Standard pour size in milliliters

    Returns:
        Dictionary with bottle quantities and service details
    """
    # Standard calculations
    glasses_per_bottle = 750 / glass_size_ml
    glasses_per_guest = 1.5 + (duration_hours * 0.5)  # Base consumption + duration factor
    total_glasses_needed = guest_count * glasses_per_guest
    bottles_needed = total_glasses_needed / glasses_per_bottle

    # Round up to whole bottles, add buffer
    bottles_with_buffer = int(bottles_needed) + (1 if bottles_needed % 1 > 0 else 0)
    buffer_bottles = max(1, int(bottles_needed * 0.1))  # 10% buffer

    return {
        "guest_count": guest_count,
        "duration_hours": duration_hours,
        "glass_size_ml": glass_size_ml,
        "glasses_per_bottle": round(glasses_per_bottle, 1),
        "estimated_glasses_per_guest": round(glasses_per_guest, 1),
        "total_glasses_needed": int(total_glasses_needed),
        "bottles_needed": round(bottles_needed, 1),
        "bottles_with_buffer": bottles_with_buffer + buffer_bottles,
        "buffer_bottles": buffer_bottles,
        "recommendation": f"Order {bottles_with_buffer + buffer_bottles} bottles for {guest_count} guests"
    }


def estimate_drinking_window(wine_type: str, storage_temp_c: float = 13.0,
                           bottle_age_years: int = 0) -> dict:
    """
    Estimate optimal drinking window based on wine characteristics

    Args:
        wine_type: Type of wine (red, white, sparkling, fortified)
        storage_temp_c: Storage temperature in Celsius
        bottle_age_years: Current age of bottle

    Returns:
        Dictionary with drinking window estimate and reasoning
    """
    # Base windows by type
    base_windows = {
        "light_white": {"min": 0, "max": 3},
        "full_white": {"min": 2, "max": 8},
        "light_red": {"min": 2, "max": 6},
        "medium_red": {"min": 3, "max": 12},
        "full_red": {"min": 5, "max": 20},
        "sparkling": {"min": 0, "max": 5},
        "fortified": {"min": 0, "max": 50}  # Varies widely
    }

    # Storage temperature adjustment
    temp_adjustment = 0
    if storage_temp_c < 10:
        temp_adjustment = 2  # Slower aging
    elif storage_temp_c > 18:
        temp_adjustment = -2  # Faster aging

    window = base_windows.get(wine_type, {"min": 0, "max": 5})

    return {
        "wine_type": wine_type,
        "current_age_years": bottle_age_years,
        "drinking_window": {
            "start_years": max(0, window["min"]),
            "peak_years": (window["min"] + window["max"]) / 2,
            "end_years": window["max"]
        },
        "readiness_assessment": assess_readiness(bottle_age_years, window["min"], window["max"]),
        "storage_conditions": {
            "temperature_c": storage_temp_c,
            "adjustment_years": temp_adjustment,
            "note": "Temperature affects aging rate"
        }
    }


def assess_readiness(age: int, window_start: int, window_end: int) -> dict:
    """
    Assess wine readiness based on age and drinking window
    """
    if age < window_start:
        return {
            "status": "Needs time",
            "reasoning": f"Wine is {age} years old, typically needs {window_start}+ years to develop"
        }
    elif window_start <= age <= (window_start + window_end) / 2:
        return {
            "status": "Approaching peak",
            "reasoning": f"Wine at {age} years is approaching peak drinking window"
        }
    elif age <= window_end:
        return {
            "status": "Drink now",
            "reasoning": f"Wine at {age} years is within optimal drinking window"
        }
    else:
        return {
            "status": "Past peak",
            "reasoning": f"Wine at {age} years may be past peak; drink soon"
        }


def suggest_serving_temperature(wine_type: str, style: str = "standard") -> dict:
    """
    Suggest optimal serving temperature

    Args:
        wine_type: Type of wine
        style: Style modifier (light, standard, full)

    Returns:
        Dictionary with temperature range and reasoning
    """
    temp_ranges = {
        "sparkling": {"light": (6, 8), "standard": (8, 10)},
        "white": {"light": (8, 10), "standard": (10, 12), "full": (10, 12)},
        "red": {"light": (14, 16), "standard": (16, 18), "full": (16, 18)},
        "fortified": {"light": (7, 9), "standard": (12, 14), "full": (16, 18)},
        "sweet": {"light": (8, 10), "standard": (10, 12)}
    }

    if wine_type not in temp_ranges or style not in temp_ranges[wine_type]:
        return {"error": "Unknown wine type or style"}

    min_temp, max_temp = temp_ranges[wine_type][style]

    return {
        "wine_type": wine_type,
        "style": style,
        "temperature_range_celsius": (min_temp, max_temp),
        "temperature_range_fahrenheit": (round(min_temp * 9/5 + 32), round(max_temp * 9/5 + 32)),
        "reasoning": f"{style.capitalize()} {wine_type} benefits from {min_temp}-{max_temp}°C serving temperature"
    }


def main():
    """Example usage of wine analysis helper functions"""

    print("=== Wine Analysis Helper Scripts ===\n")

    # Example 1: Alcohol estimation
    print("Example 1: Alcohol Estimation")
    brix_reading = 24.5
    result = estimate_alcohol_from_brix(brix_reading)
    print(f"Brix {brix_reading}° → Estimated ABV: {result['estimated_abv']}% ({result['confidence']} confidence)\n")

    # Example 2: Serving quantities
    print("Example 2: Serving Quantities")
    guests = 24
    duration = 3.0
    result = calculate_serving_quantities(guests, duration)
    print(f"Service for {guests} guests over {duration} hours:")
    print(f"  Bottles needed: {result['bottles_with_buffer']} (with {result['buffer_bottles']} bottle buffer)\n")

    # Example 3: Drinking window
    print("Example 3: Drinking Window Estimation")
    wine_type = "medium_red"
    age = 5
    result = estimate_drinking_window(wine_type, bottle_age_years=age)
    print(f"{wine_type.replace('_', ' ').title()}, age {age} years:")
    print(f"  Readiness: {result['readiness_assessment']['status']}")
    print(f"  Reasoning: {result['readiness_assessment']['reasoning']}\n")

    # Example 4: Serving temperature
    print("Example 4: Serving Temperature")
    result = suggest_serving_temperature("red", "full")
    print(f"Full red wine:")
    print(f"  Serve at: {result['temperature_range_celsius'][0]}-{result['temperature_range_celsius'][1]}°C")
    print(f"  Reasoning: {result['reasoning']}\n")


if __name__ == "__main__":
    main()
