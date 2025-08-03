const { $ } = require('@wdio/globals')
const Page = require('./page');

/**
 * sub page containing specific selectors and methods for a specific page
 */
class PaymentLinkPage extends Page {
    /**
     * define selectors using getter methods
     */

    // Payment Link Page Interactions
    get navPaymentLink () {
        return $('a[href="/portal/payment-link"]');
    }
    get getFilterAmount () {
        return $('input[type="search"]')
    }

    // Payment Link creation
    get getCreatePayLink () {
        return $('a[href="/portal/payment-link/create"]') //[class="text-left ml-70"] [type]
    }
    get getPaymentTitle () {
        return $('input#paymentTitle')
    }
    get toggleMultiplePayment () {
        return $('[role="switch"]')
    }
    get getPaymentAmount () {
        return $('[class] .font-semibold div')
    }
    get getPaymentDescription () {
        return $('textarea#description')
    }
    get getFieldName () {
        return $('#fieldName0')
    }
    get getCreatePaylinkBtn () {
        return $('[class="text-left mt-12 mb-2"] [type]')
    }

    get getBackbtnPayLink () {
        return $('[class="mr-2 text-3xl"] [stroke]')
    }
    get getCopyPayLink () {
        return $('tbody [class="text-gray-900 dark\:text-white"]:nth-of-type(1) [class="py-3 px-2 text-left whitespace-nowrap"] .text-alat-light')
    }
    get getPreviewPayLink () {
        return $('tbody [class="text-gray-900 dark\:text-white"]:nth-of-type(1) [role]')
    }
    get getSwitchTablePageForward () {
        return $('[role="presentation"]:nth-of-type(3) [class]');
    }
    get getSwitchTablePageBackward () {
        return $('[role="presentation"]:nth-of-type(1) [class="w-6 h-auto"]');
    }
    get getPageSizeSelect () {
        return $('select[name="pageSize"]')
    }
   
    /**
     * a method to encapsule automation code to interact with the page
     */

    /** Dashboard interactions */ 
    //open switch business dropdown
    async paymentLink() {
        await this.navPaymentLink.click()
    }
    async filterAmount (amount) {
        await this.getFilterAmount.setValue(amount)
    }
    async createPayLink() {
        //await browser.pause(4000)
        await this.getCreatePayLink.click({force:true})
        
    }
    async paymentTitle (title) {
        await this.getPaymentTitle.setValue(title)
    }
    async multiplePayment () {
        await this.toggleMultiplePayment.click()
    }
    async paymentAmount (payAmount) {
        await this.getPaymentAmount.setValue(payAmount)
    }
    async paymentDescription (description) {
        await this.getPaymentDescription.setValue(description)
    }
    async fieldName (fieldName) {
        await this.getFieldName.setValue(fieldName)
    }
    async createPayLinkBtn () {
        await this.getCreatePaylinkBtn.click({force:true})
    }
    async backBtnPayLink () {
        await this.getBackbtnPayLink.click()
    }
    async copyPayLink () {
        await this.getCopyPayLink.click()
    }
    async previewPayLink () {
        await this.getPreviewPayLink.click()
    }
    async switchTablePageForward () {
        await this.getSwitchTablePageForward.click()
    }
    async switchTablePageBackward () {
        await this.getSwitchTablePageBackward.click()
    }
    async pageSizeSelect (rows) {
        await this.getPageSizeSelect.click()
        await this.getPageSizeSelect.selectByAttribute('value', rows)
        await this.getPageSizeSelect.click()
    }

    /**
     * overwrite specific options to adapt it to page object
     */
    open () {
        return super.open('paymentLink')
    }
    open () {
        return super.open('filterAmount')
    }

    open () {
        return super.open('createPayLink')
    }
    open () {
        return super.open('paymentTitle')
    }
    open () {
        return super.open('multiplePayment')
    }
    open () {
        return super.open('paymentAmount')
    }
    open () {
        return super.open('paymentDescription')
    }
    open () {
        return super.open('fieldName')
    }
    open () {
        return super.open('createPayLinkBtn')
    }
    
    open () {
        return super.open('backBtnPayLink')
    }
    open () {
        return super.open('copyPayLink')
    }
    open () {
        return super.open('previewPayLink')
    }
    open () {
        return super.open('switchTablePageForward')
    }
    open () {
        return super.open('switchTablePageBackward')
    }
    open () {
        return super.open('pageSizeSelect')
    }
   
}

module.exports = new PaymentLinkPage();
