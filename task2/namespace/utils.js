(function () {
    'use strict';

    if (typeof MyApp === 'undefined') {
        throw new Error('MyApp must be loaded first');
    }

    MyApp.namespace('utils.array');
    MyApp.namespace('utils.string');
    MyApp.namespace('utils.date');
    MyApp.namespace('utils.number');

    MyApp.utils.array = MyApp.utils.array || {};
    MyApp.utils.string = MyApp.utils.string || {};
    MyApp.utils.date = MyApp.utils.date || {};
    MyApp.utils.number = MyApp.utils.number || {};

    MyApp.utils.array.unique = arr => [...new Set(arr)];

    MyApp.utils.array.compact = arr => arr.filter(Boolean);

    MyApp.utils.array.chunk = function (arr, size) {
        var result = [];
        for (var i = 0; i < arr.length; i += size) {
            result.push(arr.slice(i, i + size));
        }
        return result;
    };

    MyApp.utils.array.shuffle = function (arr) {
        var a = arr.slice();
        for (var i = a.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    };

    MyApp.utils.string.capitalize = str =>
        str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

    MyApp.utils.string.titleize = function (str) {
        return str.split(' ').map(MyApp.utils.string.capitalize).join(' ');
    };

    MyApp.utils.string.slugify = function (str) {
        return str.toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/[\s_-]+/g, '-')
            .replace(/^-+|-+$/g, '');
    };

    MyApp.utils.string.truncate = function (str, length, suffix = '...') {
        return str.length <= length ? str : str.slice(0, length - suffix.length) + suffix;
    };

    MyApp.utils.date.isToday = function (date) {
        var d = new Date(date);
        return d.toDateString() === new Date().toDateString();
    };

    MyApp.utils.date.daysDiff = function (d1, d2) {
        return Math.ceil(Math.abs(new Date(d2) - new Date(d1)) / (1000 * 60 * 60 * 24));
    };

    MyApp.utils.number.random = (min, max) =>
        Math.floor(Math.random() * (max - min + 1)) + min;

    MyApp.utils.number.clamp = (num, min, max) =>
        Math.min(Math.max(num, min), max);

})();