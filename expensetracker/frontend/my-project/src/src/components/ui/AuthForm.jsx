import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link,useNavigate } from "react-router-dom";
import { Wallet,Eye,EyeOff,ArrowRight,ShieldCheck } from "lucide-react";
import { api,errorMessage } from "../../lib/api";
import { setAuthUser } from "../../redux/authSlice";
export default function AuthForm({signup=false}) {
  const [form,setForm]=useState({fullname:"",email:"",password:""}),[busy,setBusy]=useState(false),[show,setShow]=useState(false),[error,setError]=useState("");
  const dispatch=useDispatch(), navigate=useNavigate();
  async function submit(e){
    e.preventDefault();setBusy(true);setError("");
    try{
      const {data}=await api.post(signup?"/user/register":"/user/login",form);
      if(signup) navigate("/login",{replace:true});else{dispatch(setAuthUser(data.user));navigate("/",{replace:true});}
    }catch(err){setError(errorMessage(err));}finally{setBusy(false);}
  }
  return <main className="auth-shell">
    <aside className="auth-aside"><div className="brand brand-light"><span className="logo"><Wallet size={23}/></span> Spendwise</div><div className="auth-message"><span className="auth-tag">Your money, in focus.</span><h1>Make every rupee count.</h1><p>Keep your expenses organized, know where your money goes, and feel more in control.</p><div className="preview-card"><span>Spending overview</span><strong>₹ 12,450.00</strong><div className="preview-bars"><i/><i/><i/><i/><i/><i/><i/></div><small>Illustrative dashboard</small></div></div><span className="security"><ShieldCheck size={18}/> Your expenses stay private.</span></aside>
    <section className="auth-main"><form className="auth-form" onSubmit={submit}>
      <div className="brand mobile-brand"><span className="logo"><Wallet size={23}/></span> Spendwise</div>
      <h1>{signup?"Create your account":"Welcome back"}</h1><p>{signup?"Start tracking your expenses.":"Sign in to your expense dashboard."}</p>
      {error&&<div role="alert" className="alert">{error}</div>}
      {signup&&<label>Full name<input autoComplete="name" value={form.fullname} required maxLength={100} onChange={e=>setForm({...form,fullname:e.target.value})} placeholder="Your name"/></label>}
      <label>Email address<input type="email" autoComplete="email" value={form.email} required onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label>
      <label>Password<div className="password-field"><input type={show?"text":"password"} autoComplete={signup?"new-password":"current-password"} required minLength={signup?8:undefined} maxLength={72} value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder={signup?"At least 8 characters":"Enter your password"}/><button type="button" aria-label={show?"Hide password":"Show password"} onClick={()=>setShow(!show)}>{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></label>
      <button className="primary auth-submit" disabled={busy} type="submit">{busy?"Please wait…":signup?"Create account":"Sign in"} <ArrowRight size={18}/></button>
      <p className="auth-switch">{signup?"Already registered?":"New to Spendwise?"} <Link to={signup?"/login":"/signup"}>{signup?"Sign in":"Create an account"}</Link></p>
    </form></section>
  </main>;
}
