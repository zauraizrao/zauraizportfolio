document.addEventListener("DOMContentLoaded", () => {

  // ----------- Helper function -----------
  const elementToggleFunc = function (elem) {
    elem.classList.toggle("active");
  };

  // ----------- Testimonials modal logic -----------
  const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
  const modalContainer = document.querySelector("[data-modal-container]");
  const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
  const overlay = document.querySelector("[data-overlay]");

  const modalImg = document.querySelector("[data-modal-img]");
  const modalTitle = document.querySelector("[data-modal-title]");
  const modalText = document.querySelector("[data-modal-text]");

  const testimonialsModalFunc = function () {
    modalContainer?.classList.toggle("active");
    overlay?.classList.toggle("active");
  };

  testimonialsItem.forEach(item => {
    item.addEventListener("click", function () {
      modalImg.src = this.querySelector("[data-testimonials-avatar]")?.src || "";
      modalImg.alt = this.querySelector("[data-testimonials-avatar]")?.alt || "";
      modalTitle.innerHTML = this.querySelector("[data-testimonials-title]")?.innerHTML || "";
      modalText.innerHTML = this.querySelector("[data-testimonials-text]")?.innerHTML || "";
      testimonialsModalFunc();
    });
  });

  modalCloseBtn?.addEventListener("click", testimonialsModalFunc);
  overlay?.addEventListener("click", testimonialsModalFunc);


  // ----------- Custom select + filter logic -----------
  const select = document.querySelector("[data-select]");
  const selectItems = document.querySelectorAll("[data-select-item]");
  const selectValue = document.querySelector("[data-selecct-value]");
  const filterBtn = document.querySelectorAll("[data-filter-btn]");
  const filterItems = document.querySelectorAll("[data-filter-item]");

  const filterFunc = selectedValue => {
    filterItems.forEach(item => {
      if (selectedValue === "all" || selectedValue === item.dataset.category) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });
  };

  select?.addEventListener("click", () => elementToggleFunc(select));

  selectItems.forEach(item => {
    item.addEventListener("click", function () {
      const selectedValue = this.innerText.toLowerCase();
      selectValue.innerText = this.innerText;
      elementToggleFunc(select);
      filterFunc(selectedValue);
    });
  });

  let lastClickedBtn = filterBtn[0];

  filterBtn.forEach(btn => {
    btn.addEventListener("click", function () {
      const selectedValue = this.innerText.toLowerCase();
      selectValue.innerText = this.innerText;

      filterFunc(selectedValue);

      lastClickedBtn?.classList.remove("active");
      this.classList.add("active");

      lastClickedBtn = this;
    });
  });


  // ----------- Contact form validation -----------
  const form = document.querySelector("[data-form]");
  const formInputs = document.querySelectorAll("[data-form-input]");
  const formBtn = document.querySelector("[data-form-btn]");

  formInputs.forEach(input => {
    input.addEventListener("input", () => {
      if (form.checkValidity()) {
        formBtn.removeAttribute("disabled");
      } else {
        formBtn.setAttribute("disabled", "");
      }
    });
  });


  // ----------- NAVIGATION (FIXED - DESKTOP + MOBILE) -----------
  const navLinks = document.querySelectorAll("[data-nav-link]");
  const pages = document.querySelectorAll("[data-page]");

  navLinks.forEach((link, index) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      // Remove active classes
      navLinks.forEach(btn => btn.classList.remove("active"));
      pages.forEach(page => page.classList.remove("active"));

      // Add active classes
      this.classList.add("active");
      pages[index].classList.add("active");
    });
  });

});
