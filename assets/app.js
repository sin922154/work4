/* 齐民要术校园拼单平台 — 全站共享脚本
   导航、页脚、本地存储、工具函数。无后端，数据保存在浏览器 localStorage。 */
(function () {
  'use strict';

  var NAV = [
    { label: '首页', href: 'index.html' },
    { label: '拼单广场', href: 'plaza.html' },
    { label: '发布拼单', href: 'create.html' },
    { label: '我的', href: 'mine.html' },
    { label: '规则与帮助', href: 'help.html' }
  ];

  function current() {
    var f = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (!f) f = 'index.html';
    return f;
  }

  function buildHeader() {
    var cur = current();
    var active = {
      'index.html': '首页', 'plaza.html': '拼单广场', 'detail.html': '拼单广场',
      'create.html': '发布拼单', 'mine.html': '我的', 'profile.html': '我的',
      'credit.html': '我的', 'orders.html': '我的', 'help.html': '规则与帮助',
      'rules.html': '规则与帮助', 'guide.html': '规则与帮助'
    }[cur] || '首页';
    var user = store.get('qmzy_profile') || {};
    var navHtml = NAV.map(function (n) {
      return '<a href="' + n.href + '"' + (n.label === active ? ' class="active"' : '') + '>' + n.label + '</a>';
    }).join('');
    var header =
      '<header class="site-header">' +
        '<a class="brand" href="index.html"><span class="logo">齐</span>' +
          '<span>齐民要术<span class="sub">校园拼单</span></span></a>' +
        '<nav class="nav">' + navHtml +
          '<span class="user-chip">' + esc(user.nickname || '同学') + '</span>' +
        '</nav>' +
      '</header>' +
      '<nav class="mobile-tabbar">' +
        NAV.map(function (n) {
          return '<a href="' + n.href + '"' + (n.label === active ? ' class="active"' : '') + '>' + n.label + '</a>';
        }).join('') +
      '</nav>';
    var holder = document.getElementById('site-header');
    if (holder) holder.innerHTML = header;
  }

  function buildFooter() {
    var footer =
      '<footer class="site-footer">' +
        '<div>齐民要术校园拼单平台　|　平台仅提供拼单信息撮合服务，不直接处理交易支付。</div>' +
        '<div class="links"><a href="rules.html">平台规则</a><a href="guide.html">帮助指引</a><a href="rules.html#privacy">隐私政策</a></div>' +
      '</footer>';
    var holder = document.getElementById('site-footer');
    if (holder) holder.innerHTML = footer;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var store = {
    get: function (key, fallback) {
      try {
        var raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : (fallback !== undefined ? fallback : null);
      } catch (e) { return fallback !== undefined ? fallback : null; }
    },
    set: function (key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch (e) { return false; }
    }
  };

  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  // 全部拼单 = 原始95条 + 用户本地发布
  function allPindan() {
    var base = (window.PINDAN_DATA || []).slice();
    var created = store.get('qmzy_created', []) || [];
    return created.concat(base);
  }
  function findPindan(id) {
    var list = allPindan();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function formatDeadline(d) {
    return d && d.deadlineTime ? (d.deadlineTime + ' 截止') : (d && d.deadline ? d.deadline : '人满即截止');
  }

  window.QMZY = {
    NAV: NAV, esc: esc, store: store, toast: toast,
    allPindan: allPindan, findPindan: findPindan, formatDeadline: formatDeadline,
    current: current
  };

  document.addEventListener('DOMContentLoaded', function () {
    buildHeader();
    buildFooter();
  });
})();
