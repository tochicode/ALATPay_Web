const { $ } = require('@wdio/globals')
const Page = require('./page');

/**
 * sub page containing specific selectors and methods for a specific page
 */
class Homepage extends Page {
    /**
     * define selectors using getter methods
     */

    get loginBtn (){
        return $('a[href="/login"]')
    }

    get getStartedBtn (){
        // return $('a[href="/merchant-signup"]')
        return $('a[href="/merchant-signup"]')
    }
    
    /**
     * a method to encapsule automation code to interact with the page
     * e.g. to login using username and password
     */
    async login() {
        await this.loginBtn.click();
    }

    async signUp() {
        await this.getStartedBtn.click();
    }

    /**
     * overwrite specific options to adapt it to page object
     */
    open () {
        return super.open("login");
    }
    open () {
        return super.open("signUp");
    }
}

module.exports = new Homepage();
