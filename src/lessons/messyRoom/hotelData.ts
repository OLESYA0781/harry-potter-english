export const characters=[['santa','Santa','hotel manager',0],['snowman','Mr Snowman','presenter',1],['rose','Grandma Rose','judge',2],['cat','King Cat',"last year’s winner",3],['elf','Professor Elf','baker and participant',4],['rudolph','Mr Rudolph','guest',5]] as const;
export const dialogues=[
`Hello! Welcome to my Christmas hotel!
I'm Santa. I'm the manager of this hotel.
Today we have a New Year's cake competition.
We have some very interesting guests.
Can you help me?
I have a set of keys for the hotel rooms.
My wallet is next to the computer, and my phone is under the notebook.
My bank card is in my wallet.
Where is my set of keys?`,
`Hello! I'm Mr Snowman.
I'm the presenter of today's competition.
My favourite colours are blue and white.
I don't like hot rooms.
Do you have a room for me?
I have a laptop, some notebooks and a bottle of water.
Please put my laptop on the desk.
Put my notebooks to the left of the laptop.
Put my bottle of water to the right of the laptop.
My passport is in my bag. Please put it in the drawer.
My microphone is in my bag.
Put my bag under the chair.
I have a sandwich, but I don't have any dishes.
Can I have a dish, please?`,
`Hello, dear!
I'm Grandma Rose.
I'm a judge at today's competition.
I like chocolate cakes, but I don't like small cakes.
My favourite colour is purple.
I have a purple purse and some make-up in my pink bag.
Please put my purse next to my make-up.
My glasses are in a brown case.
Put the case on the desk.
Put my umbrella behind the door.
I have a photo of my husband.
Please put it above the bed.
I don't have any books. Can I have some books, please?
I have a coffee machine.
Put it next to my bed.`,
`Hello!
I'm King Cat.
I'm last year's winner.
I need a room with a big bed.
I have a prize from last year's competition.
Please put my prize on the shelf above the desk.
I have some presents and an expensive watch.
My watch is in a small box.
Put my presents between the chair and the bed.
My favourite book is under the bed.
Please put it on the shelf.`,
`Hello!
I'm Professor Elf.
I'm a baker and a participant in today's competition.
My favourite cake is a chocolate and cheese cake.
I have two cakes.
Please put one cake on the table.
Put the other cake between my laptop and my cup of tea.
My phone is in my pocket.
Please put it next to my glasses.
My set of keys is under the chair.
Please put it in my bag.
I have some pencils, but I don't have any notebooks.
Can I have a notebook, please?`,
`Hello!
I'm Mr Rudolph.
I'm a guest at this hotel.
I work in a bank.
I have a passport, a wallet and two bank cards.
Please put my passport and my wallet in the drawer.
Put my bank cards in my wallet.
I don't have any headphones, but I have a guitar.
Please put my guitar to the left of the window.
I have some presents for the winner and the judges.
Put them to the right of the bed.
I have a bottle of water, but I don't have a glass.
Can I have a glass, please?`
];
export const guestQuestions=[['Who is Santa?','Does Santa have a computer?','Where is his wallet?','Where is his phone?','Where is his bank card?','Where is his set of keys?'],["Where is Mr Snowman's passport?",'Where are his notebooks?','Does he have any pens?','What is his job?','What are his favourite colours?'],["Where is Grandma Rose's purse?",'Where is the photo of her husband?','Does she have any books?','What is her favourite colour?','Is she a baker or a judge?'],['Who is King Cat?','Where is his prize?','Where is his watch?','Where are his presents?','Does he have a favourite book?'],["Where is Professor Elf's set of keys?",'Does he have any notebooks?','Where are his cakes?','What is his favourite cake?','What is his job?'],["Where are Mr Rudolph's bank cards?",'Where is his guitar?','Does he have any headphones?','Where does he work?','How many bank cards does he have?']];
export const events=[
 ['cat','The missing prize',"Oh no! Where is my prize?\nIt isn't on the shelf!\nCan you help me find it?",'cat-prize'],
 ['elf','The wrong cake',"This isn't my cake!\nMy cake is a chocolate and cheese cake.\nWhere is my cake?",'elf-cake-2'],
 ['rose','The missing purse',"I can't find my purse!\nIt's purple.\nMy bank card is in my purse.\nCan you help me?",'rose-purse'],
 ['santa','The missing set of keys',"Where is my set of keys?\nIt isn't next to my computer.\nCan you help me find it?",'santa-keys'],
 ['snowman','The missing microphone',"I'm the presenter, but I don't have my microphone!\nWhere is it?\nCan you help me?",'snowman-microphone']
] as const;
export const foundDialogues=[
 ['rose',"My purse is purple.\nI have a bank card in my purse.\nIs this my purse?"],['santa',"My wallet is brown.\nIt's usually next to my computer.\nCan you find my wallet?"],['elf',"I have a set of keys.\nMy keys are usually in my pocket.\nWhere are my keys?"],['rudolph',"I can't find my passport.\nIt's in a small black case.\nCan you help me?"],['cat',"I have an old, expensive watch.\nIt's usually in a small box.\nWhere is my watch?"]
] as const;
export const participants=[['Professor Elf',"Hello!\nI'm Professor Elf.\nI'm a baker.\nMy cake is a chocolate and cheese cake.\nIt's my favourite cake.",4,8],['Mr Penguin',"Hello!\nI'm Mr Penguin.\nI have a big blue cake.\nMy cake has a Christmas tree on it.",6,9],['Mrs Rabbit',"Hello!\nI'm Mrs Rabbit.\nMy cake is pink.\nIt has a guitar on it.",7,10]] as const;
export const finalQuestions=['Who is the manager of the hotel?','Who is the presenter?','Who is the judge?',"Who is last year's winner?",'Who is a baker?',"Where is Grandma Rose's purse?","Where is Professor Elf's set of keys?","Where is Mr Rudolph's passport?","Where is Santa's wallet?",'Does Mr Snowman have any notebooks?','Does Grandma Rose have a coffee machine?',"What colour is Grandma Rose's purse?","Where is King Cat's watch?","Who is the winner of today's competition?",'What is your favourite cake?'];
export const stageNames=['Reception','Hotel Rooms','Something Is Wrong!','Lost and Found',"The New Year’s Cake Competition",'Final Speaking Challenge'];
export const recommended=['Reception','Blue Room','Purple Room','Yellow Room','Green Room','Red Room'];
