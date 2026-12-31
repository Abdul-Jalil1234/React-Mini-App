require('@testing-library/jest-dom');

// React Router needs TextEncoder, which jsdom does not provide.
const { TextEncoder, TextDecoder } = require('node:util');

Object.assign(global, { TextEncoder, TextDecoder });

beforeEach(() => window.localStorage.clear());
