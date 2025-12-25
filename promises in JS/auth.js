function loginUser(email, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (email === 'admin@company.com' && password === '123456') {
                resolve('Welcome Admin!');
            } else {
                reject('Email or Password is Incorrect!');
            }
        }, 2000);
    })
}

module.exports = {loginUser};