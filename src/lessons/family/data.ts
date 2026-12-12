export const blocks = [
 ['warmup','Whose bag is it?'],['vocabulary','Family and People'],['plurals','Irregular Plurals'],['possessive','Possessive ’s'],['detective','The Mystery Family Album'],['pronunciation','Syllables and Word Stress'],['adjectives','Possessive Adjectives'],['challenge','Grammar Challenge'],['listening','An International Family'],['missing','Missing Information'],['interview','Family Interview'],
] as const;
export type BlockId=typeof blocks[number][0];
// Content-word substitutions are documented in docs/LESSON_2B.md. No new warm-up vocabulary.
export const characters = [
 {name:'Emma',age:13,cell:0,text:'I usually go to school by bus. I enjoy literature. I don’t drink tea. I don’t have a laptop. I have books, a bottle of water and my bank card in my bag.'},
 {name:'Oliver',age:12,cell:1,text:'I go to school by bike. I enjoy books. After school, I sometimes go to the park. I don’t have a laptop or a bank card.'},
 {name:'Alice',age:14,cell:2,text:'I enjoy literature. I sometimes paint after school. I have my laptop and my notebook in my bag. I drink a cup of tea every morning.'},
 {name:'Daniel',age:15,cell:3,text:'I go to school by tram. I enjoy books. I have my laptop, my phone and a bottle of water in my bag.'},
] as const;
export const bags=[
 {id:'a',label:'Bag A',items:['A laptop','A phone','A bottle of water','A book']},
 {id:'b',label:'Bag B',items:['A book','An umbrella','A bottle of water','A purse']},
 {id:'c',label:'Bag C',items:['A laptop','A notebook','Two pens','A cup of tea']},
 {id:'d',label:'Bag D',items:['Two books','A bottle of water','A bank card','A notebook']},
] as const;
export const pluralSentences=[
 'The woman works at a hospital.','The man has a new car.','The child goes to school by bus.','The person is very friendly.','The baby is in the bedroom.','The girl doesn’t like milk.','Does the boy play football after school?','Is the child tired?','The woman usually drinks tea in the morning.','Does the man work at a museum?',
] as const;
export const pluralMistakes=[
 'The childrens are at school.','The women works at a bank.','The men are very tired.','These peoples are my friends.','The children has new schoolbags.','Do the women work at a hospital?','The babys are in the bedroom.','The people doesn’t speak English.',
] as const;
export const phrasePrompts=['the laptop / my brother','the house / my grandparents','the favourite subject / Anna','the toys / the children','the car / my uncle','the bedroom / my sisters','the job / Daniel','the school / my cousin'] as const;
// Each slot corresponds to ONE apostrophe-s, never a whole sentence containing two.
export const possessiveChoices=[
 ['Emma',' favourite subject is literature.'],['My brother',' at the cinema.'],['Daniel',' wife works at a hospital.'],['Sophie',' very friendly.'],['My sister',' bag is on the floor.'],['Oliver',' nine years old.'],['Anna',' daughter',' at school.'],['Tom',' father',' a police officer.'],
] as const;
export const possessiveMistakes=['My brother room is small.','Emmas mother works at a bank.','My parents’ house is beautiful.','The childrens’ toys are on the floor.','What is your sister favourite subject?','Where is Daniel’s laptop?','My grandparents’s house has a swimming pool.','Does Tom’s father work at a hospital?'] as const;
export const familyMembers=[
 {name:'Robert',age:62,cell:0},{name:'Helen',age:60,cell:1},{name:'Daniel',age:38,cell:2},{name:'Anna',age:36,cell:3},{name:'Sophie',age:34,cell:4},{name:'James',age:35,cell:5},{name:'Emma',age:13,cell:6},{name:'Oliver',age:9,cell:7},{name:'Lily',age:7,cell:8},
] as const;
export const detectiveQuestions=['Who is Emma’s brother?','Who are Daniel’s parents?','Who is Sophie’s husband?','How many children do Robert and Helen have?','Who is Lily’s grandmother?','Is Oliver Lily’s brother?','Who is Emma’s cousin?','How old are Emma’s grandparents?'] as const;
export const speakers=['My husband is thirty-eight years old.','My sister is thirteen.','Our daughter is seven.','My brother has two children.',"My parents are Daniel and Anna. I’m nine.",'Our grandparents are Robert and Helen. We are brother and sister.'] as const;
export const stressWords=[
 ['father',['fa','ther'],1],['son',['son'],1],['grandmother',['grand','mo','ther'],1],['wife',['wife'],1],['daughter',['daugh','ter'],1],['hospital',['hos','pi','tal'],1],['friend',['friend'],1],['children',['chil','dren'],1],['family',['fa','mi','ly'],1],['teacher',['teach','er'],1],['man',['man'],1],['computer',['com','pu','ter'],2],['sister',['sis','ter'],1],['cousin',['cou','sin'],1],['parents',['par','ents'],1],
] as const;
export const personalForms=[['I','my','мой'],['you','your','твой, ваш'],['he','his','его'],['she','her','её'],['it','its','его, её'],['we','our','наш'],['they','their','их']] as const;
export const adjectiveExamples=[['I','have a brother.','My','brother is ten.'],['She','has a laptop.','Her','laptop is new.'],['He','works at a hospital.','His','job is interesting.'],['We','live in London.','Our','house is small.'],['They','have two children.','Their','children go to school.'],['It','is a cat.','Its','name is Max.']] as const;
export const contrasts=[['you’re','You’re very friendly.','your','Your family is very friendly.'],['he’s','He’s a teacher.','his','His sister is a teacher.'],['she’s','She’s at school.','her','Her brother is at school.'],['it’s','It’s a dog.','its','Its name is Max.'],['they’re','They’re from London.','their','Their parents are from London.']] as const;
export const challengeSentences=['She brother works at a hospital.','Their parents are from Germany.','We teacher is very friendly.',"His sister don’t like coffee.",'Where does your father work?','They are children are at school.','My mother usually go to work by bus.','What is she favourite subject?',"It’s a dog. Its name is Max.",'Are you brother a student?','Does her uncle works at a bank?','Our grandparents live in a small town.'] as const;
export const firstListening=['Where is Mark from?','Where does Mark live now?','Is Mark’s family international?'] as const;
export const listeningPeople=['Mia','Jessica','Justin','Emma','David'] as const;
export const listeningColumns=['Age','Country of residence','Job or studies','Family relationship to Mark'] as const;
export const listeningStatements=['Mark is Italian.','Mia is eight years old.','Jessica and her husband have a restaurant.','Justin is a doctor.','Emma is a university student.','David and his family live in France.','Mark’s parents live in New York.','Mariana and David have two children.'] as const;
export const listeningQuestions=['What does Jessica do?','Where do Jessica’s children live?','What does Justin do?','Where is Mariana from?','Why is Mark’s family international?'] as const;
export const missingPeople=[
 {name:'Alice',shown:[['Country','England'],['Brother','Tom']],hidden:[['Age','12'],['Favourite subject','English']]},
 {name:'Michael',shown:[['Age','42'],['Wife','Sarah']],hidden:[['Job','Chef'],['Transport','Car']]},
 {name:'Tom',shown:[['Age','15'],['Sister','Alice']],hidden:[['Hobby','Football'],['Favourite food','Pizza']]},
] as const;
export const interviewTopics=['Name','Age','Country and city','Job','Family','Hobbies','Daily routine','Weekends'] as const;
