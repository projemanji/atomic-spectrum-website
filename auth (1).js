(()=>{'use strict';
const status=document.getElementById('account-status');
const signInButton=document.getElementById('google-sign-in');
const signOutButton=document.getElementById('google-sign-out');

if(!window.firebase?.auth){
 status.textContent='سرویس ورود بارگیری نشد؛ اتصال اینترنت را بررسی و صفحه را تازه‌سازی کنید.';
 return;
}

const firebaseConfig={
 apiKey:'AIzaSyDHOXXFbgTk9UEHiq2E6c4xSsHQ2kk2m3Q',
 authDomain:'evan-808b9.firebaseapp.com',
 projectId:'evan-808b9',
 storageBucket:'evan-808b9.firebasestorage.app',
 messagingSenderId:'771792177851',
 appId:'1:771792177851:web:514a9b2b0462136a9a779e',
 measurementId:'G-END5Z5XSYH'
};

const explainError=error=>{
 const messages={
  'auth/unauthorized-domain':'دامنهٔ این سایت در Firebase مجاز نشده است؛ آن را در Authentication → Settings → Authorized domains اضافه کنید.',
  'auth/operation-not-allowed':'ورود با Google در Firebase فعال نیست؛ آن را در Authentication → Sign-in method فعال کنید.',
  'auth/popup-blocked':'پنجرهٔ ورود مسدود شد؛ اجازهٔ popup را برای این سایت بدهید و دوباره تلاش کنید.',
  'auth/popup-closed-by-user':'پنجرهٔ ورود پیش از پایان بسته شد؛ دوباره تلاش کنید.',
  'auth/network-request-failed':'ارتباط با Firebase برقرار نشد؛ اتصال اینترنت را بررسی کنید.'
 };
 return messages[error.code]||`ورود انجام نشد (${error.code||'خطای نامشخص'}). دوباره تلاش کنید.`;
};

try{
 if(!firebase.apps.length)firebase.initializeApp(firebaseConfig);
 const auth=firebase.auth();
 const provider=new firebase.auth.GoogleAuthProvider();
 signInButton.disabled=false;

 auth.onAuthStateChanged(user=>{
  if(user){
   status.textContent=`وارد شده‌اید: ${user.displayName||user.email||'حساب Google'}`;
   signInButton.hidden=true;
   signOutButton.hidden=false;
  }else{
   status.textContent='برای ورود یا ساخت حساب، با Google ادامه دهید.';
   signInButton.hidden=false;
   signOutButton.hidden=true;
  }
 });

 signInButton.addEventListener('click',async()=>{
  signInButton.disabled=true;
  status.textContent='در حال بازکردن پنجرهٔ امن ورود گوگل…';
  try{
   await auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);
   await auth.signInWithPopup(provider);
  }catch(error){
   status.textContent=explainError(error);
  }finally{
   signInButton.disabled=false;
  }
 });

 signOutButton.addEventListener('click',async()=>{
  signOutButton.disabled=true;
  status.textContent='در حال خروج…';
  try{
   await auth.signOut();
  }catch(error){
   status.textContent=`خروج انجام نشد (${error.code||'خطای نامشخص'}). دوباره تلاش کنید.`;
  }finally{
   signOutButton.disabled=false;
  }
 });
}catch(error){
 signInButton.disabled=true;
 status.textContent=`راه‌اندازی Firebase ناموفق بود (${error.code||'خطای پیکربندی'}).`;
}
})();
