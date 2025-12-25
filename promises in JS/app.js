const {loginUser} = require('./auth');

async function handleLogin() {
    try {
        const result = await loginUser('admin@company.com', '123456');
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

handleLogin();

console.log('executed before');
