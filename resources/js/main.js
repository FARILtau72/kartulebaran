$(document).ready(function () {
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    let width, height, particles = [];

    function initCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        particles = [];
        const particleCount = Math.min(Math.floor(width * height / 8000), 100);
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                r: Math.random() * 2,
                vx: (Math.random() - 0.5) * 0.15,
                vy: (Math.random() - 0.5) * 0.15,
                alpha: Math.random(),
                da: (Math.random() - 0.5) * 0.01
            });
        }
    }

    function drawCanvas() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.alpha += p.da;
            if (p.alpha <= 0 || p.alpha >= 0.6) p.da *= -1;
            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(253, 224, 71, ${Math.max(0, p.alpha)})`;
            ctx.fill();
        });
        requestAnimationFrame(drawCanvas);
    }

    $(window).on('resize', initCanvas);
    initCanvas();
    drawCanvas();

    const defaults = {
        sender: $('#senderName').text().trim(),
        recipient: $('#recipientName').text().trim(),
        cardTitle: $('#cardTitle').text().trim(),
        cardMessage: $('#cardMessage').text().trim(),
        thrHeadline: $('#thrHeadline').text().trim(),
        thrMessage: $('#thrMessage').text().trim(),
        thrImage: $('#thrImage').attr('src'),
        thrNumber: $('#thrNumber').text().trim()
    };

    const urlParams = new URLSearchParams(window.location.search);
    const namaPenerima = urlParams.get('kepada') || urlParams.get('to');
    const namaPengirim = urlParams.get('dari') || urlParams.get('nama') || urlParams.get('from');
    const cardTitle = urlParams.get('judul') || urlParams.get('title');
    const cardMessage = urlParams.get('pesan') || urlParams.get('message');
    const thrHeadline = urlParams.get('thr_headline') || urlParams.get('thrTitle');
    const thrMessage = urlParams.get('thr_pesan') || urlParams.get('thrMessage');
    const thrImage = urlParams.get('thr_qr') || urlParams.get('qris');
    const thrNumber = urlParams.get('thr_nomor') || urlParams.get('nomor');

    if (namaPenerima) $('#recipientName').text(decodeURIComponent(namaPenerima));
    if (namaPengirim) $('#senderName').text(decodeURIComponent(namaPengirim));
    if (cardTitle) $('#cardTitle').text(decodeURIComponent(cardTitle));
    if (cardMessage) $('#cardMessage').text(decodeURIComponent(cardMessage));
    if (thrHeadline) $('#thrHeadline').text(decodeURIComponent(thrHeadline));
    if (thrMessage) $('#thrMessage').text(decodeURIComponent(thrMessage));
    if (thrImage) $('#thrImage').attr('src', decodeURIComponent(thrImage));
    if (thrNumber) {
        const decodedNumber = decodeURIComponent(thrNumber);
        $('#thrNumber').text(decodedNumber);
        $('[data-copy]').attr('data-copy', decodedNumber.replace(/\s+/g, ''));
    }

    let isOpened = false;
    const steps = ['cover', 'card', 'thr'];
    let currentStep = 1;
    let lastStep = 1;

    function setStep(stepKey) {
        $('.page-section').addClass('hidden').removeClass('active');
        const $target = $(`#page-${stepKey}`);
        $target.removeClass('hidden slide-next slide-prev').addClass('active');
        $('#stepLabel').text(stepKey.charAt(0).toUpperCase() + stepKey.slice(1));
        $('.step-dot').removeClass('active');
        $(`.step-dot[data-step="${stepKey}"]`).addClass('active');

        const index = steps.indexOf(stepKey);
        const direction = index >= lastStep ? 'slide-next' : 'slide-prev';
        $target.addClass(direction);
        lastStep = index;
        if (index !== -1) currentStep = index;
        $('#prevPage').prop('disabled', index === 0).toggleClass('opacity-40 cursor-not-allowed', index === 0);
        $('#nextPage').prop('disabled', index === steps.length - 1).toggleClass('opacity-40 cursor-not-allowed', index === steps.length - 1);
    }

    $('#openBtn').on('click', function () {
        var audio = document.getElementById("takbiran_sound");
        if (isOpened) return;
        isOpened = true;

        $(this).find('.ketupat-wrapper').addClass('ketupat-explode');

        setTimeout(() => {
            $('#whiteFlash').addClass('flash-active');
        }, 800);

        setTimeout(() => {
            $('#cover').hide();
            $('#content-wrapper').removeClass('opacity-0 pointer-events-none');
            $('#openModalBtn').removeClass('opacity-0 pointer-events-none');
            $('#shareBtn').removeClass('opacity-0 pointer-events-none');
            setStep(steps[currentStep]);

            setTimeout(() => {
                $('#whiteFlash').removeClass('flash-active');
            }, 100);
        }, 1200);
        
        audio.play();
    });

    $('#prevPage').on('click', function () {
        if (currentStep <= 0) return;
        currentStep -= 1;
        setStep(steps[currentStep]);
    });

    $('#nextPage').on('click', function () {
        if (currentStep >= steps.length - 1) return;
        currentStep += 1;
        setStep(steps[currentStep]);
    });

    $('.step-dot').on('click', function () {
        const stepKey = $(this).data('step');
        if (!stepKey) return;
        setStep(stepKey);
    });

    $(document).on('mousemove', function (e) {
        if (!isOpened || $(window).width() < 768) return;
        const xAxis = ($(window).width() / 2 - e.pageX) / 40;
        const yAxis = ($(window).height() / 2 - e.pageY) / 40;
        $('#glass-card').css('transform', `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`);
    });

    if (window.DeviceOrientationEvent) {
        $(window).on('deviceorientation', function (e) {
            const oe = e.originalEvent;
            if (!isOpened || !oe.gamma || !oe.beta) return;
            let xAxis = oe.gamma / 3;
            let yAxis = (oe.beta - 45) / 3;

            xAxis = Math.max(-10, Math.min(10, xAxis));
            yAxis = Math.max(-10, Math.min(10, yAxis));

            $('#glass-card').css('transform', `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`);
        });
    }

    $('#glass-card').on('mouseleave', function () {
        $(this).css({
            'transform': 'rotateY(0deg) rotateX(0deg)',
            'transition': 'transform 0.5s ease'
        });
        setTimeout(() => {
            $(this).css('transition', 'transform 0.1s ease-out');
        }, 500);
    });

    $('#openModalBtn').on('click', function () {
        $('#inputDari').val($('#senderName').text().trim());
        $('#inputKepada').val($('#recipientName').text().trim());
        $('#inputCardTitle').val($('#cardTitle').text().trim());
        $('#inputCardMessage').val($('#cardMessage').text().trim());
        $('#inputThrHeadline').val($('#thrHeadline').text().trim());
        $('#inputThrMessage').val($('#thrMessage').text().trim());
        $('#inputThrImage').val($('#thrImage').attr('src'));
        $('#inputThrNumber').val($('#thrNumber').text().trim());

        $('#createModal').removeClass('opacity-0 pointer-events-none');
        setTimeout(() => {
            $('#modalContent').removeClass('scale-90 opacity-0');
        }, 50);
    });

    $('#autoFillBtn').on('click', function () {
        $('#inputDari').val(defaults.sender);
        $('#inputKepada').val(defaults.recipient);
        $('#inputCardTitle').val(defaults.cardTitle);
        $('#inputCardMessage').val(defaults.cardMessage);
        $('#inputThrHeadline').val(defaults.thrHeadline);
        $('#inputThrMessage').val(defaults.thrMessage);
        $('#inputThrImage').val(defaults.thrImage);
        $('#inputThrNumber').val(defaults.thrNumber);
    });

    $('#closeModalBtn').on('click', function () {
        $('#modalContent').addClass('scale-90 opacity-0');
        setTimeout(() => {
            $('#createModal').addClass('opacity-0 pointer-events-none');
        }, 300);
    });

    $('#openThrBtn').on('click', function () {
        $('#thrModal').removeClass('opacity-0 pointer-events-none');
        setTimeout(() => {
            $('#thrModalContent').removeClass('scale-90 opacity-0');
        }, 50);
    });

    $('#closeThrBtn').on('click', function () {
        $('#thrModalContent').addClass('scale-90 opacity-0');
        setTimeout(() => {
            $('#thrModal').addClass('opacity-0 pointer-events-none');
        }, 300);
    });

    $(document).on('click', '[data-copy]', async function () {
        const value = $(this).data('copy');
        const $btn = $(this);

        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(value);
            } else {
                const $tempInput = $('<input>');
                $('body').append($tempInput);
                $tempInput.val(value).select();
                document.execCommand('copy');
                $tempInput.remove();
            }

            const original = $btn.text();
            $btn.text('Tersalin!').addClass('bg-yellow-500 text-black').removeClass('text-white');
            setTimeout(() => {
                $btn.text(original).removeClass('bg-yellow-500 text-black').addClass('text-white');
            }, 1200);
        } catch (err) {
            console.error('Copy failed', err);
        }
    });

    $('#shareBtn').on('click', async function () {
        const shareUrl = window.location.href;
        const shareData = {
            title: document.title,
            text: 'Selamat Hari Raya Idul Fitri. Taqabbalallahu Minna Wa Minkum.',
            url: shareUrl
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
                return;
            }

            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(shareUrl);
            } else {
                const $tempInput = $('<input>');
                $('body').append($tempInput);
                $tempInput.val(shareUrl).select();
                document.execCommand('copy');
                $tempInput.remove();
            }

            const $btn = $(this);
            const original = $btn.find('span').text();
            $btn.find('span').text('Tersalin');
            setTimeout(() => {
                $btn.find('span').text(original);
            }, 1200);
        } catch (err) {
            console.error('Share failed', err);
        }
    });

    $('#generateBtn').on('click', function () {
        const dari = $('#inputDari').val().trim();
        const kepada = $('#inputKepada').val().trim();
        const title = $('#inputCardTitle').val().trim();
        const message = $('#inputCardMessage').val().trim();
        const headline = $('#inputThrHeadline').val().trim();
        const thrMsg = $('#inputThrMessage').val().trim();
        const thrImageInput = $('#inputThrImage').val().trim();
        const thrNumberInput = $('#inputThrNumber').val().trim();
        const url = new URL(window.location.href);

        ['nama', 'dari', 'from', 'kepada', 'to', 'judul', 'title', 'pesan', 'message', 'thr_headline', 'thrTitle', 'thr_pesan', 'thrMessage', 'thr_qr', 'qris', 'thr_nomor', 'nomor'].forEach(param => url.searchParams.delete(param));

        if (dari) url.searchParams.set('dari', dari);
        if (kepada) url.searchParams.set('kepada', kepada);
        if (title) url.searchParams.set('judul', title);
        if (message) url.searchParams.set('pesan', message);
        if (headline) url.searchParams.set('thr_headline', headline);
        if (thrMsg) url.searchParams.set('thr_pesan', thrMsg);
        if (thrImageInput) url.searchParams.set('thr_qr', thrImageInput);
        if (thrNumberInput) url.searchParams.set('thr_nomor', thrNumberInput);

        const $tempInput = $('<input>');
        $('body').append($tempInput);
        $tempInput.val(url.toString()).select();
        document.execCommand('copy');
        $tempInput.remove();

        const $btn = $(this);
        $btn.html('Link Tersalin! ✨').removeClass('from-yellow-600 to-yellow-400').addClass('from-emerald-500 to-emerald-400 text-white');

        setTimeout(() => {
            $btn.html('Simpan & Salin Link').removeClass('from-emerald-500 to-emerald-400 text-white').addClass('from-yellow-600 to-yellow-400');
            $('#closeModalBtn').click();
            if (dari || kepada) window.location.href = url.toString();
        }, 1500);
    });
});