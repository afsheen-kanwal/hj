const myURl = "https://xceapfdvkoyzzfafulvw.supabase.co"
const myKey = "sb_publishable_o8AlkeIQ321DD8CSETWmmA_0Zq9NpNt"
const { createClient } = supabase
const client = createClient(myURl, myKey)
console.log(client)
const userName = document.getElementById('user_name')
const userEmail = document.getElementById('user_email')
const userPhone = document.getElementById('user_number')
document.getElementById("btn") && btn.addEventListener("click", async (event) => {
  event.preventDefault()
  try {
    if (!userName.value || !userEmail.value || !userPhone.value) {
      alert("plz fill all feild")
      return
    }
    const { error } = await client
      .from('registration_form')
      .insert([
        {
          users_name: userName.value,
          email_address: userEmail.value,
          phone_number: userPhone.value,
        }
      ]);
    userName.value = "";
    userEmail.value = "";
    userPhone.value = "";
  }
  catch (error) {
    console.log(error)
  }
})

console.log(window.location.pathname);
if (window.location.pathname == "/allstudents.html") {
  const getallstudents = async () => {
    try {
      const { data, error } = await client
        .from('registration_form')
        // .select().eq("users_name", "gutalur")
      .select("users_name, email_address")
      console.log(data)
    } catch (error) {
      console.log(error)
    }

  }
  getallstudents();
}




