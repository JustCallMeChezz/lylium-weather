const style = document.createElement('style');
style.textContent = `
:root {
  --md-sys-color-primary:#b084cc;
  --md-sys-color-on-primary:#fff;
  --md-sys-color-surface:#f4e9f9;
  --md-sys-color-on-surface:#5c3b8c;
  --md-sys-color-surface-variant:#f9f5fb;
  --title-color:#a676d1;
}
body {
  margin:0;
  font-family:"Short Stack",cursive;
  display:flex;
  flex-direction:column;
  min-height:100vh;
  background:var(--md-sys-color-surface);
  color:var(--md-sys-color-on-surface);
  padding:16px;
  font-size:0.8em;
  box-sizing:border-box;
}
main.content {
  flex:1;
  display:flex;
  flex-direction:column;
  gap:24px;
  overflow-y:auto;
  padding-bottom:80px;
}
md-card {
  padding:20px;
  border-radius:32px;
  background:var(--md-sys-color-surface-variant);
  border:none;
  text-align:center;
  opacity:0;
  animation:fadepulse 1.4s ease-in-out infinite alternate;
}
body.loaded md-card {
  opacity:1!important;
  animation:none!important;
}
@keyframes fadepulse {
  0%{opacity:0.35}
  100%{opacity:0.95}
}
body:not(.loaded) md-card * {
  visibility:hidden;
}
#weatherCard {
  aspect-ratio:1/1;
  display:flex;
  align-items:center;
  justify-content:center;
  flex-direction:column;
}
.google-sans-flex-temp {
  font-family:"Google Sans Flex",sans-serif;
  font-size:100px;
  font-variation-settings:"wght"600,"wdth"100,"slnt"0,"ROND"400;
}
.google-sans-flex-text {
  font-family:"Google Sans Flex",sans-serif;
  font-variation-settings:"wght"400,"wdth"100,"slnt"0,"ROND"200;
}
.search-wrapper {
  width:70%;
  max-width:500px;
  margin:16px auto 8px;
  display:flex;
  align-items:center;
  background:var(--md-sys-color-surface-variant);
  border-radius:50px;
  padding:16px 20px;
}
.search-wrapper .material-icons {
  margin-right:8px;
  font-size:24px;
}
#city {
  border:none;
  outline:none;
  flex:1;
  background:transparent;
  font-size:18px;
  font-family:"Google Sans Flex";
  font-variation-settings:"wght"400,"ROND"200;
}
#suggest {
  max-width:500px;
  margin:0 auto;
  border-radius:12px;
  background:#e7d8f4;
  overflow:hidden;
  font-family:"Google Sans Flex";
}
#suggest div:hover { background:#d9bff2 }
#hourly, #daily {
  display:flex;
  gap:15px;
  padding-bottom:10px;
  overflow-x:auto;
  font-family:"Google Sans Flex";
}
#hourly::-webkit-scrollbar, #daily::-webkit-scrollbar { display:none }
#hourly div, #daily div { min-width:60px; text-align:center; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px; }
#hourly div span, #daily div span {
  font-size: 3em;
  background: linear-gradient(to top, #d6a6e0, #b084cc);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
#daily div div:last-child {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.short-stack-text {
  font-family:"Short Stack";
  font-weight:bold;
  font-size:1.1em;
}
h3 {
  display:flex;
  align-items:center;
  gap:8px;
  justify-content:center;
}
h3 .material-icons {
  font-size:20px;
}
.info-row {
  display:flex;
  gap:16px;
  justify-content:space-between;
}
.info-box {
  flex:1;
  background:var(--md-sys-color-surface);
  border-radius:16px;
  padding:16px;
  display:flex;
  flex-direction:column;
  align-items:center;
  text-align:center;
}
.info-box .material-icons {
  font-size:36px;
  margin-bottom:4px;
  color:var(--md-sys-color-primary);
}
.vertical-info {
  display:flex;
  flex-direction:column;
  gap:16px;
}
.pressure-wrap {
  display:flex;
  align-items:center;
  gap:20px;
  justify-content:center;
  flex-wrap:wrap;
}
.pressure-circle {
  width:120px;
  height:120px;
  border-radius:50%;
  background:#efe3f7;
  display:flex;
  align-items:center;
  justify-content:center;
  font-family:"Short Stack";
  font-weight:bold;
  position:relative;
  flex-shrink:0;
}
.pressure-ring {
  position:absolute;
  top:0;
  left:0;
  width:100px;
  height:100px;
  border-radius:100%;
  border:12px solid #c5a1e5;
  mask:conic-gradient(#000 var(--p), transparent 0);
  -webkit-mask:conic-gradient(#000 var(--p), transparent 0);
}
.humidity-box {
  width:120px;
  height:120px;
  border-radius:24px;
  overflow:hidden;
  background:var(--md-sys-color-surface);
  position:relative;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  font-family:"Short Stack";
  font-weight:bold;
  padding:0;
}
.humidity-fill {
  position:absolute;
  bottom:0;
  left:0;
  width:100%;
  background: linear-gradient(to top, #c5a1e5, #e7d8f4);
  height:0%;
  transition:height 0.6s ease-in-out;
  z-index:0;
  border-radius:12px 12px 0 0;
}
.humidity-box span,
.humidity-box .short-stack-text,
.humidity-box .humidity-title {
  position:relative;
  z-index:1;
  font-size:20px;
  text-align:center;
}
#lylium-btn {
	position: fixed;
	bottom: 20px;
	left: 20px;
	background: linear-gradient(to top, #c5a1e5, #e7d8f4);
	font-size: 1.2em;
	padding: 10px 16px;
	border: none;
	border-radius: 999px;
	cursor: pointer;
	z-index: 1000;
	outline: none;
	-webkit-tap-highlight-color: transparent;
}
#lylium-btn i {
	color:var(--md-sys-color-primary);
}
#lylium-modal {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	backdrop-filter: blur(8px);
	-webkit-backdrop-filter: blur(8px);
	display: flex;
	align-items: center;
	justify-content: center;
	opacity: 0;
	visibility: hidden;
	transition: opacity 0.3s ease, visibility 0.3s ease;
	z-index: 999;
}
#lylium-modal.show {
	opacity: 1;
	visibility: visible;
}
.lylium-content {
	width: 90%;
	max-width: 600px;
	height: 80%;
	background: white;
	border-radius: 24px;
	overflow: hidden;
	margin: 10px;
	box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
.lylium-content iframe {
	width: 100%;
	height: 100%;
	border: none;
}
footer.bottomTitle {
  text-align:center;
  font-size:16px;
  color:#c3a2e1;
  margin-top:12px;
  display:flex;
  justify-content:center;
  align-items:center;
  gap:4px;
}
footer.bottomTitle .material-icons { font-size:18px; }
`;
document.head.appendChild(style);
// made with ♡ by lily