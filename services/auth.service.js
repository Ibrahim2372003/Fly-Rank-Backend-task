const supabase = require("./supabase");

exports.signUp = async (email, password) => {
  return await supabase.auth.signUp({
    email,
    password,
  });
};

exports.login = async (email, password) => {
  return await supabase.auth.signInWithPassword({
    email,
    password,
  });
};

exports.logout = async () => {
  return await supabase.auth.signOut();
};