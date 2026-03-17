document.getElementById('y').textContent = new Date().getFullYear();

const AMAZON_EBOOK_URL = "https://www.amazon.com/dp/B0GJN56DB9/ref=sr_1_8?dib=eyJ2IjoiMSJ9.W8LipnNz3OvzdzJa89y8N_DYviw3dCI7_J6nW5FTilNWMrw_NMkJGnmo09QTGAvDi_t10XsQ-AI72pqW5sPkkGT-8Ey5ubg12djsRafWcbRXkqmB_nh6bMnnt1RHvsmFnHDa08NSxHNKbuwG3AmpzuaOX_fHW0XELYzEtLcLEwM.GrsjOofHTppzNPjO2pAfKeuwdMl3RQbL6EwaDvh965k&dib_tag=se&qid=1769285309&refinements=p_27%3ABruce+Walker&s=digital-text&sr=1-8";
const AMAZON_PAPERBACK_URL = "https://www.amazon.com/dp/B0GJMQ7N8F/ref=sr_1_2?crid=26ZO6LWRKSAF9&dib=eyJ2IjoiMSJ9.GZ9WxmP_TSxO7McbwkDOvsYiA8oVb4vNRG_3qUAUM9M.itEr4ZNjwu987fme_mM4eSGDEWF_gzYHiwPL-tZgC1w&dib_tag=se&keywords=Before+the+light+was+spoken%2C+The+Shofar+and+the+Flame&nsdOptOutParam=true&qid=1769287733&s=books&sprefix=before+the+light+was+spoken%2C+the+shofar+and+the+flame%2Cstripbooks%2C182&sr=1-2";
const RETAIL_URL = "retail-locations.html";
const LIBRARY_URL = "library-availability.html";

[
  document.getElementById('ebookBtn'),
  document.getElementById('topEbookBtn')
].filter(Boolean).forEach(b => b.href = AMAZON_EBOOK_URL);

[
  document.getElementById('paperbackBtn'),
  document.getElementById('topPaperbackBtn')
].filter(Boolean).forEach(b => b.href = AMAZON_PAPERBACK_URL);

[
  document.getElementById('retailBtn'),
  document.getElementById('topRetailBtn')
].filter(Boolean).forEach(b => b.href = RETAIL_URL);

[
  document.getElementById('libraryBtn'),
  document.getElementById('topLibraryBtn')
].filter(Boolean).forEach(b => b.href = LIBRARY_URL);

let savedScrollY = 0;
let savedBodyTop = "";

function lockScroll() {
  savedScrollY = window.scrollY || document.documentElement.scrollTop;
  savedBodyTop = document.body.style.top;

  document.body.style.position = "fixed";
  document.body.style.top = `-${savedScrollY}px`;
  document.body.style.left = "0";
  document.body.style.right = "0";
  document.body.style.width = "100%";
}

function unlockScroll() {
  document.body.style.position = "";
  document.body.style.top = savedBodyTop || "";
  document.body.style.left = "";
  document.body.style.right = "";
  document.body.style.width = "";
  window.scrollTo(0, savedScrollY);
}

function setupModal(modalId, openId, closeId) {
  const modal = document.getElementById(modalId);
  const openBtn = document.getElementById(openId);
  const closeBtn = document.getElementById(closeId);

  function openModal(){
    modal.setAttribute('aria-hidden','false');
    lockScroll();
    closeBtn.focus();
  }

  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    unlockScroll();
    openBtn.focus();
  }

  openBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
  });
}

setupModal("backCoverModal", "openBackCover", "closeBackCover");
setupModal("coverModal", "openCover", "closeCover");
