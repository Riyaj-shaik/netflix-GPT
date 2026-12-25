export const checkValidData = (email, password) => {
  //Validating email and password using regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
      password,
    );
  if (!emailRegex) {
    return "Invalid email";
  }
  if (!passwordRegex) {
    return "Invalid password";
  }
  return "";
};

export const checkValidUser = (name) => {
  //Validating name using regex
  const nameRegex = /^\p{L}[\p{L}\p{M} .'-]*$/u.test(name.trim());
  if (!nameRegex) {
    return "Invalid name";
  }
  return "";
};
