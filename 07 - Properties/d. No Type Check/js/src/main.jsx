/*! European Union Public License version 1.2 !*/
/*! Copyright © 2026 Rick Beerendonk          !*/

import { createRoot } from 'react-dom/client';

import Sum from './Sum.jsx';
import './oblicum.css';

const root = createRoot(document.getElementById('root'));
// A text instead of a number: no error, no warning
root.render(<Sum first="2" second={3} />);
