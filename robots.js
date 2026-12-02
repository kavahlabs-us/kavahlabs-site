// Kavah Labs — robozinhos dos agentes (usado na página de boas-vindas)
(function () {
  var ICON = {
    headset: '<path d="M-14 4v-4a14 14 0 0 1 28 0v4" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><rect x="-18" y="2" width="8" height="12" rx="3" fill="#fff"/><rect x="10" y="2" width="8" height="12" rx="3" fill="#fff"/><path d="M14 14q0 8-10 8" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>',
    chat: '<path d="M-16-12h32a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5h-18l-9 8v-8h-5a5 5 0 0 1-5-5v-14a5 5 0 0 1 5-5z" fill="#fff"/><circle cx="-8" cy="0" r="2.6" fill="C"/><circle cx="0" cy="0" r="2.6" fill="C"/><circle cx="8" cy="0" r="2.6" fill="C"/>',
    box: '<path d="M0-16L17-8V10L0 18L-17 10V-8z" fill="#fff"/><path d="M-17-8L0 0L17-8M0 0V18" fill="none" stroke="C" stroke-width="2.5" stroke-linejoin="round"/>',
    camera: '<rect x="-18" y="-10" width="36" height="25" rx="5" fill="#fff"/><rect x="-7" y="-15" width="14" height="7" rx="2" fill="#fff"/><circle cx="0" cy="2.5" r="8" fill="C"/><circle cx="0" cy="2.5" r="4" fill="#fff"/>',
    pen: '<g transform="rotate(-45)"><rect x="-5" y="-20" width="10" height="30" rx="2" fill="#fff"/><path d="M-5 10L0 20L5 10z" fill="#fff"/><rect x="-5" y="-14" width="10" height="3" fill="C"/></g>',
    megaphone: '<path d="M-16-6h8l18-10v32l-18-10h-8z" fill="#fff"/><rect x="-12" y="6" width="6" height="11" rx="2" fill="#fff"/><path d="M15-6q5 6 0 12" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>',
    coin: '<circle r="17" fill="#fff"/><text y="7" text-anchor="middle" font-family="Sora,sans-serif" font-weight="700" font-size="20" fill="C">$</text>',
    check: '<rect x="-14" y="-17" width="28" height="35" rx="4" fill="#fff"/><rect x="-6" y="-20" width="12" height="6" rx="2" fill="#fff" stroke="C" stroke-width="2"/><path d="M-8-5l3 3l5-6M-8 7l3 3l5-6" fill="none" stroke="C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M3-4h5M3 8h5" stroke="C" stroke-width="2.4" stroke-linecap="round"/>'
  };

  var AGENTS = {
    coordinator: { c: "#8B74FF", l: "#EEEAFF", i: "headset" },
    organization: { c: "#C08A5E", l: "#F5ECE5", i: "check" },
    content: { c: "#F59A3C", l: "#FEF0E2", i: "camera" },
    copy: { c: "#4B93E6", l: "#E5F0FC", i: "pen" },
    sales: { c: "#E85A5A", l: "#FCE8E8", i: "megaphone" },
    finance: { c: "#3DB065", l: "#E4F5E9", i: "coin" },
    operations: { c: "#22B39C", l: "#E3F6F2", i: "box" },
    whatsapp: { c: "#E2568A", l: "#FDEAF0", i: "chat" }
  };
  function robot(key) {
    var a = AGENTS[key], c = a.c, l = a.l;
    var ic = ICON[a.i].replace(/"C"/g, '"' + c + '"');
    return '<svg class="robot" viewBox="0 0 200 220" aria-hidden="true">' +
      '<ellipse cx="100" cy="212" rx="56" ry="6" fill="#000" opacity=".35"/>' +
      '<line x1="100" y1="34" x2="100" y2="16" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle class="bulb" cx="100" cy="13" r="8" fill="' + c + '"/>' +
      '<rect x="34" y="62" width="14" height="28" rx="6" fill="' + c + '"/><rect x="152" y="62" width="14" height="28" rx="6" fill="' + c + '"/>' +
      '<rect x="44" y="32" width="112" height="86" rx="30" fill="' + l + '" stroke="' + c + '" stroke-width="4"/>' +
      '<rect x="58" y="46" width="84" height="56" rx="20" fill="#1b1a20"/>' +
      '<g class="eyes"><ellipse cx="82" cy="70" rx="8" ry="10" fill="#fff"/><ellipse cx="118" cy="70" rx="8" ry="10" fill="#fff"/>' +
      '<circle cx="84" cy="67" r="3" fill="#1b1a20"/><circle cx="120" cy="67" r="3" fill="#1b1a20"/></g>' +
      '<path d="M88 88q12 9 24 0" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>' +
      '<circle cx="68" cy="86" r="5" fill="' + c + '" opacity=".6"/><circle cx="132" cy="86" r="5" fill="' + c + '" opacity=".6"/>' +
      '<rect x="88" y="116" width="24" height="10" rx="3" fill="' + c + '"/>' +
      '<path class="arm-l" d="M54 140q-18 8-20 34" fill="none" stroke="' + c + '" stroke-width="11" stroke-linecap="round"/>' +
      '<path class="arm-r" d="M146 140q18 8 20 34" fill="none" stroke="' + c + '" stroke-width="11" stroke-linecap="round"/>' +
      '<circle cx="34" cy="178" r="9" fill="' + l + '" stroke="' + c + '" stroke-width="3.5"/><circle cx="166" cy="178" r="9" fill="' + l + '" stroke="' + c + '" stroke-width="3.5"/>' +
      '<rect x="56" y="124" width="88" height="80" rx="26" fill="' + l + '" stroke="' + c + '" stroke-width="4"/>' +
      '<circle cx="100" cy="163" r="27" fill="' + c + '"/><g transform="translate(100 163)">' + ic + '</g></svg>';
  }

  window.kavahRobot = robot;
})();
