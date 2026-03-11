// ================================================
// ملف الجافاسكريبت لموقع Love in Homes - فندق كلاب
// ================================================

// ننتظر حتى يتحمل الصفحة كاملة
document.addEventListener('DOMContentLoaded', function() {
    
    // ================================================
    // 1. القائمة المتنقلة للجوال (Hamburger Menu)
    // ================================================
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navButtons = document.querySelector('.nav-buttons');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            navButtons.classList.toggle('active');
        });
    }
    
    // ================================================
    // 2. إغلاق القائمة عند الضغط على رابط
    // ================================================
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            navButtons.classList.remove('active');
        });
    });
    
    // ================================================
    // 3. تغيير لون الشريط عند التمرير
    // ================================================
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = 'var(--white)';
            navbar.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        } else {
            navbar.style.backgroundColor = 'var(--white)';
            navbar.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        }
    });
    
    // ================================================
    // 4. تحديد الرابط النشط في القائمة
    // ================================================
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
    
    // ================================================
    // 5. تكبير وتصغير الخط (إمكانية الوصول)
    // ================================================
    const increaseFontBtn = document.getElementById('increase-font');
    const decreaseFontBtn = document.getElementById('decrease-font');
    const body = document.body;
    let currentFontSize = 16; // الحجم الافتراضي
    
    if (increaseFontBtn) {
        increaseFontBtn.addEventListener('click', function() {
            if (currentFontSize < 24) { // حد أقصى 24 بكسل
                currentFontSize += 2;
                body.style.fontSize = currentFontSize + 'px';
            }
        });
    }
    
    if (decreaseFontBtn) {
        decreaseFontBtn.addEventListener('click', function() {
            if (currentFontSize > 12) { // حد أدنى 12 بكسل
                currentFontSize -= 2;
                body.style.fontSize = currentFontSize + 'px';
            }
        });
    }
    
    // ================================================
    // 6. الوضع الليلي (Dark Mode)
    // ================================================
    const darkModeBtn = document.getElementById('dark-mode');
    let isDarkMode = false;
    
    if (darkModeBtn) {
        darkModeBtn.addEventListener('click', function() {
            isDarkMode = !isDarkMode;
            if (isDarkMode) {
                body.classList.add('dark-mode');
                darkModeBtn.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                body.classList.remove('dark-mode');
                darkModeBtn.innerHTML = '<i class="fas fa-moon"></i>';
            }
        });
    }
    
    // ================================================
    // 7. تبديل اللغة (إنجليزي/عربي)
    // ================================================
    const languageBtn = document.getElementById('language-en');
    let isArabic = true;
    
    if (languageBtn) {
        languageBtn.addEventListener('click', function() {
            isArabic = !isArabic;
            if (isArabic) {
                // تبديل للعربية
                document.documentElement.lang = 'ar';
                document.documentElement.dir = 'rtl';
                languageBtn.textContent = 'EN';
                
                // تغيير النصوص للعربية
                changeLanguageToArabic();
            } else {
                // تبديل للإنجليزية
                document.documentElement.lang = 'en';
                document.documentElement.dir = 'ltr';
                languageBtn.textContent = 'عربي';
                
                // تغيير النصوص للإنجليزية
                changeLanguageToEnglish();
            }
        });
    }
    
    // دالة تغيير النصوص للعربية
    function changeLanguageToArabic() {
        document.querySelector('.logo span').textContent = 'Love in Homes';
        
        // قائمة التنقل
        const navLinks = document.querySelectorAll('.nav-menu a');
        if (navLinks.length >= 6) {
            navLinks[0].textContent = 'الرئيسية';
            navLinks[1].textContent = 'الخدمات';
            navLinks[2].textContent = 'الغرف';
            navLinks[3].textContent = 'معرض الصور';
            navLinks[4].textContent = 'من نحن';
            navLinks[5].textContent = 'اتصل بنا';
        }
        
        // زر الحجز
        document.querySelector('.btn-primary').textContent = 'احجز الآن';
        
        // القسم الرئيسي
        document.querySelector('.hero-content h1').innerHTML = 'فندق فاخر لأصدقائك الأوفياء <br> في قلب هونغ كونغ';
        document.querySelector('.hero-content p').textContent = 'رعاية 24/7، غرف VIP، كاميرات مراقبة مباشرة، وأفضل طاقم تدريب';
        document.querySelector('.hero-content .btn-large').textContent = 'احجز موعداً الآن';
        
        // عناوين الأقسام
        document.querySelectorAll('.section-title')[0].textContent = 'خدماتنا الفاخرة';
        document.querySelectorAll('.section-subtitle')[0].textContent = 'نقدم أفضل رعاية لكلبك في هونغ كونغ';
        
        document.querySelectorAll('.section-title')[1].textContent = 'غرف وأجنحة فاخرة';
        document.querySelectorAll('.section-subtitle')[1].textContent = 'اختر الغرفة المناسبة لكلبك';
        
        document.querySelectorAll('.section-title')[2].textContent = 'شاهد كلبك وهو يستمتع';
        document.querySelectorAll('.section-subtitle')[2].textContent = 'صور حقيقية من فندقنا';
        
        document.querySelectorAll('.section-title')[3].textContent = 'من نحن';
        document.querySelectorAll('.section-title')[4].textContent = 'احجز الآن';
        document.querySelectorAll('.section-subtitle')[3].textContent = 'املأ النموذج وسنقوم بالتواصل معك قريباً';
        
        // نموذج الحجز
        const formLabels = document.querySelectorAll('.booking-form label');
        if (formLabels.length >= 10) {
            formLabels[0].textContent = 'اسمك الكامل';
            formLabels[1].textContent = 'رقم الجوال';
            formLabels[2].textContent = 'البريد الإلكتروني';
            formLabels[3].textContent = 'اسم كلبك';
            formLabels[4].textContent = 'سلالة الكلب';
            formLabels[5].textContent = 'عمر الكلب';
            formLabels[6].textContent = 'نوع الغرفة';
            formLabels[7].textContent = 'تاريخ الدخول';
            formLabels[8].textContent = 'تاريخ المغادرة';
            formLabels[9].textContent = 'احتياجات خاصة (اختياري)';
        }
        
        // خدمات إضافية
        const extraLabels = document.querySelectorAll('.checkbox-group label');
        if (extraLabels.length >= 4) {
            extraLabels[0].innerHTML = '<input type="checkbox" name="extra-training"> تدريب يومي (+$20)';
            extraLabels[1].innerHTML = '<input type="checkbox" name="extra-grooming"> عناية وتجميل (+$30)';
            extraLabels[2].innerHTML = '<input type="checkbox" name="extra-photos"> تصوير احترافي (+$15)';
            extraLabels[3].innerHTML = '<input type="checkbox" name="extra-transport"> خدمة نقل (+$25)';
        }
        
        // زر الإرسال
        document.querySelector('.booking-form button[type="submit"]').textContent = 'إرسال الحجز';
    }
    
    // دالة تغيير النصوص للإنجليزية
    function changeLanguageToEnglish() {
        document.querySelector('.logo span').textContent = 'Love in Homes';
        
        // قائمة التنقل
        const navLinks = document.querySelectorAll('.nav-menu a');
        if (navLinks.length >= 6) {
            navLinks[0].textContent = 'Home';
            navLinks[1].textContent = 'Services';
            navLinks[2].textContent = 'Rooms';
            navLinks[3].textContent = 'Gallery';
            navLinks[4].textContent = 'About';
            navLinks[5].textContent = 'Contact';
        }
        
        // زر الحجز
        document.querySelector('.btn-primary').textContent = 'Book Now';
        
        // القسم الرئيسي
        document.querySelector('.hero-content h1').innerHTML = 'Luxury Hotel for Your Loyal Friends <br> in the Heart of Hong Kong';
        document.querySelector('.hero-content p').textContent = '24/7 Care, VIP Rooms, Live Cameras, and Best Training Staff';
        document.querySelector('.hero-content .btn-large').textContent = 'Book an Appointment Now';
        
        // عناوين الأقسام
        document.querySelectorAll('.section-title')[0].textContent = 'Our Luxury Services';
        document.querySelectorAll('.section-subtitle')[0].textContent = 'We provide the best care for your dog in Hong Kong';
        
        document.querySelectorAll('.section-title')[1].textContent = 'Luxury Rooms & Suites';
        document.querySelectorAll('.section-subtitle')[1].textContent = 'Choose the right room for your dog';
        
        document.querySelectorAll('.section-title')[2].textContent = 'See Your Dog Enjoying';
        document.querySelectorAll('.section-subtitle')[2].textContent = 'Real photos from our hotel';
        
        document.querySelectorAll('.section-title')[3].textContent = 'About Us';
        document.querySelectorAll('.section-title')[4].textContent = 'Book Now';
        document.querySelectorAll('.section-subtitle')[3].textContent = 'Fill the form and we will contact you soon';
        
        // نموذج الحجز
        const formLabels = document.querySelectorAll('.booking-form label');
        if (formLabels.length >= 10) {
            formLabels[0].textContent = 'Your Full Name';
            formLabels[1].textContent = 'Phone Number';
            formLabels[2].textContent = 'Email';
            formLabels[3].textContent = 'Your Dog\'s Name';
            formLabels[4].textContent = 'Dog Breed';
            formLabels[5].textContent = 'Dog Age';
            formLabels[6].textContent = 'Room Type';
            formLabels[7].textContent = 'Check-in Date';
            formLabels[8].textContent = 'Check-out Date';
            formLabels[9].textContent = 'Special Needs (Optional)';
        }
        
        // خدمات إضافية
        const extraLabels = document.querySelectorAll('.checkbox-group label');
        if (extraLabels.length >= 4) {
            extraLabels[0].innerHTML = '<input type="checkbox" name="extra-training"> Daily Training (+$20)';
            extraLabels[1].innerHTML = '<input type="checkbox" name="extra-grooming"> Grooming (+$30)';
            extraLabels[2].innerHTML = '<input type="checkbox" name="extra-photos"> Professional Photos (+$15)';
            extraLabels[3].innerHTML = '<input type="checkbox" name="extra-transport"> Transport Service (+$25)';
        }
        
        // زر الإرسال
        document.querySelector('.booking-form button[type="submit"]').textContent = 'Submit Booking';
    }
    
    // ================================================
    // 8. حساب سعر الحجز تلقائياً
    // ================================================
    const roomTypeSelect = document.getElementById('room-type');
    const checkInInput = document.getElementById('check-in');
    const checkOutInput = document.getElementById('check-out');
    const extraTraining = document.querySelector('input[name="extra-training"]');
    const extraGrooming = document.querySelector('input[name="extra-grooming"]');
    const extraPhotos = document.querySelector('input[name="extra-photos"]');
    const extraTransport = document.querySelector('input[name="extra-transport"]');
    const priceAmount = document.getElementById('price-amount');
    
    function calculateTotalPrice() {
        let total = 0;
        
        // سعر الغرفة الأساسي
        const roomType = roomTypeSelect ? roomTypeSelect.value : '';
        let roomPrice = 0;
        if (roomType === 'classic') roomPrice = 50;
        else if (roomType === 'deluxe') roomPrice = 90;
        else if (roomType === 'vip') roomPrice = 150;
        
        // حساب عدد الليالي
        if (checkInInput && checkOutInput && checkInInput.value && checkOutInput.value) {
            const checkIn = new Date(checkInInput.value);
            const checkOut = new Date(checkOutInput.value);
            const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
            
            if (nights > 0) {
                total = roomPrice * nights;
            }
        }
        
        // إضافة الخدمات الإضافية
        if (extraTraining && extraTraining.checked) total += 20;
        if (extraGrooming && extraGrooming.checked) total += 30;
        if (extraPhotos && extraPhotos.checked) total += 15;
        if (extraTransport && extraTransport.checked) total += 25;
        
        // عرض السعر
        if (priceAmount) {
            priceAmount.textContent = total;
        }
    }
    
    // إضافة مستمعين للأحداث لحساب السعر
    if (roomTypeSelect) roomTypeSelect.addEventListener('change', calculateTotalPrice);
    if (checkInInput) checkInInput.addEventListener('change', calculateTotalPrice);
    if (checkOutInput) checkOutInput.addEventListener('change', calculateTotalPrice);
    if (extraTraining) extraTraining.addEventListener('change', calculateTotalPrice);
    if (extraGrooming) extraGrooming.addEventListener('change', calculateTotalPrice);
    if (extraPhotos) extraPhotos.addEventListener('change', calculateTotalPrice);
    if (extraTransport) extraTransport.addEventListener('change', calculateTotalPrice);
    
    // ================================================
    // 9. معالجة نموذج الحجز
    // ================================================
    const bookingForm = document.getElementById('booking-form');
    const formMessage = document.getElementById('form-message');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault(); // منع إعادة تحميل الصفحة
            
            // التحقق من صحة البيانات
            const ownerName = document.getElementById('owner-name');
            const phone = document.getElementById('phone');
            const email = document.getElementById('email');
            const dogName = document.getElementById('dog-name');
            const dogBreed = document.getElementById('dog-breed');
            const roomType = document.getElementById('room-type');
            const checkIn = document.getElementById('check-in');
            const checkOut = document.getElementById('check-out');
            
            // التحقق من أن جميع الحقول المطلوبة معمولة
            if (!ownerName.value || !phone.value || !email.value || !dogName.value || !dogBreed.value || !roomType.value || !checkIn.value || !checkOut.value) {
                showFormMessage('الرجاء تعبئة جميع الحقول المطلوبة', 'error');
                return;
            }
            
            // التحقق من صحة البريد الإلكتروني
            if (!isValidEmail(email.value)) {
                showFormMessage('البريد الإلكتروني غير صحيح', 'error');
                return;
            }
            
            // التحقق من أن تاريخ المغادرة بعد تاريخ الدخول
            if (new Date(checkOut.value) <= new Date(checkIn.value)) {
                showFormMessage('تاريخ المغادرة يجب أن يكون بعد تاريخ الدخول', 'error');
                return;
            }
            
            // إذا كل شيء تمام، نعرض رسالة نجاح
            showFormMessage('تم إرسال الحجز بنجاح! سنتواصل معك قريباً', 'success');
            
            // تفريغ النموذج (اختياري)
            // bookingForm.reset();
            // priceAmount.textContent = '0';
        });
    }
    
    // دالة التحقق من صحة البريد الإلكتروني
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // دالة عرض الرسائل
    function showFormMessage(message, type) {
        if (formMessage) {
            formMessage.textContent = message;
            formMessage.className = 'form-message ' + type;
            
            // إخفاء الرسالة بعد 5 ثواني
            setTimeout(() => {
                formMessage.textContent = '';
                formMessage.className = 'form-message';
            }, 5000);
        }
    }
    
    // ================================================
    // 10. النشرة البريدية
    // ================================================
    const newsletterForm = document.getElementById('newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            
            if (emailInput && emailInput.value) {
                if (isValidEmail(emailInput.value)) {
                    alert('شكراً لاشتراكك في النشرة البريدية!');
                    emailInput.value = '';
                } else {
                    alert('الرجاء إدخال بريد إلكتروني صحيح');
                }
            }
        });
    }
    
    // ================================================
    // 11. تمرير سلس عند الضغط على الروابط
    // ================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ================================================
    // 12. عرض الصور بشكل أكبر (Lightbox) - بسيط
    // ================================================
    const galleryImages = document.querySelectorAll('.gallery-grid img');
    
    galleryImages.forEach(img => {
        img.addEventListener('click', function() {
            // يمكنك إضافة كود لعرض الصورة بشكل أكبر هنا
            // هذا مجرد مثال بسيط
            alert('صورة: ' + this.alt);
        });
    });
    
}); // نهاية DOMContentLoaded