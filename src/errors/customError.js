export const exceptions = [
  'MethodNotAllowed',
  'PermissionError',
  'ValidationError',
  'Unauthorized',
  'UnprocessableEntity',
  'NotFound',
];

export class CustomError extends Error {
  constructor(message, name) {
    super(message);
    if (name) this.name = name;
  }
}

export class DataNotFound extends CustomError {
  constructor(message) {
    super(message, 'NotFound');
  }
}

export class PermissionError extends CustomError {
  constructor(message) {
    super(message, 'PermissionError');
  }
}

export class ValidationError extends CustomError {
  constructor(message) {
    super(message, 'ValidationError');
  }
} 