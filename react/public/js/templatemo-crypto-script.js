/*
==========================================================================
CryptoVault - Crypto Dashboard Template
Template Name: CryptoVault
Template URL: https://templatemo.com
Description: JavaScript functionality for CryptoVault dashboard
Author: TemplateMo
Version: 1.0
==========================================================================

TemplateMo 609 Crypto Vault

https://templatemo.com/tm-609-crypto-vault

*/

(function() {
    'use strict';

    function bindOnce(el, eventName, handler, datasetKey) {
        if (!el) return;
        const key = `cvBound${datasetKey}`;
        if (el.dataset && el.dataset[key]) return;
        el.addEventListener(eventName, handler);
        if (el.dataset) el.dataset[key] = '1';
    }

    function bindQueryAllOnce(selector, eventName, handler, datasetKey) {
        document.querySelectorAll(selector).forEach(function(el) {
            bindOnce(el, eventName, handler, datasetKey);
        });
    }

    /* ========================================
       Theme Toggle
    ======================================== */
    function initThemeToggle() {
        const themeSwitch = document.getElementById('themeSwitch');
        const themeToggleBtn = document.getElementById('themeToggle');
        const html = document.documentElement;
        
        // Load saved theme
        const savedTheme = localStorage.getItem('theme') || 'dark';
        html.setAttribute('data-theme', savedTheme);
        
        // Dashboard theme switch (sidebar)
        if (themeSwitch) {
            bindOnce(themeSwitch, 'click', function() {
                const currentTheme = html.getAttribute('data-theme');
                const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
                html.setAttribute('data-theme', newTheme);
                localStorage.setItem('theme', newTheme);
                
                // Update dark mode toggle in settings if exists
                updateDarkModeToggle();
            }, 'ThemeSwitch');
        }
        
        // Login page theme toggle button
        if (themeToggleBtn) {
            bindOnce(themeToggleBtn, 'click', function() {
                const currentTheme = html.getAttribute('data-theme');
                const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
                html.setAttribute('data-theme', newTheme);
                localStorage.setItem('theme', newTheme);
            }, 'ThemeToggle');
        }
    }

    /* ========================================
       Dark Mode Toggle (Settings Page)
    ======================================== */
    function updateDarkModeToggle() {
        const darkModeToggle = document.getElementById('darkModeToggle');
        const html = document.documentElement;
        
        if (darkModeToggle) {
            if (html.getAttribute('data-theme') === 'dark') {
                darkModeToggle.classList.add('active');
            } else {
                darkModeToggle.classList.remove('active');
            }
        }
    }

    function initDarkModeToggle() {
        const darkModeToggle = document.getElementById('darkModeToggle');
        const themeSwitch = document.getElementById('themeSwitch');
        
        updateDarkModeToggle();
        
        if (darkModeToggle && themeSwitch) {
            bindOnce(darkModeToggle, 'click', function() {
                themeSwitch.click();
            }, 'DarkModeToggle');
        }
    }

    /* ========================================
       Mobile Menu
    ======================================== */
    function initMobileMenu() {
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const sidebar = document.getElementById('sidebar');
        const sidebarOverlay = document.getElementById('sidebarOverlay');

        function toggleMobileMenu() {
            if (mobileMenuToggle && sidebar && sidebarOverlay) {
                mobileMenuToggle.classList.toggle('active');
                sidebar.classList.toggle('active');
                sidebarOverlay.classList.toggle('active');
                document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
            }
        }

        if (mobileMenuToggle) {
            bindOnce(mobileMenuToggle, 'click', toggleMobileMenu, 'MobileMenuToggle');
        }

        if (sidebarOverlay) {
            bindOnce(sidebarOverlay, 'click', toggleMobileMenu, 'SidebarOverlay');
        }

        // Close menu when clicking nav items
        bindQueryAllOnce('.nav-item', 'click', function() {
                if (window.innerWidth <= 1024 && sidebar && sidebar.classList.contains('active')) {
                    toggleMobileMenu();
                }
        }, 'NavItem');

        // Close menu on window resize
        if (!window.__cvMobileMenuResizeBound) {
            window.__cvMobileMenuResizeBound = true;
            window.addEventListener('resize', function() {
                if (window.innerWidth > 1024 && sidebar && sidebar.classList.contains('active')) {
                    toggleMobileMenu();
                }
            });
        }
    }

    /* ========================================
       Toggle Switches
    ======================================== */
    function initToggleSwitches() {
        document.querySelectorAll('.toggle-switch').forEach(function(toggle) {
            // Skip dark mode toggle as it's handled separately
            if (toggle.id !== 'darkModeToggle') {
                bindOnce(toggle, 'click', function() {
                    toggle.classList.toggle('active');
                }, 'GenericToggleSwitch');
            }
        });
    }

    /* ========================================
       Copy to Clipboard
    ======================================== */
    function initCopyButtons() {
        document.querySelectorAll('.copy-btn').forEach(function(btn) {
            bindOnce(btn, 'click', function() {
                const addressElement = btn.parentElement.querySelector('.wallet-address');
                if (addressElement) {
                    const address = addressElement.textContent;
                    navigator.clipboard.writeText(address).then(function() {
                        // Show success state
                        btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b8e6b" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>';
                        
                        // Reset after 2 seconds
                        setTimeout(function() {
                            btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>';
                        }, 2000);
                    });
                }
            }, 'CopyBtn');
        });
    }

    /* ========================================
       Settings Tabs
    ======================================== */
    function initSettingsTabs() {
        document.querySelectorAll('.settings-tab').forEach(function(tab) {
            bindOnce(tab, 'click', function() {
                // Remove active from all tabs
                document.querySelectorAll('.settings-tab').forEach(function(t) {
                    t.classList.remove('active');
                });
                
                // Remove active from all content
                document.querySelectorAll('.settings-content').forEach(function(c) {
                    c.classList.remove('active');
                });
                
                // Add active to clicked tab
                tab.classList.add('active');
                
                // Show corresponding content
                const targetId = tab.dataset.tab;
                const targetContent = document.getElementById(targetId);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            }, 'SettingsTab');
        });
    }

    /* ========================================
       Filter Tabs (Markets Page)
    ======================================== */
    function initFilterTabs() {
        document.querySelectorAll('.filter-tab').forEach(function(tab) {
            bindOnce(tab, 'click', function() {
                document.querySelectorAll('.filter-tab').forEach(function(t) {
                    t.classList.remove('active');
                });
                tab.classList.add('active');
            }, 'FilterTab');
        });
    }

    /* ========================================
       Star/Favorite Toggle
    ======================================== */
    function initStarButtons() {
        document.querySelectorAll('.star-btn').forEach(function(btn) {
            bindOnce(btn, 'click', function() {
                btn.classList.toggle('active');
                btn.textContent = btn.classList.contains('active') ? '★' : '☆';
            }, 'StarBtn');
        });
    }

    /* ========================================
       Search Functionality
    ======================================== */
    function initSearch() {
        const searchInput = document.getElementById('searchInput');
        
        if (searchInput) {
            bindOnce(searchInput, 'input', function(e) {
                const search = e.target.value.toLowerCase();
                
                document.querySelectorAll('.market-table tbody tr').forEach(function(row) {
                    const nameElement = row.querySelector('.coin-name');
                    const symbolElement = row.querySelector('.coin-symbol');
                    
                    if (nameElement && symbolElement) {
                        const name = nameElement.textContent.toLowerCase();
                        const symbol = symbolElement.textContent.toLowerCase();
                        row.style.display = (name.includes(search) || symbol.includes(search)) ? '' : 'none';
                    }
                });
            }, 'SearchInput');
        }
    }

    /* ========================================
       Checkbox Toggle
    ======================================== */
    function initCheckboxes() {
        document.querySelectorAll('.checkbox-wrapper').forEach(function(wrapper) {
            bindOnce(wrapper, 'click', function() {
                const checkbox = wrapper.querySelector('.checkbox');
                if (checkbox) {
                    checkbox.classList.toggle('checked');
                }
            }, 'CheckboxWrapper');
        });
    }

    /* ========================================
       Password Toggle
    ======================================== */
    function initPasswordToggle() {
        document.querySelectorAll('.password-toggle').forEach(function(btn) {
            bindOnce(btn, 'click', function() {
                const targetId = btn.dataset.target;
                const input = document.getElementById(targetId);
                
                if (input) {
                    const type = input.type === 'password' ? 'text' : 'password';
                    input.type = type;
                }
            }, 'PasswordToggle');
        });
    }

    /* ========================================
       Password Strength Meter
    ======================================== */
    function initPasswordStrength() {
        const passwordInput = document.getElementById('registerPassword');
        const strengthBars = document.querySelectorAll('.strength-bar');
        
        if (passwordInput && strengthBars.length > 0) {
            bindOnce(passwordInput, 'input', function() {
                const password = passwordInput.value;
                let strength = 0;

                if (password.length >= 8) strength++;
                if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
                if (/\d/.test(password)) strength++;
                if (/[^a-zA-Z0-9]/.test(password)) strength++;

                strengthBars.forEach(function(bar, index) {
                    bar.classList.remove('weak', 'medium', 'strong');
                    if (index < strength) {
                        if (strength <= 1) bar.classList.add('weak');
                        else if (strength <= 2) bar.classList.add('medium');
                        else bar.classList.add('strong');
                    }
                });
            }, 'RegisterPasswordStrength');
        }
    }

    /* ========================================
       Auth Tabs (Login Page)
    ======================================== */
    function initAuthTabs() {
        const authTabs = document.querySelectorAll('.auth-tab');
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        const formHeader = document.querySelector('.form-header');

        authTabs.forEach(function(tab) {
            bindOnce(tab, 'click', function() {
                authTabs.forEach(function(t) {
                    t.classList.remove('active');
                });
                tab.classList.add('active');

                if (tab.dataset.form === 'login') {
                    if (loginForm) loginForm.classList.add('active');
                    if (registerForm) registerForm.classList.remove('active');
                    if (formHeader) {
                        formHeader.querySelector('h1').textContent = 'Welcome Back';
                        formHeader.querySelector('p').textContent = 'Enter your credentials to access your account';
                    }
                } else {
                    if (registerForm) registerForm.classList.add('active');
                    if (loginForm) loginForm.classList.remove('active');
                    if (formHeader) {
                        formHeader.querySelector('h1').textContent = 'Create Account';
                        formHeader.querySelector('p').textContent = 'Start your crypto journey today';
                    }
                }
            }, 'AuthTab');
        });

        // Quick switch links
        const switchToRegister = document.getElementById('switchToRegister');
        const switchToLogin = document.getElementById('switchToLogin');

        if (switchToRegister && authTabs[1]) {
            bindOnce(switchToRegister, 'click', function(e) {
                e.preventDefault();
                authTabs[1].click();
            }, 'SwitchToRegister');
        }

        if (switchToLogin && authTabs[0]) {
            bindOnce(switchToLogin, 'click', function(e) {
                e.preventDefault();
                authTabs[0].click();
            }, 'SwitchToLogin');
        }
    }

    /* ========================================
       Form Submissions
    ======================================== */
    function initFormSubmissions() {
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');

        if (loginForm) {
            bindOnce(loginForm, 'submit', function(e) {
                e.preventDefault();
                window.location.href = 'index.html';
            }, 'LoginFormSubmit');
        }

        if (registerForm) {
            bindOnce(registerForm, 'submit', function(e) {
                e.preventDefault();
                
                const successMessage = document.getElementById('successMessage');
                const formHeader = document.querySelector('.form-header');
                const authTabs = document.querySelector('.auth-tabs');
                
                if (successMessage) {
                    registerForm.style.display = 'none';
                    if (authTabs) authTabs.style.display = 'none';
                    successMessage.classList.add('active');
                    if (formHeader) {
                        formHeader.querySelector('h1').textContent = 'Success!';
                        formHeader.querySelector('p').textContent = '';
                    }
                }
            }, 'RegisterFormSubmit');
        }
    }

    /* ========================================
       Initialize All
    ======================================== */
    function init() {
        initThemeToggle();
        initDarkModeToggle();
        initMobileMenu();
        initToggleSwitches();
        initCopyButtons();
        initSettingsTabs();
        initFilterTabs();
        initStarButtons();
        initSearch();
        initCheckboxes();
        initPasswordToggle();
        initPasswordStrength();
        initAuthTabs();
        initFormSubmissions();
    }

    window.CryptoVaultInit = init;
    window.addEventListener('cryptovault:init', init);

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
