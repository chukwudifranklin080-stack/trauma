(function(){
  /* ================= STORE DATA — edit names, prices and categories here ================= */
  var PHONE = "07033589958", PHONE_INTL = "2347033589958";

  // Collections. "featured: true" ones appear on the Services page.
  var CATS = [
    {key:"student",  name:"Student Finds",   desc:"Everything you need for school, study and success.", icon:"cap",    shape:"planner",  c:"#4FA593", bg:"#DDF0EA", featured:true},
    {key:"fashion",  name:"Fashion",         desc:"Stylish outfits and trendy looks for every mood.",   icon:"dress",  shape:"dress",    c:"#E07A5F", bg:"#FBE4DC", featured:true},
    {key:"makeup",   name:"Makeup & Beauty", desc:"Beauty products and tools for your glow up.",        icon:"brush",  shape:"brushes",  c:"#E9B77F", bg:"#FBEBDD", featured:true},
    {key:"gadgets",  name:"Gadgets",         desc:"Smart devices and accessories for a modern lifestyle.", icon:"phone", shape:"earbuds", c:"#5B7FB8", bg:"#E1E8F4", featured:true},
    {key:"aesthetic",name:"Aesthetic Finds", desc:"Cute, cozy and stylish lifestyle essentials.",       icon:"spark",  shape:"candle",   c:"#F2A272", bg:"#FDE9DC", featured:true},
    {key:"faith",    name:"Faith",           desc:"Bibles, journals and faith-filled inspiration.",     icon:"cross",  shape:"book",     c:"#0E5A4B", bg:"#DCEDE7", featured:true},
    {key:"wears",    name:"Wears",           desc:"Comfortable and stylish clothing for everyone.",     icon:"hanger", shape:"sweater",  c:"#C58B5C", bg:"#F3E3D5", featured:true},
    {key:"skincare", name:"Skincare",        desc:"Cleansers, serums and sun care for healthy skin.",   icon:"drop",   shape:"dropper",  c:"#F2A272", bg:"#FDE9DC"},
    {key:"haircare", name:"Haircare",        desc:"Oils, conditioners and tools for healthy hair.",     icon:"drop",   shape:"pump",     c:"#B9772F", bg:"#F6E6CF"},
    {key:"bodycare", name:"Body & Fragrance",desc:"Butters, lotions, soaps and scents.",                icon:"leaf",   shape:"jar",      c:"#D8A657", bg:"#F7EDD6"}
  ];

  var PRODUCTS = [
    {id:1,  name:"Shea & Cocoa Glow Body Butter", cat:"bodycare", size:"250 ml jar", price:6500, shape:"jar", c:"#E9B77F", bg:"#FBEBDD", tag:"Bestseller", trend:true},
    {id:2,  name:"Vitamin C Brightening Serum", cat:"skincare", size:"30 ml dropper", price:9500, shape:"dropper", c:"#F2A272", bg:"#FDE9DC", trend:true},
    {id:3,  name:"Matte Velvet Lipstick · Cocoa Red", cat:"makeup", size:"3.5 g", price:4000, shape:"lipstick", c:"#A3263A", bg:"#F6DDE0", tag:"New"},
    {id:4,  name:"Gentle Foaming Face Wash", cat:"skincare", size:"150 ml tube", price:5200, shape:"tube", c:"#4FA593", bg:"#DDF0EA"},
    {id:5,  name:"Even Tone Body Lotion", cat:"bodycare", size:"400 ml pump", price:7800, shape:"pump", c:"#D8A657", bg:"#F7EDD6"},
    {id:6,  name:"Pressed Powder · Warm Honey", cat:"makeup", size:"10 g compact", price:5500, shape:"compact", c:"#C58B5C", bg:"#F3E3D5"},
    {id:7,  name:"Oud Rose Eau de Parfum", cat:"bodycare", size:"50 ml", price:15000, shape:"perfume", c:"#7B4B8F", bg:"#ECE0F1", tag:"Premium"},
    {id:8,  name:"Daily SPF 50 Sunscreen", cat:"skincare", size:"50 ml tube", price:8500, shape:"tube", c:"#E8C14E", bg:"#FAF1D2"},
    {id:9,  name:"Black Soap Clarifying Bar", cat:"bodycare", size:"200 g", price:2500, shape:"soap", c:"#4A3B33", bg:"#E8E1DA"},
    {id:10, name:"Liquid Foundation · Deep Cocoa", cat:"makeup", size:"30 ml", price:9000, shape:"dropper", c:"#6E4430", bg:"#EEDFD6"},
    {id:26, name:"Moisture Leave-in Conditioner", cat:"haircare", size:"300 ml pump", price:5500, shape:"pump", c:"#B9772F", bg:"#F6E6CF"},
    {id:27, name:"Satin Sleep Bonnet", cat:"haircare", size:"One size", price:2500, shape:"bag", c:"#E79BA8", bg:"#FBE3E7"},
    {id:11, name:"Hair Growth Oil Blend", cat:"haircare", size:"100 ml", price:4800, shape:"dropper", c:"#3C8A56", bg:"#DDEEDF"},
    {id:12, name:"Vanilla Musk Body Mist", cat:"bodycare", size:"236 ml", price:6000, shape:"perfume", c:"#E79BA8", bg:"#FBE3E7"},
    {id:13, name:"Motivational Water Bottle", cat:"student", size:"1 litre, time markers", price:4500, shape:"bottle", c:"#4FA593", bg:"#DDF0EA", trend:true},
    {id:14, name:"Study Planner & Pen Set", cat:"student", size:"A5, undated", price:3500, shape:"planner", c:"#E07A5F", bg:"#FBE4DC"},
    {id:15, name:"Trendy Shoulder Bag", cat:"fashion", size:"Vegan leather", price:12000, shape:"bag", c:"#E07A5F", bg:"#FBE4DC", tag:"Hot", trend:true},
    {id:16, name:"Pleated Midi Dress", cat:"fashion", size:"Sizes S – XL", price:15000, shape:"dress", c:"#5B7FB8", bg:"#E1E8F4"},
    {id:17, name:"16pcs Makeup Brush Set", cat:"makeup", size:"With holder", price:7500, shape:"brushes", c:"#E9B77F", bg:"#FBEBDD", trend:true},
    {id:18, name:"Wireless Earbuds", cat:"gadgets", size:"Charging case", price:14000, shape:"earbuds", c:"#5B7FB8", bg:"#E1E8F4", trend:true},
    {id:19, name:"Selfie Ring Light", cat:"gadgets", size:"10 inch, with stand", price:6500, shape:"ringlight", c:"#9BB0D6", bg:"#E9EEF7"},
    {id:20, name:"Aesthetic Bubble Candle", cat:"aesthetic", size:"Scented, 8 cm", price:3500, shape:"candle", c:"#F2A272", bg:"#FDE9DC", trend:true},
    {id:21, name:"Faux Tulip Bouquet & Vase", cat:"aesthetic", size:"Room decor", price:5000, shape:"flowers", c:"#E79BA8", bg:"#FBE3E7"},
    {id:22, name:"Holy Bible · Beautiful Edition", cat:"faith", size:"KJV, gift cover", price:8000, shape:"book", c:"#0E5A4B", bg:"#DCEDE7", trend:true},
    {id:23, name:"Scripture Prayer Journal", cat:"faith", size:"A5, 120 pages", price:4000, shape:"planner", c:"#C9A86A", bg:"#F5EEDD"},
    {id:24, name:"Soft Knit Cardigan", cat:"wears", size:"Sizes S – XL", price:11000, shape:"sweater", c:"#C58B5C", bg:"#F3E3D5"},
    {id:25, name:"Oversized Cotton Tee", cat:"wears", size:"Unisex", price:6000, shape:"sweater", c:"#4FA593", bg:"#DDF0EA"}
  ];

  var SERVICES = [
    {name:"Bridal & Event Makeup", text:"Full glam for weddings, traditional marriage and owambe. Lashes included, trial on request.", from:"From ₦35,000", ico:"spark", feature:true},
    {name:"Everyday Makeup", text:"Soft, natural look for photo shoots, church, birthdays and outings.", from:"From ₦10,000", ico:"brush"},
    {name:"Skin Consultation", text:"We check your skin type and build a routine with products that suit you.", from:"Free with any purchase", ico:"drop"},
    {name:"Facials & Glow Treatment", text:"Deep cleanse, exfoliation and mask for a fresh, even glow.", from:"From ₦12,000", ico:"leaf"}
  ];

  /* ================= Helpers ================= */
  var $ = function(s, r){ return (r||document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
  var naira = function(n){ return "₦" + n.toLocaleString("en-NG"); };
  var catBy = function(k){ for(var i=0;i<CATS.length;i++) if(CATS[i].key===k) return CATS[i]; };
  var prodBy = function(id){ for(var i=0;i<PRODUCTS.length;i++) if(PRODUCTS[i].id===+id) return PRODUCTS[i]; };
  var wa = function(text){ return "https://wa.me/" + PHONE_INTL + "?text=" + encodeURIComponent(text); };
  var reduced = function(){ return matchMedia("(prefers-reduced-motion: reduce)").matches; };

  /* ================= Illustrated product art (swap for real photos later) ================= */
  function tulip(x,y,c){ return '<path d="M'+(x-6)+' '+y+'c0-8 4-12 6-14 2 2 6 6 6 14z" fill="'+c+'"/>'; }
  function shapes(shape, c){
    var D = "#1F2B27", G = "#C9A86A";
    var s = {
      jar:'<rect x="22" y="40" width="56" height="44" rx="10" fill="'+c+'"/><rect x="18" y="28" width="64" height="16" rx="6" fill="'+D+'"/><rect x="30" y="54" width="40" height="16" rx="4" fill="#fff" opacity=".85"/>',
      dropper:'<rect x="30" y="40" width="40" height="48" rx="10" fill="'+c+'"/><rect x="38" y="26" width="24" height="16" rx="3" fill="'+D+'"/><rect x="44" y="10" width="12" height="18" rx="6" fill="'+D+'"/><rect x="36" y="56" width="28" height="14" rx="3" fill="#fff" opacity=".85"/>',
      lipstick:'<rect x="34" y="52" width="32" height="38" rx="5" fill="'+D+'"/><rect x="38" y="38" width="24" height="16" rx="2" fill="'+G+'"/><path d="M40 38V20l20-8v26z" fill="'+c+'"/>',
      tube:'<path d="M28 14h44l-4 58H32z" fill="'+c+'"/><rect x="38" y="72" width="24" height="16" rx="3" fill="'+D+'"/><rect x="36" y="30" width="28" height="18" rx="3" fill="#fff" opacity=".85"/>',
      pump:'<rect x="28" y="38" width="44" height="52" rx="10" fill="'+c+'"/><rect x="42" y="24" width="16" height="16" fill="'+D+'"/><path d="M42 24h28v8H50" fill="'+D+'"/><rect x="36" y="56" width="28" height="16" rx="3" fill="#fff" opacity=".85"/>',
      compact:'<ellipse cx="50" cy="64" rx="36" ry="14" fill="'+D+'"/><ellipse cx="50" cy="58" rx="36" ry="14" fill="#2C3A35"/><ellipse cx="50" cy="57" rx="28" ry="9" fill="'+c+'"/><ellipse cx="50" cy="34" rx="34" ry="13" fill="#2C3A35" transform="rotate(-12 50 34)"/>',
      perfume:'<rect x="24" y="38" width="52" height="50" rx="12" fill="'+c+'" opacity=".9"/><rect x="40" y="26" width="20" height="14" fill="'+G+'"/><rect x="36" y="12" width="28" height="16" rx="4" fill="'+D+'"/><rect x="34" y="54" width="32" height="16" rx="3" fill="#fff" opacity=".85"/>',
      soap:'<rect x="16" y="44" width="68" height="34" rx="14" fill="'+c+'"/><rect x="16" y="40" width="68" height="30" rx="14" fill="'+c+'" opacity=".8"/><circle cx="34" cy="32" r="6" fill="#fff" opacity=".7"/><circle cx="46" cy="24" r="4" fill="#fff" opacity=".6"/><circle cx="58" cy="30" r="5" fill="#fff" opacity=".6"/>',
      bottle:'<rect x="34" y="22" width="32" height="68" rx="10" fill="'+c+'"/><rect x="38" y="10" width="24" height="14" rx="4" fill="'+D+'"/><g fill="#fff" opacity=".85"><rect x="40" y="36" width="14" height="3" rx="1.5"/><rect x="40" y="46" width="18" height="3" rx="1.5"/><rect x="40" y="56" width="12" height="3" rx="1.5"/><rect x="40" y="66" width="16" height="3" rx="1.5"/><rect x="40" y="76" width="10" height="3" rx="1.5"/></g>',
      bag:'<path d="M34 42a16 16 0 0 1 32 0" stroke="'+D+'" stroke-width="5" fill="none"/><path d="M18 42h64l-6 44H24z" fill="'+c+'"/><path d="M18 42h64l-2 14H20z" fill="#000" opacity=".12"/><rect x="44" y="52" width="12" height="9" rx="2" fill="'+G+'"/>',
      brushes:'<g stroke="'+D+'" stroke-width="4" stroke-linecap="round"><path d="M40 62 33 28"/><path d="M50 62V22"/><path d="M60 62l7-34"/></g><g fill="'+G+'"><ellipse cx="32" cy="22" rx="5" ry="9"/><ellipse cx="50" cy="16" rx="5.5" ry="10"/><ellipse cx="68" cy="22" rx="5" ry="9"/></g><path d="M28 58h44l-4 32H32z" fill="'+c+'"/>',
      earbuds:'<rect x="24" y="46" width="52" height="40" rx="18" fill="'+c+'"/><path d="M24 60h52" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><circle cx="50" cy="72" r="2.5" fill="#fff"/><g fill="#fff" stroke="'+D+'" stroke-width="3"><circle cx="37" cy="28" r="9"/><circle cx="63" cy="28" r="9"/></g><g stroke="'+D+'" stroke-width="5" stroke-linecap="round"><path d="M37 37v6"/><path d="M63 37v6"/></g>',
      candle:'<g fill="'+c+'"><circle cx="36" cy="74" r="12"/><circle cx="50" cy="74" r="12"/><circle cx="64" cy="74" r="12"/><circle cx="36" cy="58" r="12"/><circle cx="50" cy="58" r="12"/><circle cx="64" cy="58" r="12"/><circle cx="43" cy="44" r="11"/><circle cx="57" cy="44" r="11"/></g><g fill="#fff" opacity=".35"><circle cx="32" cy="54" r="3"/><circle cx="46" cy="54" r="3"/><circle cx="40" cy="40" r="3"/></g><path d="M50 34V24" stroke="'+D+'" stroke-width="2"/><path d="M50 10c4 5 4 9 0 13-4-4-4-8 0-13z" fill="#F2C14E"/>',
      book:'<rect x="24" y="14" width="52" height="72" rx="5" fill="'+c+'"/><rect x="24" y="14" width="8" height="72" fill="#000" opacity=".18"/><path d="M54 30v26M44 39h20" stroke="'+G+'" stroke-width="4" stroke-linecap="round"/><rect x="40" y="66" width="28" height="4" rx="2" fill="#fff" opacity=".75"/>',
      dress:'<path d="M40 12h20l-2 14 6 10-6 8 18 42H24l18-42-6-8 6-10z" fill="'+c+'"/><path d="M38 44h24" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>',
      sweater:'<path d="M36 18 14 30l8 18 8-4v42h40V44l8 4 8-18-22-12c-2 6-8 10-14 10s-12-4-14-10z" fill="'+c+'"/><path d="M30 80h40" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>',
      planner:'<rect x="26" y="14" width="44" height="72" rx="6" fill="'+c+'"/><g fill="'+D+'"><circle cx="26" cy="24" r="3"/><circle cx="26" cy="36" r="3"/><circle cx="26" cy="48" r="3"/><circle cx="26" cy="60" r="3"/><circle cx="26" cy="72" r="3"/></g><rect x="36" y="28" width="26" height="14" rx="3" fill="#fff" opacity=".85"/><rect x="76" y="20" width="6" height="58" rx="3" fill="'+D+'" transform="rotate(8 79 49)"/>',
      ringlight:'<circle cx="50" cy="38" r="24" fill="none" stroke="'+c+'" stroke-width="9"/><circle cx="50" cy="38" r="24" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><rect x="44" y="30" width="12" height="20" rx="3" fill="'+D+'"/><path d="M50 62v24M38 90h24" stroke="'+D+'" stroke-width="4" stroke-linecap="round"/>',
      flowers:'<g stroke="#3C8A56" stroke-width="3" fill="none"><path d="M50 62V30"/><path d="M45 62 34 34"/><path d="M55 62l11-28"/></g>'+tulip(50,30,c)+tulip(34,34,c)+tulip(66,34,c)+'<path d="M36 60h28l-4 30H40z" fill="#CFE3DD"/>'
    };
    return s[shape] || s.jar;
  }
  function art(shape, c){ return '<svg viewBox="0 0 100 100" aria-hidden="true">' + shapes(shape, c) + '</svg>'; }

  var ICONS = {
    cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
    dress:'<path d="M9 3h6l-1 5 4 13H6l4-13z"/>',
    brush:'<path d="M14 4l6 6-8 8H6v-6z"/><path d="M4 20l2-2"/>',
    phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    spark:'<path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"/>',
    cross:'<path d="M12 2v20M6 8h12"/>',
    hanger:'<path d="M10 5a2 2 0 1 1 2 2v2"/><path d="M12 9 3 16h18z"/>',
    drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    leaf:'<path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15z"/><path d="M5 19l8-8"/>',
    book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M12 7v6M9 9.5h6"/>',
    bag:'<path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    check:'<path d="M5 12l5 5 9-10"/>',
    wa:'<path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.6-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/>'
  };
  function icon(n){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n]||"") + '</svg>'; }

  /* ================= Cart (saved in this browser) ================= */
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem("trauma-cart") || "{}") || {}; } catch(e){ cart = {}; }
  function saveCart(){ try { localStorage.setItem("trauma-cart", JSON.stringify(cart)); } catch(e){} }
  function cartIds(){ return Object.keys(cart).filter(function(id){ return cart[id] > 0 && prodBy(id); }); }
  function cartCount(){ return cartIds().reduce(function(n,id){ return n + cart[id]; }, 0); }
  function cartTotal(){ return cartIds().reduce(function(n,id){ return n + cart[id]*prodBy(id).price; }, 0); }
  function updateBadges(){ var n = cartCount(); $$("[data-count]").forEach(function(b){ b.textContent = n; b.dataset.n = n; }); }

  function productCard(p){
    var inCart = cart[p.id] > 0, cat = catBy(p.cat);
    return '<article class="card">' +
      '<div class="card-art" style="background:' + p.bg + '">' + (p.tag ? '<span class="tag">' + p.tag + '</span>' : '') + art(p.shape, p.c) + '</div>' +
      '<div class="card-body"><span class="card-cat">' + (cat ? cat.name : "") + '</span><h3>' + p.name + '</h3><span class="card-size">' + p.size + '</span>' +
      '<div class="card-foot"><span class="price">' + naira(p.price) + '</span>' +
      '<button class="add' + (inCart ? ' added' : '') + '" data-add="' + p.id + '" aria-label="Add ' + p.name + ' to cart">' + icon(inCart ? "check" : "plus") + '</button></div></div>' +
    '</article>';
  }

  document.addEventListener("click", function(e){
    var b = e.target.closest("[data-add]"); if(!b) return;
    var id = b.dataset.add;
    cart[id] = (cart[id] || 0) + 1; saveCart(); updateBadges();
    b.classList.add("added"); b.innerHTML = icon("check");
    toast("Added to cart", true);
    if(page === "cart") renderCart();
  });

  /* ================= Toast ================= */
  var tt;
  function toast(text, withLink){
    var el = $("#toast"); if(!el) return;
    el.innerHTML = '<span>' + text + '</span>' + (withLink && page !== "cart" ? '<a href="cart.html">View cart</a>' : '');
    el.style.paddingRight = withLink && page !== "cart" ? "" : "18px";
    el.classList.add("show"); clearTimeout(tt);
    tt = setTimeout(function(){ el.classList.remove("show"); }, 2200);
  }

  /* ================= Pages ================= */
  var main = $("main"), page = main ? main.dataset.page : "home";

  function initHome(){
    var hero = $("#heroArt");
    if(hero) hero.innerHTML = '<b>100%</b><span>Original products,<br>honest prices</span>';
    var strip = $("#catStrip");
    if(strip){
      strip.innerHTML = CATS.map(function(c){
        return '<a class="tile" href="shop.html#' + c.key + '"><div class="tile-art" style="background:' + c.bg + '">' + art(c.shape, c.c) + '</div><span>' + icon(c.icon) + c.name + '</span></a>';
      }).join("");
      var step = function(dir){ strip.scrollBy({left: dir * strip.clientWidth * 0.8, behavior: reduced() ? "auto" : "smooth"}); };
      $("#stripPrev").addEventListener("click", function(){ step(-1); });
      $("#stripNext").addEventListener("click", function(){ step(1); });
      strip.addEventListener("keydown", function(e){ if(e.key === "ArrowRight"){ e.preventDefault(); step(1); } if(e.key === "ArrowLeft"){ e.preventDefault(); step(-1); } });
    }
    var tg = $("#trendGrid");
    if(tg) tg.innerHTML = PRODUCTS.filter(function(p){ return p.trend; }).slice(0, 8).map(productCard).join("");
    var bg = $("#beautyGrid");
    if(bg) bg.innerHTML = [["skincare","Skincare","Jar of face cream"],["haircare","Haircare","Amber bottle of hair oil"],["makeup","Makeup","Red lipstick and powder compact"],["bodycare","Body care","Pink bottle of body lotion"]].map(function(x){
      return '<a class="bcard" href="shop.html#' + x[0] + '"><div class="bcard-art"><img src="images/' + x[0] + '.jpg" alt="' + x[2] + '" loading="lazy"></div><span>' + x[1] + '<i>→</i></span></a>';
    }).join("");
    var join = $("#joinForm");
    if(join){
      var updJoin = function(){ var v = $("#joinEmail").value.trim(); $("#joinBtn").href = wa("Hello Trauma Cosmetic Store, please add me to your beauty community for new arrivals and offers." + (v ? "\nMy contact: " + v : "")); };
      join.addEventListener("input", updJoin);
      join.addEventListener("submit", function(e){ e.preventDefault(); });
      updJoin();
    }
    var sv = $("#svcTeaser");
    if(sv) sv.innerHTML = SERVICES.slice(0, 2).map(serviceCard).join("");
  }

  function initShop(){
    var valid = CATS.map(function(c){ return c.key; });
    var fromHash = function(){ var h = location.hash.slice(1); return valid.indexOf(h) > -1 ? h : "all"; };
    var state = {cat: fromHash(), q: "", sort: "featured"};
    var chips = $("#chips");
    chips.innerHTML = '<button class="chip" data-cat="all">All</button>' + CATS.map(function(c){ return '<button class="chip" data-cat="' + c.key + '">' + c.name + '</button>'; }).join("");
    function syncChips(){
      $$(".chip", chips).forEach(function(x){ x.setAttribute("aria-pressed", x.dataset.cat === state.cat); });
      var on = $('.chip[aria-pressed="true"]', chips);
      if(on && on.scrollIntoView) on.scrollIntoView({inline:"center", block:"nearest"});
    }
    function render(){
      var list = PRODUCTS.filter(function(p){
        var cat = catBy(p.cat);
        return (state.cat === "all" || p.cat === state.cat) && (!state.q || (p.name + " " + (cat ? cat.name : "")).toLowerCase().indexOf(state.q) > -1);
      });
      if(state.sort === "low") list.sort(function(a,b){ return a.price - b.price; });
      if(state.sort === "high") list.sort(function(a,b){ return b.price - a.price; });
      var c = catBy(state.cat);
      $("#count").textContent = list.length + (list.length === 1 ? " product" : " products") + (c ? " in " + c.name : "");
      $("#grid").innerHTML = list.length ? list.map(productCard).join("") : '<p class="empty">No products match “' + state.q.replace(/</g,"&lt;") + '”. Try another word.</p>';
    }
    chips.addEventListener("click", function(e){
      var b = e.target.closest(".chip"); if(!b) return;
      state.cat = b.dataset.cat; syncChips(); render();
      try { history.replaceState(null, "", state.cat === "all" ? location.pathname : "#" + state.cat); } catch(err){}
    });
    window.addEventListener("hashchange", function(){ state.cat = fromHash(); syncChips(); render(); });
    $("#q").addEventListener("input", function(e){ state.q = e.target.value.trim().toLowerCase(); render(); });
    $("#sort").addEventListener("change", function(e){ state.sort = e.target.value; render(); });
    syncChips(); render();
  }

  function serviceCard(s){
    var link = wa("Hello Trauma Cosmetic Store, I would like to book: " + s.name + ".\nPreferred date: \nPreferred time: ");
    return '<div class="svc reveal' + (s.feature ? ' svc-feature' : '') + '"><span class="svc-ico">' + icon(s.ico) + '</span><div><h3>' + s.name + '</h3><p>' + s.text + '</p>' +
      '<div class="svc-foot"><span class="from">' + s.from + '</span><a class="btn btn-sm ' + (s.feature ? 'btn-apricot' : 'btn-jade') + '" href="' + link + '" target="_blank" rel="noopener">Book on WhatsApp</a></div></div></div>';
  }

  function initServices(){
    $("#collections").innerHTML = CATS.filter(function(c){ return c.featured; }).map(function(c){
      var n = PRODUCTS.filter(function(p){ return p.cat === c.key; }).length;
      return '<a class="coll reveal" href="shop.html#' + c.key + '"><div><h3>' + icon(c.icon) + c.name + '</h3><p>' + c.desc + '</p>' +
        '<div class="meta"><span class="pill">Explore →</span><span class="n">' + n + (n === 1 ? ' item' : ' items') + '</span></div></div>' +
        '<div class="coll-art" style="background:' + c.bg + '">' + art(c.shape, c.c) + '</div></a>';
    }).join("");
    $("#svcList").innerHTML = SERVICES.map(serviceCard).join("");
  }

  function renderCart(){
    var ids = cartIds(), list = $("#cartList"), empty = $("#cartEmpty"), layout = $("#cartLayout");
    updateBadges();
    if(!ids.length){ layout.hidden = true; empty.hidden = false; renderRecs(); return; }
    layout.hidden = false; empty.hidden = true;
    list.innerHTML = ids.map(function(id){
      var p = prodBy(id), q = cart[id], c = catBy(p.cat);
      return '<div class="line"><span class="thumb" style="background:' + p.bg + '">' + art(p.shape, p.c) + '</span>' +
        '<div class="info"><b>' + p.name + '</b><span>' + (c ? c.name + ' · ' : '') + naira(p.price) + ' each</span>' +
        '<div class="qty" style="margin-top:8px"><button data-dec="' + id + '" aria-label="Remove one ' + p.name + '">−</button><output>' + q + '</output><button data-inc="' + id + '" aria-label="Add one ' + p.name + '">+</button></div></div>' +
        '<div class="right"><span class="lt">' + naira(q * p.price) + '</span><button class="remove" data-rm="' + id + '">Remove</button></div></div>';
    }).join("");
    var n = cartCount();
    $("#sumItems").textContent = n + (n === 1 ? " item" : " items");
    $("#sumSub").textContent = naira(cartTotal());
    $("#sumTotal").textContent = naira(cartTotal());
    renderRecs(); updateCheckout();
  }
  function renderRecs(){
    var rg = $("#recGrid"); if(!rg) return;
    rg.innerHTML = PRODUCTS.filter(function(p){ return p.trend && !(cart[p.id] > 0); }).slice(0, 4).map(productCard).join("");
  }
  function updateCheckout(){
    var ids = cartIds(), btn = $("#checkout"); if(!btn) return;
    var delivery = $('input[name="fulfil"]:checked').value === "delivery";
    $("#addrField").hidden = !delivery;
    $("#sumDelivery").textContent = delivery ? "Confirmed on WhatsApp" : "Free (pickup)";
    var name = $("#cName").value.trim(), phone = $("#cPhone").value.trim(), addr = $("#cAddr").value.trim(), note = $("#cNote").value.trim();
    var lines = ids.map(function(id){ var p = prodBy(id); return "- " + cart[id] + " x " + p.name + " — " + naira(cart[id] * p.price); });
    var msg = "Hello Trauma Cosmetic Store, I would like to order:\n" + lines.join("\n") +
      "\n\nSubtotal: " + naira(cartTotal()) +
      "\n" + (delivery ? "Delivery to: " + (addr || "(address)") : "Pickup in store") +
      (name ? "\nName: " + name : "") + (phone ? "\nPhone: " + phone : "") + (note ? "\nNote: " + note : "");
    btn.href = wa(msg);
    btn.setAttribute("aria-disabled", ids.length ? "false" : "true");
  }
  function initCart(){
    $("#cartList").addEventListener("click", function(e){
      var inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"), rm = e.target.closest("[data-rm]");
      if(inc) cart[inc.dataset.inc]++;
      else if(dec){ cart[dec.dataset.dec]--; if(cart[dec.dataset.dec] <= 0) delete cart[dec.dataset.dec]; }
      else if(rm){ delete cart[rm.dataset.rm]; toast("Removed from cart"); }
      else return;
      saveCart(); renderCart();
    });
    $("#orderForm").addEventListener("input", updateCheckout);
    $("#orderForm").addEventListener("change", updateCheckout);
    $("#orderForm").addEventListener("submit", function(e){ e.preventDefault(); });
    renderCart();
  }

  function initContact(){
    var btn = $("#msgSend");
    function upd(){
      var name = $("#mName").value.trim(), topic = $("#mTopic").value, msg = $("#mMsg").value.trim();
      btn.href = wa("Hello Trauma Cosmetic Store" + (name ? ", my name is " + name : "") + ".\nTopic: " + topic + (msg ? "\n" + msg : ""));
    }
    $("#msgForm").addEventListener("input", upd);
    $("#msgForm").addEventListener("change", upd);
    $("#msgForm").addEventListener("submit", function(e){ e.preventDefault(); });
    upd();
  }

  /* ================= Shared behaviour ================= */
  // Copy phone number
  $$("[data-copy-phone]").forEach(function(b){
    b.addEventListener("click", function(){
      var target = $("#phone");
      function fallback(){ if(!target) return; var r = document.createRange(); r.selectNodeContents(target); var s = getSelection(); s.removeAllRanges(); s.addRange(r); toast("Number selected, copy it"); }
      try { navigator.clipboard.writeText(PHONE).then(function(){ toast("Number copied"); }, fallback); } catch(e){ fallback(); }
    });
  });

  // Theme toggle
  try { var th = localStorage.getItem("trauma-theme"); if(th) document.documentElement.dataset.theme = th; } catch(e){}
  var themeBtn = $("#themeBtn");
  if(themeBtn) themeBtn.addEventListener("click", function(){
    var root = document.documentElement;
    var dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("trauma-theme", root.dataset.theme); } catch(e){}
  });

  // Smooth scroll for same-page links
  document.addEventListener("click", function(e){
    var a = e.target.closest('a[href^="#"]'); if(!a) return;
    var id = a.getAttribute("href").slice(1), el = id ? document.getElementById(id) : null;
    if(!el) return;
    e.preventDefault();
    window.scrollTo({top: Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - 76), behavior: reduced() ? "auto" : "smooth"});
  });

  // Scroll-to-top with progress ring
  var ring = $("#ringProg"), C = 2 * Math.PI * 22, toTop = $("#toTop");
  ring.style.strokeDasharray = C; ring.style.strokeDashoffset = C;
  function onScroll(){
    var y = window.pageYOffset, h = document.documentElement.scrollHeight - innerHeight;
    toTop.classList.toggle("show", y > 400);
    ring.style.strokeDashoffset = C - (h > 0 ? Math.min(1, y / h) : 0) * C;
  }
  window.addEventListener("scroll", onScroll, {passive:true});
  toTop.addEventListener("click", function(){ window.scrollTo({top:0, behavior: reduced() ? "auto" : "smooth"}); });

  // Run page code
  ({home:initHome, shop:initShop, services:initServices, cart:initCart, contact:initContact}[page] || function(){})();
  updateBadges(); onScroll();
  var yr = $("#yr"); if(yr) yr.textContent = new Date().getFullYear();

  // Gentle reveal for content below the fold (visible by default)
  if("IntersectionObserver" in window && !reduced()){
    var io = new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.remove("pre"); io.unobserve(en.target); } }); }, {threshold:.1});
    $$(".reveal").forEach(function(el){ if(el.getBoundingClientRect().top > innerHeight){ el.classList.add("pre"); io.observe(el); } });
  }

  // Preloader: full on first visit, quick on page changes
  var first = true;
  try { first = !sessionStorage.getItem("trauma-seen"); sessionStorage.setItem("trauma-seen", "1"); } catch(e){}
  var delay = first ? 800 : 200;
  function hidePre(){ var p = $("#preloader"); if(p) p.classList.add("done"); }
  if(document.readyState === "complete") setTimeout(hidePre, delay);
  else window.addEventListener("load", function(){ setTimeout(hidePre, delay); });
  setTimeout(hidePre, 3500);
})();
