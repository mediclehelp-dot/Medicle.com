export function validateEmailFormat(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return {
    valid: regex.test(email),
    message: regex.test(email)
      ? ""
      : "Please enter a valid email address."
  };
}

export function validateUsernameFormat(username) {
  const regex = /^[a-zA-Z0-9_]{3,20}$/;

  return {
    valid: regex.test(username),
    message: regex.test(username)
      ? ""
      : "Username must be 3-20 characters and contain only letters, numbers and underscores."
  };
}

export const PASSWORD_RULES = [
  {
    id: "length",
    label: "8+ characters",
    test: password => password.length >= 8,
  },
  {
    id: "uppercase",
    label: "Uppercase letter",
    test: password => /[A-Z]/.test(password),
  },
  {
    id: "lowercase",
    label: "Lowercase letter",
    test: password => /[a-z]/.test(password),
  },
  {
    id: "number",
    label: "Number",
    test: password => /\d/.test(password),
  },
  {
    id: "special",
    label: "Special character",
    test: password => /[^A-Za-z0-9]/.test(password),
  },
];

export function getPasswordStrength(password) {
  const score = PASSWORD_RULES.filter(rule => rule.test(password)).length;

  let label = "Very Weak";

  if (score >= 5) label = "Very Strong";
  else if (score === 4) label = "Strong";
  else if (score === 3) label = "Medium";
  else if (score === 2) label = "Weak";

  return {
    score,
    total: PASSWORD_RULES.length,
    label,
  };
}

export function isPasswordValid(password) {
  return PASSWORD_RULES.every(rule => rule.test(password));
}