'use strict';

// Global components list
let components = (window.components = {});

components.fontAwesome = {
  selector: '[class*="fa-"]',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/font-awesome.css',
};

components.mdi = {
  selector: '[class*="mdi-"]',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/mdi.css',
};

components.icomoon = {
  selector: '[class*="icomoon-"]',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/icomoon.css',
};

components.linIcon = {
  selector: '.lin',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/lin-icon.css',
};

components.fonts = {
  selector: 'html',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/css2?family=Inter:wght@400;500;600;700&display=swap',
};

components.pageReveal = {
  selector: '.page',
  init: function (nodes) {
    window.addEventListener(
      'components:ready',
      function () {
        window.dispatchEvent(new Event('resize'));
        document.documentElement.classList.add('components-ready');

        nodes.forEach(function (node) {
          setTimeout(function () {
            node.classList.add('page-revealed');
          }, 500);
        });
      },
      { once: true },
    );
  },
};

components.grid = {
  selector: '.container, .container-fluid, .row, [class*="col-"]',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/grid.css',
};

components.logo = {
  selector: '.logo',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/logo.css',
};

components.section = {
  selector: 'section',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/section.css',
};

components.link = {
  selector: '[class*="link"]',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/link.css',
};

components.icon = {
  selector: '.icon',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/icon.css',
};

components.button = {
  selector: '.btn',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/button.css',
};

components.input = {
  selector: '.form-group, .input-group, .form-check, .custom-control, .form-control',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/input.css',
};

components.label = {
  selector: '.form-label',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/form-label.css',
  script: ['https://cdn.jsdelivr.net/gh/ggeercy/lintense/jquery-3.6.0.min.js', 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/rd-input-label.min.js'],
  init: function (nodes) {
    nodes.forEach(function (node) {
      let $node = $(node);
      $node.RDInputLabel();
    });
  },
};

components.media = {
  selector: '.media',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/media.css',
};

components.list = {
  selector: '.list',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/list.css',
};

components.divider = {
  selector: '.divider',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/divider.css',
};

components.position = {
  selector: '[class*="position-"], [class*="fixed-"], [class*="sticky-"]',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/position.css',
};

components.block = {
  selector: '.block',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/block.css',
};

components.brand = {
  selector: '.brand',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/brand.css',
};

components.box = {
  selector: '.box',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/box.css',
};

components.quote = {
  selector: '.quote',
  styles: ['https://cdn.jsdelivr.net/gh/ggeercy/lintense/media.css', 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/quote.css'],
};
components.post = {
  selector: '.post',
  styles: ['https://cdn.jsdelivr.net/gh/ggeercy/lintense/post.css'],
};

components.thumbnail = {
  selector: '.thumbnail',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/thumbnail.css',
};

components.tables = {
  selector: 'table',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/tables.css',
};

components.person = {
  selector: '.person',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/person.css',
};

components.footer = {
  selector: 'footer',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/footer.css',
};

components.rights = {
  selector: '.rights',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/rights.css',
};

components.animate = {
  selector: '[data-animate]',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/animate.css',
  script: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/current-device.min.js',
  init: function (nodes) {
    if (window.xMode || device.macos()) {
      nodes.forEach(function (node) {
        let params = parseJSON(node.getAttribute('data-animate'));
        node.classList.add('animated', params.class);
      });
    } else {
      let observer = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            let node = entry.target,
              params = parseJSON(node.getAttribute('data-animate'));

            if (params.delay) node.style.animationDelay = params.delay;
            if (params.duration) node.style.animationDuration = params.duration;

            if (entry.isIntersecting) {
              node.classList.add('animated', params.class);
              observer.unobserve(node);
            }
          });
        },
        {
          threshold: 0.5,
        },
      );

      nodes.forEach(function (node) {
        observer.observe(node);
      });
    }
  },
};

components.currentDevice = {
  selector: 'html',
  script: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/current-device.min.js',
};
components.modal = {
  selector: '.modal',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/modal.css',
  script: ['https://cdn.jsdelivr.net/gh/ggeercy/lintense/jquery-3.6.0.min.js', 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/popper.js', 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/bootstrap.min.js'],
};

components.rdNavbar = {
  selector: '.rd-navbar',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/rd-navbar.css',
  script: [
    'https://cdn.jsdelivr.net/gh/ggeercy/lintense/jquery-3.6.0.min.js',
    'https://cdn.jsdelivr.net/gh/ggeercy/lintense/util.min.js',
    'https://cdn.jsdelivr.net/gh/ggeercy/lintense/current-device.min.js',
    'https://cdn.jsdelivr.net/gh/ggeercy/lintense/rd-navbar.min.js',
  ],
  dependencies: 'currentDevice',
  init: function (nodes) {
    nodes.forEach(function (node) {
      let backButtons = node.querySelectorAll('.navbar-navigation-back-btn'),
        params = parseJSON(node.getAttribute('data-rd-navbar')),
        defaults = {
          stickUpClone: false,
          anchorNav: true,
          autoHeight: false,
          stickUpOffset: '1px',
          responsive: {
            0: {
              layout: 'rd-navbar-fixed',
              deviceLayout: 'rd-navbar-fixed',
              focusOnHover: 'ontouchstart' in window,
              stickUp: false,
            },
            992: {
              layout: 'rd-navbar-fixed',
              deviceLayout: 'rd-navbar-fixed',
              focusOnHover: 'ontouchstart' in window,
              stickUp: false,
            },
            1200: {
              layout: 'rd-navbar-static',
              deviceLayout: 'rd-navbar-static',
              stickUp: true,
              stickUpOffset: '1px',
              autoHeight: true,
            },
          },
          callbacks: {
            onStuck: function () {
              document.documentElement.classList.add('rd-navbar-stuck');
            },
            onUnstuck: function () {
              document.documentElement.classList.remove('rd-navbar-stuck');
            },
            onDropdownToggle: function () {
              if (this.classList.contains('opened')) {
                this.parentElement.classList.add('overlaid');
              } else {
                this.parentElement.classList.remove('overlaid');
              }
            },
            onDropdownClose: function () {
              this.parentElement.classList.remove('overlaid');
            },
          },
        },
        xModeParams = {
          stickUpClone: false,
          anchorNav: false,
          responsive: {
            0: {
              stickUp: false,
              stickUpClone: false,
            },
            992: {
              stickUp: false,
              stickUpClone: false,
            },
            1200: {
              stickUp: false,
              stickUpClone: false,
            },
          },
          callbacks: {
            onDropdownOver: function () {
              return false;
            },
          },
        },
        navbar = (node.RDNavbar = new RDNavbar(node, Util.merge(window.xMode ? [defaults, params, xModeParams] : [defaults, params])));

      if (backButtons.length) {
        backButtons.forEach(function (btn) {
          btn.addEventListener('click', function () {
            let submenu = this.closest('.rd-navbar-submenu'),
              parentmenu = submenu.parentElement;

            navbar.dropdownToggle.call(submenu, navbar);
          });
        });
      }
    });
  },
};

components.regula = {
  selector: '[data-constraints]',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/regula.css',
  script: ['https://cdn.jsdelivr.net/gh/ggeercy/lintense/jquery-3.6.0.min.js', 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/regula.min.js'],
  init: function (nodes) {
    let elements = $(nodes);

    // Custom validator - phone number
    regula.custom({
      name: 'PhoneNumber',
      defaultMessage: 'Invalid phone number format',
      validator: function () {
        if (this.value === '') return true;
        else return /^(\+\d)?[0-9\-\(\) ]{5,}$/i.test(this.value);
      },
    });

    for (let i = 0; i < elements.length; i++) {
      let o = $(elements[i]),
        v;
      o.addClass('form-control-has-validation').after("<span class='form-validation'></span>");
      v = o.parent().find('.form-validation');
      if (v.is(':last-child')) o.addClass('form-control-last-child');
    }

    elements
      .on('input change propertychange blur', function (e) {
        let $this = $(this),
          results;

        if (e.type !== 'blur') if (!$this.parent().hasClass('has-error')) return;
        if ($this.parents('.rd-mailform').hasClass('success')) return;

        if ((results = $this.regula('validate')).length) {
          for (let i = 0; i < results.length; i++) {
            $this.siblings('.form-validation').text(results[i].message).parent().addClass('has-error');
          }
        } else {
          $this.siblings('.form-validation').text('').parent().removeClass('has-error');
        }
      })
      .regula('bind');

    let regularConstraintsMessages = [
      {
        type: regula.Constraint.Required,
        newMessage: 'The text field is required.',
      },
      {
        type: regula.Constraint.Email,
        newMessage: 'The email is not a valid email.',
      },
      {
        type: regula.Constraint.Numeric,
        newMessage: 'Only numbers are required',
      },
      {
        type: regula.Constraint.Selected,
        newMessage: 'Please choose an option.',
      },
    ];

    for (let i = 0; i < regularConstraintsMessages.length; i++) {
      let regularConstraint = regularConstraintsMessages[i];

      regula.override({
        constraintType: regularConstraint.type,
        defaultMessage: regularConstraint.newMessage,
      });
    }
  },
};

components.formOutput = {
  selector: '.form-output',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/form-output.css',
};

components.snackbar = {
  selector: '.snackbar',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/snackbar.css',
};
components.multitoggles = {
  selector: '[data-multitoggle]',
  script: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/multitoggle.min.js',
  init: function (nodes) {
    multitoggles();
  },
};
components.rdMailform = {
  selector: '.rd-mailform',
  styles: ['https://cdn.jsdelivr.net/gh/ggeercy/lintense/rd-mailform.css', 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/font-awesome.css', 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/mdi.css'],
  script: ['https://cdn.jsdelivr.net/gh/ggeercy/lintense/jquery-3.6.0.min.js', 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/rd-mailform.min.js'],
  init: function (nodes) {
    let i,
      j,
      k,
      $captchas = $(nodes).find('.recaptcha'),
      msg = {
        MF000: 'Successfully sent!',
        MF001: 'Recipients are not set!',
        MF002: 'Form will not work locally!',
        MF003: 'Please, define email field in your form!',
        MF004: 'Please, define type of your form!',
        MF254: 'Something went wrong with PHPMailer!',
        MF255: 'Aw, snap! Something went wrong.',
      };

    if ($captchas.length) {
      $.getScript('//www.google.com/recaptcha/api.js?onload=onloadCaptchaCallback&render=explicit&hl=en');
    }

    /**
     * @desc Check if all elements pass validation
     * @param {object} elements - object of items for validation
     * @param {object} captcha - captcha object for validation
     * @return {boolean}
     */
    function isValidated(elements, captcha) {
      let results,
        errors = 0;

      if (elements.length) {
        for (let j = 0; j < elements.length; j++) {
          let $input = $(elements[j]);
          if ((results = $input.regula('validate')).length) {
            for (k = 0; k < results.length; k++) {
              errors++;
              $input.siblings('.form-validation').text(results[k].message).parent().addClass('has-error');
            }
          } else {
            $input.siblings('.form-validation').text('').parent().removeClass('has-error');
          }
        }

        if (captcha) {
          if (captcha.length) {
            return validateReCaptcha(captcha) && errors === 0;
          }
        }

        return errors === 0;
      }
      return true;
    }

    /**
     * @desc Validate google reCaptcha
     * @param {object} captcha - captcha object for validation
     * @return {boolean}
     */
    function validateReCaptcha(captcha) {
      let captchaToken = captcha.find('.g-recaptcha-response').val();

      if (captchaToken.length === 0) {
        captcha.siblings('.form-validation').html('Please, prove that you are not robot.').addClass('active');
        captcha.closest('.form-wrap').addClass('has-error');

        captcha.on('propertychange', function () {
          let $this = $(this),
            captchaToken = $this.find('.g-recaptcha-response').val();

          if (captchaToken.length > 0) {
            $this.closest('.form-wrap').removeClass('has-error');
            $this.siblings('.form-validation').removeClass('active').html('');
            $this.off('propertychange');
          }
        });

        return false;
      }

      return true;
    }

    /**
     * @desc Initialize Google reCaptcha
     */
    window.onloadCaptchaCallback = function () {
      for (let i = 0; i < $captchas.length; i++) {
        let $captcha = $($captchas[i]),
          resizeHandler = function () {
            let frame = this.querySelector('iframe'),
              inner = this.firstElementChild,
              inner2 = inner.firstElementChild,
              containerRect = null,
              frameRect = null,
              scale = null;

            inner2.style.transform = '';
            inner.style.height = 'auto';
            inner.style.width = 'auto';

            containerRect = this.getBoundingClientRect();
            frameRect = frame.getBoundingClientRect();
            scale = containerRect.width / frameRect.width;

            if (scale < 1) {
              inner2.style.transform = 'scale(' + scale + ')';
              inner.style.height = frameRect.height * scale + 'px';
              inner.style.width = frameRect.width * scale + 'px';
            }
          }.bind($captchas[i]);

        grecaptcha.render($captcha.attr('id'), {
          sitekey: $captcha.attr('data-sitekey'),
          size: $captcha.attr('data-size') ? $captcha.attr('data-size') : 'normal',
          theme: $captcha.attr('data-theme') ? $captcha.attr('data-theme') : 'light',
          callback: function () {
            $('.recaptcha').trigger('propertychange');
          },
        });

        $captcha.after("<span class='form-validation'></span>");

        if ($captchas[i].hasAttribute('data-auto-size')) {
          resizeHandler();
          window.addEventListener('resize', resizeHandler);
        }
      }
    };

    for (i = 0; i < nodes.length; i++) {
      let $form = $(nodes[i]),
        formHasCaptcha = false;

      $form.attr('novalidate', 'novalidate').ajaxForm({
        data: {
          'form-type': $form.attr('data-form-type') || 'contact',
          counter: i,
        },
        beforeSubmit: function (arr, $form, options) {
          let form = $(nodes[this.extraData.counter]),
            inputs = form.find('[data-constraints]'),
            output = $('#' + form.attr('data-form-output')),
            captcha = form.find('.recaptcha'),
            captchaFlag = true;

          output.removeClass('active error success');

          if (isValidated(inputs, captcha)) {
            // veify reCaptcha
            if (captcha.length) {
              let captchaToken = captcha.find('.g-recaptcha-response').val(),
                captchaMsg = {
                  CPT001: 'Please, setup you "site key" and "secret key" of reCaptcha',
                  CPT002: 'Something wrong with google reCaptcha',
                };

              formHasCaptcha = true;

              $.ajax({
                method: 'POST',
                url: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/reCaptcha.php',
                data: { 'g-recaptcha-response': captchaToken },
                async: false,
              }).done(function (responceCode) {
                if (responceCode !== 'CPT000') {
                  if (output.hasClass('snackbar')) {
                    output.html('<div class="snackbar-inner"><div class="snackbar-title"><span class="icon snackbar-icon mdi-check"></span>' + captchaMsg[responceCode] + '</div></div>');

                    setTimeout(function () {
                      output.removeClass('active');
                    }, 3500);

                    captchaFlag = false;
                  } else {
                    output.html(captchaMsg[responceCode]);
                  }

                  output.addClass('active');
                }
              });
            }

            if (!captchaFlag) {
              return false;
            }

            form.addClass('form-in-process');

            if (output.hasClass('snackbar')) {
              // output.html('<p><span class="icon text-middle fa fa-circle-o-notch fa-spin icon-xxs"></span><span>Sending</span></p>');
              output.html('<div class="snackbar-inner"><div class="snackbar-title"><span class="icon snackbar-icon fa-circle-o-notch fa-spin"></span>Sending</div></div>');
              output.addClass('active');
            }
          } else {
            return false;
          }
        },
        error: function (result) {
          let output = $('#' + $(nodes[this.extraData.counter]).attr('data-form-output')),
            form = $(nodes[this.extraData.counter]);

          output.text(msg[result]);
          form.removeClass('form-in-process');

          if (formHasCaptcha) {
            grecaptcha.reset();
          }
        },
        success: function (result) {
          let form = $(nodes[this.extraData.counter]),
            output = $('#' + form.attr('data-form-output')),
            select = form.find('select');

          form.addClass('success').removeClass('form-in-process');

          if (formHasCaptcha) {
            grecaptcha.reset();
          }

          result = result.length === 5 ? result : 'MF255';
          output.text(msg[result]);

          if (result === 'MF000') {
            if (output.hasClass('snackbar')) {
              output.html('<div class="snackbar-inner"><div class="snackbar-title"><span class="icon snackbar-icon mdi-check"></span>' + msg[result] + '</div></div>');
            } else {
              output.addClass('active success');
            }
          } else {
            if (output.hasClass('snackbar')) {
              output.html('<div class="snackbar-inner"><div class="snackbar-title"><span class="icon snackbar-icon mdi-alert-outline"></span>' + msg[result] + '</div></div>');
            } else {
              output.addClass('active error');
            }
          }

          form.clearForm();

          if (select.length) {
            select.select2('val', '');
          }

          form.find('input, textarea').trigger('blur');

          setTimeout(function () {
            output.removeClass('active error success');
            form.removeClass('success');
          }, 3500);
        },
      });
    }
  },
};

components.waypoints = {
  selector: '[data-custom-scroll-to]',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/waypoints.css',
  script: ['https://cdn.jsdelivr.net/gh/ggeercy/lintense/jquery-3.6.0.min.js'],
  init: function (nodes) {
    var $window = $(window);
    var $this = $(nodes);
    $this.on('click', function (e) {
      e.preventDefault();
      $('body, html')
        .stop()
        .animate(
          {
            scrollTop: $($(this).attr('data-custom-scroll-to')).offset().top,
          },
          1000,
          function () {
            $window.trigger('resize');
          },
        );
    });
  },
};

components.counter = {
  selector: '[data-counter]',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/counter.css',
  script: ['https://cdn.jsdelivr.net/gh/ggeercy/lintense/util.min.js', 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/counter.min.js'],
  init: function (nodes) {
    let observer = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          let node = entry.target;

          if (entry.isIntersecting) {
            node.counter.run();
            observer.unobserve(node);
          }
        });
      },
      {
        rootMargin: '0px',
        threshold: 1.0,
      },
    );

    nodes.forEach(function (node) {
      aCounter(
        Object.assign(
          {
            node: node,
            duration: 1000,
          },
          parseJSON(node.getAttribute('data-counter')),
        ),
      );

      observer.observe(node);
    });
  },
};

components.lightgallery = {
  selector: '[data-lightgallery]',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/lightgallery.css',
  script: ['https://cdn.jsdelivr.net/gh/ggeercy/lintense/jquery-3.6.0.min.js', 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/util.min.js', 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/lightgallery.min.js'],
  init: function (nodes) {
    nodes.forEach(function (node) {
      node = $(node);
      let defaults = {
          thumbnail: true,
          selector: '.lightgallery-item',
          youtubePlayerParams: {
            modestbranding: 1,
            showinfo: 0,
            rel: 0,
            controls: 0,
          },
          vimeoPlayerParams: {
            byline: 0,
            portrait: 0,
            color: 'A90707',
          },
        },
        options = parseJSON(node.attr('data-lightgallery'));

      node.lightGallery(Util.merge([defaults, options]));
    });
  },
};

components.toTop = {
  selector: 'html',
  styles: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/to-top.css',
  script: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/jquery-3.6.0.min.js',
  init: function () {
    if (!window.xMode) {
      let node = document.querySelector('.to-top');

      node.addEventListener('mousedown', function () {
        this.classList.add('active');

        $('html, body')
          .stop()
          .animate(
            { scrollTop: 0 },
            500,
            'swing',
            function () {
              this.classList.remove('active');
            }.bind(this),
          );
      });

      document.addEventListener('scroll', function () {
        if (window.scrollY > window.innerHeight) node.classList.add('show');
        else node.classList.remove('show');
      });
    }
  },
};

components.anchorLink = {
  selector: '[data-anchor-link]',
  script: 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/jquery-3.6.0.min.js',
  init: function (nodes) {
    nodes.forEach(function (node) {
      let anchor = document.querySelector(node.getAttribute('href')),
        offset = 50;

      node.addEventListener('click', function (event) {
        event.preventDefault();
        let top = $(anchor).offset().top - offset;
        $('html, body').stop().animate({ scrollTop: top }, 500, 'swing');
      });
    });
  },
};

components.accordion = {
  selector: '.accordion',
  script: ['https://cdn.jsdelivr.net/gh/ggeercy/lintense/jquery-3.6.0.min.js', 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/popper.js', 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/bootstrap.min.js'],
};

components.card = {
  selector: '.card',
  styles: ['https://cdn.jsdelivr.net/gh/ggeercy/lintense/card.css', 'https://cdn.jsdelivr.net/gh/ggeercy/lintense/mdi.css'],
};

/**
 * Wrapper to eliminate json errors
 * @param {string} str - JSON string
 * @returns {object} - parsed or empty object
 */
function parseJSON(str) {
  try {
    if (str) return JSON.parse(str);
    else return {};
  } catch (error) {
    console.warn(error);
    return {};
  }
}

/**
 * Returns version of IE or false, if browser is not Internet Explorer
 * @see {@link https://gist.github.com/gaboratorium/25f08b76eb82b1e7b91b01a0448f8b1d}
 * @returns {number|boolean}
 */
function detectIE() {
  let ua = window.navigator.userAgent,
    msie = ua.indexOf('MSIE '),
    trident = ua.indexOf('Trident/'),
    edge = ua.indexOf('Edge/');

  if (msie > 0) {
    return parseInt(ua.substring(msie + 5, ua.indexOf('.', msie)), 10);
  }

  if (trident > 0) {
    let rv = ua.indexOf('rv:');
    return parseInt(ua.substring(rv + 3, ua.indexOf('.', rv)), 10);
  }

  if (edge > 0) {
    return parseInt(ua.substring(edge + 5, ua.indexOf('.', edge)), 10);
  }

  return false;
}

// Main
window.addEventListener('load', function () {
  new ZemezCore({
    debug: true,
    observeDOM: false,
    components: components,
  });
});
