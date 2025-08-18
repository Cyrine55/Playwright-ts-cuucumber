import { Given, When, Then} from '@cucumber/cucumber'




Given('I navigate to the facebook page', function () {
  console.log('I navigate to the facebook page');
});



When('I validate the page title', function () {
  console.log('I validate the page title');
});

Then('I enter the username as {string}', function (string) {
          
          console.log(`I enter the username as {string}`);
         });



Then('I enter the password as {string}', function (string) {
           
          console.log(`I enter the password as {string}`);
         });


Then('I click the login button', function () {
  console.log('I click the login button');
});

