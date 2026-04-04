(function (root, factory) {

    if (typeof define === 'function' && define.amd) {
        define(['jquery', 'underscore'], factory);

    } else if (typeof module === 'object' && module.exports) {
        module.exports = factory(require('jquery'), require('underscore'));

    } else {
        root.MyLib = factory(root.jQuery, root._);
    }

}(typeof self !== 'undefined' ? self : this, function ($, _) {
    'use strict';

    var MyLib = {};

    MyLib.namespace = function (ns) {
        var parts = ns.split('.');
        var parent = MyLib;

        for (var i = 0; i < parts.length; i++) {
            if (!parent[parts[i]]) {
                parent[parts[i]] = {};
            }
            parent = parent[parts[i]];
        }

        return parent;
    };

    MyLib.namespace('utils.array');
    MyLib.namespace('utils.string');
    MyLib.namespace('events');

    MyLib.utils.array.unique = function (arr) {
        if (_ && _.uniq) return _.uniq(arr);
        return [...new Set(arr)];
    };

    MyLib.utils.string.capitalize = function (str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    };

    MyLib.events.EventEmitter = function () {
        this.events = {};
    };

    MyLib.events.EventEmitter.prototype.on = function (event, handler) {
        (this.events[event] = this.events[event] || []).push(handler);
        return this;
    };

    MyLib.events.EventEmitter.prototype.emit = function (event) {
        var args = [].slice.call(arguments, 1);
        (this.events[event] || []).forEach(fn => fn.apply(this, args));
        return this;
    };

    return MyLib;
}));