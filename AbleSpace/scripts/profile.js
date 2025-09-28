(function(){
    const form = document.getElementById('profileForm');
    const saveBtn = document.getElementById('saveBtn');
    const resetBtn = document.getElementById('resetBtn');
  
    const fields = {
      firstName: document.getElementById('firstName'),
      lastName: document.getElementById('lastName'),
      phone: document.getElementById('phone'),
      email: document.getElementById('email'),
      dob: document.getElementById('dob'),
      currentPwd: document.getElementById('currentPwd'),
      newPwd: document.getElementById('newPwd'),
      confirmPwd: document.getElementById('confirmPwd'),
      subscribe: document.getElementById('subscribe')
    };
  
    const errors = {
      firstName: document.getElementById('err-firstName'),
      lastName: document.getElementById('err-lastName'),
      phone: document.getElementById('err-phone'),
      email: document.getElementById('err-email'),
      dob: document.getElementById('err-dob'),
      currentPwd: document.getElementById('err-currentPwd'),
      newPwd: document.getElementById('err-newPwd')
    };
  
    const modalBackdrop = document.getElementById('modalBackdrop');
    const previewRow = document.getElementById('previewRow');
    const modalCancel = document.getElementById('modalCancel');
    const modalConfirm = document.getElementById('modalConfirm');
    const toast = document.getElementById('toast');
  
    const changePwdToggle = document.getElementById('changePwdToggle');
    const pwdBlock = document.getElementById('pwdBlock');
  
    // Toggle password block
    changePwdToggle.addEventListener('click', function(e){
      e.preventDefault();
      pwdBlock.style.display = pwdBlock.style.display === 'none' ? 'block' : 'none';
    });
  
    // Toggle show/hide password buttons
    document.querySelectorAll('.toggle-pass').forEach(btn=>{
      btn.addEventListener('click', function(){
        const targetId = this.getAttribute('data-target');
        const input = document.getElementById(targetId);
        if(!input) return;
        if(input.type === 'password'){
          input.type = 'text';
          this.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
        } else {
          input.type = 'password';
          this.innerHTML = '<i class="fa-solid fa-eye"></i>';
        }
      });
    });
  
    // Basic validators
    function validateEmail(v){
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    }
    function validatePhone(v){
      // Accepts digits, spaces, +, -, parentheses; require at least 9 digits
      const digits = v.replace(/\D/g,'');
      return digits.length >= 9;
    }
  
    function clearErrors(){
      Object.values(errors).forEach(el=>{
        if(el) el.style.display='none';
      });
    }
  
    function validateAll(){
      clearErrors();
      let ok = true;
      if(!fields.firstName.value.trim()){
        errors.firstName.textContent = 'Ім\'я є обов\'язковим';
        errors.firstName.style.display = 'block';
        ok = false;
      }
      if(!fields.lastName.value.trim()){
        errors.lastName.textContent = 'Прізвище є обов\'язковим';
        errors.lastName.style.display = 'block';
        ok = false;
      }
      if(!validatePhone(fields.phone.value.trim())){
        errors.phone.textContent = 'Введіть коректний телефон';
        errors.phone.style.display = 'block';
        ok = false;
      }
      if(!validateEmail(fields.email.value.trim())){
        errors.email.textContent = 'Введіть коректний email';
        errors.email.style.display = 'block';
        ok = false;
      }
      if(!fields.dob.value){
        errors.dob.textContent = 'Оберіть дату народження';
        errors.dob.style.display = 'block';
        ok = false;
      }
      // If password block visible, validate new passwords
      if(pwdBlock.style.display !== 'none'){
        const newP = fields.newPwd.value;
        const confP = fields.confirmPwd.value;
        if(newP || confP){
          if(newP.length < 6){
            errors.newPwd.textContent = 'Новий пароль має бути мінімум 6 символів';
            errors.newPwd.style.display = 'block';
            ok = false;
          } else if(newP !== confP){
            errors.newPwd.textContent = 'Паролі не співпадають';
            errors.newPwd.style.display = 'block';
            ok = false;
          }
        }
      }
      return ok;
    }
  
    // Show modal with values
    function openPreview(){
      previewRow.innerHTML = '';
      const items = [
        {label: "Ім'я", value: fields.firstName.value},
        {label: "Прізвище", value: fields.lastName.value},
        {label: "Телефон", value: fields.phone.value},
        {label: "Email", value: fields.email.value},
        {label: "Дата народження", value: fields.dob.value},
        {label: "Підписка", value: fields.subscribe.checked ? "Так" : "Ні"}
      ];
      items.forEach(it=>{
        const div = document.createElement('div');
        div.className = 'preview-item';
        div.innerHTML = `<strong>${it.label}</strong><div style="margin-top:6px;color:#222">${it.value || '-'}</div>`;
        previewRow.appendChild(div);
      });
      modalBackdrop.classList.add('open');
      modalBackdrop.setAttribute('aria-hidden','false');
    }
  
    // Save to localStorage function
    function saveProfile(){
      const payload = {
        firstName: fields.firstName.value.trim(),
        lastName: fields.lastName.value.trim(),
        phone: fields.phone.value.trim(),
        email: fields.email.value.trim(),
        dob: fields.dob.value,
        subscribe: fields.subscribe.checked
      };
      // Note: passwords are not stored for security in this demo
      localStorage.setItem('userProfile', JSON.stringify(payload));
    }
  
    // Load existing profile (if any)
    function loadProfile(){
      const raw = localStorage.getItem('userProfile');
      if(!raw) return;
      try{
        const p = JSON.parse(raw);
        fields.firstName.value = p.firstName || '';
        fields.lastName.value = p.lastName || '';
        fields.phone.value = p.phone || '';
        fields.email.value = p.email || '';
        fields.dob.value = p.dob || '';
        fields.subscribe.checked = !!p.subscribe;
      }catch(e){}
    }
  
    // Toast helper
    function showToast(text = 'Збережено'){
      toast.textContent = text;
      toast.classList.add('show');
      setTimeout(()=>toast.classList.remove('show'), 2500);
    }
  
    // Events
    saveBtn.addEventListener('click', function(){
      if(validateAll()){
        openPreview();
      } else {
        // scroll to first error
        const firstErr = document.querySelector('.error[style*="display: block"]');
        if(firstErr){
          firstErr.scrollIntoView({behavior:'smooth',block:'center'});
        }
      }
    });
  
    modalCancel.addEventListener('click', function(){
      modalBackdrop.classList.remove('open');
      modalBackdrop.setAttribute('aria-hidden','true');
    });
  
    modalConfirm.addEventListener('click', function(){
      saveProfile();
      modalBackdrop.classList.remove('open');
      modalBackdrop.setAttribute('aria-hidden','true');
      showToast('Дані збережено');
    });
  
    // Reset button: clear form and local errors (does not delete stored profile)
    resetBtn.addEventListener('click', function(){
      clearErrors();
    });
  
    // Close modal when clicking backdrop outside modal
    modalBackdrop.addEventListener('click', function(e){
      if(e.target === modalBackdrop){
        modalBackdrop.classList.remove('open');
        modalBackdrop.setAttribute('aria-hidden','true');
      }
    });
  
    // Init
    loadProfile();
  
  })();