// Input Validation Utility
// Validates user input on the frontend before sending to backend

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export interface TaskInput {
  title: string;
  description?: string;
  status?: string;
  priority?: string;
}

/**
 * Validates task input fields
 */
export const validateTask = (task: TaskInput): ValidationResult => {
  const errors: string[] = [];

  // Title validation
  if (!task.title || task.title.trim().length === 0) {
    errors.push('Title is required');
  } else if (task.title.length > 100) {
    errors.push('Title must be less than 100 characters');
  } else if (task.title.length < 3) {
    errors.push('Title must be at least 3 characters');
  }

  // Check for potentially malicious content in title
  if (containsScriptTags(task.title)) {
    errors.push('Title contains invalid characters');
  }

  // Description validation (optional field)
  if (task.description) {
    if (task.description.length > 500) {
      errors.push('Description must be less than 500 characters');
    }
    if (containsScriptTags(task.description)) {
      errors.push('Description contains invalid characters');
    }
  }

  // Status validation
  if (task.status && !['TODO', 'IN_PROGRESS', 'COMPLETED'].includes(task.status)) {
    errors.push('Invalid status value');
  }

  // Priority validation
  if (task.priority && !['LOW', 'MEDIUM', 'HIGH'].includes(task.priority)) {
    errors.push('Invalid priority value');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

/**
 * Sanitizes string input by removing dangerous characters
 */
export const sanitizeInput = (input: string): string => {
  if (!input) return '';
  
  // Remove script tags and other dangerous HTML
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .trim();
};

/**
 * Checks if input contains script tags or malicious code
 */
const containsScriptTags = (input: string): boolean => {
  const dangerousPatterns = [
    /<script/i,
    /<iframe/i,
    /javascript:/i,
    /on\w+\s*=/i,
    /<object/i,
    /<embed/i,
  ];

  return dangerousPatterns.some(pattern => pattern.test(input));
};

/**
 * Validates email format
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Escapes HTML special characters to prevent XSS
 */
export const escapeHtml = (text: string): string => {
  const map: { [key: string]: string } = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, m => map[m]);
};

/**
 * Validates that a number is within a specific range
 */
export const validateNumberRange = (
  value: number,
  min: number,
  max: number
): ValidationResult => {
  const errors: string[] = [];

  if (isNaN(value)) {
    errors.push('Value must be a number');
  } else if (value < min) {
    errors.push(`Value must be at least ${min}`);
  } else if (value > max) {
    errors.push(`Value must be at most ${max}`);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

/**
 * General string length validation
 */
export const validateStringLength = (
  value: string,
  minLength: number,
  maxLength: number,
  fieldName: string = 'Field'
): ValidationResult => {
  const errors: string[] = [];

  if (!value || value.trim().length === 0) {
    errors.push(`${fieldName} is required`);
  } else if (value.length < minLength) {
    errors.push(`${fieldName} must be at least ${minLength} characters`);
  } else if (value.length > maxLength) {
    errors.push(`${fieldName} must be less than ${maxLength} characters`);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};