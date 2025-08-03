const { expect } = require('@wdio/globals')
const LoginPage = require('../pageobjects/login.page')
const homePage = require('../pageobjects/home.page')

describe('ALATPay Dev', () => {
    before (async () => {
        await LoginPage.open();
        await browser.setWindowSize(1920,1280);
    });

    /**
     * Log into the dashboard
     */

    it('should log in with valid credentials', async() => {
        //await Homepage.login()
        await LoginPage.login('joseph.udoka@wemabank.com', 'Zo1996#!Zef1311$@')
        await browser.pause(9000)
    });

      after (async () => {
        await browser.closeWindow();
    });


})