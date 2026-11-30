export const questionAnswers=["It's Tanaka.",'T-A-N-A-K-A.','Maika.',"It's 2 Park Street.","It's 629 3301.","Yes. It's 629 3301."] as const;
export const messages=[
 {name:'Ewa',text:"Hello everyone. I’m Ewa I’m from warsaw in Poland. Where are you from"},
 {name:'Peter',text:"Hi Ewa, I’m Peter. I’m from Geneva in switzerland."},
 {name:'Noemi',text:"Hello everyone, I’m noemi. I’m also Swiss"},
 {name:'Peter',text:'really? Where are you from Are you from geneva'},
 {name:'Noemi',text:"No, I’m not I’m from Zurich."},
 {name:'Wang',text:"Hi, I’m Wang. I’m chinese. I’m from Shanghai."},
 {name:'Ewa',text:'Hi Wang. Are you in China now'},
 {name:'Wang',text:"No, i’m not I’m in the UK."},
] as const;
export const tableRows=[['Ewa','{{1}}','Poland'],['{{2}}','Geneva','{{3}}'],['Noemi','{{4}}','Switzerland'],['{{5}}','{{6}}','China']] as const;
export const profiles=[
 {id:'meera',name:'Meera',from:'Mumbai, India',now:'New York, USA'},
 {id:'patrick',name:'Patrick',from:'Birmingham, UK',now:'Poznan, Poland'},
 {id:'nina',name:'Nina',from:'Paris, France',now:'Mexico City, Mexico'},
] as const;
