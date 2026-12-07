// Step definitions (MindSafe, phase 2).
// All steps are PENDING on purpose: the system is not implemented yet.
const { Given, When, Then } = require('@cucumber/cucumber');

Given('patient {string} has a safety circle with {int} members', function (string, int) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Given('patient {string} is linked to psychologist {string}', function (string, string2) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

When('an emergency alert is triggered for {string}', function (string) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('the alert is sent to the following channels in order:', function (dataTable) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Given('the {string} channel fails on the first attempt', function (string) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

When('an emergency alert is triggered', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('the delivery status of every channel is logged with a timestamp', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('the system retries the {string} channel up to {int} times', function (string, int) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('all the other channels are still notified', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Given('the patient completed a breathing exercise', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

When('the patient rates the result as {string}', function (string) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('the app suggests using the Red Button or contacting the psychologist', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('the app does not show any emergency suggestion', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Given('patient {string} is logged in on the mobile app', function (string) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Given('the patient is on the {string} screen', function (string) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('the Red Button is visible', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('the Red Button can be reached in at most {int} tap', function (int) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

When('the patient presses the Red Button', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

When('the patient confirms within {int} seconds', function (int) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

When('the patient does not respond for {int} seconds', function (int) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

When('the patient selects {string} on the prompt', function (string) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('an emergency alert is not triggered', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Given('patient {string} is an adult', function (string) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

When('the patient adds the safety circle member {string} with a phone number', function (string) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('an invitation is sent to {string}', function (string) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('{string} is shown as pending', function (string) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

When('{string} accepts the invitation', function (string) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('{string} is an active member of the safety circle', function (string) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Given('patient {string} has no members in the safety circle', function (string) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

When('the patient opens the home screen', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('a persistent warning is displayed', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('the warning states that only emergency services and the psychologist will be alerted', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Given('patient {string} is {int} years old', function (string, int) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

When('a critical safety risk is recorded for the patient', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('the legal guardians are notified automatically', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('the guardians are informed of the general condition and the critical risks', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('the legal guardians are not notified', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('only the information authorized by the patient is shared', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Given('patient {string} wears a paired smartwatch', function (string) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Given('the heart rate is above {int} bpm for {int} minutes', function (int, int2) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Given('the skin conductivity is above the personal threshold', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Given('the accelerometer reports {string}', function (string) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

When('the system evaluates the biometric data', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('a panic pattern is detected and the watch asks for confirmation', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('no panic pattern is detected', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Given('the patient\'s mobile phone is powered off', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Given('the paired smartwatch has {string}', function (string) {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});

Then('the alert includes the exact GPS location and the biometric data from the smartwatch', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});
