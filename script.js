alert("Welcome to my Resume webpage");
document.addEventListener("DOMContentLoaded", function () {
  // Prompt the user for input
  var userName = prompt("Enter your name:");

  if (userName !== null && userName.trim() !== "") {
    // Get the about text element
    var aboutEl = document.getElementById("aboutText");

    // Original text
    var originalText = aboutEl.textContent;

    // Update with formatted message
    aboutEl.textContent = `Hello ${userName}, ${originalText}`;
    alert("Hire me!");
  }
});
// ─── CUSTOM jQuery PLUGINS (defined before ready so they're available globally) ─

$.fn.pulseHighlight = function (color) {
    color = color || '#e8f2ff';
    return this.each(function () {
        const $el = $(this);
        const original = $el.css('background-color');
        $el.animate({ opacity: 0.6 }, 120)
           .css('background-color', color)
           .animate({ opacity: 1 }, 200)
           .delay(400)
           .queue(function (next) {
               $el.css('background-color', original);
               next();
           });
    });
};

$.fn.customHover = function (onEnter, onLeave) {
    return this.on('mouseenter', onEnter).on('mouseleave', onLeave);
};

$.fn.quickFadeIn = function (speed) {
    return this.hide().fadeIn(speed || 400);
};

$.extend({
    isVisible: function (el) { return $(el).is(':visible'); },
    portfolioVersion: '2.0'
});

// ─── TOAST UTILITY ───────────────────────────────────────────────────────────

window.showToastjQ = function (message, duration) {
    duration = duration || 3000;
    $('.toast-notification').fadeOut(200, function () { $(this).remove(); });
    const $toast = $('<div class="toast-notification" role="status" aria-live="polite"></div>').text(message);
    $('body').append($toast);
    setTimeout(function () {
        $toast.fadeOut(320, function () { $(this).remove(); });
    }, duration);
};
window.showToast = window.showToastjQ;

// ─── DOCUMENT READY ──────────────────────────────────────────────────────────

$(document).ready(function () {
    console.log('%c🎯 Portfolio Script Loaded!', 'color:#0066cc;font-size:14px;font-weight:bold;');

    // ── 1. PROFILE IMAGE BORDER ──────────────────────────────────────────────
    $('.image img').css('border', '2px solid black');

    // ── 2. DARK MODE TOGGLE ──────────────────────────────────────────────────
    $('#darkModeToggle').on('click', function () {
        $('body').toggleClass('dark-mode');
        $(this).text($('body').hasClass('dark-mode') ? 'Light Mode' : 'Dark Mode');
    });

    // ── 3. SKILL CARD HOVER EFFECTS ──────────────────────────────────────────
    $('.skill-card').hover(
        function () { $(this).css('border-color', '#0066cc').find('h3').css('color', '#0066cc'); },
        function () { $(this).css('border-color', '').find('h3').css('color', ''); }
    );

    // ── 4. SKILL FILTER BUTTONS ──────────────────────────────────────────────
    $('.skill-filter-btn').on('click', function () {
        const filter = $(this).data('filter');
        $('.skill-filter-btn').removeClass('active');
        $(this).addClass('active');
        if (filter === 'all') {
            $('.skill-card').show();
        } else {
            $('.skill-card').hide();
            $(`.skill-card[data-category="${filter}"]`).show();
        }
        showToastjQ(`Showing: ${$(this).text().trim()}`);
    });

    // ── 5. SECTION TITLE SPARKLE ON HOVER ───────────────────────────────────
    $('.section-title').each(function () {
        $(this).data('original-text', $(this).text());
    }).on('mouseenter', function () {
        $(this).text(($(this).data('original-text') || $(this).text()) + ' ✨');
    }).on('mouseleave', function () {
        const orig = $(this).data('original-text');
        if (orig) $(this).text(orig);
    });

    // ── 6. EDUCATION CARD HIGHLIGHT ──────────────────────────────────────────
    $(document).on('click', '.education-card', function () {
        const wasHighlighted = $(this).hasClass('highlight');
        $('.education-card').removeClass('highlight');
        if (!wasHighlighted) {
            $(this).addClass('highlight');
            showToastjQ('📚 Education card selected!');
        }
        $(this).pulseHighlight('#e8f2ff');
    });

    // ── 7. PROJECT CARD STAR TOGGLE ──────────────────────────────────────────
    $(document).on('dblclick', '.project-card', function () {
        $(this).toggleClass('selected');
        const title = $(this).find('h3').text();
        showToastjQ($(this).hasClass('selected') ? `⭐ "${title}" saved!` : `🗑️ "${title}" unsaved.`);
    });

    $('.project-filters button').on('click', function () {
        const filter = $(this).data('filter');
        $('.project-card').hide();
        if (filter === 'all') {
            $('.project-card').show();
        } else {
            $(`.project-card[data-category="${filter}"]`).show();
        }
        });

    // ── 8. ABOUT EXPAND / SLIDE TOGGLE ──────────────────────────────────────
    $('#expandAbout').on('click', function () {
        const $more = $('#aboutMore');
        if ($more.hasClass('show')) $more.stop(true).slideDown(350);
    });

    // ── 9. ATTRIBUTE MANIPULATION ────────────────────────────────────────────
    $('.social-btn').each(function () {
        const platform = $(this).attr('title') || $(this).find('span').text() || 'Social';
        $(this).attr('title', `Visit my ${platform} profile`).attr('data-platform', platform.toLowerCase());
    });

    $('.nav-link').on('mouseenter', function () {
        $(this).attr('data-hovered', 'true');
    }).on('mouseleave', function () {
        $(this).removeAttr('data-hovered');
    });

    // ── 10. SKILL LEVEL & PROJECT TAG HTML UPDATES ───────────────────────────
    $('.skill-level').each(function () {
        $(this).html(`<strong style="color:var(--primary)">${$(this).text()}</strong>`);
    });

    $('.project-tag').each(function () {
        if (!$(this).find('i').length) {
            $(this).html(`<i class="fa-solid fa-tag" style="margin-right:4px;font-size:.65rem"></i>${$(this).text().trim()}`);
        }
    });

    // ── 11. ANIMATE SKILL BARS ───────────────────────────────────────────────
    $('.skill-progress').each(function () {
        $(this).data('target-width', $(this).css('width')).css('width', '0');
    });

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    $(entry.target).find('.skill-progress').each(function (i) {
                        $(this).delay(i * 80).animate({ width: $(this).data('target-width') || '0' }, 1200, 'swing');
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        const $skills = $('#skills');
        if ($skills.length) observer.observe($skills[0]);
    } else {
        $('.skill-progress').each(function () {
            $(this).animate({ width: $(this).data('target-width') || '0' }, 1200, 'swing');
        });
    }

    $('.education-card').each(function (i) {
        $(this).css('opacity', 0).delay(i * 120).animate({ opacity: 1 }, 500);
    });

    // ── 12. EVENT DELEGATION — project cards & tech badges ───────────────────
    $(document).on('mouseenter', '.project-card', function () {
        $(this).find('.project-content h3').css('color', 'var(--primary)');
    }).on('mouseleave', '.project-card', function () {
        $(this).find('.project-content h3').css('color', '');
    });

    $(document).on('click', '.tech-badge', function (e) {
        e.stopPropagation();
        const tech = $(this).text();
        const $search = $('#projectSearch');
        if ($search.length) {
            $search.val(tech).trigger('input');
            showToastjQ(`🔍 Filtered by: ${tech}`);
        }
    });

    // ── 13. SCROLL EFFECTS ───────────────────────────────────────────────────
    $(window).on('scroll', function () {
        $('header').css('box-shadow', $(this).scrollTop() > 80 ? '0 4px 24px rgba(0,0,0,.18)' : '');
    });

    $('input, textarea').on('focus', function () {
        $(this).css('box-shadow', '0 0 0 3px rgba(0,102,204,.12)');
    }).on('blur', function () {
        $(this).css('box-shadow', '');
    });

    // ── 14. SKILL CARD STAGGERED FADE-IN (method chaining) ───────────────────
    $('.skill-card')
        .addClass('skill-initialized')
        .css('transition', 'transform .28s cubic-bezier(.4,0,.2,1), border-color .18s, box-shadow .18s')
        .each(function (i) {
            $(this).css('opacity', 0).delay(i * 55).animate({ opacity: 1 }, 400);
        });

    // ── 15. FILTER & MAP — log skill data ────────────────────────────────────
    const allSkills = $('.skill-card').map(function () {
        return $(this).find('h3').text();
    }).get();
    console.log('%c📋 Skills:', 'color:#0066cc;font-weight:bold', allSkills);

    const advancedCards = $('.skill-card').filter(function () {
        return parseInt($(this).find('.skill-progress').attr('style') || '0') >= 88;
    });
    console.log('%c⭐ Cards with target ≥ 88%:', 'color:#0066cc', advancedCards.length);

    // ── 16. FOOTER TIP APPEND ────────────────────────────────────────────────
    if (!$('.footer-tip').length) {
        $('<p class="footer-tip" style="text-align:center;font-size:.75rem;color:var(--text-muted);margin-top:16px">Built with HTML5, CSS3, JavaScript & jQuery</p>')
            .appendTo('.footer-content');
    }

    // ── 17. DATA ATTRIBUTES — filter badge counts & project view counter ──────
    $('.skill-filter-btn').each(function () {
        const cat = $(this).data('filter');
        if (cat && cat !== 'all') {
            const count = $(`.skill-card[data-category="${cat}"]`).length;
            if (count) $(this).append(`<span style="margin-left:6px;font-size:.7rem;opacity:.7">(${count})</span>`);
        }
    });

    $('.project-card').each(function () { $(this).data('view-count', 0); });
    $(document).on('mouseenter', '.project-card', function () {
        $(this).data('view-count', ($(this).data('view-count') || 0) + 1);
    });

    if (window.sessionStorage) {
        sessionStorage.setItem('portfolio_loaded', 'true');
        sessionStorage.setItem('loaded_at', new Date().toISOString());
    }

    console.log('%c💾 Data features initialized', 'color:#22c55e;font-weight:bold');

    // ── 18. FOOTER LINK HOVER ────────────────────────────────────────────────
    $('.footer-links a').customHover(
        function () { $(this).css({ color: 'var(--primary)', letterSpacing: '.02em' }); },
        function () { $(this).css({ color: '',               letterSpacing: ''       }); }
    );

    // ── 19. CONTACT FORM VALIDATION ──────────────────────────────────────────
    const fields = {
        name:    { el: $('#contactName'),    error: $('#nameError'),    min: 2  },
        email:   { el: $('#contactEmail'),   error: $('#emailError'),   min: 0  },
        message: { el: $('#contactMessage'), error: $('#messageError'), min: 10 }
    };

    fields.message.el.on('input', function () {
        const len = $(this).val().length;
        $('#charCount').text(len + ' / 10 min').removeClass('ok bad').addClass(len >= 10 ? 'ok' : 'bad');
    });

    $(document).on('click', '.project-link', function (e) {
        e.preventDefault();
        const title = $(this).closest('.project-card').find('h3').text();
        const $subject = $('#contactSubject');
        if ($subject.length && !$subject.val()) {
            $subject.val(`Inquiry about: ${title}`).trigger('input');
            showToastjQ('💡 Subject pre-filled from project!');
            $('html, body').animate({ scrollTop: ($('#contact').offset()?.top || 0) - 80 }, 600, 'swing');
        }
    });

    $.each(fields, function (key, field) {
        field.el.on('blur',  function () { validateField(key, field); });
        field.el.on('focus', function () { clearFieldError(field); });
    });

    $('#contactForm').on('submit', function (e) {
        e.preventDefault();

        let valid = true;
        $.each(fields, function (key, field) {
            if (!validateField(key, field)) valid = false;
        });

        if (!valid) { $('.invalid').first().focus(); return; }

        const $btn      = $('#submitBtn');
        const $feedback = $('#formFeedback');

        $btn.addClass('is-loading');
        $feedback.removeClass('success error').hide();

        setTimeout(function () {
            $btn.removeClass('is-loading').addClass('is-success');
            $btn.find('.btn-send-default span').text('Sent!');
            $btn.find('.btn-send-default i').removeClass('fa-paper-plane').addClass('fa-check');

            $feedback.addClass('success')
                .html('<i class="fa-solid fa-circle-check"></i> Your message was sent successfully! I\'ll get back to you soon.')
                .show();

            setTimeout(function () {
                $('#contactForm')[0].reset();
                $btn.removeClass('is-success');
                $btn.find('.btn-send-default span').text('Send Message');
                $btn.find('.btn-send-default i').removeClass('fa-check').addClass('fa-paper-plane');
                $feedback.removeClass('success').hide();
                $('#charCount').text('0 / 10 min').removeClass('ok bad');
                $.each(fields, function (k, f) { clearFieldError(f); });
            }, 4000);
        }, 1400);
    });

    function validateField(key, field) {
        const val = field.el.val().trim();
        let msg = '';
        if (key === 'name') {
            if (!val)              msg = 'Full name is required.';
            else if (val.length < 2) msg = 'Name must be at least 2 characters.';
        } else if (key === 'email') {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!val)              msg = 'Email address is required.';
            else if (!re.test(val)) msg = 'Please enter a valid email address.';
        } else if (key === 'message') {
            if (!val)              msg = 'Message is required.';
            else if (val.length < 10) msg = 'Message must be at least 10 characters.';
        }
        if (msg) { showFieldError(field, msg); return false; }
        showFieldValid(field);
        return true;
    }

    function showFieldError(field, msg) {
        field.el.removeClass('valid').addClass('invalid');
        field.el.siblings('.input-icon-status')
            .removeClass('show-valid').addClass('show-invalid')
            .html('<i class="fa-solid fa-xmark"></i>');
        field.error.find('.err-text').text(msg);
        field.error.addClass('visible');
    }

    function showFieldValid(field) {
        field.el.removeClass('invalid').addClass('valid');
        field.el.siblings('.input-icon-status')
            .removeClass('show-invalid').addClass('show-valid')
            .html('<i class="fa-solid fa-check"></i>');
        field.error.removeClass('visible');
    }

    function clearFieldError(field) {
        field.el.removeClass('invalid valid');
        field.el.siblings('.input-icon-status').removeClass('show-valid show-invalid').html('');
        field.error.removeClass('visible');
    }

    console.log('%c✅ jQuery ' + $.fn.jquery + ' — All features initialized.', 'color:#0066cc;font-weight:bold');
});