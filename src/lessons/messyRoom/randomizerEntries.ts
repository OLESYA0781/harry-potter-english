import {dictionary} from '../../vocabulary/model';
const ids=["train","boat","underground","job-doctor","job-farmer","job-pilot","lesson-2b/grandparents","lesson-2b/sister","lesson-3/objects/9","lesson-3/objects/12","lesson-3/objects/18","to-write-a-letter","to-paint","to-sleep","to-clean-my-room"];
export const randomizerEntries=ids.map(id=>dictionary.find(entry=>entry.id===id)!);
