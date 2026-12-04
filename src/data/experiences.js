import {photos} from './resort';
// Fictional sample events; dates, tickets and availability are not official.
export const events=[
 {slug:'golden-hour-sessions',name:'Golden Hour Sessions',date:'2027-02-20',time:'16:00',category:'Music',price:280,image:photos.event,description:'An imagined open-air evening of live music as the sky turns gold.',status:'Demo tickets available',schedule:['16:00 · Gates open','17:30 · Sunset set','20:00 · Evening finale']},
 {slug:'wild-table-weekend',name:'The Wild Table',date:'2027-03-13',time:'12:00',category:'Food experiences',price:420,image:photos.food,description:'A fictional long-table celebration inspired by local flavours and good company.',status:'Demo tickets available',schedule:['12:00 · Welcome','13:00 · Shared table','15:00 · Garden gathering']},
 {slug:'little-rangers-day',name:'Little Rangers Day',date:'2027-04-03',time:'09:00',category:'Family',price:120,image:photos.family,description:'A proposed family day filled with nature-inspired activities for curious young explorers.',status:'Demo registration',schedule:['09:00 · Arrival','10:00 · Discovery trail','12:00 · Picnic break']},
];
export const experiences=[
 {name:'Find your wild',category:'Nature & wildlife',image:photos.landscape,description:'Make room for unhurried time outdoors. Suggested experience; availability to be confirmed.'},
 {name:'A day by the water',category:'Water & outdoor',image:photos.water,description:'A water-edge escape imagined for slow afternoons. Activities are illustrative.'},
 {name:'Gather around the table',category:'Food & family',image:photos.food,description:'Make a meal the centre of the day. Dining offerings require resort confirmation.'},
];
