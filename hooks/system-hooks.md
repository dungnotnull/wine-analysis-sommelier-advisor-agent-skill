# Wine Analysis Skill - System Hooks

**Production-grade hook system for lifecycle management, state synchronization, event emission, and error handling in the wine analysis skill.**

---

## Hook Architecture Overview

The hook system provides modular, extensible event handling throughout the wine analysis lifecycle:

### Hook Types

1. **Lifecycle Hooks** - Manage analysis state transitions
2. **Validation Hooks** - Ensure data integrity and compliance
3. **Context Hooks** - Load and manage reference materials
4. **Error Hooks** - Handle errors with graceful fallbacks
5. **Logging Hooks** - Structured logging for monitoring and debugging
6. **Emission Hooks** - Emit events for external systems

---

## 1. Lifecycle Hooks

### preAnalysis

**Trigger:** Before any wine analysis begins

**Purpose:** Validate input, load context, set up analysis state

**Parameters:**
```typescript
interface PreAnalysisParams {
  analysisType: "tasting" | "pairing" | "fault" | "service";
  input?: any;
  context?: WineAnalysisContext;
}
```

**Actions:**
- Validate input format and completeness
- Load relevant reference materials
- Initialize analysis state
- Check system readiness

**Example implementation:**
```typescript
async function preAnalysisHook(params: PreAnalysisParams): Promise<HookResult> {
  // 1. Validate input
  const validation = validateInput(params.input);
  if (!validation.valid) {
    return { success: false, errors: validation.errors };
  }

  // 2. Load context
  const context = await loadAnalysisContext(params.analysisType);
  if (!context) {
    return { success: false, errors: ["Failed to load analysis context"] };
  }

  // 3. Initialize state
  const state = initializeAnalysisState(params.analysisType, context);

  return { success: true, state, context };
}
```

### postAnalysis

**Trigger:** After wine analysis completes

**Purpose:** Validate output, ensure quality, cleanup state

**Parameters:**
```typescript
interface PostAnalysisParams {
  analysisType: "tasting" | "pairing" | "fault" | "service";
  result: any;
  state: AnalysisState;
}
```

**Actions:**
- Validate output structure and completeness
- Perform quality checks
- Update state
- Emit completion events

**Example implementation:**
```typescript
async function postAnalysisHook(params: PostAnalysisParams): Promise<HookResult> {
  // 1. Validate output
  const validation = validateOutput(params.result, params.analysisType);
  if (!validation.valid) {
    logWarning("Output validation failed", validation.warnings);
  }

  // 2. Quality checks
  const qualityCheck = performQualityCheck(params.result);
  if (!qualityCheck.passed) {
    return { success: false, errors: qualityCheck.issues };
  }

  // 3. Emit completion event
  await emitEvent("analysis_completed", {
    type: params.analysisType,
    quality: qualityCheck.score,
    completeness: validation.completeness
  });

  return { success: true, result: params.result };
}
```

### onPhaseChange

**Trigger:** When analysis phase changes (e.g., appearance → nose)

**Purpose:** Emit phase transition events, track progress

**Parameters:**
```typescript
interface PhaseChangeParams {
  fromPhase: string;
  toPhase: string;
  analysisState: AnalysisState;
}
```

**Actions:**
- Emit phase transition event
- Update progress tracking
- Validate phase prerequisites

---

## 2. Validation Hooks

### preValidation

**Trigger:** Before any validation operation

**Purpose:** Prepare validation context, check validation requirements

**Parameters:**
```typescript
interface PreValidationParams {
  validationType: "structure" | "terminology" | "completeness" | "guardrails";
  target: any;
}
```

**Actions:**
- Load validation rules
- Initialize validation context
- Check validator availability

### postValidation

**Trigger:** After validation completes

**Purpose:** Process validation results, trigger remediation if needed

**Parameters:**
```typescript
interface PostValidationParams {
  validationType: string;
  result: ValidationResult;
  target: any;
}
```

**Actions:**
- Log validation results
- Trigger remediation for failed validations
- Emit validation events
- Update validation metrics

**Example implementation:**
```typescript
async function postValidationHook(params: PostValidationParams): Promise<HookResult> {
  // 1. Log results
  if (!params.result.valid) {
    logError("Validation failed", {
      type: params.validationType,
      errors: params.result.errors
    });
  }

  // 2. Emit validation event
  await emitEvent("validation_completed", {
    type: params.validationType,
    valid: params.result.valid,
    completeness: params.result.completeness,
    errorCount: params.result.errors.length
  });

  // 3. Trigger remediation if needed
  if (!params.result.valid && needsRemediation(params.validationType)) {
    const remediation = await triggerRemediation(params.validationType, params.target);
    return { success: true, remediation };
  }

  return { success: true, result: params.result };
}
```

---

## 3. Context Hooks

### loadReferences

**Trigger:** When reference materials are needed

**Purpose:** Load reference files dynamically based on analysis type

**Parameters:**
```typescript
interface LoadReferencesParams {
  analysisType: string;
  requiredReferences: string[];
}
```

**Actions:**
- Identify required reference files
- Load reference content
- Validate reference availability
- Cache loaded references

**Example implementation:**
```typescript
async function loadReferencesHook(params: LoadReferencesParams): Promise<HookResult> {
  const references: Record<string, any> = {};

  for (const ref of params.requiredReferences) {
    const content = await loadReferenceFile(ref);
    if (!content) {
      return { success: false, errors: [`Failed to load reference: ${ref}`] };
    }
    references[ref] = content;
  }

  return { success: true, references };
}
```

### preContextLoad

**Trigger:** Before loading analysis context

**Purpose:** Prepare context loading, check dependencies

**Parameters:**
```typescript
interface PreContextLoadParams {
  analysisType: string;
  contextRequirements: string[];
}
```

**Actions:**
- Verify context requirements
- Check cache availability
- Initialize context loader

---

## 4. Error Hooks

### onError

**Trigger:** When an error occurs during analysis

**Purpose:** Handle errors gracefully with fallback strategies

**Parameters:**
```typescript
interface OnErrorParams {
  error: Error;
  analysisType: string;
  state?: AnalysisState;
  context?: any;
}
```

**Actions:**
- Log error details
- Determine error severity
- Apply fallback strategy
- Emit error event

**Fallback strategies:**
1. **Conservative assessment** - When uncertain, make conservative conclusions
2. **Uncertainty admission** - Explicitly state what cannot be determined
3. **Partial result** - Return completed phases, indicate where stopped
4. **Retry with alternative** - Attempt alternative approach

**Example implementation:**
```typescript
async function onErrorHook(params: OnErrorParams): Promise<HookResult> {
  // 1. Log error
  logError("Analysis error", {
    type: params.analysisType,
    message: params.error.message,
    stack: params.error.stack
  });

  // 2. Determine severity
  const severity = assessErrorSeverity(params.error);

  // 3. Apply fallback
  const fallback = determineFallbackStrategy(params.analysisType, severity);

  // 4. Emit error event
  await emitEvent("analysis_error", {
    type: params.analysisType,
    severity: severity,
    fallback: fallback.type,
    message: params.error.message
  });

  // 5. Execute fallback
  const result = await executeFallback(fallback, params);

  return { success: true, result, fallback_applied: fallback.type };
}
```

### onValidationFailure

**Trigger:** When validation fails

**Purpose:** Handle validation failures with specific remediation

**Parameters:**
```typescript
interface OnValidationFailureParams {
  validationType: string;
  result: ValidationResult;
  target: any;
}
```

**Actions:**
- Identify specific failure causes
- Suggest corrections
- Attempt auto-remediation where safe
- Return detailed failure report

---

## 5. Logging Hooks

### onLog

**Trigger:** When logging event occurs

**Purpose:** Format and route log messages appropriately

**Parameters:**
```typescript
interface OnLogParams {
  level: "INFO" | "WARNING" | "ERROR";
  category: string;
  message: string;
  metadata?: any;
}
```

**Actions:**
- Format log message
- Route to appropriate output
- Apply log level filtering
- Update metrics

**Example implementation:**
```typescript
async function onLogHook(params: OnLogParams): Promise<HookResult> {
  const logEntry = {
    timestamp: new Date().toISOString(),
    level: params.level,
    category: params.category,
    message: params.message,
    metadata: params.metadata
  };

  // Route to output
  switch (params.level) {
    case "ERROR":
      routeToErrorLog(logEntry);
      break;
    case "WARNING":
      routeToWarningLog(logEntry);
      break;
    case "INFO":
    default:
      routeToInfoLog(logEntry);
  }

  // Update metrics
  updateLoggingMetrics(params.level, params.category);

  return { success: true, logged: true };
}
```

---

## 6. Emission Hooks

### onEmit

**Trigger:** When event is emitted

**Purpose:** Route events to appropriate handlers

**Parameters:**
```typescript
interface OnEmitParams {
  eventType: string;
  payload: any;
  timestamp: Date;
}
```

**Actions:**
- Validate event structure
- Route to registered handlers
- Update event metrics
- Handle emission failures

**Example implementation:**
```typescript
async function onEmitHook(params: OnEmitParams): Promise<HookResult> {
  // 1. Validate event
  if (!isValidEvent(params.eventType, params.payload)) {
    return { success: false, errors: ["Invalid event structure"] };
  }

  // 2. Route to handlers
  const handlers = getEventHandlers(params.eventType);
  const results: any[] = [];

  for (const handler of handlers) {
    try {
      const result = await handler(params.payload);
      results.push({ handler: handler.name, success: true, result });
    } catch (error) {
      results.push({ handler: handler.name, success: false, error });
    }
  }

  // 3. Update metrics
  updateEventMetrics(params.eventType, results);

  return { success: true, handler_results: results };
}
```

---

## Hook Registration System

### Registering Hooks

```typescript
interface HookRegistration {
  hookType: string;
  handler: Function;
  priority?: number; // Higher = earlier execution
  condition?: (params: any) => boolean; // Conditional execution
}

// Register hook
function registerHook(registration: HookRegistration): void {
  const { hookType, handler, priority = 0, condition } = registration;

  if (!hooks[hookType]) {
    hooks[hookType] = [];
  }

  hooks[hookType].push({
    handler,
    priority,
    condition,
    registered: new Date()
  });

  // Sort by priority
  hooks[hookType].sort((a, b) => b.priority - a.priority);
}
```

### Example Hook Registrations

```typescript
// Lifecycle hooks
registerHook({
  hookType: "preAnalysis",
  handler: preAnalysisHook,
  priority: 10
});

registerHook({
  hookType: "postAnalysis",
  handler: postAnalysisHook,
  priority: 10
});

// Validation hooks
registerHook({
  hookType: "postValidation",
  handler: postValidationHook,
  priority: 5
});

// Error hooks
registerHook({
  hookType: "onError",
  handler: onErrorHook,
  priority: 100  // High priority for error handling
});
```

---

## Hook Execution Flow

### Standard Analysis Flow

```
1. preAnalysis
   ├── Input validation
   ├── Context loading
   └── State initialization

2. Analysis execution
   ├── onPhaseChange (each phase transition)
   ├── onValidation (intermediate validations)
   └── onLog (progress logging)

3. postAnalysis
   ├── Output validation
   ├── Quality checks
   └── Completion emission
```

### Error Flow

```
1. onError triggered
   ├── Error logged
   ├── Severity assessed
   ├── Fallback strategy applied
   └── Error event emitted

2. Recovery attempted
   ├── Fallback executed
   ├── Partial results returned
   └── State updated
```

---

## Configuration

Hooks can be configured via `config/skill-config.json`:

```json
{
  "hooks": {
    "preAnalysis": {
      "enabled": true,
      "validation": true,
      "contextLoad": true
    },
    "postAnalysis": {
      "enabled": true,
      "qualityCheck": true,
      "structureValidation": true
    },
    "onError": {
      "enabled": true,
      "fallback": "conservative_assessment",
      "escalation": "uncertainty_admission"
    }
  }
}
```

---

## Monitoring and Metrics

### Hook Execution Metrics

Track:
- Hook execution frequency
- Hook execution duration
- Hook success/failure rates
- Average hook latency

### Event Metrics

Track:
- Event types emitted
- Event frequency
- Handler execution success rates
- Event routing failures

---

## Error Handling in Hooks

Each hook should implement robust error handling:

1. **Try-catch wrapper** for all hook functions
2. **Graceful degradation** when hooks fail
3. **Logging** of all hook errors
4. **Fallback strategies** for critical hooks

**Example pattern:**

```typescript
async function executeHookSafely(
  hookType: string,
  params: any
): Promise<HookResult> {
  try {
    const hooks = getRegisteredHooks(hookType);
    const results: any[] = [];

    for (const hook of hooks) {
      // Check condition if present
      if (hook.condition && !hook.condition(params)) {
        continue;
      }

      try {
        const result = await hook.handler(params);
        results.push({ hook: hook.handler.name, success: true, result });
      } catch (error) {
        logError(`Hook execution failed: ${hook.handler.name}`, error);
        results.push({ hook: hook.handler.name, success: false, error });
      }
    }

    return { success: true, hook_results: results };
  } catch (error) {
    logError(`Hook system error: ${hookType}`, error);
    return { success: false, errors: [error.message] };
  }
}
```

---

## Testing Hooks

Each hook should have:

1. **Unit tests** - Test hook logic in isolation
2. **Integration tests** - Test hook within flow
3. **Error tests** - Test error handling
4. **Performance tests** - Test hook execution time

---

## Security Considerations

1. **Input validation** in all hooks
2. **Output sanitization** before logging
3. **Permission checks** for sensitive operations
4. **Rate limiting** for frequently triggered hooks
5. **Audit logging** for security-relevant events

---

## Best Practices

1. **Keep hooks focused** - Single responsibility per hook
2. **Fail gracefully** - Hooks should not crash the system
3. **Log appropriately** - Balance detail vs. noise
4. **Test thoroughly** - Hooks are critical path
5. **Monitor performance** - Hook execution adds latency
6. **Version compatibility** - Document hook API versions
7. **Documentation** - Keep hook documentation current
8. **Error recovery** - Implement robust error recovery
