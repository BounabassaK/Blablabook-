// setupTests.ts

import '@testing-library/jest-dom';

// Ajoute TextEncoder pour Jest (nécessaire à react-router)
import { TextEncoder, TextDecoder } from 'util';

Object.assign(global, {
  TextEncoder,
  TextDecoder,
});
