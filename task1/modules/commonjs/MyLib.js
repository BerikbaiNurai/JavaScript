'use strict';

function namespace(ns) {
    var parts = ns.split('.');
    var parent = MyLib;

    if (parts[0] === 'MyLib') {
        parts = parts.slice(1);
    }

    for (var i = 0; i < parts.length; i++) {
        if (!parent[parts[i]]) {
            parent[parts[i]] = {};
        }
        parent = parent[parts[i]];
    }

    return parent;
}

var MyLib = {
    version: '1.0.0',
    namespace: namespace
};

namespace('utils.array');
namespace('utils.string');
namespace('utils.object');
namespace('dom.element');

MyLib.utils.array.unique = arr => [...new Set(arr)];

MyLib.utils.array.groupBy = function (arr, key) {
    return arr.reduce(function (acc, item) {
        var group = typeof key === 'function' ? key(item) : item[key];
        (acc[group] = acc[group] || []).push(item);
        return acc;
    }, {});
};

MyLib.utils.array.chunk = function (arr, size) {
    var chunks = [];
    for (var i = 0; i < arr.length; i += size) {
        chunks.push(arr.slice(i, i + size));
    }
    return chunks;
};

MyLib.utils.string.capitalize = function (str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

MyLib.utils.string.slugify = function (str) {
    return str.toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
};

MyLib.utils.object.pick = function (obj, keys) {
    return keys.reduce(function (acc, key) {
        if (obj.hasOwnProperty(key)) acc[key] = obj[key];
        return acc;
    }, {});
};

MyLib.utils.object.omit = function (obj, keys) {
    var result = {};
    Object.keys(obj).forEach(function (key) {
        if (!keys.includes(key)) result[key] = obj[key];
    });
    return result;
};

MyLib.dom.element.create = function (tag, attrs) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(key => el.setAttribute(key, attrs[key]));
    return el;
};

MyLib.dom.element.get = function (selector) {
    return document.querySelector(selector);
};

module.exports = MyLib;