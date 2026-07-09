import {useState} from "react";
function App(){
  const [form, setForm]= useState({Name: "",Email: "",Password: "",Gender: "" });
  const [agree, setAgree]= useState(false);
  const [user, setUser] = useState(null);

  const handleSubmit=(e)=>{
    e.preventDefault();
    if (!form.Name) {
      alert("Enter your name");
      return;
    }
    if (!form.Email) {
      alert("Enter your email");
      return;
    }
    if (!form.Password) {
      alert("Enter your password");
      return;
    }
    if (!form.Gender) {
      alert("Select your gender");
      return;
    }
    if (!agree) {
      alert("You must agree to the terms");
      return;
    }

    console.log(form);
    setForm({Name: "",Email: "",Password:"",Gender: ""});
    setAgree(false);
    setUser(form);
  }

  return(
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={form.Name}
          onChange={(e)=> setForm({...form, Name: e.target.value})}
        />
        <input
          type="email"
          placeholder="Email"
          value={form.Email}
          onChange={(e)=> setForm({...form, Email: e.target.value})}
        />
        <input
          type="password"
          placeholder="Password"
          value={form.Password}
          onChange={(e)=> setForm({...form, Password: e.target.value})}
        />
        <label>
          <input
            type="radio"
            name="gender"
            value="Male"
            checked={form.Gender === "Male"}
            onChange={(e)=> setForm({...form, Gender: e.target.value})}
          />
          Male
        </label>
        <label>
          <input
            type="radio"
            name="gender"
            value="Female"
            checked={form.Gender === "Female"}
            onChange={(e)=> setForm({...form, Gender: e.target.value})}
          />
          Female
        </label>
        
        <input 
          type="checkbox"
          checked={agree}
          onChange={(e)=>setAgree(e.target.checked)}
        />
        <label> I agree to the terms and conditions</label>
        <button type="submit">submit</button>
      </form>
      {user && (
        <div>
          <h2>User Information</h2>
          <p>Name: {user.Name}</p>
          <p>Email: {user.Email}</p>
          <p>Gender: {user.Gender}</p>
        </div>
      )}
    </>
  )
}
export default App;
