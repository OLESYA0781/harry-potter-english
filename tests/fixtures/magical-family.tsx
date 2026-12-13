// Development-only viewer fixture using the original approved Task 5 illustration.
import {createRoot} from 'react-dom/client';
import MagicalFamily from '../../src/lessons/homeworkFive/MagicalFamily';
import '../../src/style.css';
import '../../src/lessons/family/family.css';
import '../../src/lessons/homeworkFive/homeworkFive.css';
createRoot(document.getElementById('root')!).render(<main className="hw5-course"><MagicalFamily src="/art/homework-lesson-5/magical-family.png"/></main>);
