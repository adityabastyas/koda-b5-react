import { useState } from "react";
import { Link } from "react-router";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleFrom = (e) => {
    e.preventDefault();

    const userData = {
      email,
      password,
    };

    localStorage.setItem("userData", JSON.stringify(userData));

    setEmail("");
    setPassword("");
  };

  return (
    <>
      <header>
        <div className='flex justify-center pt-[56px] md:pt-[80px]'></div>
      </header>
      <main>
        <div className='px-[24px] pb-[138px] pt-[51.3px] max-w-[546px] grid mx-auto'>
          <div className='bg-[#FFFFFF] ] rounded-[8px]'>
            <form
              onSubmit={handleFrom}
              action=''
              className='flex flex-col px-[21px] py-[52px]'
            >
              <div>
                <h1>Welcome Back 👋</h1>
                <p>
                  Sign in with your data that you entered duruing your
                  registation
                </p>
              </div>
              {/* <div class='hidden md:flex items-center justify-between pb-[46px]'>
                <div class='flex flex-col gap-[10px] items-center'>
                  <div class='bg-[#1D4ED8] h-[47px] w-[47px] rounded-full flex items-center justify-center text-[#FFFFFF] font-[Mulish, sans-serif] font-[500] text-[16px]'>
                    1
                  </div>
                  <p class='text-[#4E4B66] font-[600] text-[14px] font-[Mulish,sans-serif]'>
                    Fill Form
                  </p>
                </div>

                <div class='border-dashed w-[70px] border-t-[1px] border-[#A0A3BD]'></div>

                <div class='flex flex-col gap-[10px] items-center'>
                  <div class='bg-[#1D4ED8] h-[47px] w-[47px] rounded-full flex items-center justify-center text-[#FFFFFF] font-[Mulish, sans-serif] font-[500] text-[16px]'>
                    2
                  </div>
                  <p class='text-[#A0A3BD] font-[400] text-[14px] font-[Mulish,sans-serif]'>
                    Activate
                  </p>
                </div>

                <div class='border-dashed w-[70px] border-t-[1px] border-[#A0A3BD]'></div>

                <div class='flex flex-col gap-[10px] items-center'>
                  <div class='bg-[#1D4ED8] h-[47px] w-[47px] rounded-full flex items-center justify-center text-[#FFFFFF] font-[Mulish, sans-serif] font-[500] text-[16px]'>
                    3
                  </div>
                  <p class='text-[#A0A3BD] font-[400] text-[14px] font-[Mulish,sans-serif]'>
                    Done
                  </p>
                </div>
              </div> */}
              <label
                className="text-[#4E4B66] text-[16px] font-[400] font-['Mulish',sans-serif] md:font-[600]"
                htmlFor='email'
              >
                Email
              </label>
              <input
                className='rounded-[4px] border-[1px] border-[#DEDEDE] mt-[8.07px] mb-[27px] px-[20.84px] py-[14.5px]'
                id='email'
                type='email'
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                placeholder='Write your email'
              />

              <label
                className="text-[#4E4B66] text-[16px] font-[400] font-['Mulish',sans-serif]"
                htmlFor='password'
              >
                Password
              </label>
              <div className='relative w-full'>
                <input
                  className='rounded-[4px] border-[1px] border-[#DEDEDE] mt-[8.07px] mb-[27px] px-[20.84px] py-[14.5px] w-full'
                  type='password'
                  name=''
                  id='password'
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                  }}
                  placeholder='Write your password'
                />
                <span id='openClose'>
                  <img
                    id='eye'
                    className='absolute right-3 top-7.5'
                    src='./image/eye1.svg'
                    alt='eye'
                  />
                  <img
                    id='eyeClose'
                    className='absolute hidden w-[18.3px] h-[16px] right-3 top-7.5'
                    src='./image/eye-off.svg'
                    alt='eye close'
                  />
                </span>
              </div>

              <Link> Forgot your password</Link>

              <button className='bg-[#1D4ED8] rounded-[4px] h-[48px] flex items-center justify-center text-[#F7F7FC]'>
                Login
              </button>

              <p className='text-center font-[400px] py-[27px] text-8 text-[#6E7191]'>
                Already have an account?
                <a className='text-[#1D4ED8] underline' href=''>
                  Log in
                </a>
              </p>

              <div className='flex justify-center pb-[27px] items-center gap-[32px]'>
                <div className='bg-gray-300 flex-1 h-px'></div>
                <p className="text-gray-400 text-[12px] font-['Inter',sans-serif]">
                  Or
                </p>
                <div className='bg-gray-300 flex-1 h-px'></div>
              </div>

              <div className='flex gap-[32px] justify-center'>
                <div className='h-[64px] w-[64px] flex items-center justify-center shadow-md rounded-[4px]'>
                  <a href='' target='_blank'></a>
                  <img src='./image/google.svg' alt='login with google' />
                </div>
                <div className='h-[64px] w-[64px] flex items-center justify-center shadow-md rounded-[4px]'>
                  <a href='https://www.facebook.com/' target='_blank'>
                    <img src='./image/facebook.svg' alt='login with facebook' />
                  </a>
                </div>
              </div>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}

export default Login;
