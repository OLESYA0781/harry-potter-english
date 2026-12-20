export const blocks=[['warmup',"Warm-up — The Perfect New Year's Present"],['vocabulary','Vocabulary — Competition'],['reading','Reading — BBC Best Home Cook'],['cakes',"Speaking — The Best New Year's Cake"],['video','BBC Video — Best Home Cook'],['grammar','Grammar — Wh-questions'],['people','Speaking — Three People'],['listening','Listening — Three People'],['party',"New Year's Party — Meet the Guests"]] as const;
export type BlockId=typeof blocks[number][0];
export const newWords=[['a baker','пекарь'],['a birthday cake','торт на день рождения'],['a competition','конкурс'],['a judge','судья'],['a presenter','ведущий'],['a manager','менеджер'],['a winner','победитель'],['a prize','приз']] as const;
// Stable, nonidentity permutations of picture positions and word-bank order.
export const pictureOrder=[4,0,6,2,5,1,3] as const;
export const wordOrder=[3,6,1,5,0,4,2] as const;
export const riddles=['This person makes bread and cakes.','This person works on TV.','This person chooses the best cake.','This person is number one in a competition.','This person works in a restaurant and manages people.','You eat this on your birthday.'] as const;
export const readingStatements=['Best Home Cook is a competition.','Five men and five women are in the competition this week.','The programme information has the names of the three winners.'] as const;
export const cakeQuestions=['What colour is Cake A?','Which cake is your favourite?','Which cake is good for a child?','Which cake does your mother like?','Does your family like chocolate cakes?','Which cake is a good present for your friend?','Which cake is the winner? Why?'] as const;
export const participantNames=['Robin','Suzie','Georgia','Oli','Katie','Elisabetta'] as const;
export const participantOptions=['is a model','is fifty-two','is from Bristol','is from Northern Ireland','is a restaurant manager','is thirty-three'] as const;
export const videoSentences=[['This is ','Good','Best',' Home Cook.'],['Our presenter is ','Claudia','Clara',' Winkleman.'],['Suzie is ','33','36','.'],['Oli is ','34','44'," and he's married."],['Elisabetta is from ','Spain','Italy',', but now her home is in London.'],["Sarah’s 42 and has a son. They’re from ",'Manchester','Liverpool','.']] as const;
export const questionWords=[['Who','Кто','Who is your teacher?'],['What','Что, какой','What is your job?'],['Where','Где, куда, откуда','Where do you live?'],['When','Когда','When is your birthday?'],['How','Как','How do you go to school?'],['How old','Сколько лет','How old is your cousin?'],['How many','Сколько','How many children do you have?'],['Why','Почему','Why do you like this cake?'],['Whose','Чей','Whose bag is it?'],['Which','Который, какой из','Which cake do you like?']] as const;
export const comparisons=[['Where','is','your mother','?','Where','does','your mother',' work?'],['What','is','his job','?','What','does','he',' do?'],['Who','is','her friend','?','Who','does','she',' live with?'],['Where','are','their children','?','Where','do','their children',' study?'],['What','is','your favourite drink','?','What','do','you',' usually drink?']] as const;
export const grammarGaps=['is the name of the programme?','is the presenter?','old is Suzie?','old is Oli?','is Elisabetta from?','are Sarah and her son from?'] as const;
export const presenterNotes=["Where / Emma's aunt / work?","How old / Jack's brother?","What / his mother's favourite drink?",'How / their children / go to school?','Where / your grandparents / from?',"What / Emma's cousin / usually / do / at weekends?",'Who / the judge / in the competition?','How many children / her uncle / have?',"When / your sister's birthday?",'Whose / black laptop / it?',"Why / Jack's father / like bikes?",'What / their favourite subjects?'] as const;
export const peopleCards=['Someone in your family','A friend','Someone from school'] as const;
export const peopleCategories=['Name','Age','Country','City','Job','Family','Favourite things','Hobbies'] as const;
export const listeningNames=['Judi','Dennis','Kenji'] as const;
export const listeningOptions=['someone from work','a friend','a brother or sister'] as const;
export const keyPhrases=["Who's Judi?","Where's she from?",'She has a good job in a shop.',"He's a good friend.",'How old is he?','Is he married?','He has a wife and two sons.','Kenji is someone from work.',"What's his job?","He's really nice."] as const;
export const guestCategories=['Family','Age','Country / City','Job','Transport','Favourite things','Daily routine','Hobbies'] as const;
// Verbatim source: Speakout_A1_Unit_2D_Lesson_6.pdf, printed page 24.
export const bbcReading="Best Home Cook is a competition to find the best home baker. The people in the competition aren’t bakers – they have other jobs. Today is week four, and seven bakers are in the competition. The task is to make a children’s birthday cake. Who are the three winners this week?";
export const bankWords=['How’s','How are','What’s','What are','When','When’s','Who’s','Who are','Where’s','Where are'] as const;
export const bankQuestions=[
 ['your email address?','It’s domway34@hetmail.ac.com.'],
 ['Verona?','It’s in Italy.'],
 ['your parents?','They’re Michael and Sheila.'],
 ['your new car?','It’s great! I’m very happy with it.'],
 ['the answers to Exercise 3A?','Number 1 is ‘a’, number 2 is ‘an’ and number 3 is ‘a’.'],
 ['our English class?','It’s on Wednesday.'],
 ['Kiera?','She’s my wife.'],
 ['your children?','They’re at school.'],
 ['your classes?','They’re difficult, but they’re great!'],
 ['is the weekend in your country?','It’s on Friday and Saturday.'],
] as const;
