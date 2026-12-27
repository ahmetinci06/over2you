/* Over2You i18n — TR (default) + EN */
const O2Y_L = window.O2Y_LEGAL || {};
const O2Y_TRANSLATIONS = {
  tr: {
    // Nav
    'nav.newIn': 'YENİ GELENLER',
    'nav.shopAll': 'TÜM ÜRÜNLER',
    'nav.collections': 'KOLEKSİYONLAR',
    'nav.men': 'ERKEK',
    'nav.women': 'KADIN',
    'nav.store': 'MAĞAZAMIZ',
    'nav.sports': 'SPOR',
    'nav.brand': 'HAKKIMIZDA',
    'nav.o2yPlus': 'OVER2YOU+',
    // Categories
    'cat.jeans': 'KOT',
    'cat.hoodies': 'SWEATSHIRT',
    'cat.sweatpants': 'EŞOFMAN',
    'cat.crewnecks': 'CREWNECK',
    'cat.tshirts': 'TİŞÖRT',
    'cat.all': 'TÜM ÜRÜNLER',
    'cat.categories': 'KATEGORİLER:',
    // Hero
    'hero.newColors': 'YENİ RENKLER',
    'hero.shopNow': 'ALIŞVERİŞE BAŞLA',
    'hero.women': 'KADIN',
    // Grid
    'grid.basics': 'Temel Parçalar',
    'grid.women': 'KADIN',
    'grid.active': 'Over2You Active',
    // Newsletter
    'newsletter.title': 'OVER2YOU BÜLTENİNE ABONE OL',
    'newsletter.placeholder': 'E-posta adresinizi girin',
    'newsletter.btn': 'ABONE OL',
    // Cart
    'cart.title': 'SEPET',
    'cart.empty': 'Sepetiniz boş',
    'cart.total': 'Toplam',
    'cart.checkout': 'ÖDEMEYE GEÇ',
    'cart.remove': 'Kaldır',
    // Product
    'product.addToCart': 'SEPETE EKLE',
    'product.soldOut': 'TÜKENDİ',
    'product.selectSize': 'Beden Seç',
    'product.description': 'Açıklama',
    'product.shipping': 'Kargo & İade',
    'product.shippingInfo': 'Kargo ücreti ödeme adımında gösterilir. ' + (O2Y_L.RETURN_DAYS || '14') + ' gün içinde iade.',
    'product.alsoLike': 'BEĞENEBİLECEĞİNİZ',
    'product.products': 'ürün',
    // Shop
    'shop.title': 'MAĞAZA',
    'shop.filter': 'Filtrele',
    'shop.sort': 'Sırala',
    'shop.all': 'Tümü',
    'section.soon': 'Bu bölüm yakında.',
    // Store page
    'store.address': 'Adres',
    'store.hours': 'Çalışma saatleri',
    'store.phone': 'Telefon',
    'store.directions': 'YOL TARİFİ AL',
    'store.openMap': "GOOGLE HARİTALAR'DA AÇ",
    // Footer
    'footer.support': 'DESTEK',
    'footer.supportText': 'SİPARİŞ SORULARI İÇİN BİZE ULAŞIN',
    'footer.weekdays': '(PAZARTESİ-CUMA)',
    'footer.whatsapp': 'OVER2YOU WHATSAPP KANALINA KATILIN',
    'footer.earlyAccess': 'ERKEN ERİŞİM, İNDİRİMLER & FIRSATLAR',
    'footer.joinNow': 'HEMEN KATILIN →',
    'footer.service': 'Hizmet',
    'footer.returns': 'İade',
    'footer.shippingLink': 'Kargo',
    'footer.orderTracking': 'Sipariş Takibi',
    'footer.legal': 'Yasal',
    'footer.imprint': 'Künye',
    'footer.privacy': 'Gizlilik Politikası',
    'footer.terms': 'Kullanım Koşulları',
    'footer.refund': 'İade Politikası',
    'footer.more': 'Daha Fazla',
    'footer.socials': 'SOSYAL MEDYA',
    'footer.securePayments': 'GÜVENLİ ÖDEME',
    'footer.rights': '© 2026 - Over2You. Tüm hakları saklıdır.',
    // Search
    'search.placeholder': 'Ara...',
    // Checkout
    'checkout.title': 'SİPARİŞ',
    'checkout.info': 'Bilgiler',
    'checkout.shipping': 'Kargo',
    'checkout.payment': 'Ödeme',
    // Misc
    'announcement.freeShipping': 'TÜRKİYE GENELİ KARGO · ' + (O2Y_L.RETURN_DAYS || '14') + ' GÜN İADE',
    'lang.switch': 'EN',
    // About
    'about.title': 'HAKKIMIZDA',
    'about.story1': 'over2you, kot, ceket ve sweatshirt ağırlıklı bir giyim mağazası.',
    'about.story2': '1*, bizim özel üretim serimiz.',
    'about.ctaLine': 'kendin için bir parça seç.',
    'about.cta': 'ÜRÜNLERİ GÖR',
    'about.follow': "INSTAGRAM'DA TAKİP ET",
    // PDP (turn 9-10-18-20)
    'pdp.color': 'RENK:',
    'pdp.size': 'BEDEN:',
    'pdp.stock.in': 'Stokta',
    'pdp.stock.low': 'Son birkaç parça',
    'pdp.stock.out': 'Stokta yok',
    'pdp.stock.restocking': 'Stok bekleniyor',
    'pdp.outOfStock': 'STOKTA YOK',
    'pdp.accordion.info': 'Ürün Bilgisi',
    'pdp.accordion.care': 'Bakım Talimatları',
    'pdp.accordion.size': 'Beden Tablosu',
    'pdp.accordion.shipping': 'Kargo & İade',
    'pdp.related.heading': 'BENZER ÜRÜNLER',
    'pdp.related.empty': 'Yakında daha fazla ürün.',
    'pdp.colorHint.suffix': 'için fotoğraflar yakında',
    'pdp.shipDays': (O2Y_L.DISPATCH_DAYS || '1-3') + ' iş günü içinde kargoda',
    'pdp.freeReturn': (O2Y_L.RETURN_DAYS || '14') + ' gün ücretsiz değişim hakkı',
    'pdp.sku': 'SKU',
    // Lightbox
    'lightbox.close': 'Kapat',
    'lightbox.prev': 'Önceki',
    'lightbox.next': 'Sonraki',
    // Bundle
    'common.color': 'Renk',
    'common.size': 'Beden',
    'pdp.bundle.title': 'Bu Ürünle Tamamla',
    'pdp.bundle.pitch': 'Aynı estetiği paylaşan parçalar.',
    'pdp.bundle.addAll': 'Tümünü Sepete Ekle',
    'pdp.bundle.total': 'Toplam',
    // Newsletter feedback
    'footer.newsletter.success': 'abone oldun ✓',
    'footer.newsletter.duplicate': 'zaten abonesin ✓',
    'footer.newsletter.invalid': 'geçersiz e-posta',
    'footer.newsletter.error': 'bir hata oluştu, tekrar dene',
    'footer.newsletter.sending': 'gönderiliyor…',
    // Checkout (turn 9)
    'checkout.contactInfo': 'İLETİŞİM BİLGİLERİ',
    'checkout.shippingAddress': 'TESLİMAT ADRESİ',
    'checkout.firstName': 'AD',
    'checkout.lastName': 'SOYAD',
    'checkout.address': 'ADRES',
    'checkout.city': 'ŞEHİR',
    'checkout.postalCode': 'POSTA KODU',
    'checkout.country': 'ÜLKE',
    'checkout.phone': 'TELEFON',
    'checkout.email': 'E-POSTA',
    'checkout.paymentMethod': 'ÖDEME YÖNTEMİ',
    'checkout.creditCard': 'KREDİ / DEBİT KART',
    'checkout.summary': 'Sipariş Özeti',
    'checkout.subtotal': 'Ara Toplam',
    'checkout.shippingFee': 'Kargo',
    'checkout.totalLabel': 'Toplam',
    'checkout.free': 'ÜCRETSİZ',
    'checkout.placeOrder': 'SİPARİŞİ TAMAMLA',
    // Legal (turn 14)
    'legal.pending': '[müşteri bilgisi bekleniyor]',
    'legal.warning.bold': '⚠ DİKKAT:',
    'legal.warning.intro': 'Bu sayfa şablon halindedir. Yayına almadan önce aşağıdaki',
    'legal.warning.fieldsSuffix': 'alan müşteri bilgileriyle doldurulmalıdır:',
    'legal.warning.advisory': 'Yasal incelemeden geçmemiştir, avukat onayı önerilir.',
  },
  en: {
    'nav.newIn': 'NEW IN',
    'nav.shopAll': 'SHOP ALL',
    'nav.collections': 'COLLECTIONS',
    'nav.men': 'MEN',
    'nav.women': 'WOMEN',
    'nav.store': 'OUR STORE',
    'nav.sports': 'SPORTS',
    'nav.brand': 'BRAND',
    'nav.o2yPlus': 'OVER2YOU+',
    'cat.jeans': 'JEANS',
    'cat.hoodies': 'HOODIES',
    'cat.sweatpants': 'SWEATPANTS',
    'cat.crewnecks': 'CREWNECKS',
    'cat.tshirts': 'T-SHIRTS',
    'cat.all': 'SHOP ALL',
    'cat.categories': 'CATEGORIES:',
    'hero.newColors': 'NEW COLORS ONLINE',
    'hero.shopNow': 'SHOP NOW',
    'hero.women': 'WOMEN',
    'grid.basics': 'Basics',
    'grid.women': 'WOMEN',
    'grid.active': 'Over2You Active',
    'newsletter.title': 'SIGN UP TO THE Over2You NEWSLETTER',
    'newsletter.placeholder': 'Enter your email',
    'newsletter.btn': 'SUBSCRIBE',
    'cart.title': 'CART',
    'cart.empty': 'Your cart is empty',
    'cart.total': 'Total',
    'cart.checkout': 'CHECKOUT',
    'cart.remove': 'Remove',
    'product.addToCart': 'ADD TO CART',
    'product.soldOut': 'SOLD OUT',
    'product.selectSize': 'Select Size',
    'product.description': 'Description',
    'product.shipping': 'Shipping & Returns',
    'product.shippingInfo': 'Shipping fee is shown at checkout. Returns within ' + (O2Y_L.RETURN_DAYS || '14') + ' days.',
    'product.alsoLike': 'YOU MAY ALSO LIKE',
    'product.products': 'products',
    'shop.title': 'SHOP',
    'shop.filter': 'Filter',
    'shop.sort': 'Sort',
    'shop.all': 'All',
    'section.soon': 'This section is coming soon.',
    'store.address': 'Address',
    'store.hours': 'Opening hours',
    'store.phone': 'Phone',
    'store.directions': 'GET DIRECTIONS',
    'store.openMap': 'OPEN IN GOOGLE MAPS',
    'footer.support': 'SUPPORT',
    'footer.supportText': 'FOR QUESTIONS REGARDING ORDERS PLEASE CONTACT',
    'footer.weekdays': '(MO-FR)',
    'footer.whatsapp': 'JOIN THE Over2You WHATSAPP CHANNEL',
    'footer.earlyAccess': 'EARLY ACCESS, DISCOUNTS & SPECIALS',
    'footer.joinNow': 'JOIN NOW →',
    'footer.service': 'Service',
    'footer.returns': 'Returns',
    'footer.shippingLink': 'Shipping',
    'footer.orderTracking': 'Order Tracking',
    'footer.legal': 'Legal',
    'footer.imprint': 'Imprint',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.refund': 'Refund Policy',
    'footer.more': 'More',
    'footer.socials': 'SOCIALS',
    'footer.securePayments': 'SECURE PAYMENTS',
    'footer.rights': '© 2026 - Over2You. All rights reserved.',
    'search.placeholder': 'Search...',
    'checkout.title': 'CHECKOUT',
    'checkout.info': 'Information',
    'checkout.shipping': 'Shipping',
    'checkout.payment': 'Payment',
    'announcement.freeShipping': 'SHIPPING ACROSS TÜRKİYE · ' + (O2Y_L.RETURN_DAYS || '14') + '-DAY RETURNS',
    'lang.switch': 'TR',
    'about.title': 'ABOUT',
    'about.story1': 'over2you is a clothing store, mostly jeans, jackets and hoodies.',
    'about.story2': '1* is our own custom-made line.',
    'about.ctaLine': 'pick a piece for yourself.',
    'about.cta': 'SEE THE PIECES',
    'about.follow': 'FOLLOW ON INSTAGRAM',
    'pdp.color': 'COLOR:',
    'pdp.size': 'SIZE:',
    'pdp.stock.in': 'In Stock',
    'pdp.stock.low': 'Last few left',
    'pdp.stock.out': 'Out of Stock',
    'pdp.stock.restocking': 'Restocking',
    'pdp.outOfStock': 'OUT OF STOCK',
    'pdp.accordion.info': 'Product Info',
    'pdp.accordion.care': 'Care Instructions',
    'pdp.accordion.size': 'Size Guide',
    'pdp.accordion.shipping': 'Shipping & Returns',
    'pdp.related.heading': 'YOU MAY ALSO LIKE',
    'pdp.related.empty': 'More products coming soon.',
    'pdp.colorHint.suffix': 'photos coming soon',
    'pdp.shipDays': 'Ships in ' + (O2Y_L.DISPATCH_DAYS || '1-3') + ' business days',
    'pdp.freeReturn': (O2Y_L.RETURN_DAYS || '14') + '-day free exchange',
    'pdp.sku': 'SKU',
    'lightbox.close': 'Close',
    'lightbox.prev': 'Previous',
    'lightbox.next': 'Next',
    'common.color': 'Color',
    'common.size': 'Size',
    'pdp.bundle.title': 'Complete the Fit',
    'pdp.bundle.pitch': 'Pieces that share the same aesthetic.',
    'pdp.bundle.addAll': 'Add All to Cart',
    'pdp.bundle.total': 'Total',
    'footer.newsletter.success': 'subscribed ✓',
    'footer.newsletter.duplicate': 'already subscribed ✓',
    'footer.newsletter.invalid': 'invalid email',
    'footer.newsletter.error': 'something went wrong, try again',
    'footer.newsletter.sending': 'sending…',
    'checkout.contactInfo': 'CONTACT INFORMATION',
    'checkout.shippingAddress': 'SHIPPING ADDRESS',
    'checkout.firstName': 'FIRST NAME',
    'checkout.lastName': 'LAST NAME',
    'checkout.address': 'ADDRESS',
    'checkout.city': 'CITY',
    'checkout.postalCode': 'POSTAL CODE',
    'checkout.country': 'COUNTRY',
    'checkout.phone': 'PHONE',
    'checkout.email': 'EMAIL',
    'checkout.paymentMethod': 'PAYMENT METHOD',
    'checkout.creditCard': 'CREDIT / DEBIT CARD',
    'checkout.summary': 'Order Summary',
    'checkout.subtotal': 'Subtotal',
    'checkout.shippingFee': 'Shipping',
    'checkout.totalLabel': 'Total',
    'checkout.free': 'FREE',
    'checkout.placeOrder': 'PLACE ORDER',
    'legal.pending': '[customer info pending]',
    'legal.warning.bold': '⚠ NOTICE:',
    'legal.warning.intro': 'This page is in template state. Before going live, the following',
    'legal.warning.fieldsSuffix': 'fields must be filled with customer information:',
    'legal.warning.advisory': 'Not legally reviewed; attorney approval recommended.',
  }
};

(function() {
  const savedLang = localStorage.getItem('o2y_lang') || 'tr';
  window.o2yLang = savedLang;

  function applyLang(lang) {
    const t = O2Y_TRANSLATIONS[lang] || O2Y_TRANSLATIONS.tr;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) {
        if (el.tagName === 'INPUT' && el.placeholder) el.placeholder = t[key];
        else el.textContent = t[key];
      }
    });
    document.documentElement.lang = lang;
    window.o2yLang = lang;
    localStorage.setItem('o2y_lang', lang);
    // Update switcher text
    const switchBtn = document.getElementById('langSwitch');
    if (switchBtn) switchBtn.textContent = lang === 'tr' ? 'EN' : 'TR';
  }

  // Apply on load
  document.addEventListener('DOMContentLoaded', () => {
    applyLang(savedLang);
    const switchBtn = document.getElementById('langSwitch');
    if (switchBtn) {
      switchBtn.addEventListener('click', () => {
        const newLang = window.o2yLang === 'tr' ? 'en' : 'tr';
        applyLang(newLang);
      });
    }
  });

  window.o2yApplyLang = applyLang;
  window.o2yT = function(key) {
    const t = O2Y_TRANSLATIONS[window.o2yLang] || O2Y_TRANSLATIONS.tr;
    return t[key] || key;
  };
})();
