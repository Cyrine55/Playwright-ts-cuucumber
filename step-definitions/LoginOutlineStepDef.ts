import { Given, When, Then } from '@cucumber/cucumber'
Then('I enter the usernamevalue {string}',async function (user: string) {
 console.log(`I enter the username Outline ${user}`);
});

Then('I enter the passwordvalue {string}',async function (password: string) {
     console.log(`I enter the passwordvalue Outline ${password}`);    
         });


 Then('Select country', function (dataTable) {
   /* const rows=dataTable.rows();
         //  console.log(rows);  

         for (const row of rows){
console.log(row)      
 }*/

const countries=dataTable.hashes();
for (const country of countries){
console.log(country);
}




         });
