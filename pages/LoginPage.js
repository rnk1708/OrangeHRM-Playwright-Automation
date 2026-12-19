const CommanMethods = require('../utils/CommanMethods');

class LoginPage {
    constructor(page) {
        this.page = page;
        this.username = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
        this.forgotPassword = page.getByText('Forgot your password?', { exact: true });
        this.invalidCredentialsMessage = page.getByText('Invalid credentials');
        this.requiredMessage = page.getByText('Required', { exact: true });
    }

    async navigate(url) {
        const response = await CommanMethods.navigate(this.page, url);

        try {
            await CommanMethods.checkTextBoxEnabled(this.username, 25000);
            await CommanMethods.checkTextBoxEnabled(this.password, 10000);
            await CommanMethods.checkButtonEnabled(this.loginButton, 10000);
        } catch (error) {
            const pageTitle = await this.page.title().catch(() => 'Unavailable');
            const pageText = await this.page.locator('body')
                .innerText({ timeout: 3000 })
                .catch(() => 'Page body was unavailable');

            throw new Error(
                'OrangeHRM login page did not become ready. ' +
                'URL: ' + this.page.url() +
                ' | HTTP status: ' + (response ? response.status() : 'No response') +
                ' | Title: ' + pageTitle +
                ' | Page text: ' + pageText.slice(0, 400) +
                ' | Original error: ' + error.message
            );
        }
    }

    async ensureLoginPageReady(url) {
        const currentURL = this.page.url();
        const isLoginURL = currentURL.includes('/auth/login');
        const isUsernameVisible = await this.username.isVisible().catch(() => false);

        if (isLoginURL && isUsernameVisible) {
            return;
        }

        console.warn(
            'Login page is not ready. Current URL: ' +
            currentURL +
            '. Navigating to the login page again.'
        );

        await this.navigate(url);
    }

    async reload() {
        await CommanMethods.reload(this.page);
        await CommanMethods.checkTextBoxEnabled(this.username, 20000);
    }

    async enterUsername(username) {
        await CommanMethods.type(this.username, username);
    }

    async enterPassword(password) {
        await CommanMethods.type(this.password, password);
    }

    async fillCredentials(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
    }

    async clearCredentials() {
        await CommanMethods.clear(this.username);
        await CommanMethods.clear(this.password);
    }

    async login(username, password) {
        await this.fillCredentials(username, password);
        await this.clickLoginButton();
    }

    async clickLoginButton() {
        await CommanMethods.clickButton(this.loginButton);
    }

    async clickForgotPassword() {
        await CommanMethods.click(this.forgotPassword);
    }
}

module.exports = LoginPage;
