(function () {
    'use strict';

    if (typeof MyApp === 'undefined') {
        throw new Error('MyApp must be loaded first');
    }

    MyApp.namespace('plugins.storage');
    MyApp.namespace('plugins.validation');
    MyApp.namespace('plugins.router');

    MyApp.plugins = MyApp.plugins || {};

    MyApp.plugins.storage = {
        set(key, value) {
            localStorage.setItem(key, JSON.stringify(value));
        },
        get(key) {
            return JSON.parse(localStorage.getItem(key));
        },
        remove(key) {
            localStorage.removeItem(key);
        }
    };

    MyApp.plugins.validation = {
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        validate(data, rules) {
            var errors = [];

            Object.keys(rules).forEach(field => {
                var value = data[field];
                var rule = rules[field];

                if (rule.required && !value) {
                    errors.push(field + ' required');
                }

                if (value && rule.pattern && !rule.pattern.test(value)) {
                    errors.push(field + ' invalid');
                }
            });

            return {
                valid: errors.length === 0,
                errors
            };
        }
    };

    MyApp.plugins.router = (function () {
        var routes = [];

        function addRoute(path, handler) {
            routes.push({ path, handler });
        }

        function navigate(path) {
            var route = routes.find(r => r.path === path);
            if (route) route.handler();
        }

        return { addRoute, navigate };
    })();

    MyApp.plugins.register = function (namespace, plugin) {
        var parts = namespace.split('.');
        var current = MyApp;

        parts.forEach(p => {
            current[p] = current[p] || {};
            current = current[p];
        });

        Object.assign(current, plugin);
    };

})();