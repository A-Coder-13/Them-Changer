    function dark() {
    let nav = document.getElementById("nav");
    let page = document.getElementById("page");
    let footer = document.getElementById("footer");
    let them_btn = document.getElementById("them-btn");
    let modal = document.getElementById("modal")

    nav.classList.toggle("dark");
    footer.classList.toggle("dark");
    page.classList.toggle("darkbg");
    let isLight = them_btn.classList.toggle("btnlight");

    if (isLight) {
      them_btn.innerText = "Light";
    } else {
      them_btn.innerText = "Dark";
    }
  }


  function modalfunc() {
    let modal = document.getElementById("modal");
    let modalpage = document.getElementById("modalpage")

    modal.style.display = "block";
    modalpage.style.display = "block";
  }

  function closemodal() {
    let modal = document.getElementById("modal");
    let modalpage = document.getElementById("modalpage");

    modal.style.display = "none";
    modalpage.style.display = "none";

    loginf()
  }


  function loginf() {
    const modal_body = document.getElementById("modalbody");
    modal_body.innerHTML = `
      <h2>LOGIN</h2>
      <p>This is the login form content</p>
    `;
  }

  function signinf() {
    const modal_body = document.getElementById("modalbody");
    modal_body.innerHTML = `
      <h2>SIGN IN</h2>
      <p>This is the sign-in form content</p>
    `;
  }