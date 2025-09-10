
import './loginsignup.css'

function Login(){
    return(
        <div className='container'>
            <div className='second-container'>
                <div className='input'>
                <input type='text' placeholder='Email address or phone number'/> <br/> </div>
                <div className='input'><input type='password' placeholder='Password'/>
                </div><br/>
                <div className='submit-btn'>
                    <button>Login</button>
                </div>
                <div id='forgot'>Forgotten password?</div>
                <hr/>
                <div id='submit-btn2'>
                    <button>Create new account</button>
                </div>
            </div>

        </div>
    );
}
export default Login
