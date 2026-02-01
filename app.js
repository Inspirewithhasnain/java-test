const client = supabase.createClient('https://jyvndfowqthqxesptjlh.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp5dm5kZm93cXRocXhlc3B0amxoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk1MzM2MDksImV4cCI6MjA4NTEwOTYwOX0.cJgDOBTZLWVwz2P0UBcF-tjb9Bz1rba5d_h5UHl3gWQ');
// const client = supabase.createClient(supabaseUrl, supabaseKey)




let user = document.getElementById('name')
let number = document.getElementById('num')
let email = document.getElementById('email')
let password = document.getElementById('pass')
let signUp = document.getElementById('btn-Signup')
let login = document.getElementById('btn-login')


if(signUp){

    signUp.addEventListener('click', async()=>{
        
        const { data, error } = await client.auth.signUp(
            {
                email: email.value,
                password: password.value,
                options: {
                    emailRedirectTo: 'http://127.0.0.1:5500/index.html',
                    
                    data:{
                        displayName : user.value,
                        number : number.value
                    }
                }
            }
        )
        
        
        if(error){
            console.log("error"+ error);
            
        }else{
            console.log('data', data);
            
        }
        
    })
    
}
    


login.addEventListener('click', async()=>{

const { data, error } = await client.auth.signInWithPassword({
  email: email.value,
  password: password.value,
})

if(error){
    console.log("error"+ error.message);
    
}else{
    console.log("data", data);
    window.location.href = `form.html`
    
}

})



  // Logout button
  const logoutBtn = document.getElementById("logoutBtn");

  logoutBtn.addEventListener("click", async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Error signing out:", error.message);
      alert("Sign out failed!");
    } else {
      console.log("Signed out successfully");
      alert("You have been signed out!");
      // Redirect to login page if needed
      window.location.href = "login.html";
    }
  })

