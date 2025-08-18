import { Before, After, BeforeAll, AfterAll } from '@cucumber/cucumber'


Before(function(){
  console.log("Executed before each scenario");
});

After(function(){
  console.log("After each scenario");
})

BeforeAll(function(){
  console.log("executed once before all scenario");
})

AfterAll(function(){
  console.log("executed once after all scenario");
})