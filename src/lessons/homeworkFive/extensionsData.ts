export const riddles=[
 "My mother's brother is my ___.",
 "My father's mother is my ___.",
 "My aunt's daughter is my ___.",
 "My mother and father are married. My mother's husband is my ___.",
 'My parents have two children: me and a boy. The boy is my ___.',
 "My father's sister is my ___.",
 "My father's father is my ___.",
 "My uncle's son is my ___.",
 "My sister and I are our parents' ___.",
 "I don't have brothers or sisters. I am an ___.",
] as const;
export const possessiveWords=['my','your','his','her','its','our','their'] as const;
export const blogParagraphs=[
 "Hi! I'm Olivia. I live in London with {{1}} family.",
 'My father is a doctor. {{2}} hospital is near our house. My mother is a teacher. {{3}} favourite subject is literature.',
 'I have two brothers. {{4}} names are Jack and Thomas. Jack is fifteen, and {{5}} favourite sport is football. Thomas is nine. He has a cat. {{6}} name is Snow.',
 'My brothers and I like spending time together. {{7}} grandparents live in a small town. We sometimes go to {{8}} house on Sundays.',
 'My aunt is an artist. {{9}} husband works at a museum. They have two children, and I often play with {{10}} children after school.',
 'What about you? Where do {{11}} grandparents live? Do you spend time with {{12}} family at weekends?',
] as const;
export const chatOpening=[
 "Hi, Vika! How are you? Do you want to know more about my family?",
 "Yes! What is your sister's favourite subject?",
 'Her favourite subject is literature.',
] as const;
export const emmaReplies=[
 'My uncle works at a museum.',
 'My cousin Anna goes to school by tram.',
 "No, my brother doesn't have a laptop.",
 'My grandparents live in London.',
 "My father's favourite drink is tea.",
 'Yes, my cousin is a student.',
 "My aunt's husband is thirty-five years old.",
 "My aunt and uncle's children usually play in the park after school.",
 "My sister's notebook is in her bag.",
 "No, my grandparents don't have a swimming pool.",
] as const;
export const chatClosing='It was nice talking to you, Vika! See you soon!';
export const extensionFields=[...riddles.map((_,i)=>`riddles/${i+1}`),...Array.from({length:12},(_,i)=>`blog/${i+1}`),...emmaReplies.map((_,i)=>`chat/${i+1}`)];
