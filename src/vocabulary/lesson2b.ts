// Approved family vocabulary. Shared by the lesson and its dictionary view.
export const familyPairs = [
 [['man','мужчина','The man works at a bank.'],['woman','женщина','The woman works at a hospital.']],
 [['boy','мальчик','The boy goes to school by bike.'],['girl','девочка','The girl likes literature.']],
 [['father','папа','My father goes to work by car.'],['mother','мама','My mother usually drinks tea.']],
 [['grandfather','дедушка','My grandfather likes reading.'],['grandmother','бабушка','My grandmother lives in a small town.']],
 [['brother','брат','My brother plays football after school.'],['sister','сестра','My sister likes painting.']],
 [['uncle','дядя','My uncle works at a museum.'],['aunt','тётя','My aunt is a teacher.']],
 [['husband','муж',"Anna’s husband is a doctor."],['wife','жена',"Daniel’s wife works at a school."]],
 [['son','сын','Their son is ten years old.'],['daughter','дочь','Their daughter goes to school by bus.']],
] as const;
export const familyGroups = [
 ['father + mother','parents','родители','My parents work at a hospital.'],
 ['grandfather + grandmother','grandparents','бабушка и дедушка','My grandparents live in London.'],
 ['son + daughter','children','дети','The children go to school.'],
] as const;
export const otherFamilyWords = [
 ['family','семья','I spend time with my family.'],
 ['baby','младенец','The baby is in the bedroom.'],
 ['child','ребёнок','The child is seven years old.'],
 ['person','человек','This person is very friendly.'],
 ['people','люди','These people work at a bank.'],
 ['friend','друг','My friend likes football.'],
 ['cousin','двоюродный брат или двоюродная сестра','My cousin lives in London.'],
 ['relatives','родственники','My relatives live in different cities.'],
 ['married','состоящий в браке','Anna and Daniel are married.'],
 ['only child','единственный ребёнок в семье','Emma is an only child.'],
 ['to spend time together','проводить время вместе','We spend time together on Sundays.'],
] as const;
export const lesson2bTerms:readonly (readonly [string,string,string])[]=[...familyPairs.flatMap(pair=>[...pair] as (readonly [string,string,string])[]),...familyGroups.map(([,word,translation,example])=>[word,translation,example] as const),...otherFamilyWords];
