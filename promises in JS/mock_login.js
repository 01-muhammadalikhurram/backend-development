function loginUser(email, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === "admin@example.com" && password === "12345") {
        resolve("Welcome Admin");
      } else {
        reject("Invalid Email or Password");
      }
    }, 2000);
  });
}

async function handleLogin() {
  try {
    result = await loginUser("admin@example.com", "12345");
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}

handleLogin();

console.log('done before');
