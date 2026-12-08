const menu=document.getElementById('menu'), nav=document.getElementById('navlinks');menu.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));document.getElementById('year').textContent=new Date().getFullYear();
const enquiryForm=document.getElementById('enquiry');
const requiredFields=[
  {id:'name',message:'Please fill the name.'},
  {id:'company',message:'Please fill the company name.'},
  {id:'phone',message:'Please fill the phone number.'},
  {id:'product',message:'Please select a product.'},
  {id:'message',message:'Please fill your requirements.'}
];
function clearFieldError(field){
  field.classList.remove('invalid');
  const error=document.getElementById(field.id+'-error');
  if(error){error.textContent='';error.classList.remove('show');}
  field.removeAttribute('aria-invalid');
}
function showFieldError(field,message){
  field.classList.add('invalid');
  field.setAttribute('aria-invalid','true');
  const error=document.getElementById(field.id+'-error');
  if(error){error.textContent=message;error.classList.add('show');}
}
requiredFields.forEach(item=>{
  const field=document.getElementById(item.id);
  field.addEventListener('input',()=>{if(field.value.trim())clearFieldError(field);});
  field.addEventListener('change',()=>{if(field.value.trim())clearFieldError(field);});
});
const formStatus=document.getElementById('form-status');
const submitButton=document.getElementById('enquiry-submit');
enquiryForm.addEventListener('submit',async e=>{
  e.preventDefault();
  formStatus.className='form-status';
  formStatus.textContent='';
  let firstInvalid=null;
  requiredFields.forEach(item=>{
    const field=document.getElementById(item.id);
    if(!field.value.trim()){
      showFieldError(field,item.message);
      if(!firstInvalid)firstInvalid=field;
    }else{
      clearFieldError(field);
    }
  });
  const emailField=document.getElementById('email');
  clearFieldError(emailField);
  if(emailField.value.trim() && !emailField.checkValidity()){
    showFieldError(emailField,'Please enter a valid email address or leave it blank.');
    if(!firstInvalid)firstInvalid=emailField;
  }
  if(firstInvalid){firstInvalid.focus();return;}
  submitButton.disabled=true;
  submitButton.innerHTML='<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>&nbsp; Sending...';
  try{
    const formData=new FormData(enquiryForm);
    const payload=Object.fromEntries(formData.entries());
    const response=await fetch('https://formsubmit.co/ajax/abhishek@absenterprisesgroup.com',{
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify(payload)
    });
    const result=await response.json();
    if(!response.ok || result.success !== 'true')throw new Error(result.message || 'Unable to send your enquiry right now. Please try again.');
    formStatus.className='form-status success';
    formStatus.textContent='Thank you! Your enquiry has been submitted successfully.';
    enquiryForm.reset();
    requiredFields.forEach(item=>clearFieldError(document.getElementById(item.id)));
    clearFieldError(emailField);
  }catch(error){
    formStatus.className='form-status error';
    formStatus.textContent=error.message || 'Something went wrong. Please try again or email abhishek@absenterprisesgroup.com.';
  }finally{
    submitButton.disabled=false;
    submitButton.innerHTML='<i class="fa-regular fa-paper-plane" aria-hidden="true"></i>&nbsp; Send Enquiry';
  }
});
