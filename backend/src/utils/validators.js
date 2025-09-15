exports.validateName = (name) => name.length >= 20 && name.length <= 60;
exports.validateAddress = (address) => address.length <= 400;
exports.validatePassword = (password) =>
  /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/.test(password);
exports.validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
