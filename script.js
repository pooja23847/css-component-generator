// ============================================
// PART 1 — TAB SWITCHING
// ============================================

function switchTab(tabName, clickedTab) {
  // Sabhi sections hide karo
  document.querySelectorAll('.section').forEach(sec => {
    sec.classList.remove('active')
  })

  // Sabhi tabs se active class hatao
  document.querySelectorAll('.tab').forEach(tab => {
    tab.classList.remove('active')
  })

  // Sirf selected section dikhao
  document.getElementById(tabName).classList.add('active')

  // Sirf clicked tab ko active karo
  clickedTab.classList.add('active')
}


// ============================================
// PART 2 — BOX GENERATOR
// ============================================

function updateBox() {
  // Sabhi controls ki values lo
  const bg          = document.getElementById('boxBg').value
  const radius      = document.getElementById('boxRadius').value
  const padding     = document.getElementById('boxPadding').value
  const shadow      = document.getElementById('boxShadow').value
  const shadowColor = document.getElementById('boxShadowColor').value
  const opacity     = document.getElementById('boxOpacity').value / 100
  const border      = document.getElementById('boxBorder').value
  const borderColor = document.getElementById('boxBorderColor').value
  const textColor   = document.getElementById('boxTextColor').value
  const bottomText  = document.getElementById('boxBottomText').value

  // Slider value labels update karo
  document.getElementById('boxRadiusVal').textContent  = radius
  document.getElementById('boxPaddingVal').textContent = padding
  document.getElementById('boxShadowVal').textContent  = shadow
  document.getElementById('boxOpacityVal').textContent = opacity.toFixed(2)
  document.getElementById('boxBorderVal').textContent  = border

  // Shadow color ko hex se rgb mein convert karo
  const r = parseInt(shadowColor.slice(1,3), 16)
  const g = parseInt(shadowColor.slice(3,5), 16)
  const b = parseInt(shadowColor.slice(5,7), 16)

  // Live preview update karo
  const preview = document.getElementById('boxPreview')
  preview.style.backgroundColor = bg
  preview.style.borderRadius    = radius + 'px'
  preview.style.padding         = padding + 'px'
  preview.style.boxShadow       = `0 4px ${shadow}px rgba(${r},${g},${b},${opacity})`
  preview.style.border          = `${border}px solid ${borderColor}`
  preview.style.color           = textColor
  document.getElementById('boxCustomText').textContent = bottomText

  // CSS code generate karo
  const code = `<!-- HTML -->
<div class="card">
  <h3>Card Title</h3>
  <p>This is your card component.</p>
  <p class="custom-text">${bottomText}</p>
</div>

/* CSS */
.card {
  background-color: ${bg};
  border-radius: ${radius}px;
  padding: ${padding}px;
  box-shadow: 0 4px ${shadow}px rgba(${r}, ${g}, ${b}, ${opacity.toFixed(2)});
  border: ${border}px solid ${borderColor};
  color: ${textColor};
}
.card .custom-text {
  font-weight: 600;
  margin-bottom: 0;
}`

  document.getElementById('boxCode').textContent = code
}

// Box ke sabhi inputs pe listener lagao
document.getElementById('boxBg').addEventListener('input', updateBox)
document.getElementById('boxRadius').addEventListener('input', updateBox)
document.getElementById('boxPadding').addEventListener('input', updateBox)
document.getElementById('boxShadow').addEventListener('input', updateBox)
document.getElementById('boxShadowColor').addEventListener('input', updateBox)
document.getElementById('boxOpacity').addEventListener('input', updateBox)
document.getElementById('boxBorder').addEventListener('input', updateBox)
document.getElementById('boxBorderColor').addEventListener('input', updateBox)
document.getElementById('boxTextColor').addEventListener('input', updateBox)
document.getElementById('boxBottomText').addEventListener('input', updateBox)


// ============================================
// PART 3 — HEADER GENERATOR
// ============================================

function updateHeader() {
  // Controls se values lo
  const logo    = document.getElementById('headerLogo').value
  const links   = document.getElementById('headerLinks').value
  const bg      = document.getElementById('headerBg').value
  const text    = document.getElementById('headerText').value
  const padding = document.getElementById('headerPad').value
  const font    = document.getElementById('headerFont').value
  const sticky  = document.getElementById('headerSticky').value

  // Slider labels update karo
  document.getElementById('headerPadVal').textContent  = padding
  document.getElementById('headerFontVal').textContent = font

  // Links ko array mein convert karo
  const linkArray = links.split(',').map(l => l.trim())

  // Links ka HTML banao
  const linksHTML = linkArray.map(link =>
    `<a href="#" style="color:${text}; 
    text-decoration:none; 
    font-size:${font}px;
    margin-left:20px">${link}</a>`
  ).join('')

  // Preview mein header dikhao
  document.getElementById('headerPreview').innerHTML = `
    <header style="
      background:${bg};
      padding:${padding}px 24px;
      display:flex;
      justify-content:space-between;
      align-items:center;
      position:${sticky};
      top:0;
      border-radius:8px;
    ">
      <div style="font-size:${parseInt(font)+4}px; 
        font-weight:700; color:${text}">
        ${logo}
      </div>
      <nav>${linksHTML}</nav>
    </header>
  `

  // Code generate karo
  const code = `<!-- HTML -->
<header class="header">
  <div class="logo">${logo}</div>
  <nav>
    ${linkArray.map(l => `<a href="#">${l}</a>`).join('\n    ')}
  </nav>
</header>

/* CSS */
.header {
  background: ${bg};
  padding: ${padding}px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: ${sticky};
  top: 0;
}
.header .logo {
  font-size: ${parseInt(font)+4}px;
  font-weight: 700;
  color: ${text};
}
.header nav a {
  color: ${text};
  text-decoration: none;
  font-size: ${font}px;
  margin-left: 20px;
}`

  document.getElementById('headerCode').textContent = code
}

// Header inputs pe listeners
document.getElementById('headerBg').addEventListener('input', updateHeader)
document.getElementById('headerText').addEventListener('input', updateHeader)
document.getElementById('headerPad').addEventListener('input', updateHeader)
document.getElementById('headerFont').addEventListener('input', updateHeader)


// ============================================
// PART 4 — FOOTER GENERATOR
// ============================================

function updateFooter() {
  const cols    = document.getElementById('footerCols').value
  const col1    = document.getElementById('footerCol1').value
  const col2    = document.getElementById('footerCol2').value
  const col3    = document.getElementById('footerCol3').value
  const bg      = document.getElementById('footerBg').value
  const text    = document.getElementById('footerText').value
  const copy    = document.getElementById('footerCopy').value
  const padding = document.getElementById('footerPad').value

  document.getElementById('footerPadVal').textContent = padding

  // Kitne columns select kiye uspe columns banao
  const colsData = [col1, col2, col3].slice(0, parseInt(cols))

  const colsHTML = colsData.map(col => `
    <div style="flex:1; padding: 0 16px;">
      <h4 style="color:${text}; 
        margin-bottom:12px; 
        font-size:15px">${col}</h4>
      <p style="color:${text}; 
        opacity:0.7; 
        font-size:13px; 
        line-height:1.6">
        Add your content here
      </p>
    </div>
  `).join('')

  // Preview update karo
  document.getElementById('footerPreview').innerHTML = `
    <footer style="
      background:${bg};
      padding:${padding}px 24px;
      border-radius:8px;
    ">
      <div style="
        display:flex; 
        gap:16px; 
        margin-bottom:24px">
        ${colsHTML}
      </div>
      <div style="
        border-top:1px solid rgba(255,255,255,0.1);
        padding-top:16px;
        text-align:center;
        color:${text};
        opacity:0.7;
        font-size:13px">
        ${copy}
      </div>
    </footer>
  `

  // Code generate karo
  const code = `<!-- HTML -->
<footer class="footer">
  <div class="footer-grid">
    ${colsData.map(col => 
      `<div class="footer-col">
      <h4>${col}</h4>
      <p>Add your content here</p>
    </div>`).join('\n    ')}
  </div>
  <div class="footer-bottom">${copy}</div>
</footer>

/* CSS */
.footer {
  background: ${bg};
  padding: ${padding}px 24px;
}
.footer-grid {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}
.footer-col h4 {
  color: ${text};
  margin-bottom: 12px;
}
.footer-col p {
  color: ${text};
  opacity: 0.7;
  font-size: 13px;
}
.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.1);
  padding-top: 16px;
  text-align: center;
  color: ${text};
  opacity: 0.7;
}`

  document.getElementById('footerCode').textContent = code
}


// ============================================
// PART 5 — COPY BUTTON
// ============================================

// ============================================
// PART 5 - BUTTON GENERATOR
// ============================================

function getButtonShadow(type, bg) {
  if (type === 'none') return 'none'
  if (type === 'strong') return `0 10px 28px ${bg}66`
  return `0 6px 18px ${bg}44`
}

function updateButton() {
  const text = document.getElementById('btnText').value
  const bg = document.getElementById('btnBg').value
  const textColor = document.getElementById('btnTextColor').value
  const radius = document.getElementById('btnRadius').value
  const padX = document.getElementById('btnPadX').value
  const padY = document.getElementById('btnPadY').value
  const font = document.getElementById('btnFont').value
  const shadowType = document.getElementById('btnShadow').value
  const shadow = getButtonShadow(shadowType, bg)

  document.getElementById('btnRadiusVal').textContent = radius
  document.getElementById('btnPadXVal').textContent = padX
  document.getElementById('btnPadYVal').textContent = padY
  document.getElementById('btnFontVal').textContent = font

  const preview = document.getElementById('buttonPreview')
  preview.textContent = text
  preview.style.backgroundColor = bg
  preview.style.color = textColor
  preview.style.borderRadius = radius + 'px'
  preview.style.padding = `${padY}px ${padX}px`
  preview.style.fontSize = font + 'px'
  preview.style.boxShadow = shadow

  const code = `<!-- HTML -->
<button class="btn">${text}</button>

/* CSS */
.btn {
  background: ${bg};
  color: ${textColor};
  border: none;
  border-radius: ${radius}px;
  padding: ${padY}px ${padX}px;
  font-size: ${font}px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: ${shadow};
  transition: transform 0.2s, box-shadow 0.2s;
}
.btn:hover {
  transform: translateY(-2px);
}`

  document.getElementById('buttonCode').textContent = code
}

document.getElementById('btnText').addEventListener('input', updateButton)
document.getElementById('btnBg').addEventListener('input', updateButton)
document.getElementById('btnTextColor').addEventListener('input', updateButton)
document.getElementById('btnRadius').addEventListener('input', updateButton)
document.getElementById('btnPadX').addEventListener('input', updateButton)
document.getElementById('btnPadY').addEventListener('input', updateButton)
document.getElementById('btnFont').addEventListener('input', updateButton)
document.getElementById('btnShadow').addEventListener('change', updateButton)


// ============================================
// PART 6 - PRICING CARD GENERATOR
// ============================================

function updatePricing() {
  const plan = document.getElementById('pricePlan').value
  const amount = document.getElementById('priceAmount').value
  const subtitle = document.getElementById('priceSubtitle').value
  const features = document.getElementById('priceFeatures').value
    .split(',')
    .map(item => item.trim())
    .filter(Boolean)
  const button = document.getElementById('priceButton').value
  const bg = document.getElementById('priceBg').value
  const accent = document.getElementById('priceAccent').value
  const text = document.getElementById('priceText').value
  const radius = document.getElementById('priceRadius').value

  document.getElementById('priceRadiusVal').textContent = radius

  const featuresHTML = features.map(item => `<li>${item}</li>`).join('')
  const featuresCode = features.map(item => `    <li>${item}</li>`).join('\n')

  document.getElementById('pricingPreview').innerHTML = `
    <div class="price-card-preview" style="
      background:${bg};
      color:${text};
      border-radius:${radius}px;
      border:1px solid ${accent}33;
      box-shadow:0 12px 35px rgba(0,0,0,0.18);
    ">
      <div class="price-badge" style="background:${accent};">Popular</div>
      <h3>${plan}</h3>
      <p>${subtitle}</p>
      <div class="price-amount" style="color:${accent};">${amount}<span>/mo</span></div>
      <ul>${featuresHTML}</ul>
      <button style="background:${accent}; color:#ffffff;">${button}</button>
    </div>
  `

  const code = `<!-- HTML -->
<div class="pricing-card">
  <div class="badge">Popular</div>
  <h3>${plan}</h3>
  <p>${subtitle}</p>
  <div class="price">${amount}<span>/mo</span></div>
  <ul>
${featuresCode}
  </ul>
  <button>${button}</button>
</div>

/* CSS */
.pricing-card {
  background: ${bg};
  color: ${text};
  border: 1px solid ${accent}33;
  border-radius: ${radius}px;
  padding: 28px;
  max-width: 320px;
  box-shadow: 0 12px 35px rgba(0,0,0,0.18);
}
.pricing-card .badge {
  background: ${accent};
  color: #ffffff;
  display: inline-block;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
}
.pricing-card .price {
  color: ${accent};
  font-size: 38px;
  font-weight: 800;
  margin: 18px 0;
}
.pricing-card .price span {
  font-size: 14px;
  font-weight: 500;
}
.pricing-card ul {
  padding-left: 18px;
  line-height: 1.9;
}
.pricing-card button {
  width: 100%;
  margin-top: 22px;
  padding: 12px 18px;
  background: ${accent};
  color: #ffffff;
  border: none;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;
}`

  document.getElementById('pricingCode').textContent = code
}

document.getElementById('pricePlan').addEventListener('input', updatePricing)
document.getElementById('priceAmount').addEventListener('input', updatePricing)
document.getElementById('priceSubtitle').addEventListener('input', updatePricing)
document.getElementById('priceFeatures').addEventListener('input', updatePricing)
document.getElementById('priceButton').addEventListener('input', updatePricing)
document.getElementById('priceBg').addEventListener('input', updatePricing)
document.getElementById('priceAccent').addEventListener('input', updatePricing)
document.getElementById('priceText').addEventListener('input', updatePricing)
document.getElementById('priceRadius').addEventListener('input', updatePricing)


function copyCode(elementId) {
  const code = document.getElementById(elementId).textContent
  navigator.clipboard.writeText(code).then(() => {
    alert('✅ Code copied!')
  })
}


// ============================================
// PART 6 — PAGE LOAD PE SAB INITIALIZE KARO
// ============================================

updateBox()
updateHeader()
updateFooter()
updateButton()
updatePricing()
