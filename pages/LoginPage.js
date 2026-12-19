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
        let lastError;
        let lastResponse;

        // Keep the complete recovery path within the configured 60-second test timeout.
        // Two bounded attempts are preferable to a single 60-second navigation wait.
        for (let attempt = 1; attempt <= 2; attempt++) {
            try {
                lastResponse = await CommanMethods.navigate(this.page, url, {
                    timeout: 15000,
                    waitUntil: 'commit'
                });

                // Wait for the login form controls together so a slow public demo
                // does not consume three separate locator timeouts.
                await Promise.all([
                    this.username.waitFor({ state: 'visible', timeout: 6000 }),
                    this.password.waitFor({ state: 'visible', timeout: 6000 }),
                    this.loginButton.waitFor({ state: 'visible', timeout: 6000 })
                ]);

                const controlsEnabled = await Promise.all([
                    this.username.isEnabled(),
                    this.password.isEnabled(),
                    this.loginButton.isEnabled()
                ]);

                if (controlsEnabled.some(enabled => !enabled)) {
                    throw new Error('One or more login form controls are disabled.');
                }

                return lastResponse;
            } catch (error) {
                lastError = error;

                if (attempt < 2) {
                    console.warn(
                        'OrangeHRM login navigation attempt ' + attempt +
                        ' did not become ready. Retrying once...'
                    );
                    await this.page.waitForTimeout(1000);
                }
            }
        }

        const pageTitle = await this.page.title().catch(() => 'Unavailable');
        const pageText = await this.page.locator('body')
            .innerText({ timeout: 2000 })
            .catch(() => 'Page body was unavailable');

        throw new Error(
            'OrangeHRM login page did not become ready after 2 bounded attempts. ' +
            'URL: ' + this.page.url() +
            ' | HTTP status: ' + (lastResponse ? lastResponse.status() : 'No response') +
            ' | Title: ' + pageTitle +
            ' | Page text: ' + pageText.slice(0, 400) +
            ' | Last error: ' + (lastError ? lastError.message : 'Unknown navigation error')
        );
    }

    async ensureLoginPageReady(url) {
        const currentURL = this.page.url();
        const isLoginURL = currentURL.includes('/auth/login');

        const [usernameVisible, passwordVisible, loginButtonVisible] = await Promise.all([
            this.username.isVisible().catch(() => false),
            this.password.isVisible().catch(() => false),
            this.loginButton.isVisible().catch(() => false)
        ]);

        if (isLoginURL && usernameVisible && passwordVisible && loginButtonVisible) {
            return;
        }

        console.warn(
            'Login page is not fully ready. Current URL: ' +
            currentURL +
            '. Recovering through bounded navigation.'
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
