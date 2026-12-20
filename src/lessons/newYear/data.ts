export const presents=[
 {id:1,label:'A new black laptop'},
 {id:2,label:'Small white headphones'},
 {id:3,label:'Two interesting English books'},
 {id:4,label:'A big red umbrella'},
 {id:5,label:'A beautiful purple backpack'},
 {id:6,label:'A new blue bike'},
 {id:7,label:'A big green cup'},
 {id:8,label:'A small pink pencil case'},
 {id:9,label:'An old book about London'},
 {id:10,label:'An expensive black watch'},
 {id:11,label:'A small brown handbag'},
 {id:12,label:'Big black headphones'},
] as const;
export const relatives=[
 {id:'emma-mother',label:"Emma's mother",text:"She is a doctor. She works at a hospital. She usually drinks coffee in the morning. Her favourite colour is green. She doesn't like small cups."},
 {id:'jack-father',label:"Jack's father",text:"He works at a bank. His office is near his house. He doesn't have a car. He usually goes to work on foot, but he likes bikes."},
 {id:'emma-cousin',label:"Emma's cousin",text:"She is thirteen years old. Her favourite subjects are English and literature. She likes reading interesting books. She doesn't like old books."},
 {id:'jack-brother',label:"Jack's brother",text:"He is a student. He likes music and computer games. His favourite colour is black. He doesn't like small headphones."},
 {id:'emma-aunt',label:"Emma's aunt",text:"She is a teacher. She usually goes to work by bus. Her handbag is very old. She likes brown bags, but she doesn't like big bags."},
 {id:'jack-sister',label:"Jack's sister",text:'She is nine years old. Her favourite colour is purple. She has a new pencil case, but her schoolbag is old and small.'},
 {id:'emma-grandfather',label:"Emma's grandfather",text:'He is sixty-five years old. He lives in a small town. He likes history and old books. His favourite city is London.'},
 {id:'jack-uncle',label:"Jack's uncle",text:'He is a digital designer. He works at home. His computer is very old. He likes new black laptops.'},
] as const;
export type RelativeId=typeof relatives[number]['id'];
export const questions=[
 "Whose favourite colour is purple?",
 'Who likes old books?',
 "Where does Emma's mother work?",
 "How does Jack's father go to work?",
 "Does Emma's aunt like big handbags?",
 "What are Emma's cousin's favourite subjects?",
 "Why does Jack's uncle need a new laptop?",
 "How old is Emma's grandfather?",
 'Whose schoolbag is old and small?',
 'Which presents are not for these people?',
] as const;
export const parts=[['shop',"Part 1. New Year's Shop"],['listen','Part 2. Listen, translate and choose'],['explain','Part 3. Explain your choice'],['questions','Part 4. Answer the questions'],['my-present','Part 5. A present for me']] as const;
