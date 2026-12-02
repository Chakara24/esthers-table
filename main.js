(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc2) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc2 = __getOwnPropDesc(from, key)) || desc2.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../../opt/files/node_modules/react/cjs/react.production.min.js
  var require_react_production_min = __commonJS({
    "../../opt/files/node_modules/react/cjs/react.production.min.js"(exports) {
      "use strict";
      var l2 = /* @__PURE__ */ Symbol.for("react.element");
      var n = /* @__PURE__ */ Symbol.for("react.portal");
      var p = /* @__PURE__ */ Symbol.for("react.fragment");
      var q2 = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var r = /* @__PURE__ */ Symbol.for("react.profiler");
      var t = /* @__PURE__ */ Symbol.for("react.provider");
      var u = /* @__PURE__ */ Symbol.for("react.context");
      var v = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var w2 = /* @__PURE__ */ Symbol.for("react.suspense");
      var x2 = /* @__PURE__ */ Symbol.for("react.memo");
      var y = /* @__PURE__ */ Symbol.for("react.lazy");
      var z3 = Symbol.iterator;
      function A2(a) {
        if (null === a || "object" !== typeof a) return null;
        a = z3 && a[z3] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var B2 = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function() {
      }, enqueueReplaceState: function() {
      }, enqueueSetState: function() {
      } };
      var C = Object.assign;
      var D2 = {};
      function E3(a, b, e2) {
        this.props = a;
        this.context = b;
        this.refs = D2;
        this.updater = e2 || B2;
      }
      E3.prototype.isReactComponent = {};
      E3.prototype.setState = function(a, b) {
        if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a, b, "setState");
      };
      E3.prototype.forceUpdate = function(a) {
        this.updater.enqueueForceUpdate(this, a, "forceUpdate");
      };
      function F2() {
      }
      F2.prototype = E3.prototype;
      function G2(a, b, e2) {
        this.props = a;
        this.context = b;
        this.refs = D2;
        this.updater = e2 || B2;
      }
      var H3 = G2.prototype = new F2();
      H3.constructor = G2;
      C(H3, E3.prototype);
      H3.isPureReactComponent = true;
      var I3 = Array.isArray;
      var J2 = Object.prototype.hasOwnProperty;
      var K2 = { current: null };
      var L2 = { key: true, ref: true, __self: true, __source: true };
      function M2(a, b, e2) {
        var d, c = {}, k3 = null, h2 = null;
        if (null != b) for (d in void 0 !== b.ref && (h2 = b.ref), void 0 !== b.key && (k3 = "" + b.key), b) J2.call(b, d) && !L2.hasOwnProperty(d) && (c[d] = b[d]);
        var g = arguments.length - 2;
        if (1 === g) c.children = e2;
        else if (1 < g) {
          for (var f2 = Array(g), m = 0; m < g; m++) f2[m] = arguments[m + 2];
          c.children = f2;
        }
        if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
        return { $$typeof: l2, type: a, key: k3, ref: h2, props: c, _owner: K2.current };
      }
      function N3(a, b) {
        return { $$typeof: l2, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
      }
      function O2(a) {
        return "object" === typeof a && null !== a && a.$$typeof === l2;
      }
      function escape(a) {
        var b = { "=": "=0", ":": "=2" };
        return "$" + a.replace(/[=:]/g, function(a2) {
          return b[a2];
        });
      }
      var P2 = /\/+/g;
      function Q2(a, b) {
        return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
      }
      function R3(a, b, e2, d, c) {
        var k3 = typeof a;
        if ("undefined" === k3 || "boolean" === k3) a = null;
        var h2 = false;
        if (null === a) h2 = true;
        else switch (k3) {
          case "string":
          case "number":
            h2 = true;
            break;
          case "object":
            switch (a.$$typeof) {
              case l2:
              case n:
                h2 = true;
            }
        }
        if (h2) return h2 = a, c = c(h2), a = "" === d ? "." + Q2(h2, 0) : d, I3(c) ? (e2 = "", null != a && (e2 = a.replace(P2, "$&/") + "/"), R3(c, b, e2, "", function(a2) {
          return a2;
        })) : null != c && (O2(c) && (c = N3(c, e2 + (!c.key || h2 && h2.key === c.key ? "" : ("" + c.key).replace(P2, "$&/") + "/") + a)), b.push(c)), 1;
        h2 = 0;
        d = "" === d ? "." : d + ":";
        if (I3(a)) for (var g = 0; g < a.length; g++) {
          k3 = a[g];
          var f2 = d + Q2(k3, g);
          h2 += R3(k3, b, e2, f2, c);
        }
        else if (f2 = A2(a), "function" === typeof f2) for (a = f2.call(a), g = 0; !(k3 = a.next()).done; ) k3 = k3.value, f2 = d + Q2(k3, g++), h2 += R3(k3, b, e2, f2, c);
        else if ("object" === k3) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
        return h2;
      }
      function S(a, b, e2) {
        if (null == a) return a;
        var d = [], c = 0;
        R3(a, d, "", "", function(a2) {
          return b.call(e2, a2, c++);
        });
        return d;
      }
      function T(a) {
        if (-1 === a._status) {
          var b = a._result;
          b = b();
          b.then(function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
          }, function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
          });
          -1 === a._status && (a._status = 0, a._result = b);
        }
        if (1 === a._status) return a._result.default;
        throw a._result;
      }
      var U3 = { current: null };
      var V2 = { transition: null };
      var W3 = { ReactCurrentDispatcher: U3, ReactCurrentBatchConfig: V2, ReactCurrentOwner: K2 };
      function X3() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      exports.Children = { map: S, forEach: function(a, b, e2) {
        S(a, function() {
          b.apply(this, arguments);
        }, e2);
      }, count: function(a) {
        var b = 0;
        S(a, function() {
          b++;
        });
        return b;
      }, toArray: function(a) {
        return S(a, function(a2) {
          return a2;
        }) || [];
      }, only: function(a) {
        if (!O2(a)) throw Error("React.Children.only expected to receive a single React element child.");
        return a;
      } };
      exports.Component = E3;
      exports.Fragment = p;
      exports.Profiler = r;
      exports.PureComponent = G2;
      exports.StrictMode = q2;
      exports.Suspense = w2;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W3;
      exports.act = X3;
      exports.cloneElement = function(a, b, e2) {
        if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
        var d = C({}, a.props), c = a.key, k3 = a.ref, h2 = a._owner;
        if (null != b) {
          void 0 !== b.ref && (k3 = b.ref, h2 = K2.current);
          void 0 !== b.key && (c = "" + b.key);
          if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
          for (f2 in b) J2.call(b, f2) && !L2.hasOwnProperty(f2) && (d[f2] = void 0 === b[f2] && void 0 !== g ? g[f2] : b[f2]);
        }
        var f2 = arguments.length - 2;
        if (1 === f2) d.children = e2;
        else if (1 < f2) {
          g = Array(f2);
          for (var m = 0; m < f2; m++) g[m] = arguments[m + 2];
          d.children = g;
        }
        return { $$typeof: l2, type: a.type, key: c, ref: k3, props: d, _owner: h2 };
      };
      exports.createContext = function(a) {
        a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
        a.Provider = { $$typeof: t, _context: a };
        return a.Consumer = a;
      };
      exports.createElement = M2;
      exports.createFactory = function(a) {
        var b = M2.bind(null, a);
        b.type = a;
        return b;
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(a) {
        return { $$typeof: v, render: a };
      };
      exports.isValidElement = O2;
      exports.lazy = function(a) {
        return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T };
      };
      exports.memo = function(a, b) {
        return { $$typeof: x2, type: a, compare: void 0 === b ? null : b };
      };
      exports.startTransition = function(a) {
        var b = V2.transition;
        V2.transition = {};
        try {
          a();
        } finally {
          V2.transition = b;
        }
      };
      exports.unstable_act = X3;
      exports.useCallback = function(a, b) {
        return U3.current.useCallback(a, b);
      };
      exports.useContext = function(a) {
        return U3.current.useContext(a);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(a) {
        return U3.current.useDeferredValue(a);
      };
      exports.useEffect = function(a, b) {
        return U3.current.useEffect(a, b);
      };
      exports.useId = function() {
        return U3.current.useId();
      };
      exports.useImperativeHandle = function(a, b, e2) {
        return U3.current.useImperativeHandle(a, b, e2);
      };
      exports.useInsertionEffect = function(a, b) {
        return U3.current.useInsertionEffect(a, b);
      };
      exports.useLayoutEffect = function(a, b) {
        return U3.current.useLayoutEffect(a, b);
      };
      exports.useMemo = function(a, b) {
        return U3.current.useMemo(a, b);
      };
      exports.useReducer = function(a, b, e2) {
        return U3.current.useReducer(a, b, e2);
      };
      exports.useRef = function(a) {
        return U3.current.useRef(a);
      };
      exports.useState = function(a) {
        return U3.current.useState(a);
      };
      exports.useSyncExternalStore = function(a, b, e2) {
        return U3.current.useSyncExternalStore(a, b, e2);
      };
      exports.useTransition = function() {
        return U3.current.useTransition();
      };
      exports.version = "18.3.1";
    }
  });

  // ../../opt/files/node_modules/react/index.js
  var require_react = __commonJS({
    "../../opt/files/node_modules/react/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/scheduler/cjs/scheduler.production.min.js
  var require_scheduler_production_min = __commonJS({
    "../../opt/files/node_modules/scheduler/cjs/scheduler.production.min.js"(exports) {
      "use strict";
      function f2(a, b) {
        var c = a.length;
        a.push(b);
        a: for (; 0 < c; ) {
          var d = c - 1 >>> 1, e2 = a[d];
          if (0 < g(e2, b)) a[d] = b, a[c] = e2, c = d;
          else break a;
        }
      }
      function h2(a) {
        return 0 === a.length ? null : a[0];
      }
      function k3(a) {
        if (0 === a.length) return null;
        var b = a[0], c = a.pop();
        if (c !== b) {
          a[0] = c;
          a: for (var d = 0, e2 = a.length, w2 = e2 >>> 1; d < w2; ) {
            var m = 2 * (d + 1) - 1, C = a[m], n = m + 1, x2 = a[n];
            if (0 > g(C, c)) n < e2 && 0 > g(x2, C) ? (a[d] = x2, a[n] = c, d = n) : (a[d] = C, a[m] = c, d = m);
            else if (n < e2 && 0 > g(x2, c)) a[d] = x2, a[n] = c, d = n;
            else break a;
          }
        }
        return b;
      }
      function g(a, b) {
        var c = a.sortIndex - b.sortIndex;
        return 0 !== c ? c : a.id - b.id;
      }
      if ("object" === typeof performance && "function" === typeof performance.now) {
        l2 = performance;
        exports.unstable_now = function() {
          return l2.now();
        };
      } else {
        p = Date, q2 = p.now();
        exports.unstable_now = function() {
          return p.now() - q2;
        };
      }
      var l2;
      var p;
      var q2;
      var r = [];
      var t = [];
      var u = 1;
      var v = null;
      var y = 3;
      var z3 = false;
      var A2 = false;
      var B2 = false;
      var D2 = "function" === typeof setTimeout ? setTimeout : null;
      var E3 = "function" === typeof clearTimeout ? clearTimeout : null;
      var F2 = "undefined" !== typeof setImmediate ? setImmediate : null;
      "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function G2(a) {
        for (var b = h2(t); null !== b; ) {
          if (null === b.callback) k3(t);
          else if (b.startTime <= a) k3(t), b.sortIndex = b.expirationTime, f2(r, b);
          else break;
          b = h2(t);
        }
      }
      function H3(a) {
        B2 = false;
        G2(a);
        if (!A2) if (null !== h2(r)) A2 = true, I3(J2);
        else {
          var b = h2(t);
          null !== b && K2(H3, b.startTime - a);
        }
      }
      function J2(a, b) {
        A2 = false;
        B2 && (B2 = false, E3(L2), L2 = -1);
        z3 = true;
        var c = y;
        try {
          G2(b);
          for (v = h2(r); null !== v && (!(v.expirationTime > b) || a && !M2()); ) {
            var d = v.callback;
            if ("function" === typeof d) {
              v.callback = null;
              y = v.priorityLevel;
              var e2 = d(v.expirationTime <= b);
              b = exports.unstable_now();
              "function" === typeof e2 ? v.callback = e2 : v === h2(r) && k3(r);
              G2(b);
            } else k3(r);
            v = h2(r);
          }
          if (null !== v) var w2 = true;
          else {
            var m = h2(t);
            null !== m && K2(H3, m.startTime - b);
            w2 = false;
          }
          return w2;
        } finally {
          v = null, y = c, z3 = false;
        }
      }
      var N3 = false;
      var O2 = null;
      var L2 = -1;
      var P2 = 5;
      var Q2 = -1;
      function M2() {
        return exports.unstable_now() - Q2 < P2 ? false : true;
      }
      function R3() {
        if (null !== O2) {
          var a = exports.unstable_now();
          Q2 = a;
          var b = true;
          try {
            b = O2(true, a);
          } finally {
            b ? S() : (N3 = false, O2 = null);
          }
        } else N3 = false;
      }
      var S;
      if ("function" === typeof F2) S = function() {
        F2(R3);
      };
      else if ("undefined" !== typeof MessageChannel) {
        T = new MessageChannel(), U3 = T.port2;
        T.port1.onmessage = R3;
        S = function() {
          U3.postMessage(null);
        };
      } else S = function() {
        D2(R3, 0);
      };
      var T;
      var U3;
      function I3(a) {
        O2 = a;
        N3 || (N3 = true, S());
      }
      function K2(a, b) {
        L2 = D2(function() {
          a(exports.unstable_now());
        }, b);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(a) {
        a.callback = null;
      };
      exports.unstable_continueExecution = function() {
        A2 || z3 || (A2 = true, I3(J2));
      };
      exports.unstable_forceFrameRate = function(a) {
        0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P2 = 0 < a ? Math.floor(1e3 / a) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return y;
      };
      exports.unstable_getFirstCallbackNode = function() {
        return h2(r);
      };
      exports.unstable_next = function(a) {
        switch (y) {
          case 1:
          case 2:
          case 3:
            var b = 3;
            break;
          default:
            b = y;
        }
        var c = y;
        y = b;
        try {
          return a();
        } finally {
          y = c;
        }
      };
      exports.unstable_pauseExecution = function() {
      };
      exports.unstable_requestPaint = function() {
      };
      exports.unstable_runWithPriority = function(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            a = 3;
        }
        var c = y;
        y = a;
        try {
          return b();
        } finally {
          y = c;
        }
      };
      exports.unstable_scheduleCallback = function(a, b, c) {
        var d = exports.unstable_now();
        "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
        switch (a) {
          case 1:
            var e2 = -1;
            break;
          case 2:
            e2 = 250;
            break;
          case 5:
            e2 = 1073741823;
            break;
          case 4:
            e2 = 1e4;
            break;
          default:
            e2 = 5e3;
        }
        e2 = c + e2;
        a = { id: u++, callback: b, priorityLevel: a, startTime: c, expirationTime: e2, sortIndex: -1 };
        c > d ? (a.sortIndex = c, f2(t, a), null === h2(r) && a === h2(t) && (B2 ? (E3(L2), L2 = -1) : B2 = true, K2(H3, c - d))) : (a.sortIndex = e2, f2(r, a), A2 || z3 || (A2 = true, I3(J2)));
        return a;
      };
      exports.unstable_shouldYield = M2;
      exports.unstable_wrapCallback = function(a) {
        var b = y;
        return function() {
          var c = y;
          y = b;
          try {
            return a.apply(this, arguments);
          } finally {
            y = c;
          }
        };
      };
    }
  });

  // ../../opt/files/node_modules/scheduler/index.js
  var require_scheduler = __commonJS({
    "../../opt/files/node_modules/scheduler/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_scheduler_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/react-dom/cjs/react-dom.production.min.js
  var require_react_dom_production_min = __commonJS({
    "../../opt/files/node_modules/react-dom/cjs/react-dom.production.min.js"(exports) {
      "use strict";
      var aa2 = require_react();
      var ca2 = require_scheduler();
      function p(a) {
        for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
        return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      var da2 = /* @__PURE__ */ new Set();
      var ea2 = {};
      function fa2(a, b) {
        ha2(a, b);
        ha2(a + "Capture", b);
      }
      function ha2(a, b) {
        ea2[a] = b;
        for (a = 0; a < b.length; a++) da2.add(b[a]);
      }
      var ia2 = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement);
      var ja = Object.prototype.hasOwnProperty;
      var ka2 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
      var la2 = {};
      var ma2 = {};
      function oa2(a) {
        if (ja.call(ma2, a)) return true;
        if (ja.call(la2, a)) return false;
        if (ka2.test(a)) return ma2[a] = true;
        la2[a] = true;
        return false;
      }
      function pa2(a, b, c, d) {
        if (null !== c && 0 === c.type) return false;
        switch (typeof b) {
          case "function":
          case "symbol":
            return true;
          case "boolean":
            if (d) return false;
            if (null !== c) return !c.acceptsBooleans;
            a = a.toLowerCase().slice(0, 5);
            return "data-" !== a && "aria-" !== a;
          default:
            return false;
        }
      }
      function qa2(a, b, c, d) {
        if (null === b || "undefined" === typeof b || pa2(a, b, c, d)) return true;
        if (d) return false;
        if (null !== c) switch (c.type) {
          case 3:
            return !b;
          case 4:
            return false === b;
          case 5:
            return isNaN(b);
          case 6:
            return isNaN(b) || 1 > b;
        }
        return false;
      }
      function v(a, b, c, d, e2, f2, g) {
        this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
        this.attributeName = d;
        this.attributeNamespace = e2;
        this.mustUseProperty = c;
        this.propertyName = a;
        this.type = b;
        this.sanitizeURL = f2;
        this.removeEmptyString = g;
      }
      var z3 = {};
      "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
        z3[a] = new v(a, 0, false, a, null, false, false);
      });
      [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
        var b = a[0];
        z3[b] = new v(b, 1, false, a[1], null, false, false);
      });
      ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
        z3[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
      });
      ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
        z3[a] = new v(a, 2, false, a, null, false, false);
      });
      "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
        z3[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
      });
      ["checked", "multiple", "muted", "selected"].forEach(function(a) {
        z3[a] = new v(a, 3, true, a, null, false, false);
      });
      ["capture", "download"].forEach(function(a) {
        z3[a] = new v(a, 4, false, a, null, false, false);
      });
      ["cols", "rows", "size", "span"].forEach(function(a) {
        z3[a] = new v(a, 6, false, a, null, false, false);
      });
      ["rowSpan", "start"].forEach(function(a) {
        z3[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
      });
      var ra2 = /[\-:]([a-z])/g;
      function sa2(a) {
        return a[1].toUpperCase();
      }
      "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
        var b = a.replace(
          ra2,
          sa2
        );
        z3[b] = new v(b, 1, false, a, null, false, false);
      });
      "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
        var b = a.replace(ra2, sa2);
        z3[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
      });
      ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
        var b = a.replace(ra2, sa2);
        z3[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
      });
      ["tabIndex", "crossOrigin"].forEach(function(a) {
        z3[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
      });
      z3.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
      ["src", "href", "action", "formAction"].forEach(function(a) {
        z3[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
      });
      function ta2(a, b, c, d) {
        var e2 = z3.hasOwnProperty(b) ? z3[b] : null;
        if (null !== e2 ? 0 !== e2.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa2(b, c, e2, d) && (c = null), d || null === e2 ? oa2(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e2.mustUseProperty ? a[e2.propertyName] = null === c ? 3 === e2.type ? false : "" : c : (b = e2.attributeName, d = e2.attributeNamespace, null === c ? a.removeAttribute(b) : (e2 = e2.type, c = 3 === e2 || 4 === e2 && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
      }
      var ua2 = aa2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      var va2 = /* @__PURE__ */ Symbol.for("react.element");
      var wa2 = /* @__PURE__ */ Symbol.for("react.portal");
      var ya2 = /* @__PURE__ */ Symbol.for("react.fragment");
      var za2 = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var Aa2 = /* @__PURE__ */ Symbol.for("react.profiler");
      var Ba2 = /* @__PURE__ */ Symbol.for("react.provider");
      var Ca2 = /* @__PURE__ */ Symbol.for("react.context");
      var Da2 = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var Ea2 = /* @__PURE__ */ Symbol.for("react.suspense");
      var Fa2 = /* @__PURE__ */ Symbol.for("react.suspense_list");
      var Ga2 = /* @__PURE__ */ Symbol.for("react.memo");
      var Ha2 = /* @__PURE__ */ Symbol.for("react.lazy");
      var Ia2 = /* @__PURE__ */ Symbol.for("react.offscreen");
      var Ja2 = Symbol.iterator;
      function Ka(a) {
        if (null === a || "object" !== typeof a) return null;
        a = Ja2 && a[Ja2] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var A2 = Object.assign;
      var La2;
      function Ma2(a) {
        if (void 0 === La2) try {
          throw Error();
        } catch (c) {
          var b = c.stack.trim().match(/\n( *(at )?)/);
          La2 = b && b[1] || "";
        }
        return "\n" + La2 + a;
      }
      var Na2 = false;
      function Oa2(a, b) {
        if (!a || Na2) return "";
        Na2 = true;
        var c = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          if (b) if (b = function() {
            throw Error();
          }, Object.defineProperty(b.prototype, "props", { set: function() {
            throw Error();
          } }), "object" === typeof Reflect && Reflect.construct) {
            try {
              Reflect.construct(b, []);
            } catch (l2) {
              var d = l2;
            }
            Reflect.construct(a, [], b);
          } else {
            try {
              b.call();
            } catch (l2) {
              d = l2;
            }
            a.call(b.prototype);
          }
          else {
            try {
              throw Error();
            } catch (l2) {
              d = l2;
            }
            a();
          }
        } catch (l2) {
          if (l2 && d && "string" === typeof l2.stack) {
            for (var e2 = l2.stack.split("\n"), f2 = d.stack.split("\n"), g = e2.length - 1, h2 = f2.length - 1; 1 <= g && 0 <= h2 && e2[g] !== f2[h2]; ) h2--;
            for (; 1 <= g && 0 <= h2; g--, h2--) if (e2[g] !== f2[h2]) {
              if (1 !== g || 1 !== h2) {
                do
                  if (g--, h2--, 0 > h2 || e2[g] !== f2[h2]) {
                    var k3 = "\n" + e2[g].replace(" at new ", " at ");
                    a.displayName && k3.includes("<anonymous>") && (k3 = k3.replace("<anonymous>", a.displayName));
                    return k3;
                  }
                while (1 <= g && 0 <= h2);
              }
              break;
            }
          }
        } finally {
          Na2 = false, Error.prepareStackTrace = c;
        }
        return (a = a ? a.displayName || a.name : "") ? Ma2(a) : "";
      }
      function Pa2(a) {
        switch (a.tag) {
          case 5:
            return Ma2(a.type);
          case 16:
            return Ma2("Lazy");
          case 13:
            return Ma2("Suspense");
          case 19:
            return Ma2("SuspenseList");
          case 0:
          case 2:
          case 15:
            return a = Oa2(a.type, false), a;
          case 11:
            return a = Oa2(a.type.render, false), a;
          case 1:
            return a = Oa2(a.type, true), a;
          default:
            return "";
        }
      }
      function Qa2(a) {
        if (null == a) return null;
        if ("function" === typeof a) return a.displayName || a.name || null;
        if ("string" === typeof a) return a;
        switch (a) {
          case ya2:
            return "Fragment";
          case wa2:
            return "Portal";
          case Aa2:
            return "Profiler";
          case za2:
            return "StrictMode";
          case Ea2:
            return "Suspense";
          case Fa2:
            return "SuspenseList";
        }
        if ("object" === typeof a) switch (a.$$typeof) {
          case Ca2:
            return (a.displayName || "Context") + ".Consumer";
          case Ba2:
            return (a._context.displayName || "Context") + ".Provider";
          case Da2:
            var b = a.render;
            a = a.displayName;
            a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
            return a;
          case Ga2:
            return b = a.displayName || null, null !== b ? b : Qa2(a.type) || "Memo";
          case Ha2:
            b = a._payload;
            a = a._init;
            try {
              return Qa2(a(b));
            } catch (c) {
            }
        }
        return null;
      }
      function Ra2(a) {
        var b = a.type;
        switch (a.tag) {
          case 24:
            return "Cache";
          case 9:
            return (b.displayName || "Context") + ".Consumer";
          case 10:
            return (b._context.displayName || "Context") + ".Provider";
          case 18:
            return "DehydratedFragment";
          case 11:
            return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
          case 7:
            return "Fragment";
          case 5:
            return b;
          case 4:
            return "Portal";
          case 3:
            return "Root";
          case 6:
            return "Text";
          case 16:
            return Qa2(b);
          case 8:
            return b === za2 ? "StrictMode" : "Mode";
          case 22:
            return "Offscreen";
          case 12:
            return "Profiler";
          case 21:
            return "Scope";
          case 13:
            return "Suspense";
          case 19:
            return "SuspenseList";
          case 25:
            return "TracingMarker";
          case 1:
          case 0:
          case 17:
          case 2:
          case 14:
          case 15:
            if ("function" === typeof b) return b.displayName || b.name || null;
            if ("string" === typeof b) return b;
        }
        return null;
      }
      function Sa2(a) {
        switch (typeof a) {
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return a;
          case "object":
            return a;
          default:
            return "";
        }
      }
      function Ta2(a) {
        var b = a.type;
        return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
      }
      function Ua(a) {
        var b = Ta2(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
        if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
          var e2 = c.get, f2 = c.set;
          Object.defineProperty(a, b, { configurable: true, get: function() {
            return e2.call(this);
          }, set: function(a2) {
            d = "" + a2;
            f2.call(this, a2);
          } });
          Object.defineProperty(a, b, { enumerable: c.enumerable });
          return { getValue: function() {
            return d;
          }, setValue: function(a2) {
            d = "" + a2;
          }, stopTracking: function() {
            a._valueTracker = null;
            delete a[b];
          } };
        }
      }
      function Va2(a) {
        a._valueTracker || (a._valueTracker = Ua(a));
      }
      function Wa2(a) {
        if (!a) return false;
        var b = a._valueTracker;
        if (!b) return true;
        var c = b.getValue();
        var d = "";
        a && (d = Ta2(a) ? a.checked ? "true" : "false" : a.value);
        a = d;
        return a !== c ? (b.setValue(a), true) : false;
      }
      function Xa2(a) {
        a = a || ("undefined" !== typeof document ? document : void 0);
        if ("undefined" === typeof a) return null;
        try {
          return a.activeElement || a.body;
        } catch (b) {
          return a.body;
        }
      }
      function Ya2(a, b) {
        var c = b.checked;
        return A2({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
      }
      function Za(a, b) {
        var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
        c = Sa2(null != b.value ? b.value : c);
        a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
      }
      function ab(a, b) {
        b = b.checked;
        null != b && ta2(a, "checked", b, false);
      }
      function bb(a, b) {
        ab(a, b);
        var c = Sa2(b.value), d = b.type;
        if (null != c) if ("number" === d) {
          if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
        } else a.value !== "" + c && (a.value = "" + c);
        else if ("submit" === d || "reset" === d) {
          a.removeAttribute("value");
          return;
        }
        b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa2(b.defaultValue));
        null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
      }
      function db(a, b, c) {
        if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
          var d = b.type;
          if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
          b = "" + a._wrapperState.initialValue;
          c || b === a.value || (a.value = b);
          a.defaultValue = b;
        }
        c = a.name;
        "" !== c && (a.name = "");
        a.defaultChecked = !!a._wrapperState.initialChecked;
        "" !== c && (a.name = c);
      }
      function cb(a, b, c) {
        if ("number" !== b || Xa2(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
      }
      var eb = Array.isArray;
      function fb(a, b, c, d) {
        a = a.options;
        if (b) {
          b = {};
          for (var e2 = 0; e2 < c.length; e2++) b["$" + c[e2]] = true;
          for (c = 0; c < a.length; c++) e2 = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e2 && (a[c].selected = e2), e2 && d && (a[c].defaultSelected = true);
        } else {
          c = "" + Sa2(c);
          b = null;
          for (e2 = 0; e2 < a.length; e2++) {
            if (a[e2].value === c) {
              a[e2].selected = true;
              d && (a[e2].defaultSelected = true);
              return;
            }
            null !== b || a[e2].disabled || (b = a[e2]);
          }
          null !== b && (b.selected = true);
        }
      }
      function gb(a, b) {
        if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
        return A2({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
      }
      function hb(a, b) {
        var c = b.value;
        if (null == c) {
          c = b.children;
          b = b.defaultValue;
          if (null != c) {
            if (null != b) throw Error(p(92));
            if (eb(c)) {
              if (1 < c.length) throw Error(p(93));
              c = c[0];
            }
            b = c;
          }
          null == b && (b = "");
          c = b;
        }
        a._wrapperState = { initialValue: Sa2(c) };
      }
      function ib(a, b) {
        var c = Sa2(b.value), d = Sa2(b.defaultValue);
        null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
        null != d && (a.defaultValue = "" + d);
      }
      function jb(a) {
        var b = a.textContent;
        b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
      }
      function kb(a) {
        switch (a) {
          case "svg":
            return "http://www.w3.org/2000/svg";
          case "math":
            return "http://www.w3.org/1998/Math/MathML";
          default:
            return "http://www.w3.org/1999/xhtml";
        }
      }
      function lb(a, b) {
        return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
      }
      var mb;
      var nb = (function(a) {
        return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e2) {
          MSApp.execUnsafeLocalFunction(function() {
            return a(b, c, d, e2);
          });
        } : a;
      })(function(a, b) {
        if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
        else {
          mb = mb || document.createElement("div");
          mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
          for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
          for (; b.firstChild; ) a.appendChild(b.firstChild);
        }
      });
      function ob(a, b) {
        if (b) {
          var c = a.firstChild;
          if (c && c === a.lastChild && 3 === c.nodeType) {
            c.nodeValue = b;
            return;
          }
        }
        a.textContent = b;
      }
      var pb = {
        animationIterationCount: true,
        aspectRatio: true,
        borderImageOutset: true,
        borderImageSlice: true,
        borderImageWidth: true,
        boxFlex: true,
        boxFlexGroup: true,
        boxOrdinalGroup: true,
        columnCount: true,
        columns: true,
        flex: true,
        flexGrow: true,
        flexPositive: true,
        flexShrink: true,
        flexNegative: true,
        flexOrder: true,
        gridArea: true,
        gridRow: true,
        gridRowEnd: true,
        gridRowSpan: true,
        gridRowStart: true,
        gridColumn: true,
        gridColumnEnd: true,
        gridColumnSpan: true,
        gridColumnStart: true,
        fontWeight: true,
        lineClamp: true,
        lineHeight: true,
        opacity: true,
        order: true,
        orphans: true,
        tabSize: true,
        widows: true,
        zIndex: true,
        zoom: true,
        fillOpacity: true,
        floodOpacity: true,
        stopOpacity: true,
        strokeDasharray: true,
        strokeDashoffset: true,
        strokeMiterlimit: true,
        strokeOpacity: true,
        strokeWidth: true
      };
      var qb = ["Webkit", "ms", "Moz", "O"];
      Object.keys(pb).forEach(function(a) {
        qb.forEach(function(b) {
          b = b + a.charAt(0).toUpperCase() + a.substring(1);
          pb[b] = pb[a];
        });
      });
      function rb(a, b, c) {
        return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
      }
      function sb(a, b) {
        a = a.style;
        for (var c in b) if (b.hasOwnProperty(c)) {
          var d = 0 === c.indexOf("--"), e2 = rb(c, b[c], d);
          "float" === c && (c = "cssFloat");
          d ? a.setProperty(c, e2) : a[c] = e2;
        }
      }
      var tb = A2({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
      function ub(a, b) {
        if (b) {
          if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
          if (null != b.dangerouslySetInnerHTML) {
            if (null != b.children) throw Error(p(60));
            if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
          }
          if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
        }
      }
      function vb(a, b) {
        if (-1 === a.indexOf("-")) return "string" === typeof b.is;
        switch (a) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return false;
          default:
            return true;
        }
      }
      var wb = null;
      function xb(a) {
        a = a.target || a.srcElement || window;
        a.correspondingUseElement && (a = a.correspondingUseElement);
        return 3 === a.nodeType ? a.parentNode : a;
      }
      var yb = null;
      var zb = null;
      var Ab = null;
      function Bb(a) {
        if (a = Cb(a)) {
          if ("function" !== typeof yb) throw Error(p(280));
          var b = a.stateNode;
          b && (b = Db(b), yb(a.stateNode, a.type, b));
        }
      }
      function Eb(a) {
        zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
      }
      function Fb() {
        if (zb) {
          var a = zb, b = Ab;
          Ab = zb = null;
          Bb(a);
          if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
        }
      }
      function Gb(a, b) {
        return a(b);
      }
      function Hb() {
      }
      var Ib = false;
      function Jb(a, b, c) {
        if (Ib) return a(b, c);
        Ib = true;
        try {
          return Gb(a, b, c);
        } finally {
          if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
        }
      }
      function Kb(a, b) {
        var c = a.stateNode;
        if (null === c) return null;
        var d = Db(c);
        if (null === d) return null;
        c = d[b];
        a: switch (b) {
          case "onClick":
          case "onClickCapture":
          case "onDoubleClick":
          case "onDoubleClickCapture":
          case "onMouseDown":
          case "onMouseDownCapture":
          case "onMouseMove":
          case "onMouseMoveCapture":
          case "onMouseUp":
          case "onMouseUpCapture":
          case "onMouseEnter":
            (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
            a = !d;
            break a;
          default:
            a = false;
        }
        if (a) return null;
        if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
        return c;
      }
      var Lb = false;
      if (ia2) try {
        Mb = {};
        Object.defineProperty(Mb, "passive", { get: function() {
          Lb = true;
        } });
        window.addEventListener("test", Mb, Mb);
        window.removeEventListener("test", Mb, Mb);
      } catch (a) {
        Lb = false;
      }
      var Mb;
      function Nb(a, b, c, d, e2, f2, g, h2, k3) {
        var l2 = Array.prototype.slice.call(arguments, 3);
        try {
          b.apply(c, l2);
        } catch (m) {
          this.onError(m);
        }
      }
      var Ob = false;
      var Pb = null;
      var Qb = false;
      var Rb = null;
      var Sb = { onError: function(a) {
        Ob = true;
        Pb = a;
      } };
      function Tb(a, b, c, d, e2, f2, g, h2, k3) {
        Ob = false;
        Pb = null;
        Nb.apply(Sb, arguments);
      }
      function Ub(a, b, c, d, e2, f2, g, h2, k3) {
        Tb.apply(this, arguments);
        if (Ob) {
          if (Ob) {
            var l2 = Pb;
            Ob = false;
            Pb = null;
          } else throw Error(p(198));
          Qb || (Qb = true, Rb = l2);
        }
      }
      function Vb(a) {
        var b = a, c = a;
        if (a.alternate) for (; b.return; ) b = b.return;
        else {
          a = b;
          do
            b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
          while (a);
        }
        return 3 === b.tag ? c : null;
      }
      function Wb(a) {
        if (13 === a.tag) {
          var b = a.memoizedState;
          null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
          if (null !== b) return b.dehydrated;
        }
        return null;
      }
      function Xb(a) {
        if (Vb(a) !== a) throw Error(p(188));
      }
      function Yb(a) {
        var b = a.alternate;
        if (!b) {
          b = Vb(a);
          if (null === b) throw Error(p(188));
          return b !== a ? null : a;
        }
        for (var c = a, d = b; ; ) {
          var e2 = c.return;
          if (null === e2) break;
          var f2 = e2.alternate;
          if (null === f2) {
            d = e2.return;
            if (null !== d) {
              c = d;
              continue;
            }
            break;
          }
          if (e2.child === f2.child) {
            for (f2 = e2.child; f2; ) {
              if (f2 === c) return Xb(e2), a;
              if (f2 === d) return Xb(e2), b;
              f2 = f2.sibling;
            }
            throw Error(p(188));
          }
          if (c.return !== d.return) c = e2, d = f2;
          else {
            for (var g = false, h2 = e2.child; h2; ) {
              if (h2 === c) {
                g = true;
                c = e2;
                d = f2;
                break;
              }
              if (h2 === d) {
                g = true;
                d = e2;
                c = f2;
                break;
              }
              h2 = h2.sibling;
            }
            if (!g) {
              for (h2 = f2.child; h2; ) {
                if (h2 === c) {
                  g = true;
                  c = f2;
                  d = e2;
                  break;
                }
                if (h2 === d) {
                  g = true;
                  d = f2;
                  c = e2;
                  break;
                }
                h2 = h2.sibling;
              }
              if (!g) throw Error(p(189));
            }
          }
          if (c.alternate !== d) throw Error(p(190));
        }
        if (3 !== c.tag) throw Error(p(188));
        return c.stateNode.current === c ? a : b;
      }
      function Zb(a) {
        a = Yb(a);
        return null !== a ? $b(a) : null;
      }
      function $b(a) {
        if (5 === a.tag || 6 === a.tag) return a;
        for (a = a.child; null !== a; ) {
          var b = $b(a);
          if (null !== b) return b;
          a = a.sibling;
        }
        return null;
      }
      var ac = ca2.unstable_scheduleCallback;
      var bc2 = ca2.unstable_cancelCallback;
      var cc2 = ca2.unstable_shouldYield;
      var dc2 = ca2.unstable_requestPaint;
      var B2 = ca2.unstable_now;
      var ec2 = ca2.unstable_getCurrentPriorityLevel;
      var fc2 = ca2.unstable_ImmediatePriority;
      var gc2 = ca2.unstable_UserBlockingPriority;
      var hc2 = ca2.unstable_NormalPriority;
      var ic2 = ca2.unstable_LowPriority;
      var jc2 = ca2.unstable_IdlePriority;
      var kc2 = null;
      var lc2 = null;
      function mc2(a) {
        if (lc2 && "function" === typeof lc2.onCommitFiberRoot) try {
          lc2.onCommitFiberRoot(kc2, a, void 0, 128 === (a.current.flags & 128));
        } catch (b) {
        }
      }
      var oc2 = Math.clz32 ? Math.clz32 : nc2;
      var pc3 = Math.log;
      var qc = Math.LN2;
      function nc2(a) {
        a >>>= 0;
        return 0 === a ? 32 : 31 - (pc3(a) / qc | 0) | 0;
      }
      var rc2 = 64;
      var sc2 = 4194304;
      function tc2(a) {
        switch (a & -a) {
          case 1:
            return 1;
          case 2:
            return 2;
          case 4:
            return 4;
          case 8:
            return 8;
          case 16:
            return 16;
          case 32:
            return 32;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return a & 4194240;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return a & 130023424;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 1073741824;
          default:
            return a;
        }
      }
      function uc2(a, b) {
        var c = a.pendingLanes;
        if (0 === c) return 0;
        var d = 0, e2 = a.suspendedLanes, f2 = a.pingedLanes, g = c & 268435455;
        if (0 !== g) {
          var h2 = g & ~e2;
          0 !== h2 ? d = tc2(h2) : (f2 &= g, 0 !== f2 && (d = tc2(f2)));
        } else g = c & ~e2, 0 !== g ? d = tc2(g) : 0 !== f2 && (d = tc2(f2));
        if (0 === d) return 0;
        if (0 !== b && b !== d && 0 === (b & e2) && (e2 = d & -d, f2 = b & -b, e2 >= f2 || 16 === e2 && 0 !== (f2 & 4194240))) return b;
        0 !== (d & 4) && (d |= c & 16);
        b = a.entangledLanes;
        if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc2(b), e2 = 1 << c, d |= a[c], b &= ~e2;
        return d;
      }
      function vc2(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 4:
            return b + 250;
          case 8:
          case 16:
          case 32:
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return b + 5e3;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return -1;
          case 134217728:
          case 268435456:
          case 536870912:
          case 1073741824:
            return -1;
          default:
            return -1;
        }
      }
      function wc2(a, b) {
        for (var c = a.suspendedLanes, d = a.pingedLanes, e2 = a.expirationTimes, f2 = a.pendingLanes; 0 < f2; ) {
          var g = 31 - oc2(f2), h2 = 1 << g, k3 = e2[g];
          if (-1 === k3) {
            if (0 === (h2 & c) || 0 !== (h2 & d)) e2[g] = vc2(h2, b);
          } else k3 <= b && (a.expiredLanes |= h2);
          f2 &= ~h2;
        }
      }
      function xc2(a) {
        a = a.pendingLanes & -1073741825;
        return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
      }
      function yc2() {
        var a = rc2;
        rc2 <<= 1;
        0 === (rc2 & 4194240) && (rc2 = 64);
        return a;
      }
      function zc(a) {
        for (var b = [], c = 0; 31 > c; c++) b.push(a);
        return b;
      }
      function Ac2(a, b, c) {
        a.pendingLanes |= b;
        536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
        a = a.eventTimes;
        b = 31 - oc2(b);
        a[b] = c;
      }
      function Bc(a, b) {
        var c = a.pendingLanes & ~b;
        a.pendingLanes = b;
        a.suspendedLanes = 0;
        a.pingedLanes = 0;
        a.expiredLanes &= b;
        a.mutableReadLanes &= b;
        a.entangledLanes &= b;
        b = a.entanglements;
        var d = a.eventTimes;
        for (a = a.expirationTimes; 0 < c; ) {
          var e2 = 31 - oc2(c), f2 = 1 << e2;
          b[e2] = 0;
          d[e2] = -1;
          a[e2] = -1;
          c &= ~f2;
        }
      }
      function Cc2(a, b) {
        var c = a.entangledLanes |= b;
        for (a = a.entanglements; c; ) {
          var d = 31 - oc2(c), e2 = 1 << d;
          e2 & b | a[d] & b && (a[d] |= b);
          c &= ~e2;
        }
      }
      var C = 0;
      function Dc2(a) {
        a &= -a;
        return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
      }
      var Ec2;
      var Fc2;
      var Gc;
      var Hc2;
      var Ic2;
      var Jc2 = false;
      var Kc = [];
      var Lc2 = null;
      var Mc2 = null;
      var Nc2 = null;
      var Oc2 = /* @__PURE__ */ new Map();
      var Pc2 = /* @__PURE__ */ new Map();
      var Qc2 = [];
      var Rc2 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
      function Sc2(a, b) {
        switch (a) {
          case "focusin":
          case "focusout":
            Lc2 = null;
            break;
          case "dragenter":
          case "dragleave":
            Mc2 = null;
            break;
          case "mouseover":
          case "mouseout":
            Nc2 = null;
            break;
          case "pointerover":
          case "pointerout":
            Oc2.delete(b.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            Pc2.delete(b.pointerId);
        }
      }
      function Tc(a, b, c, d, e2, f2) {
        if (null === a || a.nativeEvent !== f2) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f2, targetContainers: [e2] }, null !== b && (b = Cb(b), null !== b && Fc2(b)), a;
        a.eventSystemFlags |= d;
        b = a.targetContainers;
        null !== e2 && -1 === b.indexOf(e2) && b.push(e2);
        return a;
      }
      function Uc2(a, b, c, d, e2) {
        switch (b) {
          case "focusin":
            return Lc2 = Tc(Lc2, a, b, c, d, e2), true;
          case "dragenter":
            return Mc2 = Tc(Mc2, a, b, c, d, e2), true;
          case "mouseover":
            return Nc2 = Tc(Nc2, a, b, c, d, e2), true;
          case "pointerover":
            var f2 = e2.pointerId;
            Oc2.set(f2, Tc(Oc2.get(f2) || null, a, b, c, d, e2));
            return true;
          case "gotpointercapture":
            return f2 = e2.pointerId, Pc2.set(f2, Tc(Pc2.get(f2) || null, a, b, c, d, e2)), true;
        }
        return false;
      }
      function Vc2(a) {
        var b = Wc2(a.target);
        if (null !== b) {
          var c = Vb(b);
          if (null !== c) {
            if (b = c.tag, 13 === b) {
              if (b = Wb(c), null !== b) {
                a.blockedOn = b;
                Ic2(a.priority, function() {
                  Gc(c);
                });
                return;
              }
            } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
              a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
              return;
            }
          }
        }
        a.blockedOn = null;
      }
      function Xc2(a) {
        if (null !== a.blockedOn) return false;
        for (var b = a.targetContainers; 0 < b.length; ) {
          var c = Yc2(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
          if (null === c) {
            c = a.nativeEvent;
            var d = new c.constructor(c.type, c);
            wb = d;
            c.target.dispatchEvent(d);
            wb = null;
          } else return b = Cb(c), null !== b && Fc2(b), a.blockedOn = c, false;
          b.shift();
        }
        return true;
      }
      function Zc(a, b, c) {
        Xc2(a) && c.delete(b);
      }
      function $c() {
        Jc2 = false;
        null !== Lc2 && Xc2(Lc2) && (Lc2 = null);
        null !== Mc2 && Xc2(Mc2) && (Mc2 = null);
        null !== Nc2 && Xc2(Nc2) && (Nc2 = null);
        Oc2.forEach(Zc);
        Pc2.forEach(Zc);
      }
      function ad2(a, b) {
        a.blockedOn === b && (a.blockedOn = null, Jc2 || (Jc2 = true, ca2.unstable_scheduleCallback(ca2.unstable_NormalPriority, $c)));
      }
      function bd(a) {
        function b(b2) {
          return ad2(b2, a);
        }
        if (0 < Kc.length) {
          ad2(Kc[0], a);
          for (var c = 1; c < Kc.length; c++) {
            var d = Kc[c];
            d.blockedOn === a && (d.blockedOn = null);
          }
        }
        null !== Lc2 && ad2(Lc2, a);
        null !== Mc2 && ad2(Mc2, a);
        null !== Nc2 && ad2(Nc2, a);
        Oc2.forEach(b);
        Pc2.forEach(b);
        for (c = 0; c < Qc2.length; c++) d = Qc2[c], d.blockedOn === a && (d.blockedOn = null);
        for (; 0 < Qc2.length && (c = Qc2[0], null === c.blockedOn); ) Vc2(c), null === c.blockedOn && Qc2.shift();
      }
      var cd2 = ua2.ReactCurrentBatchConfig;
      var dd = true;
      function ed2(a, b, c, d) {
        var e2 = C, f2 = cd2.transition;
        cd2.transition = null;
        try {
          C = 1, fd(a, b, c, d);
        } finally {
          C = e2, cd2.transition = f2;
        }
      }
      function gd2(a, b, c, d) {
        var e2 = C, f2 = cd2.transition;
        cd2.transition = null;
        try {
          C = 4, fd(a, b, c, d);
        } finally {
          C = e2, cd2.transition = f2;
        }
      }
      function fd(a, b, c, d) {
        if (dd) {
          var e2 = Yc2(a, b, c, d);
          if (null === e2) hd2(a, b, d, id2, c), Sc2(a, d);
          else if (Uc2(e2, a, b, c, d)) d.stopPropagation();
          else if (Sc2(a, d), b & 4 && -1 < Rc2.indexOf(a)) {
            for (; null !== e2; ) {
              var f2 = Cb(e2);
              null !== f2 && Ec2(f2);
              f2 = Yc2(a, b, c, d);
              null === f2 && hd2(a, b, d, id2, c);
              if (f2 === e2) break;
              e2 = f2;
            }
            null !== e2 && d.stopPropagation();
          } else hd2(a, b, d, null, c);
        }
      }
      var id2 = null;
      function Yc2(a, b, c, d) {
        id2 = null;
        a = xb(d);
        a = Wc2(a);
        if (null !== a) if (b = Vb(a), null === b) a = null;
        else if (c = b.tag, 13 === c) {
          a = Wb(b);
          if (null !== a) return a;
          a = null;
        } else if (3 === c) {
          if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
          a = null;
        } else b !== a && (a = null);
        id2 = a;
        return null;
      }
      function jd(a) {
        switch (a) {
          case "cancel":
          case "click":
          case "close":
          case "contextmenu":
          case "copy":
          case "cut":
          case "auxclick":
          case "dblclick":
          case "dragend":
          case "dragstart":
          case "drop":
          case "focusin":
          case "focusout":
          case "input":
          case "invalid":
          case "keydown":
          case "keypress":
          case "keyup":
          case "mousedown":
          case "mouseup":
          case "paste":
          case "pause":
          case "play":
          case "pointercancel":
          case "pointerdown":
          case "pointerup":
          case "ratechange":
          case "reset":
          case "resize":
          case "seeked":
          case "submit":
          case "touchcancel":
          case "touchend":
          case "touchstart":
          case "volumechange":
          case "change":
          case "selectionchange":
          case "textInput":
          case "compositionstart":
          case "compositionend":
          case "compositionupdate":
          case "beforeblur":
          case "afterblur":
          case "beforeinput":
          case "blur":
          case "fullscreenchange":
          case "focus":
          case "hashchange":
          case "popstate":
          case "select":
          case "selectstart":
            return 1;
          case "drag":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "mousemove":
          case "mouseout":
          case "mouseover":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "scroll":
          case "toggle":
          case "touchmove":
          case "wheel":
          case "mouseenter":
          case "mouseleave":
          case "pointerenter":
          case "pointerleave":
            return 4;
          case "message":
            switch (ec2()) {
              case fc2:
                return 1;
              case gc2:
                return 4;
              case hc2:
              case ic2:
                return 16;
              case jc2:
                return 536870912;
              default:
                return 16;
            }
          default:
            return 16;
        }
      }
      var kd = null;
      var ld2 = null;
      var md2 = null;
      function nd() {
        if (md2) return md2;
        var a, b = ld2, c = b.length, d, e2 = "value" in kd ? kd.value : kd.textContent, f2 = e2.length;
        for (a = 0; a < c && b[a] === e2[a]; a++) ;
        var g = c - a;
        for (d = 1; d <= g && b[c - d] === e2[f2 - d]; d++) ;
        return md2 = e2.slice(a, 1 < d ? 1 - d : void 0);
      }
      function od(a) {
        var b = a.keyCode;
        "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
        10 === a && (a = 13);
        return 32 <= a || 13 === a ? a : 0;
      }
      function pd2() {
        return true;
      }
      function qd() {
        return false;
      }
      function rd(a) {
        function b(b2, d, e2, f2, g) {
          this._reactName = b2;
          this._targetInst = e2;
          this.type = d;
          this.nativeEvent = f2;
          this.target = g;
          this.currentTarget = null;
          for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f2) : f2[c]);
          this.isDefaultPrevented = (null != f2.defaultPrevented ? f2.defaultPrevented : false === f2.returnValue) ? pd2 : qd;
          this.isPropagationStopped = qd;
          return this;
        }
        A2(b.prototype, { preventDefault: function() {
          this.defaultPrevented = true;
          var a2 = this.nativeEvent;
          a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd2);
        }, stopPropagation: function() {
          var a2 = this.nativeEvent;
          a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd2);
        }, persist: function() {
        }, isPersistent: pd2 });
        return b;
      }
      var sd2 = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
        return a.timeStamp || Date.now();
      }, defaultPrevented: 0, isTrusted: 0 };
      var td2 = rd(sd2);
      var ud2 = A2({}, sd2, { view: 0, detail: 0 });
      var vd = rd(ud2);
      var wd2;
      var xd2;
      var yd;
      var Ad = A2({}, ud2, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
        return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
      }, movementX: function(a) {
        if ("movementX" in a) return a.movementX;
        a !== yd && (yd && "mousemove" === a.type ? (wd2 = a.screenX - yd.screenX, xd2 = a.screenY - yd.screenY) : xd2 = wd2 = 0, yd = a);
        return wd2;
      }, movementY: function(a) {
        return "movementY" in a ? a.movementY : xd2;
      } });
      var Bd2 = rd(Ad);
      var Cd = A2({}, Ad, { dataTransfer: 0 });
      var Dd = rd(Cd);
      var Ed = A2({}, ud2, { relatedTarget: 0 });
      var Fd = rd(Ed);
      var Gd = A2({}, sd2, { animationName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Hd = rd(Gd);
      var Id = A2({}, sd2, { clipboardData: function(a) {
        return "clipboardData" in a ? a.clipboardData : window.clipboardData;
      } });
      var Jd = rd(Id);
      var Kd = A2({}, sd2, { data: 0 });
      var Ld = rd(Kd);
      var Md2 = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
      };
      var Nd = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
      };
      var Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
      function Pd2(a) {
        var b = this.nativeEvent;
        return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
      }
      function zd() {
        return Pd2;
      }
      var Qd2 = A2({}, ud2, { key: function(a) {
        if (a.key) {
          var b = Md2[a.key] || a.key;
          if ("Unidentified" !== b) return b;
        }
        return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
      }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
        return "keypress" === a.type ? od(a) : 0;
      }, keyCode: function(a) {
        return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      }, which: function(a) {
        return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      } });
      var Rd = rd(Qd2);
      var Sd = A2({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 });
      var Td = rd(Sd);
      var Ud = A2({}, ud2, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd });
      var Vd = rd(Ud);
      var Wd = A2({}, sd2, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Xd = rd(Wd);
      var Yd2 = A2({}, Ad, {
        deltaX: function(a) {
          return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
        },
        deltaY: function(a) {
          return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      });
      var Zd2 = rd(Yd2);
      var $d = [9, 13, 27, 32];
      var ae3 = ia2 && "CompositionEvent" in window;
      var be3 = null;
      ia2 && "documentMode" in document && (be3 = document.documentMode);
      var ce3 = ia2 && "TextEvent" in window && !be3;
      var de3 = ia2 && (!ae3 || be3 && 8 < be3 && 11 >= be3);
      var ee2 = String.fromCharCode(32);
      var fe3 = false;
      function ge2(a, b) {
        switch (a) {
          case "keyup":
            return -1 !== $d.indexOf(b.keyCode);
          case "keydown":
            return 229 !== b.keyCode;
          case "keypress":
          case "mousedown":
          case "focusout":
            return true;
          default:
            return false;
        }
      }
      function he3(a) {
        a = a.detail;
        return "object" === typeof a && "data" in a ? a.data : null;
      }
      var ie3 = false;
      function je3(a, b) {
        switch (a) {
          case "compositionend":
            return he3(b);
          case "keypress":
            if (32 !== b.which) return null;
            fe3 = true;
            return ee2;
          case "textInput":
            return a = b.data, a === ee2 && fe3 ? null : a;
          default:
            return null;
        }
      }
      function ke3(a, b) {
        if (ie3) return "compositionend" === a || !ae3 && ge2(a, b) ? (a = nd(), md2 = ld2 = kd = null, ie3 = false, a) : null;
        switch (a) {
          case "paste":
            return null;
          case "keypress":
            if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
              if (b.char && 1 < b.char.length) return b.char;
              if (b.which) return String.fromCharCode(b.which);
            }
            return null;
          case "compositionend":
            return de3 && "ko" !== b.locale ? null : b.data;
          default:
            return null;
        }
      }
      var le3 = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
      function me3(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return "input" === b ? !!le3[a.type] : "textarea" === b ? true : false;
      }
      function ne3(a, b, c, d) {
        Eb(d);
        b = oe2(b, "onChange");
        0 < b.length && (c = new td2("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
      }
      var pe3 = null;
      var qe3 = null;
      function re3(a) {
        se3(a, 0);
      }
      function te3(a) {
        var b = ue3(a);
        if (Wa2(b)) return a;
      }
      function ve3(a, b) {
        if ("change" === a) return b;
      }
      var we3 = false;
      if (ia2) {
        if (ia2) {
          ye3 = "oninput" in document;
          if (!ye3) {
            ze3 = document.createElement("div");
            ze3.setAttribute("oninput", "return;");
            ye3 = "function" === typeof ze3.oninput;
          }
          xe3 = ye3;
        } else xe3 = false;
        we3 = xe3 && (!document.documentMode || 9 < document.documentMode);
      }
      var xe3;
      var ye3;
      var ze3;
      function Ae2() {
        pe3 && (pe3.detachEvent("onpropertychange", Be3), qe3 = pe3 = null);
      }
      function Be3(a) {
        if ("value" === a.propertyName && te3(qe3)) {
          var b = [];
          ne3(b, qe3, a, xb(a));
          Jb(re3, b);
        }
      }
      function Ce3(a, b, c) {
        "focusin" === a ? (Ae2(), pe3 = b, qe3 = c, pe3.attachEvent("onpropertychange", Be3)) : "focusout" === a && Ae2();
      }
      function De2(a) {
        if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te3(qe3);
      }
      function Ee2(a, b) {
        if ("click" === a) return te3(b);
      }
      function Fe2(a, b) {
        if ("input" === a || "change" === a) return te3(b);
      }
      function Ge3(a, b) {
        return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
      }
      var He3 = "function" === typeof Object.is ? Object.is : Ge3;
      function Ie3(a, b) {
        if (He3(a, b)) return true;
        if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
        var c = Object.keys(a), d = Object.keys(b);
        if (c.length !== d.length) return false;
        for (d = 0; d < c.length; d++) {
          var e2 = c[d];
          if (!ja.call(b, e2) || !He3(a[e2], b[e2])) return false;
        }
        return true;
      }
      function Je3(a) {
        for (; a && a.firstChild; ) a = a.firstChild;
        return a;
      }
      function Ke3(a, b) {
        var c = Je3(a);
        a = 0;
        for (var d; c; ) {
          if (3 === c.nodeType) {
            d = a + c.textContent.length;
            if (a <= b && d >= b) return { node: c, offset: b - a };
            a = d;
          }
          a: {
            for (; c; ) {
              if (c.nextSibling) {
                c = c.nextSibling;
                break a;
              }
              c = c.parentNode;
            }
            c = void 0;
          }
          c = Je3(c);
        }
      }
      function Le3(a, b) {
        return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le3(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
      }
      function Me3() {
        for (var a = window, b = Xa2(); b instanceof a.HTMLIFrameElement; ) {
          try {
            var c = "string" === typeof b.contentWindow.location.href;
          } catch (d) {
            c = false;
          }
          if (c) a = b.contentWindow;
          else break;
          b = Xa2(a.document);
        }
        return b;
      }
      function Ne3(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
      }
      function Oe3(a) {
        var b = Me3(), c = a.focusedElem, d = a.selectionRange;
        if (b !== c && c && c.ownerDocument && Le3(c.ownerDocument.documentElement, c)) {
          if (null !== d && Ne3(c)) {
            if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
            else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
              a = a.getSelection();
              var e2 = c.textContent.length, f2 = Math.min(d.start, e2);
              d = void 0 === d.end ? f2 : Math.min(d.end, e2);
              !a.extend && f2 > d && (e2 = d, d = f2, f2 = e2);
              e2 = Ke3(c, f2);
              var g = Ke3(
                c,
                d
              );
              e2 && g && (1 !== a.rangeCount || a.anchorNode !== e2.node || a.anchorOffset !== e2.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e2.node, e2.offset), a.removeAllRanges(), f2 > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
            }
          }
          b = [];
          for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
          "function" === typeof c.focus && c.focus();
          for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
        }
      }
      var Pe3 = ia2 && "documentMode" in document && 11 >= document.documentMode;
      var Qe3 = null;
      var Re3 = null;
      var Se3 = null;
      var Te3 = false;
      function Ue3(a, b, c) {
        var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
        Te3 || null == Qe3 || Qe3 !== Xa2(d) || (d = Qe3, "selectionStart" in d && Ne3(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se3 && Ie3(Se3, d) || (Se3 = d, d = oe2(Re3, "onSelect"), 0 < d.length && (b = new td2("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe3)));
      }
      function Ve2(a, b) {
        var c = {};
        c[a.toLowerCase()] = b.toLowerCase();
        c["Webkit" + a] = "webkit" + b;
        c["Moz" + a] = "moz" + b;
        return c;
      }
      var We3 = { animationend: Ve2("Animation", "AnimationEnd"), animationiteration: Ve2("Animation", "AnimationIteration"), animationstart: Ve2("Animation", "AnimationStart"), transitionend: Ve2("Transition", "TransitionEnd") };
      var Xe3 = {};
      var Ye3 = {};
      ia2 && (Ye3 = document.createElement("div").style, "AnimationEvent" in window || (delete We3.animationend.animation, delete We3.animationiteration.animation, delete We3.animationstart.animation), "TransitionEvent" in window || delete We3.transitionend.transition);
      function Ze3(a) {
        if (Xe3[a]) return Xe3[a];
        if (!We3[a]) return a;
        var b = We3[a], c;
        for (c in b) if (b.hasOwnProperty(c) && c in Ye3) return Xe3[a] = b[c];
        return a;
      }
      var $e3 = Ze3("animationend");
      var af = Ze3("animationiteration");
      var bf = Ze3("animationstart");
      var cf = Ze3("transitionend");
      var df = /* @__PURE__ */ new Map();
      var ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
      function ff(a, b) {
        df.set(a, b);
        fa2(b, [a]);
      }
      for (gf = 0; gf < ef.length; gf++) {
        hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
        ff(jf, "on" + kf);
      }
      var hf;
      var jf;
      var kf;
      var gf;
      ff($e3, "onAnimationEnd");
      ff(af, "onAnimationIteration");
      ff(bf, "onAnimationStart");
      ff("dblclick", "onDoubleClick");
      ff("focusin", "onFocus");
      ff("focusout", "onBlur");
      ff(cf, "onTransitionEnd");
      ha2("onMouseEnter", ["mouseout", "mouseover"]);
      ha2("onMouseLeave", ["mouseout", "mouseover"]);
      ha2("onPointerEnter", ["pointerout", "pointerover"]);
      ha2("onPointerLeave", ["pointerout", "pointerover"]);
      fa2("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
      fa2("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
      fa2("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
      fa2("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
      fa2("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
      fa2("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
      var mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
      function nf(a, b, c) {
        var d = a.type || "unknown-event";
        a.currentTarget = c;
        Ub(d, b, void 0, a);
        a.currentTarget = null;
      }
      function se3(a, b) {
        b = 0 !== (b & 4);
        for (var c = 0; c < a.length; c++) {
          var d = a[c], e2 = d.event;
          d = d.listeners;
          a: {
            var f2 = void 0;
            if (b) for (var g = d.length - 1; 0 <= g; g--) {
              var h2 = d[g], k3 = h2.instance, l2 = h2.currentTarget;
              h2 = h2.listener;
              if (k3 !== f2 && e2.isPropagationStopped()) break a;
              nf(e2, h2, l2);
              f2 = k3;
            }
            else for (g = 0; g < d.length; g++) {
              h2 = d[g];
              k3 = h2.instance;
              l2 = h2.currentTarget;
              h2 = h2.listener;
              if (k3 !== f2 && e2.isPropagationStopped()) break a;
              nf(e2, h2, l2);
              f2 = k3;
            }
          }
        }
        if (Qb) throw a = Rb, Qb = false, Rb = null, a;
      }
      function D2(a, b) {
        var c = b[of];
        void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
        var d = a + "__bubble";
        c.has(d) || (pf(b, a, 2, false), c.add(d));
      }
      function qf(a, b, c) {
        var d = 0;
        b && (d |= 4);
        pf(c, a, d, b);
      }
      var rf = "_reactListening" + Math.random().toString(36).slice(2);
      function sf(a) {
        if (!a[rf]) {
          a[rf] = true;
          da2.forEach(function(b2) {
            "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
          });
          var b = 9 === a.nodeType ? a : a.ownerDocument;
          null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
        }
      }
      function pf(a, b, c, d) {
        switch (jd(b)) {
          case 1:
            var e2 = ed2;
            break;
          case 4:
            e2 = gd2;
            break;
          default:
            e2 = fd;
        }
        c = e2.bind(null, b, c, a);
        e2 = void 0;
        !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e2 = true);
        d ? void 0 !== e2 ? a.addEventListener(b, c, { capture: true, passive: e2 }) : a.addEventListener(b, c, true) : void 0 !== e2 ? a.addEventListener(b, c, { passive: e2 }) : a.addEventListener(b, c, false);
      }
      function hd2(a, b, c, d, e2) {
        var f2 = d;
        if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
          if (null === d) return;
          var g = d.tag;
          if (3 === g || 4 === g) {
            var h2 = d.stateNode.containerInfo;
            if (h2 === e2 || 8 === h2.nodeType && h2.parentNode === e2) break;
            if (4 === g) for (g = d.return; null !== g; ) {
              var k3 = g.tag;
              if (3 === k3 || 4 === k3) {
                if (k3 = g.stateNode.containerInfo, k3 === e2 || 8 === k3.nodeType && k3.parentNode === e2) return;
              }
              g = g.return;
            }
            for (; null !== h2; ) {
              g = Wc2(h2);
              if (null === g) return;
              k3 = g.tag;
              if (5 === k3 || 6 === k3) {
                d = f2 = g;
                continue a;
              }
              h2 = h2.parentNode;
            }
          }
          d = d.return;
        }
        Jb(function() {
          var d2 = f2, e3 = xb(c), g2 = [];
          a: {
            var h3 = df.get(a);
            if (void 0 !== h3) {
              var k4 = td2, n = a;
              switch (a) {
                case "keypress":
                  if (0 === od(c)) break a;
                case "keydown":
                case "keyup":
                  k4 = Rd;
                  break;
                case "focusin":
                  n = "focus";
                  k4 = Fd;
                  break;
                case "focusout":
                  n = "blur";
                  k4 = Fd;
                  break;
                case "beforeblur":
                case "afterblur":
                  k4 = Fd;
                  break;
                case "click":
                  if (2 === c.button) break a;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  k4 = Bd2;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  k4 = Dd;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  k4 = Vd;
                  break;
                case $e3:
                case af:
                case bf:
                  k4 = Hd;
                  break;
                case cf:
                  k4 = Xd;
                  break;
                case "scroll":
                  k4 = vd;
                  break;
                case "wheel":
                  k4 = Zd2;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  k4 = Jd;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  k4 = Td;
              }
              var t = 0 !== (b & 4), J2 = !t && "scroll" === a, x2 = t ? null !== h3 ? h3 + "Capture" : null : h3;
              t = [];
              for (var w2 = d2, u; null !== w2; ) {
                u = w2;
                var F2 = u.stateNode;
                5 === u.tag && null !== F2 && (u = F2, null !== x2 && (F2 = Kb(w2, x2), null != F2 && t.push(tf(w2, F2, u))));
                if (J2) break;
                w2 = w2.return;
              }
              0 < t.length && (h3 = new k4(h3, n, null, c, e3), g2.push({ event: h3, listeners: t }));
            }
          }
          if (0 === (b & 7)) {
            a: {
              h3 = "mouseover" === a || "pointerover" === a;
              k4 = "mouseout" === a || "pointerout" === a;
              if (h3 && c !== wb && (n = c.relatedTarget || c.fromElement) && (Wc2(n) || n[uf])) break a;
              if (k4 || h3) {
                h3 = e3.window === e3 ? e3 : (h3 = e3.ownerDocument) ? h3.defaultView || h3.parentWindow : window;
                if (k4) {
                  if (n = c.relatedTarget || c.toElement, k4 = d2, n = n ? Wc2(n) : null, null !== n && (J2 = Vb(n), n !== J2 || 5 !== n.tag && 6 !== n.tag)) n = null;
                } else k4 = null, n = d2;
                if (k4 !== n) {
                  t = Bd2;
                  F2 = "onMouseLeave";
                  x2 = "onMouseEnter";
                  w2 = "mouse";
                  if ("pointerout" === a || "pointerover" === a) t = Td, F2 = "onPointerLeave", x2 = "onPointerEnter", w2 = "pointer";
                  J2 = null == k4 ? h3 : ue3(k4);
                  u = null == n ? h3 : ue3(n);
                  h3 = new t(F2, w2 + "leave", k4, c, e3);
                  h3.target = J2;
                  h3.relatedTarget = u;
                  F2 = null;
                  Wc2(e3) === d2 && (t = new t(x2, w2 + "enter", n, c, e3), t.target = u, t.relatedTarget = J2, F2 = t);
                  J2 = F2;
                  if (k4 && n) b: {
                    t = k4;
                    x2 = n;
                    w2 = 0;
                    for (u = t; u; u = vf(u)) w2++;
                    u = 0;
                    for (F2 = x2; F2; F2 = vf(F2)) u++;
                    for (; 0 < w2 - u; ) t = vf(t), w2--;
                    for (; 0 < u - w2; ) x2 = vf(x2), u--;
                    for (; w2--; ) {
                      if (t === x2 || null !== x2 && t === x2.alternate) break b;
                      t = vf(t);
                      x2 = vf(x2);
                    }
                    t = null;
                  }
                  else t = null;
                  null !== k4 && wf(g2, h3, k4, t, false);
                  null !== n && null !== J2 && wf(g2, J2, n, t, true);
                }
              }
            }
            a: {
              h3 = d2 ? ue3(d2) : window;
              k4 = h3.nodeName && h3.nodeName.toLowerCase();
              if ("select" === k4 || "input" === k4 && "file" === h3.type) var na2 = ve3;
              else if (me3(h3)) if (we3) na2 = Fe2;
              else {
                na2 = De2;
                var xa2 = Ce3;
              }
              else (k4 = h3.nodeName) && "input" === k4.toLowerCase() && ("checkbox" === h3.type || "radio" === h3.type) && (na2 = Ee2);
              if (na2 && (na2 = na2(a, d2))) {
                ne3(g2, na2, c, e3);
                break a;
              }
              xa2 && xa2(a, h3, d2);
              "focusout" === a && (xa2 = h3._wrapperState) && xa2.controlled && "number" === h3.type && cb(h3, "number", h3.value);
            }
            xa2 = d2 ? ue3(d2) : window;
            switch (a) {
              case "focusin":
                if (me3(xa2) || "true" === xa2.contentEditable) Qe3 = xa2, Re3 = d2, Se3 = null;
                break;
              case "focusout":
                Se3 = Re3 = Qe3 = null;
                break;
              case "mousedown":
                Te3 = true;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Te3 = false;
                Ue3(g2, c, e3);
                break;
              case "selectionchange":
                if (Pe3) break;
              case "keydown":
              case "keyup":
                Ue3(g2, c, e3);
            }
            var $a2;
            if (ae3) b: {
              switch (a) {
                case "compositionstart":
                  var ba2 = "onCompositionStart";
                  break b;
                case "compositionend":
                  ba2 = "onCompositionEnd";
                  break b;
                case "compositionupdate":
                  ba2 = "onCompositionUpdate";
                  break b;
              }
              ba2 = void 0;
            }
            else ie3 ? ge2(a, c) && (ba2 = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba2 = "onCompositionStart");
            ba2 && (de3 && "ko" !== c.locale && (ie3 || "onCompositionStart" !== ba2 ? "onCompositionEnd" === ba2 && ie3 && ($a2 = nd()) : (kd = e3, ld2 = "value" in kd ? kd.value : kd.textContent, ie3 = true)), xa2 = oe2(d2, ba2), 0 < xa2.length && (ba2 = new Ld(ba2, a, null, c, e3), g2.push({ event: ba2, listeners: xa2 }), $a2 ? ba2.data = $a2 : ($a2 = he3(c), null !== $a2 && (ba2.data = $a2))));
            if ($a2 = ce3 ? je3(a, c) : ke3(a, c)) d2 = oe2(d2, "onBeforeInput"), 0 < d2.length && (e3 = new Ld("onBeforeInput", "beforeinput", null, c, e3), g2.push({ event: e3, listeners: d2 }), e3.data = $a2);
          }
          se3(g2, b);
        });
      }
      function tf(a, b, c) {
        return { instance: a, listener: b, currentTarget: c };
      }
      function oe2(a, b) {
        for (var c = b + "Capture", d = []; null !== a; ) {
          var e2 = a, f2 = e2.stateNode;
          5 === e2.tag && null !== f2 && (e2 = f2, f2 = Kb(a, c), null != f2 && d.unshift(tf(a, f2, e2)), f2 = Kb(a, b), null != f2 && d.push(tf(a, f2, e2)));
          a = a.return;
        }
        return d;
      }
      function vf(a) {
        if (null === a) return null;
        do
          a = a.return;
        while (a && 5 !== a.tag);
        return a ? a : null;
      }
      function wf(a, b, c, d, e2) {
        for (var f2 = b._reactName, g = []; null !== c && c !== d; ) {
          var h2 = c, k3 = h2.alternate, l2 = h2.stateNode;
          if (null !== k3 && k3 === d) break;
          5 === h2.tag && null !== l2 && (h2 = l2, e2 ? (k3 = Kb(c, f2), null != k3 && g.unshift(tf(c, k3, h2))) : e2 || (k3 = Kb(c, f2), null != k3 && g.push(tf(c, k3, h2))));
          c = c.return;
        }
        0 !== g.length && a.push({ event: b, listeners: g });
      }
      var xf = /\r\n?/g;
      var yf = /\u0000|\uFFFD/g;
      function zf(a) {
        return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
      }
      function Af(a, b, c) {
        b = zf(b);
        if (zf(a) !== b && c) throw Error(p(425));
      }
      function Bf() {
      }
      var Cf = null;
      var Df = null;
      function Ef(a, b) {
        return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
      }
      var Ff = "function" === typeof setTimeout ? setTimeout : void 0;
      var Gf = "function" === typeof clearTimeout ? clearTimeout : void 0;
      var Hf = "function" === typeof Promise ? Promise : void 0;
      var Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
        return Hf.resolve(null).then(a).catch(If);
      } : Ff;
      function If(a) {
        setTimeout(function() {
          throw a;
        });
      }
      function Kf(a, b) {
        var c = b, d = 0;
        do {
          var e2 = c.nextSibling;
          a.removeChild(c);
          if (e2 && 8 === e2.nodeType) if (c = e2.data, "/$" === c) {
            if (0 === d) {
              a.removeChild(e2);
              bd(b);
              return;
            }
            d--;
          } else "$" !== c && "$?" !== c && "$!" !== c || d++;
          c = e2;
        } while (c);
        bd(b);
      }
      function Lf(a) {
        for (; null != a; a = a.nextSibling) {
          var b = a.nodeType;
          if (1 === b || 3 === b) break;
          if (8 === b) {
            b = a.data;
            if ("$" === b || "$!" === b || "$?" === b) break;
            if ("/$" === b) return null;
          }
        }
        return a;
      }
      function Mf(a) {
        a = a.previousSibling;
        for (var b = 0; a; ) {
          if (8 === a.nodeType) {
            var c = a.data;
            if ("$" === c || "$!" === c || "$?" === c) {
              if (0 === b) return a;
              b--;
            } else "/$" === c && b++;
          }
          a = a.previousSibling;
        }
        return null;
      }
      var Nf = Math.random().toString(36).slice(2);
      var Of = "__reactFiber$" + Nf;
      var Pf = "__reactProps$" + Nf;
      var uf = "__reactContainer$" + Nf;
      var of = "__reactEvents$" + Nf;
      var Qf = "__reactListeners$" + Nf;
      var Rf = "__reactHandles$" + Nf;
      function Wc2(a) {
        var b = a[Of];
        if (b) return b;
        for (var c = a.parentNode; c; ) {
          if (b = c[uf] || c[Of]) {
            c = b.alternate;
            if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
              if (c = a[Of]) return c;
              a = Mf(a);
            }
            return b;
          }
          a = c;
          c = a.parentNode;
        }
        return null;
      }
      function Cb(a) {
        a = a[Of] || a[uf];
        return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
      }
      function ue3(a) {
        if (5 === a.tag || 6 === a.tag) return a.stateNode;
        throw Error(p(33));
      }
      function Db(a) {
        return a[Pf] || null;
      }
      var Sf = [];
      var Tf = -1;
      function Uf(a) {
        return { current: a };
      }
      function E3(a) {
        0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
      }
      function G2(a, b) {
        Tf++;
        Sf[Tf] = a.current;
        a.current = b;
      }
      var Vf = {};
      var H3 = Uf(Vf);
      var Wf = Uf(false);
      var Xf = Vf;
      function Yf(a, b) {
        var c = a.type.contextTypes;
        if (!c) return Vf;
        var d = a.stateNode;
        if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
        var e2 = {}, f2;
        for (f2 in c) e2[f2] = b[f2];
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e2);
        return e2;
      }
      function Zf(a) {
        a = a.childContextTypes;
        return null !== a && void 0 !== a;
      }
      function $f() {
        E3(Wf);
        E3(H3);
      }
      function ag(a, b, c) {
        if (H3.current !== Vf) throw Error(p(168));
        G2(H3, b);
        G2(Wf, c);
      }
      function bg(a, b, c) {
        var d = a.stateNode;
        b = b.childContextTypes;
        if ("function" !== typeof d.getChildContext) return c;
        d = d.getChildContext();
        for (var e2 in d) if (!(e2 in b)) throw Error(p(108, Ra2(a) || "Unknown", e2));
        return A2({}, c, d);
      }
      function cg(a) {
        a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
        Xf = H3.current;
        G2(H3, a);
        G2(Wf, Wf.current);
        return true;
      }
      function dg(a, b, c) {
        var d = a.stateNode;
        if (!d) throw Error(p(169));
        c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E3(Wf), E3(H3), G2(H3, a)) : E3(Wf);
        G2(Wf, c);
      }
      var eg = null;
      var fg = false;
      var gg = false;
      function hg(a) {
        null === eg ? eg = [a] : eg.push(a);
      }
      function ig(a) {
        fg = true;
        hg(a);
      }
      function jg() {
        if (!gg && null !== eg) {
          gg = true;
          var a = 0, b = C;
          try {
            var c = eg;
            for (C = 1; a < c.length; a++) {
              var d = c[a];
              do
                d = d(true);
              while (null !== d);
            }
            eg = null;
            fg = false;
          } catch (e2) {
            throw null !== eg && (eg = eg.slice(a + 1)), ac(fc2, jg), e2;
          } finally {
            C = b, gg = false;
          }
        }
        return null;
      }
      var kg = [];
      var lg = 0;
      var mg = null;
      var ng = 0;
      var og = [];
      var pg = 0;
      var qg = null;
      var rg = 1;
      var sg2 = "";
      function tg(a, b) {
        kg[lg++] = ng;
        kg[lg++] = mg;
        mg = a;
        ng = b;
      }
      function ug(a, b, c) {
        og[pg++] = rg;
        og[pg++] = sg2;
        og[pg++] = qg;
        qg = a;
        var d = rg;
        a = sg2;
        var e2 = 32 - oc2(d) - 1;
        d &= ~(1 << e2);
        c += 1;
        var f2 = 32 - oc2(b) + e2;
        if (30 < f2) {
          var g = e2 - e2 % 5;
          f2 = (d & (1 << g) - 1).toString(32);
          d >>= g;
          e2 -= g;
          rg = 1 << 32 - oc2(b) + e2 | c << e2 | d;
          sg2 = f2 + a;
        } else rg = 1 << f2 | c << e2 | d, sg2 = a;
      }
      function vg(a) {
        null !== a.return && (tg(a, 1), ug(a, 1, 0));
      }
      function wg(a) {
        for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
        for (; a === qg; ) qg = og[--pg], og[pg] = null, sg2 = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
      }
      var xg = null;
      var yg = null;
      var I3 = false;
      var zg = null;
      function Ag(a, b) {
        var c = Bg(5, null, null, 0);
        c.elementType = "DELETED";
        c.stateNode = b;
        c.return = a;
        b = a.deletions;
        null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
      }
      function Cg(a, b) {
        switch (a.tag) {
          case 5:
            var c = a.type;
            b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
            return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
          case 6:
            return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
          case 13:
            return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg2 } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
          default:
            return false;
        }
      }
      function Dg(a) {
        return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
      }
      function Eg(a) {
        if (I3) {
          var b = yg;
          if (b) {
            var c = b;
            if (!Cg(a, b)) {
              if (Dg(a)) throw Error(p(418));
              b = Lf(c.nextSibling);
              var d = xg;
              b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I3 = false, xg = a);
            }
          } else {
            if (Dg(a)) throw Error(p(418));
            a.flags = a.flags & -4097 | 2;
            I3 = false;
            xg = a;
          }
        }
      }
      function Fg(a) {
        for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
        xg = a;
      }
      function Gg(a) {
        if (a !== xg) return false;
        if (!I3) return Fg(a), I3 = true, false;
        var b;
        (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
        if (b && (b = yg)) {
          if (Dg(a)) throw Hg(), Error(p(418));
          for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
        }
        Fg(a);
        if (13 === a.tag) {
          a = a.memoizedState;
          a = null !== a ? a.dehydrated : null;
          if (!a) throw Error(p(317));
          a: {
            a = a.nextSibling;
            for (b = 0; a; ) {
              if (8 === a.nodeType) {
                var c = a.data;
                if ("/$" === c) {
                  if (0 === b) {
                    yg = Lf(a.nextSibling);
                    break a;
                  }
                  b--;
                } else "$" !== c && "$!" !== c && "$?" !== c || b++;
              }
              a = a.nextSibling;
            }
            yg = null;
          }
        } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
        return true;
      }
      function Hg() {
        for (var a = yg; a; ) a = Lf(a.nextSibling);
      }
      function Ig() {
        yg = xg = null;
        I3 = false;
      }
      function Jg(a) {
        null === zg ? zg = [a] : zg.push(a);
      }
      var Kg = ua2.ReactCurrentBatchConfig;
      function Lg(a, b, c) {
        a = c.ref;
        if (null !== a && "function" !== typeof a && "object" !== typeof a) {
          if (c._owner) {
            c = c._owner;
            if (c) {
              if (1 !== c.tag) throw Error(p(309));
              var d = c.stateNode;
            }
            if (!d) throw Error(p(147, a));
            var e2 = d, f2 = "" + a;
            if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f2) return b.ref;
            b = function(a2) {
              var b2 = e2.refs;
              null === a2 ? delete b2[f2] : b2[f2] = a2;
            };
            b._stringRef = f2;
            return b;
          }
          if ("string" !== typeof a) throw Error(p(284));
          if (!c._owner) throw Error(p(290, a));
        }
        return a;
      }
      function Mg(a, b) {
        a = Object.prototype.toString.call(b);
        throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
      }
      function Ng(a) {
        var b = a._init;
        return b(a._payload);
      }
      function Og(a) {
        function b(b2, c2) {
          if (a) {
            var d2 = b2.deletions;
            null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
          }
        }
        function c(c2, d2) {
          if (!a) return null;
          for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
          return null;
        }
        function d(a2, b2) {
          for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
          return a2;
        }
        function e2(a2, b2) {
          a2 = Pg(a2, b2);
          a2.index = 0;
          a2.sibling = null;
          return a2;
        }
        function f2(b2, c2, d2) {
          b2.index = d2;
          if (!a) return b2.flags |= 1048576, c2;
          d2 = b2.alternate;
          if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
          b2.flags |= 2;
          return c2;
        }
        function g(b2) {
          a && null === b2.alternate && (b2.flags |= 2);
          return b2;
        }
        function h2(a2, b2, c2, d2) {
          if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e2(b2, c2);
          b2.return = a2;
          return b2;
        }
        function k3(a2, b2, c2, d2) {
          var f3 = c2.type;
          if (f3 === ya2) return m(a2, b2, c2.props.children, d2, c2.key);
          if (null !== b2 && (b2.elementType === f3 || "object" === typeof f3 && null !== f3 && f3.$$typeof === Ha2 && Ng(f3) === b2.type)) return d2 = e2(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
          d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
          d2.ref = Lg(a2, b2, c2);
          d2.return = a2;
          return d2;
        }
        function l2(a2, b2, c2, d2) {
          if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e2(b2, c2.children || []);
          b2.return = a2;
          return b2;
        }
        function m(a2, b2, c2, d2, f3) {
          if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f3), b2.return = a2, b2;
          b2 = e2(b2, c2);
          b2.return = a2;
          return b2;
        }
        function q2(a2, b2, c2) {
          if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
          if ("object" === typeof b2 && null !== b2) {
            switch (b2.$$typeof) {
              case va2:
                return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
              case wa2:
                return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
              case Ha2:
                var d2 = b2._init;
                return q2(a2, d2(b2._payload), c2);
            }
            if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
            Mg(a2, b2);
          }
          return null;
        }
        function r(a2, b2, c2, d2) {
          var e3 = null !== b2 ? b2.key : null;
          if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e3 ? null : h2(a2, b2, "" + c2, d2);
          if ("object" === typeof c2 && null !== c2) {
            switch (c2.$$typeof) {
              case va2:
                return c2.key === e3 ? k3(a2, b2, c2, d2) : null;
              case wa2:
                return c2.key === e3 ? l2(a2, b2, c2, d2) : null;
              case Ha2:
                return e3 = c2._init, r(
                  a2,
                  b2,
                  e3(c2._payload),
                  d2
                );
            }
            if (eb(c2) || Ka(c2)) return null !== e3 ? null : m(a2, b2, c2, d2, null);
            Mg(a2, c2);
          }
          return null;
        }
        function y(a2, b2, c2, d2, e3) {
          if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h2(b2, a2, "" + d2, e3);
          if ("object" === typeof d2 && null !== d2) {
            switch (d2.$$typeof) {
              case va2:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k3(b2, a2, d2, e3);
              case wa2:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l2(b2, a2, d2, e3);
              case Ha2:
                var f3 = d2._init;
                return y(a2, b2, c2, f3(d2._payload), e3);
            }
            if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m(b2, a2, d2, e3, null);
            Mg(b2, d2);
          }
          return null;
        }
        function n(e3, g2, h3, k4) {
          for (var l3 = null, m2 = null, u = g2, w2 = g2 = 0, x2 = null; null !== u && w2 < h3.length; w2++) {
            u.index > w2 ? (x2 = u, u = null) : x2 = u.sibling;
            var n2 = r(e3, u, h3[w2], k4);
            if (null === n2) {
              null === u && (u = x2);
              break;
            }
            a && u && null === n2.alternate && b(e3, u);
            g2 = f2(n2, g2, w2);
            null === m2 ? l3 = n2 : m2.sibling = n2;
            m2 = n2;
            u = x2;
          }
          if (w2 === h3.length) return c(e3, u), I3 && tg(e3, w2), l3;
          if (null === u) {
            for (; w2 < h3.length; w2++) u = q2(e3, h3[w2], k4), null !== u && (g2 = f2(u, g2, w2), null === m2 ? l3 = u : m2.sibling = u, m2 = u);
            I3 && tg(e3, w2);
            return l3;
          }
          for (u = d(e3, u); w2 < h3.length; w2++) x2 = y(u, e3, w2, h3[w2], k4), null !== x2 && (a && null !== x2.alternate && u.delete(null === x2.key ? w2 : x2.key), g2 = f2(x2, g2, w2), null === m2 ? l3 = x2 : m2.sibling = x2, m2 = x2);
          a && u.forEach(function(a2) {
            return b(e3, a2);
          });
          I3 && tg(e3, w2);
          return l3;
        }
        function t(e3, g2, h3, k4) {
          var l3 = Ka(h3);
          if ("function" !== typeof l3) throw Error(p(150));
          h3 = l3.call(h3);
          if (null == h3) throw Error(p(151));
          for (var u = l3 = null, m2 = g2, w2 = g2 = 0, x2 = null, n2 = h3.next(); null !== m2 && !n2.done; w2++, n2 = h3.next()) {
            m2.index > w2 ? (x2 = m2, m2 = null) : x2 = m2.sibling;
            var t2 = r(e3, m2, n2.value, k4);
            if (null === t2) {
              null === m2 && (m2 = x2);
              break;
            }
            a && m2 && null === t2.alternate && b(e3, m2);
            g2 = f2(t2, g2, w2);
            null === u ? l3 = t2 : u.sibling = t2;
            u = t2;
            m2 = x2;
          }
          if (n2.done) return c(
            e3,
            m2
          ), I3 && tg(e3, w2), l3;
          if (null === m2) {
            for (; !n2.done; w2++, n2 = h3.next()) n2 = q2(e3, n2.value, k4), null !== n2 && (g2 = f2(n2, g2, w2), null === u ? l3 = n2 : u.sibling = n2, u = n2);
            I3 && tg(e3, w2);
            return l3;
          }
          for (m2 = d(e3, m2); !n2.done; w2++, n2 = h3.next()) n2 = y(m2, e3, w2, n2.value, k4), null !== n2 && (a && null !== n2.alternate && m2.delete(null === n2.key ? w2 : n2.key), g2 = f2(n2, g2, w2), null === u ? l3 = n2 : u.sibling = n2, u = n2);
          a && m2.forEach(function(a2) {
            return b(e3, a2);
          });
          I3 && tg(e3, w2);
          return l3;
        }
        function J2(a2, d2, f3, h3) {
          "object" === typeof f3 && null !== f3 && f3.type === ya2 && null === f3.key && (f3 = f3.props.children);
          if ("object" === typeof f3 && null !== f3) {
            switch (f3.$$typeof) {
              case va2:
                a: {
                  for (var k4 = f3.key, l3 = d2; null !== l3; ) {
                    if (l3.key === k4) {
                      k4 = f3.type;
                      if (k4 === ya2) {
                        if (7 === l3.tag) {
                          c(a2, l3.sibling);
                          d2 = e2(l3, f3.props.children);
                          d2.return = a2;
                          a2 = d2;
                          break a;
                        }
                      } else if (l3.elementType === k4 || "object" === typeof k4 && null !== k4 && k4.$$typeof === Ha2 && Ng(k4) === l3.type) {
                        c(a2, l3.sibling);
                        d2 = e2(l3, f3.props);
                        d2.ref = Lg(a2, l3, f3);
                        d2.return = a2;
                        a2 = d2;
                        break a;
                      }
                      c(a2, l3);
                      break;
                    } else b(a2, l3);
                    l3 = l3.sibling;
                  }
                  f3.type === ya2 ? (d2 = Tg(f3.props.children, a2.mode, h3, f3.key), d2.return = a2, a2 = d2) : (h3 = Rg(f3.type, f3.key, f3.props, null, a2.mode, h3), h3.ref = Lg(a2, d2, f3), h3.return = a2, a2 = h3);
                }
                return g(a2);
              case wa2:
                a: {
                  for (l3 = f3.key; null !== d2; ) {
                    if (d2.key === l3) if (4 === d2.tag && d2.stateNode.containerInfo === f3.containerInfo && d2.stateNode.implementation === f3.implementation) {
                      c(a2, d2.sibling);
                      d2 = e2(d2, f3.children || []);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    } else {
                      c(a2, d2);
                      break;
                    }
                    else b(a2, d2);
                    d2 = d2.sibling;
                  }
                  d2 = Sg(f3, a2.mode, h3);
                  d2.return = a2;
                  a2 = d2;
                }
                return g(a2);
              case Ha2:
                return l3 = f3._init, J2(a2, d2, l3(f3._payload), h3);
            }
            if (eb(f3)) return n(a2, d2, f3, h3);
            if (Ka(f3)) return t(a2, d2, f3, h3);
            Mg(a2, f3);
          }
          return "string" === typeof f3 && "" !== f3 || "number" === typeof f3 ? (f3 = "" + f3, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e2(d2, f3), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f3, a2.mode, h3), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
        }
        return J2;
      }
      var Ug = Og(true);
      var Vg = Og(false);
      var Wg = Uf(null);
      var Xg = null;
      var Yg = null;
      var Zg = null;
      function $g() {
        Zg = Yg = Xg = null;
      }
      function ah(a) {
        var b = Wg.current;
        E3(Wg);
        a._currentValue = b;
      }
      function bh(a, b, c) {
        for (; null !== a; ) {
          var d = a.alternate;
          (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
          if (a === c) break;
          a = a.return;
        }
      }
      function ch(a, b) {
        Xg = a;
        Zg = Yg = null;
        a = a.dependencies;
        null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
      }
      function eh(a) {
        var b = a._currentValue;
        if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
          if (null === Xg) throw Error(p(308));
          Yg = a;
          Xg.dependencies = { lanes: 0, firstContext: a };
        } else Yg = Yg.next = a;
        return b;
      }
      var fh = null;
      function gh(a) {
        null === fh ? fh = [a] : fh.push(a);
      }
      function hh(a, b, c, d) {
        var e2 = b.interleaved;
        null === e2 ? (c.next = c, gh(b)) : (c.next = e2.next, e2.next = c);
        b.interleaved = c;
        return ih(a, d);
      }
      function ih(a, b) {
        a.lanes |= b;
        var c = a.alternate;
        null !== c && (c.lanes |= b);
        c = a;
        for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
        return 3 === c.tag ? c.stateNode : null;
      }
      var jh = false;
      function kh(a) {
        a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
      }
      function lh(a, b) {
        a = a.updateQueue;
        b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
      }
      function mh(a, b) {
        return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
      }
      function nh(a, b, c) {
        var d = a.updateQueue;
        if (null === d) return null;
        d = d.shared;
        if (0 !== (K2 & 2)) {
          var e2 = d.pending;
          null === e2 ? b.next = b : (b.next = e2.next, e2.next = b);
          d.pending = b;
          return ih(a, c);
        }
        e2 = d.interleaved;
        null === e2 ? (b.next = b, gh(d)) : (b.next = e2.next, e2.next = b);
        d.interleaved = b;
        return ih(a, c);
      }
      function oh(a, b, c) {
        b = b.updateQueue;
        if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc2(a, c);
        }
      }
      function ph(a, b) {
        var c = a.updateQueue, d = a.alternate;
        if (null !== d && (d = d.updateQueue, c === d)) {
          var e2 = null, f2 = null;
          c = c.firstBaseUpdate;
          if (null !== c) {
            do {
              var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
              null === f2 ? e2 = f2 = g : f2 = f2.next = g;
              c = c.next;
            } while (null !== c);
            null === f2 ? e2 = f2 = b : f2 = f2.next = b;
          } else e2 = f2 = b;
          c = { baseState: d.baseState, firstBaseUpdate: e2, lastBaseUpdate: f2, shared: d.shared, effects: d.effects };
          a.updateQueue = c;
          return;
        }
        a = c.lastBaseUpdate;
        null === a ? c.firstBaseUpdate = b : a.next = b;
        c.lastBaseUpdate = b;
      }
      function qh(a, b, c, d) {
        var e2 = a.updateQueue;
        jh = false;
        var f2 = e2.firstBaseUpdate, g = e2.lastBaseUpdate, h2 = e2.shared.pending;
        if (null !== h2) {
          e2.shared.pending = null;
          var k3 = h2, l2 = k3.next;
          k3.next = null;
          null === g ? f2 = l2 : g.next = l2;
          g = k3;
          var m = a.alternate;
          null !== m && (m = m.updateQueue, h2 = m.lastBaseUpdate, h2 !== g && (null === h2 ? m.firstBaseUpdate = l2 : h2.next = l2, m.lastBaseUpdate = k3));
        }
        if (null !== f2) {
          var q2 = e2.baseState;
          g = 0;
          m = l2 = k3 = null;
          h2 = f2;
          do {
            var r = h2.lane, y = h2.eventTime;
            if ((d & r) === r) {
              null !== m && (m = m.next = {
                eventTime: y,
                lane: 0,
                tag: h2.tag,
                payload: h2.payload,
                callback: h2.callback,
                next: null
              });
              a: {
                var n = a, t = h2;
                r = b;
                y = c;
                switch (t.tag) {
                  case 1:
                    n = t.payload;
                    if ("function" === typeof n) {
                      q2 = n.call(y, q2, r);
                      break a;
                    }
                    q2 = n;
                    break a;
                  case 3:
                    n.flags = n.flags & -65537 | 128;
                  case 0:
                    n = t.payload;
                    r = "function" === typeof n ? n.call(y, q2, r) : n;
                    if (null === r || void 0 === r) break a;
                    q2 = A2({}, q2, r);
                    break a;
                  case 2:
                    jh = true;
                }
              }
              null !== h2.callback && 0 !== h2.lane && (a.flags |= 64, r = e2.effects, null === r ? e2.effects = [h2] : r.push(h2));
            } else y = { eventTime: y, lane: r, tag: h2.tag, payload: h2.payload, callback: h2.callback, next: null }, null === m ? (l2 = m = y, k3 = q2) : m = m.next = y, g |= r;
            h2 = h2.next;
            if (null === h2) if (h2 = e2.shared.pending, null === h2) break;
            else r = h2, h2 = r.next, r.next = null, e2.lastBaseUpdate = r, e2.shared.pending = null;
          } while (1);
          null === m && (k3 = q2);
          e2.baseState = k3;
          e2.firstBaseUpdate = l2;
          e2.lastBaseUpdate = m;
          b = e2.shared.interleaved;
          if (null !== b) {
            e2 = b;
            do
              g |= e2.lane, e2 = e2.next;
            while (e2 !== b);
          } else null === f2 && (e2.shared.lanes = 0);
          rh |= g;
          a.lanes = g;
          a.memoizedState = q2;
        }
      }
      function sh(a, b, c) {
        a = b.effects;
        b.effects = null;
        if (null !== a) for (b = 0; b < a.length; b++) {
          var d = a[b], e2 = d.callback;
          if (null !== e2) {
            d.callback = null;
            d = c;
            if ("function" !== typeof e2) throw Error(p(191, e2));
            e2.call(d);
          }
        }
      }
      var th = {};
      var uh = Uf(th);
      var vh = Uf(th);
      var wh = Uf(th);
      function xh(a) {
        if (a === th) throw Error(p(174));
        return a;
      }
      function yh(a, b) {
        G2(wh, b);
        G2(vh, a);
        G2(uh, th);
        a = b.nodeType;
        switch (a) {
          case 9:
          case 11:
            b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
            break;
          default:
            a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
        }
        E3(uh);
        G2(uh, b);
      }
      function zh() {
        E3(uh);
        E3(vh);
        E3(wh);
      }
      function Ah(a) {
        xh(wh.current);
        var b = xh(uh.current);
        var c = lb(b, a.type);
        b !== c && (G2(vh, a), G2(uh, c));
      }
      function Bh(a) {
        vh.current === a && (E3(uh), E3(vh));
      }
      var L2 = Uf(0);
      function Ch(a) {
        for (var b = a; null !== b; ) {
          if (13 === b.tag) {
            var c = b.memoizedState;
            if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
          } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
            if (0 !== (b.flags & 128)) return b;
          } else if (null !== b.child) {
            b.child.return = b;
            b = b.child;
            continue;
          }
          if (b === a) break;
          for (; null === b.sibling; ) {
            if (null === b.return || b.return === a) return null;
            b = b.return;
          }
          b.sibling.return = b.return;
          b = b.sibling;
        }
        return null;
      }
      var Dh = [];
      function Eh() {
        for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
        Dh.length = 0;
      }
      var Fh = ua2.ReactCurrentDispatcher;
      var Gh = ua2.ReactCurrentBatchConfig;
      var Hh = 0;
      var M2 = null;
      var N3 = null;
      var O2 = null;
      var Ih = false;
      var Jh = false;
      var Kh = 0;
      var Lh = 0;
      function P2() {
        throw Error(p(321));
      }
      function Mh(a, b) {
        if (null === b) return false;
        for (var c = 0; c < b.length && c < a.length; c++) if (!He3(a[c], b[c])) return false;
        return true;
      }
      function Nh(a, b, c, d, e2, f2) {
        Hh = f2;
        M2 = b;
        b.memoizedState = null;
        b.updateQueue = null;
        b.lanes = 0;
        Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
        a = c(d, e2);
        if (Jh) {
          f2 = 0;
          do {
            Jh = false;
            Kh = 0;
            if (25 <= f2) throw Error(p(301));
            f2 += 1;
            O2 = N3 = null;
            b.updateQueue = null;
            Fh.current = Qh;
            a = c(d, e2);
          } while (Jh);
        }
        Fh.current = Rh;
        b = null !== N3 && null !== N3.next;
        Hh = 0;
        O2 = N3 = M2 = null;
        Ih = false;
        if (b) throw Error(p(300));
        return a;
      }
      function Sh() {
        var a = 0 !== Kh;
        Kh = 0;
        return a;
      }
      function Th() {
        var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
        null === O2 ? M2.memoizedState = O2 = a : O2 = O2.next = a;
        return O2;
      }
      function Uh() {
        if (null === N3) {
          var a = M2.alternate;
          a = null !== a ? a.memoizedState : null;
        } else a = N3.next;
        var b = null === O2 ? M2.memoizedState : O2.next;
        if (null !== b) O2 = b, N3 = a;
        else {
          if (null === a) throw Error(p(310));
          N3 = a;
          a = { memoizedState: N3.memoizedState, baseState: N3.baseState, baseQueue: N3.baseQueue, queue: N3.queue, next: null };
          null === O2 ? M2.memoizedState = O2 = a : O2 = O2.next = a;
        }
        return O2;
      }
      function Vh(a, b) {
        return "function" === typeof b ? b(a) : b;
      }
      function Wh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = N3, e2 = d.baseQueue, f2 = c.pending;
        if (null !== f2) {
          if (null !== e2) {
            var g = e2.next;
            e2.next = f2.next;
            f2.next = g;
          }
          d.baseQueue = e2 = f2;
          c.pending = null;
        }
        if (null !== e2) {
          f2 = e2.next;
          d = d.baseState;
          var h2 = g = null, k3 = null, l2 = f2;
          do {
            var m = l2.lane;
            if ((Hh & m) === m) null !== k3 && (k3 = k3.next = { lane: 0, action: l2.action, hasEagerState: l2.hasEagerState, eagerState: l2.eagerState, next: null }), d = l2.hasEagerState ? l2.eagerState : a(d, l2.action);
            else {
              var q2 = {
                lane: m,
                action: l2.action,
                hasEagerState: l2.hasEagerState,
                eagerState: l2.eagerState,
                next: null
              };
              null === k3 ? (h2 = k3 = q2, g = d) : k3 = k3.next = q2;
              M2.lanes |= m;
              rh |= m;
            }
            l2 = l2.next;
          } while (null !== l2 && l2 !== f2);
          null === k3 ? g = d : k3.next = h2;
          He3(d, b.memoizedState) || (dh = true);
          b.memoizedState = d;
          b.baseState = g;
          b.baseQueue = k3;
          c.lastRenderedState = d;
        }
        a = c.interleaved;
        if (null !== a) {
          e2 = a;
          do
            f2 = e2.lane, M2.lanes |= f2, rh |= f2, e2 = e2.next;
          while (e2 !== a);
        } else null === e2 && (c.lanes = 0);
        return [b.memoizedState, c.dispatch];
      }
      function Xh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = c.dispatch, e2 = c.pending, f2 = b.memoizedState;
        if (null !== e2) {
          c.pending = null;
          var g = e2 = e2.next;
          do
            f2 = a(f2, g.action), g = g.next;
          while (g !== e2);
          He3(f2, b.memoizedState) || (dh = true);
          b.memoizedState = f2;
          null === b.baseQueue && (b.baseState = f2);
          c.lastRenderedState = f2;
        }
        return [f2, d];
      }
      function Yh() {
      }
      function Zh(a, b) {
        var c = M2, d = Uh(), e2 = b(), f2 = !He3(d.memoizedState, e2);
        f2 && (d.memoizedState = e2, dh = true);
        d = d.queue;
        $h(ai2.bind(null, c, d, a), [a]);
        if (d.getSnapshot !== b || f2 || null !== O2 && O2.memoizedState.tag & 1) {
          c.flags |= 2048;
          bi(9, ci.bind(null, c, d, e2, b), void 0, null);
          if (null === Q2) throw Error(p(349));
          0 !== (Hh & 30) || di(c, b, e2);
        }
        return e2;
      }
      function di(a, b, c) {
        a.flags |= 16384;
        a = { getSnapshot: b, value: c };
        b = M2.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M2.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
      }
      function ci(a, b, c, d) {
        b.value = c;
        b.getSnapshot = d;
        ei2(b) && fi(a);
      }
      function ai2(a, b, c) {
        return c(function() {
          ei2(b) && fi(a);
        });
      }
      function ei2(a) {
        var b = a.getSnapshot;
        a = a.value;
        try {
          var c = b();
          return !He3(a, c);
        } catch (d) {
          return true;
        }
      }
      function fi(a) {
        var b = ih(a, 1);
        null !== b && gi2(b, a, 1, -1);
      }
      function hi(a) {
        var b = Th();
        "function" === typeof a && (a = a());
        b.memoizedState = b.baseState = a;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
        b.queue = a;
        a = a.dispatch = ii2.bind(null, M2, a);
        return [b.memoizedState, a];
      }
      function bi(a, b, c, d) {
        a = { tag: a, create: b, destroy: c, deps: d, next: null };
        b = M2.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M2.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
        return a;
      }
      function ji2() {
        return Uh().memoizedState;
      }
      function ki(a, b, c, d) {
        var e2 = Th();
        M2.flags |= a;
        e2.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
      }
      function li(a, b, c, d) {
        var e2 = Uh();
        d = void 0 === d ? null : d;
        var f2 = void 0;
        if (null !== N3) {
          var g = N3.memoizedState;
          f2 = g.destroy;
          if (null !== d && Mh(d, g.deps)) {
            e2.memoizedState = bi(b, c, f2, d);
            return;
          }
        }
        M2.flags |= a;
        e2.memoizedState = bi(1 | b, c, f2, d);
      }
      function mi(a, b) {
        return ki(8390656, 8, a, b);
      }
      function $h(a, b) {
        return li(2048, 8, a, b);
      }
      function ni2(a, b) {
        return li(4, 2, a, b);
      }
      function oi2(a, b) {
        return li(4, 4, a, b);
      }
      function pi2(a, b) {
        if ("function" === typeof b) return a = a(), b(a), function() {
          b(null);
        };
        if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
          b.current = null;
        };
      }
      function qi2(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return li(4, 4, pi2.bind(null, b, a), c);
      }
      function ri2() {
      }
      function si2(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        c.memoizedState = [a, b];
        return a;
      }
      function ti2(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        a = a();
        c.memoizedState = [a, b];
        return a;
      }
      function ui2(a, b, c) {
        if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
        He3(c, b) || (c = yc2(), M2.lanes |= c, rh |= c, a.baseState = true);
        return b;
      }
      function vi(a, b) {
        var c = C;
        C = 0 !== c && 4 > c ? c : 4;
        a(true);
        var d = Gh.transition;
        Gh.transition = {};
        try {
          a(false), b();
        } finally {
          C = c, Gh.transition = d;
        }
      }
      function wi2() {
        return Uh().memoizedState;
      }
      function xi(a, b, c) {
        var d = yi(a);
        c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi2(a)) Ai2(b, c);
        else if (c = hh(a, b, c, d), null !== c) {
          var e2 = R3();
          gi2(c, a, d, e2);
          Bi2(c, b, d);
        }
      }
      function ii2(a, b, c) {
        var d = yi(a), e2 = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi2(a)) Ai2(b, e2);
        else {
          var f2 = a.alternate;
          if (0 === a.lanes && (null === f2 || 0 === f2.lanes) && (f2 = b.lastRenderedReducer, null !== f2)) try {
            var g = b.lastRenderedState, h2 = f2(g, c);
            e2.hasEagerState = true;
            e2.eagerState = h2;
            if (He3(h2, g)) {
              var k3 = b.interleaved;
              null === k3 ? (e2.next = e2, gh(b)) : (e2.next = k3.next, k3.next = e2);
              b.interleaved = e2;
              return;
            }
          } catch (l2) {
          } finally {
          }
          c = hh(a, b, e2, d);
          null !== c && (e2 = R3(), gi2(c, a, d, e2), Bi2(c, b, d));
        }
      }
      function zi2(a) {
        var b = a.alternate;
        return a === M2 || null !== b && b === M2;
      }
      function Ai2(a, b) {
        Jh = Ih = true;
        var c = a.pending;
        null === c ? b.next = b : (b.next = c.next, c.next = b);
        a.pending = b;
      }
      function Bi2(a, b, c) {
        if (0 !== (c & 4194240)) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc2(a, c);
        }
      }
      var Rh = { readContext: eh, useCallback: P2, useContext: P2, useEffect: P2, useImperativeHandle: P2, useInsertionEffect: P2, useLayoutEffect: P2, useMemo: P2, useReducer: P2, useRef: P2, useState: P2, useDebugValue: P2, useDeferredValue: P2, useTransition: P2, useMutableSource: P2, useSyncExternalStore: P2, useId: P2, unstable_isNewReconciler: false };
      var Oh = { readContext: eh, useCallback: function(a, b) {
        Th().memoizedState = [a, void 0 === b ? null : b];
        return a;
      }, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return ki(
          4194308,
          4,
          pi2.bind(null, b, a),
          c
        );
      }, useLayoutEffect: function(a, b) {
        return ki(4194308, 4, a, b);
      }, useInsertionEffect: function(a, b) {
        return ki(4, 2, a, b);
      }, useMemo: function(a, b) {
        var c = Th();
        b = void 0 === b ? null : b;
        a = a();
        c.memoizedState = [a, b];
        return a;
      }, useReducer: function(a, b, c) {
        var d = Th();
        b = void 0 !== c ? c(b) : b;
        d.memoizedState = d.baseState = b;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
        d.queue = a;
        a = a.dispatch = xi.bind(null, M2, a);
        return [d.memoizedState, a];
      }, useRef: function(a) {
        var b = Th();
        a = { current: a };
        return b.memoizedState = a;
      }, useState: hi, useDebugValue: ri2, useDeferredValue: function(a) {
        return Th().memoizedState = a;
      }, useTransition: function() {
        var a = hi(false), b = a[0];
        a = vi.bind(null, a[1]);
        Th().memoizedState = a;
        return [b, a];
      }, useMutableSource: function() {
      }, useSyncExternalStore: function(a, b, c) {
        var d = M2, e2 = Th();
        if (I3) {
          if (void 0 === c) throw Error(p(407));
          c = c();
        } else {
          c = b();
          if (null === Q2) throw Error(p(349));
          0 !== (Hh & 30) || di(d, b, c);
        }
        e2.memoizedState = c;
        var f2 = { value: c, getSnapshot: b };
        e2.queue = f2;
        mi(ai2.bind(
          null,
          d,
          f2,
          a
        ), [a]);
        d.flags |= 2048;
        bi(9, ci.bind(null, d, f2, c, b), void 0, null);
        return c;
      }, useId: function() {
        var a = Th(), b = Q2.identifierPrefix;
        if (I3) {
          var c = sg2;
          var d = rg;
          c = (d & ~(1 << 32 - oc2(d) - 1)).toString(32) + c;
          b = ":" + b + "R" + c;
          c = Kh++;
          0 < c && (b += "H" + c.toString(32));
          b += ":";
        } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
        return a.memoizedState = b;
      }, unstable_isNewReconciler: false };
      var Ph = {
        readContext: eh,
        useCallback: si2,
        useContext: eh,
        useEffect: $h,
        useImperativeHandle: qi2,
        useInsertionEffect: ni2,
        useLayoutEffect: oi2,
        useMemo: ti2,
        useReducer: Wh,
        useRef: ji2,
        useState: function() {
          return Wh(Vh);
        },
        useDebugValue: ri2,
        useDeferredValue: function(a) {
          var b = Uh();
          return ui2(b, N3.memoizedState, a);
        },
        useTransition: function() {
          var a = Wh(Vh)[0], b = Uh().memoizedState;
          return [a, b];
        },
        useMutableSource: Yh,
        useSyncExternalStore: Zh,
        useId: wi2,
        unstable_isNewReconciler: false
      };
      var Qh = { readContext: eh, useCallback: si2, useContext: eh, useEffect: $h, useImperativeHandle: qi2, useInsertionEffect: ni2, useLayoutEffect: oi2, useMemo: ti2, useReducer: Xh, useRef: ji2, useState: function() {
        return Xh(Vh);
      }, useDebugValue: ri2, useDeferredValue: function(a) {
        var b = Uh();
        return null === N3 ? b.memoizedState = a : ui2(b, N3.memoizedState, a);
      }, useTransition: function() {
        var a = Xh(Vh)[0], b = Uh().memoizedState;
        return [a, b];
      }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi2, unstable_isNewReconciler: false };
      function Ci2(a, b) {
        if (a && a.defaultProps) {
          b = A2({}, b);
          a = a.defaultProps;
          for (var c in a) void 0 === b[c] && (b[c] = a[c]);
          return b;
        }
        return b;
      }
      function Di2(a, b, c, d) {
        b = a.memoizedState;
        c = c(d, b);
        c = null === c || void 0 === c ? b : A2({}, b, c);
        a.memoizedState = c;
        0 === a.lanes && (a.updateQueue.baseState = c);
      }
      var Ei2 = { isMounted: function(a) {
        return (a = a._reactInternals) ? Vb(a) === a : false;
      }, enqueueSetState: function(a, b, c) {
        a = a._reactInternals;
        var d = R3(), e2 = yi(a), f2 = mh(d, e2);
        f2.payload = b;
        void 0 !== c && null !== c && (f2.callback = c);
        b = nh(a, f2, e2);
        null !== b && (gi2(b, a, e2, d), oh(b, a, e2));
      }, enqueueReplaceState: function(a, b, c) {
        a = a._reactInternals;
        var d = R3(), e2 = yi(a), f2 = mh(d, e2);
        f2.tag = 1;
        f2.payload = b;
        void 0 !== c && null !== c && (f2.callback = c);
        b = nh(a, f2, e2);
        null !== b && (gi2(b, a, e2, d), oh(b, a, e2));
      }, enqueueForceUpdate: function(a, b) {
        a = a._reactInternals;
        var c = R3(), d = yi(a), e2 = mh(c, d);
        e2.tag = 2;
        void 0 !== b && null !== b && (e2.callback = b);
        b = nh(a, e2, d);
        null !== b && (gi2(b, a, d, c), oh(b, a, d));
      } };
      function Fi2(a, b, c, d, e2, f2, g) {
        a = a.stateNode;
        return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f2, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie3(c, d) || !Ie3(e2, f2) : true;
      }
      function Gi2(a, b, c) {
        var d = false, e2 = Vf;
        var f2 = b.contextType;
        "object" === typeof f2 && null !== f2 ? f2 = eh(f2) : (e2 = Zf(b) ? Xf : H3.current, d = b.contextTypes, f2 = (d = null !== d && void 0 !== d) ? Yf(a, e2) : Vf);
        b = new b(c, f2);
        a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
        b.updater = Ei2;
        a.stateNode = b;
        b._reactInternals = a;
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e2, a.__reactInternalMemoizedMaskedChildContext = f2);
        return b;
      }
      function Hi2(a, b, c, d) {
        a = b.state;
        "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
        "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
        b.state !== a && Ei2.enqueueReplaceState(b, b.state, null);
      }
      function Ii2(a, b, c, d) {
        var e2 = a.stateNode;
        e2.props = c;
        e2.state = a.memoizedState;
        e2.refs = {};
        kh(a);
        var f2 = b.contextType;
        "object" === typeof f2 && null !== f2 ? e2.context = eh(f2) : (f2 = Zf(b) ? Xf : H3.current, e2.context = Yf(a, f2));
        e2.state = a.memoizedState;
        f2 = b.getDerivedStateFromProps;
        "function" === typeof f2 && (Di2(a, b, f2, c), e2.state = a.memoizedState);
        "function" === typeof b.getDerivedStateFromProps || "function" === typeof e2.getSnapshotBeforeUpdate || "function" !== typeof e2.UNSAFE_componentWillMount && "function" !== typeof e2.componentWillMount || (b = e2.state, "function" === typeof e2.componentWillMount && e2.componentWillMount(), "function" === typeof e2.UNSAFE_componentWillMount && e2.UNSAFE_componentWillMount(), b !== e2.state && Ei2.enqueueReplaceState(e2, e2.state, null), qh(a, c, e2, d), e2.state = a.memoizedState);
        "function" === typeof e2.componentDidMount && (a.flags |= 4194308);
      }
      function Ji2(a, b) {
        try {
          var c = "", d = b;
          do
            c += Pa2(d), d = d.return;
          while (d);
          var e2 = c;
        } catch (f2) {
          e2 = "\nError generating stack: " + f2.message + "\n" + f2.stack;
        }
        return { value: a, source: b, stack: e2, digest: null };
      }
      function Ki2(a, b, c) {
        return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
      }
      function Li2(a, b) {
        try {
          console.error(b.value);
        } catch (c) {
          setTimeout(function() {
            throw c;
          });
        }
      }
      var Mi2 = "function" === typeof WeakMap ? WeakMap : Map;
      function Ni(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        c.payload = { element: null };
        var d = b.value;
        c.callback = function() {
          Oi2 || (Oi2 = true, Pi2 = d);
          Li2(a, b);
        };
        return c;
      }
      function Qi2(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        var d = a.type.getDerivedStateFromError;
        if ("function" === typeof d) {
          var e2 = b.value;
          c.payload = function() {
            return d(e2);
          };
          c.callback = function() {
            Li2(a, b);
          };
        }
        var f2 = a.stateNode;
        null !== f2 && "function" === typeof f2.componentDidCatch && (c.callback = function() {
          Li2(a, b);
          "function" !== typeof d && (null === Ri2 ? Ri2 = /* @__PURE__ */ new Set([this]) : Ri2.add(this));
          var c2 = b.stack;
          this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
        });
        return c;
      }
      function Si2(a, b, c) {
        var d = a.pingCache;
        if (null === d) {
          d = a.pingCache = new Mi2();
          var e2 = /* @__PURE__ */ new Set();
          d.set(b, e2);
        } else e2 = d.get(b), void 0 === e2 && (e2 = /* @__PURE__ */ new Set(), d.set(b, e2));
        e2.has(c) || (e2.add(c), a = Ti2.bind(null, a, b, c), b.then(a, a));
      }
      function Ui2(a) {
        do {
          var b;
          if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
          if (b) return a;
          a = a.return;
        } while (null !== a);
        return null;
      }
      function Vi2(a, b, c, d, e2) {
        if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
        a.flags |= 65536;
        a.lanes = e2;
        return a;
      }
      var Wi2 = ua2.ReactCurrentOwner;
      var dh = false;
      function Xi2(a, b, c, d) {
        b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
      }
      function Yi2(a, b, c, d, e2) {
        c = c.render;
        var f2 = b.ref;
        ch(b, e2);
        d = Nh(a, b, c, d, f2, e2);
        c = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e2, Zi2(a, b, e2);
        I3 && c && vg(b);
        b.flags |= 1;
        Xi2(a, b, d, e2);
        return b.child;
      }
      function $i2(a, b, c, d, e2) {
        if (null === a) {
          var f2 = c.type;
          if ("function" === typeof f2 && !aj(f2) && void 0 === f2.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f2, bj(a, b, f2, d, e2);
          a = Rg(c.type, null, d, b, b.mode, e2);
          a.ref = b.ref;
          a.return = b;
          return b.child = a;
        }
        f2 = a.child;
        if (0 === (a.lanes & e2)) {
          var g = f2.memoizedProps;
          c = c.compare;
          c = null !== c ? c : Ie3;
          if (c(g, d) && a.ref === b.ref) return Zi2(a, b, e2);
        }
        b.flags |= 1;
        a = Pg(f2, d);
        a.ref = b.ref;
        a.return = b;
        return b.child = a;
      }
      function bj(a, b, c, d, e2) {
        if (null !== a) {
          var f2 = a.memoizedProps;
          if (Ie3(f2, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f2, 0 !== (a.lanes & e2)) 0 !== (a.flags & 131072) && (dh = true);
          else return b.lanes = a.lanes, Zi2(a, b, e2);
        }
        return cj(a, b, c, d, e2);
      }
      function dj(a, b, c) {
        var d = b.pendingProps, e2 = d.children, f2 = null !== a ? a.memoizedState : null;
        if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G2(ej, fj), fj |= c;
        else {
          if (0 === (c & 1073741824)) return a = null !== f2 ? f2.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G2(ej, fj), fj |= a, null;
          b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
          d = null !== f2 ? f2.baseLanes : c;
          G2(ej, fj);
          fj |= d;
        }
        else null !== f2 ? (d = f2.baseLanes | c, b.memoizedState = null) : d = c, G2(ej, fj), fj |= d;
        Xi2(a, b, e2, c);
        return b.child;
      }
      function gj(a, b) {
        var c = b.ref;
        if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
      }
      function cj(a, b, c, d, e2) {
        var f2 = Zf(c) ? Xf : H3.current;
        f2 = Yf(b, f2);
        ch(b, e2);
        c = Nh(a, b, c, d, f2, e2);
        d = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e2, Zi2(a, b, e2);
        I3 && d && vg(b);
        b.flags |= 1;
        Xi2(a, b, c, e2);
        return b.child;
      }
      function hj(a, b, c, d, e2) {
        if (Zf(c)) {
          var f2 = true;
          cg(b);
        } else f2 = false;
        ch(b, e2);
        if (null === b.stateNode) ij(a, b), Gi2(b, c, d), Ii2(b, c, d, e2), d = true;
        else if (null === a) {
          var g = b.stateNode, h2 = b.memoizedProps;
          g.props = h2;
          var k3 = g.context, l2 = c.contextType;
          "object" === typeof l2 && null !== l2 ? l2 = eh(l2) : (l2 = Zf(c) ? Xf : H3.current, l2 = Yf(b, l2));
          var m = c.getDerivedStateFromProps, q2 = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate;
          q2 || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h2 !== d || k3 !== l2) && Hi2(b, g, d, l2);
          jh = false;
          var r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e2);
          k3 = b.memoizedState;
          h2 !== d || r !== k3 || Wf.current || jh ? ("function" === typeof m && (Di2(b, c, m, d), k3 = b.memoizedState), (h2 = jh || Fi2(b, c, h2, d, r, k3, l2)) ? (q2 || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k3), g.props = d, g.state = k3, g.context = l2, d = h2) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
        } else {
          g = b.stateNode;
          lh(a, b);
          h2 = b.memoizedProps;
          l2 = b.type === b.elementType ? h2 : Ci2(b.type, h2);
          g.props = l2;
          q2 = b.pendingProps;
          r = g.context;
          k3 = c.contextType;
          "object" === typeof k3 && null !== k3 ? k3 = eh(k3) : (k3 = Zf(c) ? Xf : H3.current, k3 = Yf(b, k3));
          var y = c.getDerivedStateFromProps;
          (m = "function" === typeof y || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h2 !== q2 || r !== k3) && Hi2(b, g, d, k3);
          jh = false;
          r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e2);
          var n = b.memoizedState;
          h2 !== q2 || r !== n || Wf.current || jh ? ("function" === typeof y && (Di2(b, c, y, d), n = b.memoizedState), (l2 = jh || Fi2(b, c, l2, d, r, n, k3) || false) ? (m || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n, k3), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n, k3)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h2 === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h2 === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n), g.props = d, g.state = n, g.context = k3, d = l2) : ("function" !== typeof g.componentDidUpdate || h2 === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h2 === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), d = false);
        }
        return jj(a, b, c, d, f2, e2);
      }
      function jj(a, b, c, d, e2, f2) {
        gj(a, b);
        var g = 0 !== (b.flags & 128);
        if (!d && !g) return e2 && dg(b, c, false), Zi2(a, b, f2);
        d = b.stateNode;
        Wi2.current = b;
        var h2 = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
        b.flags |= 1;
        null !== a && g ? (b.child = Ug(b, a.child, null, f2), b.child = Ug(b, null, h2, f2)) : Xi2(a, b, h2, f2);
        b.memoizedState = d.state;
        e2 && dg(b, c, true);
        return b.child;
      }
      function kj(a) {
        var b = a.stateNode;
        b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
        yh(a, b.containerInfo);
      }
      function lj(a, b, c, d, e2) {
        Ig();
        Jg(e2);
        b.flags |= 256;
        Xi2(a, b, c, d);
        return b.child;
      }
      var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
      function nj(a) {
        return { baseLanes: a, cachePool: null, transitions: null };
      }
      function oj(a, b, c) {
        var d = b.pendingProps, e2 = L2.current, f2 = false, g = 0 !== (b.flags & 128), h2;
        (h2 = g) || (h2 = null !== a && null === a.memoizedState ? false : 0 !== (e2 & 2));
        if (h2) f2 = true, b.flags &= -129;
        else if (null === a || null !== a.memoizedState) e2 |= 1;
        G2(L2, e2 & 1);
        if (null === a) {
          Eg(b);
          a = b.memoizedState;
          if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
          g = d.children;
          a = d.fallback;
          return f2 ? (d = b.mode, f2 = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f2 ? (f2.childLanes = 0, f2.pendingProps = g) : f2 = pj(g, d, 0, null), a = Tg(a, d, c, null), f2.return = b, a.return = b, f2.sibling = a, b.child = f2, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
        }
        e2 = a.memoizedState;
        if (null !== e2 && (h2 = e2.dehydrated, null !== h2)) return rj(a, b, g, d, h2, e2, c);
        if (f2) {
          f2 = d.fallback;
          g = b.mode;
          e2 = a.child;
          h2 = e2.sibling;
          var k3 = { mode: "hidden", children: d.children };
          0 === (g & 1) && b.child !== e2 ? (d = b.child, d.childLanes = 0, d.pendingProps = k3, b.deletions = null) : (d = Pg(e2, k3), d.subtreeFlags = e2.subtreeFlags & 14680064);
          null !== h2 ? f2 = Pg(h2, f2) : (f2 = Tg(f2, g, c, null), f2.flags |= 2);
          f2.return = b;
          d.return = b;
          d.sibling = f2;
          b.child = d;
          d = f2;
          f2 = b.child;
          g = a.child.memoizedState;
          g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
          f2.memoizedState = g;
          f2.childLanes = a.childLanes & ~c;
          b.memoizedState = mj;
          return d;
        }
        f2 = a.child;
        a = f2.sibling;
        d = Pg(f2, { mode: "visible", children: d.children });
        0 === (b.mode & 1) && (d.lanes = c);
        d.return = b;
        d.sibling = null;
        null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
        b.child = d;
        b.memoizedState = null;
        return d;
      }
      function qj(a, b) {
        b = pj({ mode: "visible", children: b }, a.mode, 0, null);
        b.return = a;
        return a.child = b;
      }
      function sj(a, b, c, d) {
        null !== d && Jg(d);
        Ug(b, a.child, null, c);
        a = qj(b, b.pendingProps.children);
        a.flags |= 2;
        b.memoizedState = null;
        return a;
      }
      function rj(a, b, c, d, e2, f2, g) {
        if (c) {
          if (b.flags & 256) return b.flags &= -257, d = Ki2(Error(p(422))), sj(a, b, g, d);
          if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
          f2 = d.fallback;
          e2 = b.mode;
          d = pj({ mode: "visible", children: d.children }, e2, 0, null);
          f2 = Tg(f2, e2, g, null);
          f2.flags |= 2;
          d.return = b;
          f2.return = b;
          d.sibling = f2;
          b.child = d;
          0 !== (b.mode & 1) && Ug(b, a.child, null, g);
          b.child.memoizedState = nj(g);
          b.memoizedState = mj;
          return f2;
        }
        if (0 === (b.mode & 1)) return sj(a, b, g, null);
        if ("$!" === e2.data) {
          d = e2.nextSibling && e2.nextSibling.dataset;
          if (d) var h2 = d.dgst;
          d = h2;
          f2 = Error(p(419));
          d = Ki2(f2, d, void 0);
          return sj(a, b, g, d);
        }
        h2 = 0 !== (g & a.childLanes);
        if (dh || h2) {
          d = Q2;
          if (null !== d) {
            switch (g & -g) {
              case 4:
                e2 = 2;
                break;
              case 16:
                e2 = 8;
                break;
              case 64:
              case 128:
              case 256:
              case 512:
              case 1024:
              case 2048:
              case 4096:
              case 8192:
              case 16384:
              case 32768:
              case 65536:
              case 131072:
              case 262144:
              case 524288:
              case 1048576:
              case 2097152:
              case 4194304:
              case 8388608:
              case 16777216:
              case 33554432:
              case 67108864:
                e2 = 32;
                break;
              case 536870912:
                e2 = 268435456;
                break;
              default:
                e2 = 0;
            }
            e2 = 0 !== (e2 & (d.suspendedLanes | g)) ? 0 : e2;
            0 !== e2 && e2 !== f2.retryLane && (f2.retryLane = e2, ih(a, e2), gi2(d, a, e2, -1));
          }
          tj();
          d = Ki2(Error(p(421)));
          return sj(a, b, g, d);
        }
        if ("$?" === e2.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e2._reactRetry = b, null;
        a = f2.treeContext;
        yg = Lf(e2.nextSibling);
        xg = b;
        I3 = true;
        zg = null;
        null !== a && (og[pg++] = rg, og[pg++] = sg2, og[pg++] = qg, rg = a.id, sg2 = a.overflow, qg = b);
        b = qj(b, d.children);
        b.flags |= 4096;
        return b;
      }
      function vj(a, b, c) {
        a.lanes |= b;
        var d = a.alternate;
        null !== d && (d.lanes |= b);
        bh(a.return, b, c);
      }
      function wj(a, b, c, d, e2) {
        var f2 = a.memoizedState;
        null === f2 ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e2 } : (f2.isBackwards = b, f2.rendering = null, f2.renderingStartTime = 0, f2.last = d, f2.tail = c, f2.tailMode = e2);
      }
      function xj(a, b, c) {
        var d = b.pendingProps, e2 = d.revealOrder, f2 = d.tail;
        Xi2(a, b, d.children, c);
        d = L2.current;
        if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
        else {
          if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
            if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
            else if (19 === a.tag) vj(a, c, b);
            else if (null !== a.child) {
              a.child.return = a;
              a = a.child;
              continue;
            }
            if (a === b) break a;
            for (; null === a.sibling; ) {
              if (null === a.return || a.return === b) break a;
              a = a.return;
            }
            a.sibling.return = a.return;
            a = a.sibling;
          }
          d &= 1;
        }
        G2(L2, d);
        if (0 === (b.mode & 1)) b.memoizedState = null;
        else switch (e2) {
          case "forwards":
            c = b.child;
            for (e2 = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e2 = c), c = c.sibling;
            c = e2;
            null === c ? (e2 = b.child, b.child = null) : (e2 = c.sibling, c.sibling = null);
            wj(b, false, e2, c, f2);
            break;
          case "backwards":
            c = null;
            e2 = b.child;
            for (b.child = null; null !== e2; ) {
              a = e2.alternate;
              if (null !== a && null === Ch(a)) {
                b.child = e2;
                break;
              }
              a = e2.sibling;
              e2.sibling = c;
              c = e2;
              e2 = a;
            }
            wj(b, true, c, null, f2);
            break;
          case "together":
            wj(b, false, null, null, void 0);
            break;
          default:
            b.memoizedState = null;
        }
        return b.child;
      }
      function ij(a, b) {
        0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
      }
      function Zi2(a, b, c) {
        null !== a && (b.dependencies = a.dependencies);
        rh |= b.lanes;
        if (0 === (c & b.childLanes)) return null;
        if (null !== a && b.child !== a.child) throw Error(p(153));
        if (null !== b.child) {
          a = b.child;
          c = Pg(a, a.pendingProps);
          b.child = c;
          for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
          c.sibling = null;
        }
        return b.child;
      }
      function yj(a, b, c) {
        switch (b.tag) {
          case 3:
            kj(b);
            Ig();
            break;
          case 5:
            Ah(b);
            break;
          case 1:
            Zf(b.type) && cg(b);
            break;
          case 4:
            yh(b, b.stateNode.containerInfo);
            break;
          case 10:
            var d = b.type._context, e2 = b.memoizedProps.value;
            G2(Wg, d._currentValue);
            d._currentValue = e2;
            break;
          case 13:
            d = b.memoizedState;
            if (null !== d) {
              if (null !== d.dehydrated) return G2(L2, L2.current & 1), b.flags |= 128, null;
              if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
              G2(L2, L2.current & 1);
              a = Zi2(a, b, c);
              return null !== a ? a.sibling : null;
            }
            G2(L2, L2.current & 1);
            break;
          case 19:
            d = 0 !== (c & b.childLanes);
            if (0 !== (a.flags & 128)) {
              if (d) return xj(a, b, c);
              b.flags |= 128;
            }
            e2 = b.memoizedState;
            null !== e2 && (e2.rendering = null, e2.tail = null, e2.lastEffect = null);
            G2(L2, L2.current);
            if (d) break;
            else return null;
          case 22:
          case 23:
            return b.lanes = 0, dj(a, b, c);
        }
        return Zi2(a, b, c);
      }
      var zj;
      var Aj;
      var Bj;
      var Cj;
      zj = function(a, b) {
        for (var c = b.child; null !== c; ) {
          if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
          else if (4 !== c.tag && null !== c.child) {
            c.child.return = c;
            c = c.child;
            continue;
          }
          if (c === b) break;
          for (; null === c.sibling; ) {
            if (null === c.return || c.return === b) return;
            c = c.return;
          }
          c.sibling.return = c.return;
          c = c.sibling;
        }
      };
      Aj = function() {
      };
      Bj = function(a, b, c, d) {
        var e2 = a.memoizedProps;
        if (e2 !== d) {
          a = b.stateNode;
          xh(uh.current);
          var f2 = null;
          switch (c) {
            case "input":
              e2 = Ya2(a, e2);
              d = Ya2(a, d);
              f2 = [];
              break;
            case "select":
              e2 = A2({}, e2, { value: void 0 });
              d = A2({}, d, { value: void 0 });
              f2 = [];
              break;
            case "textarea":
              e2 = gb(a, e2);
              d = gb(a, d);
              f2 = [];
              break;
            default:
              "function" !== typeof e2.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
          }
          ub(c, d);
          var g;
          c = null;
          for (l2 in e2) if (!d.hasOwnProperty(l2) && e2.hasOwnProperty(l2) && null != e2[l2]) if ("style" === l2) {
            var h2 = e2[l2];
            for (g in h2) h2.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
          } else "dangerouslySetInnerHTML" !== l2 && "children" !== l2 && "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && "autoFocus" !== l2 && (ea2.hasOwnProperty(l2) ? f2 || (f2 = []) : (f2 = f2 || []).push(l2, null));
          for (l2 in d) {
            var k3 = d[l2];
            h2 = null != e2 ? e2[l2] : void 0;
            if (d.hasOwnProperty(l2) && k3 !== h2 && (null != k3 || null != h2)) if ("style" === l2) if (h2) {
              for (g in h2) !h2.hasOwnProperty(g) || k3 && k3.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
              for (g in k3) k3.hasOwnProperty(g) && h2[g] !== k3[g] && (c || (c = {}), c[g] = k3[g]);
            } else c || (f2 || (f2 = []), f2.push(
              l2,
              c
            )), c = k3;
            else "dangerouslySetInnerHTML" === l2 ? (k3 = k3 ? k3.__html : void 0, h2 = h2 ? h2.__html : void 0, null != k3 && h2 !== k3 && (f2 = f2 || []).push(l2, k3)) : "children" === l2 ? "string" !== typeof k3 && "number" !== typeof k3 || (f2 = f2 || []).push(l2, "" + k3) : "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && (ea2.hasOwnProperty(l2) ? (null != k3 && "onScroll" === l2 && D2("scroll", a), f2 || h2 === k3 || (f2 = [])) : (f2 = f2 || []).push(l2, k3));
          }
          c && (f2 = f2 || []).push("style", c);
          var l2 = f2;
          if (b.updateQueue = l2) b.flags |= 4;
        }
      };
      Cj = function(a, b, c, d) {
        c !== d && (b.flags |= 4);
      };
      function Dj(a, b) {
        if (!I3) switch (a.tailMode) {
          case "hidden":
            b = a.tail;
            for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
            null === c ? a.tail = null : c.sibling = null;
            break;
          case "collapsed":
            c = a.tail;
            for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
            null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
        }
      }
      function S(a) {
        var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
        if (b) for (var e2 = a.child; null !== e2; ) c |= e2.lanes | e2.childLanes, d |= e2.subtreeFlags & 14680064, d |= e2.flags & 14680064, e2.return = a, e2 = e2.sibling;
        else for (e2 = a.child; null !== e2; ) c |= e2.lanes | e2.childLanes, d |= e2.subtreeFlags, d |= e2.flags, e2.return = a, e2 = e2.sibling;
        a.subtreeFlags |= d;
        a.childLanes = c;
        return b;
      }
      function Ej(a, b, c) {
        var d = b.pendingProps;
        wg(b);
        switch (b.tag) {
          case 2:
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
            return S(b), null;
          case 1:
            return Zf(b.type) && $f(), S(b), null;
          case 3:
            d = b.stateNode;
            zh();
            E3(Wf);
            E3(H3);
            Eh();
            d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
            if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
            Aj(a, b);
            S(b);
            return null;
          case 5:
            Bh(b);
            var e2 = xh(wh.current);
            c = b.type;
            if (null !== a && null != b.stateNode) Bj(a, b, c, d, e2), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            else {
              if (!d) {
                if (null === b.stateNode) throw Error(p(166));
                S(b);
                return null;
              }
              a = xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.type;
                var f2 = b.memoizedProps;
                d[Of] = b;
                d[Pf] = f2;
                a = 0 !== (b.mode & 1);
                switch (c) {
                  case "dialog":
                    D2("cancel", d);
                    D2("close", d);
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    D2("load", d);
                    break;
                  case "video":
                  case "audio":
                    for (e2 = 0; e2 < lf.length; e2++) D2(lf[e2], d);
                    break;
                  case "source":
                    D2("error", d);
                    break;
                  case "img":
                  case "image":
                  case "link":
                    D2(
                      "error",
                      d
                    );
                    D2("load", d);
                    break;
                  case "details":
                    D2("toggle", d);
                    break;
                  case "input":
                    Za(d, f2);
                    D2("invalid", d);
                    break;
                  case "select":
                    d._wrapperState = { wasMultiple: !!f2.multiple };
                    D2("invalid", d);
                    break;
                  case "textarea":
                    hb(d, f2), D2("invalid", d);
                }
                ub(c, f2);
                e2 = null;
                for (var g in f2) if (f2.hasOwnProperty(g)) {
                  var h2 = f2[g];
                  "children" === g ? "string" === typeof h2 ? d.textContent !== h2 && (true !== f2.suppressHydrationWarning && Af(d.textContent, h2, a), e2 = ["children", h2]) : "number" === typeof h2 && d.textContent !== "" + h2 && (true !== f2.suppressHydrationWarning && Af(
                    d.textContent,
                    h2,
                    a
                  ), e2 = ["children", "" + h2]) : ea2.hasOwnProperty(g) && null != h2 && "onScroll" === g && D2("scroll", d);
                }
                switch (c) {
                  case "input":
                    Va2(d);
                    db(d, f2, true);
                    break;
                  case "textarea":
                    Va2(d);
                    jb(d);
                    break;
                  case "select":
                  case "option":
                    break;
                  default:
                    "function" === typeof f2.onClick && (d.onclick = Bf);
                }
                d = e2;
                b.updateQueue = d;
                null !== d && (b.flags |= 4);
              } else {
                g = 9 === e2.nodeType ? e2 : e2.ownerDocument;
                "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
                "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
                a[Of] = b;
                a[Pf] = d;
                zj(a, b, false, false);
                b.stateNode = a;
                a: {
                  g = vb(c, d);
                  switch (c) {
                    case "dialog":
                      D2("cancel", a);
                      D2("close", a);
                      e2 = d;
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      D2("load", a);
                      e2 = d;
                      break;
                    case "video":
                    case "audio":
                      for (e2 = 0; e2 < lf.length; e2++) D2(lf[e2], a);
                      e2 = d;
                      break;
                    case "source":
                      D2("error", a);
                      e2 = d;
                      break;
                    case "img":
                    case "image":
                    case "link":
                      D2(
                        "error",
                        a
                      );
                      D2("load", a);
                      e2 = d;
                      break;
                    case "details":
                      D2("toggle", a);
                      e2 = d;
                      break;
                    case "input":
                      Za(a, d);
                      e2 = Ya2(a, d);
                      D2("invalid", a);
                      break;
                    case "option":
                      e2 = d;
                      break;
                    case "select":
                      a._wrapperState = { wasMultiple: !!d.multiple };
                      e2 = A2({}, d, { value: void 0 });
                      D2("invalid", a);
                      break;
                    case "textarea":
                      hb(a, d);
                      e2 = gb(a, d);
                      D2("invalid", a);
                      break;
                    default:
                      e2 = d;
                  }
                  ub(c, e2);
                  h2 = e2;
                  for (f2 in h2) if (h2.hasOwnProperty(f2)) {
                    var k3 = h2[f2];
                    "style" === f2 ? sb(a, k3) : "dangerouslySetInnerHTML" === f2 ? (k3 = k3 ? k3.__html : void 0, null != k3 && nb(a, k3)) : "children" === f2 ? "string" === typeof k3 ? ("textarea" !== c || "" !== k3) && ob(a, k3) : "number" === typeof k3 && ob(a, "" + k3) : "suppressContentEditableWarning" !== f2 && "suppressHydrationWarning" !== f2 && "autoFocus" !== f2 && (ea2.hasOwnProperty(f2) ? null != k3 && "onScroll" === f2 && D2("scroll", a) : null != k3 && ta2(a, f2, k3, g));
                  }
                  switch (c) {
                    case "input":
                      Va2(a);
                      db(a, d, false);
                      break;
                    case "textarea":
                      Va2(a);
                      jb(a);
                      break;
                    case "option":
                      null != d.value && a.setAttribute("value", "" + Sa2(d.value));
                      break;
                    case "select":
                      a.multiple = !!d.multiple;
                      f2 = d.value;
                      null != f2 ? fb(a, !!d.multiple, f2, false) : null != d.defaultValue && fb(
                        a,
                        !!d.multiple,
                        d.defaultValue,
                        true
                      );
                      break;
                    default:
                      "function" === typeof e2.onClick && (a.onclick = Bf);
                  }
                  switch (c) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      d = !!d.autoFocus;
                      break a;
                    case "img":
                      d = true;
                      break a;
                    default:
                      d = false;
                  }
                }
                d && (b.flags |= 4);
              }
              null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            }
            S(b);
            return null;
          case 6:
            if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
            else {
              if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
              c = xh(wh.current);
              xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.memoizedProps;
                d[Of] = b;
                if (f2 = d.nodeValue !== c) {
                  if (a = xg, null !== a) switch (a.tag) {
                    case 3:
                      Af(d.nodeValue, c, 0 !== (a.mode & 1));
                      break;
                    case 5:
                      true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
                  }
                }
                f2 && (b.flags |= 4);
              } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
            }
            S(b);
            return null;
          case 13:
            E3(L2);
            d = b.memoizedState;
            if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
              if (I3 && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f2 = false;
              else if (f2 = Gg(b), null !== d && null !== d.dehydrated) {
                if (null === a) {
                  if (!f2) throw Error(p(318));
                  f2 = b.memoizedState;
                  f2 = null !== f2 ? f2.dehydrated : null;
                  if (!f2) throw Error(p(317));
                  f2[Of] = b;
                } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
                S(b);
                f2 = false;
              } else null !== zg && (Fj(zg), zg = null), f2 = true;
              if (!f2) return b.flags & 65536 ? b : null;
            }
            if (0 !== (b.flags & 128)) return b.lanes = c, b;
            d = null !== d;
            d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L2.current & 1) ? 0 === T && (T = 3) : tj()));
            null !== b.updateQueue && (b.flags |= 4);
            S(b);
            return null;
          case 4:
            return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
          case 10:
            return ah(b.type._context), S(b), null;
          case 17:
            return Zf(b.type) && $f(), S(b), null;
          case 19:
            E3(L2);
            f2 = b.memoizedState;
            if (null === f2) return S(b), null;
            d = 0 !== (b.flags & 128);
            g = f2.rendering;
            if (null === g) if (d) Dj(f2, false);
            else {
              if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
                g = Ch(a);
                if (null !== g) {
                  b.flags |= 128;
                  Dj(f2, false);
                  d = g.updateQueue;
                  null !== d && (b.updateQueue = d, b.flags |= 4);
                  b.subtreeFlags = 0;
                  d = c;
                  for (c = b.child; null !== c; ) f2 = c, a = d, f2.flags &= 14680066, g = f2.alternate, null === g ? (f2.childLanes = 0, f2.lanes = a, f2.child = null, f2.subtreeFlags = 0, f2.memoizedProps = null, f2.memoizedState = null, f2.updateQueue = null, f2.dependencies = null, f2.stateNode = null) : (f2.childLanes = g.childLanes, f2.lanes = g.lanes, f2.child = g.child, f2.subtreeFlags = 0, f2.deletions = null, f2.memoizedProps = g.memoizedProps, f2.memoizedState = g.memoizedState, f2.updateQueue = g.updateQueue, f2.type = g.type, a = g.dependencies, f2.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
                  G2(L2, L2.current & 1 | 2);
                  return b.child;
                }
                a = a.sibling;
              }
              null !== f2.tail && B2() > Gj && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
            }
            else {
              if (!d) if (a = Ch(g), null !== a) {
                if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f2, true), null === f2.tail && "hidden" === f2.tailMode && !g.alternate && !I3) return S(b), null;
              } else 2 * B2() - f2.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
              f2.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f2.last, null !== c ? c.sibling = g : b.child = g, f2.last = g);
            }
            if (null !== f2.tail) return b = f2.tail, f2.rendering = b, f2.tail = b.sibling, f2.renderingStartTime = B2(), b.sibling = null, c = L2.current, G2(L2, d ? c & 1 | 2 : c & 1), b;
            S(b);
            return null;
          case 22:
          case 23:
            return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
          case 24:
            return null;
          case 25:
            return null;
        }
        throw Error(p(156, b.tag));
      }
      function Ij(a, b) {
        wg(b);
        switch (b.tag) {
          case 1:
            return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 3:
            return zh(), E3(Wf), E3(H3), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
          case 5:
            return Bh(b), null;
          case 13:
            E3(L2);
            a = b.memoizedState;
            if (null !== a && null !== a.dehydrated) {
              if (null === b.alternate) throw Error(p(340));
              Ig();
            }
            a = b.flags;
            return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 19:
            return E3(L2), null;
          case 4:
            return zh(), null;
          case 10:
            return ah(b.type._context), null;
          case 22:
          case 23:
            return Hj(), null;
          case 24:
            return null;
          default:
            return null;
        }
      }
      var Jj = false;
      var U3 = false;
      var Kj = "function" === typeof WeakSet ? WeakSet : Set;
      var V2 = null;
      function Lj(a, b) {
        var c = a.ref;
        if (null !== c) if ("function" === typeof c) try {
          c(null);
        } catch (d) {
          W3(a, b, d);
        }
        else c.current = null;
      }
      function Mj(a, b, c) {
        try {
          c();
        } catch (d) {
          W3(a, b, d);
        }
      }
      var Nj = false;
      function Oj(a, b) {
        Cf = dd;
        a = Me3();
        if (Ne3(a)) {
          if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
          else a: {
            c = (c = a.ownerDocument) && c.defaultView || window;
            var d = c.getSelection && c.getSelection();
            if (d && 0 !== d.rangeCount) {
              c = d.anchorNode;
              var e2 = d.anchorOffset, f2 = d.focusNode;
              d = d.focusOffset;
              try {
                c.nodeType, f2.nodeType;
              } catch (F2) {
                c = null;
                break a;
              }
              var g = 0, h2 = -1, k3 = -1, l2 = 0, m = 0, q2 = a, r = null;
              b: for (; ; ) {
                for (var y; ; ) {
                  q2 !== c || 0 !== e2 && 3 !== q2.nodeType || (h2 = g + e2);
                  q2 !== f2 || 0 !== d && 3 !== q2.nodeType || (k3 = g + d);
                  3 === q2.nodeType && (g += q2.nodeValue.length);
                  if (null === (y = q2.firstChild)) break;
                  r = q2;
                  q2 = y;
                }
                for (; ; ) {
                  if (q2 === a) break b;
                  r === c && ++l2 === e2 && (h2 = g);
                  r === f2 && ++m === d && (k3 = g);
                  if (null !== (y = q2.nextSibling)) break;
                  q2 = r;
                  r = q2.parentNode;
                }
                q2 = y;
              }
              c = -1 === h2 || -1 === k3 ? null : { start: h2, end: k3 };
            } else c = null;
          }
          c = c || { start: 0, end: 0 };
        } else c = null;
        Df = { focusedElem: a, selectionRange: c };
        dd = false;
        for (V2 = b; null !== V2; ) if (b = V2, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V2 = a;
        else for (; null !== V2; ) {
          b = V2;
          try {
            var n = b.alternate;
            if (0 !== (b.flags & 1024)) switch (b.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (null !== n) {
                  var t = n.memoizedProps, J2 = n.memoizedState, x2 = b.stateNode, w2 = x2.getSnapshotBeforeUpdate(b.elementType === b.type ? t : Ci2(b.type, t), J2);
                  x2.__reactInternalSnapshotBeforeUpdate = w2;
                }
                break;
              case 3:
                var u = b.stateNode.containerInfo;
                1 === u.nodeType ? u.textContent = "" : 9 === u.nodeType && u.documentElement && u.removeChild(u.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(p(163));
            }
          } catch (F2) {
            W3(b, b.return, F2);
          }
          a = b.sibling;
          if (null !== a) {
            a.return = b.return;
            V2 = a;
            break;
          }
          V2 = b.return;
        }
        n = Nj;
        Nj = false;
        return n;
      }
      function Pj(a, b, c) {
        var d = b.updateQueue;
        d = null !== d ? d.lastEffect : null;
        if (null !== d) {
          var e2 = d = d.next;
          do {
            if ((e2.tag & a) === a) {
              var f2 = e2.destroy;
              e2.destroy = void 0;
              void 0 !== f2 && Mj(b, c, f2);
            }
            e2 = e2.next;
          } while (e2 !== d);
        }
      }
      function Qj(a, b) {
        b = b.updateQueue;
        b = null !== b ? b.lastEffect : null;
        if (null !== b) {
          var c = b = b.next;
          do {
            if ((c.tag & a) === a) {
              var d = c.create;
              c.destroy = d();
            }
            c = c.next;
          } while (c !== b);
        }
      }
      function Rj(a) {
        var b = a.ref;
        if (null !== b) {
          var c = a.stateNode;
          switch (a.tag) {
            case 5:
              a = c;
              break;
            default:
              a = c;
          }
          "function" === typeof b ? b(a) : b.current = a;
        }
      }
      function Sj(a) {
        var b = a.alternate;
        null !== b && (a.alternate = null, Sj(b));
        a.child = null;
        a.deletions = null;
        a.sibling = null;
        5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
        a.stateNode = null;
        a.return = null;
        a.dependencies = null;
        a.memoizedProps = null;
        a.memoizedState = null;
        a.pendingProps = null;
        a.stateNode = null;
        a.updateQueue = null;
      }
      function Tj(a) {
        return 5 === a.tag || 3 === a.tag || 4 === a.tag;
      }
      function Uj(a) {
        a: for (; ; ) {
          for (; null === a.sibling; ) {
            if (null === a.return || Tj(a.return)) return null;
            a = a.return;
          }
          a.sibling.return = a.return;
          for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
            if (a.flags & 2) continue a;
            if (null === a.child || 4 === a.tag) continue a;
            else a.child.return = a, a = a.child;
          }
          if (!(a.flags & 2)) return a.stateNode;
        }
      }
      function Vj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
        else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
      }
      function Wj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
        else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
      }
      var X3 = null;
      var Xj = false;
      function Yj(a, b, c) {
        for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
      }
      function Zj(a, b, c) {
        if (lc2 && "function" === typeof lc2.onCommitFiberUnmount) try {
          lc2.onCommitFiberUnmount(kc2, c);
        } catch (h2) {
        }
        switch (c.tag) {
          case 5:
            U3 || Lj(c, b);
          case 6:
            var d = X3, e2 = Xj;
            X3 = null;
            Yj(a, b, c);
            X3 = d;
            Xj = e2;
            null !== X3 && (Xj ? (a = X3, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X3.removeChild(c.stateNode));
            break;
          case 18:
            null !== X3 && (Xj ? (a = X3, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X3, c.stateNode));
            break;
          case 4:
            d = X3;
            e2 = Xj;
            X3 = c.stateNode.containerInfo;
            Xj = true;
            Yj(a, b, c);
            X3 = d;
            Xj = e2;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            if (!U3 && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
              e2 = d = d.next;
              do {
                var f2 = e2, g = f2.destroy;
                f2 = f2.tag;
                void 0 !== g && (0 !== (f2 & 2) ? Mj(c, b, g) : 0 !== (f2 & 4) && Mj(c, b, g));
                e2 = e2.next;
              } while (e2 !== d);
            }
            Yj(a, b, c);
            break;
          case 1:
            if (!U3 && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
              d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
            } catch (h2) {
              W3(c, b, h2);
            }
            Yj(a, b, c);
            break;
          case 21:
            Yj(a, b, c);
            break;
          case 22:
            c.mode & 1 ? (U3 = (d = U3) || null !== c.memoizedState, Yj(a, b, c), U3 = d) : Yj(a, b, c);
            break;
          default:
            Yj(a, b, c);
        }
      }
      function ak(a) {
        var b = a.updateQueue;
        if (null !== b) {
          a.updateQueue = null;
          var c = a.stateNode;
          null === c && (c = a.stateNode = new Kj());
          b.forEach(function(b2) {
            var d = bk.bind(null, a, b2);
            c.has(b2) || (c.add(b2), b2.then(d, d));
          });
        }
      }
      function ck(a, b) {
        var c = b.deletions;
        if (null !== c) for (var d = 0; d < c.length; d++) {
          var e2 = c[d];
          try {
            var f2 = a, g = b, h2 = g;
            a: for (; null !== h2; ) {
              switch (h2.tag) {
                case 5:
                  X3 = h2.stateNode;
                  Xj = false;
                  break a;
                case 3:
                  X3 = h2.stateNode.containerInfo;
                  Xj = true;
                  break a;
                case 4:
                  X3 = h2.stateNode.containerInfo;
                  Xj = true;
                  break a;
              }
              h2 = h2.return;
            }
            if (null === X3) throw Error(p(160));
            Zj(f2, g, e2);
            X3 = null;
            Xj = false;
            var k3 = e2.alternate;
            null !== k3 && (k3.return = null);
            e2.return = null;
          } catch (l2) {
            W3(e2, b, l2);
          }
        }
        if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
      }
      function dk(a, b) {
        var c = a.alternate, d = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            ck(b, a);
            ek(a);
            if (d & 4) {
              try {
                Pj(3, a, a.return), Qj(3, a);
              } catch (t) {
                W3(a, a.return, t);
              }
              try {
                Pj(5, a, a.return);
              } catch (t) {
                W3(a, a.return, t);
              }
            }
            break;
          case 1:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            break;
          case 5:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            if (a.flags & 32) {
              var e2 = a.stateNode;
              try {
                ob(e2, "");
              } catch (t) {
                W3(a, a.return, t);
              }
            }
            if (d & 4 && (e2 = a.stateNode, null != e2)) {
              var f2 = a.memoizedProps, g = null !== c ? c.memoizedProps : f2, h2 = a.type, k3 = a.updateQueue;
              a.updateQueue = null;
              if (null !== k3) try {
                "input" === h2 && "radio" === f2.type && null != f2.name && ab(e2, f2);
                vb(h2, g);
                var l2 = vb(h2, f2);
                for (g = 0; g < k3.length; g += 2) {
                  var m = k3[g], q2 = k3[g + 1];
                  "style" === m ? sb(e2, q2) : "dangerouslySetInnerHTML" === m ? nb(e2, q2) : "children" === m ? ob(e2, q2) : ta2(e2, m, q2, l2);
                }
                switch (h2) {
                  case "input":
                    bb(e2, f2);
                    break;
                  case "textarea":
                    ib(e2, f2);
                    break;
                  case "select":
                    var r = e2._wrapperState.wasMultiple;
                    e2._wrapperState.wasMultiple = !!f2.multiple;
                    var y = f2.value;
                    null != y ? fb(e2, !!f2.multiple, y, false) : r !== !!f2.multiple && (null != f2.defaultValue ? fb(
                      e2,
                      !!f2.multiple,
                      f2.defaultValue,
                      true
                    ) : fb(e2, !!f2.multiple, f2.multiple ? [] : "", false));
                }
                e2[Pf] = f2;
              } catch (t) {
                W3(a, a.return, t);
              }
            }
            break;
          case 6:
            ck(b, a);
            ek(a);
            if (d & 4) {
              if (null === a.stateNode) throw Error(p(162));
              e2 = a.stateNode;
              f2 = a.memoizedProps;
              try {
                e2.nodeValue = f2;
              } catch (t) {
                W3(a, a.return, t);
              }
            }
            break;
          case 3:
            ck(b, a);
            ek(a);
            if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
              bd(b.containerInfo);
            } catch (t) {
              W3(a, a.return, t);
            }
            break;
          case 4:
            ck(b, a);
            ek(a);
            break;
          case 13:
            ck(b, a);
            ek(a);
            e2 = a.child;
            e2.flags & 8192 && (f2 = null !== e2.memoizedState, e2.stateNode.isHidden = f2, !f2 || null !== e2.alternate && null !== e2.alternate.memoizedState || (fk = B2()));
            d & 4 && ak(a);
            break;
          case 22:
            m = null !== c && null !== c.memoizedState;
            a.mode & 1 ? (U3 = (l2 = U3) || m, ck(b, a), U3 = l2) : ck(b, a);
            ek(a);
            if (d & 8192) {
              l2 = null !== a.memoizedState;
              if ((a.stateNode.isHidden = l2) && !m && 0 !== (a.mode & 1)) for (V2 = a, m = a.child; null !== m; ) {
                for (q2 = V2 = m; null !== V2; ) {
                  r = V2;
                  y = r.child;
                  switch (r.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Pj(4, r, r.return);
                      break;
                    case 1:
                      Lj(r, r.return);
                      var n = r.stateNode;
                      if ("function" === typeof n.componentWillUnmount) {
                        d = r;
                        c = r.return;
                        try {
                          b = d, n.props = b.memoizedProps, n.state = b.memoizedState, n.componentWillUnmount();
                        } catch (t) {
                          W3(d, c, t);
                        }
                      }
                      break;
                    case 5:
                      Lj(r, r.return);
                      break;
                    case 22:
                      if (null !== r.memoizedState) {
                        gk(q2);
                        continue;
                      }
                  }
                  null !== y ? (y.return = r, V2 = y) : gk(q2);
                }
                m = m.sibling;
              }
              a: for (m = null, q2 = a; ; ) {
                if (5 === q2.tag) {
                  if (null === m) {
                    m = q2;
                    try {
                      e2 = q2.stateNode, l2 ? (f2 = e2.style, "function" === typeof f2.setProperty ? f2.setProperty("display", "none", "important") : f2.display = "none") : (h2 = q2.stateNode, k3 = q2.memoizedProps.style, g = void 0 !== k3 && null !== k3 && k3.hasOwnProperty("display") ? k3.display : null, h2.style.display = rb("display", g));
                    } catch (t) {
                      W3(a, a.return, t);
                    }
                  }
                } else if (6 === q2.tag) {
                  if (null === m) try {
                    q2.stateNode.nodeValue = l2 ? "" : q2.memoizedProps;
                  } catch (t) {
                    W3(a, a.return, t);
                  }
                } else if ((22 !== q2.tag && 23 !== q2.tag || null === q2.memoizedState || q2 === a) && null !== q2.child) {
                  q2.child.return = q2;
                  q2 = q2.child;
                  continue;
                }
                if (q2 === a) break a;
                for (; null === q2.sibling; ) {
                  if (null === q2.return || q2.return === a) break a;
                  m === q2 && (m = null);
                  q2 = q2.return;
                }
                m === q2 && (m = null);
                q2.sibling.return = q2.return;
                q2 = q2.sibling;
              }
            }
            break;
          case 19:
            ck(b, a);
            ek(a);
            d & 4 && ak(a);
            break;
          case 21:
            break;
          default:
            ck(
              b,
              a
            ), ek(a);
        }
      }
      function ek(a) {
        var b = a.flags;
        if (b & 2) {
          try {
            a: {
              for (var c = a.return; null !== c; ) {
                if (Tj(c)) {
                  var d = c;
                  break a;
                }
                c = c.return;
              }
              throw Error(p(160));
            }
            switch (d.tag) {
              case 5:
                var e2 = d.stateNode;
                d.flags & 32 && (ob(e2, ""), d.flags &= -33);
                var f2 = Uj(a);
                Wj(a, f2, e2);
                break;
              case 3:
              case 4:
                var g = d.stateNode.containerInfo, h2 = Uj(a);
                Vj(a, h2, g);
                break;
              default:
                throw Error(p(161));
            }
          } catch (k3) {
            W3(a, a.return, k3);
          }
          a.flags &= -3;
        }
        b & 4096 && (a.flags &= -4097);
      }
      function hk(a, b, c) {
        V2 = a;
        ik(a, b, c);
      }
      function ik(a, b, c) {
        for (var d = 0 !== (a.mode & 1); null !== V2; ) {
          var e2 = V2, f2 = e2.child;
          if (22 === e2.tag && d) {
            var g = null !== e2.memoizedState || Jj;
            if (!g) {
              var h2 = e2.alternate, k3 = null !== h2 && null !== h2.memoizedState || U3;
              h2 = Jj;
              var l2 = U3;
              Jj = g;
              if ((U3 = k3) && !l2) for (V2 = e2; null !== V2; ) g = V2, k3 = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e2) : null !== k3 ? (k3.return = g, V2 = k3) : jk(e2);
              for (; null !== f2; ) V2 = f2, ik(f2, b, c), f2 = f2.sibling;
              V2 = e2;
              Jj = h2;
              U3 = l2;
            }
            kk(a, b, c);
          } else 0 !== (e2.subtreeFlags & 8772) && null !== f2 ? (f2.return = e2, V2 = f2) : kk(a, b, c);
        }
      }
      function kk(a) {
        for (; null !== V2; ) {
          var b = V2;
          if (0 !== (b.flags & 8772)) {
            var c = b.alternate;
            try {
              if (0 !== (b.flags & 8772)) switch (b.tag) {
                case 0:
                case 11:
                case 15:
                  U3 || Qj(5, b);
                  break;
                case 1:
                  var d = b.stateNode;
                  if (b.flags & 4 && !U3) if (null === c) d.componentDidMount();
                  else {
                    var e2 = b.elementType === b.type ? c.memoizedProps : Ci2(b.type, c.memoizedProps);
                    d.componentDidUpdate(e2, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
                  }
                  var f2 = b.updateQueue;
                  null !== f2 && sh(b, f2, d);
                  break;
                case 3:
                  var g = b.updateQueue;
                  if (null !== g) {
                    c = null;
                    if (null !== b.child) switch (b.child.tag) {
                      case 5:
                        c = b.child.stateNode;
                        break;
                      case 1:
                        c = b.child.stateNode;
                    }
                    sh(b, g, c);
                  }
                  break;
                case 5:
                  var h2 = b.stateNode;
                  if (null === c && b.flags & 4) {
                    c = h2;
                    var k3 = b.memoizedProps;
                    switch (b.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        k3.autoFocus && c.focus();
                        break;
                      case "img":
                        k3.src && (c.src = k3.src);
                    }
                  }
                  break;
                case 6:
                  break;
                case 4:
                  break;
                case 12:
                  break;
                case 13:
                  if (null === b.memoizedState) {
                    var l2 = b.alternate;
                    if (null !== l2) {
                      var m = l2.memoizedState;
                      if (null !== m) {
                        var q2 = m.dehydrated;
                        null !== q2 && bd(q2);
                      }
                    }
                  }
                  break;
                case 19:
                case 17:
                case 21:
                case 22:
                case 23:
                case 25:
                  break;
                default:
                  throw Error(p(163));
              }
              U3 || b.flags & 512 && Rj(b);
            } catch (r) {
              W3(b, b.return, r);
            }
          }
          if (b === a) {
            V2 = null;
            break;
          }
          c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V2 = c;
            break;
          }
          V2 = b.return;
        }
      }
      function gk(a) {
        for (; null !== V2; ) {
          var b = V2;
          if (b === a) {
            V2 = null;
            break;
          }
          var c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V2 = c;
            break;
          }
          V2 = b.return;
        }
      }
      function jk(a) {
        for (; null !== V2; ) {
          var b = V2;
          try {
            switch (b.tag) {
              case 0:
              case 11:
              case 15:
                var c = b.return;
                try {
                  Qj(4, b);
                } catch (k3) {
                  W3(b, c, k3);
                }
                break;
              case 1:
                var d = b.stateNode;
                if ("function" === typeof d.componentDidMount) {
                  var e2 = b.return;
                  try {
                    d.componentDidMount();
                  } catch (k3) {
                    W3(b, e2, k3);
                  }
                }
                var f2 = b.return;
                try {
                  Rj(b);
                } catch (k3) {
                  W3(b, f2, k3);
                }
                break;
              case 5:
                var g = b.return;
                try {
                  Rj(b);
                } catch (k3) {
                  W3(b, g, k3);
                }
            }
          } catch (k3) {
            W3(b, b.return, k3);
          }
          if (b === a) {
            V2 = null;
            break;
          }
          var h2 = b.sibling;
          if (null !== h2) {
            h2.return = b.return;
            V2 = h2;
            break;
          }
          V2 = b.return;
        }
      }
      var lk = Math.ceil;
      var mk = ua2.ReactCurrentDispatcher;
      var nk = ua2.ReactCurrentOwner;
      var ok = ua2.ReactCurrentBatchConfig;
      var K2 = 0;
      var Q2 = null;
      var Y = null;
      var Z2 = 0;
      var fj = 0;
      var ej = Uf(0);
      var T = 0;
      var pk = null;
      var rh = 0;
      var qk = 0;
      var rk = 0;
      var sk = null;
      var tk = null;
      var fk = 0;
      var Gj = Infinity;
      var uk = null;
      var Oi2 = false;
      var Pi2 = null;
      var Ri2 = null;
      var vk = false;
      var wk = null;
      var xk = 0;
      var yk = 0;
      var zk = null;
      var Ak = -1;
      var Bk = 0;
      function R3() {
        return 0 !== (K2 & 6) ? B2() : -1 !== Ak ? Ak : Ak = B2();
      }
      function yi(a) {
        if (0 === (a.mode & 1)) return 1;
        if (0 !== (K2 & 2) && 0 !== Z2) return Z2 & -Z2;
        if (null !== Kg.transition) return 0 === Bk && (Bk = yc2()), Bk;
        a = C;
        if (0 !== a) return a;
        a = window.event;
        a = void 0 === a ? 16 : jd(a.type);
        return a;
      }
      function gi2(a, b, c, d) {
        if (50 < yk) throw yk = 0, zk = null, Error(p(185));
        Ac2(a, c, d);
        if (0 === (K2 & 2) || a !== Q2) a === Q2 && (0 === (K2 & 2) && (qk |= c), 4 === T && Ck(a, Z2)), Dk(a, d), 1 === c && 0 === K2 && 0 === (b.mode & 1) && (Gj = B2() + 500, fg && jg());
      }
      function Dk(a, b) {
        var c = a.callbackNode;
        wc2(a, b);
        var d = uc2(a, a === Q2 ? Z2 : 0);
        if (0 === d) null !== c && bc2(c), a.callbackNode = null, a.callbackPriority = 0;
        else if (b = d & -d, a.callbackPriority !== b) {
          null != c && bc2(c);
          if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
            0 === (K2 & 6) && jg();
          }), c = null;
          else {
            switch (Dc2(d)) {
              case 1:
                c = fc2;
                break;
              case 4:
                c = gc2;
                break;
              case 16:
                c = hc2;
                break;
              case 536870912:
                c = jc2;
                break;
              default:
                c = hc2;
            }
            c = Fk(c, Gk.bind(null, a));
          }
          a.callbackPriority = b;
          a.callbackNode = c;
        }
      }
      function Gk(a, b) {
        Ak = -1;
        Bk = 0;
        if (0 !== (K2 & 6)) throw Error(p(327));
        var c = a.callbackNode;
        if (Hk() && a.callbackNode !== c) return null;
        var d = uc2(a, a === Q2 ? Z2 : 0);
        if (0 === d) return null;
        if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
        else {
          b = d;
          var e2 = K2;
          K2 |= 2;
          var f2 = Jk();
          if (Q2 !== a || Z2 !== b) uk = null, Gj = B2() + 500, Kk(a, b);
          do
            try {
              Lk();
              break;
            } catch (h2) {
              Mk(a, h2);
            }
          while (1);
          $g();
          mk.current = f2;
          K2 = e2;
          null !== Y ? b = 0 : (Q2 = null, Z2 = 0, b = T);
        }
        if (0 !== b) {
          2 === b && (e2 = xc2(a), 0 !== e2 && (d = e2, b = Nk(a, e2)));
          if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B2()), c;
          if (6 === b) Ck(a, d);
          else {
            e2 = a.current.alternate;
            if (0 === (d & 30) && !Ok(e2) && (b = Ik(a, d), 2 === b && (f2 = xc2(a), 0 !== f2 && (d = f2, b = Nk(a, f2))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B2()), c;
            a.finishedWork = e2;
            a.finishedLanes = d;
            switch (b) {
              case 0:
              case 1:
                throw Error(p(345));
              case 2:
                Pk(a, tk, uk);
                break;
              case 3:
                Ck(a, d);
                if ((d & 130023424) === d && (b = fk + 500 - B2(), 10 < b)) {
                  if (0 !== uc2(a, 0)) break;
                  e2 = a.suspendedLanes;
                  if ((e2 & d) !== d) {
                    R3();
                    a.pingedLanes |= a.suspendedLanes & e2;
                    break;
                  }
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 4:
                Ck(a, d);
                if ((d & 4194240) === d) break;
                b = a.eventTimes;
                for (e2 = -1; 0 < d; ) {
                  var g = 31 - oc2(d);
                  f2 = 1 << g;
                  g = b[g];
                  g > e2 && (e2 = g);
                  d &= ~f2;
                }
                d = e2;
                d = B2() - d;
                d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
                if (10 < d) {
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 5:
                Pk(a, tk, uk);
                break;
              default:
                throw Error(p(329));
            }
          }
        }
        Dk(a, B2());
        return a.callbackNode === c ? Gk.bind(null, a) : null;
      }
      function Nk(a, b) {
        var c = sk;
        a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
        a = Ik(a, b);
        2 !== a && (b = tk, tk = c, null !== b && Fj(b));
        return a;
      }
      function Fj(a) {
        null === tk ? tk = a : tk.push.apply(tk, a);
      }
      function Ok(a) {
        for (var b = a; ; ) {
          if (b.flags & 16384) {
            var c = b.updateQueue;
            if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
              var e2 = c[d], f2 = e2.getSnapshot;
              e2 = e2.value;
              try {
                if (!He3(f2(), e2)) return false;
              } catch (g) {
                return false;
              }
            }
          }
          c = b.child;
          if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
          else {
            if (b === a) break;
            for (; null === b.sibling; ) {
              if (null === b.return || b.return === a) return true;
              b = b.return;
            }
            b.sibling.return = b.return;
            b = b.sibling;
          }
        }
        return true;
      }
      function Ck(a, b) {
        b &= ~rk;
        b &= ~qk;
        a.suspendedLanes |= b;
        a.pingedLanes &= ~b;
        for (a = a.expirationTimes; 0 < b; ) {
          var c = 31 - oc2(b), d = 1 << c;
          a[c] = -1;
          b &= ~d;
        }
      }
      function Ek(a) {
        if (0 !== (K2 & 6)) throw Error(p(327));
        Hk();
        var b = uc2(a, 0);
        if (0 === (b & 1)) return Dk(a, B2()), null;
        var c = Ik(a, b);
        if (0 !== a.tag && 2 === c) {
          var d = xc2(a);
          0 !== d && (b = d, c = Nk(a, d));
        }
        if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B2()), c;
        if (6 === c) throw Error(p(345));
        a.finishedWork = a.current.alternate;
        a.finishedLanes = b;
        Pk(a, tk, uk);
        Dk(a, B2());
        return null;
      }
      function Qk(a, b) {
        var c = K2;
        K2 |= 1;
        try {
          return a(b);
        } finally {
          K2 = c, 0 === K2 && (Gj = B2() + 500, fg && jg());
        }
      }
      function Rk(a) {
        null !== wk && 0 === wk.tag && 0 === (K2 & 6) && Hk();
        var b = K2;
        K2 |= 1;
        var c = ok.transition, d = C;
        try {
          if (ok.transition = null, C = 1, a) return a();
        } finally {
          C = d, ok.transition = c, K2 = b, 0 === (K2 & 6) && jg();
        }
      }
      function Hj() {
        fj = ej.current;
        E3(ej);
      }
      function Kk(a, b) {
        a.finishedWork = null;
        a.finishedLanes = 0;
        var c = a.timeoutHandle;
        -1 !== c && (a.timeoutHandle = -1, Gf(c));
        if (null !== Y) for (c = Y.return; null !== c; ) {
          var d = c;
          wg(d);
          switch (d.tag) {
            case 1:
              d = d.type.childContextTypes;
              null !== d && void 0 !== d && $f();
              break;
            case 3:
              zh();
              E3(Wf);
              E3(H3);
              Eh();
              break;
            case 5:
              Bh(d);
              break;
            case 4:
              zh();
              break;
            case 13:
              E3(L2);
              break;
            case 19:
              E3(L2);
              break;
            case 10:
              ah(d.type._context);
              break;
            case 22:
            case 23:
              Hj();
          }
          c = c.return;
        }
        Q2 = a;
        Y = a = Pg(a.current, null);
        Z2 = fj = b;
        T = 0;
        pk = null;
        rk = qk = rh = 0;
        tk = sk = null;
        if (null !== fh) {
          for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
            c.interleaved = null;
            var e2 = d.next, f2 = c.pending;
            if (null !== f2) {
              var g = f2.next;
              f2.next = e2;
              d.next = g;
            }
            c.pending = d;
          }
          fh = null;
        }
        return a;
      }
      function Mk(a, b) {
        do {
          var c = Y;
          try {
            $g();
            Fh.current = Rh;
            if (Ih) {
              for (var d = M2.memoizedState; null !== d; ) {
                var e2 = d.queue;
                null !== e2 && (e2.pending = null);
                d = d.next;
              }
              Ih = false;
            }
            Hh = 0;
            O2 = N3 = M2 = null;
            Jh = false;
            Kh = 0;
            nk.current = null;
            if (null === c || null === c.return) {
              T = 1;
              pk = b;
              Y = null;
              break;
            }
            a: {
              var f2 = a, g = c.return, h2 = c, k3 = b;
              b = Z2;
              h2.flags |= 32768;
              if (null !== k3 && "object" === typeof k3 && "function" === typeof k3.then) {
                var l2 = k3, m = h2, q2 = m.tag;
                if (0 === (m.mode & 1) && (0 === q2 || 11 === q2 || 15 === q2)) {
                  var r = m.alternate;
                  r ? (m.updateQueue = r.updateQueue, m.memoizedState = r.memoizedState, m.lanes = r.lanes) : (m.updateQueue = null, m.memoizedState = null);
                }
                var y = Ui2(g);
                if (null !== y) {
                  y.flags &= -257;
                  Vi2(y, g, h2, f2, b);
                  y.mode & 1 && Si2(f2, l2, b);
                  b = y;
                  k3 = l2;
                  var n = b.updateQueue;
                  if (null === n) {
                    var t = /* @__PURE__ */ new Set();
                    t.add(k3);
                    b.updateQueue = t;
                  } else n.add(k3);
                  break a;
                } else {
                  if (0 === (b & 1)) {
                    Si2(f2, l2, b);
                    tj();
                    break a;
                  }
                  k3 = Error(p(426));
                }
              } else if (I3 && h2.mode & 1) {
                var J2 = Ui2(g);
                if (null !== J2) {
                  0 === (J2.flags & 65536) && (J2.flags |= 256);
                  Vi2(J2, g, h2, f2, b);
                  Jg(Ji2(k3, h2));
                  break a;
                }
              }
              f2 = k3 = Ji2(k3, h2);
              4 !== T && (T = 2);
              null === sk ? sk = [f2] : sk.push(f2);
              f2 = g;
              do {
                switch (f2.tag) {
                  case 3:
                    f2.flags |= 65536;
                    b &= -b;
                    f2.lanes |= b;
                    var x2 = Ni(f2, k3, b);
                    ph(f2, x2);
                    break a;
                  case 1:
                    h2 = k3;
                    var w2 = f2.type, u = f2.stateNode;
                    if (0 === (f2.flags & 128) && ("function" === typeof w2.getDerivedStateFromError || null !== u && "function" === typeof u.componentDidCatch && (null === Ri2 || !Ri2.has(u)))) {
                      f2.flags |= 65536;
                      b &= -b;
                      f2.lanes |= b;
                      var F2 = Qi2(f2, h2, b);
                      ph(f2, F2);
                      break a;
                    }
                }
                f2 = f2.return;
              } while (null !== f2);
            }
            Sk(c);
          } catch (na2) {
            b = na2;
            Y === c && null !== c && (Y = c = c.return);
            continue;
          }
          break;
        } while (1);
      }
      function Jk() {
        var a = mk.current;
        mk.current = Rh;
        return null === a ? Rh : a;
      }
      function tj() {
        if (0 === T || 3 === T || 2 === T) T = 4;
        null === Q2 || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q2, Z2);
      }
      function Ik(a, b) {
        var c = K2;
        K2 |= 2;
        var d = Jk();
        if (Q2 !== a || Z2 !== b) uk = null, Kk(a, b);
        do
          try {
            Tk();
            break;
          } catch (e2) {
            Mk(a, e2);
          }
        while (1);
        $g();
        K2 = c;
        mk.current = d;
        if (null !== Y) throw Error(p(261));
        Q2 = null;
        Z2 = 0;
        return T;
      }
      function Tk() {
        for (; null !== Y; ) Uk(Y);
      }
      function Lk() {
        for (; null !== Y && !cc2(); ) Uk(Y);
      }
      function Uk(a) {
        var b = Vk(a.alternate, a, fj);
        a.memoizedProps = a.pendingProps;
        null === b ? Sk(a) : Y = b;
        nk.current = null;
      }
      function Sk(a) {
        var b = a;
        do {
          var c = b.alternate;
          a = b.return;
          if (0 === (b.flags & 32768)) {
            if (c = Ej(c, b, fj), null !== c) {
              Y = c;
              return;
            }
          } else {
            c = Ij(c, b);
            if (null !== c) {
              c.flags &= 32767;
              Y = c;
              return;
            }
            if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
            else {
              T = 6;
              Y = null;
              return;
            }
          }
          b = b.sibling;
          if (null !== b) {
            Y = b;
            return;
          }
          Y = b = a;
        } while (null !== b);
        0 === T && (T = 5);
      }
      function Pk(a, b, c) {
        var d = C, e2 = ok.transition;
        try {
          ok.transition = null, C = 1, Wk(a, b, c, d);
        } finally {
          ok.transition = e2, C = d;
        }
        return null;
      }
      function Wk(a, b, c, d) {
        do
          Hk();
        while (null !== wk);
        if (0 !== (K2 & 6)) throw Error(p(327));
        c = a.finishedWork;
        var e2 = a.finishedLanes;
        if (null === c) return null;
        a.finishedWork = null;
        a.finishedLanes = 0;
        if (c === a.current) throw Error(p(177));
        a.callbackNode = null;
        a.callbackPriority = 0;
        var f2 = c.lanes | c.childLanes;
        Bc(a, f2);
        a === Q2 && (Y = Q2 = null, Z2 = 0);
        0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc2, function() {
          Hk();
          return null;
        }));
        f2 = 0 !== (c.flags & 15990);
        if (0 !== (c.subtreeFlags & 15990) || f2) {
          f2 = ok.transition;
          ok.transition = null;
          var g = C;
          C = 1;
          var h2 = K2;
          K2 |= 4;
          nk.current = null;
          Oj(a, c);
          dk(c, a);
          Oe3(Df);
          dd = !!Cf;
          Df = Cf = null;
          a.current = c;
          hk(c, a, e2);
          dc2();
          K2 = h2;
          C = g;
          ok.transition = f2;
        } else a.current = c;
        vk && (vk = false, wk = a, xk = e2);
        f2 = a.pendingLanes;
        0 === f2 && (Ri2 = null);
        mc2(c.stateNode, d);
        Dk(a, B2());
        if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e2 = b[c], d(e2.value, { componentStack: e2.stack, digest: e2.digest });
        if (Oi2) throw Oi2 = false, a = Pi2, Pi2 = null, a;
        0 !== (xk & 1) && 0 !== a.tag && Hk();
        f2 = a.pendingLanes;
        0 !== (f2 & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
        jg();
        return null;
      }
      function Hk() {
        if (null !== wk) {
          var a = Dc2(xk), b = ok.transition, c = C;
          try {
            ok.transition = null;
            C = 16 > a ? 16 : a;
            if (null === wk) var d = false;
            else {
              a = wk;
              wk = null;
              xk = 0;
              if (0 !== (K2 & 6)) throw Error(p(331));
              var e2 = K2;
              K2 |= 4;
              for (V2 = a.current; null !== V2; ) {
                var f2 = V2, g = f2.child;
                if (0 !== (V2.flags & 16)) {
                  var h2 = f2.deletions;
                  if (null !== h2) {
                    for (var k3 = 0; k3 < h2.length; k3++) {
                      var l2 = h2[k3];
                      for (V2 = l2; null !== V2; ) {
                        var m = V2;
                        switch (m.tag) {
                          case 0:
                          case 11:
                          case 15:
                            Pj(8, m, f2);
                        }
                        var q2 = m.child;
                        if (null !== q2) q2.return = m, V2 = q2;
                        else for (; null !== V2; ) {
                          m = V2;
                          var r = m.sibling, y = m.return;
                          Sj(m);
                          if (m === l2) {
                            V2 = null;
                            break;
                          }
                          if (null !== r) {
                            r.return = y;
                            V2 = r;
                            break;
                          }
                          V2 = y;
                        }
                      }
                    }
                    var n = f2.alternate;
                    if (null !== n) {
                      var t = n.child;
                      if (null !== t) {
                        n.child = null;
                        do {
                          var J2 = t.sibling;
                          t.sibling = null;
                          t = J2;
                        } while (null !== t);
                      }
                    }
                    V2 = f2;
                  }
                }
                if (0 !== (f2.subtreeFlags & 2064) && null !== g) g.return = f2, V2 = g;
                else b: for (; null !== V2; ) {
                  f2 = V2;
                  if (0 !== (f2.flags & 2048)) switch (f2.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(9, f2, f2.return);
                  }
                  var x2 = f2.sibling;
                  if (null !== x2) {
                    x2.return = f2.return;
                    V2 = x2;
                    break b;
                  }
                  V2 = f2.return;
                }
              }
              var w2 = a.current;
              for (V2 = w2; null !== V2; ) {
                g = V2;
                var u = g.child;
                if (0 !== (g.subtreeFlags & 2064) && null !== u) u.return = g, V2 = u;
                else b: for (g = w2; null !== V2; ) {
                  h2 = V2;
                  if (0 !== (h2.flags & 2048)) try {
                    switch (h2.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qj(9, h2);
                    }
                  } catch (na2) {
                    W3(h2, h2.return, na2);
                  }
                  if (h2 === g) {
                    V2 = null;
                    break b;
                  }
                  var F2 = h2.sibling;
                  if (null !== F2) {
                    F2.return = h2.return;
                    V2 = F2;
                    break b;
                  }
                  V2 = h2.return;
                }
              }
              K2 = e2;
              jg();
              if (lc2 && "function" === typeof lc2.onPostCommitFiberRoot) try {
                lc2.onPostCommitFiberRoot(kc2, a);
              } catch (na2) {
              }
              d = true;
            }
            return d;
          } finally {
            C = c, ok.transition = b;
          }
        }
        return false;
      }
      function Xk(a, b, c) {
        b = Ji2(c, b);
        b = Ni(a, b, 1);
        a = nh(a, b, 1);
        b = R3();
        null !== a && (Ac2(a, 1, b), Dk(a, b));
      }
      function W3(a, b, c) {
        if (3 === a.tag) Xk(a, a, c);
        else for (; null !== b; ) {
          if (3 === b.tag) {
            Xk(b, a, c);
            break;
          } else if (1 === b.tag) {
            var d = b.stateNode;
            if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri2 || !Ri2.has(d))) {
              a = Ji2(c, a);
              a = Qi2(b, a, 1);
              b = nh(b, a, 1);
              a = R3();
              null !== b && (Ac2(b, 1, a), Dk(b, a));
              break;
            }
          }
          b = b.return;
        }
      }
      function Ti2(a, b, c) {
        var d = a.pingCache;
        null !== d && d.delete(b);
        b = R3();
        a.pingedLanes |= a.suspendedLanes & c;
        Q2 === a && (Z2 & c) === c && (4 === T || 3 === T && (Z2 & 130023424) === Z2 && 500 > B2() - fk ? Kk(a, 0) : rk |= c);
        Dk(a, b);
      }
      function Yk(a, b) {
        0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc2, sc2 <<= 1, 0 === (sc2 & 130023424) && (sc2 = 4194304)));
        var c = R3();
        a = ih(a, b);
        null !== a && (Ac2(a, b, c), Dk(a, c));
      }
      function uj(a) {
        var b = a.memoizedState, c = 0;
        null !== b && (c = b.retryLane);
        Yk(a, c);
      }
      function bk(a, b) {
        var c = 0;
        switch (a.tag) {
          case 13:
            var d = a.stateNode;
            var e2 = a.memoizedState;
            null !== e2 && (c = e2.retryLane);
            break;
          case 19:
            d = a.stateNode;
            break;
          default:
            throw Error(p(314));
        }
        null !== d && d.delete(b);
        Yk(a, c);
      }
      var Vk;
      Vk = function(a, b, c) {
        if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
        else {
          if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
          dh = 0 !== (a.flags & 131072) ? true : false;
        }
        else dh = false, I3 && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
        b.lanes = 0;
        switch (b.tag) {
          case 2:
            var d = b.type;
            ij(a, b);
            a = b.pendingProps;
            var e2 = Yf(b, H3.current);
            ch(b, c);
            e2 = Nh(null, b, d, a, e2, c);
            var f2 = Sh();
            b.flags |= 1;
            "object" === typeof e2 && null !== e2 && "function" === typeof e2.render && void 0 === e2.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f2 = true, cg(b)) : f2 = false, b.memoizedState = null !== e2.state && void 0 !== e2.state ? e2.state : null, kh(b), e2.updater = Ei2, b.stateNode = e2, e2._reactInternals = b, Ii2(b, d, a, c), b = jj(null, b, d, true, f2, c)) : (b.tag = 0, I3 && f2 && vg(b), Xi2(null, b, e2, c), b = b.child);
            return b;
          case 16:
            d = b.elementType;
            a: {
              ij(a, b);
              a = b.pendingProps;
              e2 = d._init;
              d = e2(d._payload);
              b.type = d;
              e2 = b.tag = Zk(d);
              a = Ci2(d, a);
              switch (e2) {
                case 0:
                  b = cj(null, b, d, a, c);
                  break a;
                case 1:
                  b = hj(null, b, d, a, c);
                  break a;
                case 11:
                  b = Yi2(null, b, d, a, c);
                  break a;
                case 14:
                  b = $i2(null, b, d, Ci2(d.type, a), c);
                  break a;
              }
              throw Error(p(
                306,
                d,
                ""
              ));
            }
            return b;
          case 0:
            return d = b.type, e2 = b.pendingProps, e2 = b.elementType === d ? e2 : Ci2(d, e2), cj(a, b, d, e2, c);
          case 1:
            return d = b.type, e2 = b.pendingProps, e2 = b.elementType === d ? e2 : Ci2(d, e2), hj(a, b, d, e2, c);
          case 3:
            a: {
              kj(b);
              if (null === a) throw Error(p(387));
              d = b.pendingProps;
              f2 = b.memoizedState;
              e2 = f2.element;
              lh(a, b);
              qh(b, d, null, c);
              var g = b.memoizedState;
              d = g.element;
              if (f2.isDehydrated) if (f2 = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f2, b.memoizedState = f2, b.flags & 256) {
                e2 = Ji2(Error(p(423)), b);
                b = lj(a, b, d, c, e2);
                break a;
              } else if (d !== e2) {
                e2 = Ji2(Error(p(424)), b);
                b = lj(a, b, d, c, e2);
                break a;
              } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I3 = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
              else {
                Ig();
                if (d === e2) {
                  b = Zi2(a, b, c);
                  break a;
                }
                Xi2(a, b, d, c);
              }
              b = b.child;
            }
            return b;
          case 5:
            return Ah(b), null === a && Eg(b), d = b.type, e2 = b.pendingProps, f2 = null !== a ? a.memoizedProps : null, g = e2.children, Ef(d, e2) ? g = null : null !== f2 && Ef(d, f2) && (b.flags |= 32), gj(a, b), Xi2(a, b, g, c), b.child;
          case 6:
            return null === a && Eg(b), null;
          case 13:
            return oj(a, b, c);
          case 4:
            return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi2(a, b, d, c), b.child;
          case 11:
            return d = b.type, e2 = b.pendingProps, e2 = b.elementType === d ? e2 : Ci2(d, e2), Yi2(a, b, d, e2, c);
          case 7:
            return Xi2(a, b, b.pendingProps, c), b.child;
          case 8:
            return Xi2(a, b, b.pendingProps.children, c), b.child;
          case 12:
            return Xi2(a, b, b.pendingProps.children, c), b.child;
          case 10:
            a: {
              d = b.type._context;
              e2 = b.pendingProps;
              f2 = b.memoizedProps;
              g = e2.value;
              G2(Wg, d._currentValue);
              d._currentValue = g;
              if (null !== f2) if (He3(f2.value, g)) {
                if (f2.children === e2.children && !Wf.current) {
                  b = Zi2(a, b, c);
                  break a;
                }
              } else for (f2 = b.child, null !== f2 && (f2.return = b); null !== f2; ) {
                var h2 = f2.dependencies;
                if (null !== h2) {
                  g = f2.child;
                  for (var k3 = h2.firstContext; null !== k3; ) {
                    if (k3.context === d) {
                      if (1 === f2.tag) {
                        k3 = mh(-1, c & -c);
                        k3.tag = 2;
                        var l2 = f2.updateQueue;
                        if (null !== l2) {
                          l2 = l2.shared;
                          var m = l2.pending;
                          null === m ? k3.next = k3 : (k3.next = m.next, m.next = k3);
                          l2.pending = k3;
                        }
                      }
                      f2.lanes |= c;
                      k3 = f2.alternate;
                      null !== k3 && (k3.lanes |= c);
                      bh(
                        f2.return,
                        c,
                        b
                      );
                      h2.lanes |= c;
                      break;
                    }
                    k3 = k3.next;
                  }
                } else if (10 === f2.tag) g = f2.type === b.type ? null : f2.child;
                else if (18 === f2.tag) {
                  g = f2.return;
                  if (null === g) throw Error(p(341));
                  g.lanes |= c;
                  h2 = g.alternate;
                  null !== h2 && (h2.lanes |= c);
                  bh(g, c, b);
                  g = f2.sibling;
                } else g = f2.child;
                if (null !== g) g.return = f2;
                else for (g = f2; null !== g; ) {
                  if (g === b) {
                    g = null;
                    break;
                  }
                  f2 = g.sibling;
                  if (null !== f2) {
                    f2.return = g.return;
                    g = f2;
                    break;
                  }
                  g = g.return;
                }
                f2 = g;
              }
              Xi2(a, b, e2.children, c);
              b = b.child;
            }
            return b;
          case 9:
            return e2 = b.type, d = b.pendingProps.children, ch(b, c), e2 = eh(e2), d = d(e2), b.flags |= 1, Xi2(a, b, d, c), b.child;
          case 14:
            return d = b.type, e2 = Ci2(d, b.pendingProps), e2 = Ci2(d.type, e2), $i2(a, b, d, e2, c);
          case 15:
            return bj(a, b, b.type, b.pendingProps, c);
          case 17:
            return d = b.type, e2 = b.pendingProps, e2 = b.elementType === d ? e2 : Ci2(d, e2), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi2(b, d, e2), Ii2(b, d, e2, c), jj(null, b, d, true, a, c);
          case 19:
            return xj(a, b, c);
          case 22:
            return dj(a, b, c);
        }
        throw Error(p(156, b.tag));
      };
      function Fk(a, b) {
        return ac(a, b);
      }
      function $k(a, b, c, d) {
        this.tag = a;
        this.key = c;
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
        this.index = 0;
        this.ref = null;
        this.pendingProps = b;
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
        this.mode = d;
        this.subtreeFlags = this.flags = 0;
        this.deletions = null;
        this.childLanes = this.lanes = 0;
        this.alternate = null;
      }
      function Bg(a, b, c, d) {
        return new $k(a, b, c, d);
      }
      function aj(a) {
        a = a.prototype;
        return !(!a || !a.isReactComponent);
      }
      function Zk(a) {
        if ("function" === typeof a) return aj(a) ? 1 : 0;
        if (void 0 !== a && null !== a) {
          a = a.$$typeof;
          if (a === Da2) return 11;
          if (a === Ga2) return 14;
        }
        return 2;
      }
      function Pg(a, b) {
        var c = a.alternate;
        null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
        c.flags = a.flags & 14680064;
        c.childLanes = a.childLanes;
        c.lanes = a.lanes;
        c.child = a.child;
        c.memoizedProps = a.memoizedProps;
        c.memoizedState = a.memoizedState;
        c.updateQueue = a.updateQueue;
        b = a.dependencies;
        c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
        c.sibling = a.sibling;
        c.index = a.index;
        c.ref = a.ref;
        return c;
      }
      function Rg(a, b, c, d, e2, f2) {
        var g = 2;
        d = a;
        if ("function" === typeof a) aj(a) && (g = 1);
        else if ("string" === typeof a) g = 5;
        else a: switch (a) {
          case ya2:
            return Tg(c.children, e2, f2, b);
          case za2:
            g = 8;
            e2 |= 8;
            break;
          case Aa2:
            return a = Bg(12, c, b, e2 | 2), a.elementType = Aa2, a.lanes = f2, a;
          case Ea2:
            return a = Bg(13, c, b, e2), a.elementType = Ea2, a.lanes = f2, a;
          case Fa2:
            return a = Bg(19, c, b, e2), a.elementType = Fa2, a.lanes = f2, a;
          case Ia2:
            return pj(c, e2, f2, b);
          default:
            if ("object" === typeof a && null !== a) switch (a.$$typeof) {
              case Ba2:
                g = 10;
                break a;
              case Ca2:
                g = 9;
                break a;
              case Da2:
                g = 11;
                break a;
              case Ga2:
                g = 14;
                break a;
              case Ha2:
                g = 16;
                d = null;
                break a;
            }
            throw Error(p(130, null == a ? a : typeof a, ""));
        }
        b = Bg(g, c, b, e2);
        b.elementType = a;
        b.type = d;
        b.lanes = f2;
        return b;
      }
      function Tg(a, b, c, d) {
        a = Bg(7, a, d, b);
        a.lanes = c;
        return a;
      }
      function pj(a, b, c, d) {
        a = Bg(22, a, d, b);
        a.elementType = Ia2;
        a.lanes = c;
        a.stateNode = { isHidden: false };
        return a;
      }
      function Qg(a, b, c) {
        a = Bg(6, a, null, b);
        a.lanes = c;
        return a;
      }
      function Sg(a, b, c) {
        b = Bg(4, null !== a.children ? a.children : [], a.key, b);
        b.lanes = c;
        b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
        return b;
      }
      function al2(a, b, c, d, e2) {
        this.tag = b;
        this.containerInfo = a;
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
        this.timeoutHandle = -1;
        this.callbackNode = this.pendingContext = this.context = null;
        this.callbackPriority = 0;
        this.eventTimes = zc(0);
        this.expirationTimes = zc(-1);
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
        this.entanglements = zc(0);
        this.identifierPrefix = d;
        this.onRecoverableError = e2;
        this.mutableSourceEagerHydrationData = null;
      }
      function bl2(a, b, c, d, e2, f2, g, h2, k3) {
        a = new al2(a, b, c, h2, k3);
        1 === b ? (b = 1, true === f2 && (b |= 8)) : b = 0;
        f2 = Bg(3, null, null, b);
        a.current = f2;
        f2.stateNode = a;
        f2.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
        kh(f2);
        return a;
      }
      function cl2(a, b, c) {
        var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
        return { $$typeof: wa2, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
      }
      function dl2(a) {
        if (!a) return Vf;
        a = a._reactInternals;
        a: {
          if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
          var b = a;
          do {
            switch (b.tag) {
              case 3:
                b = b.stateNode.context;
                break a;
              case 1:
                if (Zf(b.type)) {
                  b = b.stateNode.__reactInternalMemoizedMergedChildContext;
                  break a;
                }
            }
            b = b.return;
          } while (null !== b);
          throw Error(p(171));
        }
        if (1 === a.tag) {
          var c = a.type;
          if (Zf(c)) return bg(a, c, b);
        }
        return b;
      }
      function el2(a, b, c, d, e2, f2, g, h2, k3) {
        a = bl2(c, d, true, a, e2, f2, g, h2, k3);
        a.context = dl2(null);
        c = a.current;
        d = R3();
        e2 = yi(c);
        f2 = mh(d, e2);
        f2.callback = void 0 !== b && null !== b ? b : null;
        nh(c, f2, e2);
        a.current.lanes = e2;
        Ac2(a, e2, d);
        Dk(a, d);
        return a;
      }
      function fl2(a, b, c, d) {
        var e2 = b.current, f2 = R3(), g = yi(e2);
        c = dl2(c);
        null === b.context ? b.context = c : b.pendingContext = c;
        b = mh(f2, g);
        b.payload = { element: a };
        d = void 0 === d ? null : d;
        null !== d && (b.callback = d);
        a = nh(e2, b, g);
        null !== a && (gi2(a, e2, g, f2), oh(a, e2, g));
        return g;
      }
      function gl2(a) {
        a = a.current;
        if (!a.child) return null;
        switch (a.child.tag) {
          case 5:
            return a.child.stateNode;
          default:
            return a.child.stateNode;
        }
      }
      function hl2(a, b) {
        a = a.memoizedState;
        if (null !== a && null !== a.dehydrated) {
          var c = a.retryLane;
          a.retryLane = 0 !== c && c < b ? c : b;
        }
      }
      function il2(a, b) {
        hl2(a, b);
        (a = a.alternate) && hl2(a, b);
      }
      function jl2() {
        return null;
      }
      var kl2 = "function" === typeof reportError ? reportError : function(a) {
        console.error(a);
      };
      function ll2(a) {
        this._internalRoot = a;
      }
      ml2.prototype.render = ll2.prototype.render = function(a) {
        var b = this._internalRoot;
        if (null === b) throw Error(p(409));
        fl2(a, b, null, null);
      };
      ml2.prototype.unmount = ll2.prototype.unmount = function() {
        var a = this._internalRoot;
        if (null !== a) {
          this._internalRoot = null;
          var b = a.containerInfo;
          Rk(function() {
            fl2(null, a, null, null);
          });
          b[uf] = null;
        }
      };
      function ml2(a) {
        this._internalRoot = a;
      }
      ml2.prototype.unstable_scheduleHydration = function(a) {
        if (a) {
          var b = Hc2();
          a = { blockedOn: null, target: a, priority: b };
          for (var c = 0; c < Qc2.length && 0 !== b && b < Qc2[c].priority; c++) ;
          Qc2.splice(c, 0, a);
          0 === c && Vc2(a);
        }
      };
      function nl2(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
      }
      function ol2(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
      }
      function pl2() {
      }
      function ql2(a, b, c, d, e2) {
        if (e2) {
          if ("function" === typeof d) {
            var f2 = d;
            d = function() {
              var a2 = gl2(g);
              f2.call(a2);
            };
          }
          var g = el2(b, d, a, 0, null, false, false, "", pl2);
          a._reactRootContainer = g;
          a[uf] = g.current;
          sf(8 === a.nodeType ? a.parentNode : a);
          Rk();
          return g;
        }
        for (; e2 = a.lastChild; ) a.removeChild(e2);
        if ("function" === typeof d) {
          var h2 = d;
          d = function() {
            var a2 = gl2(k3);
            h2.call(a2);
          };
        }
        var k3 = bl2(a, 0, false, null, null, false, false, "", pl2);
        a._reactRootContainer = k3;
        a[uf] = k3.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        Rk(function() {
          fl2(b, k3, c, d);
        });
        return k3;
      }
      function rl2(a, b, c, d, e2) {
        var f2 = c._reactRootContainer;
        if (f2) {
          var g = f2;
          if ("function" === typeof e2) {
            var h2 = e2;
            e2 = function() {
              var a2 = gl2(g);
              h2.call(a2);
            };
          }
          fl2(b, g, a, e2);
        } else g = ql2(c, b, a, e2, d);
        return gl2(g);
      }
      Ec2 = function(a) {
        switch (a.tag) {
          case 3:
            var b = a.stateNode;
            if (b.current.memoizedState.isDehydrated) {
              var c = tc2(b.pendingLanes);
              0 !== c && (Cc2(b, c | 1), Dk(b, B2()), 0 === (K2 & 6) && (Gj = B2() + 500, jg()));
            }
            break;
          case 13:
            Rk(function() {
              var b2 = ih(a, 1);
              if (null !== b2) {
                var c2 = R3();
                gi2(b2, a, 1, c2);
              }
            }), il2(a, 1);
        }
      };
      Fc2 = function(a) {
        if (13 === a.tag) {
          var b = ih(a, 134217728);
          if (null !== b) {
            var c = R3();
            gi2(b, a, 134217728, c);
          }
          il2(a, 134217728);
        }
      };
      Gc = function(a) {
        if (13 === a.tag) {
          var b = yi(a), c = ih(a, b);
          if (null !== c) {
            var d = R3();
            gi2(c, a, b, d);
          }
          il2(a, b);
        }
      };
      Hc2 = function() {
        return C;
      };
      Ic2 = function(a, b) {
        var c = C;
        try {
          return C = a, b();
        } finally {
          C = c;
        }
      };
      yb = function(a, b, c) {
        switch (b) {
          case "input":
            bb(a, c);
            b = c.name;
            if ("radio" === c.type && null != b) {
              for (c = a; c.parentNode; ) c = c.parentNode;
              c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
              for (b = 0; b < c.length; b++) {
                var d = c[b];
                if (d !== a && d.form === a.form) {
                  var e2 = Db(d);
                  if (!e2) throw Error(p(90));
                  Wa2(d);
                  bb(d, e2);
                }
              }
            }
            break;
          case "textarea":
            ib(a, c);
            break;
          case "select":
            b = c.value, null != b && fb(a, !!c.multiple, b, false);
        }
      };
      Gb = Qk;
      Hb = Rk;
      var sl2 = { usingClientEntryPoint: false, Events: [Cb, ue3, Db, Eb, Fb, Qk] };
      var tl2 = { findFiberByHostInstance: Wc2, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
      var ul2 = { bundleType: tl2.bundleType, version: tl2.version, rendererPackageName: tl2.rendererPackageName, rendererConfig: tl2.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua2.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
        a = Zb(a);
        return null === a ? null : a.stateNode;
      }, findFiberByHostInstance: tl2.findFiberByHostInstance || jl2, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
      if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        vl2 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vl2.isDisabled && vl2.supportsFiber) try {
          kc2 = vl2.inject(ul2), lc2 = vl2;
        } catch (a) {
        }
      }
      var vl2;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl2;
      exports.createPortal = function(a, b) {
        var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!nl2(b)) throw Error(p(200));
        return cl2(a, b, null, c);
      };
      exports.createRoot = function(a, b) {
        if (!nl2(a)) throw Error(p(299));
        var c = false, d = "", e2 = kl2;
        null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e2 = b.onRecoverableError));
        b = bl2(a, 1, false, null, null, c, false, d, e2);
        a[uf] = b.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        return new ll2(b);
      };
      exports.findDOMNode = function(a) {
        if (null == a) return null;
        if (1 === a.nodeType) return a;
        var b = a._reactInternals;
        if (void 0 === b) {
          if ("function" === typeof a.render) throw Error(p(188));
          a = Object.keys(a).join(",");
          throw Error(p(268, a));
        }
        a = Zb(b);
        a = null === a ? null : a.stateNode;
        return a;
      };
      exports.flushSync = function(a) {
        return Rk(a);
      };
      exports.hydrate = function(a, b, c) {
        if (!ol2(b)) throw Error(p(200));
        return rl2(null, a, b, true, c);
      };
      exports.hydrateRoot = function(a, b, c) {
        if (!nl2(a)) throw Error(p(405));
        var d = null != c && c.hydratedSources || null, e2 = false, f2 = "", g = kl2;
        null !== c && void 0 !== c && (true === c.unstable_strictMode && (e2 = true), void 0 !== c.identifierPrefix && (f2 = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
        b = el2(b, null, a, 1, null != c ? c : null, e2, false, f2, g);
        a[uf] = b.current;
        sf(a);
        if (d) for (a = 0; a < d.length; a++) c = d[a], e2 = c._getVersion, e2 = e2(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e2] : b.mutableSourceEagerHydrationData.push(
          c,
          e2
        );
        return new ml2(b);
      };
      exports.render = function(a, b, c) {
        if (!ol2(b)) throw Error(p(200));
        return rl2(null, a, b, false, c);
      };
      exports.unmountComponentAtNode = function(a) {
        if (!ol2(a)) throw Error(p(40));
        return a._reactRootContainer ? (Rk(function() {
          rl2(null, null, a, false, function() {
            a._reactRootContainer = null;
            a[uf] = null;
          });
        }), true) : false;
      };
      exports.unstable_batchedUpdates = Qk;
      exports.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
        if (!ol2(c)) throw Error(p(200));
        if (null == a || void 0 === a._reactInternals) throw Error(p(38));
        return rl2(a, b, c, false, d);
      };
      exports.version = "18.3.1-next-f1338f8080-20240426";
    }
  });

  // ../../opt/files/node_modules/react-dom/index.js
  var require_react_dom = __commonJS({
    "../../opt/files/node_modules/react-dom/index.js"(exports, module) {
      "use strict";
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/react-dom/client.js
  var require_client = __commonJS({
    "../../opt/files/node_modules/react-dom/client.js"(exports) {
      "use strict";
      var m = require_react_dom();
      if (true) {
        exports.createRoot = m.createRoot;
        exports.hydrateRoot = m.hydrateRoot;
      } else {
        i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        exports.createRoot = function(c, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.createRoot(c, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
        exports.hydrateRoot = function(c, h2, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.hydrateRoot(c, h2, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
      }
      var i;
    }
  });

  // ../../opt/files/node_modules/react/cjs/react-jsx-runtime.production.min.js
  var require_react_jsx_runtime_production_min = __commonJS({
    "../../opt/files/node_modules/react/cjs/react-jsx-runtime.production.min.js"(exports) {
      "use strict";
      var f2 = require_react();
      var k3 = /* @__PURE__ */ Symbol.for("react.element");
      var l2 = /* @__PURE__ */ Symbol.for("react.fragment");
      var m = Object.prototype.hasOwnProperty;
      var n = f2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner;
      var p = { key: true, ref: true, __self: true, __source: true };
      function q2(c, a, g) {
        var b, d = {}, e2 = null, h2 = null;
        void 0 !== g && (e2 = "" + g);
        void 0 !== a.key && (e2 = "" + a.key);
        void 0 !== a.ref && (h2 = a.ref);
        for (b in a) m.call(a, b) && !p.hasOwnProperty(b) && (d[b] = a[b]);
        if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
        return { $$typeof: k3, type: c, key: e2, ref: h2, props: d, _owner: n.current };
      }
      exports.Fragment = l2;
      exports.jsx = q2;
      exports.jsxs = q2;
    }
  });

  // ../../opt/files/node_modules/react/jsx-runtime.js
  var require_jsx_runtime = __commonJS({
    "../../opt/files/node_modules/react/jsx-runtime.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_jsx_runtime_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // src/main.tsx
  var import_client = __toESM(require_client());

  // ../../opt/files/kit/index.tsx
  var import_react29 = __toESM(require_react());

  // ../../opt/files/kit/components.mjs
  var x = __toESM(require_react(), 1);
  var nt = __toESM(require_react(), 1);
  var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
  var import_react = __toESM(require_react(), 1);
  var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
  var import_react2 = __toESM(require_react(), 1);
  var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
  function te(e2) {
    var t, r, o = "";
    if (typeof e2 == "string" || typeof e2 == "number") o += e2;
    else if (typeof e2 == "object") if (Array.isArray(e2)) {
      var s = e2.length;
      for (t = 0; t < s; t++) e2[t] && (r = te(e2[t])) && (o && (o += " "), o += r);
    } else for (r in e2) e2[r] && (o && (o += " "), o += r);
    return o;
  }
  function O() {
    for (var e2, t, r = 0, o = "", s = arguments.length; r < s; r++) (e2 = arguments[r]) && (t = te(e2)) && (o && (o += " "), o += t);
    return o;
  }
  var Re = (e2) => {
    let t = Ae(e2), { conflictingClassGroups: r, conflictingClassGroupModifiers: o } = e2;
    return { getClassGroupId: (a) => {
      let i = a.split("-");
      return i[0] === "" && i.length !== 1 && i.shift(), ie(i, t) || ze(a);
    }, getConflictingClassGroupIds: (a, i) => {
      let d = r[a] || [];
      return i && o[a] ? [...d, ...o[a]] : d;
    } };
  };
  var ie = (e2, t) => {
    if (e2.length === 0) return t.classGroupId;
    let r = e2[0], o = t.nextPart.get(r), s = o ? ie(e2.slice(1), o) : void 0;
    if (s) return s;
    if (t.validators.length === 0) return;
    let n = e2.join("-");
    return t.validators.find(({ validator: a }) => a(n))?.classGroupId;
  };
  var re = /^\[(.+)\]$/;
  var ze = (e2) => {
    if (re.test(e2)) {
      let t = re.exec(e2)[1], r = t?.substring(0, t.indexOf(":"));
      if (r) return "arbitrary.." + r;
    }
  };
  var Ae = (e2) => {
    let { theme: t, prefix: r } = e2, o = { nextPart: /* @__PURE__ */ new Map(), validators: [] };
    return Me(Object.entries(e2.classGroups), r).forEach(([n, a]) => {
      X(a, o, n, t);
    }), o;
  };
  var X = (e2, t, r, o) => {
    e2.forEach((s) => {
      if (typeof s == "string") {
        let n = s === "" ? t : oe(t, s);
        n.classGroupId = r;
        return;
      }
      if (typeof s == "function") {
        if (Pe(s)) {
          X(s(o), t, r, o);
          return;
        }
        t.validators.push({ validator: s, classGroupId: r });
        return;
      }
      Object.entries(s).forEach(([n, a]) => {
        X(a, oe(t, n), r, o);
      });
    });
  };
  var oe = (e2, t) => {
    let r = e2;
    return t.split("-").forEach((o) => {
      r.nextPart.has(o) || r.nextPart.set(o, { nextPart: /* @__PURE__ */ new Map(), validators: [] }), r = r.nextPart.get(o);
    }), r;
  };
  var Pe = (e2) => e2.isThemeGetter;
  var Me = (e2, t) => t ? e2.map(([r, o]) => {
    let s = o.map((n) => typeof n == "string" ? t + n : typeof n == "object" ? Object.fromEntries(Object.entries(n).map(([a, i]) => [t + a, i])) : n);
    return [r, s];
  }) : e2;
  var Te = (e2) => {
    if (e2 < 1) return { get: () => {
    }, set: () => {
    } };
    let t = 0, r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = (n, a) => {
      r.set(n, a), t++, t > e2 && (t = 0, o = r, r = /* @__PURE__ */ new Map());
    };
    return { get(n) {
      let a = r.get(n);
      if (a !== void 0) return a;
      if ((a = o.get(n)) !== void 0) return s(n, a), a;
    }, set(n, a) {
      r.has(n) ? r.set(n, a) : s(n, a);
    } };
  };
  var _e = (e2) => {
    let { separator: t, experimentalParseClassName: r } = e2, o = t.length === 1, s = t[0], n = t.length, a = (i) => {
      let d = [], c = 0, u = 0, m;
      for (let p = 0; p < i.length; p++) {
        let y = i[p];
        if (c === 0) {
          if (y === s && (o || i.slice(p, p + n) === t)) {
            d.push(i.slice(u, p)), u = p + n;
            continue;
          }
          if (y === "/") {
            m = p;
            continue;
          }
        }
        y === "[" ? c++ : y === "]" && c--;
      }
      let h2 = d.length === 0 ? i : i.substring(u), S = h2.startsWith("!"), v = S ? h2.substring(1) : h2, g = m && m > u ? m - u : void 0;
      return { modifiers: d, hasImportantModifier: S, baseClassName: v, maybePostfixModifierPosition: g };
    };
    return r ? (i) => r({ className: i, parseClassName: a }) : a;
  };
  var Ne = (e2) => {
    if (e2.length <= 1) return e2;
    let t = [], r = [];
    return e2.forEach((o) => {
      o[0] === "[" ? (t.push(...r.sort(), o), r = []) : r.push(o);
    }), t.push(...r.sort()), t;
  };
  var Be = (e2) => ({ cache: Te(e2.cacheSize), parseClassName: _e(e2), ...Re(e2) });
  var Ie = /\s+/;
  var Ee = (e2, t) => {
    let { parseClassName: r, getClassGroupId: o, getConflictingClassGroupIds: s } = t, n = [], a = e2.trim().split(Ie), i = "";
    for (let d = a.length - 1; d >= 0; d -= 1) {
      let c = a[d], { modifiers: u, hasImportantModifier: m, baseClassName: h2, maybePostfixModifierPosition: S } = r(c), v = !!S, g = o(v ? h2.substring(0, S) : h2);
      if (!g) {
        if (!v) {
          i = c + (i.length > 0 ? " " + i : i);
          continue;
        }
        if (g = o(h2), !g) {
          i = c + (i.length > 0 ? " " + i : i);
          continue;
        }
        v = false;
      }
      let p = Ne(u).join(":"), y = m ? p + "!" : p, w2 = y + g;
      if (n.includes(w2)) continue;
      n.push(w2);
      let T = s(g, v);
      for (let A2 = 0; A2 < T.length; ++A2) {
        let V2 = T[A2];
        n.push(y + V2);
      }
      i = c + (i.length > 0 ? " " + i : i);
    }
    return i;
  };
  function Le() {
    let e2 = 0, t, r, o = "";
    for (; e2 < arguments.length; ) (t = arguments[e2++]) && (r = ae(t)) && (o && (o += " "), o += r);
    return o;
  }
  var ae = (e2) => {
    if (typeof e2 == "string") return e2;
    let t, r = "";
    for (let o = 0; o < e2.length; o++) e2[o] && (t = ae(e2[o])) && (r && (r += " "), r += t);
    return r;
  };
  function ne(e2, ...t) {
    let r, o, s, n = a;
    function a(d) {
      let c = t.reduce((u, m) => m(u), e2());
      return r = Be(c), o = r.cache.get, s = r.cache.set, n = i, i(d);
    }
    function i(d) {
      let c = o(d);
      if (c) return c;
      let u = Ee(d, r);
      return s(d, u), u;
    }
    return function() {
      return n(Le.apply(null, arguments));
    };
  }
  var f = (e2) => {
    let t = (r) => r[e2] || [];
    return t.isThemeGetter = true, t;
  };
  var le = /^\[(?:([a-z-]+):)?(.+)\]$/i;
  var Ve = /^\d+\/\d+$/;
  var Ge = /* @__PURE__ */ new Set(["px", "full", "screen"]);
  var je = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/;
  var Oe = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/;
  var We = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/;
  var He = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
  var $e = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
  var k = (e2) => P(e2) || Ge.has(e2) || Ve.test(e2);
  var R = (e2) => M(e2, "length", Ye);
  var P = (e2) => !!e2 && !Number.isNaN(Number(e2));
  var U = (e2) => M(e2, "number", P);
  var N = (e2) => !!e2 && Number.isInteger(Number(e2));
  var De = (e2) => e2.endsWith("%") && P(e2.slice(0, -1));
  var l = (e2) => le.test(e2);
  var z = (e2) => je.test(e2);
  var Fe = /* @__PURE__ */ new Set(["length", "size", "percentage"]);
  var Ue = (e2) => M(e2, Fe, ce);
  var Xe = (e2) => M(e2, "position", ce);
  var Ke = /* @__PURE__ */ new Set(["image", "url"]);
  var Ze = (e2) => M(e2, Ke, Qe);
  var qe = (e2) => M(e2, "", Je);
  var B = () => true;
  var M = (e2, t, r) => {
    let o = le.exec(e2);
    return o ? o[1] ? typeof t == "string" ? o[1] === t : t.has(o[1]) : r(o[2]) : false;
  };
  var Ye = (e2) => Oe.test(e2) && !We.test(e2);
  var ce = () => false;
  var Je = (e2) => He.test(e2);
  var Qe = (e2) => $e.test(e2);
  var se = () => {
    let e2 = f("colors"), t = f("spacing"), r = f("blur"), o = f("brightness"), s = f("borderColor"), n = f("borderRadius"), a = f("borderSpacing"), i = f("borderWidth"), d = f("contrast"), c = f("grayscale"), u = f("hueRotate"), m = f("invert"), h2 = f("gap"), S = f("gradientColorStops"), v = f("gradientColorStopPositions"), g = f("inset"), p = f("margin"), y = f("opacity"), w2 = f("padding"), T = f("saturate"), A2 = f("scale"), V2 = f("sepia"), K2 = f("skew"), Z2 = f("space"), q2 = f("translate"), H3 = () => ["auto", "contain", "none"], $ = () => ["auto", "hidden", "clip", "visible", "scroll"], D2 = () => ["auto", l, t], b = () => [l, t], Y = () => ["", k, R], G2 = () => ["auto", P, l], J2 = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], j = () => ["solid", "dashed", "dotted", "double", "none"], Q2 = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], F2 = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], _2 = () => ["", "0", l], ee2 = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], C = () => [P, l];
    return { cacheSize: 500, separator: ":", theme: { colors: [B], spacing: [k, R], blur: ["none", "", z, l], brightness: C(), borderColor: [e2], borderRadius: ["none", "", "full", z, l], borderSpacing: b(), borderWidth: Y(), contrast: C(), grayscale: _2(), hueRotate: C(), invert: _2(), gap: b(), gradientColorStops: [e2], gradientColorStopPositions: [De, R], inset: D2(), margin: D2(), opacity: C(), padding: b(), saturate: C(), scale: C(), sepia: _2(), skew: C(), space: b(), translate: b() }, classGroups: { aspect: [{ aspect: ["auto", "square", "video", l] }], container: ["container"], columns: [{ columns: [z] }], "break-after": [{ "break-after": ee2() }], "break-before": [{ "break-before": ee2() }], "break-inside": [{ "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] }], "box-decoration": [{ "box-decoration": ["slice", "clone"] }], box: [{ box: ["border", "content"] }], display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"], float: [{ float: ["right", "left", "none", "start", "end"] }], clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }], isolation: ["isolate", "isolation-auto"], "object-fit": [{ object: ["contain", "cover", "fill", "none", "scale-down"] }], "object-position": [{ object: [...J2(), l] }], overflow: [{ overflow: $() }], "overflow-x": [{ "overflow-x": $() }], "overflow-y": [{ "overflow-y": $() }], overscroll: [{ overscroll: H3() }], "overscroll-x": [{ "overscroll-x": H3() }], "overscroll-y": [{ "overscroll-y": H3() }], position: ["static", "fixed", "absolute", "relative", "sticky"], inset: [{ inset: [g] }], "inset-x": [{ "inset-x": [g] }], "inset-y": [{ "inset-y": [g] }], start: [{ start: [g] }], end: [{ end: [g] }], top: [{ top: [g] }], right: [{ right: [g] }], bottom: [{ bottom: [g] }], left: [{ left: [g] }], visibility: ["visible", "invisible", "collapse"], z: [{ z: ["auto", N, l] }], basis: [{ basis: D2() }], "flex-direction": [{ flex: ["row", "row-reverse", "col", "col-reverse"] }], "flex-wrap": [{ flex: ["wrap", "wrap-reverse", "nowrap"] }], flex: [{ flex: ["1", "auto", "initial", "none", l] }], grow: [{ grow: _2() }], shrink: [{ shrink: _2() }], order: [{ order: ["first", "last", "none", N, l] }], "grid-cols": [{ "grid-cols": [B] }], "col-start-end": [{ col: ["auto", { span: ["full", N, l] }, l] }], "col-start": [{ "col-start": G2() }], "col-end": [{ "col-end": G2() }], "grid-rows": [{ "grid-rows": [B] }], "row-start-end": [{ row: ["auto", { span: [N, l] }, l] }], "row-start": [{ "row-start": G2() }], "row-end": [{ "row-end": G2() }], "grid-flow": [{ "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] }], "auto-cols": [{ "auto-cols": ["auto", "min", "max", "fr", l] }], "auto-rows": [{ "auto-rows": ["auto", "min", "max", "fr", l] }], gap: [{ gap: [h2] }], "gap-x": [{ "gap-x": [h2] }], "gap-y": [{ "gap-y": [h2] }], "justify-content": [{ justify: ["normal", ...F2()] }], "justify-items": [{ "justify-items": ["start", "end", "center", "stretch"] }], "justify-self": [{ "justify-self": ["auto", "start", "end", "center", "stretch"] }], "align-content": [{ content: ["normal", ...F2(), "baseline"] }], "align-items": [{ items: ["start", "end", "center", "baseline", "stretch"] }], "align-self": [{ self: ["auto", "start", "end", "center", "stretch", "baseline"] }], "place-content": [{ "place-content": [...F2(), "baseline"] }], "place-items": [{ "place-items": ["start", "end", "center", "baseline", "stretch"] }], "place-self": [{ "place-self": ["auto", "start", "end", "center", "stretch"] }], p: [{ p: [w2] }], px: [{ px: [w2] }], py: [{ py: [w2] }], ps: [{ ps: [w2] }], pe: [{ pe: [w2] }], pt: [{ pt: [w2] }], pr: [{ pr: [w2] }], pb: [{ pb: [w2] }], pl: [{ pl: [w2] }], m: [{ m: [p] }], mx: [{ mx: [p] }], my: [{ my: [p] }], ms: [{ ms: [p] }], me: [{ me: [p] }], mt: [{ mt: [p] }], mr: [{ mr: [p] }], mb: [{ mb: [p] }], ml: [{ ml: [p] }], "space-x": [{ "space-x": [Z2] }], "space-x-reverse": ["space-x-reverse"], "space-y": [{ "space-y": [Z2] }], "space-y-reverse": ["space-y-reverse"], w: [{ w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", l, t] }], "min-w": [{ "min-w": [l, t, "min", "max", "fit"] }], "max-w": [{ "max-w": [l, t, "none", "full", "min", "max", "fit", "prose", { screen: [z] }, z] }], h: [{ h: [l, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"] }], "min-h": [{ "min-h": [l, t, "min", "max", "fit", "svh", "lvh", "dvh"] }], "max-h": [{ "max-h": [l, t, "min", "max", "fit", "svh", "lvh", "dvh"] }], size: [{ size: [l, t, "auto", "min", "max", "fit"] }], "font-size": [{ text: ["base", z, R] }], "font-smoothing": ["antialiased", "subpixel-antialiased"], "font-style": ["italic", "not-italic"], "font-weight": [{ font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", U] }], "font-family": [{ font: [B] }], "fvn-normal": ["normal-nums"], "fvn-ordinal": ["ordinal"], "fvn-slashed-zero": ["slashed-zero"], "fvn-figure": ["lining-nums", "oldstyle-nums"], "fvn-spacing": ["proportional-nums", "tabular-nums"], "fvn-fraction": ["diagonal-fractions", "stacked-fractions"], tracking: [{ tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", l] }], "line-clamp": [{ "line-clamp": ["none", P, U] }], leading: [{ leading: ["none", "tight", "snug", "normal", "relaxed", "loose", k, l] }], "list-image": [{ "list-image": ["none", l] }], "list-style-type": [{ list: ["none", "disc", "decimal", l] }], "list-style-position": [{ list: ["inside", "outside"] }], "placeholder-color": [{ placeholder: [e2] }], "placeholder-opacity": [{ "placeholder-opacity": [y] }], "text-alignment": [{ text: ["left", "center", "right", "justify", "start", "end"] }], "text-color": [{ text: [e2] }], "text-opacity": [{ "text-opacity": [y] }], "text-decoration": ["underline", "overline", "line-through", "no-underline"], "text-decoration-style": [{ decoration: [...j(), "wavy"] }], "text-decoration-thickness": [{ decoration: ["auto", "from-font", k, R] }], "underline-offset": [{ "underline-offset": ["auto", k, l] }], "text-decoration-color": [{ decoration: [e2] }], "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"], "text-overflow": ["truncate", "text-ellipsis", "text-clip"], "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }], indent: [{ indent: b() }], "vertical-align": [{ align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", l] }], whitespace: [{ whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"] }], break: [{ break: ["normal", "words", "all", "keep"] }], hyphens: [{ hyphens: ["none", "manual", "auto"] }], content: [{ content: ["none", l] }], "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }], "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }], "bg-opacity": [{ "bg-opacity": [y] }], "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }], "bg-position": [{ bg: [...J2(), Xe] }], "bg-repeat": [{ bg: ["no-repeat", { repeat: ["", "x", "y", "round", "space"] }] }], "bg-size": [{ bg: ["auto", "cover", "contain", Ue] }], "bg-image": [{ bg: ["none", { "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"] }, Ze] }], "bg-color": [{ bg: [e2] }], "gradient-from-pos": [{ from: [v] }], "gradient-via-pos": [{ via: [v] }], "gradient-to-pos": [{ to: [v] }], "gradient-from": [{ from: [S] }], "gradient-via": [{ via: [S] }], "gradient-to": [{ to: [S] }], rounded: [{ rounded: [n] }], "rounded-s": [{ "rounded-s": [n] }], "rounded-e": [{ "rounded-e": [n] }], "rounded-t": [{ "rounded-t": [n] }], "rounded-r": [{ "rounded-r": [n] }], "rounded-b": [{ "rounded-b": [n] }], "rounded-l": [{ "rounded-l": [n] }], "rounded-ss": [{ "rounded-ss": [n] }], "rounded-se": [{ "rounded-se": [n] }], "rounded-ee": [{ "rounded-ee": [n] }], "rounded-es": [{ "rounded-es": [n] }], "rounded-tl": [{ "rounded-tl": [n] }], "rounded-tr": [{ "rounded-tr": [n] }], "rounded-br": [{ "rounded-br": [n] }], "rounded-bl": [{ "rounded-bl": [n] }], "border-w": [{ border: [i] }], "border-w-x": [{ "border-x": [i] }], "border-w-y": [{ "border-y": [i] }], "border-w-s": [{ "border-s": [i] }], "border-w-e": [{ "border-e": [i] }], "border-w-t": [{ "border-t": [i] }], "border-w-r": [{ "border-r": [i] }], "border-w-b": [{ "border-b": [i] }], "border-w-l": [{ "border-l": [i] }], "border-opacity": [{ "border-opacity": [y] }], "border-style": [{ border: [...j(), "hidden"] }], "divide-x": [{ "divide-x": [i] }], "divide-x-reverse": ["divide-x-reverse"], "divide-y": [{ "divide-y": [i] }], "divide-y-reverse": ["divide-y-reverse"], "divide-opacity": [{ "divide-opacity": [y] }], "divide-style": [{ divide: j() }], "border-color": [{ border: [s] }], "border-color-x": [{ "border-x": [s] }], "border-color-y": [{ "border-y": [s] }], "border-color-s": [{ "border-s": [s] }], "border-color-e": [{ "border-e": [s] }], "border-color-t": [{ "border-t": [s] }], "border-color-r": [{ "border-r": [s] }], "border-color-b": [{ "border-b": [s] }], "border-color-l": [{ "border-l": [s] }], "divide-color": [{ divide: [s] }], "outline-style": [{ outline: ["", ...j()] }], "outline-offset": [{ "outline-offset": [k, l] }], "outline-w": [{ outline: [k, R] }], "outline-color": [{ outline: [e2] }], "ring-w": [{ ring: Y() }], "ring-w-inset": ["ring-inset"], "ring-color": [{ ring: [e2] }], "ring-opacity": [{ "ring-opacity": [y] }], "ring-offset-w": [{ "ring-offset": [k, R] }], "ring-offset-color": [{ "ring-offset": [e2] }], shadow: [{ shadow: ["", "inner", "none", z, qe] }], "shadow-color": [{ shadow: [B] }], opacity: [{ opacity: [y] }], "mix-blend": [{ "mix-blend": [...Q2(), "plus-lighter", "plus-darker"] }], "bg-blend": [{ "bg-blend": Q2() }], filter: [{ filter: ["", "none"] }], blur: [{ blur: [r] }], brightness: [{ brightness: [o] }], contrast: [{ contrast: [d] }], "drop-shadow": [{ "drop-shadow": ["", "none", z, l] }], grayscale: [{ grayscale: [c] }], "hue-rotate": [{ "hue-rotate": [u] }], invert: [{ invert: [m] }], saturate: [{ saturate: [T] }], sepia: [{ sepia: [V2] }], "backdrop-filter": [{ "backdrop-filter": ["", "none"] }], "backdrop-blur": [{ "backdrop-blur": [r] }], "backdrop-brightness": [{ "backdrop-brightness": [o] }], "backdrop-contrast": [{ "backdrop-contrast": [d] }], "backdrop-grayscale": [{ "backdrop-grayscale": [c] }], "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [u] }], "backdrop-invert": [{ "backdrop-invert": [m] }], "backdrop-opacity": [{ "backdrop-opacity": [y] }], "backdrop-saturate": [{ "backdrop-saturate": [T] }], "backdrop-sepia": [{ "backdrop-sepia": [V2] }], "border-collapse": [{ border: ["collapse", "separate"] }], "border-spacing": [{ "border-spacing": [a] }], "border-spacing-x": [{ "border-spacing-x": [a] }], "border-spacing-y": [{ "border-spacing-y": [a] }], "table-layout": [{ table: ["auto", "fixed"] }], caption: [{ caption: ["top", "bottom"] }], transition: [{ transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", l] }], duration: [{ duration: C() }], ease: [{ ease: ["linear", "in", "out", "in-out", l] }], delay: [{ delay: C() }], animate: [{ animate: ["none", "spin", "ping", "pulse", "bounce", l] }], transform: [{ transform: ["", "gpu", "none"] }], scale: [{ scale: [A2] }], "scale-x": [{ "scale-x": [A2] }], "scale-y": [{ "scale-y": [A2] }], rotate: [{ rotate: [N, l] }], "translate-x": [{ "translate-x": [q2] }], "translate-y": [{ "translate-y": [q2] }], "skew-x": [{ "skew-x": [K2] }], "skew-y": [{ "skew-y": [K2] }], "transform-origin": [{ origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", l] }], accent: [{ accent: ["auto", e2] }], appearance: [{ appearance: ["none", "auto"] }], cursor: [{ cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", l] }], "caret-color": [{ caret: [e2] }], "pointer-events": [{ "pointer-events": ["none", "auto"] }], resize: [{ resize: ["none", "y", "x", ""] }], "scroll-behavior": [{ scroll: ["auto", "smooth"] }], "scroll-m": [{ "scroll-m": b() }], "scroll-mx": [{ "scroll-mx": b() }], "scroll-my": [{ "scroll-my": b() }], "scroll-ms": [{ "scroll-ms": b() }], "scroll-me": [{ "scroll-me": b() }], "scroll-mt": [{ "scroll-mt": b() }], "scroll-mr": [{ "scroll-mr": b() }], "scroll-mb": [{ "scroll-mb": b() }], "scroll-ml": [{ "scroll-ml": b() }], "scroll-p": [{ "scroll-p": b() }], "scroll-px": [{ "scroll-px": b() }], "scroll-py": [{ "scroll-py": b() }], "scroll-ps": [{ "scroll-ps": b() }], "scroll-pe": [{ "scroll-pe": b() }], "scroll-pt": [{ "scroll-pt": b() }], "scroll-pr": [{ "scroll-pr": b() }], "scroll-pb": [{ "scroll-pb": b() }], "scroll-pl": [{ "scroll-pl": b() }], "snap-align": [{ snap: ["start", "end", "center", "align-none"] }], "snap-stop": [{ snap: ["normal", "always"] }], "snap-type": [{ snap: ["none", "x", "y", "both"] }], "snap-strictness": [{ snap: ["mandatory", "proximity"] }], touch: [{ touch: ["auto", "none", "manipulation"] }], "touch-x": [{ "touch-pan": ["x", "left", "right"] }], "touch-y": [{ "touch-pan": ["y", "up", "down"] }], "touch-pz": ["touch-pinch-zoom"], select: [{ select: ["none", "text", "all", "auto"] }], "will-change": [{ "will-change": ["auto", "scroll", "contents", "transform", l] }], fill: [{ fill: [e2, "none"] }], "stroke-w": [{ stroke: [k, R, U] }], stroke: [{ stroke: [e2, "none"] }], sr: ["sr-only", "not-sr-only"], "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }] }, conflictingClassGroups: { overflow: ["overflow-x", "overflow-y"], overscroll: ["overscroll-x", "overscroll-y"], inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"], "inset-x": ["right", "left"], "inset-y": ["top", "bottom"], flex: ["basis", "grow", "shrink"], gap: ["gap-x", "gap-y"], p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"], px: ["pr", "pl"], py: ["pt", "pb"], m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"], mx: ["mr", "ml"], my: ["mt", "mb"], size: ["w", "h"], "font-size": ["leading"], "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"], "fvn-ordinal": ["fvn-normal"], "fvn-slashed-zero": ["fvn-normal"], "fvn-figure": ["fvn-normal"], "fvn-spacing": ["fvn-normal"], "fvn-fraction": ["fvn-normal"], "line-clamp": ["display", "overflow"], rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"], "rounded-s": ["rounded-ss", "rounded-es"], "rounded-e": ["rounded-se", "rounded-ee"], "rounded-t": ["rounded-tl", "rounded-tr"], "rounded-r": ["rounded-tr", "rounded-br"], "rounded-b": ["rounded-br", "rounded-bl"], "rounded-l": ["rounded-tl", "rounded-bl"], "border-spacing": ["border-spacing-x", "border-spacing-y"], "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"], "border-w-x": ["border-w-r", "border-w-l"], "border-w-y": ["border-w-t", "border-w-b"], "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"], "border-color-x": ["border-color-r", "border-color-l"], "border-color-y": ["border-color-t", "border-color-b"], "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"], "scroll-mx": ["scroll-mr", "scroll-ml"], "scroll-my": ["scroll-mt", "scroll-mb"], "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"], "scroll-px": ["scroll-pr", "scroll-pl"], "scroll-py": ["scroll-pt", "scroll-pb"], touch: ["touch-x", "touch-y", "touch-pz"], "touch-x": ["touch"], "touch-y": ["touch"], "touch-pz": ["touch"] }, conflictingClassGroupModifiers: { "font-size": ["leading"] } };
  };
  var et = (e2, { cacheSize: t, prefix: r, separator: o, experimentalParseClassName: s, extend: n = {}, override: a = {} }) => {
    I(e2, "cacheSize", t), I(e2, "prefix", r), I(e2, "separator", o), I(e2, "experimentalParseClassName", s);
    for (let i in a) tt(e2[i], a[i]);
    for (let i in n) rt(e2[i], n[i]);
    return e2;
  };
  var I = (e2, t, r) => {
    r !== void 0 && (e2[t] = r);
  };
  var tt = (e2, t) => {
    if (t) for (let r in t) I(e2, r, t[r]);
  };
  var rt = (e2, t) => {
    if (t) for (let r in t) {
      let o = t[r];
      o !== void 0 && (e2[r] = (e2[r] || []).concat(o));
    }
  };
  var de = (e2, ...t) => typeof e2 == "function" ? ne(se, e2, ...t) : ne(() => et(se(), e2), ...t);
  var ue = { size4xl: "2.1125rem", size3xl: "1.75625rem", size2xl: "1.40625rem", sizeXl: "1.175rem", sizeLg: "1.0625rem", sizeBody: "0.875rem", sizeSm: "0.75rem", sizeXs: "0.6875rem", sizeMono: "0.875rem" };
  var pe = { leading4xl: "2.625rem", leading3xl: "2.5rem", leading2xl: "2.25rem", leadingXl: "2rem", leadingLg: "1.75rem", leadingBody: "1.5rem", leadingSm: "1.125rem", leadingXs: "1rem", leadingMono: "1.5rem" };
  var ot = de({ extend: { classGroups: { "font-size": [{ text: Object.keys(ue) }], leading: [{ leading: Object.keys(pe) }] } } });
  function E(...e2) {
    return ot(O(e2));
  }
  function fe(e2, t) {
    if (typeof e2 == "function") return e2(t);
    e2 != null && (e2.current = t);
  }
  function be(...e2) {
    return (t) => {
      let r = false, o = e2.map((s) => {
        let n = fe(s, t);
        return !r && typeof n == "function" && (r = true), n;
      });
      if (r) return () => {
        for (let s = 0; s < o.length; s++) {
          let n = o[s];
          typeof n == "function" ? n() : fe(e2[s], null);
        }
      };
    };
  }
  var st = /* @__PURE__ */ Symbol.for("react.lazy");
  var W = x[" use ".trim().toString()];
  function it(e2) {
    return typeof e2 == "object" && e2 !== null && "then" in e2;
  }
  function ge(e2) {
    return e2 != null && typeof e2 == "object" && "$$typeof" in e2 && e2.$$typeof === st && "_payload" in e2 && it(e2._payload);
  }
  function at(e2) {
    let t = lt(e2), r = x.forwardRef((o, s) => {
      let { children: n, ...a } = o;
      ge(n) && typeof W == "function" && (n = W(n._payload));
      let i = x.Children.toArray(n), d = i.find(dt);
      if (d) {
        let c = d.props.children, u = i.map((m) => m === d ? x.Children.count(c) > 1 ? x.Children.only(null) : x.isValidElement(c) ? c.props.children : null : m);
        return (0, import_jsx_runtime.jsx)(t, { ...a, ref: s, children: x.isValidElement(c) ? x.cloneElement(c, void 0, u) : null });
      }
      return (0, import_jsx_runtime.jsx)(t, { ...a, ref: s, children: n });
    });
    return r.displayName = `${e2}.Slot`, r;
  }
  var L = at("Slot");
  function lt(e2) {
    let t = x.forwardRef((r, o) => {
      let { children: s, ...n } = r;
      if (ge(s) && typeof W == "function" && (s = W(s._payload)), x.isValidElement(s)) {
        let a = pt(s), i = ut(n, s.props);
        return s.type !== x.Fragment && (i.ref = o ? be(o, a) : a), x.cloneElement(s, i);
      }
      return x.Children.count(s) > 1 ? x.Children.only(null) : null;
    });
    return t.displayName = `${e2}.SlotClone`, t;
  }
  var ct = /* @__PURE__ */ Symbol("radix.slottable");
  function dt(e2) {
    return x.isValidElement(e2) && typeof e2.type == "function" && "__radixId" in e2.type && e2.type.__radixId === ct;
  }
  function ut(e2, t) {
    let r = { ...t };
    for (let o in t) {
      let s = e2[o], n = t[o];
      /^on[A-Z]/.test(o) ? s && n ? r[o] = (...i) => {
        let d = n(...i);
        return s(...i), d;
      } : s && (r[o] = s) : o === "style" ? r[o] = { ...s, ...n } : o === "className" && (r[o] = [s, n].filter(Boolean).join(" "));
    }
    return { ...e2, ...r };
  }
  function pt(e2) {
    let t = Object.getOwnPropertyDescriptor(e2.props, "ref")?.get, r = t && "isReactWarning" in t && t.isReactWarning;
    return r ? e2.ref : (t = Object.getOwnPropertyDescriptor(e2, "ref")?.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e2.props.ref : e2.props.ref || e2.ref);
  }
  var xe = (e2) => typeof e2 == "boolean" ? `${e2}` : e2 === 0 ? "0" : e2;
  var he = O;
  var ye = (e2, t) => (r) => {
    var o;
    if (t?.variants == null) return he(e2, r?.class, r?.className);
    let { variants: s, defaultVariants: n } = t, a = Object.keys(s).map((c) => {
      let u = r?.[c], m = n?.[c];
      if (u === null) return null;
      let h2 = xe(u) || xe(m);
      return s[c][h2];
    }), i = r && Object.entries(r).reduce((c, u) => {
      let [m, h2] = u;
      return h2 === void 0 || (c[m] = h2), c;
    }, {}), d = t == null || (o = t.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((c, u) => {
      let { class: m, className: h2, ...S } = u;
      return Object.entries(S).every((v) => {
        let [g, p] = v;
        return Array.isArray(p) ? p.includes({ ...n, ...i }[g]) : { ...n, ...i }[g] === p;
      }) ? [...c, m, h2] : c;
    }, []);
    return he(e2, a, d, r?.class, r?.className);
  };
  var bt = ye("inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", { variants: { variant: { default: "border border-border bg-card text-card-foreground shadow-sm hover:bg-muted", primary: "bg-foreground text-background hover:bg-foreground/90", destructive: "bg-red-600 text-white hover:bg-red-700", outline: "border border-border bg-transparent text-textSecondary hover:bg-muted hover:text-textPrimary", secondary: "bg-secondary text-textPrimary hover:bg-secondary/80", ghost: "text-textSecondary hover:bg-muted hover:text-textPrimary", link: "text-textSecondary underline-offset-4 hover:underline hover:text-textPrimary", danger: "bg-destructive/10 text-destructive hover:bg-destructive/20", destructiveOutline: "border border-destructive/40 bg-card text-destructive shadow-sm hover:bg-destructive/5" }, size: { default: "h-10 px-4 py-2 rounded-full", sm: "h-8 px-3 text-xs rounded-full", lg: "h-11 px-6 rounded-full", icon: "h-9 w-9 rounded-lg", control: "h-8 px-4 rounded font-normal", controlIcon: "h-8 w-8 rounded" } }, defaultVariants: { variant: "default", size: "default" } });
  var ve = (0, import_react.forwardRef)(({ className: e2, variant: t, size: r, asChild: o = false, ...s }, n) => (0, import_jsx_runtime2.jsx)(o ? L : "button", { className: E(bt({ variant: t, size: r, className: e2 })), ref: n, ...s }));
  ve.displayName = "Button";
  var gt = { primary: "border-ds-foreground1 bg-ds-foreground1 text-ds-onPrimary", secondary: "border-transparent bg-ds-background1 text-ds-foreground1 shadow-[0_0_0_1px_var(--ds-hairline)] disabled:bg-ds-background2 disabled:shadow-[0_0_0_1px_var(--ds-hairline)]", ghost: "border-transparent bg-transparent font-semibold text-ds-foreground1 underline [text-underline-position:from-font] disabled:bg-transparent disabled:font-medium", destructive: "border-transparent bg-ds-dangerWash text-ds-danger", success: "border-transparent bg-ds-successWash text-ds-success" };
  function xt({ variant: e2 = "primary", fullWidth: t = false, large: r = false, className: o }) {
    return E("m-px box-border inline-flex h-[var(--ds-control-compact)] cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap border font-text text-sizeBody font-medium leading-none transition-[background-color,border-color,color,transform] [transition-duration:120ms] [[data-app-motion]_&]:motion-safe:enabled:active:scale-[0.98]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-foreground4", "disabled:cursor-default disabled:border-transparent disabled:bg-ds-muted disabled:text-ds-foreground4 disabled:shadow-none", r ? "h-[var(--ds-control)] rounded-[var(--ds-radius)] px-3.5" : "rounded-[var(--ds-radius-compact)] px-2.5", t && "flex w-[calc(100%-2px)]", gt[e2], o);
  }
  var Se = (0, import_react2.forwardRef)(({ variant: e2, fullWidth: t, large: r, className: o, asChild: s = false, iconBefore: n, iconAfter: a, type: i = "button", children: d, ...c }, u) => {
    let m = xt({ variant: e2, fullWidth: t, large: r, className: o });
    return s ? (0, import_jsx_runtime3.jsx)(L, { ref: u, className: m, ...c, children: d }) : (0, import_jsx_runtime3.jsxs)("button", { ref: u, type: i, className: m, ...c, children: [n, d, a] });
  });
  Se.displayName = "DsButton";
  var Ce = (0, import_react2.forwardRef)(({ label: e2, className: t, asChild: r = false, type: o = "button", ...s }, n) => (0, import_jsx_runtime3.jsx)(r ? L : "button", { ref: n, type: r ? void 0 : o, "aria-label": e2, title: e2, className: E("inline-flex h-8 w-8 flex-none cursor-pointer items-center justify-center rounded-[var(--ds-radius-compact)] border-0 bg-transparent p-2 leading-none text-ds-ink transition-[background-color,color,transform] [transition-duration:120ms] [[data-app-motion]_&]:motion-safe:enabled:active:scale-[0.94] hover:bg-ds-hover active:bg-ds-hoverStrong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-ink4 disabled:cursor-default disabled:bg-transparent disabled:text-ds-ink4 [&_svg]:h-4 [&_svg]:w-4", t), ...s }));
  Ce.displayName = "DsIconButton";

  // ../../opt/files/kit/library.mjs
  var import_react3 = __toESM(require_react(), 1);
  var import_react4 = __toESM(require_react(), 1);
  var import_react5 = __toESM(require_react(), 1);
  var import_react6 = __toESM(require_react(), 1);
  var import_react7 = __toESM(require_react(), 1);
  var import_react8 = __toESM(require_react(), 1);
  var import_react9 = __toESM(require_react(), 1);
  var import_react10 = __toESM(require_react(), 1);
  var import_react11 = __toESM(require_react(), 1);
  var import_react12 = __toESM(require_react(), 1);
  var import_react13 = __toESM(require_react(), 1);
  var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
  var import_react14 = __toESM(require_react(), 1);
  var import_react15 = __toESM(require_react(), 1);
  var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
  var import_react16 = __toESM(require_react(), 1);
  var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
  var import_react17 = __toESM(require_react(), 1);
  var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
  var import_react18 = __toESM(require_react(), 1);
  var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime10 = __toESM(require_jsx_runtime(), 1);
  var import_react19 = __toESM(require_react(), 1);
  var import_jsx_runtime11 = __toESM(require_jsx_runtime(), 1);
  var import_react20 = __toESM(require_react(), 1);
  var import_jsx_runtime12 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime13 = __toESM(require_jsx_runtime(), 1);
  var import_react21 = __toESM(require_react(), 1);
  var import_jsx_runtime14 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime15 = __toESM(require_jsx_runtime(), 1);
  var import_react22 = __toESM(require_react(), 1);
  var import_react23 = __toESM(require_react(), 1);
  var import_jsx_runtime16 = __toESM(require_jsx_runtime(), 1);
  var import_react24 = __toESM(require_react(), 1);
  var import_jsx_runtime17 = __toESM(require_jsx_runtime(), 1);
  var import_react25 = __toESM(require_react(), 1);
  var import_jsx_runtime18 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime19 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime20 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime21 = __toESM(require_jsx_runtime(), 1);
  var import_react26 = __toESM(require_react(), 1);
  var import_jsx_runtime22 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime23 = __toESM(require_jsx_runtime(), 1);
  var import_react27 = __toESM(require_react(), 1);
  var import_jsx_runtime24 = __toESM(require_jsx_runtime(), 1);
  var import_react28 = __toESM(require_react(), 1);
  var import_jsx_runtime25 = __toESM(require_jsx_runtime(), 1);
  var Qs = Object.create;
  var Li = Object.defineProperty;
  var el = Object.getOwnPropertyDescriptor;
  var tl = Object.getOwnPropertyNames;
  var nl = Object.getPrototypeOf;
  var rl = Object.prototype.hasOwnProperty;
  var ol = (e2, t) => () => (t || e2((t = { exports: {} }).exports, t), t.exports);
  var il = (e2, t, n, r) => {
    if (t && typeof t == "object" || typeof t == "function") for (let o of tl(t)) !rl.call(e2, o) && o !== n && Li(e2, o, { get: () => t[o], enumerable: !(r = el(t, o)) || r.enumerable });
    return e2;
  };
  var Mi = (e2, t, n) => (n = e2 != null ? Qs(nl(e2)) : {}, il(t || !e2 || !e2.__esModule ? Li(n, "default", { value: e2, enumerable: true }) : n, e2));
  var yo = ol((L1, Zn) => {
    (function() {
      "use strict";
      var e2 = {}.hasOwnProperty;
      function t() {
        for (var o = "", i = 0; i < arguments.length; i++) {
          var a = arguments[i];
          a && (o = r(o, n(a)));
        }
        return o;
      }
      function n(o) {
        if (typeof o == "string" || typeof o == "number") return o;
        if (typeof o != "object") return "";
        if (Array.isArray(o)) return t.apply(null, o);
        if (o.toString !== Object.prototype.toString && !o.toString.toString().includes("[native code]")) return o.toString();
        var i = "";
        for (var a in o) e2.call(o, a) && o[a] && (i = r(i, a));
        return i;
      }
      function r(o, i) {
        return i ? o ? o + " " + i : o + i : o;
      }
      typeof Zn < "u" && Zn.exports ? (t.default = t, Zn.exports = t) : typeof define == "function" && typeof define.amd == "object" && define.amd ? define("classnames", [], function() {
        return t;
      }) : window.classNames = t;
    })();
  });
  var ae2 = (e2) => e2;
  var Q = (e2) => e2.toLocaleLowerCase();
  var gn = { myPick: "My pick", recommended: "Recommended", rangeLegend: "low \xB7 now \xB7 high", noPhoto: "No photo supplied", noData: "No data to display.", noMatches: "No matching items.", chartData: "View chart data", observation: "Observation", observationNumber: (e2) => `Observation ${e2}`, value: "Value", noObservation: "No observation", attribute: "Attribute", price: "Price", was: ", was ", close: "Close", previousPhoto: "Previous photo", nextPhoto: "Next photo", photoCount: (e2, t) => `${e2} of ${t}`, photosOf: (e2) => `Photos of ${e2}`, fullScreen: (e2) => `${e2}, full screen`, view: (e2) => `View ${e2}`, viewAt: (e2) => `View at ${e2}`, buy: "Let\u2019s buy this", buyShort: "Buy this", sending: "Sending\u2026", sentToInstinct: "Sent to Instinct", sent: "Sent", soldOut: "Sold out", retry: "Retry", copy: "Copy", copied: "Copied", copyFailed: "Copy blocked", choose: (e2) => `Choose ${/^[aeiou]/i.test(e2) ? "an" : "a"} ${Q(e2)}`, chooseToCheckStock: (e2) => `${gn.choose(e2)} to check stock`, soldOutIn: (e2) => `Sold out in ${e2}`, onlyLeftIn: (e2, t) => `Only ${e2} left in ${t}`, inStockIn: (e2) => `In stock in ${e2}`, inStock: (e2) => `${e2} in stock`, valuesSoldOut: (e2) => `${e2.join(", ")} sold out`, valueSoldOut: (e2, t) => `${e2}, sold out${t ? ` in ${t}` : ""}`, plural: (e2) => /(s|sh|ch|x|z)$/i.test(e2) ? `${e2}es` : /[^aeiou]y$/i.test(e2) ? `${e2.slice(0, -1)}ies` : `${e2}s`, optionIn: (e2, t) => `${e2} in ${t}`, andMore: (e2) => ` and ${e2} more`, loadingState: "Loading saved state\u2026", savingState: "Saving\u2026", savedState: "Saved on this device", unsavedState: "Not saved. Changes last only while this File is open.", wakeAccepted: "Sent to your agent", wakeWait: (e2) => `Please wait ${e2} seconds, then retry.`, wakeRetryNow: "You can retry now.", wakeUnconfirmed: "Delivery not confirmed. Retry to check without sending twice.", wakeForbidden: "Sign in as the File owner to send this to your agent.", wakeCanceled: "This request was canceled. You can send a new request.", wakeFailed: "This request could not be sent.", wakeUnavailable: "Agent actions are unavailable here.", listAdd: "Add an item", listItem: "Item", listDetail: "Add a detail", listNote: "Add a note", listMore: "More actions", listDelete: "Delete", listOpenLink: "Open link", listEdit: (e2) => `Edit ${e2}`, locale: "en" };
  var sl = { myPick: "Mi elecci\xF3n", recommended: "Recomendado", rangeLegend: "m\xEDn. \xB7 actual \xB7 m\xE1x.", noPhoto: "Sin foto", noData: "No hay datos que mostrar.", noMatches: "No hay resultados.", chartData: "Ver los datos del gr\xE1fico", observation: "Observaci\xF3n", observationNumber: (e2) => `Observaci\xF3n ${e2}`, value: "Valor", noObservation: "Sin observaci\xF3n", attribute: "Atributo", price: "Precio", was: ", antes ", close: "Cerrar", previousPhoto: "Foto anterior", nextPhoto: "Foto siguiente", photoCount: (e2, t) => `${e2} de ${t}`, photosOf: (e2) => `Fotos de ${e2}`, fullScreen: (e2) => `${e2}, pantalla completa`, view: (e2) => `Ver ${e2}`, viewAt: (e2) => `Ver en ${e2}`, buy: "Vamos a comprarlo", buyShort: "Comprar", sending: "Enviando\u2026", sentToInstinct: "Enviado a Instinct", sent: "Enviado", soldOut: "Agotado", retry: "Reintentar", copy: "Copiar", copied: "Copiado", copyFailed: "No se pudo copiar", choose: (e2) => `Elige ${Q(e2)}`, chooseToCheckStock: (e2) => `Elige ${Q(e2)} para ver la disponibilidad`, soldOutIn: (e2) => `Agotado en ${e2}`, onlyLeftIn: (e2, t) => `Solo quedan ${e2} en ${t}`, inStockIn: (e2) => `Disponible en ${e2}`, inStock: (e2) => `${e2} disponible`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "agotados" : "agotado"}`, valueSoldOut: (e2, t) => `${e2}, agotado${t ? ` en ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} en ${t}`, andMore: (e2) => ` y ${e2} m\xE1s`, loadingState: "Cargando lo guardado\u2026", savingState: "Guardando\u2026", savedState: "Guardado en este dispositivo", unsavedState: "Sin guardar. Los cambios duran solo mientras este File est\xE9 abierto.", wakeAccepted: "Enviado a tu agente", wakeWait: (e2) => `Espera ${e2} segundos y vuelve a intentarlo.`, wakeRetryNow: "Ya puedes reintentarlo.", wakeUnconfirmed: "Entrega sin confirmar. Reintenta para comprobarlo sin enviarlo dos veces.", wakeForbidden: "Inicia sesi\xF3n como due\xF1o del File para envi\xE1rselo a tu agente.", wakeCanceled: "Se cancel\xF3 esta solicitud. Puedes enviar una nueva.", wakeFailed: "No se pudo enviar esta solicitud.", wakeUnavailable: "Las acciones del agente no est\xE1n disponibles aqu\xED.", listAdd: "A\xF1adir un elemento", listItem: "Elemento", listDetail: "A\xF1adir un detalle", listNote: "A\xF1adir una nota", listMore: "M\xE1s acciones", listDelete: "Eliminar", listOpenLink: "Abrir enlace", listEdit: (e2) => `Editar ${e2}`, locale: "es" };
  var ll = { myPick: "Mon choix", recommended: "Recommand\xE9", rangeLegend: "min \xB7 actuel \xB7 max", noPhoto: "Pas de photo", noData: "Aucune donn\xE9e \xE0 afficher.", noMatches: "Aucun r\xE9sultat.", chartData: "Voir les donn\xE9es du graphique", observation: "Observation", observationNumber: (e2) => `Observation ${e2}`, value: "Valeur", noObservation: "Aucune observation", attribute: "Attribut", price: "Prix", was: ", au lieu de ", close: "Fermer", previousPhoto: "Photo pr\xE9c\xE9dente", nextPhoto: "Photo suivante", photoCount: (e2, t) => `${e2} sur ${t}`, photosOf: (e2) => `Photos de ${e2}`, fullScreen: (e2) => `${e2}, plein \xE9cran`, view: (e2) => `Voir ${e2}`, viewAt: (e2) => `Voir chez ${e2}`, buy: "On l\u2019ach\xE8te", buyShort: "Acheter", sending: "Envoi\u2026", sentToInstinct: "Envoy\xE9 \xE0 Instinct", sent: "Envoy\xE9", soldOut: "\xC9puis\xE9", retry: "R\xE9essayer", copy: "Copier", copied: "Copi\xE9", copyFailed: "Copie impossible", choose: (e2) => `${e2} \xE0 choisir`, chooseToCheckStock: (e2) => `Choisissez ${Q(e2)} pour voir le stock`, soldOutIn: (e2) => `\xC9puis\xE9 en ${e2}`, onlyLeftIn: (e2, t) => `Plus que ${e2} en ${t}`, inStockIn: (e2) => `En stock en ${e2}`, inStock: (e2) => `${e2} en stock`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "\xE9puis\xE9s" : "\xE9puis\xE9"}`, valueSoldOut: (e2, t) => `${e2}, \xE9puis\xE9${t ? ` en ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} en ${t}`, andMore: (e2) => ` et ${e2} de plus`, loadingState: "Chargement de l\u2019\xE9tat enregistr\xE9\u2026", savingState: "Enregistrement\u2026", savedState: "Enregistr\xE9 sur cet appareil", unsavedState: "Non enregistr\xE9. Les modifications durent tant que ce File reste ouvert.", wakeAccepted: "Envoy\xE9 \xE0 votre agent", wakeWait: (e2) => `Attendez ${e2} secondes, puis r\xE9essayez.`, wakeRetryNow: "Vous pouvez r\xE9essayer.", wakeUnconfirmed: "Envoi non confirm\xE9. R\xE9essayez pour v\xE9rifier sans envoyer deux fois.", wakeForbidden: "Connectez-vous en tant que propri\xE9taire du File pour l\u2019envoyer \xE0 votre agent.", wakeCanceled: "Cette demande a \xE9t\xE9 annul\xE9e. Vous pouvez en envoyer une nouvelle.", wakeFailed: "Cette demande n\u2019a pas pu \xEAtre envoy\xE9e.", wakeUnavailable: "Les actions de l\u2019agent ne sont pas disponibles ici.", listAdd: "Ajouter un \xE9l\xE9ment", listItem: "\xC9l\xE9ment", listDetail: "Ajouter un d\xE9tail", listNote: "Ajouter une note", listMore: "Plus d\u2019actions", listDelete: "Supprimer", listOpenLink: "Ouvrir le lien", listEdit: (e2) => `Modifier ${e2}`, locale: "fr" };
  var cl = { myPick: "Meine Wahl", recommended: "Empfohlen", rangeLegend: "min. \xB7 aktuell \xB7 max.", noPhoto: "Kein Foto", noData: "Keine Daten vorhanden.", noMatches: "Keine Treffer.", chartData: "Diagrammdaten anzeigen", observation: "Messpunkt", observationNumber: (e2) => `Messpunkt ${e2}`, value: "Wert", noObservation: "Kein Messwert", attribute: "Merkmal", price: "Preis", was: ", vorher ", close: "Schlie\xDFen", previousPhoto: "Vorheriges Foto", nextPhoto: "N\xE4chstes Foto", photoCount: (e2, t) => `${e2} von ${t}`, photosOf: (e2) => `Fotos von ${e2}`, fullScreen: (e2) => `${e2}, Vollbild`, view: (e2) => `${e2} ansehen`, viewAt: (e2) => `Bei ${e2} ansehen`, buy: "Lass es uns kaufen", buyShort: "Kaufen", sending: "Wird gesendet\u2026", sentToInstinct: "An Instinct gesendet", sent: "Gesendet", soldOut: "Ausverkauft", retry: "Erneut versuchen", copy: "Kopieren", copied: "Kopiert", copyFailed: "Kopieren blockiert", choose: (e2) => `${e2} w\xE4hlen`, chooseToCheckStock: (e2) => `${e2} w\xE4hlen, um den Bestand zu sehen`, soldOutIn: (e2) => `Ausverkauft in ${e2}`, onlyLeftIn: (e2, t) => `Nur noch ${e2} in ${t}`, inStockIn: (e2) => `Verf\xFCgbar in ${e2}`, inStock: (e2) => `${e2} verf\xFCgbar`, valuesSoldOut: (e2) => `${e2.join(", ")} ausverkauft`, valueSoldOut: (e2, t) => `${e2}, ausverkauft${t ? ` in ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} in ${t}`, andMore: (e2) => ` und ${e2} weitere`, loadingState: "Gespeicherter Stand wird geladen\u2026", savingState: "Wird gespeichert\u2026", savedState: "Auf diesem Ger\xE4t gespeichert", unsavedState: "Nicht gespeichert. \xC4nderungen bleiben nur, solange dieses File offen ist.", wakeAccepted: "An deinen Agenten gesendet", wakeWait: (e2) => `Bitte warte ${e2} Sekunden und versuche es dann erneut.`, wakeRetryNow: "Du kannst es jetzt erneut versuchen.", wakeUnconfirmed: "Zustellung nicht best\xE4tigt. Versuche es erneut, um ohne doppeltes Senden nachzusehen.", wakeForbidden: "Melde dich als Besitzer dieses Files an, um es an deinen Agenten zu senden.", wakeCanceled: "Diese Anfrage wurde abgebrochen. Du kannst eine neue senden.", wakeFailed: "Diese Anfrage konnte nicht gesendet werden.", wakeUnavailable: "Agentenaktionen sind hier nicht verf\xFCgbar.", listAdd: "Eintrag hinzuf\xFCgen", listItem: "Eintrag", listDetail: "Detail hinzuf\xFCgen", listNote: "Notiz hinzuf\xFCgen", listMore: "Weitere Aktionen", listDelete: "L\xF6schen", listOpenLink: "Link \xF6ffnen", listEdit: (e2) => `${e2} bearbeiten`, locale: "de" };
  var ul = { myPick: "La mia scelta", recommended: "Consigliato", rangeLegend: "min \xB7 attuale \xB7 max", noPhoto: "Nessuna foto", noData: "Nessun dato da mostrare.", noMatches: "Nessun risultato.", chartData: "Vedi i dati del grafico", observation: "Osservazione", observationNumber: (e2) => `Osservazione ${e2}`, value: "Valore", noObservation: "Nessuna osservazione", attribute: "Attributo", price: "Prezzo", was: ", prima ", close: "Chiudi", previousPhoto: "Foto precedente", nextPhoto: "Foto successiva", photoCount: (e2, t) => `${e2} di ${t}`, photosOf: (e2) => `Foto di ${e2}`, fullScreen: (e2) => `${e2}, schermo intero`, view: (e2) => `Vedi ${e2}`, viewAt: (e2) => `Vedi su ${e2}`, buy: "Compriamolo", buyShort: "Compra", sending: "Invio\u2026", sentToInstinct: "Inviato a Instinct", sent: "Inviato", soldOut: "Esaurito", retry: "Riprova", copy: "Copia", copied: "Copiato", copyFailed: "Copia bloccata", choose: (e2) => `Scegli ${Q(e2)}`, chooseToCheckStock: (e2) => `Scegli ${Q(e2)} per vedere la disponibilit\xE0`, soldOutIn: (e2) => `Esaurito in ${e2}`, onlyLeftIn: (e2, t) => `Solo ${e2} rimasti in ${t}`, inStockIn: (e2) => `Disponibile in ${e2}`, inStock: (e2) => `${e2} disponibile`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "esauriti" : "esaurito"}`, valueSoldOut: (e2, t) => `${e2}, esaurito${t ? ` in ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} in ${t}`, andMore: (e2) => ` e altri ${e2}`, loadingState: "Caricamento dello stato salvato\u2026", savingState: "Salvataggio\u2026", savedState: "Salvato su questo dispositivo", unsavedState: "Non salvato. Le modifiche durano solo finch\xE9 questo File resta aperto.", wakeAccepted: "Inviato al tuo agente", wakeWait: (e2) => `Aspetta ${e2} secondi, poi riprova.`, wakeRetryNow: "Ora puoi riprovare.", wakeUnconfirmed: "Consegna non confermata. Riprova per controllare senza inviare due volte.", wakeForbidden: "Accedi come proprietario del File per inviarlo al tuo agente.", wakeCanceled: "Questa richiesta \xE8 stata annullata. Puoi inviarne una nuova.", wakeFailed: "Non \xE8 stato possibile inviare questa richiesta.", wakeUnavailable: "Le azioni dell\u2019agente non sono disponibili qui.", listAdd: "Aggiungi un elemento", listItem: "Elemento", listDetail: "Aggiungi un dettaglio", listNote: "Aggiungi una nota", listMore: "Altre azioni", listDelete: "Elimina", listOpenLink: "Apri link", listEdit: (e2) => `Modifica ${e2}`, locale: "it" };
  var dl = { myPick: "Minha escolha", recommended: "Recomendado", rangeLegend: "m\xEDn. \xB7 atual \xB7 m\xE1x.", noPhoto: "Sem foto", noData: "N\xE3o h\xE1 dados para mostrar.", noMatches: "Nenhum resultado.", chartData: "Ver os dados do gr\xE1fico", observation: "Observa\xE7\xE3o", observationNumber: (e2) => `Observa\xE7\xE3o ${e2}`, value: "Valor", noObservation: "Sem observa\xE7\xE3o", attribute: "Atributo", price: "Pre\xE7o", was: ", antes ", close: "Fechar", previousPhoto: "Foto anterior", nextPhoto: "Pr\xF3xima foto", photoCount: (e2, t) => `${e2} de ${t}`, photosOf: (e2) => `Fotos de ${e2}`, fullScreen: (e2) => `${e2}, tela cheia`, view: (e2) => `Ver ${e2}`, viewAt: (e2) => `Ver em ${e2}`, buy: "Vamos comprar", buyShort: "Comprar", sending: "Enviando\u2026", sentToInstinct: "Enviado ao Instinct", sent: "Enviado", soldOut: "Esgotado", retry: "Tentar de novo", copy: "Copiar", copied: "Copiado", copyFailed: "C\xF3pia bloqueada", choose: (e2) => `Selecione ${Q(e2)}`, chooseToCheckStock: (e2) => `Selecione ${Q(e2)} para ver o estoque`, soldOutIn: (e2) => `Esgotado em ${e2}`, onlyLeftIn: (e2, t) => `S\xF3 restam ${e2} em ${t}`, inStockIn: (e2) => `Dispon\xEDvel em ${e2}`, inStock: (e2) => `${e2} dispon\xEDvel`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "esgotados" : "esgotado"}`, valueSoldOut: (e2, t) => `${e2}, esgotado${t ? ` em ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} em ${t}`, andMore: (e2) => ` e mais ${e2}`, loadingState: "Carregando o que foi salvo\u2026", savingState: "Salvando\u2026", savedState: "Salvo neste dispositivo", unsavedState: "N\xE3o salvo. As altera\xE7\xF5es duram s\xF3 enquanto este File estiver aberto.", wakeAccepted: "Enviado ao seu agente", wakeWait: (e2) => `Aguarde ${e2} segundos e tente de novo.`, wakeRetryNow: "Voc\xEA j\xE1 pode tentar de novo.", wakeUnconfirmed: "Entrega n\xE3o confirmada. Tente de novo para verificar sem enviar duas vezes.", wakeForbidden: "Entre como dono do File para enviar isto ao seu agente.", wakeCanceled: "Esta solicita\xE7\xE3o foi cancelada. Voc\xEA pode enviar uma nova.", wakeFailed: "N\xE3o foi poss\xEDvel enviar esta solicita\xE7\xE3o.", wakeUnavailable: "As a\xE7\xF5es do agente n\xE3o est\xE3o dispon\xEDveis aqui.", listAdd: "Adicionar um item", listItem: "Item", listDetail: "Adicionar um detalhe", listNote: "Adicionar uma nota", listMore: "Mais a\xE7\xF5es", listDelete: "Excluir", listOpenLink: "Abrir link", listEdit: (e2) => `Editar ${e2}`, locale: "pt" };
  var pl = { myPick: "La meva tria", recommended: "Recomanat", rangeLegend: "m\xEDn. \xB7 actual \xB7 m\xE0x.", noPhoto: "Sense foto", noData: "No hi ha dades per mostrar.", noMatches: "Cap resultat.", chartData: "Mostra les dades del gr\xE0fic", observation: "Observaci\xF3", observationNumber: (e2) => `Observaci\xF3 ${e2}`, value: "Valor", noObservation: "Sense observaci\xF3", attribute: "Atribut", price: "Preu", was: ", abans ", close: "Tanca", previousPhoto: "Foto anterior", nextPhoto: "Foto seg\xFCent", photoCount: (e2, t) => `${e2} de ${t}`, photosOf: (e2) => `Fotos de ${e2}`, fullScreen: (e2) => `${e2}, pantalla completa`, view: (e2) => `Mostra ${e2}`, viewAt: (e2) => `Mostra a ${e2}`, buy: "Comprem-ho", buyShort: "Compra", sending: "S\u2019est\xE0 enviant\u2026", sentToInstinct: "Enviat a Instinct", sent: "Enviat", soldOut: "Esgotat", retry: "Torna-ho a provar", copy: "Copia", copied: "Copiat", copyFailed: "No s\u2019ha pogut copiar", choose: (e2) => `Tria ${Q(e2)}`, chooseToCheckStock: (e2) => `Tria ${Q(e2)} per veure la disponibilitat`, soldOutIn: (e2) => `Esgotat en ${e2}`, onlyLeftIn: (e2, t) => `Nom\xE9s en queden ${e2} en ${t}`, inStockIn: (e2) => `Disponible en ${e2}`, inStock: (e2) => `${e2} disponible`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "esgotats" : "esgotat"}`, valueSoldOut: (e2, t) => `${e2}, esgotat${t ? ` en ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} en ${t}`, andMore: (e2) => ` i ${e2} m\xE9s`, loadingState: "S\u2019est\xE0 carregant l\u2019estat desat\u2026", savingState: "S\u2019est\xE0 desant\u2026", savedState: "Desat en aquest dispositiu", unsavedState: "No desat. Els canvis nom\xE9s duren mentre aquest File estigui obert.", wakeAccepted: "Enviat al teu agent", wakeWait: (e2) => `Espera ${e2} segons i torna-ho a provar.`, wakeRetryNow: "Ja ho pots tornar a provar.", wakeUnconfirmed: "Lliurament no confirmat. Torna-ho a provar per comprovar-ho sense enviar-ho dues vegades.", wakeForbidden: "Inicia la sessi\xF3 com a propietari del File per enviar-ho al teu agent.", wakeCanceled: "S\u2019ha cancel\xB7lat aquesta sol\xB7licitud. Pots enviar-ne una de nova.", wakeFailed: "No s\u2019ha pogut enviar aquesta sol\xB7licitud.", wakeUnavailable: "Les accions de l\u2019agent no estan disponibles aqu\xED.", listAdd: "Afegeix un element", listItem: "Element", listDetail: "Afegeix un detall", listNote: "Afegeix una nota", listMore: "M\xE9s accions", listDelete: "Suprimeix", listOpenLink: "Obre l\u2019enlla\xE7", listEdit: (e2) => `Edita ${e2}`, locale: "ca" };
  var fl = { myPick: "Mijn keuze", recommended: "Aanbevolen", rangeLegend: "laag \xB7 nu \xB7 hoog", noPhoto: "Geen foto", noData: "Geen gegevens om te tonen.", noMatches: "Geen resultaten.", chartData: "Grafiekgegevens bekijken", observation: "Meting", observationNumber: (e2) => `Meting ${e2}`, value: "Waarde", noObservation: "Geen meting", attribute: "Kenmerk", price: "Prijs", was: ", was ", close: "Sluiten", previousPhoto: "Vorige foto", nextPhoto: "Volgende foto", photoCount: (e2, t) => `${e2} van ${t}`, photosOf: (e2) => `Foto\u2019s van ${e2}`, fullScreen: (e2) => `${e2}, volledig scherm`, view: (e2) => `${e2} bekijken`, viewAt: (e2) => `Bekijken bij ${e2}`, buy: "Laten we dit kopen", buyShort: "Kopen", sending: "Versturen\u2026", sentToInstinct: "Naar Instinct gestuurd", sent: "Verstuurd", soldOut: "Uitverkocht", retry: "Opnieuw", copy: "Kopi\xEBren", copied: "Gekopieerd", copyFailed: "Kopi\xEBren geblokkeerd", choose: (e2) => `Kies ${Q(e2)}`, chooseToCheckStock: (e2) => `Kies ${Q(e2)} om de voorraad te zien`, soldOutIn: (e2) => `Uitverkocht in ${e2}`, onlyLeftIn: (e2, t) => `Nog maar ${e2} in ${t}`, inStockIn: (e2) => `Op voorraad in ${e2}`, inStock: (e2) => `${e2} op voorraad`, valuesSoldOut: (e2) => `${e2.join(", ")} uitverkocht`, valueSoldOut: (e2, t) => `${e2}, uitverkocht${t ? ` in ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} in ${t}`, andMore: (e2) => ` en nog ${e2}`, loadingState: "Opgeslagen stand laden\u2026", savingState: "Opslaan\u2026", savedState: "Opgeslagen op dit apparaat", unsavedState: "Niet opgeslagen. Wijzigingen blijven alleen zolang dit File open is.", wakeAccepted: "Naar je agent gestuurd", wakeWait: (e2) => `Wacht ${e2} seconden en probeer het dan opnieuw.`, wakeRetryNow: "Je kunt het nu opnieuw proberen.", wakeUnconfirmed: "Bezorging niet bevestigd. Probeer opnieuw om te controleren zonder dubbel te versturen.", wakeForbidden: "Log in als eigenaar van dit File om dit naar je agent te sturen.", wakeCanceled: "Dit verzoek is geannuleerd. Je kunt een nieuw verzoek sturen.", wakeFailed: "Dit verzoek kon niet worden verstuurd.", wakeUnavailable: "Agentacties zijn hier niet beschikbaar.", listAdd: "Item toevoegen", listItem: "Item", listDetail: "Detail toevoegen", listNote: "Notitie toevoegen", listMore: "Meer acties", listDelete: "Verwijderen", listOpenLink: "Link openen", listEdit: (e2) => `${e2} bewerken`, locale: "nl" };
  var ml = { myPick: "Alegerea mea", recommended: "Recomandat", rangeLegend: "min. \xB7 acum \xB7 max.", noPhoto: "F\u0103r\u0103 fotografie", noData: "Nu exist\u0103 date de afi\u0219at.", noMatches: "Niciun rezultat.", chartData: "Vezi datele graficului", observation: "Observa\u021Bie", observationNumber: (e2) => `Observa\u021Bia ${e2}`, value: "Valoare", noObservation: "F\u0103r\u0103 observa\u021Bie", attribute: "Atribut", price: "Pre\u021B", was: ", \xEEnainte ", close: "\xCEnchide", previousPhoto: "Fotografia anterioar\u0103", nextPhoto: "Fotografia urm\u0103toare", photoCount: (e2, t) => `${e2} din ${t}`, photosOf: (e2) => `Fotografii cu ${e2}`, fullScreen: (e2) => `${e2}, ecran complet`, view: (e2) => `Vezi ${e2}`, viewAt: (e2) => `Vezi la ${e2}`, buy: "Hai s\u0103-l cump\u0103r\u0103m", buyShort: "Cump\u0103r\u0103", sending: "Se trimite\u2026", sentToInstinct: "Trimis la Instinct", sent: "Trimis", soldOut: "Epuizat", retry: "Re\xEEncearc\u0103", copy: "Copiaz\u0103", copied: "Copiat", copyFailed: "Copiere blocat\u0103", choose: (e2) => `Alege ${Q(e2)}`, chooseToCheckStock: (e2) => `Alege ${Q(e2)} ca s\u0103 vezi stocul`, soldOutIn: (e2) => `Epuizat \xEEn ${e2}`, onlyLeftIn: (e2, t) => `Doar ${e2} r\u0103mase \xEEn ${t}`, inStockIn: (e2) => `\xCEn stoc \xEEn ${e2}`, inStock: (e2) => `${e2} \xEEn stoc`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "epuizate" : "epuizat"}`, valueSoldOut: (e2, t) => `${e2}, epuizat${t ? ` \xEEn ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} \xEEn ${t}`, andMore: (e2) => ` \u0219i \xEEnc\u0103 ${e2}`, loadingState: "Se \xEEncarc\u0103 starea salvat\u0103\u2026", savingState: "Se salveaz\u0103\u2026", savedState: "Salvat pe acest dispozitiv", unsavedState: "Nesalvat. Modific\u0103rile r\u0103m\xE2n doar c\xE2t timp acest File e deschis.", wakeAccepted: "Trimis agentului t\u0103u", wakeWait: (e2) => `A\u0219teapt\u0103 ${e2} secunde, apoi re\xEEncearc\u0103.`, wakeRetryNow: "Po\u021Bi re\xEEncerca acum.", wakeUnconfirmed: "Livrare neconfirmat\u0103. Re\xEEncearc\u0103 pentru a verifica f\u0103r\u0103 a trimite de dou\u0103 ori.", wakeForbidden: "Conecteaz\u0103-te ca proprietar al File-ului ca s\u0103-l trimi\u021Bi agentului t\u0103u.", wakeCanceled: "Cererea a fost anulat\u0103. Po\u021Bi trimite una nou\u0103.", wakeFailed: "Cererea nu a putut fi trimis\u0103.", wakeUnavailable: "Ac\u021Biunile agentului nu sunt disponibile aici.", listAdd: "Adaug\u0103 un element", listItem: "Element", listDetail: "Adaug\u0103 un detaliu", listNote: "Adaug\u0103 o not\u0103", listMore: "Mai multe ac\u021Biuni", listDelete: "\u0218terge", listOpenLink: "Deschide linkul", listEdit: (e2) => `Editeaz\u0103 ${e2}`, locale: "ro" };
  var hl = { myPick: "\u041C\u043E\u0439 \u0432\u044B\u0431\u043E\u0440", recommended: "\u0420\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0443\u044E", rangeLegend: "\u043C\u0438\u043D. \xB7 \u0441\u0435\u0439\u0447\u0430\u0441 \xB7 \u043C\u0430\u043A\u0441.", noPhoto: "\u041D\u0435\u0442 \u0444\u043E\u0442\u043E", noData: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445.", noMatches: "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E.", chartData: "\u0414\u0430\u043D\u043D\u044B\u0435 \u0433\u0440\u0430\u0444\u0438\u043A\u0430", observation: "\u041D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435", observationNumber: (e2) => `\u041D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435 ${e2}`, value: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435", noObservation: "\u041D\u0435\u0442 \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u044F", attribute: "\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440", price: "\u0426\u0435\u043D\u0430", was: ", \u0431\u044B\u043B\u043E ", close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C", previousPhoto: "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0435 \u0444\u043E\u0442\u043E", nextPhoto: "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0435 \u0444\u043E\u0442\u043E", photoCount: (e2, t) => `${e2} \u0438\u0437 ${t}`, photosOf: (e2) => `\u0424\u043E\u0442\u043E: ${e2}`, fullScreen: (e2) => `${e2}, \u043D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D`, view: (e2) => `\u041E\u0442\u043A\u0440\u044B\u0442\u044C ${e2}`, viewAt: (e2) => `\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430 ${e2}`, buy: "\u0414\u0430\u0432\u0430\u0439 \u043A\u0443\u043F\u0438\u043C", buyShort: "\u041A\u0443\u043F\u0438\u0442\u044C", sending: "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430\u2026", sentToInstinct: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E \u0432 Instinct", sent: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E", soldOut: "\u041D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438", retry: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C", copy: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C", copied: "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E", copyFailed: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u043E", choose: (e2) => `\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 ${Q(e2)}`, chooseToCheckStock: (e2) => `\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 ${Q(e2)}, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043D\u0430\u043B\u0438\u0447\u0438\u0435`, soldOutIn: (e2) => `\u041D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438: ${e2}`, onlyLeftIn: (e2, t) => `\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ${e2}: ${t}`, inStockIn: (e2) => `\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438: ${e2}`, inStock: (e2) => `${e2} \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438`, valuesSoldOut: (e2) => `${e2.join(", ")} \u043D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438`, valueSoldOut: (e2, t) => `${e2}, \u043D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438${t ? ` (${t})` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2}: ${t}`, andMore: (e2) => ` \u0438 \u0435\u0449\u0451 ${e2}`, loadingState: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0433\u043E\u2026", savingState: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435\u2026", savedState: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435", unsavedState: "\u041D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E. \u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0442, \u043F\u043E\u043A\u0430 \u044D\u0442\u043E\u0442 File \u043E\u0442\u043A\u0440\u044B\u0442.", wakeAccepted: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E \u0432\u0430\u0448\u0435\u043C\u0443 \u0430\u0433\u0435\u043D\u0442\u0443", wakeWait: (e2) => `\u041F\u043E\u0434\u043E\u0436\u0434\u0438\u0442\u0435 ${e2} \u0441 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435.`, wakeRetryNow: "\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C.", wakeUnconfirmed: "\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0431\u0435\u0437 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0439 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438.", wakeForbidden: "\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u043A\u0430\u043A \u0432\u043B\u0430\u0434\u0435\u043B\u0435\u0446 File, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u044D\u0442\u043E \u0430\u0433\u0435\u043D\u0442\u0443.", wakeCanceled: "\u0417\u0430\u043F\u0440\u043E\u0441 \u043E\u0442\u043C\u0435\u043D\u0451\u043D. \u041C\u043E\u0436\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043D\u043E\u0432\u044B\u0439.", wakeFailed: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u043F\u0440\u043E\u0441.", wakeUnavailable: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0430\u0433\u0435\u043D\u0442\u0430 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.", listAdd: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043F\u0443\u043D\u043A\u0442", listItem: "\u041F\u0443\u043D\u043A\u0442", listDetail: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u044C", listNote: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0443", listMore: "\u0414\u0440\u0443\u0433\u0438\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F", listDelete: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C", listOpenLink: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443", listEdit: (e2) => `\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \xAB${e2}\xBB`, locale: "ru" };
  var Si = { myPick: "\u05D4\u05D1\u05D7\u05D9\u05E8\u05D4 \u05E9\u05DC\u05D9", recommended: "\u05DE\u05D5\u05DE\u05DC\u05E5", rangeLegend: "\u05DE\u05D9\u05E0\u05D9\u05DE\u05D5\u05DD \xB7 \u05E2\u05DB\u05E9\u05D9\u05D5 \xB7 \u05DE\u05E7\u05E1\u05D9\u05DE\u05D5\u05DD", noPhoto: "\u05D0\u05D9\u05DF \u05EA\u05DE\u05D5\u05E0\u05D4", noData: "\u05D0\u05D9\u05DF \u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05DC\u05D4\u05E6\u05D2\u05D4.", noMatches: "\u05D0\u05D9\u05DF \u05EA\u05D5\u05E6\u05D0\u05D5\u05EA.", chartData: "\u05D4\u05E6\u05D2\u05EA \u05E0\u05EA\u05D5\u05E0\u05D9 \u05D4\u05EA\u05E8\u05E9\u05D9\u05DD", observation: "\u05DE\u05D3\u05D9\u05D3\u05D4", observationNumber: (e2) => `\u05DE\u05D3\u05D9\u05D3\u05D4 ${e2}`, value: "\u05E2\u05E8\u05DA", noObservation: "\u05D0\u05D9\u05DF \u05DE\u05D3\u05D9\u05D3\u05D4", attribute: "\u05DE\u05D0\u05E4\u05D9\u05D9\u05DF", price: "\u05DE\u05D7\u05D9\u05E8", was: ", \u05D1\u05DE\u05E7\u05D5\u05DD ", close: "\u05E1\u05D2\u05D9\u05E8\u05D4", previousPhoto: "\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05E7\u05D5\u05D3\u05DE\u05EA", nextPhoto: "\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05D1\u05D0\u05D4", photoCount: (e2, t) => `${e2} \u05DE\u05EA\u05D5\u05DA ${t}`, photosOf: (e2) => `\u05EA\u05DE\u05D5\u05E0\u05D5\u05EA \u05E9\u05DC ${e2}`, fullScreen: (e2) => `${e2}, \u05DE\u05E1\u05DA \u05DE\u05DC\u05D0`, view: (e2) => `\u05D4\u05E6\u05D2\u05EA ${e2}`, viewAt: (e2) => `\u05DC\u05E6\u05E4\u05D9\u05D9\u05D4 \u05D1-${e2}`, buy: "\u05D1\u05D5\u05D0\u05D5 \u05E0\u05E7\u05E0\u05D4 \u05D0\u05EA \u05D6\u05D4", buyShort: "\u05DC\u05E7\u05E0\u05D5\u05EA", sending: "\u05E9\u05D5\u05DC\u05D7\u2026", sentToInstinct: "\u05E0\u05E9\u05DC\u05D7 \u05DC-Instinct", sent: "\u05E0\u05E9\u05DC\u05D7", soldOut: "\u05D0\u05D6\u05DC \u05DE\u05D4\u05DE\u05DC\u05D0\u05D9", retry: "\u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1", copy: "\u05D4\u05E2\u05EA\u05E7\u05D4", copied: "\u05D4\u05D5\u05E2\u05EA\u05E7", copyFailed: "\u05D4\u05D4\u05E2\u05EA\u05E7\u05D4 \u05E0\u05D7\u05E1\u05DE\u05D4", choose: (e2) => `\u05D1\u05D7\u05E8\u05D5 ${e2}`, chooseToCheckStock: (e2) => `\u05D1\u05D7\u05E8\u05D5 ${e2} \u05DB\u05D3\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05DE\u05DC\u05D0\u05D9`, soldOutIn: (e2) => `\u05D0\u05D6\u05DC \u05DE\u05D4\u05DE\u05DC\u05D0\u05D9 \u05D1-${e2}`, onlyLeftIn: (e2, t) => `\u05E0\u05E9\u05D0\u05E8\u05D5 \u05E8\u05E7 ${e2} \u05D1-${t}`, inStockIn: (e2) => `\u05D1\u05DE\u05DC\u05D0\u05D9 \u05D1-${e2}`, inStock: (e2) => `${e2} \u05D1\u05DE\u05DC\u05D0\u05D9`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "\u05D0\u05D6\u05DC\u05D5" : "\u05D0\u05D6\u05DC"}`, valueSoldOut: (e2, t) => `${e2}, \u05D0\u05D6\u05DC \u05DE\u05D4\u05DE\u05DC\u05D0\u05D9${t ? ` \u05D1-${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} \u05D1-${t}`, andMore: (e2) => ` \u05D5\u05E2\u05D5\u05D3 ${e2}`, loadingState: "\u05D8\u05D5\u05E2\u05DF \u05D0\u05EA \u05DE\u05D4 \u05E9\u05E0\u05E9\u05DE\u05E8\u2026", savingState: "\u05E9\u05D5\u05DE\u05E8\u2026", savedState: "\u05E0\u05E9\u05DE\u05E8 \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4", unsavedState: "\u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8. \u05D4\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05E0\u05E9\u05D0\u05E8\u05D9\u05DD \u05E8\u05E7 \u05DB\u05DC \u05E2\u05D5\u05D3 \u05D4-File \u05E4\u05EA\u05D5\u05D7.", wakeAccepted: "\u05E0\u05E9\u05DC\u05D7 \u05DC\u05E1\u05D5\u05DB\u05DF \u05E9\u05DC\u05DA", wakeWait: (e2) => `\u05D9\u05E9 \u05DC\u05D4\u05DE\u05EA\u05D9\u05DF ${e2} \u05E9\u05E0\u05D9\u05D5\u05EA \u05D5\u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1.`, wakeRetryNow: "\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1 \u05E2\u05DB\u05E9\u05D9\u05D5.", wakeUnconfirmed: "\u05D4\u05DE\u05E1\u05D9\u05E8\u05D4 \u05DC\u05D0 \u05D0\u05D5\u05E9\u05E8\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1 \u05DB\u05D3\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D1\u05DC\u05D9 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05E4\u05E2\u05DE\u05D9\u05D9\u05DD.", wakeForbidden: "\u05D9\u05E9 \u05DC\u05D4\u05EA\u05D7\u05D1\u05E8 \u05DB\u05D1\u05E2\u05DC\u05D9\u05DD \u05E9\u05DC \u05D4-File \u05DB\u05D3\u05D9 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D0\u05EA \u05D6\u05D4 \u05DC\u05E1\u05D5\u05DB\u05DF \u05E9\u05DC\u05DA.", wakeCanceled: "\u05D4\u05D1\u05E7\u05E9\u05D4 \u05D1\u05D5\u05D8\u05DC\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D1\u05E7\u05E9\u05D4 \u05D7\u05D3\u05E9\u05D4.", wakeFailed: "\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05E0\u05D5 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D0\u05EA \u05D4\u05D1\u05E7\u05E9\u05D4.", wakeUnavailable: "\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA \u05D4\u05E1\u05D5\u05DB\u05DF \u05DC\u05D0 \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05DB\u05D0\u05DF.", listAdd: "\u05D4\u05D5\u05E1\u05E4\u05EA \u05E4\u05E8\u05D9\u05D8", listItem: "\u05E4\u05E8\u05D9\u05D8", listDetail: "\u05D4\u05D5\u05E1\u05E4\u05EA \u05E4\u05E8\u05D8", listNote: "\u05D4\u05D5\u05E1\u05E4\u05EA \u05D4\u05E2\u05E8\u05D4", listMore: "\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA \u05E0\u05D5\u05E1\u05E4\u05D5\u05EA", listDelete: "\u05DE\u05D7\u05D9\u05E7\u05D4", listOpenLink: "\u05E4\u05EA\u05D9\u05D7\u05EA \u05D4\u05E7\u05D9\u05E9\u05D5\u05E8", listEdit: (e2) => `\u05E2\u05E8\u05D9\u05DB\u05EA ${e2}`, locale: "he" };
  var gl = { myPick: "\u0627\u062E\u062A\u064A\u0627\u0631\u064A", recommended: "\u0645\u0648\u0635\u0649 \u0628\u0647", rangeLegend: "\u0627\u0644\u0623\u062F\u0646\u0649 \xB7 \u0627\u0644\u062D\u0627\u0644\u064A \xB7 \u0627\u0644\u0623\u0639\u0644\u0649", noPhoto: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0635\u0648\u0631\u0629", noData: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0628\u064A\u0627\u0646\u0627\u062A \u0644\u0639\u0631\u0636\u0647\u0627.", noMatches: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C.", chartData: "\u0639\u0631\u0636 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0631\u0633\u0645", observation: "\u0642\u064A\u0627\u0633", observationNumber: (e2) => `\u0627\u0644\u0642\u064A\u0627\u0633 ${e2}`, value: "\u0627\u0644\u0642\u064A\u0645\u0629", noObservation: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0642\u064A\u0627\u0633", attribute: "\u0627\u0644\u062E\u0627\u0635\u064A\u0629", price: "\u0627\u0644\u0633\u0639\u0631", was: "\u060C \u0628\u062F\u0644\u064B\u0627 \u0645\u0646 ", close: "\u0625\u063A\u0644\u0627\u0642", previousPhoto: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629", nextPhoto: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629", photoCount: (e2, t) => `${e2} \u0645\u0646 ${t}`, photosOf: (e2) => `\u0635\u0648\u0631 ${e2}`, fullScreen: (e2) => `${e2}\u060C \u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629`, view: (e2) => `\u0639\u0631\u0636 ${e2}`, viewAt: (e2) => `\u0639\u0631\u0636 \u0644\u062F\u0649 ${e2}`, buy: "\u0644\u0646\u0634\u062A\u0631\u0650 \u0647\u0630\u0627", buyShort: "\u0634\u0631\u0627\u0621", sending: "\u062C\u0627\u0631\u064D \u0627\u0644\u0625\u0631\u0633\u0627\u0644\u2026", sentToInstinct: "\u0623\u064F\u0631\u0633\u0644 \u0625\u0644\u0649 Instinct", sent: "\u0623\u064F\u0631\u0633\u0644", soldOut: "\u0646\u0641\u062F", retry: "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629", copy: "\u0646\u0633\u062E", copied: "\u062A\u0645 \u0627\u0644\u0646\u0633\u062E", copyFailed: "\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0646\u0633\u062E", choose: (e2) => `\u0627\u062E\u062A\u0631 ${e2}`, chooseToCheckStock: (e2) => `\u0627\u062E\u062A\u0631 ${e2} \u0644\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062A\u0648\u0641\u0631`, soldOutIn: (e2) => `\u0646\u0641\u062F \u0641\u064A ${e2}`, onlyLeftIn: (e2, t) => `\u0628\u0642\u064A ${e2} \u0641\u0642\u0637 \u0641\u064A ${t}`, inStockIn: (e2) => `\u0645\u062A\u0648\u0641\u0631 \u0641\u064A ${e2}`, inStock: (e2) => `${e2} \u0645\u062A\u0648\u0641\u0631`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "\u0646\u0641\u062F\u062A" : "\u0646\u0641\u062F"}`, valueSoldOut: (e2, t) => `${e2}\u060C \u0646\u0641\u062F${t ? ` \u0641\u064A ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} \u0641\u064A ${t}`, andMore: (e2) => ` \u0648${e2} \u0623\u062E\u0631\u0649`, loadingState: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062D\u0627\u0644\u0629 \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629\u2026", savingState: "\u062C\u0627\u0631\u064D \u0627\u0644\u062D\u0641\u0638\u2026", savedState: "\u0645\u062D\u0641\u0648\u0638 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632", unsavedState: "\u063A\u064A\u0631 \u0645\u062D\u0641\u0648\u0638. \u062A\u0628\u0642\u0649 \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A \u0645\u0627 \u062F\u0627\u0645 \u0647\u0630\u0627 \u0627\u0644\u0640 File \u0645\u0641\u062A\u0648\u062D\u064B\u0627 \u0641\u0642\u0637.", wakeAccepted: "\u0623\u064F\u0631\u0633\u0644 \u0625\u0644\u0649 \u0648\u0643\u064A\u0644\u0643", wakeWait: (e2) => `\u0627\u0646\u062A\u0638\u0631 ${e2} \u062B\u0627\u0646\u064A\u0629\u060C \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.`, wakeRetryNow: "\u064A\u0645\u0643\u0646\u0643 \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0627\u0644\u0622\u0646.", wakeUnconfirmed: "\u0644\u0645 \u064A\u062A\u0623\u0643\u062F \u0627\u0644\u062A\u0633\u0644\u064A\u0645. \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0644\u0644\u062A\u062D\u0642\u0642 \u062F\u0648\u0646 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u0645\u0631\u062A\u064A\u0646.", wakeForbidden: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0628\u0635\u0641\u062A\u0643 \u0645\u0627\u0644\u0643 \u0627\u0644\u0640 File \u0644\u0625\u0631\u0633\u0627\u0644 \u0647\u0630\u0627 \u0625\u0644\u0649 \u0648\u0643\u064A\u0644\u0643.", wakeCanceled: "\u0623\u064F\u0644\u063A\u064A \u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628. \u064A\u0645\u0643\u0646\u0643 \u0625\u0631\u0633\u0627\u0644 \u0637\u0644\u0628 \u062C\u062F\u064A\u062F.", wakeFailed: "\u062A\u0639\u0630\u0651\u0631 \u0625\u0631\u0633\u0627\u0644 \u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628.", wakeUnavailable: "\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0627\u0644\u0648\u0643\u064A\u0644 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0647\u0646\u0627.", listAdd: "\u0625\u0636\u0627\u0641\u0629 \u0639\u0646\u0635\u0631", listItem: "\u0639\u0646\u0635\u0631", listDetail: "\u0625\u0636\u0627\u0641\u0629 \u062A\u0641\u0635\u064A\u0644", listNote: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0644\u0627\u062D\u0638\u0629", listMore: "\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0623\u062E\u0631\u0649", listDelete: "\u062D\u0630\u0641", listOpenLink: "\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637", listEdit: (e2) => `\u062A\u0639\u062F\u064A\u0644 ${e2}`, locale: "ar" };
  var vl = new Map(Object.entries({ en: gn, es: sl, fr: ll, de: cl, it: ul, pt: dl, ca: pl, nl: fl, ro: ml, ru: hl, he: Si, iw: Si, ar: gl }));
  function fr(e2) {
    return vl.get((e2 ?? "").toLowerCase().split("-")[0]) ?? gn;
  }
  var bl = /* @__PURE__ */ new Set(["he", "iw", "ar", "fa", "ur"]);
  function vn(e2) {
    return bl.has((e2 ?? "").toLowerCase().split("-")[0]) ? "rtl" : "auto";
  }
  var rt2 = (0, import_react4.createContext)(gn);
  function R2() {
    return (0, import_react4.useContext)(rt2);
  }
  function ot2(e2) {
    let t = (0, import_react4.useContext)(rt2);
    return e2 ? fr(e2) : t;
  }
  var xl = "root";
  var wl = "Region";
  var It = "Collection";
  var Ft = "Item";
  function Pi() {
    return { values: {}, nodes: { [xl]: { type: wl, props: {}, children: [] } } };
  }
  function kl(e2, t) {
    return Object.keys(e2.nodes).find((n) => e2.nodes[n].children.includes(t));
  }
  function Ri(e2, t) {
    let n = e2[t];
    delete e2[t];
    for (let r of n.children) Ri(e2, r);
  }
  function Vt(e2, t) {
    if (t.op === "set") return { ...e2, values: { ...e2.values, [t.key]: t.value } };
    if (t.op === "add") {
      if (e2.nodes[t.id]) return e2;
      let o = { ...e2.nodes, [t.id]: { type: t.type, props: t.props ?? {}, children: [] } };
      if (!t.parent) return { ...e2, nodes: o };
      let i = e2.nodes[t.parent], a = t.after ? i.children.indexOf(t.after) + 1 : i.children.length;
      return o[t.parent] = { ...i, children: [...i.children.slice(0, a), t.id, ...i.children.slice(a)] }, { ...e2, nodes: o };
    }
    if (t.op === "update") {
      let o = { ...e2.nodes[t.id].props };
      for (let [i, a] of Object.entries(t.props)) a === null ? delete o[i] : o[i] = a;
      return { ...e2, nodes: { ...e2.nodes, [t.id]: { ...e2.nodes[t.id], props: o } } };
    }
    if (!e2.nodes[t.id]) return e2;
    let n = { ...e2.nodes }, r = kl(e2, t.id);
    return r && (n[r] = { ...n[r], children: n[r].children.filter((o) => o !== t.id) }), Ri(n, t.id), { ...e2, nodes: n };
  }
  function He2(e2, t) {
    return e2 == null || t == null ? NaN : e2 < t ? -1 : e2 > t ? 1 : e2 >= t ? 0 : NaN;
  }
  function hr(e2, t) {
    return e2 == null || t == null ? NaN : t < e2 ? -1 : t > e2 ? 1 : t >= e2 ? 0 : NaN;
  }
  function wn(e2) {
    let t, n, r;
    e2.length !== 2 ? (t = He2, n = (s, l2) => He2(e2(s), l2), r = (s, l2) => e2(s) - l2) : (t = e2 === He2 || e2 === hr ? e2 : Ll, n = e2, r = e2);
    function o(s, l2, c = 0, u = s.length) {
      if (c < u) {
        if (t(l2, l2) !== 0) return u;
        do {
          let d = c + u >>> 1;
          n(s[d], l2) < 0 ? c = d + 1 : u = d;
        } while (c < u);
      }
      return c;
    }
    function i(s, l2, c = 0, u = s.length) {
      if (c < u) {
        if (t(l2, l2) !== 0) return u;
        do {
          let d = c + u >>> 1;
          n(s[d], l2) <= 0 ? c = d + 1 : u = d;
        } while (c < u);
      }
      return c;
    }
    function a(s, l2, c = 0, u = s.length) {
      let d = o(s, l2, c, u - 1);
      return d > c && r(s[d - 1], l2) > -r(s[d], l2) ? d - 1 : d;
    }
    return { left: o, center: a, right: i };
  }
  function Ll() {
    return 0;
  }
  function gr(e2) {
    return e2 === null ? NaN : +e2;
  }
  var Ti = wn(He2);
  var $i = Ti.right;
  var Ml = Ti.left;
  var Sl = wn(gr).center;
  var vr = $i;
  var it2 = class extends Map {
    constructor(t, n = Pl) {
      if (super(), Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: n } }), t != null) for (let [r, o] of t) this.set(r, o);
    }
    get(t) {
      return super.get(Oi(this, t));
    }
    has(t) {
      return super.has(Oi(this, t));
    }
    set(t, n) {
      return super.set(Cl(this, t), n);
    }
    delete(t) {
      return super.delete(Nl(this, t));
    }
  };
  function Oi({ _intern: e2, _key: t }, n) {
    let r = t(n);
    return e2.has(r) ? e2.get(r) : n;
  }
  function Cl({ _intern: e2, _key: t }, n) {
    let r = t(n);
    return e2.has(r) ? e2.get(r) : (e2.set(r, n), n);
  }
  function Nl({ _intern: e2, _key: t }, n) {
    let r = t(n);
    return e2.has(r) && (n = e2.get(r), e2.delete(r)), n;
  }
  function Pl(e2) {
    return e2 !== null && typeof e2 == "object" ? e2.valueOf() : e2;
  }
  var br = Math.sqrt(50);
  var yr = Math.sqrt(10);
  var xr = Math.sqrt(2);
  function kn(e2, t, n) {
    var r, o = -1, i, a, s;
    if (t = +t, e2 = +e2, n = +n, e2 === t && n > 0) return [e2];
    if ((r = t < e2) && (i = e2, e2 = t, t = i), (s = Ln(e2, t, n)) === 0 || !isFinite(s)) return [];
    if (s > 0) {
      let l2 = Math.round(e2 / s), c = Math.round(t / s);
      for (l2 * s < e2 && ++l2, c * s > t && --c, a = new Array(i = c - l2 + 1); ++o < i; ) a[o] = (l2 + o) * s;
    } else {
      s = -s;
      let l2 = Math.round(e2 * s), c = Math.round(t * s);
      for (l2 / s < e2 && ++l2, c / s > t && --c, a = new Array(i = c - l2 + 1); ++o < i; ) a[o] = (l2 + o) / s;
    }
    return r && a.reverse(), a;
  }
  function Ln(e2, t, n) {
    var r = (t - e2) / Math.max(0, n), o = Math.floor(Math.log(r) / Math.LN10), i = r / Math.pow(10, o);
    return o >= 0 ? (i >= br ? 10 : i >= yr ? 5 : i >= xr ? 2 : 1) * Math.pow(10, o) : -Math.pow(10, -o) / (i >= br ? 10 : i >= yr ? 5 : i >= xr ? 2 : 1);
  }
  function wr(e2, t, n) {
    var r = Math.abs(t - e2) / Math.max(0, n), o = Math.pow(10, Math.floor(Math.log(r) / Math.LN10)), i = r / o;
    return i >= br ? o *= 10 : i >= yr ? o *= 5 : i >= xr && (o *= 2), t < e2 ? -o : o;
  }
  function Mn(e2, t, n) {
    e2 = +e2, t = +t, n = (o = arguments.length) < 2 ? (t = e2, e2 = 0, 1) : o < 3 ? 1 : +n;
    for (var r = -1, o = Math.max(0, Math.ceil((t - e2) / n)) | 0, i = new Array(o); ++r < o; ) i[r] = e2 + r * n;
    return i;
  }
  function at2(e2, t) {
    switch (arguments.length) {
      case 0:
        break;
      case 1:
        this.range(e2);
        break;
      default:
        this.range(t).domain(e2);
        break;
    }
    return this;
  }
  var Ei = /* @__PURE__ */ Symbol("implicit");
  function Sn() {
    var e2 = new it2(), t = [], n = [], r = Ei;
    function o(i) {
      let a = e2.get(i);
      if (a === void 0) {
        if (r !== Ei) return r;
        e2.set(i, a = t.push(i) - 1);
      }
      return n[a % n.length];
    }
    return o.domain = function(i) {
      if (!arguments.length) return t.slice();
      t = [], e2 = new it2();
      for (let a of i) e2.has(a) || e2.set(a, t.push(a) - 1);
      return o;
    }, o.range = function(i) {
      return arguments.length ? (n = Array.from(i), o) : n.slice();
    }, o.unknown = function(i) {
      return arguments.length ? (r = i, o) : r;
    }, o.copy = function() {
      return Sn(t, n).unknown(r);
    }, at2.apply(o, arguments), o;
  }
  function Ht() {
    var e2 = Sn().unknown(void 0), t = e2.domain, n = e2.range, r = 0, o = 1, i, a, s = false, l2 = 0, c = 0, u = 0.5;
    delete e2.unknown;
    function d() {
      var p = t().length, f2 = o < r, g = f2 ? o : r, b = f2 ? r : o;
      i = (b - g) / Math.max(1, p - l2 + c * 2), s && (i = Math.floor(i)), g += (b - g - i * (p - l2)) * u, a = i * (1 - l2), s && (g = Math.round(g), a = Math.round(a));
      var m = Mn(p).map(function(v) {
        return g + i * v;
      });
      return n(f2 ? m.reverse() : m);
    }
    return e2.domain = function(p) {
      return arguments.length ? (t(p), d()) : t();
    }, e2.range = function(p) {
      return arguments.length ? ([r, o] = p, r = +r, o = +o, d()) : [r, o];
    }, e2.rangeRound = function(p) {
      return [r, o] = p, r = +r, o = +o, s = true, d();
    }, e2.bandwidth = function() {
      return a;
    }, e2.step = function() {
      return i;
    }, e2.round = function(p) {
      return arguments.length ? (s = !!p, d()) : s;
    }, e2.padding = function(p) {
      return arguments.length ? (l2 = Math.min(1, c = +p), d()) : l2;
    }, e2.paddingInner = function(p) {
      return arguments.length ? (l2 = Math.min(1, p), d()) : l2;
    }, e2.paddingOuter = function(p) {
      return arguments.length ? (c = +p, d()) : c;
    }, e2.align = function(p) {
      return arguments.length ? (u = Math.max(0, Math.min(1, p)), d()) : u;
    }, e2.copy = function() {
      return Ht(t(), [r, o]).round(s).paddingInner(l2).paddingOuter(c).align(u);
    }, at2.apply(d(), arguments);
  }
  function ve2(e2, t, n) {
    e2.prototype = t.prototype = n, n.constructor = e2;
  }
  function Me2(e2, t) {
    var n = Object.create(e2.prototype);
    for (var r in t) n[r] = t[r];
    return n;
  }
  function de2() {
  }
  var Se2 = 0.7;
  var ze2 = 1 / Se2;
  var st2 = "\\s*([+-]?\\d+)\\s*";
  var Bt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*";
  var ue2 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*";
  var Rl = /^#([0-9a-f]{3,8})$/;
  var Tl = new RegExp(`^rgb\\(${st2},${st2},${st2}\\)$`);
  var $l = new RegExp(`^rgb\\(${ue2},${ue2},${ue2}\\)$`);
  var Ol = new RegExp(`^rgba\\(${st2},${st2},${st2},${Bt}\\)$`);
  var El = new RegExp(`^rgba\\(${ue2},${ue2},${ue2},${Bt}\\)$`);
  var Al = new RegExp(`^hsl\\(${Bt},${ue2},${ue2}\\)$`);
  var Dl = new RegExp(`^hsla\\(${Bt},${ue2},${ue2},${Bt}\\)$`);
  var Ai = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 };
  ve2(de2, Ce2, { copy(e2) {
    return Object.assign(new this.constructor(), this, e2);
  }, displayable() {
    return this.rgb().displayable();
  }, hex: Di, formatHex: Di, formatHex8: Il, formatHsl: Fl, formatRgb: Ii, toString: Ii });
  function Di() {
    return this.rgb().formatHex();
  }
  function Il() {
    return this.rgb().formatHex8();
  }
  function Fl() {
    return zi(this).formatHsl();
  }
  function Ii() {
    return this.rgb().formatRgb();
  }
  function Ce2(e2) {
    var t, n;
    return e2 = (e2 + "").trim().toLowerCase(), (t = Rl.exec(e2)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Fi(t) : n === 3 ? new Z(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Cn(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Cn(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = Tl.exec(e2)) ? new Z(t[1], t[2], t[3], 1) : (t = $l.exec(e2)) ? new Z(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Ol.exec(e2)) ? Cn(t[1], t[2], t[3], t[4]) : (t = El.exec(e2)) ? Cn(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = Al.exec(e2)) ? Bi(t[1], t[2] / 100, t[3] / 100, 1) : (t = Dl.exec(e2)) ? Bi(t[1], t[2] / 100, t[3] / 100, t[4]) : Ai.hasOwnProperty(e2) ? Fi(Ai[e2]) : e2 === "transparent" ? new Z(NaN, NaN, NaN, 0) : null;
  }
  function Fi(e2) {
    return new Z(e2 >> 16 & 255, e2 >> 8 & 255, e2 & 255, 1);
  }
  function Cn(e2, t, n, r) {
    return r <= 0 && (e2 = t = n = NaN), new Z(e2, t, n, r);
  }
  function _t(e2) {
    return e2 instanceof de2 || (e2 = Ce2(e2)), e2 ? (e2 = e2.rgb(), new Z(e2.r, e2.g, e2.b, e2.opacity)) : new Z();
  }
  function lt2(e2, t, n, r) {
    return arguments.length === 1 ? _t(e2) : new Z(e2, t, n, r ?? 1);
  }
  function Z(e2, t, n, r) {
    this.r = +e2, this.g = +t, this.b = +n, this.opacity = +r;
  }
  ve2(Z, lt2, Me2(de2, { brighter(e2) {
    return e2 = e2 == null ? ze2 : Math.pow(ze2, e2), new Z(this.r * e2, this.g * e2, this.b * e2, this.opacity);
  }, darker(e2) {
    return e2 = e2 == null ? Se2 : Math.pow(Se2, e2), new Z(this.r * e2, this.g * e2, this.b * e2, this.opacity);
  }, rgb() {
    return this;
  }, clamp() {
    return new Z(_e2(this.r), _e2(this.g), _e2(this.b), Pn(this.opacity));
  }, displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  }, hex: Vi, formatHex: Vi, formatHex8: Vl, formatRgb: Hi, toString: Hi }));
  function Vi() {
    return `#${Be2(this.r)}${Be2(this.g)}${Be2(this.b)}`;
  }
  function Vl() {
    return `#${Be2(this.r)}${Be2(this.g)}${Be2(this.b)}${Be2((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
  }
  function Hi() {
    let e2 = Pn(this.opacity);
    return `${e2 === 1 ? "rgb(" : "rgba("}${_e2(this.r)}, ${_e2(this.g)}, ${_e2(this.b)}${e2 === 1 ? ")" : `, ${e2})`}`;
  }
  function Pn(e2) {
    return isNaN(e2) ? 1 : Math.max(0, Math.min(1, e2));
  }
  function _e2(e2) {
    return Math.max(0, Math.min(255, Math.round(e2) || 0));
  }
  function Be2(e2) {
    return e2 = _e2(e2), (e2 < 16 ? "0" : "") + e2.toString(16);
  }
  function Bi(e2, t, n, r) {
    return r <= 0 ? e2 = t = n = NaN : n <= 0 || n >= 1 ? e2 = t = NaN : t <= 0 && (e2 = NaN), new se2(e2, t, n, r);
  }
  function zi(e2) {
    if (e2 instanceof se2) return new se2(e2.h, e2.s, e2.l, e2.opacity);
    if (e2 instanceof de2 || (e2 = Ce2(e2)), !e2) return new se2();
    if (e2 instanceof se2) return e2;
    e2 = e2.rgb();
    var t = e2.r / 255, n = e2.g / 255, r = e2.b / 255, o = Math.min(t, n, r), i = Math.max(t, n, r), a = NaN, s = i - o, l2 = (i + o) / 2;
    return s ? (t === i ? a = (n - r) / s + (n < r) * 6 : n === i ? a = (r - t) / s + 2 : a = (t - n) / s + 4, s /= l2 < 0.5 ? i + o : 2 - i - o, a *= 60) : s = l2 > 0 && l2 < 1 ? 0 : a, new se2(a, s, l2, e2.opacity);
  }
  function zt(e2, t, n, r) {
    return arguments.length === 1 ? zi(e2) : new se2(e2, t, n, r ?? 1);
  }
  function se2(e2, t, n, r) {
    this.h = +e2, this.s = +t, this.l = +n, this.opacity = +r;
  }
  ve2(se2, zt, Me2(de2, { brighter(e2) {
    return e2 = e2 == null ? ze2 : Math.pow(ze2, e2), new se2(this.h, this.s, this.l * e2, this.opacity);
  }, darker(e2) {
    return e2 = e2 == null ? Se2 : Math.pow(Se2, e2), new se2(this.h, this.s, this.l * e2, this.opacity);
  }, rgb() {
    var e2 = this.h % 360 + (this.h < 0) * 360, t = isNaN(e2) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - r;
    return new Z(kr(e2 >= 240 ? e2 - 240 : e2 + 120, o, r), kr(e2, o, r), kr(e2 < 120 ? e2 + 240 : e2 - 120, o, r), this.opacity);
  }, clamp() {
    return new se2(_i(this.h), Nn(this.s), Nn(this.l), Pn(this.opacity));
  }, displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  }, formatHsl() {
    let e2 = Pn(this.opacity);
    return `${e2 === 1 ? "hsl(" : "hsla("}${_i(this.h)}, ${Nn(this.s) * 100}%, ${Nn(this.l) * 100}%${e2 === 1 ? ")" : `, ${e2})`}`;
  } }));
  function _i(e2) {
    return e2 = (e2 || 0) % 360, e2 < 0 ? e2 + 360 : e2;
  }
  function Nn(e2) {
    return Math.max(0, Math.min(1, e2 || 0));
  }
  function kr(e2, t, n) {
    return (e2 < 60 ? t + (n - t) * e2 / 60 : e2 < 180 ? n : e2 < 240 ? t + (n - t) * (240 - e2) / 60 : t) * 255;
  }
  var Rn = Math.PI / 180;
  var Tn = 180 / Math.PI;
  var $n = 18;
  var qi = 0.96422;
  var Wi = 1;
  var Ui = 0.82521;
  var ji = 4 / 29;
  var ct2 = 6 / 29;
  var Zi = 3 * ct2 * ct2;
  var Hl = ct2 * ct2 * ct2;
  function Ki(e2) {
    if (e2 instanceof pe2) return new pe2(e2.l, e2.a, e2.b, e2.opacity);
    if (e2 instanceof be2) return Gi(e2);
    e2 instanceof Z || (e2 = _t(e2));
    var t = Cr(e2.r), n = Cr(e2.g), r = Cr(e2.b), o = Lr((0.2225045 * t + 0.7168786 * n + 0.0606169 * r) / Wi), i, a;
    return t === n && n === r ? i = a = o : (i = Lr((0.4360747 * t + 0.3850649 * n + 0.1430804 * r) / qi), a = Lr((0.0139322 * t + 0.0971045 * n + 0.7141733 * r) / Ui)), new pe2(116 * o - 16, 500 * (i - o), 200 * (o - a), e2.opacity);
  }
  function ut2(e2, t, n, r) {
    return arguments.length === 1 ? Ki(e2) : new pe2(e2, t, n, r ?? 1);
  }
  function pe2(e2, t, n, r) {
    this.l = +e2, this.a = +t, this.b = +n, this.opacity = +r;
  }
  ve2(pe2, ut2, Me2(de2, { brighter(e2) {
    return new pe2(this.l + $n * (e2 ?? 1), this.a, this.b, this.opacity);
  }, darker(e2) {
    return new pe2(this.l - $n * (e2 ?? 1), this.a, this.b, this.opacity);
  }, rgb() {
    var e2 = (this.l + 16) / 116, t = isNaN(this.a) ? e2 : e2 + this.a / 500, n = isNaN(this.b) ? e2 : e2 - this.b / 200;
    return t = qi * Mr(t), e2 = Wi * Mr(e2), n = Ui * Mr(n), new Z(Sr(3.1338561 * t - 1.6168667 * e2 - 0.4906146 * n), Sr(-0.9787684 * t + 1.9161415 * e2 + 0.033454 * n), Sr(0.0719453 * t - 0.2289914 * e2 + 1.4052427 * n), this.opacity);
  } }));
  function Lr(e2) {
    return e2 > Hl ? Math.pow(e2, 1 / 3) : e2 / Zi + ji;
  }
  function Mr(e2) {
    return e2 > ct2 ? e2 * e2 * e2 : Zi * (e2 - ji);
  }
  function Sr(e2) {
    return 255 * (e2 <= 31308e-7 ? 12.92 * e2 : 1.055 * Math.pow(e2, 1 / 2.4) - 0.055);
  }
  function Cr(e2) {
    return (e2 /= 255) <= 0.04045 ? e2 / 12.92 : Math.pow((e2 + 0.055) / 1.055, 2.4);
  }
  function Bl(e2) {
    if (e2 instanceof be2) return new be2(e2.h, e2.c, e2.l, e2.opacity);
    if (e2 instanceof pe2 || (e2 = Ki(e2)), e2.a === 0 && e2.b === 0) return new be2(NaN, 0 < e2.l && e2.l < 100 ? 0 : NaN, e2.l, e2.opacity);
    var t = Math.atan2(e2.b, e2.a) * Tn;
    return new be2(t < 0 ? t + 360 : t, Math.sqrt(e2.a * e2.a + e2.b * e2.b), e2.l, e2.opacity);
  }
  function qt(e2, t, n, r) {
    return arguments.length === 1 ? Bl(e2) : new be2(e2, t, n, r ?? 1);
  }
  function be2(e2, t, n, r) {
    this.h = +e2, this.c = +t, this.l = +n, this.opacity = +r;
  }
  function Gi(e2) {
    if (isNaN(e2.h)) return new pe2(e2.l, 0, 0, e2.opacity);
    var t = e2.h * Rn;
    return new pe2(e2.l, Math.cos(t) * e2.c, Math.sin(t) * e2.c, e2.opacity);
  }
  ve2(be2, qt, Me2(de2, { brighter(e2) {
    return new be2(this.h, this.c, this.l + $n * (e2 ?? 1), this.opacity);
  }, darker(e2) {
    return new be2(this.h, this.c, this.l - $n * (e2 ?? 1), this.opacity);
  }, rgb() {
    return Gi(this).rgb();
  } }));
  var Qi = -0.14861;
  var Nr = 1.78277;
  var Pr = -0.29227;
  var On = -0.90649;
  var Wt = 1.97294;
  var Yi = Wt * On;
  var Xi = Wt * Nr;
  var Ji = Nr * Pr - On * Qi;
  function _l(e2) {
    if (e2 instanceof qe2) return new qe2(e2.h, e2.s, e2.l, e2.opacity);
    e2 instanceof Z || (e2 = _t(e2));
    var t = e2.r / 255, n = e2.g / 255, r = e2.b / 255, o = (Ji * r + Yi * t - Xi * n) / (Ji + Yi - Xi), i = r - o, a = (Wt * (n - o) - Pr * i) / On, s = Math.sqrt(a * a + i * i) / (Wt * o * (1 - o)), l2 = s ? Math.atan2(a, i) * Tn - 120 : NaN;
    return new qe2(l2 < 0 ? l2 + 360 : l2, s, o, e2.opacity);
  }
  function dt2(e2, t, n, r) {
    return arguments.length === 1 ? _l(e2) : new qe2(e2, t, n, r ?? 1);
  }
  function qe2(e2, t, n, r) {
    this.h = +e2, this.s = +t, this.l = +n, this.opacity = +r;
  }
  ve2(qe2, dt2, Me2(de2, { brighter(e2) {
    return e2 = e2 == null ? ze2 : Math.pow(ze2, e2), new qe2(this.h, this.s, this.l * e2, this.opacity);
  }, darker(e2) {
    return e2 = e2 == null ? Se2 : Math.pow(Se2, e2), new qe2(this.h, this.s, this.l * e2, this.opacity);
  }, rgb() {
    var e2 = isNaN(this.h) ? 0 : (this.h + 120) * Rn, t = +this.l, n = isNaN(this.s) ? 0 : this.s * t * (1 - t), r = Math.cos(e2), o = Math.sin(e2);
    return new Z(255 * (t + n * (Qi * r + Nr * o)), 255 * (t + n * (Pr * r + On * o)), 255 * (t + n * (Wt * r)), this.opacity);
  } }));
  function Rr(e2, t, n, r, o) {
    var i = e2 * e2, a = i * e2;
    return ((1 - 3 * e2 + 3 * i - a) * t + (4 - 6 * i + 3 * a) * n + (1 + 3 * e2 + 3 * i - 3 * a) * r + a * o) / 6;
  }
  function ea(e2) {
    var t = e2.length - 1;
    return function(n) {
      var r = n <= 0 ? n = 0 : n >= 1 ? (n = 1, t - 1) : Math.floor(n * t), o = e2[r], i = e2[r + 1], a = r > 0 ? e2[r - 1] : 2 * o - i, s = r < t - 1 ? e2[r + 2] : 2 * i - o;
      return Rr((n - r / t) * t, a, o, i, s);
    };
  }
  function ta(e2) {
    var t = e2.length;
    return function(n) {
      var r = Math.floor(((n %= 1) < 0 ? ++n : n) * t), o = e2[(r + t - 1) % t], i = e2[r % t], a = e2[(r + 1) % t], s = e2[(r + 2) % t];
      return Rr((n - r / t) * t, o, i, a, s);
    };
  }
  var pt2 = (e2) => () => e2;
  function na(e2, t) {
    return function(n) {
      return e2 + n * t;
    };
  }
  function zl(e2, t, n) {
    return e2 = Math.pow(e2, n), t = Math.pow(t, n) - e2, n = 1 / n, function(r) {
      return Math.pow(e2 + r * t, n);
    };
  }
  function ft2(e2, t) {
    var n = t - e2;
    return n ? na(e2, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n) : pt2(isNaN(e2) ? t : e2);
  }
  function ra(e2) {
    return (e2 = +e2) == 1 ? _ : function(t, n) {
      return n - t ? zl(t, n, e2) : pt2(isNaN(t) ? n : t);
    };
  }
  function _(e2, t) {
    var n = t - e2;
    return n ? na(e2, n) : pt2(isNaN(e2) ? t : e2);
  }
  var mt2 = (function e(t) {
    var n = ra(t);
    function r(o, i) {
      var a = n((o = lt2(o)).r, (i = lt2(i)).r), s = n(o.g, i.g), l2 = n(o.b, i.b), c = _(o.opacity, i.opacity);
      return function(u) {
        return o.r = a(u), o.g = s(u), o.b = l2(u), o.opacity = c(u), o + "";
      };
    }
    return r.gamma = e, r;
  })(1);
  function oa(e2) {
    return function(t) {
      var n = t.length, r = new Array(n), o = new Array(n), i = new Array(n), a, s;
      for (a = 0; a < n; ++a) s = lt2(t[a]), r[a] = s.r || 0, o[a] = s.g || 0, i[a] = s.b || 0;
      return r = e2(r), o = e2(o), i = e2(i), s.opacity = 1, function(l2) {
        return s.r = r(l2), s.g = o(l2), s.b = i(l2), s + "";
      };
    };
  }
  var ql = oa(ea);
  var Wl = oa(ta);
  function ia(e2, t) {
    t || (t = []);
    var n = e2 ? Math.min(t.length, e2.length) : 0, r = t.slice(), o;
    return function(i) {
      for (o = 0; o < n; ++o) r[o] = e2[o] * (1 - i) + t[o] * i;
      return r;
    };
  }
  function aa(e2) {
    return ArrayBuffer.isView(e2) && !(e2 instanceof DataView);
  }
  function sa(e2, t) {
    var n = t ? t.length : 0, r = e2 ? Math.min(n, e2.length) : 0, o = new Array(r), i = new Array(n), a;
    for (a = 0; a < r; ++a) o[a] = We2(e2[a], t[a]);
    for (; a < n; ++a) i[a] = t[a];
    return function(s) {
      for (a = 0; a < r; ++a) i[a] = o[a](s);
      return i;
    };
  }
  function la(e2, t) {
    var n = /* @__PURE__ */ new Date();
    return e2 = +e2, t = +t, function(r) {
      return n.setTime(e2 * (1 - r) + t * r), n;
    };
  }
  function Ne2(e2, t) {
    return e2 = +e2, t = +t, function(n) {
      return e2 * (1 - n) + t * n;
    };
  }
  function ca(e2, t) {
    var n = {}, r = {}, o;
    (e2 === null || typeof e2 != "object") && (e2 = {}), (t === null || typeof t != "object") && (t = {});
    for (o in t) o in e2 ? n[o] = We2(e2[o], t[o]) : r[o] = t[o];
    return function(i) {
      for (o in n) r[o] = n[o](i);
      return r;
    };
  }
  var $r = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g;
  var Tr = new RegExp($r.source, "g");
  function Ul(e2) {
    return function() {
      return e2;
    };
  }
  function jl(e2) {
    return function(t) {
      return e2(t) + "";
    };
  }
  function ua(e2, t) {
    var n = $r.lastIndex = Tr.lastIndex = 0, r, o, i, a = -1, s = [], l2 = [];
    for (e2 = e2 + "", t = t + ""; (r = $r.exec(e2)) && (o = Tr.exec(t)); ) (i = o.index) > n && (i = t.slice(n, i), s[a] ? s[a] += i : s[++a] = i), (r = r[0]) === (o = o[0]) ? s[a] ? s[a] += o : s[++a] = o : (s[++a] = null, l2.push({ i: a, x: Ne2(r, o) })), n = Tr.lastIndex;
    return n < t.length && (i = t.slice(n), s[a] ? s[a] += i : s[++a] = i), s.length < 2 ? l2[0] ? jl(l2[0].x) : Ul(t) : (t = l2.length, function(c) {
      for (var u = 0, d; u < t; ++u) s[(d = l2[u]).i] = d.x(c);
      return s.join("");
    });
  }
  function We2(e2, t) {
    var n = typeof t, r;
    return t == null || n === "boolean" ? pt2(t) : (n === "number" ? Ne2 : n === "string" ? (r = Ce2(t)) ? (t = r, mt2) : ua : t instanceof Ce2 ? mt2 : t instanceof Date ? la : aa(t) ? ia : Array.isArray(t) ? sa : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? ca : Ne2)(e2, t);
  }
  function Ut(e2, t) {
    return e2 = +e2, t = +t, function(n) {
      return Math.round(e2 * (1 - n) + t * n);
    };
  }
  function da(e2) {
    return function(t, n) {
      var r = e2((t = zt(t)).h, (n = zt(n)).h), o = _(t.s, n.s), i = _(t.l, n.l), a = _(t.opacity, n.opacity);
      return function(s) {
        return t.h = r(s), t.s = o(s), t.l = i(s), t.opacity = a(s), t + "";
      };
    };
  }
  var Or = da(ft2);
  var Er = da(_);
  function En(e2, t) {
    var n = _((e2 = ut2(e2)).l, (t = ut2(t)).l), r = _(e2.a, t.a), o = _(e2.b, t.b), i = _(e2.opacity, t.opacity);
    return function(a) {
      return e2.l = n(a), e2.a = r(a), e2.b = o(a), e2.opacity = i(a), e2 + "";
    };
  }
  function pa(e2) {
    return function(t, n) {
      var r = e2((t = qt(t)).h, (n = qt(n)).h), o = _(t.c, n.c), i = _(t.l, n.l), a = _(t.opacity, n.opacity);
      return function(s) {
        return t.h = r(s), t.c = o(s), t.l = i(s), t.opacity = a(s), t + "";
      };
    };
  }
  var Ar = pa(ft2);
  var Dr = pa(_);
  function fa(e2) {
    return (function t(n) {
      n = +n;
      function r(o, i) {
        var a = e2((o = dt2(o)).h, (i = dt2(i)).h), s = _(o.s, i.s), l2 = _(o.l, i.l), c = _(o.opacity, i.opacity);
        return function(u) {
          return o.h = a(u), o.s = s(u), o.l = l2(Math.pow(u, n)), o.opacity = c(u), o + "";
        };
      }
      return r.gamma = t, r;
    })(1);
  }
  var Ir = fa(ft2);
  var Fr = fa(_);
  function Vr(e2) {
    return function() {
      return e2;
    };
  }
  function Hr(e2) {
    return +e2;
  }
  var ma = [0, 1];
  function ht2(e2) {
    return e2;
  }
  function Br(e2, t) {
    return (t -= e2 = +e2) ? function(n) {
      return (n - e2) / t;
    } : Vr(isNaN(t) ? NaN : 0.5);
  }
  function Zl(e2, t) {
    var n;
    return e2 > t && (n = e2, e2 = t, t = n), function(r) {
      return Math.max(e2, Math.min(t, r));
    };
  }
  function Kl(e2, t, n) {
    var r = e2[0], o = e2[1], i = t[0], a = t[1];
    return o < r ? (r = Br(o, r), i = n(a, i)) : (r = Br(r, o), i = n(i, a)), function(s) {
      return i(r(s));
    };
  }
  function Gl(e2, t, n) {
    var r = Math.min(e2.length, t.length) - 1, o = new Array(r), i = new Array(r), a = -1;
    for (e2[r] < e2[0] && (e2 = e2.slice().reverse(), t = t.slice().reverse()); ++a < r; ) o[a] = Br(e2[a], e2[a + 1]), i[a] = n(t[a], t[a + 1]);
    return function(s) {
      var l2 = vr(e2, s, 1, r) - 1;
      return i[l2](o[l2](s));
    };
  }
  function ha(e2, t) {
    return t.domain(e2.domain()).range(e2.range()).interpolate(e2.interpolate()).clamp(e2.clamp()).unknown(e2.unknown());
  }
  function Yl() {
    var e2 = ma, t = ma, n = We2, r, o, i, a = ht2, s, l2, c;
    function u() {
      var p = Math.min(e2.length, t.length);
      return a !== ht2 && (a = Zl(e2[0], e2[p - 1])), s = p > 2 ? Gl : Kl, l2 = c = null, d;
    }
    function d(p) {
      return p == null || isNaN(p = +p) ? i : (l2 || (l2 = s(e2.map(r), t, n)))(r(a(p)));
    }
    return d.invert = function(p) {
      return a(o((c || (c = s(t, e2.map(r), Ne2)))(p)));
    }, d.domain = function(p) {
      return arguments.length ? (e2 = Array.from(p, Hr), u()) : e2.slice();
    }, d.range = function(p) {
      return arguments.length ? (t = Array.from(p), u()) : t.slice();
    }, d.rangeRound = function(p) {
      return t = Array.from(p), n = Ut, u();
    }, d.clamp = function(p) {
      return arguments.length ? (a = p ? true : ht2, u()) : a !== ht2;
    }, d.interpolate = function(p) {
      return arguments.length ? (n = p, u()) : n;
    }, d.unknown = function(p) {
      return arguments.length ? (i = p, d) : i;
    }, function(p, f2) {
      return r = p, o = f2, u();
    };
  }
  function _r() {
    return Yl()(ht2, ht2);
  }
  function ga(e2) {
    return Math.abs(e2 = Math.round(e2)) >= 1e21 ? e2.toLocaleString("en").replace(/,/g, "") : e2.toString(10);
  }
  function Ue2(e2, t) {
    if ((n = (e2 = t ? e2.toExponential(t - 1) : e2.toExponential()).indexOf("e")) < 0) return null;
    var n, r = e2.slice(0, n);
    return [r.length > 1 ? r[0] + r.slice(2) : r, +e2.slice(n + 1)];
  }
  function fe2(e2) {
    return e2 = Ue2(Math.abs(e2)), e2 ? e2[1] : NaN;
  }
  function va(e2, t) {
    return function(n, r) {
      for (var o = n.length, i = [], a = 0, s = e2[0], l2 = 0; o > 0 && s > 0 && (l2 + s + 1 > r && (s = Math.max(1, r - l2)), i.push(n.substring(o -= s, o + s)), !((l2 += s + 1) > r)); ) s = e2[a = (a + 1) % e2.length];
      return i.reverse().join(t);
    };
  }
  function ba(e2) {
    return function(t) {
      return t.replace(/[0-9]/g, function(n) {
        return e2[+n];
      });
    };
  }
  var Xl = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
  function Pe2(e2) {
    if (!(t = Xl.exec(e2))) throw new Error("invalid format: " + e2);
    var t;
    return new An({ fill: t[1], align: t[2], sign: t[3], symbol: t[4], zero: t[5], width: t[6], comma: t[7], precision: t[8] && t[8].slice(1), trim: t[9], type: t[10] });
  }
  Pe2.prototype = An.prototype;
  function An(e2) {
    this.fill = e2.fill === void 0 ? " " : e2.fill + "", this.align = e2.align === void 0 ? ">" : e2.align + "", this.sign = e2.sign === void 0 ? "-" : e2.sign + "", this.symbol = e2.symbol === void 0 ? "" : e2.symbol + "", this.zero = !!e2.zero, this.width = e2.width === void 0 ? void 0 : +e2.width, this.comma = !!e2.comma, this.precision = e2.precision === void 0 ? void 0 : +e2.precision, this.trim = !!e2.trim, this.type = e2.type === void 0 ? "" : e2.type + "";
  }
  An.prototype.toString = function() {
    return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
  };
  function ya(e2) {
    e: for (var t = e2.length, n = 1, r = -1, o; n < t; ++n) switch (e2[n]) {
      case ".":
        r = o = n;
        break;
      case "0":
        r === 0 && (r = n), o = n;
        break;
      default:
        if (!+e2[n]) break e;
        r > 0 && (r = 0);
        break;
    }
    return r > 0 ? e2.slice(0, r) + e2.slice(o + 1) : e2;
  }
  var zr;
  function xa(e2, t) {
    var n = Ue2(e2, t);
    if (!n) return e2 + "";
    var r = n[0], o = n[1], i = o - (zr = Math.max(-8, Math.min(8, Math.floor(o / 3))) * 3) + 1, a = r.length;
    return i === a ? r : i > a ? r + new Array(i - a + 1).join("0") : i > 0 ? r.slice(0, i) + "." + r.slice(i) : "0." + new Array(1 - i).join("0") + Ue2(e2, Math.max(0, t + i - 1))[0];
  }
  function qr(e2, t) {
    var n = Ue2(e2, t);
    if (!n) return e2 + "";
    var r = n[0], o = n[1];
    return o < 0 ? "0." + new Array(-o).join("0") + r : r.length > o + 1 ? r.slice(0, o + 1) + "." + r.slice(o + 1) : r + new Array(o - r.length + 2).join("0");
  }
  var Wr = { "%": (e2, t) => (e2 * 100).toFixed(t), b: (e2) => Math.round(e2).toString(2), c: (e2) => e2 + "", d: ga, e: (e2, t) => e2.toExponential(t), f: (e2, t) => e2.toFixed(t), g: (e2, t) => e2.toPrecision(t), o: (e2) => Math.round(e2).toString(8), p: (e2, t) => qr(e2 * 100, t), r: qr, s: xa, X: (e2) => Math.round(e2).toString(16).toUpperCase(), x: (e2) => Math.round(e2).toString(16) };
  function Ur(e2) {
    return e2;
  }
  var wa = Array.prototype.map;
  var ka = ["y", "z", "a", "f", "p", "n", "\xB5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
  function La(e2) {
    var t = e2.grouping === void 0 || e2.thousands === void 0 ? Ur : va(wa.call(e2.grouping, Number), e2.thousands + ""), n = e2.currency === void 0 ? "" : e2.currency[0] + "", r = e2.currency === void 0 ? "" : e2.currency[1] + "", o = e2.decimal === void 0 ? "." : e2.decimal + "", i = e2.numerals === void 0 ? Ur : ba(wa.call(e2.numerals, String)), a = e2.percent === void 0 ? "%" : e2.percent + "", s = e2.minus === void 0 ? "\u2212" : e2.minus + "", l2 = e2.nan === void 0 ? "NaN" : e2.nan + "";
    function c(d) {
      d = Pe2(d);
      var p = d.fill, f2 = d.align, g = d.sign, b = d.symbol, m = d.zero, v = d.width, L2 = d.comma, $ = d.precision, M2 = d.trim, T = d.type;
      T === "n" ? (L2 = true, T = "g") : Wr[T] || ($ === void 0 && ($ = 12), M2 = true, T = "g"), (m || p === "0" && f2 === "=") && (m = true, p = "0", f2 = "=");
      var j = b === "$" ? n : b === "#" && /[boxX]/.test(T) ? "0" + T.toLowerCase() : "", O2 = b === "$" ? r : /[%p]/.test(T) ? a : "", P2 = Wr[T], x2 = /[defgprs%]/.test(T);
      $ = $ === void 0 ? 6 : /[gprs]/.test(T) ? Math.max(1, Math.min(21, $)) : Math.max(0, Math.min(20, $));
      function S(C) {
        var B2 = j, y = O2, Y, Ot, Fe2;
        if (T === "c") y = P2(C) + y, C = "";
        else {
          C = +C;
          var Ve2 = C < 0 || 1 / C < 0;
          if (C = isNaN(C) ? l2 : P2(Math.abs(C), $), M2 && (C = ya(C)), Ve2 && +C == 0 && g !== "+" && (Ve2 = false), B2 = (Ve2 ? g === "(" ? g : s : g === "-" || g === "(" ? "" : g) + B2, y = (T === "s" ? ka[8 + zr / 3] : "") + y + (Ve2 && g === "(" ? ")" : ""), x2) {
            for (Y = -1, Ot = C.length; ++Y < Ot; ) if (Fe2 = C.charCodeAt(Y), 48 > Fe2 || Fe2 > 57) {
              y = (Fe2 === 46 ? o + C.slice(Y + 1) : C.slice(Y)) + y, C = C.slice(0, Y);
              break;
            }
          }
        }
        L2 && !m && (C = t(C, 1 / 0));
        var hn = B2.length + C.length + y.length, ge2 = hn < v ? new Array(v - hn + 1).join(p) : "";
        switch (L2 && m && (C = t(ge2 + C, ge2.length ? v - y.length : 1 / 0), ge2 = ""), f2) {
          case "<":
            C = B2 + C + y + ge2;
            break;
          case "=":
            C = B2 + ge2 + C + y;
            break;
          case "^":
            C = ge2.slice(0, hn = ge2.length >> 1) + B2 + C + y + ge2.slice(hn);
            break;
          default:
            C = ge2 + B2 + C + y;
            break;
        }
        return i(C);
      }
      return S.toString = function() {
        return d + "";
      }, S;
    }
    function u(d, p) {
      var f2 = c((d = Pe2(d), d.type = "f", d)), g = Math.max(-8, Math.min(8, Math.floor(fe2(p) / 3))) * 3, b = Math.pow(10, -g), m = ka[8 + g / 3];
      return function(v) {
        return f2(b * v) + m;
      };
    }
    return { format: c, formatPrefix: u };
  }
  var Dn;
  var In;
  var Fn;
  jr({ thousands: ",", grouping: [3], currency: ["$", ""] });
  function jr(e2) {
    return Dn = La(e2), In = Dn.format, Fn = Dn.formatPrefix, Dn;
  }
  function Zr(e2) {
    return Math.max(0, -fe2(Math.abs(e2)));
  }
  function Kr(e2, t) {
    return Math.max(0, Math.max(-8, Math.min(8, Math.floor(fe2(t) / 3))) * 3 - fe2(Math.abs(e2)));
  }
  function Gr(e2, t) {
    return e2 = Math.abs(e2), t = Math.abs(t) - e2, Math.max(0, fe2(t) - fe2(e2)) + 1;
  }
  function Yr(e2, t, n, r) {
    var o = wr(e2, t, n), i;
    switch (r = Pe2(r ?? ",f"), r.type) {
      case "s": {
        var a = Math.max(Math.abs(e2), Math.abs(t));
        return r.precision == null && !isNaN(i = Kr(o, a)) && (r.precision = i), Fn(r, a);
      }
      case "":
      case "e":
      case "g":
      case "p":
      case "r": {
        r.precision == null && !isNaN(i = Gr(o, Math.max(Math.abs(e2), Math.abs(t)))) && (r.precision = i - (r.type === "e"));
        break;
      }
      case "f":
      case "%": {
        r.precision == null && !isNaN(i = Zr(o)) && (r.precision = i - (r.type === "%") * 2);
        break;
      }
    }
    return In(r);
  }
  function Jl(e2) {
    var t = e2.domain;
    return e2.ticks = function(n) {
      var r = t();
      return kn(r[0], r[r.length - 1], n ?? 10);
    }, e2.tickFormat = function(n, r) {
      var o = t();
      return Yr(o[0], o[o.length - 1], n ?? 10, r);
    }, e2.nice = function(n) {
      n == null && (n = 10);
      var r = t(), o = 0, i = r.length - 1, a = r[o], s = r[i], l2, c, u = 10;
      for (s < a && (c = a, a = s, s = c, c = o, o = i, i = c); u-- > 0; ) {
        if (c = Ln(a, s, n), c === l2) return r[o] = a, r[i] = s, t(r);
        if (c > 0) a = Math.floor(a / c) * c, s = Math.ceil(s / c) * c;
        else if (c < 0) a = Math.ceil(a * c) / c, s = Math.floor(s * c) / c;
        else break;
        l2 = c;
      }
      return e2;
    }, e2;
  }
  function jt() {
    var e2 = _r();
    return e2.copy = function() {
      return ha(e2, jt());
    }, at2.apply(e2, arguments), Jl(e2);
  }
  var Xr = /* @__PURE__ */ new Date();
  var Jr = /* @__PURE__ */ new Date();
  function z2(e2, t, n, r) {
    function o(i) {
      return e2(i = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+i)), i;
    }
    return o.floor = (i) => (e2(i = /* @__PURE__ */ new Date(+i)), i), o.ceil = (i) => (e2(i = new Date(i - 1)), t(i, 1), e2(i), i), o.round = (i) => {
      let a = o(i), s = o.ceil(i);
      return i - a < s - i ? a : s;
    }, o.offset = (i, a) => (t(i = /* @__PURE__ */ new Date(+i), a == null ? 1 : Math.floor(a)), i), o.range = (i, a, s) => {
      let l2 = [];
      if (i = o.ceil(i), s = s == null ? 1 : Math.floor(s), !(i < a) || !(s > 0)) return l2;
      let c;
      do
        l2.push(c = /* @__PURE__ */ new Date(+i)), t(i, s), e2(i);
      while (c < i && i < a);
      return l2;
    }, o.filter = (i) => z2((a) => {
      if (a >= a) for (; e2(a), !i(a); ) a.setTime(a - 1);
    }, (a, s) => {
      if (a >= a) if (s < 0) for (; ++s <= 0; ) for (; t(a, -1), !i(a); ) ;
      else for (; --s >= 0; ) for (; t(a, 1), !i(a); ) ;
    }), n && (o.count = (i, a) => (Xr.setTime(+i), Jr.setTime(+a), e2(Xr), e2(Jr), Math.floor(n(Xr, Jr))), o.every = (i) => (i = Math.floor(i), !isFinite(i) || !(i > 0) ? null : i > 1 ? o.filter(r ? (a) => r(a) % i === 0 : (a) => o.count(0, a) % i === 0) : o)), o;
  }
  var je2 = z2((e2) => {
    e2.setTime(e2 - e2.getMilliseconds());
  }, (e2, t) => {
    e2.setTime(+e2 + t * 1e3);
  }, (e2, t) => (t - e2) / 1e3, (e2) => e2.getUTCSeconds());
  var Ma = je2.range;
  var Vn = z2((e2) => {
    e2.setTime(e2 - e2.getMilliseconds() - e2.getSeconds() * 1e3);
  }, (e2, t) => {
    e2.setTime(+e2 + t * 6e4);
  }, (e2, t) => (t - e2) / 6e4, (e2) => e2.getMinutes());
  var Ql = Vn.range;
  var Hn = z2((e2) => {
    e2.setUTCSeconds(0, 0);
  }, (e2, t) => {
    e2.setTime(+e2 + t * 6e4);
  }, (e2, t) => (t - e2) / 6e4, (e2) => e2.getUTCMinutes());
  var ec = Hn.range;
  var Bn = z2((e2) => {
    e2.setTime(e2 - e2.getMilliseconds() - e2.getSeconds() * 1e3 - e2.getMinutes() * 6e4);
  }, (e2, t) => {
    e2.setTime(+e2 + t * 36e5);
  }, (e2, t) => (t - e2) / 36e5, (e2) => e2.getHours());
  var tc = Bn.range;
  var _n = z2((e2) => {
    e2.setUTCMinutes(0, 0, 0);
  }, (e2, t) => {
    e2.setTime(+e2 + t * 36e5);
  }, (e2, t) => (t - e2) / 36e5, (e2) => e2.getUTCHours());
  var nc = _n.range;
  var zn = z2((e2) => e2.setHours(0, 0, 0, 0), (e2, t) => e2.setDate(e2.getDate() + t), (e2, t) => (t - e2 - (t.getTimezoneOffset() - e2.getTimezoneOffset()) * 6e4) / 864e5, (e2) => e2.getDate() - 1);
  var rc = zn.range;
  var qn = z2((e2) => {
    e2.setUTCHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setUTCDate(e2.getUTCDate() + t);
  }, (e2, t) => (t - e2) / 864e5, (e2) => e2.getUTCDate() - 1);
  var oc = qn.range;
  var Sa = z2((e2) => {
    e2.setUTCHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setUTCDate(e2.getUTCDate() + t);
  }, (e2, t) => (t - e2) / 864e5, (e2) => Math.floor(e2 / 864e5));
  var ic = Sa.range;
  function Ze2(e2) {
    return z2((t) => {
      t.setDate(t.getDate() - (t.getDay() + 7 - e2) % 7), t.setHours(0, 0, 0, 0);
    }, (t, n) => {
      t.setDate(t.getDate() + n * 7);
    }, (t, n) => (n - t - (n.getTimezoneOffset() - t.getTimezoneOffset()) * 6e4) / 6048e5);
  }
  var Zt = Ze2(0);
  var Ca = Ze2(1);
  var Na = Ze2(2);
  var Pa = Ze2(3);
  var Ra = Ze2(4);
  var Ta = Ze2(5);
  var $a = Ze2(6);
  var Oa = Zt.range;
  var sc = Ca.range;
  var lc = Na.range;
  var cc = Pa.range;
  var uc = Ra.range;
  var dc = Ta.range;
  var pc = $a.range;
  function Ke2(e2) {
    return z2((t) => {
      t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e2) % 7), t.setUTCHours(0, 0, 0, 0);
    }, (t, n) => {
      t.setUTCDate(t.getUTCDate() + n * 7);
    }, (t, n) => (n - t) / 6048e5);
  }
  var Kt = Ke2(0);
  var Ea = Ke2(1);
  var Aa = Ke2(2);
  var Da = Ke2(3);
  var Ia = Ke2(4);
  var Fa = Ke2(5);
  var Va = Ke2(6);
  var Ha = Kt.range;
  var fc = Ea.range;
  var mc = Aa.range;
  var hc = Da.range;
  var gc = Ia.range;
  var vc = Fa.range;
  var bc = Va.range;
  var Wn = z2((e2) => {
    e2.setDate(1), e2.setHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setMonth(e2.getMonth() + t);
  }, (e2, t) => t.getMonth() - e2.getMonth() + (t.getFullYear() - e2.getFullYear()) * 12, (e2) => e2.getMonth());
  var yc = Wn.range;
  var Un = z2((e2) => {
    e2.setUTCDate(1), e2.setUTCHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setUTCMonth(e2.getUTCMonth() + t);
  }, (e2, t) => t.getUTCMonth() - e2.getUTCMonth() + (t.getUTCFullYear() - e2.getUTCFullYear()) * 12, (e2) => e2.getUTCMonth());
  var xc = Un.range;
  var Gt = z2((e2) => {
    e2.setMonth(0, 1), e2.setHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setFullYear(e2.getFullYear() + t);
  }, (e2, t) => t.getFullYear() - e2.getFullYear(), (e2) => e2.getFullYear());
  Gt.every = (e2) => !isFinite(e2 = Math.floor(e2)) || !(e2 > 0) ? null : z2((t) => {
    t.setFullYear(Math.floor(t.getFullYear() / e2) * e2), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
  }, (t, n) => {
    t.setFullYear(t.getFullYear() + n * e2);
  });
  var wc = Gt.range;
  var Yt = z2((e2) => {
    e2.setUTCMonth(0, 1), e2.setUTCHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setUTCFullYear(e2.getUTCFullYear() + t);
  }, (e2, t) => t.getUTCFullYear() - e2.getUTCFullYear(), (e2) => e2.getUTCFullYear());
  Yt.every = (e2) => !isFinite(e2 = Math.floor(e2)) || !(e2 > 0) ? null : z2((t) => {
    t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e2) * e2), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
  }, (t, n) => {
    t.setUTCFullYear(t.getUTCFullYear() + n * e2);
  });
  var kc = Yt.range;
  function no(e2, t) {
    t.domain && ("nice" in e2 || "quantiles" in e2 || "padding" in e2, e2.domain(t.domain));
  }
  function ro(e2, t) {
    t.range && ("padding" in e2, e2.range(t.range));
  }
  function oo(e2, t) {
    "align" in e2 && "align" in t && typeof t.align < "u" && e2.align(t.align);
  }
  function io(e2, t) {
    "base" in e2 && "base" in t && typeof t.base < "u" && e2.base(t.base);
  }
  function ao(e2, t) {
    "clamp" in e2 && "clamp" in t && typeof t.clamp < "u" && e2.clamp(t.clamp);
  }
  function so(e2, t) {
    "constant" in e2 && "constant" in t && typeof t.constant < "u" && e2.constant(t.constant);
  }
  function lo(e2, t) {
    "exponent" in e2 && "exponent" in t && typeof t.exponent < "u" && e2.exponent(t.exponent);
  }
  var Ba = { lab: En, hcl: Ar, "hcl-long": Dr, hsl: Or, "hsl-long": Er, cubehelix: Ir, "cubehelix-long": Fr, rgb: mt2 };
  function co(e2) {
    switch (e2) {
      case "lab":
      case "hcl":
      case "hcl-long":
      case "hsl":
      case "hsl-long":
      case "cubehelix":
      case "cubehelix-long":
      case "rgb":
        return Ba[e2];
      default:
    }
    var t = e2.type, n = e2.gamma, r = Ba[t];
    return typeof n > "u" ? r : r.gamma(n);
  }
  function uo(e2, t) {
    if ("interpolate" in t && "interpolate" in e2 && typeof t.interpolate < "u") {
      var n = co(t.interpolate);
      e2.interpolate(n);
    }
  }
  var Lc = new Date(Date.UTC(2020, 1, 2, 3, 4, 5));
  var Mc = "%Y-%m-%d %H:%M";
  function po(e2) {
    var t = e2.tickFormat(1, Mc)(Lc);
    return t === "2020-02-02 03:04";
  }
  var _a = { day: zn, hour: Bn, minute: Vn, month: Wn, second: je2, week: Zt, year: Gt };
  var za = { day: qn, hour: _n, minute: Hn, month: Un, second: je2, week: Kt, year: Yt };
  function fo(e2, t) {
    if ("nice" in t && typeof t.nice < "u" && "nice" in e2) {
      var n = t.nice;
      if (typeof n == "boolean") n && e2.nice();
      else if (typeof n == "number") e2.nice(n);
      else {
        var r = e2, o = po(r);
        if (typeof n == "string") r.nice(o ? za[n] : _a[n]);
        else {
          var i = n.interval, a = n.step, s = (o ? za[i] : _a[i]).every(a);
          s != null && r.nice(s);
        }
      }
    }
  }
  function mo(e2, t) {
    "padding" in e2 && "padding" in t && typeof t.padding < "u" && e2.padding(t.padding), "paddingInner" in e2 && "paddingInner" in t && typeof t.paddingInner < "u" && e2.paddingInner(t.paddingInner), "paddingOuter" in e2 && "paddingOuter" in t && typeof t.paddingOuter < "u" && e2.paddingOuter(t.paddingOuter);
  }
  function ho(e2, t) {
    if (t.reverse) {
      var n = e2.range().slice().reverse();
      "padding" in e2, e2.range(n);
    }
  }
  function go(e2, t) {
    "round" in t && typeof t.round < "u" && (t.round && "interpolate" in t && typeof t.interpolate < "u" ? console.warn("[visx/scale/applyRound] ignoring round: scale config contains round and interpolate. only applying interpolate. config:", t) : "round" in e2 ? e2.round(t.round) : "interpolate" in e2 && t.round && e2.interpolate(Ut));
  }
  function vo(e2, t) {
    "unknown" in e2 && "unknown" in t && typeof t.unknown < "u" && e2.unknown(t.unknown);
  }
  function bo(e2, t) {
    if ("zero" in t && t.zero === true) {
      var n = e2.domain(), r = n[0], o = n[1], i = o < r, a = i ? [o, r] : [r, o], s = a[0], l2 = a[1], c = [Math.min(0, s), Math.max(0, l2)];
      e2.domain(i ? c.reverse() : c);
    }
  }
  var Sc = ["domain", "nice", "zero", "interpolate", "round", "range", "reverse", "align", "base", "clamp", "constant", "exponent", "padding", "unknown"];
  var Cc = { domain: no, nice: fo, zero: bo, interpolate: uo, round: go, align: oo, base: io, clamp: ao, constant: so, exponent: lo, padding: mo, range: ro, reverse: ho, unknown: vo };
  function Xt() {
    for (var e2 = arguments.length, t = new Array(e2), n = 0; n < e2; n++) t[n] = arguments[n];
    var r = new Set(t), o = Sc.filter(function(i) {
      return r.has(i);
    });
    return function(a, s) {
      return typeof s < "u" && o.forEach(function(l2) {
        Cc[l2](a, s);
      }), a;
    };
  }
  var Nc = Xt("domain", "range", "reverse", "align", "padding", "round");
  function jn(e2) {
    return Nc(Ht(), e2);
  }
  var Pc = Xt("domain", "range", "reverse", "clamp", "interpolate", "nice", "round", "zero");
  function Ge2(e2) {
    return Pc(jt(), e2);
  }
  var xo = Math.PI;
  var wo = 2 * xo;
  var Ye2 = 1e-6;
  var Rc = wo - Ye2;
  function ko() {
    this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "";
  }
  function qa() {
    return new ko();
  }
  ko.prototype = qa.prototype = { constructor: ko, moveTo: function(e2, t) {
    this._ += "M" + (this._x0 = this._x1 = +e2) + "," + (this._y0 = this._y1 = +t);
  }, closePath: function() {
    this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._ += "Z");
  }, lineTo: function(e2, t) {
    this._ += "L" + (this._x1 = +e2) + "," + (this._y1 = +t);
  }, quadraticCurveTo: function(e2, t, n, r) {
    this._ += "Q" + +e2 + "," + +t + "," + (this._x1 = +n) + "," + (this._y1 = +r);
  }, bezierCurveTo: function(e2, t, n, r, o, i) {
    this._ += "C" + +e2 + "," + +t + "," + +n + "," + +r + "," + (this._x1 = +o) + "," + (this._y1 = +i);
  }, arcTo: function(e2, t, n, r, o) {
    e2 = +e2, t = +t, n = +n, r = +r, o = +o;
    var i = this._x1, a = this._y1, s = n - e2, l2 = r - t, c = i - e2, u = a - t, d = c * c + u * u;
    if (o < 0) throw new Error("negative radius: " + o);
    if (this._x1 === null) this._ += "M" + (this._x1 = e2) + "," + (this._y1 = t);
    else if (d > Ye2) if (!(Math.abs(u * s - l2 * c) > Ye2) || !o) this._ += "L" + (this._x1 = e2) + "," + (this._y1 = t);
    else {
      var p = n - i, f2 = r - a, g = s * s + l2 * l2, b = p * p + f2 * f2, m = Math.sqrt(g), v = Math.sqrt(d), L2 = o * Math.tan((xo - Math.acos((g + d - b) / (2 * m * v))) / 2), $ = L2 / v, M2 = L2 / m;
      Math.abs($ - 1) > Ye2 && (this._ += "L" + (e2 + $ * c) + "," + (t + $ * u)), this._ += "A" + o + "," + o + ",0,0," + +(u * p > c * f2) + "," + (this._x1 = e2 + M2 * s) + "," + (this._y1 = t + M2 * l2);
    }
  }, arc: function(e2, t, n, r, o, i) {
    e2 = +e2, t = +t, n = +n, i = !!i;
    var a = n * Math.cos(r), s = n * Math.sin(r), l2 = e2 + a, c = t + s, u = 1 ^ i, d = i ? r - o : o - r;
    if (n < 0) throw new Error("negative radius: " + n);
    this._x1 === null ? this._ += "M" + l2 + "," + c : (Math.abs(this._x1 - l2) > Ye2 || Math.abs(this._y1 - c) > Ye2) && (this._ += "L" + l2 + "," + c), n && (d < 0 && (d = d % wo + wo), d > Rc ? this._ += "A" + n + "," + n + ",0,1," + u + "," + (e2 - a) + "," + (t - s) + "A" + n + "," + n + ",0,1," + u + "," + (this._x1 = l2) + "," + (this._y1 = c) : d > Ye2 && (this._ += "A" + n + "," + n + ",0," + +(d >= xo) + "," + u + "," + (this._x1 = e2 + n * Math.cos(o)) + "," + (this._y1 = t + n * Math.sin(o))));
  }, rect: function(e2, t, n, r) {
    this._ += "M" + (this._x0 = this._x1 = +e2) + "," + (this._y0 = this._y1 = +t) + "h" + +n + "v" + +r + "h" + -n + "Z";
  }, toString: function() {
    return this._;
  } };
  function Wa(e2) {
    this._context = e2;
  }
  Wa.prototype = { areaStart: function() {
    this._line = 0;
  }, areaEnd: function() {
    this._line = NaN;
  }, lineStart: function() {
    this._point = 0;
  }, lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  }, point: function(e2, t) {
    switch (e2 = +e2, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e2, t) : this._context.moveTo(e2, t);
        break;
      case 1:
        this._point = 2;
      default:
        this._context.lineTo(e2, t);
        break;
    }
  } };
  var Ga = Mi(yo());
  var Ya = Mi(yo());
  var Oc = ["className", "innerRef"];
  function No() {
    return No = Object.assign ? Object.assign.bind() : function(e2) {
      for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t];
        for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e2[r] = n[r]);
      }
      return e2;
    }, No.apply(this, arguments);
  }
  function Ec(e2, t) {
    if (e2 == null) return {};
    var n = {}, r = Object.keys(e2), o, i;
    for (i = 0; i < r.length; i++) o = r[i], !(t.indexOf(o) >= 0) && (n[o] = e2[o]);
    return n;
  }
  function Qt(e2) {
    var t = e2.className, n = e2.innerRef, r = Ec(e2, Oc);
    return import_react9.default.createElement("rect", No({ ref: n, className: (0, Ya.default)("visx-bar", t) }, r));
  }
  var vt = (0, import_react10.createContext)(null);
  function V(e2) {
    let t = (0, import_react10.useContext)(vt);
    return t === null ? {} : en(t, { mark: e2 });
  }
  function Po() {
    return (0, import_react10.useContext)(vt) === null ? {} : { "data-live-mark-text": "" };
  }
  function en(e2, t = {}) {
    return t.mark ? { "data-live-id": e2, "data-live-mark": t.mark } : { "data-live-id": e2 };
  }
  var ye2 = (e2, t = {}) => (0, import_jsx_runtime4.jsx)("path", { d: e2, vectorEffect: "non-scaling-stroke", ...t });
  var Ro = (e2) => (0, import_jsx_runtime4.jsx)("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true", children: e2 });
  var Ja = Ro(ye2("M6.25 6.25L17.75 17.75M17.75 6.25L6.25 17.75", { strokeLinecap: "round" }));
  var bt2 = Ro(ye2("M15.0002 20L8.4144 13.4142C7.63335 12.6332 7.63335 11.3669 8.4144 10.5858L15.0002 4", { strokeLinecap: "round", strokeLinejoin: "round" }));
  var yt = Ro(ye2("M9 4L15.5858 10.5858C16.3668 11.3668 16.3668 12.6331 15.5858 13.4142L9 20", { strokeLinecap: "round", strokeLinejoin: "round" }));
  var Qa = { photo: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "9", cy: "9", r: "2" }), (0, import_jsx_runtime4.jsx)("path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" })] }), food: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 2v20" }), (0, import_jsx_runtime4.jsx)("path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" })] }), poultry: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23" }), (0, import_jsx_runtime4.jsx)("path", { d: "m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59" })] }), meat: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3" }), (0, import_jsx_runtime4.jsx)("path", { d: "m18.5 6 2.19 4.5a6.48 6.48 0 0 1-2.29 7.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "12.5", cy: "8.5", r: "2.5" })] }), fish: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M18 12v.5" }), (0, import_jsx_runtime4.jsx)("path", { d: "M16 17.93a9.77 9.77 0 0 1 0-11.86" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33" }), (0, import_jsx_runtime4.jsx)("path", { d: "M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4" }), (0, import_jsx_runtime4.jsx)("path", { d: "m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98" })] }), salad: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M7 21h10" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1" }), (0, import_jsx_runtime4.jsx)("path", { d: "m13 12 4-4" }), (0, import_jsx_runtime4.jsx)("path", { d: "M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2" })] }), bowl: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 21h10" }), (0, import_jsx_runtime4.jsx)("path", { d: "M19.5 12 22 6" }), (0, import_jsx_runtime4.jsx)("path", { d: "M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62" }), (0, import_jsx_runtime4.jsx)("path", { d: "M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62" }), (0, import_jsx_runtime4.jsx)("path", { d: "M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62" })] }), bread: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M10.2 18H4.774a1.5 1.5 0 0 1-1.352-.97 11 11 0 0 1 .132-6.487" }), (0, import_jsx_runtime4.jsx)("path", { d: "M18 10.2V4.774a1.5 1.5 0 0 0-.97-1.352 11 11 0 0 0-6.486.132" }), (0, import_jsx_runtime4.jsx)("path", { d: "M18 5a4 3 0 0 1 4 3 2 2 0 0 1-2 2 10 10 0 0 0-5.139 1.42" }), (0, import_jsx_runtime4.jsx)("path", { d: "M5 18a3 4 0 0 0 3 4 2 2 0 0 0 2-2 10 10 0 0 1 1.42-5.14" }), (0, import_jsx_runtime4.jsx)("path", { d: "M8.709 2.554a10 10 0 0 0-6.155 6.155 1.5 1.5 0 0 0 .676 1.626l9.807 5.42a2 2 0 0 0 2.718-2.718l-5.42-9.807a1.5 1.5 0 0 0-1.626-.676" })] }), pizza: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "m12 14-1 1" }), (0, import_jsx_runtime4.jsx)("path", { d: "m13.75 18.25-1.25 1.42" }), (0, import_jsx_runtime4.jsx)("path", { d: "M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12" }), (0, import_jsx_runtime4.jsx)("path", { d: "M18.8 9.3a1 1 0 0 0 2.1 7.7" }), (0, import_jsx_runtime4.jsx)("path", { d: "M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z" })] }), sandwich: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777" }), (0, import_jsx_runtime4.jsx)("path", { d: "M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25" }), (0, import_jsx_runtime4.jsx)("path", { d: "M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9" }), (0, import_jsx_runtime4.jsx)("path", { d: "m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2" }), (0, import_jsx_runtime4.jsx)("rect", { width: "20", height: "4", x: "2", y: "11", rx: "1" })] }), dessert: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M16 13H3" }), (0, import_jsx_runtime4.jsx)("path", { d: "M16 17H3" }), (0, import_jsx_runtime4.jsx)("path", { d: "m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "9", cy: "7", r: "2" })] }), fruit: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M12 6.528V3a1 1 0 0 1 1-1h0" }), (0, import_jsx_runtime4.jsx)("path", { d: "M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21" })] }), vegetable: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M2.27 21.7s9.87-3.5 12.73-6.36a4.5 4.5 0 0 0-6.36-6.37C5.77 11.84 2.27 21.7 2.27 21.7zM8.64 14l-2.05-2.04M15.34 15l-2.46-2.46" }), (0, import_jsx_runtime4.jsx)("path", { d: "M22 9s-1.33-2-3.5-2C16.86 7 15 9 15 9s1.33 2 3.5 2S22 9 22 9z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M15 2s-2 1.33-2 3.5S15 9 15 9s2-1.84 2-3.5C17 3.33 15 2 15 2z" })] }), drink: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M5 8h14" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" }), (0, import_jsx_runtime4.jsx)("path", { d: "m12 8 1-6h2" })] }), coffee: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M10 2v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M14 2v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" }), (0, import_jsx_runtime4.jsx)("path", { d: "M6 2v2" })] }), wine: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M8 22h8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 10h10" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 15v7" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z" })] }), cocktail: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M8 22h8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 11v11" }), (0, import_jsx_runtime4.jsx)("path", { d: "m19 3-7 8-7-8Z" })] }), place: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "12", cy: "10", r: "3" })] }), hotel: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 4v6" }), (0, import_jsx_runtime4.jsx)("path", { d: "M2 18h20" })] }), home: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" })] }), building: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M10 12h4" }), (0, import_jsx_runtime4.jsx)("path", { d: "M10 8h4" }), (0, import_jsx_runtime4.jsx)("path", { d: "M14 21v-3a2 2 0 0 0-4 0v3" }), (0, import_jsx_runtime4.jsx)("path", { d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" })] }), flight: (0, import_jsx_runtime4.jsx)(import_jsx_runtime4.Fragment, { children: (0, import_jsx_runtime4.jsx)("path", { d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" }) }), car: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "7", cy: "17", r: "2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M9 17h6" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "17", cy: "17", r: "2" })] }), nature: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 16v6" }), (0, import_jsx_runtime4.jsx)("path", { d: "M13 19v3" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" })] }), product: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M16 10a4 4 0 0 1-8 0" }), (0, import_jsx_runtime4.jsx)("path", { d: "M3.103 6.034h17.794" }), (0, import_jsx_runtime4.jsx)("path", { d: "M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" })] }), clothing: (0, import_jsx_runtime4.jsx)(import_jsx_runtime4.Fragment, { children: (0, import_jsx_runtime4.jsx)("path", { d: "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" }) }), device: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 18h.01" })] }), furniture: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" }), (0, import_jsx_runtime4.jsx)("path", { d: "M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M4 18v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M20 18v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 4v9" })] }), gift: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M12 7v14" }), (0, import_jsx_runtime4.jsx)("path", { d: "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" }), (0, import_jsx_runtime4.jsx)("rect", { x: "3", y: "7", width: "18", height: "4", rx: "1" })] }), book: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M12 7v14" }), (0, import_jsx_runtime4.jsx)("path", { d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" })] }), person: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("circle", { cx: "12", cy: "8", r: "5" }), (0, import_jsx_runtime4.jsx)("path", { d: "M20 21a8 8 0 0 0-16 0" })] }), pet: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("circle", { cx: "11", cy: "4", r: "2" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "18", cy: "8", r: "2" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "20", cy: "16", r: "2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" })] }), music: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M9 18V5l12-2v13" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "6", cy: "18", r: "3" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "18", cy: "16", r: "3" })] }), event: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M13 5v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M13 17v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M13 11v2" })] }) };
  var Vc = Object.keys(Qa);
  function es(e2 = "photo") {
    let t = import_react13.Children.toArray(Qa[Vc.includes(e2) ? e2 : "photo"].props.children);
    return (0, import_jsx_runtime4.jsx)("svg", { className: "file-placeholder-icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", style: { "--file-strokes": t.length }, children: t.map((n, r) => (0, import_react13.cloneElement)(n, { pathLength: 1, style: { "--file-stroke": r } })) });
  }
  var Xe2 = (e2) => function({ size: n = 16, className: r }) {
    return (0, import_jsx_runtime4.jsx)("svg", { width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", className: r, "aria-hidden": "true", children: e2 });
  };
  var xt2 = Xe2(ye2("M18.25 15.25V5.75M18.25 5.75H8.75M18.25 5.75L6 18", { strokeLinecap: "round", strokeLinejoin: "round" }));
  var Yn = Xe2(ye2("M4.75 12.7768L10 19.25L19.25 4.75", { strokeLinecap: "round" }));
  var ts = Xe2(ye2("M15.25 8.75V4C15.25 3.30964 14.6904 2.75 14 2.75H4C3.30964 2.75 2.75 3.30964 2.75 4V14C2.75 14.6904 3.30964 15.25 4 15.25H8.75M10 8.75H20C20.6904 8.75 21.25 9.30964 21.25 10V20C21.25 20.6904 20.6904 21.25 20 21.25H10C9.30964 21.25 8.75 20.6904 8.75 20V10C8.75 9.30964 9.30964 8.75 10 8.75Z", { strokeLinecap: "round", strokeLinejoin: "round" }));
  var ns = Xe2((0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [ye2("M12 21.25C6.89137 21.25 2.75 17.1086 2.75 12C2.75 6.89137 6.89137 2.75 12 2.75C17.1086 2.75 21.25 6.89137 21.25 12", { strokeOpacity: 0.3 }), ye2("M21.25 12C21.25 17.1086 17.1086 21.25 12 21.25", { strokeLinecap: "round" })] }));
  var To = Xe2(ye2("M12 5.25V12M12 12V18.75M12 12H5.25M12 12H18.75", { strokeLinecap: "round" }));
  var rs = Xe2((0, import_jsx_runtime4.jsx)(import_jsx_runtime4.Fragment, { children: [3.75, 12, 20.25].map((e2) => (0, import_jsx_runtime4.jsx)("circle", { cx: e2, cy: "12", r: "1", fill: "currentColor", vectorEffect: "non-scaling-stroke" }, e2)) }));
  var os = Xe2((0, import_jsx_runtime4.jsx)("path", { d: "M13.3602 1.8549C12.8126 0.715033 11.1861 0.715035 10.6384 1.8549L8.26986 6.78487C8.26986 6.78487 8.26707 6.78867 8.26265 6.78925L2.81303 7.50272C1.55724 7.66713 1.04518 9.21568 1.97288 10.0903L5.95701 13.8466C5.9588 13.8483 5.95864 13.8502 5.95864 13.8502L4.95808 19.2169C4.72462 20.4691 6.04988 21.4152 7.15912 20.8172L11.9937 18.2111C11.9971 18.2093 12.0015 18.2093 12.0049 18.2111L16.8395 20.8172C17.9488 21.4152 19.274 20.4691 19.0406 19.2169L18.04 13.8502C18.04 13.8502 18.0398 13.8483 18.0416 13.8466L22.0258 10.0903C22.9535 9.21568 22.4414 7.66713 21.1856 7.50272L15.736 6.78925C15.7316 6.78867 15.7288 6.78487 15.7288 6.78487L13.3602 1.8549Z", fill: "currentColor", stroke: "none" }));
  function ne2({ variant: e2 = "secondary", compact: t = false, pill: n = false, selected: r, unavailable: o = false, states: i, state: a, className: s, children: l2, ...c }) {
    let u = ["file-button", t && "is-compact", n && "is-pill", o && "is-unavailable", s].filter(Boolean).join(" "), d = i && a !== void 0 ? { states: i, state: a } : null, p = d?.states[d.state];
    return (0, import_jsx_runtime5.jsx)("button", { type: "button", ...c, className: u, "data-variant": e2, "data-state": d?.state, "aria-pressed": r, disabled: o || c.disabled || p?.variant === "disabled", children: d ? (0, import_jsx_runtime5.jsx)(jc, { ...d }) : l2 });
  }
  function Je2({ label: e2, className: t, ...n }) {
    let r = R2();
    return (0, import_jsx_runtime5.jsx)(ne2, { variant: "ghost", ...n, className: ["file-close", t].filter(Boolean).join(" "), "aria-label": e2 ?? r.close, children: Ja });
  }
  var Wc = 320;
  var Uc = typeof window > "u" ? import_react15.useEffect : import_react15.useLayoutEffect;
  function is({ state: e2, className: t, hidden: n = false, faceRef: r }) {
    return (0, import_jsx_runtime5.jsxs)("span", { ref: r, className: t, "aria-hidden": n || void 0, children: [e2.icon, (0, import_jsx_runtime5.jsx)("span", { className: "file-button-label", children: e2.label }), e2.shortLabel && (0, import_jsx_runtime5.jsx)("span", { className: "file-button-label is-short", children: e2.shortLabel })] });
  }
  function jc({ states: e2, state: t }) {
    let n = (0, import_react15.useRef)(null), r = (0, import_react15.useRef)(null), o = (0, import_react15.useRef)(null), [i, a] = (0, import_react15.useState)(null);
    return Uc(() => {
      let s = r.current.offsetWidth, l2 = o.current;
      if (o.current = { state: t, width: s }, !l2 || l2.state === t) return;
      let c = n.current;
      c.style.width = `${l2.width}px`, c.offsetWidth, c.style.width = `${s}px`, a(l2.state);
      let u = setTimeout(() => {
        c.style.width = "", a(null);
      }, Wc);
      return () => clearTimeout(u);
    }, [t]), (0, import_jsx_runtime5.jsxs)("span", { ref: n, className: "file-button-slot", children: [i !== null && (0, import_jsx_runtime5.jsx)(is, { state: e2[i], className: "file-button-face is-leaving", hidden: true }, `leaving-${i}`), (0, import_jsx_runtime5.jsx)(is, { state: e2[t], className: i !== null ? "file-button-face is-entering" : "file-button-face", faceRef: r }, t)] });
  }
  function Eo({ href: e2, variant: t = "secondary", compact: n = false, pill: r = false, children: o }) {
    let i = tn(e2), a = V(), s = ["file-button", n && "is-compact", r && "is-pill"].filter(Boolean).join(" ");
    if (!i) return (0, import_jsx_runtime5.jsx)("span", { ...a, className: s, "data-variant": t, children: o });
    let l2 = /^(?:https?:|mailto:|tel:|\/\/)/i.test(i);
    return (0, import_jsx_runtime5.jsxs)("a", { ...a, className: s, "data-variant": t, href: i, target: l2 ? "_blank" : void 0, rel: "noopener noreferrer", children: [(0, import_jsx_runtime5.jsx)("span", { children: o }), l2 && (0, import_jsx_runtime5.jsx)(xt2, { size: 16 })] });
  }
  function wt(e2, t) {
    return (0, import_react16.useEffect)(() => {
      if (!t) return;
      let n = e2.current, r = n.ownerDocument.activeElement, o = !r.matches(":focus-visible"), i = [];
      for (let a = n.parentElement; a; a = a.parentElement) {
        let s = n.ownerDocument.defaultView.getComputedStyle(a);
        if (a !== n.ownerDocument.scrollingElement && !["auto", "scroll"].includes(s.overflowY)) continue;
        i.push({ element: a, overflow: a.style.getPropertyValue("overflow-y"), priority: a.style.getPropertyPriority("overflow-y"), gutter: a.style.getPropertyValue("scrollbar-gutter"), gutterPriority: a.style.getPropertyPriority("scrollbar-gutter") }), (a === n.ownerDocument.documentElement ? n.ownerDocument.defaultView.innerWidth - a.clientWidth : a.offsetWidth - a.clientWidth - parseFloat(s.borderLeftWidth) - parseFloat(s.borderRightWidth)) > 0 && !s.scrollbarGutter.includes("stable") && a.style.setProperty("scrollbar-gutter", "stable", "important"), a.style.setProperty("overflow-y", "hidden", "important");
      }
      return n.showModal(), n.focus({ preventScroll: true }), () => {
        n.close();
        for (let { element: a, overflow: s, priority: l2, gutter: c, gutterPriority: u } of i) a.style.setProperty("overflow-y", s, l2), a.style.setProperty("scrollbar-gutter", c, u);
        r.isConnected && (o && (r.setAttribute("data-quiet-focus", ""), r.addEventListener("blur", () => r.removeAttribute("data-quiet-focus"), { once: true })), r.focus({ preventScroll: true }));
      };
    }, [e2, t]), (0, import_react16.useCallback)((n) => {
      let r = e2.current;
      r.hasAttribute("data-leaving") || (r.setAttribute("data-leaving", ""), Promise.allSettled(r.getAnimations().map((o) => o.finished)).then(n));
    }, [e2]);
  }
  var nn = { scale: 1, x: 0, y: 0 };
  var ps = (e2) => Math.min(4, Math.max(1, e2));
  var cs = (e2, t) => Math.min(t, Math.max(-t, e2));
  var us = (e2, t) => Math.hypot(e2.x - t.x, e2.y - t.y);
  var ds = (e2, t) => ({ x: (e2.x + t.x) / 2, y: (e2.y + t.y) / 2 });
  function eu(e2, t, n) {
    let r = ps(t.scale), o = r === 1 ? nn : { scale: r, x: cs(t.x, e2.offsetWidth * (r - 1) / 2), y: cs(t.y, e2.offsetHeight * (r - 1) / 2) };
    return e2.style.transition = n ? "transform 200ms ease-out" : "none", e2.style.transform = `translate(${o.x}px, ${o.y}px) scale(${o.scale})`, o;
  }
  function Do(e2, t, n, r) {
    let o = e2.parentElement.getBoundingClientRect(), i = { x: o.left + e2.offsetLeft + e2.offsetWidth / 2, y: o.top + e2.offsetTop + e2.offsetHeight / 2 }, a = ps(t), s = a / r.scale;
    return { scale: a, x: r.x + (n.x - i.x - r.x) * (1 - s), y: r.y + (n.y - i.y - r.y) * (1 - s) };
  }
  function xe2({ photos: e2, start: t, title: n, detail: r, onClose: o }) {
    let i = R2(), a = (0, import_react14.useRef)(null), s = (0, import_react14.useRef)(null), l2 = (0, import_react14.useRef)(nn), c = (0, import_react14.useRef)(/* @__PURE__ */ new Map()), u = (0, import_react14.useRef)(null), d = (0, import_react14.useRef)(null), [p, f2] = (0, import_react14.useState)(t), [g, b] = (0, import_react14.useState)(false), m = wt(a, true), v = () => m(o), L2 = (0, import_react14.useCallback)((x2, S) => {
      l2.current = eu(s.current, x2, S), b(l2.current.scale > 1);
    }, []);
    (0, import_react14.useEffect)(() => {
      let x2 = a.current, S = (C) => {
        C.preventDefault(), C.ctrlKey ? L2(Do(s.current, l2.current.scale * Math.exp(-C.deltaY * 0.01), { x: C.clientX, y: C.clientY }, l2.current), false) : l2.current.scale > 1 && L2({ ...l2.current, x: l2.current.x - C.deltaX, y: l2.current.y - C.deltaY }, false);
      };
      return x2.addEventListener("wheel", S, { passive: false }), () => x2.removeEventListener("wheel", S);
    }, [L2]), (0, import_react14.useEffect)(() => {
      let x2 = a.current, S = x2.ownerDocument.activeElement;
      g && S !== x2 && x2.contains(S) && x2.focus({ preventScroll: true });
    }, [g]), (0, import_react14.useEffect)(() => {
      let x2 = a.current, S = x2.ownerDocument.activeElement;
      (!S || !x2.contains(S) || S.matches(":disabled")) && x2.focus({ preventScroll: true });
    }, [p]);
    let $ = (x2) => {
      let S = Math.min(e2.length - 1, Math.max(0, p + x2));
      S !== p && (l2.current = nn, b(false), f2(S));
    }, M2 = (x2) => {
      let S = x2.target;
      if (S.closest("button")) return;
      let C = S.closest(".file-viewer-stage") ? d.current : "outside";
      d.current = null, !(C === null || C === "handled") && (l2.current.scale > 1 ? L2(nn, true) : C === "outside" && v());
    }, T = (x2) => {
      if (x2.target.closest("button")) return;
      x2.preventDefault(), d.current = null;
      try {
        x2.currentTarget.setPointerCapture(x2.pointerId);
      } catch {
      }
      c.current.set(x2.pointerId, { x: x2.clientX, y: x2.clientY });
      let [S, C] = [...c.current.values()];
      c.current.size === 1 ? u.current = { type: l2.current.scale > 1 ? "pan" : "swipe", start: S, origin: l2.current, time: Date.now(), onPhoto: x2.target === s.current } : c.current.size === 2 && (u.current = { type: "pinch", distance: us(S, C), middle: ds(S, C), origin: l2.current });
    }, j = (x2) => {
      let S = u.current;
      if (!S || !c.current.has(x2.pointerId)) return;
      c.current.set(x2.pointerId, { x: x2.clientX, y: x2.clientY });
      let [C, B2] = [...c.current.values()];
      if (S.type === "pinch" && B2) {
        let y = ds(C, B2);
        L2(Do(s.current, S.origin.scale * us(C, B2) / S.distance, y, { scale: S.origin.scale, x: S.origin.x + y.x - S.middle.x, y: S.origin.y + y.y - S.middle.y }), false);
      } else S.type === "pan" && L2({ scale: l2.current.scale, x: S.origin.x + x2.clientX - S.start.x, y: S.origin.y + x2.clientY - S.start.y }, false);
    }, O2 = (x2) => {
      if (!c.current.delete(x2.pointerId)) return;
      let S = u.current, [C] = [...c.current.values()];
      if (C) {
        S?.type === "pinch" && (u.current = { type: "pan", start: C, origin: l2.current, time: Date.now(), onPhoto: true, afterPinch: true });
        return;
      }
      if (u.current = null, !S) return;
      if (S.type === "pinch" || S.afterPinch) {
        l2.current.scale < 1.05 && L2(nn, true);
        return;
      }
      let B2 = { x: x2.clientX - S.start.x, y: x2.clientY - S.start.y }, y = Date.now();
      if (Math.hypot(B2.x, B2.y) < 10 && y - S.time < 300) {
        S.onPhoto && l2.current.scale === 1 ? (d.current = "handled", L2(Do(s.current, 4, { x: x2.clientX, y: x2.clientY }, l2.current), true)) : d.current = S.onPhoto ? "photo" : "outside";
        return;
      }
      S.type === "swipe" && Math.abs(B2.x) > 40 && Math.abs(B2.x) > Math.abs(B2.y) && $(B2.x < 0 ? 1 : -1);
    }, P2 = e2[p];
    return (0, import_jsx_runtime6.jsxs)("dialog", { ref: a, className: "file-viewer", "data-zoomed": g || void 0, "aria-label": i.photosOf(n), tabIndex: -1, onClick: M2, onCancel: (x2) => {
      x2.preventDefault(), x2.stopPropagation(), v();
    }, onKeyDown: (x2) => {
      x2.key === "Escape" ? (x2.preventDefault(), x2.stopPropagation(), v()) : (x2.key === "ArrowRight" || x2.key === "ArrowLeft") && (x2.preventDefault(), $(x2.key === "ArrowRight" ? 1 : -1));
    }, children: [(0, import_jsx_runtime6.jsx)("div", { className: "file-viewer-bar", children: (0, import_jsx_runtime6.jsx)(Je2, { className: "file-viewer-button", onClick: v }) }), (0, import_jsx_runtime6.jsx)("div", { className: "file-viewer-stage", onPointerDown: T, onPointerMove: j, onPointerUp: O2, onPointerCancel: O2, onDragStart: (x2) => x2.preventDefault(), children: (0, import_jsx_runtime6.jsx)("img", { ref: s, src: P2.src, alt: P2.alt, draggable: false }, P2.src) }), (0, import_jsx_runtime6.jsxs)("div", { className: "file-viewer-footer", children: [e2.length > 1 && (0, import_jsx_runtime6.jsxs)("div", { className: "file-viewer-steps", children: [(0, import_jsx_runtime6.jsx)(ne2, { variant: "ghost", className: "file-viewer-button", "aria-label": i.previousPhoto, disabled: p === 0, onClick: () => $(-1), children: bt2 }), (0, import_jsx_runtime6.jsx)("span", { className: "file-viewer-count", "aria-live": "polite", children: i.photoCount(p + 1, e2.length) }), (0, import_jsx_runtime6.jsx)(ne2, { variant: "ghost", className: "file-viewer-button", "aria-label": i.nextPhoto, disabled: p === e2.length - 1, onClick: () => $(1), children: yt })] }), (0, import_jsx_runtime6.jsxs)("span", { className: "file-viewer-title", children: [n, r && ` \xB7 ${r}`] })] })] });
  }
  var Lt = ["pointerdown", "wheel", "touchstart"];
  function ms({ atStart: e2, atEnd: t, onPrevious: n, onNext: r }) {
    let o = R2();
    return (0, import_jsx_runtime7.jsxs)("div", { className: "file-strip-arrows", children: [(0, import_jsx_runtime7.jsx)("button", { type: "button", className: "file-strip-arrow", "aria-label": o.previousPhoto, disabled: e2, onClick: n, children: bt2 }), (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "file-strip-arrow", "aria-label": o.nextPhoto, disabled: t, onClick: r, children: yt })] });
  }
  function ru(e2) {
    let [t, n] = (0, import_react17.useState)(null), r = (0, import_react17.useRef)(null);
    (0, import_react17.useEffect)(() => {
      let i = e2.current, a = i.ownerDocument.defaultView, s = () => {
        r.current = null;
      }, l2 = () => {
        r.current !== null && Math.abs(i.scrollLeft - r.current) < 2 && s();
        let c = i.scrollWidth - i.clientWidth;
        n(c < 2 ? null : { atStart: i.scrollLeft < 2, atEnd: i.scrollLeft > c - 2 });
      };
      l2(), i.addEventListener("scroll", l2, { passive: true });
      for (let c of Lt) i.addEventListener(c, s, { passive: true });
      return i.addEventListener("load", l2, true), a.addEventListener("resize", l2), () => {
        i.removeEventListener("scroll", l2);
        for (let c of Lt) i.removeEventListener(c, s);
        i.removeEventListener("load", l2, true), a.removeEventListener("resize", l2);
      };
    }, [e2]);
    let o = (i) => {
      let a = e2.current, s = [...a.children], l2 = s.map((p) => p.offsetLeft - s[0].offsetLeft), c = r.current ?? a.scrollLeft, u = i > 0 ? l2.find((p) => p > c + 2) : [...l2].reverse().find((p) => p < c - 2), d = Math.min(a.scrollWidth - a.clientWidth, Math.max(0, u ?? (i > 0 ? a.scrollWidth : 0)));
      r.current = d, a.scrollTo({ left: d, behavior: "smooth" });
    };
    return t && { ...t, onPrevious: () => o(-1), onNext: () => o(1) };
  }
  function Qn({ bleed: e2, className: t, children: n, ...r }) {
    let o = (0, import_react17.useRef)(null), i = ru(o);
    return (0, import_jsx_runtime7.jsxs)("div", { className: "file-strip", "data-bleed": e2 || void 0, children: [(0, import_jsx_runtime7.jsx)("div", { ref: o, ...r, className: [t, e2 && "file-bleed"].filter(Boolean).join(" "), children: n }), i && (0, import_jsx_runtime7.jsx)(ms, { ...i })] });
  }
  function Te2() {
    let e2 = (0, import_react18.useRef)(null), t = (0, import_react18.useRef)(false), n = (r) => {
      e2.current?.pointerId === r.pointerId && (e2.current = null, delete r.currentTarget.dataset.dragging, r.currentTarget.hasPointerCapture(r.pointerId) && r.currentTarget.releasePointerCapture(r.pointerId));
    };
    return { "data-drag-scroll": "", onPointerEnter: (r) => {
      r.currentTarget.toggleAttribute("data-can-drag", r.pointerType === "mouse" && r.currentTarget.scrollWidth > r.currentTarget.clientWidth);
    }, onPointerDown: (r) => {
      t.current = false, !(r.pointerType !== "mouse" || r.button !== 0 || r.currentTarget.scrollWidth <= r.currentTarget.clientWidth) && r.target.closest("[data-drag-scroll], dialog") === r.currentTarget && (e2.current = { pointerId: r.pointerId, startX: r.clientX, scrollLeft: r.currentTarget.scrollLeft, active: false });
    }, onPointerMove: (r) => {
      let o = e2.current;
      if (!o || o.pointerId !== r.pointerId) return;
      let i = r.clientX - o.startX;
      !o.active && Math.abs(i) < 5 || (o.active || (o.active = true, t.current = true, r.currentTarget.dataset.dragging = "", r.currentTarget.setPointerCapture(r.pointerId)), r.preventDefault(), r.currentTarget.scrollLeft = o.scrollLeft - i);
    }, onPointerUp: n, onPointerCancel: n, onLostPointerCapture: n, onPointerLeave: () => {
      e2.current?.active || (e2.current = null);
    }, onDragStart: (r) => r.preventDefault(), onClickCapture: (r) => {
      !t.current || r.detail === 0 || (t.current = false, r.preventDefault(), r.stopPropagation());
    } };
  }
  function K(e2) {
    return { objectFit: e2.fit, objectPosition: e2.position, backgroundColor: e2.background };
  }
  function Io({ icon: e2 }) {
    return (0, import_jsx_runtime8.jsx)("span", { className: "file-placeholder", "aria-hidden": "true", children: es(e2) });
  }
  function cu({ children: e2, width: t = "fluid", className: n, ...r }) {
    return (0, import_jsx_runtime8.jsx)(rt2.Provider, { value: ot2(r.lang), children: (0, import_jsx_runtime8.jsx)("main", { dir: vn(r.lang), ...r, className: n ? `file-card ${n}` : "file-card", "data-width": t, children: e2 }) });
  }
  var uu = ["https:", "http:", "mailto:", "tel:"];
  function tn(e2) {
    if (/^[#./]/.test(e2)) return e2;
    try {
      return uu.includes(new URL(e2).protocol) ? e2 : void 0;
    } catch {
      return;
    }
  }
  function Fo({ title: e2, fact: t, factKnown: n = false, intro: r }) {
    return (0, import_jsx_runtime8.jsxs)("header", { ...V(), className: "file-header", children: [(0, import_jsx_runtime8.jsx)("h1", { className: "file-title", children: e2 }), t && (0, import_jsx_runtime8.jsx)("p", { className: n ? "file-fact is-known" : "file-fact", children: t }), r && (0, import_jsx_runtime8.jsx)("p", { className: "file-intro", children: r })] });
  }
  function Vo({ label: e2, heading: t = false, children: n }) {
    let r = import_react12.default.useId();
    return (0, import_jsx_runtime8.jsxs)("section", { ...V("loop"), className: "file-group", "aria-labelledby": r, children: [typeof t == "string" ? (0, import_jsx_runtime8.jsxs)("hgroup", { className: "file-group-head", children: [(0, import_jsx_runtime8.jsx)("p", { className: "file-group-label", children: e2 }), (0, import_jsx_runtime8.jsx)("h2", { id: r, className: "file-group-heading", children: t })] }) : (0, import_jsx_runtime8.jsx)("h2", { id: r, className: t ? "file-group-heading" : "file-group-label", children: e2 }), n] });
  }
  var vs = (0, import_react12.createContext)(false);
  function Ho({ numbered: e2 = false, children: t }) {
    let n = V();
    return e2 ? (0, import_jsx_runtime8.jsx)(vs.Provider, { value: true, children: (0, import_jsx_runtime8.jsx)("ol", { ...n, className: "file-rows is-numbered", children: t }) }) : (0, import_jsx_runtime8.jsx)("div", { ...n, className: "file-rows", children: t });
  }
  function Bo({ number: e2, thumbnail: t, name: n, detail: r, value: o, valueKnown: i = false, checked: a }) {
    let s = (0, import_react12.useContext)(vs);
    return (0, import_jsx_runtime8.jsxs)(s ? "li" : "div", { ...V("stroke"), className: "file-row", style: s && e2 !== void 0 ? { counterSet: `file-row ${e2}` } : void 0, children: [e2 !== void 0 ? (0, import_jsx_runtime8.jsx)("span", { className: "file-row-slot is-number", children: e2 }) : s && (0, import_jsx_runtime8.jsx)("span", { className: "file-row-slot is-number is-counted" }), a !== void 0 && (0, import_jsx_runtime8.jsx)("span", { className: "file-row-check", role: "checkbox", "aria-checked": a, "aria-readonly": "true", "aria-label": n }), t && (0, import_jsx_runtime8.jsxs)("span", { className: "file-row-slot", children: [(0, import_jsx_runtime8.jsx)(Io, { icon: t.icon }), t.src && (0, import_jsx_runtime8.jsx)("img", { src: t.src, alt: t.alt, style: K(t), loading: "lazy" })] }), (0, import_jsx_runtime8.jsxs)("div", { className: "file-row-body", children: [(0, import_jsx_runtime8.jsxs)("div", { className: "file-row-main", children: [(0, import_jsx_runtime8.jsx)("span", { ...Po(), className: "file-strong", children: n }), r && (0, import_jsx_runtime8.jsx)("span", { className: "file-row-detail", children: r })] }), o && (0, import_jsx_runtime8.jsx)("bdi", { className: i ? "file-row-value file-known" : "file-row-value", children: o })] })] });
  }
  function et2({ items: e2 }) {
    return (0, import_jsx_runtime8.jsx)("dl", { ...V(), className: "file-facts", children: e2.map((t) => (0, import_jsx_runtime8.jsxs)("div", { children: [(0, import_jsx_runtime8.jsx)("dt", { children: t.label }), (0, import_jsx_runtime8.jsx)("dd", { children: (0, import_jsx_runtime8.jsx)("bdi", { children: t.value }) })] }, t.label)) });
  }
  function _o({ children: e2 }) {
    return (0, import_jsx_runtime8.jsx)("div", { ...V(), className: "file-text", children: e2 });
  }
  function zo({ children: e2, sub: t }) {
    return (0, import_jsx_runtime8.jsxs)("div", { ...V("stroke"), className: "file-heading", children: [(0, import_jsx_runtime8.jsx)("span", { ...Po(), className: "file-strong", children: e2 }), t && (0, import_jsx_runtime8.jsx)("span", { className: "file-secondary", children: t })] });
  }
  function qo({ children: e2 }) {
    return (0, import_jsx_runtime8.jsx)("p", { ...V("stroke"), className: "file-p", children: e2 });
  }
  function Wo({ items: e2 }) {
    return (0, import_jsx_runtime8.jsx)("ul", { ...V(), className: "file-bullets", children: e2.map((t, n) => (0, import_jsx_runtime8.jsx)("li", { children: t }, n)) });
  }
  function Uo({ children: e2 }) {
    return (0, import_jsx_runtime8.jsx)("p", { ...V("stroke"), className: "file-key file-bar", children: e2 });
  }
  function jo({ src: e2, alt: t, caption: n, fit: r = "contain", width: o, height: i }) {
    let a = r === "contain" && o && i ? { width: `min(${o}px, 100%, var(--file-photo-max-height) * ${o / i})` } : void 0;
    return (0, import_jsx_runtime8.jsxs)("figure", { ...V("loop"), className: "file-figure", "data-fit": r, children: [(0, import_jsx_runtime8.jsx)("img", { src: e2, alt: t, width: o, height: i, style: a, loading: "lazy" }), (0, import_jsx_runtime8.jsx)("figcaption", { children: n })] });
  }
  function Zo({ children: e2 }) {
    return (0, import_jsx_runtime8.jsx)("p", { ...V("stroke"), className: "file-caption", children: e2 });
  }
  function Ko() {
    return (0, import_jsx_runtime8.jsx)("hr", { ...V(), className: "file-rule" });
  }
  function Go({ title: e2, children: t, tone: n = "note" }) {
    return (0, import_jsx_runtime8.jsxs)("aside", { ...V(), className: "file-callout file-bar", "data-tone": n, children: [(0, import_jsx_runtime8.jsx)("span", { className: "file-strong", children: e2 }), (0, import_jsx_runtime8.jsx)("span", { children: t })] });
  }
  function Yo({ items: e2 }) {
    return (0, import_jsx_runtime8.jsx)("ol", { ...V(), className: "file-steps", children: e2.map((t, n) => (0, import_jsx_runtime8.jsxs)("li", { children: [(0, import_jsx_runtime8.jsx)("span", { className: "file-step-n", children: n + 1 }), (0, import_jsx_runtime8.jsx)("span", { children: t })] }, n)) });
  }
  function Xo({ caption: e2, options: t, rows: n }) {
    let r = R2(), o = V("loop"), i = (a, s) => ({ order: a * (n.length + 1) + s });
    return (0, import_jsx_runtime8.jsx)("div", { ...o, className: "file-table-scroll", role: "region", "aria-label": e2, tabIndex: 0, children: (0, import_jsx_runtime8.jsxs)("table", { className: "file-table is-options is-stacking", style: { "--file-table-columns": t.length + 1 }, children: [(0, import_jsx_runtime8.jsx)("caption", { className: "file-visually-hidden", children: e2 }), (0, import_jsx_runtime8.jsx)("thead", { children: (0, import_jsx_runtime8.jsxs)("tr", { children: [(0, import_jsx_runtime8.jsx)("th", { scope: "col", className: "file-table-corner", children: (0, import_jsx_runtime8.jsx)("span", { className: "file-visually-hidden", children: r.attribute }) }), t.map((a, s) => (0, import_jsx_runtime8.jsxs)("th", { scope: "col", style: i(s, 0), children: [(0, import_jsx_runtime8.jsx)("span", { className: "file-strong", children: a.name }), (0, import_jsx_runtime8.jsx)("span", { className: "file-secondary", children: a.number })] }, a.number))] }) }), (0, import_jsx_runtime8.jsx)("tbody", { children: n.map((a, s) => (0, import_jsx_runtime8.jsxs)("tr", { children: [(0, import_jsx_runtime8.jsx)("th", { scope: "row", children: a.label }), a.values.map((l2, c) => (0, import_jsx_runtime8.jsxs)("td", { className: a.best === c ? "is-best" : void 0, style: i(c, s + 1), children: [(0, import_jsx_runtime8.jsx)("span", { className: "file-cell-label", children: a.label }), (0, import_jsx_runtime8.jsx)("bdi", { children: l2 })] }, c))] }, a.label)) })] }) });
  }
  function on({ items: e2, label: t, title: n = t, layout: r = "grid", bleed: o = r === "strip" && e2.length > 1 }) {
    let i = R2(), a = Te2(), s = V(), [l2, c] = (0, import_react12.useState)(null), u = e2.map((p, f2) => (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "file-photo-zoom", "aria-label": i.fullScreen(p.alt), onClick: () => c(f2), children: (0, import_jsx_runtime8.jsx)("img", { src: p.src, alt: p.alt, style: K(p), loading: "lazy" }) }, p.src)), d = e2.length === 1 ? " is-single" : "";
    return (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [r === "strip" && e2.length > 1 ? (0, import_jsx_runtime8.jsx)(Qn, { ...a, ...s, bleed: o, className: "file-photos", "data-layout": "strip", role: "region", "aria-label": t, tabIndex: 0, children: u }) : (0, import_jsx_runtime8.jsx)("div", { ...r === "strip" ? a : {}, ...s, className: `file-photos${d}${r === "strip" && o ? " file-bleed" : ""}`, "data-layout": r, role: "region", "aria-label": t, children: u }), l2 !== null && (0, import_jsx_runtime8.jsx)(xe2, { photos: e2, start: l2, title: n, onClose: () => c(null) })] });
  }
  function Jo({ children: e2 }) {
    return (0, import_jsx_runtime8.jsx)("footer", { ...V(), className: "file-closing", children: e2 });
  }
  var mu = (0, import_jsx_runtime9.jsx)("svg", { "aria-hidden": "true", width: "14", height: "14", viewBox: "0 0 24 24", fill: "currentColor", children: (0, import_jsx_runtime9.jsx)("path", { d: "M11.5497 2.03292C11.7307 1.65569 12.2693 1.65569 12.4503 2.03292L15.0189 7.38732C15.0918 7.53919 15.2367 7.64404 15.4041 7.66599L21.3154 8.44106C21.732 8.49569 21.8986 9.0078 21.5935 9.29588L17.2708 13.3775C17.1479 13.4935 17.0924 13.6637 17.1232 13.8297L18.2087 19.6603C18.2853 20.0717 17.8494 20.388 17.4803 20.1888L12.2376 17.3585C12.0894 17.2785 11.9106 17.2785 11.7624 17.3585L6.51969 20.1888C6.15063 20.388 5.71473 20.0717 5.79132 19.6603L6.87675 13.8297C6.90764 13.6637 6.8521 13.4935 6.7292 13.3775L2.40651 9.29588C2.10142 9.0078 2.26803 8.49569 2.68463 8.44106L8.5959 7.66599C8.7633 7.64404 8.90823 7.53919 8.98108 7.38732L11.5497 2.03292Z" }) });
  var ys = (e2) => String(e2);
  var tt2 = "var(--ds-teal)";
  var tr = ["var(--ds-ink-2)", "var(--ds-ink-3)", "var(--ds-ink-4)"];
  var an = (e2) => tr[e2 % tr.length];
  var wu = 350;
  function ti() {
    let [e2, t] = (0, import_react7.useState)(null), [n, r] = (0, import_react7.useState)(wu);
    return (0, import_react7.useLayoutEffect)(() => {
      if (!e2) return;
      let o = () => {
        let a = Math.round(e2.getBoundingClientRect().width);
        a > 0 && r(a);
      };
      o();
      let i = new ResizeObserver(o);
      return i.observe(e2), () => i.disconnect();
    }, [e2]), [t, n];
  }
  function $e2({ label: e2, summary: t }) {
    return (0, import_jsx_runtime10.jsxs)("div", { className: "file-chart-head", children: [(0, import_jsx_runtime10.jsx)("span", { children: e2 }), t && (0, import_jsx_runtime10.jsx)("span", { children: t })] });
  }
  function ni(e2, t) {
    if (e2.some((i) => !Number.isFinite(i))) throw new RangeError("Chart values must be finite; use null for missing line observations.");
    let n = Math.min(...e2), r = Math.max(...e2);
    if (t) {
      if (!t.every(Number.isFinite) || t[0] >= t[1] || t[0] > n || t[1] < r) throw new RangeError("Chart bounds must be finite, ascending and contain every value.");
      return t;
    }
    let o = n === r ? Math.max(Math.abs(n) * 0.15, 1) : (r - n) * 0.15;
    return [n - o, r + o];
  }
  var bs = (e2) => [...e2].reduce((t, n) => t + (n >= "\u2E80" ? 2 : 1), 0);
  function ku(e2) {
    let t = Math.floor(30 / e2.length);
    return e2.length <= 5 && e2.every((n) => bs(n.label) <= t * 2 && n.label.split(/\s+/).every((r) => bs(r) <= t));
  }
  function ri({ label: e2, data: t, format: n = ys, max: r, orientation: o = ku(t) ? "columns" : "bars" }) {
    let i = R2(), a = V(), [s, l2] = ti();
    if (t.length === 0) return (0, import_jsx_runtime10.jsxs)("div", { ...a, className: "file-chart", children: [(0, import_jsx_runtime10.jsx)($e2, { label: e2 }), (0, import_jsx_runtime10.jsx)("p", { children: i.noData })] });
    let c = [0, ...t.map((v) => v.value)], u = Math.min(...c), d = Math.max(...c), p = u === d ? 1 : (d - u) * 0.15, f2 = [u < 0 ? u - p : 0, d > 0 ? d + p : u < 0 ? 0 : 1], g = ni(c, r === void 0 ? f2 : [u, r]), b = Ge2({ domain: g, range: o === "bars" ? [0, 250] : [120, 0] }), m = jn({ domain: t.map((v, L2) => L2), range: [0, l2], paddingInner: 0.35, paddingOuter: 0.35 / 2 });
    return (0, import_jsx_runtime10.jsxs)("div", { ...a, className: "file-chart file-drawn-chart", children: [(0, import_jsx_runtime10.jsx)($e2, { label: e2 }), o === "bars" ? u < 0 ? (0, import_jsx_runtime10.jsx)("div", { className: "file-signed-bars", children: t.map((v, L2) => (0, import_jsx_runtime10.jsxs)("div", { children: [(0, import_jsx_runtime10.jsx)("span", { children: v.label }), (0, import_jsx_runtime10.jsxs)("svg", { viewBox: "0 -2 250 24", preserveAspectRatio: "none", "aria-hidden": "true", children: [(0, import_jsx_runtime10.jsx)("line", { x1: b(0), x2: b(0), y1: -2, y2: 22, stroke: "var(--ds-ink-2)", vectorEffect: "non-scaling-stroke" }), (0, import_jsx_runtime10.jsx)(Qt, { x: Math.min(b(0), b(v.value)), y: 2, width: Math.abs(b(v.value) - b(0)), height: 16, fill: v.highlight ? tt2 : an(L2), stroke: "var(--ds-ink-2)", vectorEffect: "non-scaling-stroke" })] }), (0, import_jsx_runtime10.jsx)("strong", { children: (0, import_jsx_runtime10.jsx)("bdi", { children: v.valueLabel ?? n(v.value) }) })] }, L2)) }) : (0, import_jsx_runtime10.jsx)("div", { className: "file-filled-bars", children: t.map((v, L2) => (0, import_jsx_runtime10.jsxs)("div", { className: "file-filled-bar", children: [(0, import_jsx_runtime10.jsx)("span", { className: "file-filled-bar-fill", style: { width: v.value > 0 ? `max(8px, ${v.value / (r ?? d) * 100}%)` : 0, background: tt2 } }), v.icon && (0, import_jsx_runtime10.jsx)("span", { className: "file-filled-bar-icon", "aria-hidden": "true", children: v.icon }), (0, import_jsx_runtime10.jsx)("span", { className: "file-filled-bar-label", children: v.label }), (0, import_jsx_runtime10.jsxs)("span", { className: "file-filled-bar-value", children: [(0, import_jsx_runtime10.jsx)("bdi", { children: v.valueLabel ?? n(v.value) }), v.note && (0, import_jsx_runtime10.jsxs)("span", { className: "file-filled-bar-note", children: [" ", (0, import_jsx_runtime10.jsx)("bdi", { children: v.note })] })] })] }, L2)) }) : (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [(0, import_jsx_runtime10.jsxs)("svg", { ref: s, viewBox: `0 -20 ${l2} 160`, role: "img", "aria-label": `${e2}: ${t.map((v) => `${v.label} ${v.valueLabel ?? n(v.value)}`).join(", ")}`, children: [b.ticks(3).map((v) => (0, import_jsx_runtime10.jsx)("line", { x1: 0, x2: l2, y1: b(v), y2: b(v), stroke: v === 0 ? "var(--ds-ink-2)" : "var(--ds-hairline)" }, v)), t.map((v, L2) => (0, import_jsx_runtime10.jsxs)("g", { children: [(0, import_jsx_runtime10.jsx)(Qt, { x: m(L2), y: Math.min(b(0), b(v.value)), width: m.bandwidth(), height: Math.abs(b(v.value) - b(0)), fill: v.highlight ? tt2 : an(L2), stroke: "var(--ds-ink-2)" }), (0, import_jsx_runtime10.jsx)("text", { x: m(L2) + m.bandwidth() / 2, y: b(v.value) + (v.value < 0 ? 16 : -6), textAnchor: "middle", fill: "var(--ds-ink-2)", fontSize: 13, children: v.valueLabel ?? n(v.value) })] }, L2))] }), (0, import_jsx_runtime10.jsx)("div", { className: "file-bar-labels", children: t.map((v, L2) => (0, import_jsx_runtime10.jsx)("span", { children: v.label }, L2)) })] })] });
  }
  function oi({ children: e2 }) {
    return (0, import_jsx_runtime11.jsx)("div", { ...V(), className: "file-photo-cards", children: e2 });
  }
  function ii({ name: e2, detail: t, icon: n, photo: r, checked: o = false, open: i, onOpenChange: a, children: s }) {
    let [l2, c] = (0, import_react19.useState)(false), u = import_react19.Children.count(s) > 0, d = (f2) => {
      c(f2), a?.(f2);
    }, p = (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [(0, import_jsx_runtime11.jsxs)("span", { className: "file-photo-card-photo", children: [(0, import_jsx_runtime11.jsx)(Io, { icon: n }), r?.src && (0, import_jsx_runtime11.jsx)("img", { src: r.src, alt: r.alt, style: K(r), loading: "lazy" }), o && (0, import_jsx_runtime11.jsx)("span", { className: "file-row-check file-photo-card-check", role: "checkbox", "aria-checked": true, "aria-readonly": "true", "aria-label": e2 })] }), (0, import_jsx_runtime11.jsxs)("span", { className: "file-photo-card-text", children: [(0, import_jsx_runtime11.jsx)("span", { className: "file-strong", children: e2 }), t && (0, import_jsx_runtime11.jsx)("span", { className: "file-row-detail", children: t })] })] });
    return (0, import_jsx_runtime11.jsxs)("div", { ...V("loop"), className: "file-photo-card", children: [u ? (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "file-photo-card-open", "aria-haspopup": "dialog", onClick: () => d(true), children: p }) : p, u && (i ?? l2) && (0, import_jsx_runtime11.jsx)(ws, { name: e2, detail: t, photo: r, onClose: () => d(false), children: s })] });
  }
  function ws({ name: e2, detail: t, photo: n, onClose: r, children: o }) {
    let i = (0, import_react19.useRef)(null), a = wt(i, true), s = () => a(r);
    return (0, import_jsx_runtime11.jsxs)("dialog", { ref: i, className: "file-drawer", "aria-label": e2, tabIndex: -1, onCancel: (l2) => {
      l2.preventDefault(), s();
    }, onClick: (l2) => {
      if (l2.target !== l2.currentTarget) return;
      let c = l2.currentTarget.getBoundingClientRect();
      (l2.clientX < c.left || l2.clientX > c.right || l2.clientY < c.top || l2.clientY > c.bottom) && s();
    }, children: [(0, import_jsx_runtime11.jsx)("div", { className: "file-drawer-header", children: (0, import_jsx_runtime11.jsx)(Je2, { onClick: s }) }), n?.src && (0, import_jsx_runtime11.jsx)("img", { className: "file-drawer-photo", src: n.src, alt: n.alt, style: K(n) }), (0, import_jsx_runtime11.jsxs)("hgroup", { className: "file-drawer-title", children: [(0, import_jsx_runtime11.jsx)("h2", { className: "file-group-heading", children: e2 }), t && (0, import_jsx_runtime11.jsx)("p", { className: "file-secondary", children: t })] }), (0, import_jsx_runtime11.jsx)("div", { className: "file-drawer-body", children: o })] });
  }
  var Eu = "M0.42 3.09L1.61 2.89L0.48 2.69L1.62 2.43L0.99 2.17L1.97 2.13L1.43 1.9L2.46 1.86L2.15 1.73L2.75 1.64L2.37 1.39L3.35 0.96L2.98 0.79L8.51 0.11L26.87 0.15L26.4 0.56L27.63 0.18L31.8 0.62L38.9 0.13L45.68 0.81L47.76 0.4L55.48 0.77L56.29 1.18L55.58 1.23L58.14 1.65L59.81 1.57L60.9 0.86L60.75 1.02L60.99 1.16L60.77 1.29L60.96 1.36L60.12 1.53L61 1.98L60.66 2.11L60.78 2.4L60.62 2.54L60.91 2.62L60.59 2.74L60.77 2.86L60.64 3.13L60.21 3.27L60.83 4.03L60.31 4.49L60.77 4.95L60.3 5.23L60.56 5.37L60.37 5.65L60.88 5.7L60.33 5.9L60.73 6.04L60.24 6.22L60.41 6.56L53.72 6.69L51.56 7.12L53.3 7.17L53.68 7.37L52.95 7.49L43.88 7.49L43.34 7.17L44.31 7.17L44.04 6.91L36.19 6.62L21.85 7.21L21.55 6.53L20.27 6.65L21.36 6.91L19.71 7.23L16.12 7.16L16.75 7.45L16.16 7.64L16.78 7.65L15.91 7.79L6.54 7.78L2.19 7.22L2.59 6.92L1.52 6.51L1.67 6.34L1.46 6.11L1.89 6.11L1.25 5.8L1.75 5.46L1.07 5.17L1.42 5.03L1.18 4.66L1.6 4.6L0.78 4.06L1.65 3.81L0.57 3.8L1.45 3.75L1.26 3.62L1.67 3.27L1.31 3.25L1.96 3.02L0.68 3.51ZM4.51 7.91L5.27 7.67ZM11.88 7.73L12.5 7.71ZM18.52 7.52L19.25 7.58ZM48.59 7.44L49.2 7.51ZM56.71 7.35L57.69 7.39ZM46.44 7.35L47.22 7.29ZM42.12 7.21L42.92 7.23ZM40.43 7.11L41.23 7.11ZM44.47 7.25L44.94 7.28ZM19.76 7.21L20.66 7.19ZM54.52 7.24L55.14 7.2ZM46.78 7.12L49.14 7.11ZM25.38 7L25.99 7.05ZM40.06 7.06L40.64 6.92ZM17.92 6.98L18.45 6.98ZM31.56 6.87L32.37 6.87ZM51.56 6.74L53.26 6.67ZM59.1 6.78L59.62 6.72ZM21.76 6.42L22.95 6.75ZM16.15 6.52L16.67 6.42ZM17.54 6.49L18.05 6.51ZM0.81 3.97L1.43 3.86ZM58.65 2.16L59.99 2.16ZM0 2.15L0.9 2.03ZM57.21 1.79L57.78 2.15L58.45 1.72ZM0.39 1.96L0.96 1.94ZM59.2 1.89L60.35 1.77ZM55.93 1.38L57.07 1.33ZM59.1 1.38L59.57 1.39ZM57.17 1.29L58.35 1.28ZM59.18 1.23L59.86 1.17ZM55.19 1.1L55.75 1.02ZM53.92 1.05L54.38 1.08ZM2.03 0.84L2.99 0.9ZM59.36 1.02L59.87 1.09ZM56.26 0.83L56.73 0.76ZM46.89 0.54L47.4 0.59ZM48.54 0.56L51.82 0.61ZM28.76 0.57L29.23 0.53ZM30.84 0.35L32.27 0.45ZM32.23 0.33L33.89 0.31ZM39.33 0.17L40.33 0.19Z";
  var Au = "0 0 61 8";
  var ks = "http://www.w3.org/2000/svg";
  var Ls = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function Du(e2) {
    let t = [];
    for (let n of e2.filter((r) => r.width > 0 && r.height > 0).sort((r, o) => r.top - o.top || r.left - o.left)) {
      let r = n.top + n.height / 2, o = t.find((s) => r > s.top && r < s.top + s.height);
      if (!o) {
        t.push({ ...n });
        continue;
      }
      let i = Math.max(o.left + o.width, n.left + n.width), a = Math.max(o.top + o.height, n.top + n.height);
      o.left = Math.min(o.left, n.left), o.top = Math.min(o.top, n.top), o.width = i - o.left, o.height = a - o.top, o.size = Math.max(o.size, n.size);
    }
    return t;
  }
  function Iu(e2, t, n) {
    if (n.length === 0) return "loop";
    if (e2 === "stroke" || e2 === "loop") return e2;
    let r = n[n.length - 1];
    return n.length <= 3 && t.height <= r.top + r.height - n[0].top + 48 ? "stroke" : "loop";
  }
  function Fu(e2) {
    let t = Math.round(Math.max(160, Math.min(550, 1400 / e2)));
    return Array.from({ length: e2 }, (n, r) => ({ ms: t, wait: Math.round(r * t * 0.9) }));
  }
  function Vu(e2, t, n, r, o, i) {
    let a = n - e2 - 2 * o, s = r - t - 2 * o, l2 = Math.PI / 2 * o, c = (d, p, f2, g) => {
      let b = f2 + g / l2 * (Math.PI / 2);
      return [d + o * Math.cos(b), p + o * Math.sin(b), Math.cos(b), Math.sin(b)];
    }, u = i;
    return u < a ? [e2 + o + u, t, 0, -1] : (u -= a, u < l2 ? c(n - o, t + o, -Math.PI / 2, u) : (u -= l2, u < s ? [n, t + o + u, 1, 0] : (u -= s, u < l2 ? c(n - o, r - o, 0, u) : (u -= l2, u < a ? [n - o - u, r, 0, 1] : (u -= a, u < l2 ? c(e2 + o, r - o, Math.PI / 2, u) : (u -= l2, u < s ? [e2, r - o - u, -1, 0] : c(e2 + o, t + o, Math.PI, u - s)))))));
  }
  var te2 = (e2) => Math.round(e2 * 10) / 10;
  function Hu(e2, t) {
    let r = 7 + e2 + 3, o = 7 + t + 3, i = Math.min(18, (r - 4) / 4, (o - 4) / 4), a = r - 4 - 2 * i, s = 2 * (a + o - 4 - 2 * i) + 2 * Math.PI * i, l2 = a * 0.22, c = a * 0.42, u = Math.round(Math.max(24, Math.min(160, (s + c) / 8))), d = [];
    for (let f2 = 0; f2 <= u; f2++) {
      let g = (s + c) * f2 / u, [b, m, v, L2] = Vu(4, 4, r, o, i, (l2 + g) % s), M2 = (g < s ? -1 + 4.7 * (g / s) : 3.7 + 3.2 * ((g - s) / c)) + 0.7 * Math.sin(g / 23 + e2) + 0.4 * Math.sin(g / 9 + t);
      d.push([b + v * M2, m + L2 * M2]);
    }
    let p = `M${te2(d[0][0])} ${te2(d[0][1])}`;
    for (let f2 = 0; f2 < d.length - 1; f2++) {
      let g = d[Math.max(0, f2 - 1)], b = d[f2], m = d[f2 + 1], v = d[Math.min(d.length - 1, f2 + 2)];
      p += `C${te2(b[0] + (m[0] - g[0]) / 6)} ${te2(b[1] + (m[1] - g[1]) / 6)} ${te2(m[0] - (v[0] - b[0]) / 6)} ${te2(m[1] - (v[1] - b[1]) / 6)} ${te2(m[0])} ${te2(m[1])}`;
    }
    return p;
  }
  function Bu(e2, t) {
    return Math.round(Math.max(600, Math.min(1100, 400 + (e2 + t) * 0.96)));
  }
  function _u(e2) {
    for (let t of e2.querySelectorAll("[data-live-mark-text]")) if (t.closest("[data-live-id]") === e2) return t;
    return e2;
  }
  function zu(e2) {
    let t = [], n = e2.closest("dialog"), r = document.createTreeWalker(e2, NodeFilter.SHOW_TEXT), o = document.createRange();
    for (let i = r.nextNode(); i; i = r.nextNode()) {
      let a = i.parentElement;
      if (a.closest(".file-visually-hidden") || a.closest("dialog") !== n) continue;
      let s = parseFloat(getComputedStyle(a).fontSize);
      o.selectNodeContents(i);
      for (let l2 of o.getClientRects()) t.push({ left: l2.left, top: l2.top, width: l2.width, height: l2.height, size: s });
    }
    return t;
  }
  function Ms(e2) {
    for (let n of e2.children) if (n.hasAttribute("data-live-marks")) return n;
    let t = document.createElement("div");
    return t.setAttribute("data-live-marks", ""), t.setAttribute("aria-hidden", "true"), e2.appendChild(t);
  }
  function Ss(e2, t, n, r, o, i, a) {
    let s = document.createElementNS(ks, "svg");
    s.setAttribute("data-live-drawn", e2), s.setAttribute("data-live-for", t), s.setAttribute("viewBox", r), s.setAttribute("preserveAspectRatio", "none"), s.style.cssText = `left:${te2(n.left)}px;top:${te2(n.top)}px;width:${te2(n.width)}px;height:${te2(n.height)}px;--file-live-mark-ms:${i}ms;--file-live-mark-wait:${a}ms`;
    let l2 = document.createElementNS(ks, "path");
    return l2.setAttribute("d", o), e2 === "loop" && l2.setAttribute("pathLength", "1"), s.appendChild(l2), s;
  }
  function qu(e2, t) {
    let n = () => {
      o.disconnect(), clearTimeout(i);
    }, r = () => {
      n(), t();
    }, o = new IntersectionObserver((a) => a.some((s) => s.intersectionRatio >= 0.5) && r(), { threshold: 0.5 }), i = setTimeout(r, 700);
    return o.observe(e2), n;
  }
  var nr = class {
    drawn = /* @__PURE__ */ new Map();
    point(t, n, r) {
      let o = this.drawn.get(t);
      if (o?.id === n && o.element === r) {
        o.nodes.length > 0 && this.stay(t, o);
        return;
      }
      o && this.release(o, 200);
      let i = { id: n, element: r, nodes: [], drawMs: 0, stop: () => {
      } };
      this.drawn.set(t, i), i.stop = qu(r, () => this.draw(t, i));
    }
    check() {
      for (let [t, n] of this.drawn) {
        if (!n.place) continue;
        let r = n.element.isConnected ? this.place(n.element) : void 0;
        r && Math.abs(r.left - n.place.left) < 1 && Math.abs(r.top - n.place.top) < 1 && Math.abs(r.width - n.place.width) < 1 && Math.abs(r.height - n.place.height) < 1 || (this.drawn.delete(t), this.release(n, 200));
      }
    }
    area(t) {
      return t.closest("dialog") ?? document.body;
    }
    within(t, n) {
      let r = Ms(this.area(t)).getBoundingClientRect();
      return { left: n.left - r.left, top: n.top - r.top, width: n.width, height: n.height };
    }
    place(t) {
      return this.within(t, t.getBoundingClientRect());
    }
    draw(t, n) {
      if (!n.element.isConnected) {
        this.drawn.delete(t);
        return;
      }
      let r = Ms(this.area(n.element)), o = this.place(n.element), i = Du(zu(_u(n.element)));
      if (Iu(n.element.getAttribute("data-live-mark"), o, i) === "stroke") {
        let a = Fu(i.length);
        if (i.forEach((s, l2) => {
          let c = this.within(n.element, s), u = { left: c.left - 0.18 * s.size, top: c.top + c.height - (0.13 + 0.42) * s.size, width: c.width + 2 * 0.18 * s.size, height: 0.42 * s.size };
          n.nodes.push(Ss("stroke", n.id, u, Au, Eu, a[l2].ms, a[l2].wait));
        }), n.drawMs = a[a.length - 1].wait + a[a.length - 1].ms, getComputedStyle(n.element).direction === "rtl") for (let s of n.nodes) s.setAttribute("data-rtl", "");
      } else {
        let s = Math.max(o.left, 10), l2 = Math.min(o.left + o.width, this.area(n.element).clientWidth - 10) - s, c = { left: s - 7, top: o.top - 7, width: l2 + 14, height: o.height + 14 };
        n.drawMs = Bu(l2, o.height), n.nodes.push(Ss("loop", n.id, c, `0 0 ${te2(c.width)} ${te2(c.height)}`, Hu(l2, o.height), n.drawMs, 0));
      }
      Ls() && (n.drawMs = 0), n.place = o;
      for (let a of n.nodes) r.appendChild(a);
      r.getBoundingClientRect();
      for (let a of n.nodes) a.setAttribute("data-phase", "shown");
      this.stay(t, n);
    }
    stay(t, n) {
      clearTimeout(n.hold), n.hold = setTimeout(() => {
        this.drawn.get(t) === n && this.drawn.delete(t), this.release(n, 400);
      }, n.drawMs + 1100);
    }
    release(t, n) {
      t.stop(), clearTimeout(t.hold);
      for (let r of t.nodes) {
        if (Ls()) {
          r.remove();
          continue;
        }
        r.style.setProperty("--file-live-mark-fade", `${n}ms`), r.setAttribute("data-phase", "leaving"), setTimeout(() => r.remove(), n);
      }
    }
  };
  var Uu = 30;
  var ju = 500;
  var Zu = 250;
  var Ku = 5;
  var Gu = 360;
  var Yu = 200;
  var Xu = 2e3;
  var Ju = 280;
  var Qu = "cubic-bezier(0.2, 0.7, 0.2, 1)";
  var rr = () => [...document.querySelectorAll("[data-live-id]")];
  var ai = () => [...document.querySelectorAll("[data-live-reveal]")];
  var Ns = [];
  var ed = /* @__PURE__ */ new Set(["PhotoCard"]);
  var Cs = 16;
  function td(e2, t) {
    let n = e2.getBoundingClientRect(), r = e2.querySelector(".file-drawer-header")?.getBoundingClientRect().bottom ?? n.top, o = n.bottom - (parseFloat(getComputedStyle(e2).scrollPaddingBottom) || 0), i = t.getBoundingClientRect(), a = o - r - i.height, s = a > 2 * Cs ? a / 2 : Cs, l2 = matchMedia("(prefers-reduced-motion: reduce)").matches;
    e2.scrollTo({ top: e2.scrollTop + i.top - r - s, behavior: l2 ? "auto" : "smooth" });
  }
  function sn(e2, t) {
    let n = e2.nodes;
    return t.op === "update" ? n[t.id] !== void 0 : t.op === "add" ? !t.parent || n[t.parent] !== void 0 : true;
  }
  var si = class {
    constructor(t) {
      this.runtime = t;
    }
    base = Pi();
    data = this.base;
    seq = null;
    own = [];
    sending = Promise.resolve();
    reading = false;
    pending = [];
    started = false;
    listeners = /* @__PURE__ */ new Set();
    marks = new nr();
    open = null;
    details = /* @__PURE__ */ new Set();
    entering = /* @__PURE__ */ new Map();
    gliding = /* @__PURE__ */ new WeakMap();
    enterSlot = 0;
    itemOf = /* @__PURE__ */ new WeakMap();
    lists = /* @__PURE__ */ new Map();
    subscribe = (t) => (this.listeners.add(t), () => {
      this.listeners.delete(t);
    });
    getData = () => this.data;
    getOpen = () => this.open;
    setOpen(t) {
      this.open !== t && (this.open = t, this.emit());
    }
    holdDetail(t) {
      return this.details.add(t), () => {
        this.details.delete(t);
      };
    }
    drawerOf(t) {
      let n = this.data.nodes;
      for (let r = t; r !== void 0; r = Object.keys(n).find((o) => n[o].children.includes(r))) {
        let o = n[r];
        if (o && o.children.length > 0 && (ed.has(o.type) || this.details.has(r))) return r;
      }
      return null;
    }
    start() {
      if (this.started || typeof window > "u") return;
      this.started = true;
      let t = this.runtime()?.live;
      t?.subscribe((r) => this.receive(r));
      let n = this.read();
      n && t?.hold?.(n);
    }
    item(t) {
      let n = this.data.nodes[t];
      if (n?.type !== Ft) return;
      let r = this.itemOf.get(n);
      return r || (r = { ...n.props, id: t }, this.itemOf.set(n, r)), r;
    }
    items(t) {
      let n = this.data.nodes[t];
      if (n?.type !== It) return Ns;
      let r = n.children.map((a) => this.data.nodes[a]), o = this.lists.get(t);
      if (o?.collection === n && r.every((a, s) => a === o.nodes[s])) return o.items;
      let i = n.children.map((a) => this.item(a));
      return this.lists.set(t, { collection: n, nodes: r, items: i }), i;
    }
    emit() {
      for (let t of [...this.listeners]) t();
    }
    read() {
      let t = this.runtime();
      if (!(this.reading || !t?.request)) return this.reading = true, t.request("live.read", null).then((n) => {
        this.reading = false, n.status === "ok" && typeof n.seq == "number" && typeof n.data == "string" && (this.seq === null || n.seq > this.seq) ? this.load(n.seq, JSON.parse(n.data)) : this.drain(), n.status === "ok" && this.readBehind();
      }, () => {
        this.reading = false, this.drain();
      });
    }
    readBehind() {
      let t = this.seq, n = this.own.filter((o) => o.at !== void 0 && (t === null || o.at > t));
      if (n.length === 0) return;
      let r = n[n.length - 1];
      r.behind = (r.behind ?? 0) + 1, r.behind === 1 ? this.read() : r.behind <= Ku && setTimeout(() => {
        this.own.includes(r) && this.read();
      }, Zu * 2 ** (r.behind - 2));
    }
    load(t, n) {
      this.base = n, this.seq = t, this.show(), this.drain();
    }
    show() {
      let t = this.seq;
      t !== null && (this.own = this.own.filter((n) => n.at === void 0 || n.at > t)), this.data = this.own.reduce((n, r) => sn(n, r.op) ? Vt(n, r.op) : n, this.base);
    }
    drain() {
      let t = this.pending;
      this.pending = [];
      for (let n of t) this.apply(n);
      this.emit();
    }
    inStep(t) {
      return this.seq !== null && t.seq === this.seq + 1;
    }
    apply(t) {
      this.inStep(t) && (sn(this.base, t.op) && (this.base = Vt(this.base, t.op)), this.seq = t.seq, this.show());
    }
    change(t) {
      let n = new Map(rr().map((o) => [o, o.getBoundingClientRect()])), r = new Set(ai());
      t(), this.emit(), requestAnimationFrame(() => this.settle(n, r));
    }
    write(t) {
      sn(this.data, t) && this.change(() => {
        this.base = Vt(this.base, t), this.show();
      });
    }
    edit(t) {
      let n = this.runtime();
      if (!n?.request) return this.write(t);
      if (!sn(this.data, t)) return;
      let r = { op: t };
      this.change(() => {
        this.own.push(r), this.show();
      });
      let o = async () => {
        for (; ; ) {
          let i = await n.request("live.write", { op: t }).catch(() => ({ status: "unknown" }));
          if (i.status !== "rate_limited") return i;
          await new Promise((a) => setTimeout(a, Math.max(i.retryAfterMs ?? 0, ju)));
        }
      };
      this.sending = this.sending.then(o).then((i) => this.answer(r, i)).catch((i) => {
        console.error(i), this.own = this.own.filter((a) => a !== r), this.show(), this.read();
      });
    }
    answer(t, n) {
      if (this.own.includes(t)) {
        if (n.status === "local") return this.own = this.own.filter((r) => r !== t), this.change(() => {
          sn(this.base, t.op) && (this.base = Vt(this.base, t.op)), this.show();
        });
        if (n.status === "ok" && typeof n.seq == "number") return n.applied ? t.at = n.seq : this.own = this.own.filter((r) => r !== t), n.applied && !this.reading && this.inStep({ seq: n.seq }) ? this.change(() => this.apply({ seq: n.seq, op: t.op })) : ((this.seq === null || n.seq > this.seq) && this.read(), this.change(() => this.show()));
        this.own = this.own.filter((r) => r !== t), this.change(() => this.show()), n.status === "unknown" && this.read();
      }
    }
    receive(t) {
      if (t.kind === "resync") this.read();
      else if (t.kind === "op") {
        if (this.seq !== null && t.seq <= this.seq) return;
        if (this.reading || !this.inStep(t)) {
          this.pending.push(t), this.read();
          return;
        }
        let n = this.data.nodes, r = new Map(rr().map((i) => [i, i.getBoundingClientRect()])), o = new Set(ai());
        this.apply(t), t.op.op === "add" && !(t.op.id in n) && this.entering.set(t.op.id, this.nextEnter()), this.emit(), requestAnimationFrame(() => this.settle(r, o));
      } else this.setOpen(this.drawerOf(t.id)), this.focus(t, Uu);
    }
    nextEnter() {
      let t = performance.now();
      return this.enterSlot = Math.min(Math.max(t, this.enterSlot + Yu), t + Xu), this.enterSlot - t;
    }
    settle(t, n) {
      let r = rr();
      for (let s of r) this.gliding.get(s)?.cancel();
      let o = ai().filter((s) => !n.has(s));
      for (let s of o) {
        let l2 = r.find((c) => s.contains(c) && this.entering.has(c.getAttribute("data-live-id")));
        this.enter(s, l2 ? this.entering.get(l2.getAttribute("data-live-id")) : this.nextEnter());
      }
      let i = new Map(r.map((s) => [s, s.getBoundingClientRect()])), a = /* @__PURE__ */ new Map();
      for (let s of r) {
        let l2 = t.get(s), c = this.entering.get(s.getAttribute("data-live-id"));
        if (!l2) {
          c !== void 0 && !o.some((b) => b.contains(s)) && this.enter(s, c);
          continue;
        }
        let u = i.get(s), d = { x: l2.left - u.left, y: l2.top - u.top };
        a.set(s, d);
        let p = s.parentElement?.closest("[data-live-id]"), f2 = (p && a.get(p)) ?? { x: 0, y: 0 }, g = { x: d.x - f2.x, y: d.y - f2.y };
        Math.abs(g.x) < 1 && Math.abs(g.y) < 1 || matchMedia("(prefers-reduced-motion: reduce)").matches || this.gliding.set(s, s.animate([{ transform: `translate(${g.x}px, ${g.y}px)` }, { transform: "none" }], { duration: Ju, easing: Qu }));
      }
      this.entering.clear(), this.marks.check();
    }
    enter(t, n) {
      t.style.setProperty("--file-live-enter-delay", `${Math.round(n)}ms`), t.setAttribute("data-live-enter", ""), setTimeout(() => this.endEnter(t), n + Gu);
    }
    endEnter(t) {
      t.removeAttribute("data-live-enter"), t.style.removeProperty("--file-live-enter-delay");
    }
    focus(t, n) {
      let r = rr().find((i) => i.getAttribute("data-live-id") === t.id);
      if (!r) {
        n > 0 && requestAnimationFrame(() => this.focus(t, n - 1));
        return;
      }
      if (this.open === t.id) return;
      let o = r.closest("dialog");
      o ? td(o, r) : this.runtime()?.live?.reveal(t.request, r);
      for (let i = r; i; i = i.parentElement?.closest("[data-live-id]")) this.endEnter(i), this.gliding.get(i)?.cancel();
      this.marks.point(t.actor, t.id, r);
    }
  };
  var X2 = new si(() => window.instinctFile);
  function ln(e2, t) {
    return X2.start(), (0, import_react20.useSyncExternalStore)(X2.subscribe, e2, () => t);
  }
  function ir() {
    return ln(X2.getOpen, null);
  }
  function St(e2) {
    return ln(() => X2.getData().nodes[e2], void 0);
  }
  function Oe2(e2) {
    return typeof e2 == "string" ? e2 : "";
  }
  function ad({ props: e2, children: t }) {
    let n = (0, import_react6.useContext)(vt), r = ir() === n;
    return (0, import_jsx_runtime12.jsx)(ii, { ...e2, open: r, onOpenChange: (o) => X2.setOpen(o ? n : null), children: t });
  }
  var Ps = { Region: (e2, t) => (0, import_jsx_runtime12.jsx)(import_jsx_runtime12.Fragment, { children: t }), Group: (e2, t) => (0, import_jsx_runtime12.jsx)(Vo, { ...e2, children: t }), Rows: (e2, t) => (0, import_jsx_runtime12.jsx)(Ho, { ...e2, children: t }), PhotoCards: (e2, t) => (0, import_jsx_runtime12.jsx)(oi, { children: t }), Text: (e2, t) => (0, import_jsx_runtime12.jsx)(_o, { children: t }), Header: (e2) => (0, import_jsx_runtime12.jsx)(Fo, { ...e2 }), Row: (e2) => (0, import_jsx_runtime12.jsx)(Bo, { ...e2 }), PhotoCard: (e2, t) => (0, import_jsx_runtime12.jsx)(ad, { props: e2, children: t }), Facts: (e2) => (0, import_jsx_runtime12.jsx)(et2, { ...e2 }), Heading: (e2) => (0, import_jsx_runtime12.jsx)(zo, { sub: typeof e2.sub == "string" ? e2.sub : void 0, children: Oe2(e2.text) }), Paragraph: (e2) => (0, import_jsx_runtime12.jsx)(qo, { children: Oe2(e2.text) }), Bullets: (e2) => (0, import_jsx_runtime12.jsx)(Wo, { ...e2 }), KeySentence: (e2) => (0, import_jsx_runtime12.jsx)(Uo, { children: Oe2(e2.text) }), Callout: (e2) => (0, import_jsx_runtime12.jsx)(Go, { title: Oe2(e2.title), tone: e2.tone, children: Oe2(e2.text) }), NumberedList: (e2) => (0, import_jsx_runtime12.jsx)(Yo, { ...e2 }), Table: (e2) => (0, import_jsx_runtime12.jsx)(Xo, { ...e2 }), Caption: (e2) => (0, import_jsx_runtime12.jsx)(Zo, { children: Oe2(e2.text) }), Rule: () => (0, import_jsx_runtime12.jsx)(Ko, {}), Closing: (e2) => (0, import_jsx_runtime12.jsx)(Jo, { children: Oe2(e2.text) }), Figure: (e2) => (0, import_jsx_runtime12.jsx)(jo, { ...e2 }), Photos: (e2) => (0, import_jsx_runtime12.jsx)(on, { ...e2 }), BarChart: (e2) => (0, import_jsx_runtime12.jsx)(ri, { ...e2 }), ButtonLink: (e2) => (0, import_jsx_runtime12.jsx)(Eo, { ...e2, children: Oe2(e2.label) }) };
  var Rs = /* @__PURE__ */ new Set();
  function Ts(e2, t) {
    let n = `${e2}:${t}`;
    Rs.has(n) || (Rs.add(n), console.warn(`Live node "${e2}" ${t}`));
  }
  var ui = class extends import_react5.Component {
    state = { failed: false };
    static getDerivedStateFromError() {
      return { failed: true };
    }
    componentDidCatch(t) {
      Ts(this.props.id, `could not render as ${this.props.node.type}: ${t.message}`);
    }
    componentDidUpdate(t) {
      this.state.failed && t.node !== this.props.node && this.setState({ failed: false });
    }
    render() {
      return this.state.failed ? null : this.props.children;
    }
  };
  var $s = (0, import_react5.memo)(function({ id: t }) {
    let n = St(t);
    if (!n || n.type === It || n.type === Ft) return null;
    let r = Ps[n.type];
    if (!r) return Ts(t, `has unknown type "${n.type}"; this File's kit cannot render it`), null;
    let o = n.children.map((i) => (0, import_jsx_runtime13.jsx)($s, { id: i }, i));
    return (0, import_jsx_runtime13.jsx)(ui, { id: t, node: n, children: (0, import_jsx_runtime13.jsx)(vt.Provider, { value: t, children: r(n.props, o) }) });
  });
  var Us = [0, 1, 2, 3, 4].map((e2) => (0, import_jsx_runtime19.jsx)(os, { size: 12 }, e2));

  // ../../opt/files/node_modules/react-router/dist/development/chunk-BV7QT456.mjs
  var React = __toESM(require_react(), 1);
  var React2 = __toESM(require_react(), 1);
  var React3 = __toESM(require_react(), 1);
  var React4 = __toESM(require_react(), 1);
  var React9 = __toESM(require_react(), 1);
  var React8 = __toESM(require_react(), 1);
  var React7 = __toESM(require_react(), 1);
  var React6 = __toESM(require_react(), 1);
  var React5 = __toESM(require_react(), 1);
  var React10 = __toESM(require_react(), 1);
  var React11 = __toESM(require_react(), 1);
  var import_meta = {};
  var ABSOLUTE_URL_REGEX = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i;
  var PROTOCOL_RELATIVE_URL_REGEX = /^[\\/]{2}/;
  function normalizeProtocolRelativeUrl(url, protocol) {
    return protocol + url.replace(/\\/g, "/");
  }
  function isLocation(obj) {
    return typeof obj === "object" && obj != null && "pathname" in obj && "search" in obj && "hash" in obj && "state" in obj && "key" in obj;
  }
  function createMemoryHistory(options = {}) {
    let { initialEntries = ["/"], initialIndex, v5Compat = false } = options;
    let entries;
    entries = initialEntries.map(
      (entry, index2) => createMemoryLocation(
        entry,
        typeof entry === "string" ? null : entry.state,
        index2 === 0 ? "default" : void 0,
        typeof entry === "string" ? void 0 : entry.mask
      )
    );
    let index = clampIndex(
      initialIndex == null ? entries.length - 1 : initialIndex
    );
    let action = "POP";
    let listener = null;
    function clampIndex(n) {
      return Math.min(Math.max(n, 0), entries.length - 1);
    }
    function getCurrentLocation() {
      return entries[index];
    }
    function createMemoryLocation(to, state2 = null, key, mask) {
      let location2 = createLocation(
        entries ? getCurrentLocation().pathname : "/",
        to,
        state2,
        key,
        mask
      );
      warning(
        location2.pathname.charAt(0) === "/",
        `relative pathnames are not supported in memory history: ${JSON.stringify(
          to
        )}`
      );
      return location2;
    }
    function createHref2(to) {
      return typeof to === "string" ? to : createPath(to);
    }
    let history = {
      get index() {
        return index;
      },
      get action() {
        return action;
      },
      get location() {
        return getCurrentLocation();
      },
      createHref: createHref2,
      createURL(to) {
        return new URL(createHref2(to), "http://localhost");
      },
      encodeLocation(to) {
        let path = typeof to === "string" ? parsePath(to) : to;
        return {
          pathname: path.pathname || "",
          search: path.search || "",
          hash: path.hash || ""
        };
      },
      push(to, state2) {
        action = "PUSH";
        let nextLocation = isLocation(to) ? to : createMemoryLocation(to, state2);
        index += 1;
        entries.splice(index, entries.length, nextLocation);
        if (v5Compat && listener) {
          listener({ action, location: nextLocation, delta: 1 });
        }
      },
      replace(to, state2) {
        action = "REPLACE";
        let nextLocation = isLocation(to) ? to : createMemoryLocation(to, state2);
        entries[index] = nextLocation;
        if (v5Compat && listener) {
          listener({ action, location: nextLocation, delta: 0 });
        }
      },
      go(delta) {
        action = "POP";
        let nextIndex = clampIndex(index + delta);
        let nextLocation = entries[nextIndex];
        index = nextIndex;
        if (listener) {
          listener({ action, location: nextLocation, delta });
        }
      },
      listen(fn) {
        listener = fn;
        return () => {
          listener = null;
        };
      }
    };
    return history;
  }
  function invariant(value, message) {
    if (value === false || value === null || typeof value === "undefined") {
      throw new Error(message);
    }
  }
  function warning(cond, message) {
    if (!cond) {
      if (typeof console !== "undefined") console.warn(message);
      try {
        throw new Error(message);
      } catch (e2) {
      }
    }
  }
  function createKey() {
    return Math.random().toString(36).substring(2, 10);
  }
  function createLocation(current, to, state2 = null, key, mask) {
    let location2 = {
      pathname: typeof current === "string" ? current : current.pathname,
      search: "",
      hash: "",
      ...typeof to === "string" ? parsePath(to) : to,
      state: state2,
      // TODO: This could be cleaned up.  push/replace should probably just take
      // full Locations now and avoid the need to run through this flow at all
      // But that's a pretty big refactor to the current test suite so going to
      // keep as is for the time being and just let any incoming keys take precedence
      key: to && to.key || key || createKey(),
      mask
    };
    return location2;
  }
  function createPath({
    pathname = "/",
    search = "",
    hash = ""
  }) {
    if (search && search !== "?")
      pathname += search.charAt(0) === "?" ? search : "?" + search;
    if (hash && hash !== "#")
      pathname += hash.charAt(0) === "#" ? hash : "#" + hash;
    return pathname;
  }
  function parsePath(path) {
    let parsedPath = {};
    if (path) {
      let hashIndex = path.indexOf("#");
      if (hashIndex >= 0) {
        parsedPath.hash = path.substring(hashIndex);
        path = path.substring(0, hashIndex);
      }
      let searchIndex = path.indexOf("?");
      if (searchIndex >= 0) {
        parsedPath.search = path.substring(searchIndex);
        path = path.substring(0, searchIndex);
      }
      if (path) {
        parsedPath.pathname = path;
      }
    }
    return parsedPath;
  }
  var _map;
  _map = /* @__PURE__ */ new WeakMap();
  function matchRoutes(routes, locationArg, basename = "/") {
    return matchRoutesImpl(routes, locationArg, basename, false);
  }
  function matchRoutesImpl(routes, locationArg, basename, allowPartial, precomputedBranches) {
    let location2 = typeof locationArg === "string" ? parsePath(locationArg) : locationArg;
    let pathname = stripBasename(location2.pathname || "/", basename);
    if (pathname == null) {
      return null;
    }
    let branches = precomputedBranches ?? flattenAndRankRoutes(routes);
    let matches = null;
    let decoded = decodePath(pathname);
    for (let i = 0; matches == null && i < branches.length; ++i) {
      matches = matchRouteBranch(
        branches[i],
        decoded,
        allowPartial
      );
    }
    return matches;
  }
  function convertRouteMatchToUiMatch(match, loaderData) {
    let { route, pathname, params } = match;
    return {
      id: route.id,
      pathname,
      params,
      data: loaderData[route.id],
      loaderData: loaderData[route.id],
      handle: route.handle
    };
  }
  function flattenAndRankRoutes(routes) {
    let branches = flattenRoutes(routes);
    rankRouteBranches(branches);
    return branches;
  }
  function flattenRoutes(routes, branches = [], parentsMeta = [], parentPath = "", _hasParentOptionalSegments = false) {
    let flattenRoute = (route, index, hasParentOptionalSegments = _hasParentOptionalSegments, relativePath) => {
      let meta = {
        relativePath: relativePath === void 0 ? route.path || "" : relativePath,
        caseSensitive: route.caseSensitive === true,
        childrenIndex: index,
        route
      };
      if (meta.relativePath.startsWith("/")) {
        if (!meta.relativePath.startsWith(parentPath) && hasParentOptionalSegments) {
          return;
        }
        invariant(
          meta.relativePath.startsWith(parentPath),
          `Absolute route path "${meta.relativePath}" nested under path "${parentPath}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
        );
        meta.relativePath = meta.relativePath.slice(parentPath.length);
      }
      let path = joinPaths([parentPath, meta.relativePath]);
      let routesMeta = parentsMeta.concat(meta);
      if (route.children && route.children.length > 0) {
        invariant(
          // Our types know better, but runtime JS may not!
          // @ts-expect-error
          route.index !== true,
          `Index routes must not have child routes. Please remove all child routes from route path "${path}".`
        );
        flattenRoutes(
          route.children,
          branches,
          routesMeta,
          path,
          hasParentOptionalSegments
        );
      }
      if (route.path == null && !route.index) {
        return;
      }
      branches.push({
        path,
        score: computeScore(path, route.index),
        routesMeta: routesMeta.map((meta2, i) => {
          let [matcher, params] = compilePath(
            meta2.relativePath,
            meta2.caseSensitive,
            i === routesMeta.length - 1
          );
          return {
            ...meta2,
            matcher,
            compiledParams: params
          };
        })
      });
    };
    routes.forEach((route, index) => {
      if (route.path === "" || !route.path?.includes("?")) {
        flattenRoute(route, index);
      } else {
        for (let exploded of explodeOptionalSegments(route.path)) {
          flattenRoute(route, index, true, exploded);
        }
      }
    });
    return branches;
  }
  function explodeOptionalSegments(path) {
    let segments = path.split("/");
    if (segments.length === 0) return [];
    let [first, ...rest] = segments;
    let isOptional = first.endsWith("?");
    let required = first.replace(/\?$/, "");
    if (rest.length === 0) {
      return isOptional ? [required, ""] : [required];
    }
    let restExploded = explodeOptionalSegments(rest.join("/"));
    let result = [];
    result.push(
      ...restExploded.map(
        (subpath) => subpath === "" ? required : [required, subpath].join("/")
      )
    );
    if (isOptional) {
      result.push(...restExploded);
    }
    return result.map(
      (exploded) => path.startsWith("/") && exploded === "" ? "/" : exploded
    );
  }
  function rankRouteBranches(branches) {
    branches.sort(
      (a, b) => a.score !== b.score ? b.score - a.score : compareIndexes(
        a.routesMeta.map((meta) => meta.childrenIndex),
        b.routesMeta.map((meta) => meta.childrenIndex)
      )
    );
  }
  var paramRe = /^:[\w-]+$/;
  var dynamicSegmentValue = 3;
  var indexRouteValue = 2;
  var emptySegmentValue = 1;
  var staticSegmentValue = 10;
  var splatPenalty = -2;
  var isSplat = (s) => s === "*";
  function computeScore(path, index) {
    let segments = path.split("/");
    let initialScore = segments.length;
    if (segments.some(isSplat)) {
      initialScore += splatPenalty;
    }
    if (index) {
      initialScore += indexRouteValue;
    }
    return segments.filter((s) => !isSplat(s)).reduce(
      (score, segment) => score + (paramRe.test(segment) ? dynamicSegmentValue : segment === "" ? emptySegmentValue : staticSegmentValue),
      initialScore
    );
  }
  function compareIndexes(a, b) {
    let siblings = a.length === b.length && a.slice(0, -1).every((n, i) => n === b[i]);
    return siblings ? (
      // If two routes are siblings, we should try to match the earlier sibling
      // first. This allows people to have fine-grained control over the matching
      // behavior by simply putting routes with identical paths in the order they
      // want them tried.
      a[a.length - 1] - b[b.length - 1]
    ) : (
      // Otherwise, it doesn't really make sense to rank non-siblings by index,
      // so they sort equally.
      0
    );
  }
  function matchRouteBranch(branch, pathname, allowPartial = false) {
    let { routesMeta } = branch;
    let matchedParams = {};
    let matchedPathname = "/";
    let matches = [];
    for (let i = 0; i < routesMeta.length; ++i) {
      let meta = routesMeta[i];
      let end = i === routesMeta.length - 1;
      let remainingPathname = matchedPathname === "/" ? pathname : pathname.slice(matchedPathname.length) || "/";
      let pattern = {
        path: meta.relativePath,
        caseSensitive: meta.caseSensitive,
        end
      };
      let match = (
        // Use precomputed matcher if it exists
        meta.matcher && meta.compiledParams ? matchPathImpl(
          pattern,
          remainingPathname,
          meta.matcher,
          meta.compiledParams
        ) : matchPath(pattern, remainingPathname)
      );
      let route = meta.route;
      if (!match && end && allowPartial && !routesMeta[routesMeta.length - 1].route.index) {
        match = matchPath(
          {
            path: meta.relativePath,
            caseSensitive: meta.caseSensitive,
            end: false
          },
          remainingPathname
        );
      }
      if (!match) {
        return null;
      }
      Object.assign(matchedParams, match.params);
      matches.push({
        // TODO: Can this as be avoided?
        params: matchedParams,
        pathname: joinPaths([matchedPathname, match.pathname]),
        pathnameBase: normalizePathname(
          joinPaths([matchedPathname, match.pathnameBase])
        ),
        route
      });
      if (match.pathnameBase !== "/") {
        matchedPathname = joinPaths([matchedPathname, match.pathnameBase]);
      }
    }
    return matches;
  }
  function matchPath(pattern, pathname) {
    if (typeof pattern === "string") {
      pattern = { path: pattern, caseSensitive: false, end: true };
    }
    let [matcher, compiledParams] = compilePath(
      pattern.path,
      pattern.caseSensitive,
      pattern.end
    );
    return matchPathImpl(pattern, pathname, matcher, compiledParams);
  }
  function matchPathImpl(pattern, pathname, matcher, compiledParams) {
    let match = pathname.match(matcher);
    if (!match) return null;
    let matchedPathname = match[0];
    let pathnameBase = removeTrailingSlash(matchedPathname, 1);
    let captureGroups = match.slice(1);
    let params = compiledParams.reduce(
      (memo2, { paramName, isOptional }, index) => {
        if (paramName === "*") {
          let splatValue = captureGroups[index] || "";
          pathnameBase = removeTrailingSlash(
            matchedPathname.slice(0, matchedPathname.length - splatValue.length),
            1
          );
        }
        const value = captureGroups[index];
        if (isOptional && !value) {
          memo2[paramName] = void 0;
        } else {
          memo2[paramName] = (value || "").replace(/%2F/g, "/");
        }
        return memo2;
      },
      {}
    );
    return {
      params,
      pathname: matchedPathname,
      pathnameBase,
      pattern
    };
  }
  function compilePath(path, caseSensitive = false, end = true) {
    warning(
      path === "*" || !path.endsWith("*") || path.endsWith("/*"),
      `Route path "${path}" will be treated as if it were "${path.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${path.replace(/\*$/, "/*")}".`
    );
    let params = [];
    let regexpSource = "^" + path.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(
      /\/:([\w-]+)(\?)?/g,
      (match, paramName, isOptional, index, str) => {
        params.push({ paramName, isOptional: isOptional != null });
        if (isOptional) {
          let nextChar = str.charAt(index + match.length);
          if (nextChar && nextChar !== "/") {
            return "/([^\\/]*)";
          }
          return "(?:/([^\\/]*))?";
        }
        return "/([^\\/]+)";
      }
    ).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
    if (path.endsWith("*")) {
      params.push({ paramName: "*" });
      regexpSource += path === "*" || path === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$";
    } else if (end) {
      regexpSource += "\\/*$";
    } else if (path !== "" && path !== "/") {
      regexpSource += "(?:(?=\\/|$))";
    } else {
    }
    let matcher = new RegExp(regexpSource, caseSensitive ? void 0 : "i");
    return [matcher, params];
  }
  function decodePath(value) {
    try {
      return value.split("/").map((v) => decodeURIComponent(v).replace(/\//g, "%2F")).join("/");
    } catch (error) {
      warning(
        false,
        `The URL path "${value}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${error}).`
      );
      return value;
    }
  }
  function stripBasename(pathname, basename) {
    if (basename === "/") return pathname;
    if (!pathname.toLowerCase().startsWith(basename.toLowerCase())) {
      return null;
    }
    let startIndex = basename.endsWith("/") ? basename.length - 1 : basename.length;
    let nextChar = pathname.charAt(startIndex);
    if (nextChar && nextChar !== "/") {
      return null;
    }
    return pathname.slice(startIndex) || "/";
  }
  function resolvePath(to, fromPathname = "/") {
    let {
      pathname: toPathname,
      search = "",
      hash = ""
    } = typeof to === "string" ? parsePath(to) : to;
    let pathname;
    if (toPathname) {
      toPathname = removeDoubleSlashes(toPathname);
      if (toPathname.startsWith("/") || toPathname.startsWith("\\")) {
        pathname = resolvePathname(toPathname.substring(1), "/");
      } else {
        pathname = resolvePathname(toPathname, fromPathname);
      }
    } else {
      pathname = fromPathname;
    }
    return {
      pathname,
      search: normalizeSearch(search),
      hash: normalizeHash(hash)
    };
  }
  function resolvePathname(relativePath, fromPathname) {
    let segments = removeTrailingSlash(fromPathname).split("/");
    let relativeSegments = relativePath.split("/");
    relativeSegments.forEach((segment) => {
      if (segment === "..") {
        if (segments.length > 1) segments.pop();
      } else if (segment !== ".") {
        segments.push(segment);
      }
    });
    return segments.length > 1 ? segments.join("/") : "/";
  }
  function getInvalidPathError(char, field, dest, path) {
    return `Cannot include a '${char}' character in a manually specified \`to.${field}\` field [${JSON.stringify(
      path
    )}].  Please separate it out to the \`to.${dest}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
  }
  function getPathContributingMatches(matches) {
    return matches.filter(
      (match, index) => index === 0 || match.route.path && match.route.path.length > 0
    );
  }
  function getResolveToMatches(matches) {
    let pathMatches = getPathContributingMatches(matches);
    return pathMatches.map(
      (match, idx) => idx === pathMatches.length - 1 ? match.pathname : match.pathnameBase
    );
  }
  function resolveTo(toArg, routePathnames, locationPathname, isPathRelative = false) {
    let to;
    if (typeof toArg === "string") {
      to = parsePath(toArg);
    } else {
      to = { ...toArg };
      invariant(
        !to.pathname || !to.pathname.includes("?"),
        getInvalidPathError("?", "pathname", "search", to)
      );
      invariant(
        !to.pathname || !to.pathname.includes("#"),
        getInvalidPathError("#", "pathname", "hash", to)
      );
      invariant(
        !to.search || !to.search.includes("#"),
        getInvalidPathError("#", "search", "hash", to)
      );
    }
    let isEmptyPath = toArg === "" || to.pathname === "";
    let toPathname = isEmptyPath ? "/" : to.pathname;
    let from;
    if (toPathname == null) {
      from = locationPathname;
    } else {
      let routePathnameIndex = routePathnames.length - 1;
      if (!isPathRelative && toPathname.startsWith("..")) {
        let toSegments = toPathname.split("/");
        while (toSegments[0] === "..") {
          toSegments.shift();
          routePathnameIndex -= 1;
        }
        to.pathname = toSegments.join("/");
      }
      from = routePathnameIndex >= 0 ? routePathnames[routePathnameIndex] : "/";
    }
    let path = resolvePath(to, from);
    let hasExplicitTrailingSlash = toPathname && toPathname !== "/" && toPathname.endsWith("/");
    let hasCurrentTrailingSlash = (isEmptyPath || toPathname === ".") && locationPathname.endsWith("/");
    if (!path.pathname.endsWith("/") && (hasExplicitTrailingSlash || hasCurrentTrailingSlash)) {
      path.pathname += "/";
    }
    return path;
  }
  var removeDoubleSlashes = (path) => path.replace(/[\\/]{2,}/g, "/");
  var joinPaths = (paths) => removeDoubleSlashes(paths.join("/"));
  function removeTrailingSlash(path, minLength = 0) {
    let end = path.length;
    while (end > minLength && path.charCodeAt(end - 1) === 47) {
      end--;
    }
    return end === path.length ? path : path.slice(0, end);
  }
  var normalizePathname = (pathname) => removeTrailingSlash(pathname).replace(/^\/*/, "/");
  var normalizeSearch = (search) => !search || search === "?" ? "" : search.startsWith("?") ? search : "?" + search;
  var normalizeHash = (hash) => !hash || hash === "#" ? "" : hash.startsWith("#") ? hash : "#" + hash;
  var ErrorResponseImpl = class {
    constructor(status, statusText, data2, internal = false) {
      this.status = status;
      this.statusText = statusText || "";
      this.internal = internal;
      if (data2 instanceof Error) {
        this.data = data2.toString();
        this.error = data2;
      } else {
        this.data = data2;
      }
    }
  };
  function isRouteErrorResponse(error) {
    return error != null && typeof error.status === "number" && typeof error.statusText === "string" && typeof error.internal === "boolean" && "data" in error;
  }
  function getRoutePattern(matches) {
    let parts = matches.map((m) => m.route.path).filter(Boolean);
    return joinPaths(parts) || "/";
  }
  var isBrowser = typeof window !== "undefined" && typeof window.document !== "undefined" && typeof window.document.createElement !== "undefined";
  function parseToInfo(_to, basename) {
    let to = _to;
    if (typeof to !== "string" || !ABSOLUTE_URL_REGEX.test(to)) {
      return {
        absoluteURL: void 0,
        isExternal: false,
        to
      };
    }
    let absoluteURL = to;
    let isExternal = false;
    if (isBrowser) {
      try {
        let currentUrl = new URL(window.location.href);
        let targetUrl = PROTOCOL_RELATIVE_URL_REGEX.test(to) ? new URL(normalizeProtocolRelativeUrl(to, currentUrl.protocol)) : new URL(to);
        let path = stripBasename(targetUrl.pathname, basename);
        if (targetUrl.origin === currentUrl.origin && path != null) {
          to = path + targetUrl.search + targetUrl.hash;
        } else {
          isExternal = true;
        }
      } catch (e2) {
        warning(
          false,
          `<Link to="${to}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
        );
      }
    }
    return {
      absoluteURL,
      isExternal,
      to
    };
  }
  var objectProtoNames = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
  var DEFAULT_NAVIGATION_URL = new URL("http://localhost");
  function getNavigatorCurrentUrl(navigator2) {
    if (navigator2.createURL) {
      return navigator2.createURL("/");
    }
    try {
      return new URL(navigator2.createHref("/"), DEFAULT_NAVIGATION_URL);
    } catch {
      return DEFAULT_NAVIGATION_URL;
    }
  }
  function isSameOrigin(a, b) {
    return a.origin === b.origin && (a.origin !== "null" || a.protocol === b.protocol && a.host === b.host);
  }
  function isExplicitUrl(destination, target) {
    if (destination.startsWith("//")) {
      return true;
    }
    let protocol = target.protocol.toLowerCase();
    if (!destination.toLowerCase().startsWith(protocol)) {
      return false;
    }
    return target.host === "" || destination.slice(protocol.length).startsWith("//");
  }
  function validateNavigationTarget(original, resolved, currentUrl, externalPolicy) {
    let originalUrl = null;
    try {
      originalUrl = original == null ? null : new URL(original, currentUrl);
    } catch {
    }
    let resolvedUrl = new URL(resolved, currentUrl);
    let originalIsExternal = originalUrl != null && !isSameOrigin(originalUrl, currentUrl);
    let resolvedIsExternal = !isSameOrigin(resolvedUrl, currentUrl);
    if (externalPolicy === "reject") {
      if (originalIsExternal || resolvedIsExternal) {
        throw new Error("External navigation is not allowed");
      }
    } else if (resolvedIsExternal) {
      if (originalUrl == null || !isExplicitUrl(original, originalUrl) || !isSameOrigin(originalUrl, resolvedUrl)) {
        throw new Error("External navigation is not allowed");
      }
    }
  }
  var validMutationMethodsArr = [
    "POST",
    "PUT",
    "PATCH",
    "DELETE"
  ];
  var validMutationMethods = new Set(
    validMutationMethodsArr
  );
  var validRequestMethodsArr = [
    "GET",
    ...validMutationMethodsArr
  ];
  var validRequestMethods = new Set(validRequestMethodsArr);
  var _routes;
  var _branches;
  var _hmrRoutes;
  var _hmrBranches;
  _routes = /* @__PURE__ */ new WeakMap();
  _branches = /* @__PURE__ */ new WeakMap();
  _hmrRoutes = /* @__PURE__ */ new WeakMap();
  _hmrBranches = /* @__PURE__ */ new WeakMap();
  var invalidProtocols = [
    "about:",
    "blob:",
    "chrome:",
    "chrome-untrusted:",
    "content:",
    "data:",
    "devtools:",
    "file:",
    "filesystem:",
    // eslint-disable-next-line no-script-url
    "javascript:"
  ];
  function hasInvalidProtocol(location2) {
    try {
      return invalidProtocols.includes(new URL(location2).protocol);
    } catch {
      return false;
    }
  }
  var DataRouterContext = React.createContext(null);
  DataRouterContext.displayName = "DataRouter";
  var DataRouterStateContext = React.createContext(null);
  DataRouterStateContext.displayName = "DataRouterState";
  var RSCRouterContext = React.createContext(false);
  function useIsRSCRouterContext() {
    return React.useContext(RSCRouterContext);
  }
  var ViewTransitionContext = React.createContext({
    isTransitioning: false
  });
  ViewTransitionContext.displayName = "ViewTransition";
  var FetchersContext = React.createContext(
    /* @__PURE__ */ new Map()
  );
  FetchersContext.displayName = "Fetchers";
  var AwaitContext = React.createContext(null);
  AwaitContext.displayName = "Await";
  var NavigationContext = React.createContext(
    null
  );
  NavigationContext.displayName = "Navigation";
  var LocationContext = React.createContext(
    null
  );
  LocationContext.displayName = "Location";
  var RouteContext = React.createContext({
    outlet: null,
    matches: [],
    isDataRoute: false
  });
  RouteContext.displayName = "Route";
  var RouteErrorContext = React.createContext(null);
  RouteErrorContext.displayName = "RouteError";
  var ENABLE_DEV_WARNINGS = true;
  var ERROR_DIGEST_BASE = "REACT_ROUTER_ERROR";
  var ERROR_DIGEST_REDIRECT = "REDIRECT";
  var ERROR_DIGEST_ROUTE_ERROR_RESPONSE = "ROUTE_ERROR_RESPONSE";
  function decodeRedirectErrorDigest(digest) {
    if (digest.startsWith(`${ERROR_DIGEST_BASE}:${ERROR_DIGEST_REDIRECT}:{`)) {
      try {
        let parsed = JSON.parse(digest.slice(28));
        if (typeof parsed === "object" && parsed && typeof parsed.status === "number" && typeof parsed.statusText === "string" && typeof parsed.location === "string" && typeof parsed.reloadDocument === "boolean" && typeof parsed.replace === "boolean") {
          return parsed;
        }
      } catch {
      }
    }
  }
  function decodeRouteErrorResponseDigest(digest) {
    if (digest.startsWith(
      `${ERROR_DIGEST_BASE}:${ERROR_DIGEST_ROUTE_ERROR_RESPONSE}:{`
    )) {
      try {
        let parsed = JSON.parse(digest.slice(40));
        if (typeof parsed === "object" && parsed && typeof parsed.status === "number" && typeof parsed.statusText === "string") {
          return new ErrorResponseImpl(
            parsed.status,
            parsed.statusText,
            parsed.data
          );
        }
      } catch {
      }
    }
  }
  function useHref(to, { relative } = {}) {
    invariant(
      useInRouterContext(),
      // TODO: This error is probably because they somehow have 2 versions of the
      // router loaded. We can help them understand how to avoid that.
      `useHref() may be used only in the context of a <Router> component.`
    );
    let { basename, navigator: navigator2 } = React2.useContext(NavigationContext);
    let { hash, pathname, search } = useResolvedPath(to, { relative });
    let joinedPathname = pathname;
    if (basename !== "/") {
      joinedPathname = pathname === "/" ? basename : joinPaths([basename, pathname]);
    }
    return navigator2.createHref({ pathname: joinedPathname, search, hash });
  }
  function useInRouterContext() {
    return React2.useContext(LocationContext) != null;
  }
  function useLocation() {
    invariant(
      useInRouterContext(),
      // TODO: This error is probably because they somehow have 2 versions of the
      // router loaded. We can help them understand how to avoid that.
      `useLocation() may be used only in the context of a <Router> component.`
    );
    return React2.useContext(LocationContext).location;
  }
  var navigateEffectWarning = `You should call navigate() in a React.useEffect(), not when your component is first rendered.`;
  function useIsomorphicLayoutEffect(cb) {
    let isStatic = React2.useContext(NavigationContext).static;
    if (!isStatic) {
      React2.useLayoutEffect(cb);
    }
  }
  function useNavigate() {
    let { isDataRoute } = React2.useContext(RouteContext);
    return isDataRoute ? useNavigateStable() : useNavigateUnstable();
  }
  function useNavigateUnstable() {
    invariant(
      useInRouterContext(),
      // TODO: This error is probably because they somehow have 2 versions of the
      // router loaded. We can help them understand how to avoid that.
      `useNavigate() may be used only in the context of a <Router> component.`
    );
    let dataRouterContext = React2.useContext(DataRouterContext);
    let { basename, navigator: navigator2 } = React2.useContext(NavigationContext);
    let { matches } = React2.useContext(RouteContext);
    let { pathname: locationPathname } = useLocation();
    let routePathnamesJson = JSON.stringify(getResolveToMatches(matches));
    let activeRef = React2.useRef(false);
    useIsomorphicLayoutEffect(() => {
      activeRef.current = true;
    });
    let navigate = React2.useCallback(
      (to, options = {}) => {
        warning(activeRef.current, navigateEffectWarning);
        if (!activeRef.current) return;
        if (typeof to === "number") {
          navigator2.go(to);
          return;
        }
        let path = resolveTo(
          to,
          JSON.parse(routePathnamesJson),
          locationPathname,
          options.relative === "path"
        );
        if (dataRouterContext == null && basename !== "/") {
          path.pathname = path.pathname === "/" ? basename : joinPaths([basename, path.pathname]);
        }
        validateNavigationTarget(
          typeof to === "string" ? to : createPath(to),
          navigator2.createHref(path),
          getNavigatorCurrentUrl(navigator2),
          "reject"
        );
        (!!options.replace ? navigator2.replace : navigator2.push)(
          path,
          options.state,
          options
        );
      },
      [
        basename,
        navigator2,
        routePathnamesJson,
        locationPathname,
        dataRouterContext
      ]
    );
    return navigate;
  }
  var OutletContext = React2.createContext(null);
  function useResolvedPath(to, { relative } = {}) {
    let { matches } = React2.useContext(RouteContext);
    let { pathname: locationPathname } = useLocation();
    let routePathnamesJson = JSON.stringify(getResolveToMatches(matches));
    return React2.useMemo(
      () => resolveTo(
        to,
        JSON.parse(routePathnamesJson),
        locationPathname,
        relative === "path"
      ),
      [to, routePathnamesJson, locationPathname, relative]
    );
  }
  function useRoutesImpl(routes, locationArg, dataRouterOpts) {
    invariant(
      useInRouterContext(),
      // TODO: This error is probably because they somehow have 2 versions of the
      // router loaded. We can help them understand how to avoid that.
      `useRoutes() may be used only in the context of a <Router> component.`
    );
    let { navigator: navigator2 } = React2.useContext(NavigationContext);
    let { matches: parentMatches } = React2.useContext(RouteContext);
    let routeMatch = parentMatches[parentMatches.length - 1];
    let parentParams = routeMatch ? routeMatch.params : {};
    let parentPathname = routeMatch ? routeMatch.pathname : "/";
    let parentPathnameBase = routeMatch ? routeMatch.pathnameBase : "/";
    let parentRoute = routeMatch && routeMatch.route;
    if (ENABLE_DEV_WARNINGS) {
      let parentPath = parentRoute && parentRoute.path || "";
      warningOnce(
        parentPathname,
        !parentRoute || parentPath.endsWith("*") || parentPath.endsWith("*?"),
        `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${parentPathname}" (under <Route path="${parentPath}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${parentPath}"> to <Route path="${parentPath === "/" ? "*" : `${parentPath}/*`}">.`
      );
    }
    let locationFromContext = useLocation();
    let location2;
    if (locationArg) {
      let parsedLocationArg = typeof locationArg === "string" ? parsePath(locationArg) : locationArg;
      invariant(
        parentPathnameBase === "/" || parsedLocationArg.pathname?.startsWith(parentPathnameBase),
        `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${parentPathnameBase}" but pathname "${parsedLocationArg.pathname}" was given in the \`location\` prop.`
      );
      location2 = parsedLocationArg;
    } else {
      location2 = locationFromContext;
    }
    let pathname = location2.pathname || "/";
    let remainingPathname = pathname;
    if (parentPathnameBase !== "/") {
      let parentSegments = parentPathnameBase.replace(/^\//, "").split("/");
      let segments = pathname.replace(/^\//, "").split("/");
      remainingPathname = "/" + segments.slice(parentSegments.length).join("/");
    }
    let matches = dataRouterOpts && dataRouterOpts.state.matches.length ? (
      // If we're in a data router, use the matches we've already identified but ensure
      // we have the latest route instances from the manifest in case elements have changed
      dataRouterOpts.state.matches.map(
        (m) => Object.assign(m, {
          route: dataRouterOpts.manifest[m.route.id] || m.route
        })
      )
    ) : matchRoutes(routes, { pathname: remainingPathname });
    if (ENABLE_DEV_WARNINGS) {
      warning(
        parentRoute || matches != null,
        `No routes matched location "${location2.pathname}${location2.search}${location2.hash}" `
      );
      warning(
        matches == null || matches[matches.length - 1].route.element !== void 0 || matches[matches.length - 1].route.Component !== void 0 || matches[matches.length - 1].route.lazy !== void 0,
        `Matched leaf route at location "${location2.pathname}${location2.search}${location2.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
      );
    }
    let renderedMatches = _renderMatches(
      matches && matches.map(
        (match) => Object.assign({}, match, {
          params: Object.assign({}, parentParams, match.params),
          pathname: joinPaths([
            parentPathnameBase,
            // Re-encode pathnames that were decoded inside matchRoutes.
            // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
            // `new URL()` internally and we need to prevent it from treating
            // them as separators
            navigator2.encodeLocation ? navigator2.encodeLocation(
              match.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
            ).pathname : match.pathname
          ]),
          pathnameBase: match.pathnameBase === "/" ? parentPathnameBase : joinPaths([
            parentPathnameBase,
            // Re-encode pathnames that were decoded inside matchRoutes
            // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
            // `new URL()` internally and we need to prevent it from treating
            // them as separators
            navigator2.encodeLocation ? navigator2.encodeLocation(
              match.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
            ).pathname : match.pathnameBase
          ])
        })
      ),
      parentMatches,
      dataRouterOpts
    );
    if (locationArg && renderedMatches) {
      return /* @__PURE__ */ React2.createElement(
        LocationContext.Provider,
        {
          value: {
            location: {
              pathname: "/",
              search: "",
              hash: "",
              state: null,
              key: "default",
              mask: void 0,
              ...location2
            },
            navigationType: "POP"
            /* Pop */
          }
        },
        renderedMatches
      );
    }
    return renderedMatches;
  }
  function DefaultErrorComponent() {
    let error = useRouteError();
    let message = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : error instanceof Error ? error.message : JSON.stringify(error);
    let stack = error instanceof Error ? error.stack : null;
    let lightgrey = "rgba(200,200,200, 0.5)";
    let preStyles = { padding: "0.5rem", backgroundColor: lightgrey };
    let codeStyles = { padding: "2px 4px", backgroundColor: lightgrey };
    let devInfo = null;
    if (ENABLE_DEV_WARNINGS) {
      console.error(
        "Error handled by React Router default ErrorBoundary:",
        error
      );
      devInfo = /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("p", null, "\u{1F4BF} Hey developer \u{1F44B}"), /* @__PURE__ */ React2.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ React2.createElement("code", { style: codeStyles }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ React2.createElement("code", { style: codeStyles }, "errorElement"), " prop on your route."));
    }
    return /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ React2.createElement("h3", { style: { fontStyle: "italic" } }, message), stack ? /* @__PURE__ */ React2.createElement("pre", { style: preStyles }, stack) : null, devInfo);
  }
  var defaultErrorElement = /* @__PURE__ */ React2.createElement(DefaultErrorComponent, null);
  var RenderErrorBoundary = class extends React2.Component {
    constructor(props) {
      super(props);
      this.state = {
        location: props.location,
        revalidation: props.revalidation,
        error: props.error
      };
    }
    static getDerivedStateFromError(error) {
      return { error };
    }
    static getDerivedStateFromProps(props, state2) {
      if (state2.location !== props.location || state2.revalidation !== "idle" && props.revalidation === "idle") {
        return {
          error: props.error,
          location: props.location,
          revalidation: props.revalidation
        };
      }
      return {
        error: props.error !== void 0 ? props.error : state2.error,
        location: state2.location,
        revalidation: props.revalidation || state2.revalidation
      };
    }
    componentDidCatch(error, errorInfo) {
      if (this.props.onError) {
        this.props.onError(error, errorInfo);
      } else {
        console.error(
          "React Router caught the following error during render",
          error
        );
      }
    }
    render() {
      let error = this.state.error;
      if (this.context && typeof error === "object" && error && "digest" in error && typeof error.digest === "string") {
        const decoded = decodeRouteErrorResponseDigest(error.digest);
        if (decoded) error = decoded;
      }
      let result = error !== void 0 ? /* @__PURE__ */ React2.createElement(RouteContext.Provider, { value: this.props.routeContext }, /* @__PURE__ */ React2.createElement(
        RouteErrorContext.Provider,
        {
          value: error,
          children: this.props.component
        }
      )) : this.props.children;
      if (this.context) {
        return /* @__PURE__ */ React2.createElement(RSCErrorHandler, { error }, result);
      }
      return result;
    }
  };
  RenderErrorBoundary.contextType = RSCRouterContext;
  var errorRedirectHandledMap = /* @__PURE__ */ new WeakMap();
  function RSCErrorHandler({
    children,
    error
  }) {
    let { basename, navigator: navigator2 } = React2.useContext(NavigationContext);
    if (typeof error === "object" && error && "digest" in error && typeof error.digest === "string") {
      let redirect2 = decodeRedirectErrorDigest(error.digest);
      if (redirect2) {
        let existingRedirect = errorRedirectHandledMap.get(error);
        if (existingRedirect) throw existingRedirect;
        let parsed = parseToInfo(redirect2.location, basename);
        let target = parsed.absoluteURL || parsed.to;
        validateNavigationTarget(
          redirect2.location,
          target,
          getNavigatorCurrentUrl(navigator2),
          "allow-explicit"
        );
        if (hasInvalidProtocol(target)) {
          throw new Error("Invalid redirect location");
        }
        if (isBrowser && !errorRedirectHandledMap.get(error)) {
          if (parsed.isExternal || redirect2.reloadDocument) {
            window.location.href = target;
          } else {
            const redirectPromise = Promise.resolve().then(
              () => window.__reactRouterDataRouter.navigate(parsed.to, {
                replace: redirect2.replace
              })
            );
            errorRedirectHandledMap.set(error, redirectPromise);
            throw redirectPromise;
          }
        }
        return /* @__PURE__ */ React2.createElement("meta", { httpEquiv: "refresh", content: `0;url=${target}` });
      }
    }
    return children;
  }
  function RenderedRoute({ routeContext, match, children }) {
    let dataRouterContext = React2.useContext(DataRouterContext);
    if (dataRouterContext && dataRouterContext.static && dataRouterContext.staticContext && (match.route.errorElement || match.route.ErrorBoundary)) {
      dataRouterContext.staticContext._deepestRenderedBoundaryId = match.route.id;
    }
    return /* @__PURE__ */ React2.createElement(RouteContext.Provider, { value: routeContext }, children);
  }
  function _renderMatches(matches, parentMatches = [], dataRouterOpts) {
    let dataRouterState = dataRouterOpts?.state;
    if (matches == null) {
      if (!dataRouterState) {
        return null;
      }
      if (dataRouterState.errors) {
        matches = dataRouterState.matches;
      } else if (parentMatches.length === 0 && !dataRouterState.initialized && dataRouterState.matches.length > 0) {
        matches = dataRouterState.matches;
      } else {
        return null;
      }
    }
    let renderedMatches = matches;
    let errors = dataRouterState?.errors;
    if (errors != null) {
      let errorIndex = renderedMatches.findIndex(
        (m) => m.route.id && errors?.[m.route.id] !== void 0
      );
      invariant(
        errorIndex >= 0,
        `Could not find a matching route for errors on route IDs: ${Object.keys(
          errors
        ).join(",")}`
      );
      renderedMatches = renderedMatches.slice(
        0,
        Math.min(renderedMatches.length, errorIndex + 1)
      );
    }
    let renderFallback = false;
    let fallbackIndex = -1;
    if (dataRouterOpts && dataRouterState) {
      renderFallback = dataRouterState.renderFallback;
      for (let i = 0; i < renderedMatches.length; i++) {
        let match = renderedMatches[i];
        if (match.route.HydrateFallback || match.route.hydrateFallbackElement) {
          fallbackIndex = i;
        }
        if (match.route.id) {
          let { loaderData, errors: errors2 } = dataRouterState;
          let needsToRunLoader = match.route.loader && !loaderData.hasOwnProperty(match.route.id) && (!errors2 || errors2[match.route.id] === void 0);
          if (match.route.lazy || needsToRunLoader) {
            if (dataRouterOpts.isStatic) {
              renderFallback = true;
            }
            if (fallbackIndex >= 0) {
              renderedMatches = renderedMatches.slice(0, fallbackIndex + 1);
            } else {
              renderedMatches = [renderedMatches[0]];
            }
            break;
          }
        }
      }
    }
    let onErrorHandler = dataRouterOpts?.onError;
    let onError = dataRouterState && onErrorHandler ? (error, errorInfo) => {
      onErrorHandler(error, {
        location: dataRouterState.location,
        params: dataRouterState.matches?.[0]?.params ?? {},
        pattern: getRoutePattern(dataRouterState.matches),
        errorInfo
      });
    } : void 0;
    return renderedMatches.reduceRight(
      (outlet, match, index) => {
        let error;
        let shouldRenderHydrateFallback = false;
        let errorElement = null;
        let hydrateFallbackElement = null;
        if (dataRouterState) {
          error = errors && match.route.id ? errors[match.route.id] : void 0;
          errorElement = match.route.errorElement || defaultErrorElement;
          if (renderFallback) {
            if (fallbackIndex < 0 && index === 0) {
              warningOnce(
                "route-fallback",
                false,
                "No `HydrateFallback` element provided to render during initial hydration"
              );
              shouldRenderHydrateFallback = true;
              hydrateFallbackElement = null;
            } else if (fallbackIndex === index) {
              shouldRenderHydrateFallback = true;
              hydrateFallbackElement = match.route.hydrateFallbackElement || null;
            }
          }
        }
        let matches2 = parentMatches.concat(renderedMatches.slice(0, index + 1));
        let getChildren = () => {
          let children;
          if (error) {
            children = errorElement;
          } else if (shouldRenderHydrateFallback) {
            children = hydrateFallbackElement;
          } else if (match.route.Component) {
            children = /* @__PURE__ */ React2.createElement(match.route.Component, null);
          } else if (match.route.element) {
            children = match.route.element;
          } else {
            children = outlet;
          }
          return /* @__PURE__ */ React2.createElement(
            RenderedRoute,
            {
              match,
              routeContext: {
                outlet,
                matches: matches2,
                isDataRoute: dataRouterState != null
              },
              children
            }
          );
        };
        return dataRouterState && (match.route.ErrorBoundary || match.route.errorElement || index === 0) ? /* @__PURE__ */ React2.createElement(
          RenderErrorBoundary,
          {
            location: dataRouterState.location,
            revalidation: dataRouterState.revalidation,
            component: errorElement,
            error,
            children: getChildren(),
            routeContext: { outlet: null, matches: matches2, isDataRoute: true },
            onError
          }
        ) : getChildren();
      },
      null
    );
  }
  function getDataRouterConsoleError(hookName) {
    return `${hookName} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
  }
  function useDataRouterContext(hookName) {
    let ctx = React2.useContext(DataRouterContext);
    invariant(ctx, getDataRouterConsoleError(hookName));
    return ctx;
  }
  function useDataRouterState(hookName) {
    let state2 = React2.useContext(DataRouterStateContext);
    invariant(state2, getDataRouterConsoleError(hookName));
    return state2;
  }
  function useRouteContext(hookName) {
    let route = React2.useContext(RouteContext);
    invariant(route, getDataRouterConsoleError(hookName));
    return route;
  }
  function useCurrentRouteId(hookName) {
    let route = useRouteContext(hookName);
    let thisRoute = route.matches[route.matches.length - 1];
    invariant(
      thisRoute.route.id,
      `${hookName} can only be used on routes that contain a unique "id"`
    );
    return thisRoute.route.id;
  }
  function useRouteId() {
    return useCurrentRouteId(
      "useRouteId"
      /* UseRouteId */
    );
  }
  function useNavigation() {
    let state2 = useDataRouterState(
      "useNavigation"
      /* UseNavigation */
    );
    return React2.useMemo(() => {
      let { matches, historyAction, ...rest } = state2.navigation;
      return rest;
    }, [state2.navigation]);
  }
  function useMatches() {
    let { matches, loaderData } = useDataRouterState(
      "useMatches"
      /* UseMatches */
    );
    return React2.useMemo(
      () => matches.map((m) => convertRouteMatchToUiMatch(m, loaderData)),
      [matches, loaderData]
    );
  }
  function useRouteError() {
    let error = React2.useContext(RouteErrorContext);
    let state2 = useDataRouterState(
      "useRouteError"
      /* UseRouteError */
    );
    let routeId = useCurrentRouteId(
      "useRouteError"
      /* UseRouteError */
    );
    if (error !== void 0) {
      return error;
    }
    return state2.errors?.[routeId];
  }
  function useNavigateStable() {
    let { router } = useDataRouterContext(
      "useNavigate"
      /* UseNavigateStable */
    );
    let id2 = useCurrentRouteId(
      "useNavigate"
      /* UseNavigateStable */
    );
    let activeRef = React2.useRef(false);
    useIsomorphicLayoutEffect(() => {
      activeRef.current = true;
    });
    let navigate = React2.useCallback(
      async (to, options = {}) => {
        warning(activeRef.current, navigateEffectWarning);
        if (!activeRef.current) return;
        if (typeof to === "number") {
          await router.navigate(to);
        } else {
          await router.navigate(to, { fromRouteId: id2, ...options });
        }
      },
      [router, id2]
    );
    return navigate;
  }
  var alreadyWarned = {};
  function warningOnce(key, cond, message) {
    if (!cond && !alreadyWarned[key]) {
      alreadyWarned[key] = true;
      warning(false, message);
    }
  }
  var USE_OPTIMISTIC = "useOptimistic";
  var useOptimisticImpl = React3[USE_OPTIMISTIC];
  var MemoizedDataRoutes = React3.memo(DataRoutes2);
  function DataRoutes2({
    routes,
    manifest,
    future,
    state: state2,
    isStatic,
    onError
  }) {
    return useRoutesImpl(routes, void 0, {
      manifest,
      state: state2,
      isStatic,
      onError,
      future
    });
  }
  function MemoryRouter({
    basename,
    children,
    initialEntries,
    initialIndex,
    useTransitions
  }) {
    let historyRef = React3.useRef();
    if (historyRef.current == null) {
      historyRef.current = createMemoryHistory({
        initialEntries,
        initialIndex,
        v5Compat: true
      });
    }
    let history = historyRef.current;
    let [state2, setStateImpl] = React3.useState({
      action: history.action,
      location: history.location
    });
    let setState = React3.useCallback(
      (newState) => {
        if (useTransitions === false) {
          setStateImpl(newState);
        } else {
          React3.startTransition(() => setStateImpl(newState));
        }
      },
      [useTransitions]
    );
    React3.useLayoutEffect(() => history.listen(setState), [history, setState]);
    return /* @__PURE__ */ React3.createElement(
      Router,
      {
        basename,
        children,
        location: state2.location,
        navigationType: state2.action,
        navigator: history,
        useTransitions
      }
    );
  }
  function Router({
    basename: basenameProp = "/",
    children = null,
    location: locationProp,
    navigationType = "POP",
    navigator: navigator2,
    static: staticProp = false,
    useTransitions
  }) {
    invariant(
      !useInRouterContext(),
      `You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`
    );
    let basename = basenameProp.replace(/^\/*/, "/");
    let navigationContext = React3.useMemo(
      () => ({
        basename,
        navigator: navigator2,
        static: staticProp,
        useTransitions,
        future: {}
      }),
      [basename, navigator2, staticProp, useTransitions]
    );
    if (typeof locationProp === "string") {
      locationProp = parsePath(locationProp);
    }
    let {
      pathname = "/",
      search = "",
      hash = "",
      state: state2 = null,
      key = "default",
      mask
    } = locationProp;
    let locationContext = React3.useMemo(() => {
      let trailingPathname = stripBasename(pathname, basename);
      if (trailingPathname == null) {
        return null;
      }
      return {
        location: {
          pathname: trailingPathname,
          search,
          hash,
          state: state2,
          key,
          mask
        },
        navigationType
      };
    }, [basename, pathname, search, hash, state2, key, navigationType, mask]);
    warning(
      locationContext != null,
      `<Router basename="${basename}"> is not able to match the URL "${pathname}${search}${hash}" because it does not start with the basename, so the <Router> won't render anything.`
    );
    if (locationContext == null) {
      return null;
    }
    return /* @__PURE__ */ React3.createElement(NavigationContext.Provider, { value: navigationContext }, /* @__PURE__ */ React3.createElement(LocationContext.Provider, { children, value: locationContext }));
  }
  var defaultMethod = "get";
  var defaultEncType = "application/x-www-form-urlencoded";
  function isHtmlElement(object) {
    return typeof HTMLElement !== "undefined" && object instanceof HTMLElement;
  }
  function isButtonElement(object) {
    return isHtmlElement(object) && object.tagName.toLowerCase() === "button";
  }
  function isFormElement(object) {
    return isHtmlElement(object) && object.tagName.toLowerCase() === "form";
  }
  function isInputElement(object) {
    return isHtmlElement(object) && object.tagName.toLowerCase() === "input";
  }
  function isModifiedEvent(event) {
    return !!(event.metaKey || event.altKey || event.ctrlKey || event.shiftKey);
  }
  function shouldProcessLinkClick(event, target) {
    return event.button === 0 && // Ignore everything but left clicks
    (!target || target === "_self") && // Let browser handle "target=_blank" etc.
    !isModifiedEvent(event);
  }
  var _formDataSupportsSubmitter = null;
  function isFormDataSubmitterSupported() {
    if (_formDataSupportsSubmitter === null) {
      try {
        new FormData(
          document.createElement("form"),
          // @ts-expect-error if FormData supports the submitter parameter, this will throw
          0
        );
        _formDataSupportsSubmitter = false;
      } catch (e2) {
        _formDataSupportsSubmitter = true;
      }
    }
    return _formDataSupportsSubmitter;
  }
  var supportedFormEncTypes = /* @__PURE__ */ new Set([
    "application/x-www-form-urlencoded",
    "multipart/form-data",
    "text/plain"
  ]);
  function getFormEncType(encType) {
    if (encType != null && !supportedFormEncTypes.has(encType)) {
      warning(
        false,
        `"${encType}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${defaultEncType}"`
      );
      return null;
    }
    return encType;
  }
  function getFormSubmissionInfo(target, basename) {
    let method;
    let action;
    let encType;
    let formData;
    let body;
    if (isFormElement(target)) {
      let attr = target.getAttribute("action");
      action = attr ? stripBasename(attr, basename) : null;
      method = target.getAttribute("method") || defaultMethod;
      encType = getFormEncType(target.getAttribute("enctype")) || defaultEncType;
      formData = new FormData(target);
    } else if (isButtonElement(target) || isInputElement(target) && (target.type === "submit" || target.type === "image")) {
      let form = target.form;
      if (form == null) {
        throw new Error(
          `Cannot submit a <button> or <input type="submit"> without a <form>`
        );
      }
      let attr = target.getAttribute("formaction") || form.getAttribute("action");
      action = attr ? stripBasename(attr, basename) : null;
      method = target.getAttribute("formmethod") || form.getAttribute("method") || defaultMethod;
      encType = getFormEncType(target.getAttribute("formenctype")) || getFormEncType(form.getAttribute("enctype")) || defaultEncType;
      formData = new FormData(form, target);
      if (!isFormDataSubmitterSupported()) {
        let { name, type, value } = target;
        if (type === "image") {
          let prefix = name ? `${name}.` : "";
          formData.append(`${prefix}x`, "0");
          formData.append(`${prefix}y`, "0");
        } else if (name) {
          formData.append(name, value);
        }
      }
    } else if (isHtmlElement(target)) {
      throw new Error(
        `Cannot submit element that is not <form>, <button>, or <input type="submit|image">`
      );
    } else {
      method = defaultMethod;
      action = null;
      encType = defaultEncType;
      body = target;
    }
    if (formData && encType === "text/plain") {
      body = formData;
      formData = void 0;
    }
    return { action, method: method.toLowerCase(), encType, formData, body };
  }
  var objectProtoNames2 = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
  var ESCAPE_LOOKUP = {
    "&": "\\u0026",
    ">": "\\u003e",
    "<": "\\u003c",
    "\u2028": "\\u2028",
    "\u2029": "\\u2029"
  };
  var ESCAPE_REGEX = /[&><\u2028\u2029]/g;
  function escapeHtml(html) {
    return html.replace(ESCAPE_REGEX, (match) => ESCAPE_LOOKUP[match]);
  }
  function invariant2(value, message) {
    if (value === false || value === null || typeof value === "undefined") {
      throw new Error(message);
    }
  }
  function singleFetchUrl(reqUrl, basename, trailingSlashAware, extension) {
    let url = typeof reqUrl === "string" ? new URL(
      reqUrl,
      // This can be called during the SSR flow via PrefetchPageLinksImpl so
      // don't assume window is available
      typeof window === "undefined" ? "server://singlefetch/" : window.location.origin
    ) : reqUrl;
    if (trailingSlashAware) {
      if (url.pathname.endsWith("/")) {
        url.pathname = `${url.pathname}_.${extension}`;
      } else {
        url.pathname = `${url.pathname}.${extension}`;
      }
    } else {
      if (url.pathname === "/") {
        url.pathname = `_root.${extension}`;
      } else if (basename && stripBasename(url.pathname, basename) === "/") {
        url.pathname = `${removeTrailingSlash(basename)}/_root.${extension}`;
      } else {
        url.pathname = `${removeTrailingSlash(url.pathname)}.${extension}`;
      }
    }
    return url;
  }
  async function loadRouteModule(route, routeModulesCache) {
    if (route.id in routeModulesCache) {
      return routeModulesCache[route.id];
    }
    try {
      let routeModule = await import(
        /* @vite-ignore */
        /* webpackIgnore: true */
        route.module
      );
      routeModulesCache[route.id] = routeModule;
      return routeModule;
    } catch (error) {
      console.error(
        `Error loading route module \`${route.module}\`, reloading page...`
      );
      console.error(error);
      if (window.__reactRouterContext && window.__reactRouterContext.isSpaMode && // @ts-expect-error
      import_meta.hot) {
        throw error;
      }
      window.location.reload();
      return new Promise(() => {
      });
    }
  }
  function isPageLinkDescriptor(object) {
    return object != null && typeof object.page === "string";
  }
  function isHtmlLinkDescriptor(object) {
    if (object == null) {
      return false;
    }
    if (object.href == null) {
      return object.rel === "preload" && typeof object.imageSrcSet === "string" && typeof object.imageSizes === "string";
    }
    return typeof object.rel === "string" && typeof object.href === "string";
  }
  async function getKeyedPrefetchLinks(matches, manifest, routeModules) {
    let links = await Promise.all(
      matches.map(async (match) => {
        let route = manifest.routes[match.route.id];
        if (route) {
          let mod = await loadRouteModule(route, routeModules);
          return mod.links ? mod.links() : [];
        }
        return [];
      })
    );
    return dedupeLinkDescriptors(
      links.flat(1).filter(isHtmlLinkDescriptor).filter((link) => link.rel === "stylesheet" || link.rel === "preload").map(
        (link) => link.rel === "stylesheet" ? { ...link, rel: "prefetch", as: "style" } : { ...link, rel: "prefetch" }
      )
    );
  }
  function getNewMatchesForLinks(page, nextMatches, currentMatches, manifest, location2, mode) {
    let isNew = (match, index) => {
      if (!currentMatches[index]) return true;
      return match.route.id !== currentMatches[index].route.id;
    };
    let matchPathChanged = (match, index) => {
      return (
        // param change, /users/123 -> /users/456
        currentMatches[index].pathname !== match.pathname || // splat param changed, which is not present in match.path
        // e.g. /files/images/avatar.jpg -> files/finances.xls
        currentMatches[index].route.path?.endsWith("*") && currentMatches[index].params["*"] !== match.params["*"]
      );
    };
    if (mode === "assets") {
      return nextMatches.filter(
        (match, index) => isNew(match, index) || matchPathChanged(match, index)
      );
    }
    if (mode === "data") {
      return nextMatches.filter((match, index) => {
        let manifestRoute = manifest.routes[match.route.id];
        if (!manifestRoute || !manifestRoute.hasLoader) {
          return false;
        }
        if (isNew(match, index) || matchPathChanged(match, index)) {
          return true;
        }
        if (match.route.shouldRevalidate) {
          let routeChoice = match.route.shouldRevalidate({
            currentUrl: new URL(
              location2.pathname + location2.search + location2.hash,
              window.origin
            ),
            currentParams: currentMatches[0]?.params || {},
            nextUrl: new URL(page, window.origin),
            nextParams: match.params,
            defaultShouldRevalidate: true
          });
          if (typeof routeChoice === "boolean") {
            return routeChoice;
          }
        }
        return true;
      });
    }
    return [];
  }
  function getModuleLinkHrefs(matches, manifest, { includeHydrateFallback } = {}) {
    return dedupeHrefs(
      matches.map((match) => {
        let route = manifest.routes[match.route.id];
        if (!route) return [];
        let hrefs = [route.module];
        if (route.clientActionModule) {
          hrefs = hrefs.concat(route.clientActionModule);
        }
        if (route.clientLoaderModule) {
          hrefs = hrefs.concat(route.clientLoaderModule);
        }
        if (includeHydrateFallback && route.hydrateFallbackModule) {
          hrefs = hrefs.concat(route.hydrateFallbackModule);
        }
        if (route.imports) {
          hrefs = hrefs.concat(route.imports);
        }
        return hrefs;
      }).flat(1)
    );
  }
  function dedupeHrefs(hrefs) {
    return [...new Set(hrefs)];
  }
  function sortKeys(obj) {
    let sorted = {};
    let keys = Object.keys(obj).sort();
    for (let key of keys) {
      sorted[key] = obj[key];
    }
    return sorted;
  }
  function dedupeLinkDescriptors(descriptors, preloads) {
    let set2 = /* @__PURE__ */ new Set();
    let preloadsSet = new Set(preloads);
    return descriptors.reduce((deduped, descriptor) => {
      let alreadyModulePreload = preloads && !isPageLinkDescriptor(descriptor) && descriptor.as === "script" && descriptor.href && preloadsSet.has(descriptor.href);
      if (alreadyModulePreload) {
        return deduped;
      }
      let key = JSON.stringify(sortKeys(descriptor));
      if (!set2.has(key)) {
        set2.add(key);
        deduped.push({ key, link: descriptor });
      }
      return deduped;
    }, []);
  }
  function useDataRouterContext2() {
    let context = React8.useContext(DataRouterContext);
    invariant2(
      context,
      "You must render this element inside a <DataRouterContext.Provider> element"
    );
    return context;
  }
  function useDataRouterStateContext() {
    let context = React8.useContext(DataRouterStateContext);
    invariant2(
      context,
      "You must render this element inside a <DataRouterStateContext.Provider> element"
    );
    return context;
  }
  var FrameworkContext = React8.createContext(void 0);
  FrameworkContext.displayName = "FrameworkContext";
  function useFrameworkContext() {
    let context = React8.useContext(FrameworkContext);
    invariant2(
      context,
      "You must render this element inside a <HydratedRouter> element"
    );
    return context;
  }
  function usePrefetchBehavior(prefetch, theirElementProps) {
    let frameworkContext = React8.useContext(FrameworkContext);
    let [maybePrefetch, setMaybePrefetch] = React8.useState(false);
    let [shouldPrefetch, setShouldPrefetch] = React8.useState(false);
    let { onFocus, onBlur, onMouseEnter, onMouseLeave, onTouchStart } = theirElementProps;
    let ref = React8.useRef(null);
    React8.useEffect(() => {
      if (prefetch === "render") {
        setShouldPrefetch(true);
      }
      if (prefetch === "viewport") {
        let callback = (entries) => {
          entries.forEach((entry) => {
            setShouldPrefetch(entry.isIntersecting);
          });
        };
        let observer = new IntersectionObserver(callback, { threshold: 0.5 });
        if (ref.current) observer.observe(ref.current);
        return () => {
          observer.disconnect();
        };
      }
    }, [prefetch]);
    React8.useEffect(() => {
      if (maybePrefetch) {
        let id2 = setTimeout(() => {
          setShouldPrefetch(true);
        }, 100);
        return () => {
          clearTimeout(id2);
        };
      }
    }, [maybePrefetch]);
    let setIntent = () => {
      setMaybePrefetch(true);
    };
    let cancelIntent = () => {
      setMaybePrefetch(false);
      setShouldPrefetch(false);
    };
    if (!frameworkContext) {
      return [false, ref, {}];
    }
    if (prefetch !== "intent") {
      return [shouldPrefetch, ref, {}];
    }
    return [
      shouldPrefetch,
      ref,
      {
        onFocus: composeEventHandlers(onFocus, setIntent),
        onBlur: composeEventHandlers(onBlur, cancelIntent),
        onMouseEnter: composeEventHandlers(onMouseEnter, setIntent),
        onMouseLeave: composeEventHandlers(onMouseLeave, cancelIntent),
        onTouchStart: composeEventHandlers(onTouchStart, setIntent)
      }
    ];
  }
  function composeEventHandlers(theirHandler, ourHandler) {
    return (event) => {
      theirHandler && theirHandler(event);
      if (!event.defaultPrevented) {
        ourHandler(event);
      }
    };
  }
  function PrefetchPageLinks({ page, ...linkProps }) {
    let rsc = useIsRSCRouterContext();
    let { nonce: contextNonce } = useFrameworkContext();
    let { router } = useDataRouterContext2();
    let matches = React8.useMemo(
      () => matchRoutes(router.routes, page, router.basename),
      [router.routes, page, router.basename]
    );
    if (!matches) {
      return null;
    }
    if (linkProps.nonce == null && contextNonce) {
      linkProps = { ...linkProps, nonce: contextNonce };
    }
    if (rsc) {
      return /* @__PURE__ */ React8.createElement(RSCPrefetchPageLinksImpl, { page, matches, ...linkProps });
    }
    return /* @__PURE__ */ React8.createElement(PrefetchPageLinksImpl, { page, matches, ...linkProps });
  }
  function useKeyedPrefetchLinks(matches) {
    let { manifest, routeModules } = useFrameworkContext();
    let [keyedPrefetchLinks, setKeyedPrefetchLinks] = React8.useState([]);
    React8.useEffect(() => {
      let interrupted = false;
      void getKeyedPrefetchLinks(matches, manifest, routeModules).then(
        (links) => {
          if (!interrupted) {
            setKeyedPrefetchLinks(links);
          }
        }
      );
      return () => {
        interrupted = true;
      };
    }, [matches, manifest, routeModules]);
    return keyedPrefetchLinks;
  }
  function RSCPrefetchPageLinksImpl({
    page,
    matches: nextMatches,
    ...linkProps
  }) {
    let location2 = useLocation();
    let { future } = useFrameworkContext();
    let { basename } = useDataRouterContext2();
    let dataHrefs = React8.useMemo(() => {
      if (page === location2.pathname + location2.search + location2.hash) {
        return [];
      }
      let url = singleFetchUrl(
        page,
        basename,
        future.v8_trailingSlashAwareDataRequests,
        "rsc"
      );
      let hasSomeRoutesWithShouldRevalidate = false;
      let targetRoutes = [];
      for (let match of nextMatches) {
        if (typeof match.route.shouldRevalidate === "function") {
          hasSomeRoutesWithShouldRevalidate = true;
        } else {
          targetRoutes.push(match.route.id);
        }
      }
      if (hasSomeRoutesWithShouldRevalidate && targetRoutes.length > 0) {
        url.searchParams.set("_routes", targetRoutes.join(","));
      }
      return [url.pathname + url.search];
    }, [
      basename,
      future.v8_trailingSlashAwareDataRequests,
      page,
      location2,
      nextMatches
    ]);
    return /* @__PURE__ */ React8.createElement(React8.Fragment, null, dataHrefs.map((href) => /* @__PURE__ */ React8.createElement("link", { key: href, rel: "prefetch", as: "fetch", href, ...linkProps })));
  }
  function PrefetchPageLinksImpl({
    page,
    matches: nextMatches,
    ...linkProps
  }) {
    let location2 = useLocation();
    let { future, manifest, routeModules } = useFrameworkContext();
    let { basename } = useDataRouterContext2();
    let { loaderData, matches } = useDataRouterStateContext();
    let newMatchesForData = React8.useMemo(
      () => getNewMatchesForLinks(
        page,
        nextMatches,
        matches,
        manifest,
        location2,
        "data"
      ),
      [page, nextMatches, matches, manifest, location2]
    );
    let newMatchesForAssets = React8.useMemo(
      () => getNewMatchesForLinks(
        page,
        nextMatches,
        matches,
        manifest,
        location2,
        "assets"
      ),
      [page, nextMatches, matches, manifest, location2]
    );
    let dataHrefs = React8.useMemo(() => {
      if (page === location2.pathname + location2.search + location2.hash) {
        return [];
      }
      let routesParams = /* @__PURE__ */ new Set();
      let foundOptOutRoute = false;
      nextMatches.forEach((m) => {
        let manifestRoute = manifest.routes[m.route.id];
        if (!manifestRoute || !manifestRoute.hasLoader) {
          return;
        }
        if (!newMatchesForData.some((m2) => m2.route.id === m.route.id) && m.route.id in loaderData && routeModules[m.route.id]?.shouldRevalidate) {
          foundOptOutRoute = true;
        } else if (manifestRoute.hasClientLoader) {
          foundOptOutRoute = true;
        } else {
          routesParams.add(m.route.id);
        }
      });
      if (routesParams.size === 0) {
        return [];
      }
      let url = singleFetchUrl(
        page,
        basename,
        future.v8_trailingSlashAwareDataRequests,
        "data"
      );
      if (foundOptOutRoute && routesParams.size > 0) {
        url.searchParams.set(
          "_routes",
          nextMatches.filter((m) => routesParams.has(m.route.id)).map((m) => m.route.id).join(",")
        );
      }
      return [url.pathname + url.search];
    }, [
      basename,
      future.v8_trailingSlashAwareDataRequests,
      loaderData,
      location2,
      manifest,
      newMatchesForData,
      nextMatches,
      page,
      routeModules
    ]);
    let moduleHrefs = React8.useMemo(
      () => getModuleLinkHrefs(newMatchesForAssets, manifest),
      [newMatchesForAssets, manifest]
    );
    let keyedPrefetchLinks = useKeyedPrefetchLinks(newMatchesForAssets);
    return /* @__PURE__ */ React8.createElement(React8.Fragment, null, dataHrefs.map((href) => /* @__PURE__ */ React8.createElement("link", { key: href, rel: "prefetch", as: "fetch", href, ...linkProps })), moduleHrefs.map((href) => /* @__PURE__ */ React8.createElement("link", { key: href, rel: "modulepreload", href, ...linkProps })), keyedPrefetchLinks.map(({ key, link }) => (
      // these don't spread `linkProps` because they are full link descriptors
      // already with their own props
      /* @__PURE__ */ React8.createElement(
        "link",
        {
          key,
          nonce: linkProps.nonce,
          ...link,
          crossOrigin: link.crossOrigin ?? linkProps.crossOrigin
        }
      )
    )));
  }
  function mergeRefs(...refs) {
    return (value) => {
      refs.forEach((ref) => {
        if (typeof ref === "function") {
          ref(value);
        } else if (ref != null) {
          ref.current = value;
        }
      });
    };
  }
  var isBrowser2 = typeof window !== "undefined" && typeof window.document !== "undefined" && typeof window.document.createElement !== "undefined";
  try {
    if (isBrowser2) {
      window.__reactRouterVersion = // @ts-expect-error
      "7.18.3";
    }
  } catch (e2) {
  }
  function HistoryRouter({
    basename,
    children,
    history,
    useTransitions
  }) {
    let [state2, setStateImpl] = React10.useState({
      action: history.action,
      location: history.location
    });
    let setState = React10.useCallback(
      (newState) => {
        if (useTransitions === false) {
          setStateImpl(newState);
        } else {
          React10.startTransition(() => setStateImpl(newState));
        }
      },
      [useTransitions]
    );
    React10.useLayoutEffect(() => history.listen(setState), [history, setState]);
    return /* @__PURE__ */ React10.createElement(
      Router,
      {
        basename,
        children,
        location: state2.location,
        navigationType: state2.action,
        navigator: history,
        useTransitions
      }
    );
  }
  HistoryRouter.displayName = "unstable_HistoryRouter";
  var Link = React10.forwardRef(
    function LinkWithRef({
      onClick,
      discover = "render",
      prefetch = "none",
      relative,
      reloadDocument,
      replace: replace2,
      mask,
      state: state2,
      target,
      to,
      preventScrollReset,
      viewTransition,
      defaultShouldRevalidate,
      ...rest
    }, forwardedRef) {
      let { basename, navigator: navigator2, useTransitions } = React10.useContext(NavigationContext);
      let isAbsolute = typeof to === "string" && ABSOLUTE_URL_REGEX.test(to);
      let parsed = parseToInfo(to, basename);
      to = parsed.to;
      let href = useHref(to, { relative });
      let location2 = useLocation();
      let maskedHref = null;
      if (mask) {
        let resolved = resolveTo(
          mask,
          [],
          location2.mask ? location2.mask.pathname : "/",
          true
        );
        if (basename !== "/") {
          resolved.pathname = resolved.pathname === "/" ? basename : joinPaths([basename, resolved.pathname]);
        }
        maskedHref = navigator2.createHref(resolved);
      }
      let [shouldPrefetch, prefetchRef, prefetchHandlers] = usePrefetchBehavior(
        prefetch,
        rest
      );
      let internalOnClick = useLinkClickHandler(to, {
        replace: replace2,
        mask,
        state: state2,
        target,
        preventScrollReset,
        relative,
        viewTransition,
        defaultShouldRevalidate,
        useTransitions
      });
      function handleClick(event) {
        if (onClick) onClick(event);
        if (!event.defaultPrevented) {
          internalOnClick(event);
        }
      }
      let isSpaLink = !(parsed.isExternal || reloadDocument);
      let link = (
        // eslint-disable-next-line jsx-a11y/anchor-has-content
        /* @__PURE__ */ React10.createElement(
          "a",
          {
            ...rest,
            ...prefetchHandlers,
            href: (isSpaLink ? maskedHref : void 0) || parsed.absoluteURL || href,
            onClick: isSpaLink ? handleClick : onClick,
            ref: mergeRefs(forwardedRef, prefetchRef),
            target,
            "data-discover": !isAbsolute && discover === "render" ? "true" : void 0
          }
        )
      );
      return shouldPrefetch && !isAbsolute ? /* @__PURE__ */ React10.createElement(React10.Fragment, null, link, /* @__PURE__ */ React10.createElement(PrefetchPageLinks, { page: href })) : link;
    }
  );
  Link.displayName = "Link";
  var NavLink = React10.forwardRef(
    function NavLinkWithRef({
      "aria-current": ariaCurrentProp = "page",
      caseSensitive = false,
      className: classNameProp = "",
      end = false,
      style: styleProp,
      to,
      viewTransition,
      children,
      ...rest
    }, ref) {
      let path = useResolvedPath(to, { relative: rest.relative });
      let location2 = useLocation();
      let routerState = React10.useContext(DataRouterStateContext);
      let { navigator: navigator2, basename } = React10.useContext(NavigationContext);
      let isTransitioning = routerState != null && // Conditional usage is OK here because the usage of a data router is static
      // eslint-disable-next-line react-hooks/rules-of-hooks
      useViewTransitionState(path) && viewTransition === true;
      let toPathname = navigator2.encodeLocation ? navigator2.encodeLocation(path).pathname : path.pathname;
      let locationPathname = location2.pathname;
      let nextLocationPathname = routerState && routerState.navigation && routerState.navigation.location ? routerState.navigation.location.pathname : null;
      if (!caseSensitive) {
        locationPathname = locationPathname.toLowerCase();
        nextLocationPathname = nextLocationPathname ? nextLocationPathname.toLowerCase() : null;
        toPathname = toPathname.toLowerCase();
      }
      if (nextLocationPathname && basename) {
        nextLocationPathname = stripBasename(nextLocationPathname, basename) || nextLocationPathname;
      }
      const endSlashPosition = toPathname !== "/" && toPathname.endsWith("/") ? toPathname.length - 1 : toPathname.length;
      let isActive = locationPathname === toPathname || !end && locationPathname.startsWith(toPathname) && locationPathname.charAt(endSlashPosition) === "/";
      let isPending = nextLocationPathname != null && (nextLocationPathname === toPathname || !end && nextLocationPathname.startsWith(toPathname) && nextLocationPathname.charAt(toPathname.length) === "/");
      let renderProps = {
        isActive,
        isPending,
        isTransitioning
      };
      let ariaCurrent = isActive ? ariaCurrentProp : void 0;
      let className;
      if (typeof classNameProp === "function") {
        className = classNameProp(renderProps);
      } else {
        className = [
          classNameProp,
          isActive ? "active" : null,
          isPending ? "pending" : null,
          isTransitioning ? "transitioning" : null
        ].filter(Boolean).join(" ");
      }
      let style = typeof styleProp === "function" ? styleProp(renderProps) : styleProp;
      return /* @__PURE__ */ React10.createElement(
        Link,
        {
          ...rest,
          "aria-current": ariaCurrent,
          className,
          ref,
          style,
          to,
          viewTransition
        },
        typeof children === "function" ? children(renderProps) : children
      );
    }
  );
  NavLink.displayName = "NavLink";
  var Form = React10.forwardRef(
    ({
      discover = "render",
      fetcherKey,
      navigate,
      reloadDocument,
      replace: replace2,
      state: state2,
      method = defaultMethod,
      action,
      onSubmit,
      relative,
      preventScrollReset,
      viewTransition,
      defaultShouldRevalidate,
      ...props
    }, forwardedRef) => {
      let { useTransitions } = React10.useContext(NavigationContext);
      let submit = useSubmit();
      let formAction = useFormAction(action, { relative });
      let formMethod = method.toLowerCase() === "get" ? "get" : "post";
      let isAbsolute = typeof action === "string" && ABSOLUTE_URL_REGEX.test(action);
      let submitHandler = (event) => {
        onSubmit && onSubmit(event);
        if (event.defaultPrevented) return;
        event.preventDefault();
        let submitter = event.nativeEvent.submitter;
        let submitMethod = submitter?.getAttribute("formmethod") || method;
        let doSubmit = () => submit(submitter || event.currentTarget, {
          fetcherKey,
          method: submitMethod,
          navigate,
          replace: replace2,
          state: state2,
          relative,
          preventScrollReset,
          viewTransition,
          defaultShouldRevalidate
        });
        if (useTransitions && navigate !== false) {
          React10.startTransition(() => doSubmit());
        } else {
          doSubmit();
        }
      };
      return /* @__PURE__ */ React10.createElement(
        "form",
        {
          ref: forwardedRef,
          method: formMethod,
          action: formAction,
          onSubmit: reloadDocument ? onSubmit : submitHandler,
          ...props,
          "data-discover": !isAbsolute && discover === "render" ? "true" : void 0
        }
      );
    }
  );
  Form.displayName = "Form";
  function ScrollRestoration({
    getKey,
    storageKey,
    ...props
  }) {
    let remixContext = React10.useContext(FrameworkContext);
    let { basename } = React10.useContext(NavigationContext);
    let location2 = useLocation();
    let matches = useMatches();
    useScrollRestoration({ getKey, storageKey });
    let ssrKey = React10.useMemo(
      () => {
        if (!remixContext || !getKey) return null;
        let userKey = getScrollRestorationKey(
          location2,
          matches,
          basename,
          getKey
        );
        return userKey !== location2.key ? userKey : null;
      },
      // Nah, we only need this the first time for the SSR render
      // eslint-disable-next-line react-hooks/exhaustive-deps
      []
    );
    if (!remixContext || remixContext.isSpaMode) {
      return null;
    }
    let restoreScroll = ((storageKey2, restoreKey) => {
      if (!window.history.state || !window.history.state.key) {
        let key = Math.random().toString(32).slice(2);
        window.history.replaceState({ key }, "");
      }
      try {
        let positions = JSON.parse(sessionStorage.getItem(storageKey2) || "{}");
        let storedY = positions[restoreKey || window.history.state.key];
        if (typeof storedY === "number") {
          window.scrollTo(0, storedY);
        }
      } catch (error) {
        console.error(error);
        sessionStorage.removeItem(storageKey2);
      }
    }).toString();
    if (props.nonce == null && remixContext?.nonce) {
      props.nonce = remixContext.nonce;
    }
    return /* @__PURE__ */ React10.createElement(
      "script",
      {
        ...props,
        suppressHydrationWarning: true,
        dangerouslySetInnerHTML: {
          __html: `(${restoreScroll})(${escapeHtml(
            JSON.stringify(storageKey || SCROLL_RESTORATION_STORAGE_KEY)
          )}, ${escapeHtml(JSON.stringify(ssrKey))})`
        }
      }
    );
  }
  ScrollRestoration.displayName = "ScrollRestoration";
  function getDataRouterConsoleError2(hookName) {
    return `${hookName} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
  }
  function useDataRouterContext3(hookName) {
    let ctx = React10.useContext(DataRouterContext);
    invariant(ctx, getDataRouterConsoleError2(hookName));
    return ctx;
  }
  function useDataRouterState2(hookName) {
    let state2 = React10.useContext(DataRouterStateContext);
    invariant(state2, getDataRouterConsoleError2(hookName));
    return state2;
  }
  function useLinkClickHandler(to, {
    target,
    replace: replaceProp,
    mask,
    state: state2,
    preventScrollReset,
    relative,
    viewTransition,
    defaultShouldRevalidate,
    useTransitions
  } = {}) {
    let navigate = useNavigate();
    let location2 = useLocation();
    let path = useResolvedPath(to, { relative });
    return React10.useCallback(
      (event) => {
        if (shouldProcessLinkClick(event, target)) {
          event.preventDefault();
          let replace2 = replaceProp !== void 0 ? replaceProp : createPath(location2) === createPath(path);
          let doNavigate = () => navigate(to, {
            replace: replace2,
            mask,
            state: state2,
            preventScrollReset,
            relative,
            viewTransition,
            defaultShouldRevalidate
          });
          if (useTransitions) {
            React10.startTransition(() => doNavigate());
          } else {
            doNavigate();
          }
        }
      },
      [
        location2,
        navigate,
        path,
        replaceProp,
        mask,
        state2,
        target,
        to,
        preventScrollReset,
        relative,
        viewTransition,
        defaultShouldRevalidate,
        useTransitions
      ]
    );
  }
  var fetcherId = 0;
  var getUniqueFetcherId = () => `__${String(++fetcherId)}__`;
  function useSubmit() {
    let { router } = useDataRouterContext3(
      "useSubmit"
      /* UseSubmit */
    );
    let { basename } = React10.useContext(NavigationContext);
    let currentRouteId = useRouteId();
    let routerFetch = router.fetch;
    let routerNavigate = router.navigate;
    return React10.useCallback(
      async (target, options = {}) => {
        let { action, method, encType, formData, body } = getFormSubmissionInfo(
          target,
          basename
        );
        if (options.navigate === false) {
          let key = options.fetcherKey || getUniqueFetcherId();
          await routerFetch(key, currentRouteId, options.action || action, {
            defaultShouldRevalidate: options.defaultShouldRevalidate,
            preventScrollReset: options.preventScrollReset,
            formData,
            body,
            formMethod: options.method || method,
            formEncType: options.encType || encType,
            flushSync: options.flushSync
          });
        } else {
          await routerNavigate(options.action || action, {
            defaultShouldRevalidate: options.defaultShouldRevalidate,
            preventScrollReset: options.preventScrollReset,
            formData,
            body,
            formMethod: options.method || method,
            formEncType: options.encType || encType,
            replace: options.replace,
            state: options.state,
            fromRouteId: currentRouteId,
            flushSync: options.flushSync,
            viewTransition: options.viewTransition
          });
        }
      },
      [routerFetch, routerNavigate, basename, currentRouteId]
    );
  }
  function useFormAction(action, { relative } = {}) {
    let { basename } = React10.useContext(NavigationContext);
    let routeContext = React10.useContext(RouteContext);
    invariant(routeContext, "useFormAction must be used inside a RouteContext");
    let [match] = routeContext.matches.slice(-1);
    let path = { ...useResolvedPath(action ? action : ".", { relative }) };
    let location2 = useLocation();
    if (action == null) {
      path.search = location2.search;
      let params = new URLSearchParams(path.search);
      let indexValues = params.getAll("index");
      let hasNakedIndexParam = indexValues.some((v) => v === "");
      if (hasNakedIndexParam) {
        params.delete("index");
        indexValues.filter((v) => v).forEach((v) => params.append("index", v));
        let qs = params.toString();
        path.search = qs ? `?${qs}` : "";
      }
    }
    if ((!action || action === ".") && match.route.index) {
      path.search = path.search ? path.search.replace(/^\?/, "?index&") : "?index";
    }
    if (basename !== "/") {
      path.pathname = path.pathname === "/" ? basename : joinPaths([basename, path.pathname]);
    }
    return createPath(path);
  }
  var SCROLL_RESTORATION_STORAGE_KEY = "react-router-scroll-positions";
  var savedScrollPositions = {};
  function getScrollRestorationKey(location2, matches, basename, getKey) {
    let key = null;
    if (getKey) {
      if (basename !== "/") {
        key = getKey(
          {
            ...location2,
            pathname: stripBasename(location2.pathname, basename) || location2.pathname
          },
          matches
        );
      } else {
        key = getKey(location2, matches);
      }
    }
    if (key == null) {
      key = location2.key;
    }
    return key;
  }
  function useScrollRestoration({
    getKey,
    storageKey
  } = {}) {
    let { router } = useDataRouterContext3(
      "useScrollRestoration"
      /* UseScrollRestoration */
    );
    let { restoreScrollPosition, preventScrollReset } = useDataRouterState2(
      "useScrollRestoration"
      /* UseScrollRestoration */
    );
    let { basename } = React10.useContext(NavigationContext);
    let location2 = useLocation();
    let matches = useMatches();
    let navigation = useNavigation();
    React10.useEffect(() => {
      window.history.scrollRestoration = "manual";
      return () => {
        window.history.scrollRestoration = "auto";
      };
    }, []);
    usePageHide(
      React10.useCallback(() => {
        if (navigation.state === "idle") {
          let key = getScrollRestorationKey(location2, matches, basename, getKey);
          savedScrollPositions[key] = window.scrollY;
        }
        try {
          sessionStorage.setItem(
            storageKey || SCROLL_RESTORATION_STORAGE_KEY,
            JSON.stringify(savedScrollPositions)
          );
        } catch (error) {
          warning(
            false,
            `Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${error}).`
          );
        }
        window.history.scrollRestoration = "auto";
      }, [navigation.state, getKey, basename, location2, matches, storageKey])
    );
    if (typeof document !== "undefined") {
      React10.useLayoutEffect(() => {
        try {
          let sessionPositions = sessionStorage.getItem(
            storageKey || SCROLL_RESTORATION_STORAGE_KEY
          );
          if (sessionPositions) {
            savedScrollPositions = JSON.parse(sessionPositions);
          }
        } catch (e2) {
        }
      }, [storageKey]);
      React10.useLayoutEffect(() => {
        let disableScrollRestoration = router?.enableScrollRestoration(
          savedScrollPositions,
          () => window.scrollY,
          getKey ? (location22, matches2) => getScrollRestorationKey(location22, matches2, basename, getKey) : void 0
        );
        return () => disableScrollRestoration && disableScrollRestoration();
      }, [router, basename, getKey]);
      React10.useLayoutEffect(() => {
        if (restoreScrollPosition === false) {
          return;
        }
        if (typeof restoreScrollPosition === "number") {
          window.scrollTo(0, restoreScrollPosition);
          return;
        }
        try {
          if (location2.hash) {
            let el2 = document.getElementById(
              decodeURIComponent(location2.hash.slice(1))
            );
            if (el2) {
              el2.scrollIntoView();
              return;
            }
          }
        } catch {
          warning(
            false,
            `"${location2.hash.slice(
              1
            )}" is not a decodable element ID. The view will not scroll to it.`
          );
        }
        if (preventScrollReset === true) {
          return;
        }
        window.scrollTo(0, 0);
      }, [location2, restoreScrollPosition, preventScrollReset]);
    }
  }
  function usePageHide(callback, options) {
    let { capture } = options || {};
    React10.useEffect(() => {
      let opts = capture != null ? { capture } : void 0;
      window.addEventListener("pagehide", callback, opts);
      return () => {
        window.removeEventListener("pagehide", callback, opts);
      };
    }, [callback, capture]);
  }
  function useViewTransitionState(to, { relative } = {}) {
    let vtContext = React10.useContext(ViewTransitionContext);
    invariant(
      vtContext != null,
      "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
    );
    let { basename } = useDataRouterContext3(
      "useViewTransitionState"
      /* useViewTransitionState */
    );
    let path = useResolvedPath(to, { relative });
    if (!vtContext.isTransitioning) {
      return false;
    }
    let currentPath = stripBasename(vtContext.currentLocation.pathname, basename) || vtContext.currentLocation.pathname;
    let nextPath = stripBasename(vtContext.nextLocation.pathname, basename) || vtContext.nextLocation.pathname;
    return matchPath(path.pathname, nextPath) != null || matchPath(path.pathname, currentPath) != null;
  }

  // ../../opt/files/kit/index.tsx
  var import_jsx_runtime26 = __toESM(require_jsx_runtime());
  function RouteBridge() {
    const location2 = useLocation();
    const navigate = useNavigate();
    (0, import_react29.useEffect)(() => {
      window.instinctFile.route(location2.pathname + location2.search + location2.hash);
    }, [location2]);
    (0, import_react29.useEffect)(() => {
      const restore = (event) => navigate(event.detail, { replace: true });
      window.addEventListener("instinct-route", restore);
      return () => window.removeEventListener("instinct-route", restore);
    }, [navigate]);
    return null;
  }
  function FileRouter({ children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(MemoryRouter, { initialEntries: [window.instinctFile.initialRoute], children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(RouteBridge, {}),
      children
    ] });
  }

  // src/App.tsx
  var import_react30 = __toESM(require_react());

  // src/gender.ts
  var WORDS = {
    "\u05DE\u05E9\u05DB\u05D9": "\u05DE\u05E9\u05D5\u05DA",
    "\u05D4\u05D5\u05E8\u05D9\u05D3\u05D9": "\u05D4\u05D5\u05E8\u05D3",
    "\u05E7\u05D7\u05D9": "\u05E7\u05D7",
    "\u05DC\u05D7\u05E6\u05D9": "\u05DC\u05D7\u05E5",
    "\u05DB\u05EA\u05D1\u05D9": "\u05DB\u05EA\u05D5\u05D1",
    "\u05D1\u05D7\u05E8\u05D9": "\u05D1\u05D7\u05E8",
    "\u05D1\u05D8\u05DC\u05D9": "\u05D1\u05D8\u05DC",
    "\u05EA\u05DC\u05D7\u05E6\u05D9": "\u05EA\u05DC\u05D7\u05E5",
    "\u05E9\u05DC\u05D7\u05D9": "\u05E9\u05DC\u05D7",
    "\u05D7\u05D6\u05E8\u05D9": "\u05D7\u05D6\u05D5\u05E8",
    "\u05D6\u05E8\u05E7\u05D9": "\u05D6\u05E8\u05D5\u05E7",
    "\u05D4\u05E6\u05D8\u05E8\u05E4\u05D9": "\u05D4\u05E6\u05D8\u05E8\u05E3",
    "\u05E4\u05EA\u05D7\u05D9": "\u05E4\u05EA\u05D7",
    "\u05E8\u05D0\u05D9": "\u05E8\u05D0\u05D4",
    "\u05E1\u05D2\u05E8\u05D9": "\u05E1\u05D2\u05D5\u05E8",
    "\u05D2\u05E8\u05E8\u05D9": "\u05D2\u05E8\u05D5\u05E8",
    "\u05D1\u05D3\u05E7\u05D9": "\u05D1\u05D3\u05D5\u05E7",
    "\u05EA\u05EA\u05E7\u05E0\u05D9": "\u05EA\u05EA\u05E7\u05DF",
    "\u05EA\u05D5\u05E8\u05D9\u05D3\u05D9": "\u05EA\u05D5\u05E8\u05D9\u05D3",
    "\u05E0\u05E1\u05D9": "\u05E0\u05E1\u05D4",
    "\u05D4\u05E7\u05E9\u05D9": "\u05D4\u05E7\u05E9",
    "\u05D4\u05E7\u05D9\u05E9\u05D9": "\u05D4\u05E7\u05E9",
    "\u05D4\u05D3\u05DC\u05D9\u05E7\u05D9": "\u05D4\u05D3\u05DC\u05E7",
    "\u05DB\u05D1\u05D9": "\u05DB\u05D1\u05D4",
    "\u05D3\u05DC\u05D2\u05D9": "\u05D3\u05DC\u05D2",
    "\u05D0\u05DC\u05D9\u05D9\u05DA": "\u05D0\u05DC\u05D9\u05DA",
    "\u05D4\u05DE\u05E0\u05E6\u05D7\u05EA": "\u05D4\u05DE\u05E0\u05E6\u05D7",
    "\u05DE\u05EA\u05D7\u05D9\u05DC\u05D5\u05EA": "\u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD",
    "\u05DE\u05D7\u05DB\u05D5\u05EA": "\u05DE\u05D7\u05DB\u05D9\u05DD",
    "\u05DB\u05D5\u05DC\u05DF": "\u05DB\u05D5\u05DC\u05DD",
    "\u05DC\u05D7\u05D1\u05E8\u05D5\u05EA": "\u05DC\u05D7\u05D1\u05E8\u05D9\u05DD",
    "\u05D4\u05D7\u05D1\u05E8\u05D5\u05EA": "\u05D4\u05D7\u05D1\u05E8\u05D9\u05DD",
    "\u05E0\u05DB\u05E0\u05E1\u05D5\u05EA": "\u05E0\u05DB\u05E0\u05E1\u05D9\u05DD",
    "\u05E4\u05D5\u05EA\u05D7\u05D5\u05EA": "\u05E4\u05D5\u05EA\u05D7\u05D9\u05DD",
    "\u05DE\u05EA\u05D0\u05DE\u05E0\u05D5\u05EA": "\u05DE\u05EA\u05D0\u05DE\u05E0\u05D9\u05DD",
    "\u05DE\u05E9\u05D7\u05E7\u05D5\u05EA": "\u05DE\u05E9\u05D7\u05E7\u05D9\u05DD",
    "\u05D1\u05D5\u05E0\u05D5\u05EA": "\u05D1\u05D5\u05E0\u05D9\u05DD",
    "\u05D5\u05DC\u05D5\u05D7\u05E6\u05D5\u05EA": "\u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD",
    "\u05DB\u05D5\u05EA\u05D1\u05D5\u05EA": "\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD",
    "\u05E9\u05D7\u05E7\u05E0\u05D9\u05EA": "\u05E9\u05D7\u05E7\u05DF",
    "\u05DC\u05E9\u05D7\u05E7\u05E0\u05D9\u05EA": "\u05DC\u05E9\u05D7\u05E7\u05DF",
    "\u05D5\u05DE\u05E9\u05DB\u05D9": "\u05D5\u05DE\u05E9\u05D5\u05DA",
    "\u05D7\u05D1\u05E8\u05D5\u05EA": "\u05D7\u05D1\u05E8\u05D9\u05DD",
    "\u05D7\u05D1\u05E8\u05D4": "\u05D7\u05D1\u05E8"
  };
  var H2 = "\u0590-\u05FF";
  var RE = new RegExp(`(?<![${H2}])(${Object.keys(WORDS).join("|")})(?![${H2}])`, "g");
  function toMasc(s) {
    let t = s.replace(RE, (m) => WORDS[m] || m);
    if (t.trim() === "\u05D0\u05EA") t = t.replace("\u05D0\u05EA", "\u05D0\u05EA\u05D4");
    else t = t.replace(/^(\s*)את(?= ·| סיימת| המנצח)/, "$1\u05D0\u05EA\u05D4");
    return t;
  }
  var masc = false;
  var store = /* @__PURE__ */ new WeakMap();
  var attrs = ["placeholder", "aria-label", "title"];
  function inDed(n) {
    let e2 = n && (n.nodeType === 1 ? n : n.parentElement);
    while (e2) {
      if (e2.classList && e2.classList.contains("rk-ded")) return true;
      e2 = e2.parentElement;
    }
    return false;
  }
  function fixText(n) {
    const cur = n.nodeValue || "";
    const st3 = store.get(n);
    let orig = cur;
    if (st3 && st3.out === cur) orig = st3.o;
    const out = masc && !inDed(n) ? toMasc(orig) : orig;
    if (out !== cur) n.nodeValue = out;
    store.set(n, { o: orig, out });
  }
  var astore = /* @__PURE__ */ new WeakMap();
  function fixAttrs(e2) {
    for (const a of attrs) {
      const cur = e2.getAttribute(a);
      if (cur == null) continue;
      const m = astore.get(e2) || {};
      const st3 = m[a];
      let orig = cur;
      if (st3 && st3.out === cur) orig = st3.o;
      const out = masc && !inDed(e2) ? toMasc(orig) : orig;
      if (out !== cur) e2.setAttribute(a, out);
      m[a] = { o: orig, out };
      astore.set(e2, m);
    }
  }
  function walk(root) {
    if (root.nodeType === 3) {
      fixText(root);
      return;
    }
    if (root.nodeType !== 1) return;
    fixAttrs(root);
    const w2 = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n = w2.nextNode();
    while (n) {
      if (n.nodeType === 3) fixText(n);
      else fixAttrs(n);
      n = w2.nextNode();
    }
  }
  var started = false;
  function setMasc(v) {
    if (typeof document === "undefined") return;
    const changed = masc !== v;
    masc = v;
    if (!started) {
      started = true;
      new MutationObserver((ms2) => {
        for (const m of ms2) {
          if (m.type === "characterData") fixText(m.target);
          else if (m.type === "attributes") fixAttrs(m.target);
          else m.addedNodes.forEach((x2) => walk(x2));
        }
      }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: attrs });
    }
    if (changed || v) walk(document.body);
  }

  // src/turnclip.ts
  var turnclip_default = "data:audio/wav;base64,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SABIAFAARwBRAE8AVgBCAD0AOwBKAEIAPQBWAFMARgBQAEMASwA1ADgASgBAAEcANgBIAEQARQBMAFIAUABPAFwAUwBdAF8AVQBhAGsASwBtAEoAYgBTAGgAZwBTAHkAWQByAFEAVABnAF4AagBMAG4AXABbAFIASgBNAFgAYQA8AD8AYgAwADwAQQBLAFQAQQBOAEgAUQBHADkAKgA4AEgAPgBGADEAPQAjABIAFAAMABwAAQAOAA4AAwAAAAAA/P8FAAoA9//2//X/7//v/9//6v/0/+3/3P/T/97/2f/P/7z/2P+1/7v/0v+l/7r/t/+f/7T/mP+h/5f/nP+I/5L/jv+F/4H/df9//3X/bf9e/1//Z/9e/1z/Uf9W/0//XP9P/1v/XP9V/2L/Tv9h/2D/bP9r/2r/b/9t/2f/eP9x/3X/ff92/4v/hP+P/4n/kP+S/5L/nv+Y/5z/oP+p/6r/r/+v/7r/uf/A/7z/vf/K/7v/yP/I/83/z//Q/9j/2v/n/+j/8v/z//X/AgD9/wkACwAQABYAFwAWABoAHQAiACwAIgAyADgALwBQAEcARwBNADwAWABOAFYATwBUAFEATwBQAFAAXABbAGMAWQBdAFIAVABOAFoAXwBgAG0AYQBrAF8AcwBpAG4AdABrAGwAYwBoAIIAWwBuAG4AWwByAF0AdwBeAG0AcwBkAGIAYgBmAGIAXgBYAFkAVwBRAFAAUgBJAEYARgA/AEkAPABBADwAMgA9AC4AOAA4ADwAOQAxACYAIgAtACkALQAlAC0AKwAoACkAKgA1ADcAMgA7AD0APQBBAEkAQQA6AEsAOwBRAEQARABHAEgAUABEAEgATABTAEgAUABJAEsAWQBOAFcAZQBbAFwAWwBnAHAAawB+AHIAbwBxAG0AbQB7AHEAbgBvAGQAZwBnAGYAXQBdAF4AUwBbAEwARQBNAEYAPQA7AD8APwBIAEAARwBGAEYAVQBXAFsAXQBbAGAAYgBlAGIAYwBqAGUAdABxAHwAfgBzAHgAbgB3AGoAbgBwAG0AYgBiAGkAYQBlAGMAVwBLAFIASgBMAEUANQA7ADAAMQAmACYAKAAeACAAHQAXABQAFQAKAAgA/f/3//j/8v/s/+n/4v/Y/9b/0//R/8z/z//M/8n/uf+9/8D/tf+6/6n/s/+h/6P/rv+g/6T/pf+W/5b/mf+X/5L/j/+U/4n/ev91/3X/cf9r/3H/cf9w/3z/dv96/2//a/9t/2D/ZP9i/2z/av9h/2n/Zf9u/2z/av9q/2X/af9k/13/X/9h/2H/Zf9i/2H/Yv9m/2b/af9t/3f/e/93/33/gv+B/4b/fv+D/4//g/+W/4//if+W/5X/lv+T/5//o/+g/5n/mP+X/6L/kv+p/53/mP+m/7T/sP+v/7P/r/+0/63/tv+4/77/vv++/8L/xv/K/8v/0P/N/9X/0f/S/9X/1//c/9v/5P/X/+D/2//d/+L/2//l/93/4v/v/+z/7v/1//T/9v/z//j//v///////f8DAAAABgAMAAQABwAPAAwAGQASABcAFwASACIAHQAvADAAMAA7ADkAOQA1ADwAPABFAEgASgBYAFkAVgBZAFoAVABfAGQAZQBkAGEAYgBlAFYAXgBdAFsAagBgAGgAbABsAGsAagBpAG4AdABtAHIAbgBuAHsAdAB9AHYAbwB9AIQAggB+AIMAewB6AIMAhwB/AIMAhQCNAIoAgwCPAJcAjACYAJMAmACeAJUApwCjAJ8AoACnAJ4ApACrAKMArQCtALAAtgCtALAArwCyALAAswCxALAAsACmAK0ApgCjAKgAowCgAKEAqACnAK0ArgC1AK0ArACqAKgArAChAKcAoQCcAJ4AnwCiAJkAnwCWAJEAjQCMAI4AhgCOAIIAgQB5AIIAfgB1AHkAbgBtAGoAaQBgAGUAXgBeAGQATwBVAFkAUABGAEYAPgA/ADYANgAwAC0AKgAkABwAFgAbABAADAAKAAIAAAD5//D/9f/j/+X/4f/h/+H/2f/V/8f/zP/E/8T/wf+7/7z/sf+y/6z/pP+k/57/ov+d/6b/l/+c/5f/kf+M/4j/if+B/4r/ev+F/3z/ef98/3L/cf92/3H/cv9t/23/c/9t/23/bP9x/2v/bv9v/2n/bP9j/3H/bP9n/2H/YP9i/1f/Z/9g/2r/Zf9l/2f/XP9s/2b/af9v/3D/dP9z/2//ef96/3n/g/94/4D/iv+B/4b/hP+M/4v/lP+X/5n/mv+U/57/mf+e/5//oP+k/6f/qv+t/7L/sv+4/7f/u/+3/8H/u//A/8n/yP/R/9H/zv/K/8z/zf/W/9f/3//f/9z/5//n/+L/6v/t//X/+v/1/wEA+f/9/wAA/v8MAAoADwANAA8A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iv+M/4z/i/+S/5T/m/+c/5n/pv+l/6X/q/+q/6v/q/+t/7f/t/+3/7//v//A/8n/yf/G/9P/0v/W/9n/2P/W/9b/2//e/+P/5f/j/+f/6P/t//D/7f/0//T/8f/2//f//v/+//7//f/6/wEA/v/7//7/BAD//wAABwAEAAQAAwABAAIAAQADAAIAAwAIAAsACgAJAA8AEgARABcAGgAbACQAJAAfACcAHQAcABwAGgAgAB0AHAAgAB4AHwAjACcALgAtAC8ANgA2ADEANQA7AD0AQwBGAEEARQBHAEcASgBIAEwARwBHAE8ATwBQAE4ATwBVAFIAUgBUAFMAXABYAFQAWgBXAFMAVwBSAFIAUwBNAFMATgBKAEoARABBAEEAQQA8ADwAPQA5ADkANQAxADAALAAtACsAJAAjACIAHwAfACAAFQATABIADgAMAAcACQAIAAMAAAD8//3/9//0//r/9v/w//L/7v/o/+X/5//n/+P/4v/j/93/5P/l/93/3//e/+D/4//k/+T/6f/n/+D/5P/n/9//5//j/+T/6f/e/+D/5P/o/+n/6f/s/+n/4P/q/+f/3//p/+z/8P/1//D/8v/2//X/9v/9//z////+//7/AgACAAQABgAJAAcABwAPAA4AFQAdABgAHwAhACEAIQAdACIAJQAmACcAJgAoACsAKgAsADAALwAxADIAMAAzADIAMAA0ADQAMwA5ADkAOAA2ADEANQAyADMAOAA5ADwAPQA5ADoAOQA2ADgANAAwADEALQAqACwAKwApACYAJgAlACQAJwAmACQAIQAkACIAHgAZABYAGAAbABQAFwARABAAFQALAA0ADwAIAAsACgAEAAgABgAGAAYABAAFAPn//P8GAAUACQAJAAMABwAHAAEABAAAAPz/AAD6//3//f/7//v/+f////7//P8AAP3/+v/2//X/9P/n/+n/7P/r/+n/5f/i/+L/4//h/+P/5f/g/9//4f/g/+H/4f/e/9j/3P/Z/9j/3v/e/+P/3//g/+P/3v/g/9z/3v/j/+D/4f/f/93/4P/e/97/3P/e/93/4f/f/+X/5P/l/+r/5//u/+z/5P/k/+f/5v/j/+T/6v/m//H/7//p/+z/7P/s//f/7P/x//L/5v/u/+v/7v/x/+v/7v/u/+z/7f/3/+//7f/p/+L/6P/s/+z/5//s/+n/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";

  // src/turnclipm.ts
  var turnclipm_default = "data:audio/wav;base64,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HAAZAAsAGQAgACAAIwAgABgAFQAVAB8AGAAfAA4ABwAVABEAGAAHABUAHAAcABUAFQAYABEAGwAVAAcAEQAVAA4ADgADAAoABwAAAAcAAAADAAAA/f/y//b//f8DAAAA/f/9//3/CgD5//3/BwD9//b//f/9/+//9v8HAAMA/f8DAAMA+f/2/wAABwADAPn/AAD2//D/8//s/+P/4//s/+z/8P/m/+3/9v/t/+n/6f/z//D//f8AAPr/+v8AAAMA+v/6//3/8//6/wYA/f/6/wYA/f8AAPr/AwADAPP/8//3//3/8P/9/wAA/f/9//3/AAAJAAkA/f8DAAAA+v/6//T/9P8AAP3/AwD9//3/AwAJAP3//f/6/wkA+v/3/wMA/f8GAAYAAwD0//r//f8DAP3/+v/9//r//f8AAP3/AAD9/wAAAwD6/wAACQAPAAkAAwD6//H/AwD3//f/+v/6//f/7v/9//3/AwAAAAAACQAXABEADgAaABQADAAdABEADgARABEACwAJAAYACwAGAAkACwAGAAsADgALAAMACAAOAAsADgADAP3/BgAGAAsABgAGAAYAAAADAAMA/f8GAAMACAADAAYAEAALABYAEwAZAAsACAALAAAAAwAIABAACAALAAgA/f8NAAsADQALAAsAGAAQAAgAEwAQAA0AEAAIAA0AGAAYABAADQANAAMACwAIAAoABQANAAgABQANAAoAAwD9//v/AAD9//3/AAAAAPv/BQADAPj/AwD2//P/+P/7//v/+P/7//H/5//n/+z/4v/f/+f/5//u/+z/5//l/9j/3f/b/9v/0f/d/+L/2f/n/+X/3v/g/+P/6v/v/+j/5f/q/+j/6v/o/+X/7f/j/9z/6P/t/+H/7f/t//L/8v/0//L/7f/0//T/6//t/+3/5P/p/+v/5v/d/9v/5P/k/+L/5v/r/+f/6//k/+L/5P/Z/+D/5f/i/+X/4v/p/+n/7v/p/+7/9f/p//D/9f/u/+z/5//q/+7/9//u//X/9f/w//P/8//u/+z/7P/5//n/8f/8//f/+f/8//n/9//3//P/9f/3//r/9//+/wAA/v/6//X/+v/8//r/+v/8//z//P/4//P/8//6//P/8f/6//b/9P/+//z//v8AAAYACgAIAAQAAAD+/wQAAAAEAAYAAgAGAAoADgAKAAgAAgAGAAYABAAGAAoABgAKAAAAAAACAAIABgAEAAIABAAGAAQACAAQAAgABAAGAAQABgAIAAYAAgACAP7//v/+//7/AAAIAAQACAACAAIACwAPAAsACwAJAAIABgAEAAQABAAAAAAA/v8CAAcADQAJAAsACwAAAAUABwACAAIAAgAEAPz/AAD5//z//v/8//z/AgAEAPz/AAACAPn/9v/0//L/9v/3//T/+f/7//7/AAD+/wUAAgD+//b/8f/z//b/9P/4/wAAAAD9//j/+//+//j/+f/2//j//v/+//n/+//+//3/+v8FAAMAAAAAAAAAAwACAAIAAgAIAAIA/f8GAAUAAgADAAAA+//6//v//f8CAAMAAgD9/wAAAgD+//v//v8CAP3/AwADAAEABAAJAAcABwAHAAMA//8DAAQAAwABAAYAAwAEAAwACgAKAAcABwAHAP3/AQAEAAYAAQABAAMABAAIAAQABgAHAAgABgADAAMABQD/////AAAAAAcABwAHAAsACAADAAEABQAIAAMABQAIAAkACQAQABIAEgAQAA4ADwANAAwADQAKABIAFAASABAACgAJAAUABwAOAAwAEQAUABIAFAAPABIAEgAQAA0AEQAQAA4AEQANABMAFQAVABQAEgAQAA8ADgARAA8AEQASAA4ADwARABAADgALAAkACwALAAsACQAIAAwADQAMAAoADAALAAcABwAGAAsADQAOABEACwAHAAoABgAHAAgABwAIAAkABgAGAAQABAABAP3//v/+/wMABgAEAAQABwAFAAIAAAD9//3/AQD//wEAAAD+/wQA///+//z//P/8//r/+f/6//j/+f/7//r/+f/8//v/+v/1//H/9//0//X/+v/5//f/9f/2//X/9f/4//f/+P/4//z/+v/3//f/9v/0//T/9f/z//b/+f/2//b/9v/0//j/9v/2//f/9//3//n/9//1//j/9f/z//X/+f/4//j/9//3//b/+f/2//j/+P/6//f/+v/8//r/+f/6//j/9//4//r/+f/4//r/+v/6//n/+v/4//j/+//8//r/+v/8//v//P/8//z//P/+//r/+f/7//v/+//+//z//P/7//r/+v/6//v/+v/5//j//P/6//v/+//6//v//f/+//z/+//9//v//P/+//3//P/8//3//f/8//z//f/+//3//f/9//3//f/8//z//P/+//7//f/+//3//v8AAP7//v/+//7//v///wAAAAAAAAEAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAAAAAP//AAAAAAEAAQABAAEAAgACAAEAAgAAAAEAAgACAAIAAgACAAEAAQABAAIAAgABAAEAAgACAAIAAgABAAEAAgADAAIAAwACAAIAAgACAAEAAQABAAAAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAAABAAAAAAAAAAEAAQABAAEAAQABAAEAAQABAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";

  // src/sound.ts
  var sayMasc = false;
  function setSayMasc(v) {
    sayMasc = v;
  }
  var SR = 22050;
  var CUSTOM = {
    // applause: lots of tiny noise claps, getting louder then fading out
    clap: (buf, n) => {
      const dur = n / SR;
      for (let k3 = 0; k3 < 520; k3++) {
        const t = Math.random() * dur;
        const env = Math.min(1, t / 0.6) * Math.min(1, (dur - t) / 1.4);
        if (Math.random() > env) continue;
        const s0 = Math.floor(t * SR), cnt = Math.floor((0.012 + Math.random() * 0.02) * SR);
        const amp = 0.18 + Math.random() * 0.22;
        let lp = 0;
        for (let i = 0; i < cnt && s0 + i < n; i++) {
          const r = Math.random() * 2 - 1;
          lp = lp * 0.55 + r * 0.45;
          buf[s0 + i] += (r - lp) * Math.pow(1 - i / cnt, 2) * amp;
        }
      }
    },
    // firework: a quick whistle up, a boom, then crackle
    boom: (buf, n) => {
      let ph = 0;
      for (let i = 0; i < Math.floor(0.3 * SR); i++) {
        const t = i / SR;
        ph += (500 + 1800 * t / 0.3) / SR;
        buf[i] += Math.sin(2 * Math.PI * ph) * 0.12 * (1 - t / 0.3);
      }
      const b0 = Math.floor(0.3 * SR);
      let lp = 0, ph2 = 0;
      for (let i = 0; i < Math.floor(0.5 * SR) && b0 + i < n; i++) {
        const t = i / SR;
        lp = lp * 0.93 + (Math.random() * 2 - 1) * 0.07;
        ph2 += (90 - 50 * t) / SR;
        buf[b0 + i] += (lp * 6 + Math.sin(2 * Math.PI * ph2) * 0.9) * Math.exp(-t * 7) * 0.55;
      }
      for (let k3 = 0; k3 < 40; k3++) {
        const s0 = b0 + Math.floor((0.12 + Math.random() * 0.5) * SR);
        for (let i = 0; i < 200 && s0 + i < n; i++) buf[s0 + i] += (Math.random() * 2 - 1) * Math.pow(1 - i / 200, 2) * 0.25;
      }
    }
  };
  var SPECS = {
    clap: { notes: [], len: 4.2 },
    chat: { notes: [{ f: 784, t: 0, d: 0.08, type: "triangle", v: 0.16 }, { f: 1175, t: 0.07, d: 0.14, type: "triangle", v: 0.16 }], len: 0.25 },
    join: { notes: [{ f: 523, t: 0, d: 0.12, type: "triangle", v: 0.22 }, { f: 659, t: 0.1, d: 0.12, type: "triangle", v: 0.22 }, { f: 784, t: 0.2, d: 0.25, type: "triangle", v: 0.22 }], len: 0.55 },
    sweep: { notes: [{ f: 300, t: 0, d: 0.18, type: "triangle", v: 0.14, to: 900 }], len: 0.22 },
    boom: { notes: [], len: 1.1 },
    select: { notes: [{ f: 900, t: 0, d: 0.05, type: "triangle", v: 0.1 }], clicks: [{ t: 0, v: 0.25 }], len: 0.08 },
    place: { notes: [{ f: 220, t: 0, d: 0.12, v: 0.35, to: 140 }], clicks: [{ t: 0, v: 0.6 }, { t: 0.07, v: 0.4 }], len: 0.2 },
    draw: { notes: [{ f: 500, t: 0, d: 0.1, type: "triangle", v: 0.25, to: 760 }], clicks: [{ t: 0.02, v: 0.3 }], len: 0.16 },
    turn: { notes: [{ f: 660, t: 0, d: 0.2, v: 0.4 }, { f: 880, t: 0.13, d: 0.3, v: 0.4 }], len: 0.5 },
    tick: { notes: [{ f: 1100, t: 0, d: 0.06, type: "square", v: 0.1 }], len: 0.08 },
    bad: { notes: [{ f: 200, t: 0, d: 0.2, v: 0.4, to: 150 }], len: 0.25 },
    win: { notes: [523, 659, 784, 1047].map((f2, i) => ({ f: f2, t: i * 0.11, d: 0.3, type: "triangle", v: 0.4 })).concat([{ f: 1319, t: 0.5, d: 0.6, type: "triangle", v: 0.4 }]), len: 1.15 },
    lose: { notes: [{ f: 440, t: 0, d: 0.25, v: 0.35 }, { f: 370, t: 0.2, d: 0.25, v: 0.35 }, { f: 311, t: 0.4, d: 0.45, v: 0.35 }], len: 0.9 },
    joker: { notes: [
      { f: 300, t: 0, d: 0.45, type: "sawtooth", v: 0.2, to: 1300 },
      { f: 1300, t: 0.45, d: 0.15, type: "sawtooth", v: 0.18, to: 500 },
      { f: 180, t: 0.62, d: 0.25, type: "square", v: 0.22, to: 90 },
      { f: 240, t: 0.62, d: 0.25, v: 0.3, to: 120 },
      { f: 700, t: 0.9, d: 0.09, type: "triangle", v: 0.25 },
      { f: 900, t: 1, d: 0.09, type: "triangle", v: 0.25 }
    ], len: 1.15 }
  };
  function musicBlob() {
    const dur = 24, n = dur * SR;
    const buf = new Float32Array(n);
    const chords = [[220, 261.63, 329.63], [174.61, 220, 261.63], [130.81, 196, 261.63], [196, 246.94, 293.66]];
    const seg = dur / chords.length;
    chords.forEach((ch, ci) => {
      const s0 = Math.floor(ci * seg * SR), cnt = Math.floor(seg * SR);
      ch.forEach((f2, k3) => {
        for (let i = 0; i < cnt; i++) {
          const t = i / SR;
          const env = Math.min(1, t / 1.5) * Math.min(1, (seg - t) / 1.5);
          const idx = (s0 + i) % n;
          const trem = 0.85 + 0.15 * Math.sin(2 * Math.PI * (0.2 + k3 * 0.05) * (s0 / SR + t));
          buf[idx] += (Math.sin(2 * Math.PI * f2 * t) + 0.35 * Math.sin(2 * Math.PI * f2 * 2 * t)) * env * trem * 0.07;
        }
      });
      for (let b = 0; b < 4; b++) {
        const f2 = ch[b % 3] * 2;
        const bs2 = s0 + Math.floor(b * 1.5 * SR);
        for (let i = 0; i < 1.4 * SR; i++) {
          const t = i / SR;
          const idx = (bs2 + i) % n;
          buf[idx] += Math.sin(2 * Math.PI * f2 * t) * Math.exp(-t * 3.2) * 0.05;
        }
      }
    });
    const out = new DataView(new ArrayBuffer(44 + n * 2));
    const str = (o, t) => {
      for (let i = 0; i < t.length; i++) out.setUint8(o + i, t.charCodeAt(i));
    };
    str(0, "RIFF");
    out.setUint32(4, 36 + n * 2, true);
    str(8, "WAVE");
    str(12, "fmt ");
    out.setUint32(16, 16, true);
    out.setUint16(20, 1, true);
    out.setUint16(22, 1, true);
    out.setUint32(24, SR, true);
    out.setUint32(28, SR * 2, true);
    out.setUint16(32, 2, true);
    out.setUint16(34, 16, true);
    str(36, "data");
    out.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) out.setInt16(44 + i * 2, Math.max(-1, Math.min(1, buf[i])) * 3e4, true);
    return new Blob([out.buffer], { type: "audio/wav" });
  }
  var musicWanted = false;
  function applyMusic() {
    const a = els && els["music"];
    if (!a) return;
    try {
      if (on2 && musicWanted && unlocked) {
        a.volume = 0.5;
        const p = a.play();
        if (p && p.catch) p.catch(() => {
        });
      } else a.pause();
    } catch (e2) {
    }
  }
  function setMusic(v) {
    musicWanted = v;
    if (v && !els) build();
    applyMusic();
  }
  function wav(spec, custom) {
    const n = Math.floor(spec.len * SR);
    const buf = new Float32Array(n);
    if (custom) custom(buf, n);
    for (const nt2 of spec.notes) {
      const s0 = Math.floor(nt2.t * SR), cnt = Math.floor((nt2.d + 0.03) * SR);
      let ph = 0;
      for (let i = 0; i < cnt && s0 + i < n; i++) {
        const t = i / SR;
        const f2 = nt2.to ? nt2.f * Math.pow(nt2.to / nt2.f, Math.min(1, t / nt2.d)) : nt2.f;
        ph += f2 / SR;
        const x2 = ph % 1;
        const w2 = nt2.type === "square" ? x2 < 0.5 ? 1 : -1 : nt2.type === "sawtooth" ? 2 * x2 - 1 : nt2.type === "triangle" ? 4 * Math.abs(x2 - 0.5) - 1 : Math.sin(2 * Math.PI * x2);
        const env = Math.min(1, t / 0.012) * Math.pow(2e-3, Math.min(1, t / nt2.d));
        buf[s0 + i] += w2 * env * (nt2.v ?? 0.3);
      }
    }
    for (const c of spec.clicks ?? []) {
      const s0 = Math.floor(c.t * SR), cnt = Math.floor(0.04 * SR);
      let lp = 0;
      for (let i = 0; i < cnt && s0 + i < n; i++) {
        const r = Math.random() * 2 - 1;
        lp = lp * 0.5 + r * 0.5;
        buf[s0 + i] += (r - lp) * Math.pow(1 - i / cnt, 3) * c.v;
      }
    }
    const out = new DataView(new ArrayBuffer(44 + n * 2));
    const str = (o, s) => {
      for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i));
    };
    str(0, "RIFF");
    out.setUint32(4, 36 + n * 2, true);
    str(8, "WAVE");
    str(12, "fmt ");
    out.setUint32(16, 16, true);
    out.setUint16(20, 1, true);
    out.setUint16(22, 1, true);
    out.setUint32(24, SR, true);
    out.setUint32(28, SR * 2, true);
    out.setUint16(32, 2, true);
    out.setUint16(34, 16, true);
    str(36, "data");
    out.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) out.setInt16(44 + i * 2, Math.max(-1, Math.min(1, buf[i])) * 3e4, true);
    return new Blob([out.buffer], { type: "audio/wav" });
  }
  var on2 = true;
  var els = null;
  var unlocked = false;
  var state = "idle";
  var listeners = [];
  var set = (s) => {
    if (s !== state) {
      state = s;
      listeners.forEach((l2) => l2(s));
    }
  };
  function onState(cb) {
    listeners.push(cb);
    cb(state);
    return () => {
      const i = listeners.indexOf(cb);
      if (i >= 0) listeners.splice(i, 1);
    };
  }
  function setOn(v) {
    on2 = v;
    applyMusic();
  }
  function build() {
    if (els) return els;
    els = {};
    {
      const bin = atob(turnclip_default.split(",")[1]);
      const u8 = new Uint8Array(bin.length);
      for (let q2 = 0; q2 < bin.length; q2++) u8[q2] = bin.charCodeAt(q2);
      const a = new Audio(URL.createObjectURL(new Blob([u8], { type: "audio/wav" })));
      a.preload = "auto";
      a.playsInline = true;
      els["say"] = a;
    }
    {
      const bin = atob(turnclipm_default.split(",")[1]);
      const u8 = new Uint8Array(bin.length);
      for (let q2 = 0; q2 < bin.length; q2++) u8[q2] = bin.charCodeAt(q2);
      const a = new Audio(URL.createObjectURL(new Blob([u8], { type: "audio/wav" })));
      a.preload = "auto";
      a.playsInline = true;
      els["sayM"] = a;
    }
    {
      const a = new Audio(URL.createObjectURL(musicBlob()));
      a.loop = true;
      a.preload = "auto";
      a.playsInline = true;
      els["music"] = a;
    }
    for (const k3 of Object.keys(SPECS)) {
      const a = new Audio(URL.createObjectURL(wav(SPECS[k3], CUSTOM[k3])));
      a.preload = "auto";
      a.playsInline = true;
      els[k3] = a;
    }
    return els;
  }
  function unlock() {
    try {
      const e2 = build();
      if (unlocked) return;
      let pending = 0, failed = false;
      const keys = Object.keys(e2);
      keys.forEach((k3) => {
        const a = e2[k3];
        a.muted = true;
        const p = a.play();
        pending++;
        const fin = () => {
          a.pause();
          a.currentTime = 0;
          a.muted = false;
          if (--pending === 0) {
            if (failed) set("blocked");
            else {
              unlocked = true;
              set("ok");
              applyMusic();
            }
          }
        };
        if (p && p.then) p.then(fin, () => {
          failed = true;
          a.muted = false;
          if (--pending === 0) set("blocked");
        });
        else fin();
      });
    } catch (err) {
      set("blocked");
    }
  }
  function play(k3) {
    if (!on2) return;
    if (!els) return;
    const a = els[k3];
    if (!a) return;
    try {
      a.muted = false;
      a.currentTime = 0;
      const p = a.play();
      if (p && p.catch) p.catch(() => {
        unlocked = false;
        set("blocked");
      });
    } catch (e2) {
      set("blocked");
    }
  }
  function test() {
    unlocked = false;
    unlock();
    setTimeout(() => {
      on2 = true;
      play("turn");
    }, 150);
  }
  function sayTurn() {
    if (!on2 || !els) return;
    try {
      const a = sayMasc && els["sayM"] || els["say"];
      if (!a) return;
      setTimeout(() => {
        if (!on2) return;
        a.muted = false;
        a.currentTime = 0;
        const p = a.play();
        if (p && p.catch) p.catch(() => {
        });
      }, 450);
    } catch (e2) {
    }
  }

  // src/logic.ts
  var isJ = (t) => t.c < 0;
  function makeTiles() {
    const tiles = [];
    let id2 = 1;
    for (let k3 = 0; k3 < 2; k3++) for (let c = 0; c < 4; c++) for (let n = 1; n <= 13; n++) tiles.push({ id: id2++, c, n });
    tiles.push({ id: id2++, c: -1, n: 0 }, { id: id2++, c: -1, n: 0 });
    for (let i = tiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
    }
    return tiles;
  }
  function asRun(tiles) {
    const real = tiles.filter((t) => !isJ(t));
    let jokers = tiles.length - real.length;
    if (real.length === 0 || tiles.length > 13) return null;
    if (real.some((t) => t.c !== real[0].c)) return null;
    const sorted = [...real].sort((a, b) => a.n - b.n);
    for (let i = 1; i < sorted.length; i++) if (sorted[i].n === sorted[i - 1].n) return null;
    let lo2 = sorted[0].n;
    let hi = sorted[sorted.length - 1].n;
    const gaps = hi - lo2 + 1 - sorted.length;
    if (gaps > jokers) return null;
    let extra = jokers - gaps;
    while (extra > 0 && hi < 13) {
      hi++;
      extra--;
    }
    while (extra > 0 && lo2 > 1) {
      lo2--;
      extra--;
    }
    if (extra > 0) return null;
    const jl2 = tiles.filter(isJ);
    let ji2 = 0;
    const order = [];
    let points = 0;
    for (let v = lo2; v <= hi; v++) {
      const t = sorted.find((x2) => x2.n === v) ?? jl2[ji2++];
      order.push({ t, v });
      points += v;
    }
    return { ok: true, kind: "run", order, points };
  }
  function asGroup(tiles) {
    if (tiles.length < 3 || tiles.length > 4) return null;
    const real = tiles.filter((t) => !isJ(t));
    if (real.length === 0) return null;
    if (real.some((t) => t.n !== real[0].n)) return null;
    if (new Set(real.map((t) => t.c)).size !== real.length) return null;
    const v = real[0].n;
    const order = [...real].sort((a, b) => a.c - b.c).concat(tiles.filter(isJ)).map((t) => ({ t, v }));
    return { ok: true, kind: "group", order, points: v * tiles.length };
  }
  function analyze(tiles) {
    if (tiles.length < 3) return { ok: false, kind: null, order: tiles.map((t) => ({ t, v: t.n })), points: 0 };
    const r = asRun(tiles);
    const g = asGroup(tiles);
    if (r && g) return r.points >= g.points ? r : g;
    return r ?? g ?? { ok: false, kind: null, order: tiles.map((t) => ({ t, v: t.n })), points: 0 };
  }
  var tidy = (set2) => {
    const a = analyze(set2);
    return a.ok ? a.order.map((p) => p.t) : set2;
  };
  var handPoints = (h2) => h2.reduce((s, t) => s + (isJ(t) ? 30 : t.n), 0);
  function planMove(hand, board, melded, easy) {
    const stock = Array.from({ length: 52 }, () => []);
    const jokers = [];
    for (const t of hand) {
      if (isJ(t)) jokers.push(t);
      else stock[t.c * 13 + t.n - 1].push(t);
    }
    const have = stock.map((s) => s.length);
    const nj = jokers.length;
    const cands = [];
    const key = (c, n) => c * 13 + n - 1;
    for (let c = 0; c < 4; c++) {
      for (let s = 1; s <= 11; s++) {
        for (let L2 = 3; s + L2 - 1 <= 13; L2++) {
          const missing = [];
          const real = [];
          let pts2 = 0;
          for (let n = s; n < s + L2; n++) {
            pts2 += n;
            if (have[key(c, n)] > 0) real.push(key(c, n));
            else missing.push(n);
          }
          if (missing.length === 0) cands.push({ keys: real, jk: 0, min: real[0], pts: pts2 });
          else if (missing.length === 1 && nj > 0 && missing[0] !== s && missing[0] !== s + L2 - 1) cands.push({ keys: real, jk: 1, min: real[0], pts: pts2 });
        }
      }
      for (let s = 1; s <= 12; s++) {
        for (let L2 = 2; s + L2 - 1 <= 13; L2++) {
          if (nj === 0) break;
          const keys = [];
          let pts2 = 0;
          let all = true;
          for (let n = s; n < s + L2; n++) {
            if (have[key(c, n)] === 0) {
              all = false;
              break;
            }
            keys.push(key(c, n));
            pts2 += n;
          }
          if (!all) continue;
          const ext = s + L2 <= 13 ? s + L2 : s - 1;
          if (ext < 1) continue;
          cands.push({ keys, jk: 1, min: keys[0], pts: pts2 + ext });
        }
      }
    }
    for (let n = 1; n <= 13; n++) {
      const cs2 = [];
      for (let c = 0; c < 4; c++) if (have[key(c, n)] > 0) cs2.push(c);
      const subsets = [];
      for (let m = 1; m < 16; m++) {
        const sub = cs2.filter((_2, i) => m & 1 << i);
        if (sub.length >= 3) subsets.push(sub);
        else if (sub.length === 2 && nj > 0) subsets.push(sub);
      }
      for (const sub of subsets) {
        const jk = sub.length === 2 ? 1 : 0;
        const keys = sub.map((c) => key(c, n)).sort((a, b) => a - b);
        cands.push({ keys, jk, min: keys[0], pts: n * (sub.length + jk) });
      }
    }
    const byMin = Array.from({ length: 52 }, () => []);
    for (const c of cands) byMin[c.min].push(c);
    let best = null;
    let nodes = 0;
    const cnt = [...have];
    const chosen = [];
    const dfs = (t, jleft, nonJ, jused, pts2) => {
      if (nodes++ > 4e4) return;
      while (t < 52 && cnt[t] === 0) t++;
      if (t >= 52) {
        if (!melded && pts2 < 30) return;
        if (chosen.length === 0) return;
        const score = nonJ * 100 - jused * 60 + pts2 * 0.01;
        if (!best || score > best.score) best = { score, chosen: [...chosen] };
        return;
      }
      for (const cd2 of byMin[t]) {
        if (cd2.jk > jleft) continue;
        if (!cd2.keys.every((k3) => cnt[k3] > 0)) continue;
        cd2.keys.forEach((k3) => cnt[k3]--);
        chosen.push(cd2);
        dfs(t, jleft - cd2.jk, nonJ + cd2.keys.length, jused + cd2.jk, pts2 + cd2.pts);
        chosen.pop();
        cd2.keys.forEach((k3) => cnt[k3]++);
      }
      cnt[t]--;
      dfs(t, jleft, nonJ, jused, pts2);
      cnt[t]++;
    };
    dfs(0, nj, 0, 0, 0);
    let newBoard = board.map((s) => [...s]);
    let rest = [...hand];
    const fresh = [];
    if (best && !(easy && Math.random() < 0.3)) {
      const pool = stock.map((s) => [...s]);
      const jp = [...jokers];
      for (const cd2 of best.chosen) {
        const set2 = cd2.keys.map((k3) => pool[k3].pop());
        for (let i = 0; i < cd2.jk; i++) set2.push(jp.pop());
        const tidyd = tidy(set2);
        newBoard.push(tidyd);
        set2.forEach((t) => {
          fresh.push(t.id);
        });
      }
      const used = new Set(fresh);
      rest = rest.filter((t) => !used.has(t.id));
    }
    if (melded && !easy) {
      let changed = true;
      while (changed) {
        changed = false;
        const ordered = [...rest].sort((a, b) => Number(isJ(a)) - Number(isJ(b)));
        for (const t of ordered) {
          if (isJ(t) && rest.length > 1) continue;
          const i = newBoard.findIndex((s) => analyze([...s, t]).ok);
          if (i >= 0) {
            newBoard[i] = tidy([...newBoard[i], t]);
            rest = rest.filter((x2) => x2.id !== t.id);
            fresh.push(t.id);
            changed = true;
            break;
          }
        }
      }
    }
    return { hand: rest, board: newBoard, played: hand.length - rest.length, fresh };
  }
  function placeSelection(board, sel, canTouch) {
    const ids = new Set(sel.map((t) => t.id));
    const rest = board.map((s) => s.filter((t) => !ids.has(t.id)));
    const keep = rest.map((s, i) => ({ s, orig: board[i] })).filter((x2) => x2.s.length > 0);
    const base = keep.map((x2) => x2.s);
    const touchable = base.map((s, i) => canTouch(keep[i].orig));
    const invalidBefore = base.filter((s) => !analyze(s).ok).length;
    let best = null;
    const consider = (adds, buckets) => {
      if (buckets.some((b) => !analyze(b).ok)) return;
      const out = base.map((s, i) => adds[i].length ? tidy([...s, ...adds[i]]) : s);
      for (let i = 0; i < out.length; i++) if (adds[i].length && !analyze(out[i]).ok) return;
      const nb = buckets.map(tidy);
      const all = [...out, ...nb];
      const invalid = all.filter((s) => !analyze(s).ok).length;
      if (invalid > invalidBefore) return;
      const cost = invalid * 10 + buckets.length;
      if (!best || cost < best.cost) best = { cost, board: all };
    };
    if (analyze(sel).ok) consider(base.map(() => []), [sel]);
    if (sel.length <= 9) {
      let nodes = 0;
      const adds = base.map(() => []);
      const buckets = [];
      const rec = (i) => {
        if (nodes++ > 12e4) return;
        if (i === sel.length) {
          consider(adds, buckets);
          return;
        }
        const t = sel[i];
        for (let j = 0; j < base.length; j++) {
          if (!touchable[j]) continue;
          adds[j].push(t);
          rec(i + 1);
          adds[j].pop();
        }
        for (let k3 = 0; k3 <= buckets.length; k3++) {
          if (k3 === buckets.length) buckets.push([]);
          buckets[k3].push(t);
          rec(i + 1);
          buckets[k3].pop();
          if (buckets[k3].length === 0 && k3 === buckets.length - 1) buckets.pop();
        }
      };
      rec(0);
    }
    return best ? best.board : null;
  }
  function planSmart(hand, board, melded) {
    const baseline = planMove(hand, board, melded, false);
    if (!melded) return baseline;
    let best = baseline;
    const tryPlan = (h2, b, mustPlace) => {
      const p = planMove(h2, b, true, false);
      if (!p.fresh.includes(mustPlace)) return;
      const withIt = p.board.find((st3) => st3.some((x2) => x2.id === mustPlace));
      if (withIt && withIt.some((x2) => isJ(x2)) && withIt.filter((x2) => !isJ(x2)).some((x2) => !p.fresh.includes(x2.id))) {
        if (isJ(hand.find((x2) => x2.id === mustPlace) ?? { id: -1, c: 0, n: 1 })) {
        }
        const jokerTile = withIt.find((x2) => x2.id === mustPlace);
        if (jokerTile && isJ(jokerTile)) return;
      }
      const handIds = new Set(hand.map((x2) => x2.id));
      const left = hand.filter((x2) => !p.hand.some((y) => y.id === x2.id)).length;
      const stillIn = p.hand.filter((x2) => !handIds.has(x2.id)).length;
      const realPlayed = left;
      if (stillIn === 0 && realPlayed > best.played) best = { hand: p.hand, board: p.board, played: realPlayed, fresh: p.fresh };
    };
    for (let si2 = 0; si2 < board.length; si2++) {
      const set2 = board[si2];
      const info = analyze(set2);
      if (!info.ok) continue;
      if (set2.length >= 4) {
        for (const t of set2) {
          if (isJ(t)) continue;
          const remain = set2.filter((x2) => x2.id !== t.id);
          if (!analyze(remain).ok) continue;
          const nb = board.map((s, i) => i === si2 ? remain : s);
          tryPlan([...hand, t], nb, t.id);
        }
      }
      const jp = info.order.find((p) => isJ(p.t));
      if (jp) {
        const cand = hand.find((h2) => !isJ(h2) && h2.n === jp.v && analyze(set2.map((x2) => x2.id === jp.t.id ? h2 : x2)).ok);
        if (cand) {
          const nb = board.map((s, i) => i === si2 ? tidy(set2.map((x2) => x2.id === jp.t.id ? cand : x2)) : s);
          const h2 = hand.filter((x2) => x2.id !== cand.id).concat(jp.t);
          tryPlan(h2, nb, jp.t.id);
        }
      }
    }
    return best;
  }

  // src/gin.ts
  var pc2 = (m) => {
    let c = 0;
    while (m) {
      m &= m - 1;
      c++;
    }
    return c;
  };
  function validMasks(tiles) {
    const n = tiles.length;
    const out = [];
    const total = 1 << n;
    for (let m = 1; m < total; m++) {
      const c = pc2(m);
      if (c < 3 || c > 13) continue;
      let col = 0, num = 0, nj = 0, first = -1, firstC = -1, sameN = true, sameC = true;
      const list = [];
      for (let i = 0; i < n; i++) {
        if (!(m & 1 << i)) continue;
        const t = tiles[i];
        list.push(t);
        if (isJ(t)) {
          nj++;
          continue;
        }
        if (first < 0) {
          first = t.n;
          firstC = t.c;
        }
        if (t.n !== first) sameN = false;
        if (t.c !== firstC) sameC = false;
        col |= 1 << t.c;
        num |= 1 << t.n;
      }
      if (!sameN && !sameC) continue;
      if (sameN && !sameC && pc2(col) !== list.length - nj) continue;
      if (sameN && c > 4) continue;
      if (analyze(list).ok) out.push(m);
    }
    return out;
  }
  function makeCover(valids) {
    const memo2 = /* @__PURE__ */ new Map();
    const cover = (mask) => {
      if (mask === 0) return 0;
      const hit = memo2.get(mask);
      if (hit !== void 0) return hit;
      const low = mask & -mask;
      let best = cover(mask ^ low);
      for (const v of valids) {
        if (v & low && (v & mask) === v) {
          const r = pc2(v) + cover(mask ^ v);
          if (r > best) best = r;
        }
      }
      memo2.set(mask, best);
      return best;
    };
    return cover;
  }
  function deadwood(hand) {
    const cover = makeCover(validMasks(hand));
    return hand.length - cover((1 << hand.length) - 1);
  }
  var pts = (t) => isJ(t) ? 30 : t.n;
  function bestDiscard(hand, banId) {
    const full = (1 << hand.length) - 1;
    const cover = makeCover(validMasks(hand));
    let best = { idx: -1, dw: 99, p: -1 };
    hand.forEach((t, i) => {
      if (t.id === banId) return;
      const dw = hand.length - 1 - cover(full ^ 1 << i);
      const p = isJ(t) ? -100 : pts(t);
      if (dw < best.dw || dw === best.dw && p > best.p) best = { idx: i, dw, p };
    });
    return { idx: best.idx, dw: best.dw };
  }
  function winningDiscards(hand, banId) {
    const full = (1 << hand.length) - 1;
    const cover = makeCover(validMasks(hand));
    const res = [];
    hand.forEach((t, i) => {
      if (t.id === banId) return;
      if (hand.length - 1 - cover(full ^ 1 << i) === 0) res.push(i);
    });
    return res;
  }
  function leftPts(hand) {
    const valids = validMasks(hand);
    const memo2 = /* @__PURE__ */ new Map();
    const f2 = (mask) => {
      if (mask === 0) return 0;
      const m = memo2.get(mask);
      if (m !== void 0) return m;
      const low = mask & -mask;
      const i = 31 - Math.clz32(low);
      let best = pts(hand[i]) + f2(mask ^ low);
      for (const v of valids) if (v & low && (v & mask) === v) {
        const r = f2(mask ^ v);
        if (r < best) best = r;
      }
      memo2.set(mask, best);
      return best;
    };
    return f2((1 << hand.length) - 1);
  }

  // src/App.tsx
  var import_jsx_runtime27 = __toESM(require_jsx_runtime());
  var BOTS = [{ name: "\u05EA\u05DE\u05E8", f: true, face: "\u{1F60A}" }, { name: "\u05D9\u05D5\u05D1\u05DC", f: false, face: "\u{1F60E}" }, { name: "\u05E0\u05D5\u05E2\u05D4", f: true, face: "\u{1F970}" }];
  var ROSTER = BOTS;
  var FACES = ["\u{1F60A}", "\u{1F60E}", "\u{1F970}", "\u{1F929}"];
  var BYID = new Map(makeTiles().map((t) => [t.id, t]));
  var ABC = "abcdefghjkmnpqrstuvwxyz23456789";
  var rnd = (n) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => ABC[b % ABC.length]).join("");
  var sleep = (ms2) => new Promise((r) => setTimeout(r, ms2));
  var topicOf = (code) => "rmkq9" + code;
  function connect(topic, onMsg) {
    let stop = false;
    let last = "all";
    let ac = null;
    (async () => {
      while (!stop) {
        try {
          ac = new AbortController();
          const r = await fetch(`https://ntfy.sh/${topic}/json?since=${last}`, { signal: ac.signal });
          const rd = r.body.getReader();
          const dec = new TextDecoder();
          let buf = "";
          for (; ; ) {
            const { value, done } = await rd.read();
            if (done) break;
            buf += dec.decode(value, { stream: true });
            let i;
            while ((i = buf.indexOf("\n")) >= 0) {
              const l2 = buf.slice(0, i);
              buf = buf.slice(i + 1);
              if (!l2.trim()) continue;
              try {
                const m = JSON.parse(l2);
                if (m.event === "message") {
                  last = m.id;
                  onMsg(JSON.parse(m.message));
                }
              } catch (e2) {
              }
            }
          }
        } catch (e2) {
        }
        if (!stop) await sleep(1500);
      }
    })();
    return { stop: () => {
      stop = true;
      try {
        ac?.abort();
      } catch (e2) {
      }
    } };
  }
  async function send(topic, obj) {
    for (let k3 = 0; k3 < 12; k3++) {
      try {
        const r = await fetch("https://ntfy.sh/" + topic, { method: "POST", body: JSON.stringify(obj) });
        if (r.ok) return true;
      } catch (e2) {
      }
      await sleep(Math.min(8e3, 1500 * (k3 + 1)));
    }
    return false;
  }
  var GLYPH = ["\u25CF", "\u25B2", "\u25A0", "\u25C6"];
  var COLORS = ["\u05D0\u05D3\u05D5\u05DD", "\u05DB\u05D7\u05D5\u05DC", "\u05E9\u05D7\u05D5\u05E8", "\u05DB\u05EA\u05D5\u05DD"];
  var empty = { phase: "setup", nBots: 2, easy: true, wait: false, discard: [], drew: false, taken: -1, pile: [], hands: [], board: [], melded: [], turn: 0, snap: { hand: [], board: [] }, sel: [], fresh: [], msg: "", bad: false, log: [], passes: 0, moveNo: 0, over: null, timer: 60, deadline: 0, scores: [], wins: [], games: 0, delta: [], stalemate: false };
  var sortHand = (h2, by) => [...h2].sort((a, b) => {
    if (isJ(a) || isJ(b)) return Number(isJ(a)) - Number(isJ(b));
    return by === "color" ? a.c - b.c || a.n - b.n : a.n - b.n || a.c - b.c;
  });
  var desc = (t) => isJ(t) ? "\u05D2\u05F3\u05D5\u05E7\u05E8" : `${t.n} ${COLORS[t.c]}`;
  function start(nBots, easy, timer, wait, carry) {
    const pile = makeTiles();
    const hands = [];
    for (let i = 0; i <= nBots; i++) hands.push(pile.splice(0, 14));
    if (window.__qa) {
      const pick = (c, n) => {
        const k3 = pile.findIndex((t) => t.c === c && t.n === n);
        return k3 >= 0 ? pile.splice(k3, 1)[0] : null;
      };
      const want = wait ? [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [1, 6], [1, 7], [1, 8], [0, 9], [1, 9], [2, 9], [2, 10], [2, 11], [2, 12]] : [[0, 10], [0, 11], [0, 12]];
      const back = hands[0].splice(0, hands[0].length);
      pile.push(...back);
      hands[0] = want.map(([c, n]) => pick(c, n)).filter(Boolean);
      window.__qa = 0;
    }
    hands[0] = sortHand(hands[0], "color");
    const discard = wait ? [pile.pop()] : [];
    const keepScores = carry && carry.scores.length === nBots + 1;
    const turn = keepScores ? carry.games % (nBots + 1) : Math.floor(Math.random() * (nBots + 1));
    return { ...empty, phase: "play", nBots, easy, wait, discard, timer, deadline: turn === 0 && timer > 0 ? Date.now() + timer * 1e3 : 0, pile, hands, turn, melded: hands.map(() => false), snap: { hand: hands[0], board: [] }, scores: keepScores ? carry.scores : hands.map(() => 0), wins: keepScores ? carry.wins : hands.map(() => 0), games: keepScores ? carry.games : 0, log: turn === 0 ? [] : [`\u05D4\u05D5\u05D2\u05E8\u05DC: ${ROSTER[turn - 1].name} ${ROSTER[turn - 1].f ? "\u05DE\u05EA\u05D7\u05D9\u05DC\u05D4" : "\u05DE\u05EA\u05D7\u05D9\u05DC"}.`] };
  }
  var handScore = (g, h2) => g.wait ? leftPts(h2) : handPoints(h2);
  function endGame(g, w2, stalemate = false) {
    const pts2 = g.hands.map((h2, i) => g.wait && i === w2 && !stalemate ? 0 : handScore(g, h2));
    const delta = pts2.map((p, i) => i === w2 ? 0 : -(stalemate ? p - pts2[w2] : p));
    delta[w2] = -delta.reduce((s, d) => s + d, 0);
    return { ...g, over: w2, stalemate, sel: [], delta, scores: g.scores.map((s, i) => s + delta[i]), wins: g.wins.map((x2, i) => x2 + (i === w2 ? 1 : 0)), games: g.games + 1 };
  }
  function advance(g) {
    const turn = (g.turn + 1) % g.hands.length;
    return { ...g, turn, deadline: turn === 0 && g.timer > 0 ? Date.now() + g.timer * 1e3 : 0, snap: turn === 0 ? { hand: g.hands[0], board: g.board } : g.snap, sel: [], drew: false, taken: -1, moveNo: g.moveNo + 1 };
  }
  function refill(g) {
    if (g.pile.length > 0 || g.discard.length < 2) return g;
    const top = g.discard[g.discard.length - 1];
    const pile = g.discard.slice(0, -1).sort(() => Math.random() - 0.5);
    return { ...g, pile, discard: [top] };
  }
  function botMoveWait(g0) {
    const g = refill(g0);
    const i = g.turn;
    const b = ROSTER[i - 1];
    const hand = g.hands[i];
    const top = g.discard[g.discard.length - 1];
    let takeTop = false;
    if (top && (!g.easy || Math.random() > 0.35)) {
      const cur = deadwood(hand);
      const withTop = bestDiscard([...hand, top], top.id);
      if (withTop.dw < cur) takeTop = true;
    }
    let src;
    let pile = g.pile;
    let discard = g.discard;
    if (takeTop) {
      src = top;
      discard = discard.slice(0, -1);
    } else if (pile.length > 0) {
      pile = [...pile];
      src = pile.pop();
    } else if (top) {
      src = top;
      discard = discard.slice(0, -1);
      takeTop = true;
    } else return advance({ ...g, log: [...g.log, `${b.name} ${b.f ? "\u05E2\u05D1\u05E8\u05D4" : "\u05E2\u05D1\u05E8"} \u05EA\u05D5\u05E8.`] });
    const full = [...hand, src];
    const r = bestDiscard(full, takeTop ? src.id : -1);
    const thrown = r.idx >= 0 ? full[r.idx] : full[full.length - 1];
    const nh = full.filter((t) => t.id !== thrown.id);
    const hands = g.hands.map((h2, k3) => k3 === i ? nh : h2);
    const line = `${b.name} ${takeTop ? b.f ? "\u05DC\u05E7\u05D7\u05D4 \u05D0\u05EA \u05D4\u05D6\u05E8\u05D5\u05E7\u05D4" : "\u05DC\u05E7\u05D7 \u05D0\u05EA \u05D4\u05D6\u05E8\u05D5\u05E7\u05D4" : b.f ? "\u05DE\u05E9\u05DB\u05D4 \u05D0\u05D1\u05DF" : "\u05DE\u05E9\u05DA \u05D0\u05D1\u05DF"} \u05D5${b.f ? "\u05D6\u05E8\u05E7\u05D4" : "\u05D6\u05E8\u05E7"} ${desc(thrown)}.`;
    const next = { ...g, pile, discard: [...discard, thrown], hands, fresh: [], passes: 0, log: [...g.log, line] };
    if (r.dw === 0) return endGame(next, i);
    return advance(next);
  }
  function botMove(g) {
    if (g.wait) return botMoveWait(g);
    const i = g.turn;
    const b = ROSTER[i - 1];
    const mel = g.wait ? true : g.melded[i];
    const plan = g.easy ? planMove(g.hands[i], g.board, mel, true) : planSmart(g.hands[i], g.board, mel);
    if (g.wait && plan.hand.length > 0) plan.played = 0;
    const hands = g.hands.map((h2) => h2);
    const melded = [...g.melded];
    if (plan.played > 0) {
      hands[i] = plan.hand;
      melded[i] = true;
      const n = plan.played;
      const line = `${b.name} ${b.f ? "\u05D4\u05D5\u05E8\u05D9\u05D3\u05D4" : "\u05D4\u05D5\u05E8\u05D9\u05D3"} ${n === 1 ? "\u05D0\u05D1\u05DF \u05D0\u05D7\u05EA" : n + " \u05D0\u05D1\u05E0\u05D9\u05DD"} \u05DC\u05E9\u05D5\u05DC\u05D7\u05DF.`;
      const next2 = { ...g, hands, melded, board: plan.board, fresh: plan.fresh, passes: 0, log: [...g.log, line] };
      if (plan.hand.length === 0) return endGame({ ...next2, hands: next2.hands }, i);
      return advance(next2);
    }
    if (g.pile.length > 0) {
      const pile = [...g.pile];
      hands[i] = [...hands[i], pile.pop()];
      return advance({ ...g, hands, pile, fresh: [], passes: 0, log: [...g.log, `${b.name} ${b.f ? "\u05DE\u05E9\u05DB\u05D4" : "\u05DE\u05E9\u05DA"} \u05D0\u05D1\u05DF \u05DE\u05D4\u05E7\u05D5\u05E4\u05D4.`] });
    }
    const passes = g.passes + 1;
    const next = { ...g, passes, fresh: [], log: [...g.log, `${b.name} ${b.f ? "\u05E2\u05D1\u05E8\u05D4" : "\u05E2\u05D1\u05E8"} \u05EA\u05D5\u05E8.`] };
    return passes >= g.hands.length ? stale(next) : advance(next);
  }
  function stale(g) {
    const pts2 = g.hands.map(handPoints);
    const order = pts2.map((p, i) => i).sort((x2, y) => pts2[x2] - pts2[y] || g.hands[x2].length - g.hands[y].length);
    return endGame(g, order[0], true);
  }
  var sg = (n) => /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("bdi", { dir: "ltr", children: [
    n > 0 ? "+" : "",
    n
  ] });
  function useViewport(active, ref) {
    const [v, setV] = (0, import_react30.useState)({ h: 0, w: typeof window !== "undefined" ? window.innerWidth : 390 });
    (0, import_react30.useEffect)(() => {
      if (!active) return;
      let dead = false;
      let timer = 0;
      const measure = () => {
        const host = ref.current;
        if (!host) return;
        const qa2 = window.__vph;
        if (qa2) {
          setV({ h: qa2, w: window.innerWidth });
          return;
        }
        const probe = document.createElement("div");
        probe.style.cssText = "position:absolute;top:0;left:0;width:1px;height:5000px;pointer-events:none;opacity:0";
        document.body.appendChild(probe);
        try {
          document.body.scrollIntoView({ block: "start" });
        } catch (e2) {
        }
        let best = 0, n = 0;
        const tick = () => {
          const io2 = new IntersectionObserver((es2) => {
            io2.disconnect();
            best = Math.max(best, Math.round(es2[es2.length - 1].intersectionRect.height));
            n++;
            if (n >= 6) {
              probe.remove();
              const top = Math.max(0, Math.round(host.getBoundingClientRect().top));
              if (!dead) setV({ h: best >= 300 ? best - top - 4 : 0, w: window.innerWidth });
            } else setTimeout(tick, 250);
          });
          io2.observe(probe);
        };
        setTimeout(tick, 300);
      };
      measure();
      const onResize = () => {
        clearTimeout(timer);
        timer = setTimeout(measure, 400);
      };
      window.addEventListener("resize", onResize);
      return () => {
        dead = true;
        clearTimeout(timer);
        window.removeEventListener("resize", onResize);
      };
    }, [active]);
    return v;
  }
  function fitBoard(board, W3, Hh) {
    for (let w2 = 40; w2 >= 18; w2--) {
      let rows = 1, x2 = 0;
      for (const set2 of board) {
        const sw = set2.length * (w2 + 3) + 20;
        if (x2 > 0 && x2 + sw > W3) {
          rows++;
          x2 = 0;
        }
        x2 += sw + 10;
      }
      if (rows * (w2 * 1.38 + 26) <= Hh) return w2;
    }
    return 18;
  }
  function TileView({ t, sel, fresh, val, onClick, onDown, style }) {
    const j = isJ(t);
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("button", { type: "button", className: `rk-tile rk-c${j ? "j" : t.c}${sel ? " is-sel" : ""}${fresh ? " is-fresh" : ""}`, onClick, onPointerDown: onDown, "data-tid": t.id, style, "aria-pressed": sel, "aria-label": desc(t), children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "rk-n", children: j ? "\u263A" : t.n }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "rk-g", children: j ? val ? val : "" : GLYPH[t.c] }),
      sel ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "rk-check", children: "\u2713" }) : null
    ] });
  }
  function App() {
    const [g, setG] = (0, import_react30.useState)(empty);
    const gRef = (0, import_react30.useRef)(g);
    gRef.current = g;
    const [tbl, setTbl] = (0, import_react30.useState)({});
    const tblRef = (0, import_react30.useRef)({});
    const tblKey = (0, import_react30.useRef)("");
    const countGame = () => {
      const R3 = mpRef.current;
      const gv = gRef.current;
      if (!R3.on || gv.over === null) return;
      const key = `${gv.games}|${gv.moveNo}|${gv.wins.reduce((a, b) => a + b, 0)}`;
      if (key === tblKey.current) return;
      tblKey.current = key;
      const n = R3.players.length;
      const next = { ...tblRef.current };
      R3.players.forEach((q2, i) => {
        const rel = (i - R3.me + n) % n;
        const k3 = q2.name.trim().toLowerCase();
        const old = next[k3] || { n: q2.name, w: 0, p: 0, pts: 0, st: 0, best: 0 };
        const win = rel === gv.over;
        const st3 = win ? old.st + 1 : 0;
        next[k3] = { n: q2.name, w: old.w + (win ? 1 : 0), p: old.p + 1, pts: old.pts + (gv.delta[rel] || 0), st: st3, best: Math.max(old.best, st3) };
      });
      tblRef.current = next;
      setTbl(next);
    };
    const mpRef = (0, import_react30.useRef)({ on: false, phase: "off", id: "", me: 0, players: [], isHost: false, topic: "", ver: 0, ctl: null });
    const [chat, setChat] = (0, import_react30.useState)([]);
    const [chatOpen, setChatOpen] = (0, import_react30.useState)(false);
    const [unread, setUnread] = (0, import_react30.useState)(0);
    const [chatTxt, setChatTxt] = (0, import_react30.useState)("");
    const [toast, setToast] = (0, import_react30.useState)(null);
    const [pick, setPick] = (0, import_react30.useState)(-1);
    const [exitAsk, setExitAsk] = (0, import_react30.useState)(false);
    const [setOpen, setSetOpen] = (0, import_react30.useState)(false);
    const [night, setNight] = (0, import_react30.useState)(false);
    const [big, setBig] = (0, import_react30.useState)(false);
    const [music, setMus] = (0, import_react30.useState)(false);
    (0, import_react30.useEffect)(() => {
      setMusic(music);
    }, [music]);
    const [pop, setPop] = (0, import_react30.useState)(null);
    const [flash, setFlash] = (0, import_react30.useState)(0);
    const alertTurn = () => {
      play("turn");
      sayTurn();
      try {
        navigator.vibrate?.([200, 100, 200]);
      } catch (e2) {
      }
      setFlash(Date.now());
      setTimeout(() => setFlash(0), 2600);
    };
    const chatOpenRef = (0, import_react30.useRef)(false);
    const seenK = (0, import_react30.useRef)(/* @__PURE__ */ new Set());
    const addChat = (m) => {
      if (seenK.current.has(m.k)) return;
      seenK.current.add(m.k);
      setChat((c) => [...c, m].slice(-40));
      if (!m.mine) {
        play("chat");
        if (m.toMe) {
          setPop({ k: m.k, e: m.x, n: m.n });
          try {
            navigator.vibrate?.(120);
          } catch (e2) {
          }
          setTimeout(() => setPop((t) => t && t.k === m.k ? null : t), 2800);
        } else if (m.e && !m.to) {
          setToast({ k: m.k, t: `${m.x} ${m.n}` });
          setTimeout(() => setToast((t) => t && t.k === m.k ? null : t), 3e3);
        }
        if (!chatOpenRef.current) setUnread((u) => u + 1);
      }
    };
    const sendDirect = (ri2, x2) => {
      const R3 = mpRef.current;
      const me3 = R3.players[R3.me];
      const tgt = R3.players[(R3.me + ri2 + 1) % R3.players.length];
      if (!me3 || !tgt) return;
      const k3 = R3.id + Date.now() + Math.random().toString(36).slice(2, 5);
      addChat({ k: k3, n: me3.name, x: x2, e: true, mine: true, to: tgt.name });
      send(R3.topic, { t: "c", k: k3, id: R3.id, n: me3.name, x: x2, e: 1, to: tgt.id, tn: tgt.name });
      setPick(-1);
    };
    const sendChat = (x2, e2) => {
      const R3 = mpRef.current;
      const me3 = R3.players[R3.me];
      const t = x2.trim().slice(0, 120);
      if (!t || !me3) return;
      const k3 = R3.id + Date.now() + Math.random().toString(36).slice(2, 5);
      addChat({ k: k3, n: me3.name, x: t, e: e2, mine: true });
      send(R3.topic, { t: "c", k: k3, id: R3.id, n: me3.name, x: t, e: e2 ? 1 : 0 });
    };
    const LINK = "https://chakara24.github.io/esthers-table/";
    const lastKey = (0, import_react30.useRef)("");
    const inviteCode = (0, import_react30.useRef)((() => {
      try {
        const m = /[?&#/]room=([a-z0-9]{6})(?![a-z0-9])/i.exec((() => {
          const h2 = String(location.href);
          try {
            return decodeURIComponent(h2);
          } catch (e2) {
            return h2;
          }
        })());
        return m ? m[1].toLowerCase() : "";
      } catch (e2) {
        return "";
      }
    })()).current;
    const [inv, setInv] = (0, import_react30.useState)(!!inviteCode);
    const [copied, setCopied] = (0, import_react30.useState)(false);
    const [lob, setLob] = (0, import_react30.useState)({ name: "", f: true, code: inviteCode, players: [], step: "choose", host: false, err: "", busy: false, max: 4 });
    (0, import_react30.useEffect)(() => {
      setMasc(!lob.f);
      setSayMasc(!lob.f);
    }, [lob.f]);
    const [scr, setScr] = (0, import_react30.useState)(inviteCode ? "friends" : "home");
    const buildLine = (gv) => {
      const R3 = mpRef.current;
      const me3 = R3.players[R3.me];
      if (!me3) return "";
      if (R3.skipLine) {
        const l2 = R3.skipLine;
        R3.skipLine = "";
        return l2;
      }
      if (gv.over === 0) return `${me3.name} ${me3.f ? "\u05E0\u05D9\u05E6\u05D7\u05D4" : "\u05E0\u05D9\u05E6\u05D7"}!`;
      if (gv.wait) {
        const top = gv.discard[gv.discard.length - 1];
        return top ? `${me3.name} ${me3.f ? "\u05D6\u05E8\u05E7\u05D4" : "\u05D6\u05E8\u05E7"} ${desc(top)}.` : "";
      }
      const n = gv.snap.hand.length - gv.hands[0].length;
      return n > 0 ? `${me3.name} ${me3.f ? "\u05D4\u05D5\u05E8\u05D9\u05D3\u05D4" : "\u05D4\u05D5\u05E8\u05D9\u05D3"} ${n === 1 ? "\u05D0\u05D1\u05DF \u05D0\u05D7\u05EA" : n + " \u05D0\u05D1\u05E0\u05D9\u05DD"} \u05DC\u05E9\u05D5\u05DC\u05D7\u05DF.` : `${me3.name} ${me3.f ? "\u05DE\u05E9\u05DB\u05D4" : "\u05DE\u05E9\u05DA"} \u05D0\u05D1\u05DF \u05DE\u05D4\u05E7\u05D5\u05E4\u05D4.`;
    };
    const publishState = (gv) => {
      const R3 = mpRef.current;
      const n = gv.hands.length;
      const me3 = R3.me;
      const ab = (a) => a.map((_2, k3) => a[(k3 - me3 + n) % n]);
      const ids = (a) => a.map((t) => t.id);
      R3.ver += 1;
      send(R3.topic, { t: "s", tb: tblRef.current, tk: tblKey.current, ver: R3.ver, aw: Array.from(R3.away || []).filter((x2) => x2 !== R3.id), by: R3.id, P: R3.players, w: gv.wait ? 1 : 0, tm: gv.timer, d: ids(gv.discard), p: ids(gv.pile), h: ab(gv.hands).map(ids), b: gv.board.map(ids), m: ab(gv.melded), tt: (gv.turn + me3) % n, o: gv.over === null ? -1 : (gv.over + me3) % n, sc: ab(gv.scores), wn: ab(gv.wins), gm: gv.games, dl: ab(gv.delta), st: gv.stalemate ? 1 : 0, ps: gv.passes, mv: gv.moveNo, lg: buildLine(gv) }).then((ok) => {
        if (!ok) setG((x2) => ({ ...x2, msg: "\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D0\u05EA \u05D4\u05DE\u05D4\u05DC\u05DA. \u05D1\u05D3\u05E7\u05D9 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05DC\u05D0\u05D9\u05E0\u05D8\u05E8\u05E0\u05D8.", bad: true }));
      });
    };
    const applyState = (m) => {
      const R3 = mpRef.current;
      const P2 = m.P;
      const me3 = P2.findIndex((q2) => q2.id === R3.id);
      if (me3 < 0) {
        setLob((l2) => ({ ...l2, err: "\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DB\u05D1\u05E8 \u05D4\u05EA\u05D7\u05D9\u05DC \u05D1\u05DC\u05D9 \u05E9\u05E0\u05DB\u05E0\u05E1\u05EA." }));
        return;
      }
      const n = P2.length;
      const rot = (a) => a.map((_2, j) => a[(j + me3) % n]);
      R3.players = P2;
      R3.me = me3;
      R3.phase = "play";
      R3.away = new Set((m.aw || []).filter((x2) => x2 !== R3.id));
      R3.skips = {};
      if (m.tb && Object.keys(tblRef.current).length === 0 && Object.keys(m.tb).length > 0) {
        tblRef.current = m.tb;
        setTbl(m.tb);
        tblKey.current = String(m.tk || "");
      }
      ROSTER = Array.from({ length: n - 1 }, (_2, j) => {
        const a = (j + 1 + me3) % n;
        return { name: P2[a].name, f: P2[a].f, face: FACES[a % 4] };
      });
      const T = (id2) => BYID.get(id2);
      const hands = rot(m.h.map((a) => a.map(T)));
      const board = m.b.map((a) => a.map(T));
      const turn = (m.tt - me3 + n) % n;
      const over = m.o < 0 ? null : (m.o - me3 + n) % n;
      const ng = { ...empty, phase: "play", nBots: n - 1, easy: false, wait: !!m.w, timer: m.tm, discard: m.d.map(T), pile: m.p.map(T), hands, board, melded: rot(m.m), turn, over, scores: rot(m.sc), wins: rot(m.wn), games: m.gm, delta: rot(m.dl), stalemate: !!m.st, passes: m.ps, moveNo: m.mv, log: m.lg ? [m.lg] : [], snap: { hand: hands[0], board }, deadline: turn === 0 && m.tm > 0 ? Date.now() + m.tm * 1e3 : 0 };
      lastKey.current = `${ng.games}|${ng.moveNo}|${ng.over}`;
      setG(ng);
    };
    const onNet = (m) => {
      const R3 = mpRef.current;
      if (!R3.on || !m || !m.t) return;
      if (m.t === "j" && R3.isHost && R3.phase === "lobby") {
        if (!R3.players.some((q2) => q2.id === m.id) && R3.players.length < (R3.max || 4)) {
          R3.players = [...R3.players, { id: String(m.id), name: String(m.name).slice(0, 14), f: !!m.f }];
          play("join");
          setLob((l2) => ({ ...l2, players: R3.players }));
        }
        send(R3.topic, { t: "l", P: R3.players });
      } else if (m.t === "j" && R3.phase === "play") {
        const nm = String(m.name || "").trim().toLowerCase();
        const seat = R3.players.findIndex((q2) => q2.name.trim().toLowerCase() === nm);
        if (seat < 0) return;
        if (R3.players[seat].id === String(m.id) && !(R3.away && R3.away.has(String(m.id)))) {
        }
        const elig = R3.players.map((q2, i) => i).filter((i) => i !== seat && !(R3.away && R3.away.has(R3.players[i].id)));
        if (!elig.length) return;
        const pick2 = elig[(Number(m.k) || 0) % elig.length];
        if (R3.players[pick2].id !== R3.id) return;
        const oldId = R3.players[seat].id;
        R3.players = R3.players.map((q2, i) => i === seat ? { ...q2, id: String(m.id), f: !!m.f } : q2);
        R3.away = new Set(Array.from(R3.away || []).filter((x2) => x2 !== oldId && x2 !== String(m.id)));
        R3.skips = {};
        const gv = gRef.current;
        ROSTER = Array.from({ length: R3.players.length - 1 }, (_2, j) => {
          const a = (j + 1 + R3.me) % R3.players.length;
          return { name: R3.players[a].name, f: R3.players[a].f, face: FACES[a % 4] };
        });
        R3.skipLine = `${R3.players[seat].name} \u05D7\u05D6\u05E8${R3.players[seat].f ? "\u05D4" : ""} \u05DC\u05DE\u05E9\u05D7\u05E7.`;
        publishState(gv);
      } else if (m.t === "q" && R3.phase === "play") {
        if (m.id && R3.players.some((q2) => q2.id === String(m.id)) && String(m.id) !== R3.id) {
          R3.away = /* @__PURE__ */ new Set([...Array.from(R3.away || []), String(m.id)]);
          setTick((x2) => x2 + 1);
        }
      } else if (m.t === "l" && !R3.isHost && R3.phase === "lobby") {
        R3.players = m.P;
        R3.heard = true;
        setLob((l2) => ({ ...l2, players: m.P, err: "" }));
      } else if (m.t === "c") {
        if (m.id !== R3.id && R3.phase !== "lobby" && m.k && m.x) addChat({ k: String(m.k), n: String(m.n).slice(0, 14), x: String(m.x).slice(0, 120), e: !!m.e, mine: false, to: m.to ? String(m.tn || "").slice(0, 14) : void 0, toMe: !!m.to && m.to === R3.id });
      } else if (m.t === "s") {
        if (m.ver <= R3.ver) return;
        R3.ver = m.ver;
        applyState(m);
      }
    };
    const waitSince = (0, import_react30.useRef)(Date.now());
    const [mpTick, setTick] = (0, import_react30.useState)(0);
    (0, import_react30.useEffect)(() => {
      waitSince.current = Date.now();
    }, [g.turn, g.moveNo, g.games]);
    (0, import_react30.useEffect)(() => {
      if (!mpRef.current.on || g.phase !== "play") return;
      const id2 = setInterval(() => setTick((x2) => x2 + 1), 2e3);
      return () => clearInterval(id2);
    }, [g.phase, g.games]);
    const skipOther = () => {
      setG((x0) => {
        const x2 = refill(x0);
        const i = x2.turn;
        if (i === 0 || x2.over !== null) return x0;
        const nm = ROSTER[i - 1];
        const hands = x2.hands.map((h2) => h2);
        mpRef.current.skipLine = `${nm.name} \u05DC\u05D0 \u05E2\u05E0${nm.f ? "\u05EA\u05D4" : "\u05D4"} \u05D1\u05D6\u05DE\u05DF, \u05D0\u05D6 \u05D3\u05D9\u05DC\u05D2\u05E0\u05D5 \u05E2\u05DC \u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC${nm.f ? "\u05D4" : "\u05D5"}.`;
        {
          const R3 = mpRef.current;
          const pid = R3.players[(i + R3.me) % R3.players.length]?.id;
          if (pid) {
            R3.skips = R3.skips || {};
            R3.skips[pid] = (R3.skips[pid] || 0) + 1;
            if (R3.skips[pid] >= 2) R3.away = /* @__PURE__ */ new Set([...Array.from(R3.away || []), pid]);
          }
        }
        if (x2.wait) {
          let pile = x2.pile;
          let discard = x2.discard;
          let src;
          if (pile.length > 0) {
            pile = [...pile];
            src = pile.pop();
          } else if (discard.length) {
            src = discard[discard.length - 1];
            discard = discard.slice(0, -1);
          } else return advance(x2);
          const full = [...hands[i], src];
          const r = bestDiscard(full, -1);
          const th = full[r.idx >= 0 ? r.idx : full.length - 1];
          hands[i] = full.filter((t) => t.id !== th.id);
          return advance({ ...x2, pile, discard: [...discard, th], hands, fresh: [], passes: 0 });
        }
        if (x2.pile.length > 0) {
          const pile = [...x2.pile];
          hands[i] = [...hands[i], pile.pop()];
          return advance({ ...x2, pile, hands, fresh: [], passes: 0 });
        }
        const passes = x2.passes + 1;
        const n = { ...x2, passes, fresh: [] };
        return passes >= x2.hands.length ? stale(n) : advance(n);
      });
    };
    const leaveMp = () => {
      const R3 = mpRef.current;
      if (R3.phase === "play") {
        try {
          send(R3.topic, { t: "q", id: R3.id });
        } catch (e2) {
        }
      }
      try {
        R3.ctl?.stop();
      } catch (e2) {
      }
      R3.on = false;
      R3.phase = "off";
      R3.ctl = null;
      R3.ver = 0;
      ROSTER = BOTS;
      setLob((l2) => ({ ...l2, players: [], step: "choose", host: false, err: "", busy: false }));
    };
    const openRoom = () => {
      if (!lob.name.trim()) return setLob({ ...lob, err: "\u05DB\u05EA\u05D1\u05D9 \u05D0\u05D9\u05DA \u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05DC\u05DA." });
      const code = rnd(6);
      const id2 = rnd(8);
      const R3 = mpRef.current;
      R3.on = true;
      R3.phase = "lobby";
      R3.id = id2;
      R3.isHost = true;
      R3.topic = topicOf(code);
      R3.ver = 0;
      R3.me = 0;
      R3.max = lob.max;
      R3.players = [{ id: id2, name: lob.name.trim().slice(0, 14), f: lob.f }];
      R3.ctl = connect(R3.topic, onNet);
      setLob({ ...lob, code, players: R3.players, step: "lobby", host: true, err: "" });
    };
    const joinRoom = () => {
      const code = lob.code.trim().toLowerCase();
      if (!lob.name.trim()) return setLob({ ...lob, err: "\u05DB\u05EA\u05D1\u05D9 \u05D0\u05D9\u05DA \u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05DC\u05DA." });
      if (code.length < 6) return setLob({ ...lob, err: "\u05DB\u05EA\u05D1\u05D9 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D3 \u05E9\u05DC \u05D4\u05D7\u05D3\u05E8 (6 \u05EA\u05D5\u05D5\u05D9\u05DD)." });
      const id2 = rnd(8);
      const R3 = mpRef.current;
      R3.on = true;
      R3.phase = "lobby";
      R3.id = id2;
      R3.isHost = false;
      R3.topic = topicOf(code);
      R3.ver = 0;
      R3.heard = false;
      R3.players = [];
      R3.ctl = connect(R3.topic, onNet);
      setLob({ ...lob, code, players: [], step: "lobby", host: false, err: "" });
      (async () => {
        for (let k3 = 0; k3 < 8; k3++) {
          if (!mpRef.current.on || mpRef.current.id !== id2 || mpRef.current.phase !== "lobby") return;
          if (R3.heard && R3.players.some((q2) => q2.id === id2)) return;
          if (mpRef.current.phase !== "lobby") return;
          await send(R3.topic, { t: "j", id: id2, k: k3, name: lob.name.trim().slice(0, 14), f: lob.f });
          await sleep(2500);
        }
        if (mpRef.current.phase === "lobby" && mpRef.current.id === id2 && !(R3.players || []).some((q2) => q2.id === id2)) setLob((l2) => ({ ...l2, err: "\u05DC\u05D0 \u05DE\u05E6\u05D0\u05EA\u05D9 \u05D7\u05D3\u05E8 \u05E2\u05DD \u05D4\u05E7\u05D5\u05D3 \u05D4\u05D6\u05D4. \u05D1\u05D3\u05E7\u05D9 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D3. \u05D0\u05DD \u05D4\u05DE\u05E9\u05D7\u05E7 \u05DB\u05D1\u05E8 \u05D4\u05EA\u05D7\u05D9\u05DC, \u05DB\u05EA\u05D1\u05D9 \u05D1\u05D3\u05D9\u05D5\u05E7 \u05D0\u05EA \u05D0\u05D5\u05EA\u05D5 \u05E9\u05DD \u05E9\u05D4\u05D9\u05D4 \u05DC\u05DA." }));
      })();
    };
    const familyRoom = () => {
      if (!lob.name.trim()) return setLob({ ...lob, err: "\u05DB\u05EA\u05D1\u05D9 \u05D0\u05D9\u05DA \u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05DC\u05DA." });
      const code = "esther";
      const id2 = rnd(8);
      const R3 = mpRef.current;
      R3.on = true;
      R3.phase = "lobby";
      R3.id = id2;
      R3.isHost = false;
      R3.topic = topicOf(code);
      R3.ver = 0;
      R3.heard = false;
      R3.players = [];
      R3.max = lob.max;
      R3.ctl = connect(R3.topic, onNet);
      setLob({ ...lob, code, players: [], step: "lobby", host: false, err: "" });
      (async () => {
        for (let k3 = 0; k3 < 3; k3++) {
          if (!mpRef.current.on || mpRef.current.id !== id2 || mpRef.current.phase !== "lobby") return;
          if (R3.heard && R3.players.some((q2) => q2.id === id2)) return;
          await send(R3.topic, { t: "j", id: id2, k: k3, name: lob.name.trim().slice(0, 14), f: lob.f });
          await sleep(2500);
        }
        if (mpRef.current.on && mpRef.current.id === id2 && mpRef.current.phase === "lobby" && !R3.heard) {
          R3.isHost = true;
          R3.me = 0;
          R3.players = [{ id: id2, name: lob.name.trim().slice(0, 14), f: lob.f }];
          setLob((l2) => ({ ...l2, players: R3.players, host: true, err: "" }));
        }
      })();
    };
    const startMp = () => {
      const R3 = mpRef.current;
      const n = R3.players.length;
      if (!R3.isHost || n < 2) return;
      ROSTER = Array.from({ length: n - 1 }, (_2, j) => ({ name: R3.players[j + 1].name, f: R3.players[j + 1].f, face: FACES[(j + 1) % 4] }));
      const ng = start(n - 1, false, g.timer, g.wait);
      R3.phase = "play";
      lastKey.current = `${ng.games}|${ng.moveNo}|${ng.over}`;
      setG(ng);
      publishState(ng);
    };
    (0, import_react30.useEffect)(() => {
      const R3 = mpRef.current;
      if (!R3.on || R3.phase !== "play" || g.phase !== "play") return;
      const key = `${g.games}|${g.moveNo}|${g.over}`;
      if (key === lastKey.current) return;
      lastKey.current = key;
      publishState(g);
    }, [g.phase, g.games, g.moveNo, g.over]);
    (0, import_react30.useEffect)(() => () => {
      try {
        mpRef.current.ctl?.stop();
      } catch (e2) {
      }
    }, []);
    (0, import_react30.useEffect)(() => {
      const R3 = mpRef.current;
      if (!R3.on || R3.phase !== "play" || g.phase !== "play" || g.over !== null || g.turn === 0) return;
      const n = R3.players.length;
      const ti2 = (g.turn + R3.me) % n;
      const tp = R3.players[ti2];
      if (!tp || !(R3.away && R3.away.has(tp.id))) return;
      const driver = R3.players.findIndex((q2) => q2.id !== tp.id && !R3.away.has(q2.id));
      if (driver !== R3.me) return;
      const id2 = setTimeout(() => setG((x2) => {
        if (!(x2.turn === g.turn && x2.moveNo === g.moveNo && x2.over === null)) return x2;
        R3.skipLine = `${tp.name} \u05DC\u05D0 \u05DB\u05D0\u05DF, \u05D0\u05D6 \u05D4\u05D1\u05D5\u05D8 \u05DE\u05E9\u05D7\u05E7 \u05D1\u05DE\u05E7\u05D5\u05DE${tp.f ? "\u05D4" : "\u05D5"}.`;
        return botMove(refill(x2));
      }), 1500);
      return () => clearTimeout(id2);
    }, [g.phase, g.turn, g.moveNo, g.over, mpTick]);
    (0, import_react30.useEffect)(() => {
      if (mpRef.current.on) return;
      if (g.phase !== "play" || g.over !== null || g.turn === 0) return;
      const id2 = setTimeout(() => setG((x2) => x2.turn === g.turn && x2.moveNo === g.moveNo && x2.over === null ? botMove(x2) : x2), 1300);
      return () => clearTimeout(id2);
    }, [g.phase, g.turn, g.moveNo, g.over]);
    const done = g.over !== null;
    const mine = g.turn === 0 && !done;
    const appRef = (0, import_react30.useRef)(null);
    const vp = useViewport(g.phase === "play", appRef);
    const [snd, setSnd] = (0, import_react30.useState)(true);
    const [jokerShow, setJokerShow] = (0, import_react30.useState)(0);
    const prev = (0, import_react30.useRef)({ pile: -1, board: -1, turn: -1, left: -1, over: false, phase: "setup", mine: 0, jk: 0, moves: -1 });
    (0, import_react30.useEffect)(() => {
      const u = () => unlock();
      window.addEventListener("pointerdown", u);
      window.addEventListener("touchstart", u);
      window.addEventListener("click", u);
      window.addEventListener("touchend", u);
      window.addEventListener("keydown", u);
      return () => {
        window.removeEventListener("pointerdown", u);
        window.removeEventListener("touchstart", u);
        window.removeEventListener("click", u);
        window.removeEventListener("touchend", u);
        window.removeEventListener("keydown", u);
      };
    }, []);
    (0, import_react30.useEffect)(() => {
      setOn(snd);
    }, [snd]);
    (0, import_react30.useEffect)(() => {
      if (g.phase !== "play") return;
      let lock = null;
      const get = async () => {
        try {
          const w2 = navigator.wakeLock;
          if (w2 && document.visibilityState === "visible") lock = await w2.request("screen");
        } catch (e2) {
        }
      };
      get();
      const vis = () => {
        if (document.visibilityState === "visible") get();
      };
      document.addEventListener("visibilitychange", vis);
      return () => {
        document.removeEventListener("visibilitychange", vis);
        try {
          lock && lock.release();
        } catch (e2) {
        }
      };
    }, [g.phase]);
    const [tut, setTut] = (0, import_react30.useState)(-1);
    const tutShown = (0, import_react30.useRef)(false);
    (0, import_react30.useEffect)(() => {
      if (g.phase === "play" && !tutShown.current) {
        tutShown.current = true;
        setTut(0);
      }
    }, [g.phase]);
    const [sndState, setSndState] = (0, import_react30.useState)("idle");
    const [intro, setIntro] = (0, import_react30.useState)(true);
    const [ghost, setGhost] = (0, import_react30.useState)(null);
    const dragRef = (0, import_react30.useRef)(null);
    const justDragged = (0, import_react30.useRef)(false);
    const latest = (0, import_react30.useRef)({});
    const winIdx = (0, import_react30.useMemo)(() => g.wait && g.phase === "play" && g.drew && g.turn === 0 && g.over === null ? winningDiscards(g.hands[0], g.taken) : [], [g.wait, g.phase, g.drew, g.turn, g.over, g.taken, g.hands[0]?.map((t) => t.id).join(",")]);
    const boardRef = (0, import_react30.useRef)(null);
    const fitKey = (0, import_react30.useRef)("");
    const fitBw = (0, import_react30.useRef)(34);
    const [shr, setShr] = (0, import_react30.useState)({ k: "", v: 0 });
    (0, import_react30.useLayoutEffect)(() => {
      const el2 = boardRef.current;
      if (!el2 || g.phase !== "play") return;
      const cur = shr.k === fitKey.current ? shr.v : 0;
      if (el2.scrollHeight > el2.clientHeight + 1 && fitBw.current - cur > 13) setShr({ k: fitKey.current, v: cur + 1 });
    });
    (0, import_react30.useEffect)(() => onState(setSndState), []);
    const [now, setNow] = (0, import_react30.useState)(() => Date.now());
    (0, import_react30.useEffect)(() => {
      if (!mine || g.timer === 0) return;
      setNow(Date.now());
      const id2 = setInterval(() => setNow(Date.now()), 250);
      return () => clearInterval(id2);
    }, [mine, g.deadline, g.timer]);
    const left = mine && g.timer > 0 ? Math.max(0, Math.ceil((g.deadline - now) / 1e3)) : -1;
    const boardN0 = g.board.reduce((a, x2) => a + x2.length, 0);
    const jk = g.phase === "play" ? g.hands[0].filter(isJ).length : 0;
    (0, import_react30.useEffect)(() => {
      const p = prev.current;
      if (g.phase !== "play") {
        p.phase = "setup";
        p.pile = -1;
        p.board = -1;
        p.turn = -1;
        p.over = false;
        p.jk = 0;
        return;
      }
      const starting = p.phase !== "play";
      let joker = false;
      if (!starting) {
        if (boardN0 > p.board) play("place");
        else if (g.pile.length < p.pile) play("draw");
        if (g.turn === 0 && p.turn !== 0 && !done) alertTurn();
        ;
        if (g.pile.length < p.pile && jk > p.jk) joker = true;
      } else {
        if (jk > 0 || window.location.hash.includes("joker")) joker = true;
        else if (g.turn === 0) alertTurn();
        ;
      }
      if (done && !p.over) {
        countGame();
        play(g.over === 0 ? "win" : "lose");
        setTimeout(() => play("clap"), 500);
        [300, 1100, 1900, 2700].forEach((d) => setTimeout(() => play("boom"), d));
      }
      if (joker) {
        setJokerShow(Date.now());
        setTimeout(() => play("joker"), 250);
      }
      p.phase = "play";
      p.pile = g.pile.length;
      p.board = boardN0;
      p.turn = g.turn;
      p.over = done;
      p.jk = jk;
    }, [g.phase, g.pile.length, boardN0, g.turn, done, jk]);
    (0, import_react30.useEffect)(() => {
      if (left > 0 && left <= 5 && left !== prev.current.left) play("tick");
      prev.current.left = left;
    }, [left]);
    (0, import_react30.useEffect)(() => {
      if (!jokerShow) return;
      const id2 = setTimeout(() => setJokerShow(0), 2600);
      return () => clearTimeout(id2);
    }, [jokerShow]);
    const snapIds = new Set(g.snap.board.flat().map((t) => t.id));
    const placed = g.phase === "play" ? g.snap.hand.length - g.hands[0].length : 0;
    const sets = g.board.map(analyze);
    const openPts = g.board.reduce((s, set2, i) => s + (set2.every((t) => !snapIds.has(t.id)) && sets[i].ok ? sets[i].points : 0), 0);
    const allTiles = [...g.hands[0] ?? [], ...g.board.flat()];
    const selTiles = g.sel.map((id2) => allTiles.find((t) => t.id === id2)).filter(Boolean);
    const selInfo = analyze(selTiles);
    const say = (msg, bad = false) => {
      if (bad) play("bad");
      setG((x2) => ({ ...x2, msg, bad }));
    };
    const toggle = (t, onBoard) => {
      if (!mine || justDragged.current) return;
      if (onBoard && !g.melded[0] && snapIds.has(t.id)) return say("\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E7\u05D7\u05EA \u05D0\u05D1\u05E0\u05D9\u05DD \u05DE\u05D4\u05E9\u05D5\u05DC\u05D7\u05DF \u05DC\u05E4\u05E0\u05D9 \u05E9\u05D4\u05D5\u05E8\u05D3\u05EA 30 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05E7\u05D5\u05D3\u05DD \u05EA\u05D5\u05E8\u05D9\u05D3\u05D9 \u05E1\u05D8\u05D9\u05DD \u05DE\u05D4\u05D0\u05D1\u05E0\u05D9\u05DD \u05E9\u05DC\u05DA.", true);
      play("select");
      setG((x2) => ({ ...x2, sel: x2.sel.includes(t.id) ? x2.sel.filter((i) => i !== t.id) : [...x2.sel, t.id], msg: "", bad: false }));
    };
    const putDown = (tilesArg, target) => {
      const tiles = tilesArg ?? selTiles;
      if (!mine || tiles.length === 0) return;
      const ids = new Set(tiles.map((t) => t.id));
      const out = placeSelection(g.board, tiles, (s) => (g.melded[0] || s.every((x2) => !snapIds.has(x2.id))) && (!target || s === target));
      if (!out) return say(tiles.length < 3 ? "\u05D4\u05D0\u05D1\u05E0\u05D9\u05DD \u05D4\u05D0\u05DC\u05D4 \u05DC\u05D0 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05DC\u05D0\u05E3 \u05E1\u05D8 \u05E2\u05DC \u05D4\u05E9\u05D5\u05DC\u05D7\u05DF. \u05D1\u05E9\u05D1\u05D9\u05DC \u05E1\u05D8 \u05D7\u05D3\u05E9 \u05E6\u05E8\u05D9\u05DA \u05DC\u05E4\u05D7\u05D5\u05EA 3 \u05D0\u05D1\u05E0\u05D9\u05DD." : "\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E1\u05D3\u05E8 \u05D0\u05EA \u05D4\u05D0\u05D1\u05E0\u05D9\u05DD \u05D4\u05D0\u05DC\u05D4 \u05D1\u05E1\u05D8\u05D9\u05DD \u05E0\u05DB\u05D5\u05E0\u05D9\u05DD. \u05E7\u05D1\u05D5\u05E6\u05D4: \u05D0\u05D5\u05EA\u05D5 \u05DE\u05E1\u05E4\u05E8 \u05D1\u05E6\u05D1\u05E2\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD. \u05E8\u05E6\u05E3: \u05D0\u05D5\u05EA\u05D5 \u05E6\u05D1\u05E2 \u05D5\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D1\u05E8\u05E6\u05E3.", true);
      setG((x2) => ({ ...x2, board: out, hands: x2.hands.map((h2, k3) => k3 === 0 ? h2.filter((t) => !ids.has(t.id)) : h2), sel: [], fresh: [], msg: "\u05D4\u05D5\u05E8\u05D3\u05EA \u05DC\u05E9\u05D5\u05DC\u05D7\u05DF \u2713", bad: false }));
    };
    const startDrag = (e2, t, from) => {
      if (!mine || e2.pointerType === "mouse" && e2.button !== 0) return;
      const el2 = e2.currentTarget;
      dragRef.current = { t, from, x0: e2.clientX, y0: e2.clientY, on: false, w: el2.getBoundingClientRect().width };
      const move = (ev) => {
        const d = dragRef.current;
        if (!d) return;
        if (!d.on) {
          if (Math.hypot(ev.clientX - d.x0, ev.clientY - d.y0) < 9) return;
          const L2 = latest.current;
          if (d.from === "board" && !L2.g.melded[0] && L2.snapIds.has(d.t.id)) {
            dragRef.current = null;
            cleanup();
            L2.say("\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E7\u05D7\u05EA \u05D0\u05D1\u05E0\u05D9\u05DD \u05DE\u05D4\u05E9\u05D5\u05DC\u05D7\u05DF \u05DC\u05E4\u05E0\u05D9 \u05E9\u05D4\u05D5\u05E8\u05D3\u05EA 30 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA.", true);
            return;
          }
          d.on = true;
        }
        ev.preventDefault();
        setGhost({ t: d.t, x: ev.clientX, y: ev.clientY, w: d.w });
      };
      const up = (ev) => {
        const d = dragRef.current;
        cleanup();
        dragRef.current = null;
        if (!d || !d.on) return;
        setGhost(null);
        justDragged.current = true;
        setTimeout(() => {
          justDragged.current = false;
        }, 80);
        const L2 = latest.current;
        const at3 = document.elementFromPoint(ev.clientX, ev.clientY);
        if (!at3) return;
        const rackEl = at3.closest(".rk-rack");
        const boardEl = at3.closest(".rk-board");
        if (rackEl && d.from === "rack") {
          const over = at3.closest("[data-tid]");
          const tid = over ? Number(over.dataset.tid) : -1;
          setG((x2) => {
            const h2 = x2.hands[0].filter((q2) => q2.id !== d.t.id);
            let idx = h2.length;
            if (over && tid !== d.t.id) {
              const k3 = h2.findIndex((q2) => q2.id === tid);
              const r = over.getBoundingClientRect();
              idx = ev.clientX > r.left + r.width / 2 ? k3 + 1 : k3;
            }
            h2.splice(Math.max(0, Math.min(h2.length, idx)), 0, d.t);
            return { ...x2, hands: x2.hands.map((q2, i) => i === 0 ? h2 : q2) };
          });
          return;
        }
        if (rackEl && d.from === "board") {
          L2.say('\u05DB\u05D3\u05D9 \u05DC\u05D4\u05D7\u05D6\u05D9\u05E8 \u05D0\u05D1\u05E0\u05D9\u05DD \u05DE\u05D4\u05E9\u05D5\u05DC\u05D7\u05DF \u05DC\u05D7\u05E6\u05D9 "\u05D1\u05D8\u05DC\u05D9".', true);
          return;
        }
        if (boardEl && L2.g.wait) {
          L2.discardTile(d.t);
          return;
        }
        if (boardEl) {
          const sel = L2.selTiles.some((q2) => q2.id === d.t.id) ? L2.selTiles : [d.t];
          const setEl = at3.closest("[data-sidx]");
          const target = setEl ? L2.g.board[Number(setEl.dataset.sidx)] : void 0;
          L2.putDown(sel, target);
        }
      };
      const cleanup = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
      };
      window.addEventListener("pointermove", move, { passive: false });
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
    };
    const reset = () => setG((x2) => ({ ...x2, board: x2.snap.board, hands: x2.hands.map((h2, i) => i === 0 ? x2.snap.hand : h2), sel: [], fresh: [], msg: "\u05D1\u05D9\u05D8\u05DC\u05EA\u05D9. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05D0\u05EA \u05D4\u05EA\u05D5\u05E8 \u05DE\u05D7\u05D3\u05E9.", bad: false }));
    const endTurn = () => {
      if (placed <= 0) return say("\u05E2\u05D5\u05D3 \u05DC\u05D0 \u05D4\u05D5\u05E8\u05D3\u05EA \u05D0\u05D1\u05E0\u05D9\u05DD.", true);
      if (sets.some((i) => !i.ok)) return say('\u05D9\u05E9 \u05E1\u05D8 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF \u05E2\u05DC \u05D4\u05E9\u05D5\u05DC\u05D7\u05DF (\u05D1\u05D0\u05D3\u05D5\u05DD). \u05E1\u05D8 \u05E6\u05E8\u05D9\u05DA \u05DC\u05E4\u05D7\u05D5\u05EA 3 \u05D0\u05D1\u05E0\u05D9\u05DD. \u05EA\u05EA\u05E7\u05E0\u05D9 \u05D0\u05D5\u05EA\u05D5 \u05D0\u05D5 \u05EA\u05DC\u05D7\u05E6\u05D9 "\u05D1\u05D8\u05DC\u05D9".', true);
      for (const jt2 of g.snap.board.flat().filter(isJ)) {
        const orig = g.snap.board.find((s) => s.some((t) => t.id === jt2.id));
        const fin = g.board.find((s) => s.some((t) => t.id === jt2.id));
        if (!fin) continue;
        const stayed = orig.every((t) => fin.some((u) => u.id === t.id));
        const joinedOld = g.snap.board.some((s) => s !== orig && s.every((t) => fin.some((u) => u.id === t.id)));
        if (!stayed && joinedOld) return say("\u05D2\u05F3\u05D5\u05E7\u05E8 \u05E9\u05DC\u05E7\u05D7\u05EA \u05DE\u05D4\u05E9\u05D5\u05DC\u05D7\u05DF \u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05D9\u05DB\u05E0\u05E1 \u05DC\u05E1\u05D8 \u05D7\u05D3\u05E9, \u05DC\u05D0 \u05DC\u05E1\u05D8 \u05E9\u05DB\u05D1\u05E8 \u05D4\u05D9\u05D4 \u05E9\u05DD.", true);
      }
      if (g.wait && g.hands[0].length > 0) return say(`\u05D1\u05DE\u05E6\u05D1 "\u05DE\u05D7\u05DB\u05D9\u05DD \u05DC\u05E1\u05D9\u05D5\u05DD" \u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD \u05E8\u05E7 \u05DB\u05E9\u05DB\u05DC \u05D4\u05D0\u05D1\u05E0\u05D9\u05DD \u05E9\u05DC\u05DA \u05E0\u05DB\u05E0\u05E1\u05D5\u05EA \u05DC\u05E1\u05D8\u05D9\u05DD. \u05E2\u05D5\u05D3 ${g.hands[0].length} \u05D0\u05D1\u05E0\u05D9\u05DD \u05D1\u05D7\u05D5\u05E5. \u05DC\u05D7\u05E6\u05D9 "\u05D1\u05D8\u05DC\u05D9" \u05D5\u05DE\u05E9\u05DB\u05D9 \u05D0\u05D1\u05DF.`, true);
      if (!g.wait && !g.melded[0] && openPts < 30) return say(`\u05D1\u05D4\u05D5\u05E8\u05D3\u05D4 \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4 \u05E6\u05E8\u05D9\u05DA 30 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DC\u05E4\u05D7\u05D5\u05EA. \u05E2\u05D3 \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D9\u05E9 ${openPts}.`, true);
      setG((x2) => {
        const melded = [...x2.melded];
        melded[0] = true;
        const next = { ...x2, melded, passes: 0, fresh: [], log: ["\u05E1\u05D9\u05D9\u05DE\u05EA \u05D0\u05EA \u05D4\u05EA\u05D5\u05E8."], msg: "", bad: false };
        return x2.hands[0].length === 0 ? endGame(next, 0) : advance(next);
      });
    };
    const drawWait = () => {
      if (!mine || g.drew) return;
      setG((x0) => {
        const x2 = refill(x0);
        if (x2.pile.length === 0) return { ...x2, msg: "\u05D4\u05E7\u05D5\u05E4\u05D4 \u05E8\u05D9\u05E7\u05D4. \u05E7\u05D7\u05D9 \u05D0\u05EA \u05D4\u05D6\u05E8\u05D5\u05E7\u05D4.", bad: true };
        const pile = [...x2.pile];
        const t = pile.pop();
        return { ...x2, pile, hands: x2.hands.map((h2, i) => i === 0 ? [...h2, t] : h2), drew: true, taken: -1, fresh: [t.id], sel: [], msg: `\u05DE\u05E9\u05DB\u05EA ${desc(t)}. \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D1\u05D7\u05E8\u05D9 \u05D0\u05D1\u05DF \u05D0\u05D7\u05EA \u05DC\u05D6\u05E8\u05D5\u05E7.`, bad: false };
      });
    };
    const takeDiscard = () => {
      if (!mine || g.drew || g.discard.length === 0) return;
      const t = g.discard[g.discard.length - 1];
      play("draw");
      setG((x2) => ({ ...x2, discard: x2.discard.slice(0, -1), hands: x2.hands.map((h2, i) => i === 0 ? [...h2, t] : h2), drew: true, taken: t.id, fresh: [t.id], sel: [], msg: `\u05DC\u05E7\u05D7\u05EA ${desc(t)}. \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D1\u05D7\u05E8\u05D9 \u05D0\u05D1\u05DF \u05D0\u05D7\u05EA \u05DC\u05D6\u05E8\u05D5\u05E7.`, bad: false }));
    };
    const discardTile = (t) => {
      if (!mine) return;
      if (!g.drew) return say("\u05E7\u05D5\u05D3\u05DD \u05DE\u05E9\u05DB\u05D9 \u05D0\u05D1\u05DF \u05DE\u05D4\u05E7\u05D5\u05E4\u05D4 \u05D0\u05D5 \u05E7\u05D7\u05D9 \u05D0\u05EA \u05D4\u05D6\u05E8\u05D5\u05E7\u05D4.", true);
      if (t.id === g.taken) return say("\u05D0\u05EA \u05D4\u05D0\u05D1\u05DF \u05E9\u05DC\u05E7\u05D7\u05EA \u05DE\u05D4\u05D6\u05E8\u05D5\u05E7\u05D4 \u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D6\u05E8\u05D5\u05E7 \u05D1\u05D0\u05D5\u05EA\u05D5 \u05EA\u05D5\u05E8.", true);
      if (!g.hands[0].some((q2) => q2.id === t.id)) return;
      play("place");
      setG((x2) => {
        const nh = x2.hands[0].filter((q2) => q2.id !== t.id);
        const next = { ...x2, hands: x2.hands.map((h2, i) => i === 0 ? nh : h2), discard: [...x2.discard, t], sel: [], fresh: [], passes: 0, msg: "", bad: false, log: [`\u05D6\u05E8\u05E7\u05EA ${desc(t)}.`] };
        return winningDiscards(x2.hands[0], x2.taken).length > 0 && deadwood(nh) === 0 ? endGame(next, 0) : advance(next);
      });
    };
    const discardSel = () => {
      if (g.sel.length !== 1) return say("\u05D1\u05D7\u05E8\u05D9 \u05D0\u05D1\u05DF \u05D0\u05D7\u05EA \u05DC\u05D6\u05E8\u05D5\u05E7.", true);
      const t = g.hands[0].find((q2) => q2.id === g.sel[0]);
      if (t) discardTile(t);
    };
    const winNow = () => {
      if (!mine || !g.drew) return;
      const w2 = winningDiscards(g.hands[0], g.taken);
      if (w2.length) discardTile(g.hands[0][w2[0]]);
    };
    latest.current = { g, putDown, say, selTiles, snapIds, mine, discardTile };
    const draw = (timedOut = false) => {
      if (!mine) return;
      if (g.wait) {
        if (!timedOut) return drawWait();
        setG((x0) => {
          const x2 = refill(x0);
          let hand = x2.hands[0], pile = x2.pile, taken = x2.taken;
          if (!x2.drew) {
            if (pile.length === 0) return advance(x2);
            pile = [...pile];
            const t = pile.pop();
            hand = [...hand, t];
            taken = -1;
          }
          const r = bestDiscard(hand, taken);
          const th = hand[r.idx];
          const nh = hand.filter((q2) => q2.id !== th.id);
          const next = { ...x2, pile, hands: x2.hands.map((h2, i) => i === 0 ? nh : h2), discard: [...x2.discard, th], sel: [], fresh: [], msg: "", bad: false, log: ["\u05D4\u05D6\u05DE\u05DF \u05E0\u05D2\u05DE\u05E8. \u05DE\u05E9\u05DB\u05EA\u05D9 \u05D5\u05D6\u05E8\u05E7\u05EA\u05D9 \u05D1\u05E9\u05D1\u05D9\u05DC\u05DA."] };
          return r.dw === 0 ? endGame(next, 0) : advance(next);
        });
        return;
      }
      const pre = timedOut ? "\u05D4\u05D6\u05DE\u05DF \u05E0\u05D2\u05DE\u05E8. " : "";
      setG((x2) => {
        const hands = x2.hands.map((h2, i) => i === 0 ? x2.snap.hand : h2);
        const base = { ...x2, board: x2.snap.board, hands, sel: [], fresh: [], msg: "", bad: false };
        if (x2.pile.length === 0) {
          const passes = x2.passes + 1;
          const n = { ...base, passes, log: [pre + "\u05D4\u05E7\u05D5\u05E4\u05D4 \u05E8\u05D9\u05E7\u05D4, \u05E2\u05D1\u05E8\u05EA \u05EA\u05D5\u05E8."] };
          return passes >= x2.hands.length ? stale(n) : advance(n);
        }
        const pile = [...x2.pile];
        const sig = (b) => b.map((q2) => q2.map((t) => t.id).sort((m, n) => m - n).join(",")).sort().join("|");
        const incomplete = timedOut && (x2.hands[0].length !== x2.snap.hand.length || sig(x2.board) !== sig(x2.snap.board));
        const take = Math.min(incomplete ? 3 : 1, pile.length);
        const got = [];
        for (let k3 = 0; k3 < take; k3++) got.push(pile.pop());
        hands[0] = [...hands[0], ...got];
        const line = incomplete ? `\u05D4\u05D6\u05DE\u05DF \u05E0\u05D2\u05DE\u05E8 \u05D1\u05D0\u05DE\u05E6\u05E2 \u05DE\u05D4\u05DC\u05DA. \u05D4\u05D7\u05D6\u05E8\u05EA\u05D9 \u05D4\u05DB\u05D5\u05DC \u05DC\u05DE\u05E7\u05D5\u05DD \u05D5\u05DE\u05E9\u05DB\u05EA ${take} \u05D0\u05D1\u05E0\u05D9\u05DD \u05DB\u05E2\u05D5\u05E0\u05E9.` : `${pre}\u05DE\u05E9\u05DB\u05EA \u05DE\u05D4\u05E7\u05D5\u05E4\u05D4: ${desc(got[0])}. \u05D4\u05D0\u05D1\u05DF \u05D4\u05D7\u05D3\u05E9\u05D4 \u05D1\u05E1\u05D5\u05E3 \u05D4\u05D0\u05D1\u05E0\u05D9\u05DD \u05E9\u05DC\u05DA.`;
        return advance({ ...base, pile, hands, passes: 0, fresh: got.map((t) => t.id), log: [line] });
      });
    };
    (0, import_react30.useEffect)(() => {
      if (left === 0 && mine) draw(true);
    }, [left]);
    const hint = () => {
      if (!mine) return;
      if (g.wait) {
        if (!g.drew) return say("\u05E7\u05D5\u05D3\u05DD \u05DE\u05E9\u05DB\u05D9 \u05D0\u05D1\u05DF \u05D0\u05D5 \u05E7\u05D7\u05D9 \u05D0\u05EA \u05D4\u05D6\u05E8\u05D5\u05E7\u05D4.", false);
        const r = bestDiscard(g.hands[0], g.taken);
        if (r.idx < 0) return;
        const t = g.hands[0][r.idx];
        setG((x2) => ({ ...x2, sel: [t.id], msg: r.dw === 0 ? "\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E6\u05D7! \u05D6\u05E8\u05E7\u05D9 \u05D0\u05EA \u05D4\u05D0\u05D1\u05DF \u05D4\u05DE\u05E1\u05D5\u05DE\u05E0\u05EA." : "\u05D4\u05E6\u05E2\u05D4: \u05DC\u05D6\u05E8\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D0\u05D1\u05DF \u05D4\u05DE\u05E1\u05D5\u05DE\u05E0\u05EA.", bad: false }));
        return;
      }
      setG((x2) => {
        const p = planMove(x2.snap.hand, x2.snap.board, x2.melded[0], false);
        if (p.played === 0) return { ...x2, board: x2.snap.board, hands: x2.hands.map((h2, i) => i === 0 ? x2.snap.hand : h2), sel: [], fresh: [], msg: "\u05DC\u05D0 \u05DE\u05E6\u05D0\u05EA\u05D9 \u05DE\u05D4 \u05DC\u05D4\u05D5\u05E8\u05D9\u05D3. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05D1\u05DF \u05DE\u05D4\u05E7\u05D5\u05E4\u05D4.", bad: false };
        return { ...x2, board: p.board, hands: x2.hands.map((h2, i) => i === 0 ? p.hand : h2), sel: [], fresh: p.fresh, msg: '\u05D4\u05E0\u05D4 \u05D4\u05E6\u05E2\u05D4, \u05D4\u05D0\u05D1\u05E0\u05D9\u05DD \u05E2\u05DD \u05D4\u05DE\u05E1\u05D2\u05E8\u05EA \u05D4\u05DB\u05EA\u05D5\u05DE\u05D4. \u05D0\u05DD \u05D6\u05D4 \u05DE\u05EA\u05D0\u05D9\u05DD, \u05EA\u05DC\u05D7\u05E6\u05D9 "\u05E1\u05D9\u05D9\u05DE\u05EA\u05D9".', bad: false };
      });
    };
    if (g.phase === "setup" && (scr === "home" || scr === "rules")) {
      return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { dir: "rtl", className: "rk-wrap", children: [
        intro ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-intro", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-intro-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-candle", "aria-hidden": "true", children: "\u{1F56F}\uFE0F" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Dedication, {}),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-main", onClick: () => setIntro(false), children: "\u05D4\u05DE\u05E9\u05DA" })
        ] }) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(cu, { children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-app", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("h1", { className: "rk-title", children: [
            "\u05D4\u05E9\u05D5\u05DC\u05D7\u05DF \u05E9\u05DC \u05D0\u05E1\u05EA\u05E8 ",
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("small", { children: "\u05E9\u05DC \u05DE\u05E2\u05D9\u05D9\u05DF \u05D5\u05E1\u05D5\u05D6\u05D9 \u{1F49B}" })
          ] }),
          scr === "home" ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-home", children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("button", { type: "button", className: "rk-card rk-card-a", onClick: () => setScr("friends"), children: [
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "rk-ci", "aria-hidden": "true", children: "\u{1F46D}" }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "rk-ct", children: "\u05DE\u05E9\u05D7\u05E7 \u05E2\u05DD \u05D7\u05D1\u05E8\u05D5\u05EA" }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "rk-cs", children: "\u05E4\u05D5\u05EA\u05D7\u05D5\u05EA \u05D7\u05D3\u05E8 \u05D5\u05DE\u05E9\u05D7\u05E7\u05D5\u05EA \u05D1\u05D9\u05D7\u05D3" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("button", { type: "button", className: "rk-card rk-card-b", onClick: () => {
                setG({ ...empty, phase: "setup", nBots: 2 });
                setScr("solo");
              }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "rk-ci", "aria-hidden": "true", children: "\u{1F916}" }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "rk-ct", children: "\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D1\u05D3 \u05E0\u05D2\u05D3 \u05D4\u05DE\u05D7\u05E9\u05D1" }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "rk-cs", children: "\u05DE\u05EA\u05D0\u05DE\u05E0\u05D5\u05EA \u05E2\u05DD \u05D1\u05D5\u05D8\u05D9\u05DD" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("button", { type: "button", className: "rk-card rk-card-c", onClick: () => setScr("rules"), children: [
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "rk-ci", "aria-hidden": "true", children: "\u{1F4D6}" }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "rk-ct", children: "\u05D0\u05D9\u05DA \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD" }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "rk-cs", children: "\u05D4\u05D7\u05D5\u05E7\u05D9\u05DD \u05D1\u05E7\u05E6\u05E8\u05D4" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("details", { className: "rk-a2hs", children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("summary", { children: "\u{1F4F2} \u05D0\u05D9\u05DA \u05E9\u05D5\u05DE\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05E9\u05D7\u05E7 \u05D1\u05DE\u05E1\u05DA \u05D4\u05D1\u05D9\u05EA" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { children: '\u05D1\u05D0\u05D9\u05D9\u05E4\u05D5\u05DF: \u05E4\u05D5\u05EA\u05D7\u05D9\u05DD \u05D0\u05EA \u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05D1-Safari, \u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05DB\u05E4\u05EA\u05D5\u05E8 \u05D4\u05E9\u05D9\u05EA\u05D5\u05E3 (\u05E8\u05D9\u05D1\u05D5\u05E2 \u05E2\u05DD \u05D7\u05E5) \u05D5\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD "\u05D4\u05D5\u05E1\u05E4\u05D4 \u05DC\u05DE\u05E1\u05DA \u05D4\u05D1\u05D9\u05EA". \u05D0\u05D7\u05E8 \u05DB\u05DA \u05E4\u05D5\u05EA\u05D7\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05E9\u05D7\u05E7 \u05DE\u05D4\u05E1\u05DE\u05DC, \u05DB\u05DE\u05D5 \u05D0\u05E4\u05DC\u05D9\u05E7\u05E6\u05D9\u05D4.' }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { children: '\u05D1\u05D0\u05E0\u05D3\u05E8\u05D5\u05D0\u05D9\u05D3: \u05D1\u05EA\u05E4\u05E8\u05D9\u05D8 \u05E9\u05DC Chrome (\u05E9\u05DC\u05D5\u05E9 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA) \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD "\u05D4\u05D5\u05E1\u05E4\u05D4 \u05DC\u05DE\u05E1\u05DA \u05D4\u05D1\u05D9\u05EA".' })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-ded-s", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Dedication, {}) })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-back", onClick: () => setScr("home"), children: "\u2192 \u05D7\u05D6\u05E8\u05D4" }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Rules, { open: true })
          ] })
        ] }) })
      ] });
    }
    if (g.phase === "setup" && scr === "friends") {
      const R3 = mpRef.current;
      return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { dir: "rtl", className: "rk-wrap", children: [
        intro ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-intro", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-intro-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-candle", "aria-hidden": "true", children: "\u{1F56F}\uFE0F" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Dedication, {}),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-main", onClick: () => setIntro(false), children: "\u05D4\u05DE\u05E9\u05DA" })
        ] }) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(cu, { children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-app", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("h1", { className: "rk-title", children: [
            "\u05D4\u05E9\u05D5\u05DC\u05D7\u05DF \u05E9\u05DC \u05D0\u05E1\u05EA\u05E8 ",
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("small", { children: "\u05DE\u05E9\u05D7\u05E7 \u05E2\u05DD \u05D7\u05D1\u05E8\u05D5\u05EA \u{1F46D}" })
          ] }),
          lob.step === "choose" ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-back", onClick: () => {
            setInv(false);
            setScr("home");
          }, children: "\u2192 \u05D7\u05D6\u05E8\u05D4" }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-setup", children: [
            lob.step === "choose" && inv ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-invite", children: [
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-invite-ic", "aria-hidden": "true", children: "\u{1F48C}" }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-invite-t", children: "\u05D4\u05D5\u05D6\u05DE\u05E0\u05EA \u05DC\u05E9\u05D7\u05E7!" }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("p", { className: "rk-small", children: [
                  "\u05D7\u05D3\u05E8 ",
                  /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("b", { dir: "ltr", children: lob.code })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-label", children: "\u05D0\u05D9\u05DA \u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05DC\u05DA?" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("input", { className: "rk-inp", value: lob.name, maxLength: 14, placeholder: "\u05D4\u05E9\u05DD \u05E9\u05DC\u05DA", onChange: (e2) => setLob({ ...lob, name: e2.target.value, err: "" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-label", children: "\u05D0\u05D9\u05DA \u05DC\u05E4\u05E0\u05D5\u05EA \u05D0\u05DC\u05D9\u05D9\u05DA?" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-choices", children: [
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: `rk-choice rk-wide${lob.f ? " is-on" : ""}`, onClick: () => setLob({ ...lob, f: true }), children: "\u05D1\u05DC\u05E9\u05D5\u05DF \u05E0\u05E7\u05D1\u05D4" }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: `rk-choice rk-wide${!lob.f ? " is-on" : ""}`, onClick: () => setLob({ ...lob, f: false }), children: "\u05D1\u05DC\u05E9\u05D5\u05DF \u05D6\u05DB\u05E8" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-small", children: "\u05D7\u05D6\u05E8\u05EA \u05D1\u05D0\u05DE\u05E6\u05E2 \u05DE\u05E9\u05D7\u05E7? \u05DB\u05EA\u05D1\u05D9 \u05D0\u05EA \u05D0\u05D5\u05EA\u05D5 \u05E9\u05DD \u05D5\u05EA\u05D7\u05D6\u05E8\u05D9 \u05DC\u05DE\u05E7\u05D5\u05DD \u05E9\u05DC\u05DA." }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-main", onClick: joinRoom, children: "\u05D4\u05E6\u05D8\u05E8\u05E4\u05D9 \u05DC\u05D7\u05D3\u05E8" })
            ] }) : lob.step === "choose" ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-label", children: "\u05DB\u05DE\u05D4 \u05E9\u05D7\u05E7\u05E0\u05D9\u05DD?" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-choices", children: [2, 3, 4].map((n) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: `rk-choice${lob.max === n ? " is-on" : ""}`, onClick: () => setLob({ ...lob, max: n }), children: n }, n)) }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-label", children: "\u05D0\u05D9\u05DA \u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05DC\u05DA?" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("input", { className: "rk-inp", value: lob.name, maxLength: 14, placeholder: "\u05D4\u05E9\u05DD \u05E9\u05DC\u05DA", onChange: (e2) => setLob({ ...lob, name: e2.target.value, err: "" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-label", children: "\u05D0\u05D9\u05DA \u05DC\u05E4\u05E0\u05D5\u05EA \u05D0\u05DC\u05D9\u05D9\u05DA?" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-choices", children: [
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: `rk-choice rk-wide${lob.f ? " is-on" : ""}`, onClick: () => setLob({ ...lob, f: true }), children: "\u05D1\u05DC\u05E9\u05D5\u05DF \u05E0\u05E7\u05D1\u05D4" }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: `rk-choice rk-wide${!lob.f ? " is-on" : ""}`, onClick: () => setLob({ ...lob, f: false }), children: "\u05D1\u05DC\u05E9\u05D5\u05DF \u05D6\u05DB\u05E8" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-main", onClick: openRoom, children: "\u05E4\u05EA\u05D7\u05D9 \u05D7\u05D3\u05E8 \u05D7\u05D3\u05E9" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-label", children: "\u05D0\u05D5 \u05D4\u05E6\u05D8\u05E8\u05E4\u05D9 \u05DC\u05D7\u05D3\u05E8 \u05E9\u05DC \u05D7\u05D1\u05E8\u05D4 (\u05D9\u05E9 \u05DC\u05DA \u05E7\u05D5\u05D3?)" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-small", children: "\u05D7\u05D6\u05E8\u05EA \u05D1\u05D0\u05DE\u05E6\u05E2 \u05DE\u05E9\u05D7\u05E7? \u05DB\u05EA\u05D1\u05D9 \u05D0\u05EA \u05D0\u05D5\u05EA\u05D5 \u05E9\u05DD \u05D5\u05D0\u05EA \u05D4\u05E7\u05D5\u05D3, \u05D5\u05EA\u05D7\u05D6\u05E8\u05D9 \u05DC\u05DE\u05E7\u05D5\u05DD \u05E9\u05DC\u05DA." }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("input", { className: "rk-inp", dir: "ltr", value: lob.code, maxLength: 6, placeholder: "\u05E7\u05D5\u05D3 \u05D4\u05D7\u05D3\u05E8", onChange: (e2) => setLob({ ...lob, code: e2.target.value, err: "" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-main", onClick: joinRoom, children: "\u05D4\u05E6\u05D8\u05E8\u05E4\u05D9" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-label", children: "\u{1F3E0} \u05D4\u05D7\u05D3\u05E8 \u05D4\u05E7\u05D1\u05D5\u05E2 \u05E9\u05DC \u05D4\u05DE\u05E9\u05E4\u05D7\u05D4" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-small", children: "\u05EA\u05DE\u05D9\u05D3 \u05D0\u05D5\u05EA\u05D5 \u05E7\u05D5\u05D3. \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05E9\u05E0\u05DB\u05E0\u05E1 \u05E4\u05D5\u05EA\u05D7 \u05D0\u05EA \u05D4\u05D7\u05D3\u05E8, \u05D5\u05E9\u05D0\u05E8 \u05D4\u05DE\u05E9\u05E4\u05D7\u05D4 \u05DE\u05E6\u05D8\u05E8\u05E4\u05D9\u05DD." }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-main", onClick: familyRoom, children: "\u05DB\u05E0\u05D9\u05E1\u05D4 \u05DC\u05D7\u05D3\u05E8 \u05D4\u05DE\u05E9\u05E4\u05D7\u05D4" })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-label", children: "\u05E7\u05D5\u05D3 \u05D4\u05D7\u05D3\u05E8" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-code", dir: "ltr", children: lob.code }),
              lob.host ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-share", children: [
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("a", { className: "rk-wa", href: `https://wa.me/?text=${encodeURIComponent(`\u05D1\u05D5\u05D0\u05D5 \u05E0\u05E9\u05D7\u05E7 \u05D1"\u05D4\u05E9\u05D5\u05DC\u05D7\u05DF \u05E9\u05DC \u05D0\u05E1\u05EA\u05E8"! \u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC \u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05D5\u05E0\u05DB\u05E0\u05E1\u05D9\u05DD \u05D9\u05E9\u05E8 \u05DC\u05D7\u05D3\u05E8: ${LINK}?room=${lob.code}`)}`, target: "_blank", rel: "noopener noreferrer", children: "\u05E9\u05DC\u05D9\u05D7\u05EA \u05D4\u05D6\u05DE\u05E0\u05D4 \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4" }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-copy", onClick: () => {
                  const t = `${LINK}?room=${lob.code}`;
                  let ok = false;
                  try {
                    const ta2 = document.createElement("textarea");
                    ta2.value = t;
                    ta2.style.position = "fixed";
                    ta2.style.opacity = "0";
                    document.body.appendChild(ta2);
                    ta2.select();
                    ok = document.execCommand("copy");
                    document.body.removeChild(ta2);
                  } catch (e2) {
                  }
                  try {
                    navigator.clipboard?.writeText(t);
                    ok = true;
                  } catch (e2) {
                  }
                  setCopied(ok);
                  setTimeout(() => setCopied(false), 2500);
                }, children: copied ? "\u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05D4\u05D5\u05E2\u05EA\u05E7 \u2713" : "\u05D4\u05E2\u05EA\u05E7\u05EA \u05E7\u05D9\u05E9\u05D5\u05E8" })
              ] }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-small", children: lob.host ? `\u05E9\u05DC\u05D7\u05D9 \u05D0\u05EA \u05D4\u05D4\u05D6\u05DE\u05E0\u05D4 \u05DC\u05D7\u05D1\u05E8\u05D5\u05EA \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4: \u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05E4\u05D5\u05EA\u05D7\u05EA \u05D0\u05EA \u05D4\u05DE\u05E9\u05D7\u05E7 \u05D9\u05E9\u05E8 \u05D1\u05D7\u05D3\u05E8, \u05D5\u05E8\u05E7 \u05E6\u05E8\u05D9\u05DA \u05DC\u05DB\u05EA\u05D5\u05D1 \u05E9\u05DD. \u05DE\u05D7\u05DB\u05D5\u05EA \u05E2\u05D3 ${lob.max} \u05E9\u05D7\u05E7\u05E0\u05D9\u05DD \u05D1\u05E1\u05DA \u05D4\u05DB\u05D5\u05DC.` : `\u05DE\u05D7\u05DB\u05D5\u05EA ${lob.players[0] && !lob.players[0].f ? "\u05E9\u05D4\u05DE\u05D0\u05E8\u05D7" : "\u05E9\u05D4\u05DE\u05D0\u05E8\u05D7\u05EA"} \u05EA\u05EA\u05D7\u05D9\u05DC \u05D0\u05EA \u05D4\u05DE\u05E9\u05D7\u05E7\u2026` }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-voice", children: [
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("a", { className: "rk-vbtn", href: `https://meet.jit.si/rummi-${lob.code}`, target: "_blank", rel: "noopener noreferrer", children: "\u{1F399}\uFE0F \u05E7\u05D5\u05DC \u05D5\u05D5\u05D9\u05D3\u05D0\u05D5" }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-small", children: "\u05DC\u05D7\u05E6\u05D9 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05E9\u05D9\u05D7\u05D4 (\u05D1\u05DC\u05D9 \u05D4\u05E8\u05E9\u05DE\u05D4) \u05D5\u05D0\u05D6 \u05D7\u05D6\u05E8\u05D9 \u05DC\u05DE\u05E9\u05D7\u05E7. \u05DB\u05D5\u05DC\u05DF \u05E0\u05DB\u05E0\u05E1\u05D5\u05EA \u05DC\u05D0\u05D5\u05EA\u05D4 \u05E9\u05D9\u05D7\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05E9\u05D9\u05D7\u05EA \u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4 \u05E7\u05D1\u05D5\u05E6\u05EA\u05D9\u05EA \u05D5\u05DC\u05E9\u05D7\u05E7 \u05D1\u05DE\u05E7\u05D1\u05D9\u05DC." })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("p", { className: "rk-label", children: [
                "\u05DE\u05D9 \u05D1\u05D7\u05D3\u05E8 (",
                lob.players.length,
                ")"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("ul", { className: "rk-plist", children: lob.players.map((q2, i) => /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("li", { children: [
                FACES[i % 4],
                " ",
                q2.name,
                i === 0 ? q2.f ? " (\u05DE\u05D0\u05E8\u05D7\u05EA)" : " (\u05DE\u05D0\u05E8\u05D7)" : ""
              ] }, q2.id)) }),
              lob.host ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-label", children: "\u05D7\u05D5\u05E7\u05D9\u05DD" }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-choices", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: `rk-choice rk-wide${!g.wait ? " is-on" : ""}`, onClick: () => setG({ ...g, wait: false }), children: "\u05E8\u05D2\u05D9\u05DC" }),
                  /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: `rk-choice rk-wide${g.wait ? " is-on" : ""}`, onClick: () => setG({ ...g, wait: true }), children: "\u05E2\u05DD \u05D6\u05E8\u05D9\u05E7\u05D4" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-label", children: "\u05D6\u05DE\u05DF \u05DC\u05DB\u05DC \u05EA\u05D5\u05E8" }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-choices", children: [30, 60, 90, 0].map((n) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: `rk-choice rk-wide${g.timer === n ? " is-on" : ""}`, onClick: () => setG({ ...g, timer: n }), children: n === 0 ? "\u05D1\u05DC\u05D9" : `${n}\xA0\u05E9\u05E0\u05F3` }, n)) }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-main", disabled: lob.players.length < 2, onClick: startMp, children: lob.players.length < 2 ? "\u05DE\u05D7\u05DB\u05D5\u05EA \u05DC\u05E2\u05D5\u05D3 \u05E9\u05D7\u05E7\u05E0\u05D9\u05EA\u2026" : "\u05DE\u05EA\u05D7\u05D9\u05DC\u05D5\u05EA \u{1F3B2}" })
              ] }) : null
            ] }),
            lob.err ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-bad", children: lob.err }) : null,
            lob.step === "lobby" ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-link", onClick: () => {
              leaveMp();
            }, children: "\u05D9\u05E6\u05D9\u05D0\u05D4 \u05DE\u05D4\u05D7\u05D3\u05E8" }) : null,
            R3.on && lob.step === "lobby" ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-small", children: "\u05D4\u05DE\u05E9\u05D7\u05E7 \u05E2\u05D5\u05D1\u05E8 \u05D3\u05E8\u05DA \u05E9\u05D9\u05E8\u05D5\u05EA \u05D7\u05D9\u05E0\u05DE\u05D9 \u05D1\u05D0\u05D9\u05E0\u05D8\u05E8\u05E0\u05D8. \u05D0\u05DD \u05D4\u05D5\u05D0 \u05DC\u05D0 \u05D6\u05DE\u05D9\u05DF, \u05D4\u05DE\u05E9\u05D7\u05E7 \u05E2\u05DD \u05D7\u05D1\u05E8\u05D5\u05EA \u05DC\u05D0 \u05D9\u05E2\u05D1\u05D5\u05D3 (\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DE\u05D5\u05DC \u05D1\u05D5\u05D8\u05D9\u05DD \u05DB\u05DF)." }) : null
          ] })
        ] }) })
      ] });
    }
    if (g.phase === "setup") {
      return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { dir: "rtl", className: "rk-wrap", children: [
        intro ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-intro", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-intro-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-candle", "aria-hidden": "true", children: "\u{1F56F}\uFE0F" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Dedication, {}),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-main", onClick: () => setIntro(false), children: "\u05D4\u05DE\u05E9\u05DA" })
        ] }) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(cu, { children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-app", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("h1", { className: "rk-title", children: [
            "\u05D4\u05E9\u05D5\u05DC\u05D7\u05DF \u05E9\u05DC \u05D0\u05E1\u05EA\u05E8 ",
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("small", { children: "\u05E0\u05D2\u05D3 \u05D4\u05DE\u05D7\u05E9\u05D1 \u{1F916}" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-back", onClick: () => setScr("home"), children: "\u2192 \u05D7\u05D6\u05E8\u05D4" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-setup", children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-label", children: "\u05DB\u05DE\u05D4 \u05E9\u05D7\u05E7\u05E0\u05D9\u05DD?" }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-choices", children: [2, 3, 4].map((n) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: `rk-choice${g.nBots === n - 1 ? " is-on" : ""}`, onClick: () => setG({ ...g, nBots: n - 1 }), children: n }, n)) }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-small", children: "\u05D4\u05DB\u05D5\u05DC \u05DB\u05D5\u05DC\u05DC \u05D0\u05D5\u05EA\u05DA. \u05E9\u05D0\u05E8 \u05D4\u05E9\u05D7\u05E7\u05E0\u05D9\u05DD \u05D4\u05DD \u05D1\u05D5\u05D8\u05D9\u05DD." }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-label", children: "\u05E8\u05DE\u05D4" }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-choices", children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: `rk-choice rk-wide${g.easy ? " is-on" : ""}`, onClick: () => setG({ ...g, easy: true }), children: "\u05E7\u05DC\u05D4" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: `rk-choice rk-wide${!g.easy ? " is-on" : ""}`, onClick: () => setG({ ...g, easy: false }), children: "\u05D7\u05DB\u05DE\u05D4" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-label", children: "\u05D7\u05D5\u05E7\u05D9\u05DD" }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-choices", children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: `rk-choice rk-wide${!g.wait ? " is-on" : ""}`, onClick: () => setG({ ...g, wait: false }), children: "\u05E8\u05D2\u05D9\u05DC: \u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD \u05D0\u05D1\u05E0\u05D9\u05DD \u05D1\u05DB\u05DC \u05EA\u05D5\u05E8" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: `rk-choice rk-wide${g.wait ? " is-on" : ""}`, onClick: () => setG({ ...g, wait: true }), children: "\u05E2\u05DD \u05D6\u05E8\u05D9\u05E7\u05D4" })
            ] }),
            g.wait ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-small", children: "\u05E2\u05DD \u05D6\u05E8\u05D9\u05E7\u05D4: \u05EA\u05DE\u05D9\u05D3 \u05D9\u05E9 \u05DC\u05DA 14 \u05D0\u05D1\u05E0\u05D9\u05DD. \u05D1\u05DB\u05DC \u05EA\u05D5\u05E8 \u05DC\u05D5\u05E7\u05D7\u05D9\u05DD \u05D0\u05D1\u05DF \u05DE\u05D4\u05E7\u05D5\u05E4\u05D4 \u05D0\u05D5 \u05D0\u05EA \u05D4\u05D0\u05D1\u05DF \u05E9\u05D4\u05E9\u05D7\u05E7\u05DF \u05D4\u05E7\u05D5\u05D3\u05DD \u05D6\u05E8\u05E7, \u05D5\u05D6\u05D5\u05E8\u05E7\u05D9\u05DD \u05D0\u05D1\u05DF. \u05DE\u05E0\u05E6\u05D7\u05D9\u05DD \u05DB\u05E9\u05DB\u05DC 14 \u05D4\u05D0\u05D1\u05E0\u05D9\u05DD \u05E9\u05DC\u05DA \u05DE\u05E1\u05EA\u05D3\u05E8\u05D5\u05EA \u05D1\u05E1\u05D8\u05D9\u05DD (\u05E7\u05D1\u05D5\u05E6\u05D5\u05EA \u05D5\u05E8\u05E6\u05E4\u05D9\u05DD). \u05D0\u05D9\u05DF \u05E9\u05D5\u05DC\u05D7\u05DF \u05D5\u05D0\u05D9\u05DF 30 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA." }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-label", children: "\u05D6\u05DE\u05DF \u05DC\u05DB\u05DC \u05EA\u05D5\u05E8" }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-choices", children: [30, 60, 90, 0].map((n) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: `rk-choice rk-wide${g.timer === n ? " is-on" : ""}`, onClick: () => setG({ ...g, timer: n }), children: n === 0 ? "\u05D1\u05DC\u05D9" : `${n}\xA0\u05E9\u05E0\u05F3` }, n)) }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-main", onClick: () => {
              ROSTER = BOTS;
              setG(start(g.nBots, g.easy, g.timer, g.wait));
            }, children: "\u05DE\u05EA\u05D7\u05D9\u05DC\u05D5\u05EA \u{1F3B2}" }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-main rk-friends", onClick: () => setG({ ...g, phase: "mp" }), children: "\u{1F46D} \u05DE\u05E9\u05D7\u05E7 \u05E2\u05DD \u05D7\u05D1\u05E8\u05D5\u05EA" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Rules, {}),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Jo, { children: "\u05D2\u05E8\u05E1\u05D4 \u05E8\u05D0\u05E9\u05D5\u05E0\u05D4, \u05D1\u05D5\u05E0\u05D5\u05EA \u05D0\u05D5\u05EA\u05D4 \u05D1\u05D9\u05D7\u05D3." })
        ] }) })
      ] });
    }
    let step = "";
    let stepOk = false;
    if (done) step = "";
    else if (!mine) step = "";
    else if (g.wait) step = g.drew ? winIdx.length ? '\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E6\u05D7! \u05DC\u05D7\u05E6\u05D9 "\u05E0\u05D9\u05E6\u05D7\u05EA\u05D9".' : "\u05D1\u05D7\u05E8\u05D9 \u05D0\u05D1\u05DF \u05D0\u05D7\u05EA \u05DC\u05D6\u05E8\u05D5\u05E7 (\u05D0\u05D5 \u05D2\u05E8\u05E8\u05D9 \u05D0\u05D5\u05EA\u05D4 \u05DC\u05D6\u05E8\u05D5\u05E7\u05D4)." : "\u05DE\u05E9\u05DB\u05D9 \u05D0\u05D1\u05DF \u05DE\u05D4\u05E7\u05D5\u05E4\u05D4 (+) \u05D0\u05D5 \u05E7\u05D7\u05D9 \u05D0\u05EA \u05D4\u05D6\u05E8\u05D5\u05E7\u05D4.";
    else if (g.sel.length > 0) {
      if (selInfo.ok) {
        step = `\u2713 \u05D9\u05E4\u05D4! \u05D1\u05D7\u05E8\u05EA ${g.sel.length} \u05D0\u05D1\u05E0\u05D9\u05DD, \u05D6\u05D4 ${selInfo.kind === "run" ? "\u05E8\u05E6\u05E3" : "\u05E7\u05D1\u05D5\u05E6\u05D4"} (${selInfo.points} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA). \u05E2\u05DB\u05E9\u05D9\u05D5 \u05EA\u05DC\u05D7\u05E6\u05D9 "\u05D4\u05D5\u05E8\u05D9\u05D3\u05D9 \u05DC\u05E9\u05D5\u05DC\u05D7\u05DF".`;
        stepOk = true;
      } else step = `\u05D1\u05D7\u05E8\u05EA ${g.sel.length} \u05D0\u05D1\u05E0\u05D9\u05DD. ${g.sel.length < 3 ? '\u05D0\u05E4\u05E9\u05E8 \u05DC\u05D1\u05D7\u05D5\u05E8 \u05E2\u05D5\u05D3, \u05D0\u05D5 \u05DC\u05DC\u05D7\u05D5\u05E5 "\u05D4\u05D5\u05E8\u05D9\u05D3\u05D9 \u05DC\u05E9\u05D5\u05DC\u05D7\u05DF" \u05DB\u05D3\u05D9 \u05DC\u05D4\u05D5\u05E1\u05D9\u05E3 \u05DC\u05E1\u05D8 \u05E9\u05DB\u05D1\u05E8 \u05E2\u05DC \u05D4\u05E9\u05D5\u05DC\u05D7\u05DF.' : "\u05D6\u05D4 \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05E1\u05D8. \u05E0\u05E1\u05D9 \u05D0\u05D1\u05E0\u05D9\u05DD \u05D0\u05D7\u05E8\u05D5\u05EA."}`;
    } else if (placed > 0) step = `\u05D4\u05D5\u05E8\u05D3\u05EA ${placed} \u05D0\u05D1\u05E0\u05D9\u05DD. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D5\u05E8\u05D9\u05D3 \u05E2\u05D5\u05D3, \u05D0\u05D5 \u05DC\u05DC\u05D7\u05D5\u05E5 "\u05E1\u05D9\u05D9\u05DE\u05EA\u05D9".`;
    else step = g.melded[0] ? '\u05D1\u05D7\u05E8\u05D9 \u05DE\u05D4\u05D0\u05D1\u05E0\u05D9\u05DD \u05E9\u05DC\u05DA \u05DB\u05DE\u05D4 \u05D0\u05D1\u05E0\u05D9\u05DD \u05E9\u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05D1\u05D9\u05D7\u05D3 (\u05E8\u05D0\u05D9 "\u05D0\u05D9\u05DA \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD"), \u05D0\u05D5 \u05DE\u05E9\u05DB\u05D9 \u05D0\u05D1\u05DF \u05DE\u05D4\u05E7\u05D5\u05E4\u05D4.' : '\u05D1\u05D7\u05E8\u05D9 \u05DE\u05D4\u05D0\u05D1\u05E0\u05D9\u05DD \u05E9\u05DC\u05DA \u05E1\u05D8\u05D9\u05DD \u05E9\u05E9\u05D5\u05D5\u05D9\u05DD \u05D1\u05D9\u05D7\u05D3 30 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DC\u05E4\u05D7\u05D5\u05EA (\u05E8\u05D0\u05D9 "\u05D0\u05D9\u05DA \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD"), \u05D0\u05D5 \u05DE\u05E9\u05DB\u05D9 \u05D0\u05D1\u05DF \u05DE\u05D4\u05E7\u05D5\u05E4\u05D4.';
    const land = vp.w > (vp.h || 640) * 1.15;
    const H3 = vp.h || 640;
    const rackW = vp.w - 56 - (land ? 128 : 0);
    const rn = g.hands[0].length;
    const perRow = Math.max(1, Math.ceil(rn / 2));
    let rw = Math.floor(rackW / perRow) - 4;
    rw = Math.max(22, Math.min(land ? Math.floor(H3 * 0.095) : 40, rw));
    const rackRows = Math.max(1, Math.ceil(rn / Math.max(1, Math.floor(rackW / (rw + 4)))));
    const rackH = rackRows * (rw * 1.38 + 6) + 24;
    const fixedH = land ? 40 + 34 + rackH + 24 : 52 + 62 + 44 + rackH + 78 + 24;
    const bw = fitBoard(g.board, rackW, Math.max(90, H3 - fixedH - 12));
    fitKey.current = [g.board.map((x2) => x2.length).join(","), bw, vp.w, vp.h, g.turn, land].join("|");
    fitBw.current = bw;
    const selSet = new Set(g.sel);
    const freshSet = new Set(g.fresh);
    const lastLog = g.log.length ? g.log[g.log.length - 1] : "";
    const poolBtn = placed > 0 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("button", { type: "button", className: "rk-pool is-done", disabled: !mine, onClick: endTurn, children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("b", { children: "\u2713" }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: "\u05E1\u05D9\u05D9\u05DE\u05EA\u05D9" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("button", { type: "button", className: "rk-pool", disabled: !mine || g.wait && g.drew, onClick: () => draw(), children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("b", { children: "+" }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { children: [
        "\u{1F0A0} ",
        g.pile.length
      ] })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { dir: "rtl", className: "rk-wrap is-playing", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(cu, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: `rk-app rk-play${land ? " is-land" : ""}${night ? " rk-night" : ""}${big ? " rk-big" : ""}`, ref: appRef, style: { height: H3 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-mark", children: "\u05D4\u05E9\u05D5\u05DC\u05D7\u05DF \u05E9\u05DC \u05D0\u05E1\u05EA\u05E8" }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: `rk-top${g.nBots >= 3 ? " rk-many" : ""}`, children: [
          ROSTER.slice(0, g.nBots).map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: `rk-pl${g.turn === i + 1 && !done ? " is-turn" : ""}${mpRef.current.on ? " is-tap" : ""}`, onClick: mpRef.current.on ? () => setPick(pick === i ? -1 : i) : void 0, children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-ring", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-avatar", children: b.face }) }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-plt", children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("strong", { children: b.name }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { children: [
                "\u{1F0A0} ",
                g.hands[i + 1].length,
                " \xB7 ",
                sg(g.scores[i + 1])
              ] })
            ] })
          ] }, b.name)),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: `rk-snd${sndState === "blocked" && snd ? " is-blocked" : ""}`, "aria-label": snd ? "\u05DB\u05D1\u05D9 \u05E6\u05DC\u05D9\u05DC" : "\u05D4\u05D3\u05DC\u05D9\u05E7\u05D9 \u05E6\u05DC\u05D9\u05DC", onClick: () => {
            if (sndState === "blocked" || !snd) {
              setSnd(true);
              setOn(true);
              test();
            } else {
              setSnd(false);
            }
          }, children: sndState === "blocked" && snd ? "\u{1F507} \u05D4\u05E7\u05E9\u05D9 \u05DC\u05E7\u05D5\u05DC" : snd ? "\u{1F50A}" : "\u{1F507}" }),
          mpRef.current.on && !done ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("button", { type: "button", className: "rk-chatbtn", "aria-label": "\u05E6\u05F3\u05D0\u05D8", onClick: () => {
            chatOpenRef.current = true;
            setChatOpen(true);
            setUnread(0);
          }, children: [
            "\u{1F4AC}",
            unread > 0 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("i", { children: unread }) : null
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-exit rk-gear", "aria-label": "\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA", onClick: () => setSetOpen(true), children: "\u2699" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-exit", "aria-label": "\u05D9\u05E6\u05D9\u05D0\u05D4 \u05DC\u05EA\u05E4\u05E8\u05D9\u05D8", onClick: () => setExitAsk(true), children: "\u2715" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-pl rk-meinfo", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-plt", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("strong", { children: [
            "\u05D0\u05EA \xB7 ",
            sg(g.scores[0])
          ] }) }) })
        ] }),
        done ? null : /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: `rk-turn${mine ? " is-mine" : " is-bot"}`, role: "status", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-turn-t", children: mine ? "\u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC\u05DA!" : `\u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC ${ROSTER[g.turn - 1].name}\u2026` }),
          left >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: `rk-clock${left <= 10 ? " is-low" : ""}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { children: [
              "\u23F1 ",
              left
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-bar", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-barin", style: { width: `${Math.min(100, left / g.timer * 100)}%` } }) })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-turn-s", children: [
            mine ? g.msg ? "" : step : lastLog || (mpRef.current.on ? "\u05DE\u05D7\u05DB\u05D5\u05EA \u05DC\u05E9\u05D7\u05E7\u05E0\u05D9\u05EA\u2026" : "\u05E8\u05D2\u05E2, \u05D4\u05D9\u05D0 \u05D7\u05D5\u05E9\u05D1\u05EA\u2026"),
            mine && g.msg ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: g.bad ? "rk-bad" : "", children: g.msg }) : null
          ] })
        ] }),
        !done && !mine && mpRef.current.on && Date.now() - waitSince.current > ((g.timer > 0 ? g.timer : 60) + 25) * 1e3 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-skip", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { children: [
            ROSTER[g.turn - 1].name,
            " \u05DC\u05D0 \u05D6\u05D6\u05D4 \u05DB\u05D1\u05E8 \u05D6\u05DE\u05DF."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-chip", onClick: skipOther, children: "\u05D3\u05DC\u05D2\u05D9 \u05E2\u05DC \u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC\u05D4" })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-board", ref: boardRef, style: { ["--tw"]: bw - (shr.k === fitKey.current ? shr.v : 0) + "px" }, children: [
          g.wait ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-dpile", children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-dlabel", children: "\u05D4\u05D6\u05E8\u05D5\u05E7\u05D4" }),
            g.discard.length ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(TileView, { t: g.discard[g.discard.length - 1], style: { ["--tw"]: "54px" }, onClick: takeDiscard }) : /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-dempty", children: "\u05D0\u05D9\u05DF" }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-dsub", children: mine && !g.drew && g.discard.length ? "\u05D4\u05E7\u05D9\u05E9\u05D9 \u05E2\u05DC \u05D4\u05D0\u05D1\u05DF \u05DB\u05D3\u05D9 \u05DC\u05E7\u05D7\u05EA \u05D0\u05D5\u05EA\u05D4, \u05D0\u05D5 \u05DE\u05E9\u05DB\u05D9 \u05DE\u05D4\u05E7\u05D5\u05E4\u05D4" : mine && g.drew ? '\u05D2\u05E8\u05E8\u05D9 \u05D0\u05D1\u05DF \u05DC\u05DB\u05D0\u05DF, \u05D0\u05D5 \u05DC\u05D7\u05E6\u05D9 "\u05D6\u05E8\u05E7\u05D9"' : `\u05D1\u05E7\u05D5\u05E4\u05D4 ${g.pile.length} \u05D0\u05D1\u05E0\u05D9\u05DD` }),
            g.discard.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-dprev", children: g.discard.slice(-6, -1).reverse().map((t) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(TileView, { t, style: { ["--tw"]: "24px" } }, t.id)) }) : null
          ] }) : null,
          !g.wait && g.board.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("p", { className: "rk-hint", children: [
            "\u05D4\u05E9\u05D5\u05DC\u05D7\u05DF \u05E8\u05D9\u05E7. \u05DB\u05D0\u05DF \u05D9\u05D5\u05E4\u05D9\u05E2\u05D5 \u05D4\u05E1\u05D8\u05D9\u05DD.",
            !g.wait && !g.melded[0] && mine ? ` \u05D4\u05D5\u05E8\u05D3\u05D4 \u05E8\u05D0\u05E9\u05D5\u05E0\u05D4: ${openPts} \u05DE\u05EA\u05D5\u05DA 30` : ""
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-sets", style: g.wait ? { display: "none" } : void 0, children: g.board.map((set2, i) => {
            const info = sets[i];
            return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { "data-sidx": i, className: `rk-set${info.ok ? "" : " is-bad"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "rk-cap", children: info.ok ? `${info.kind === "run" ? "\u05E8\u05E6\u05E3" : "\u05E7\u05D1\u05D5\u05E6\u05D4"} \xB7 ${info.points}` : "\u05E6\u05E8\u05D9\u05DA \u05DC\u05E4\u05D7\u05D5\u05EA 3" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-row", children: info.order.map((p) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(TileView, { t: p.t, val: info.ok ? p.v : void 0, sel: selSet.has(p.t.id), fresh: freshSet.has(p.t.id), onClick: () => toggle(p.t, true), onDown: (e2) => startDrag(e2, p.t, "board") }, p.t.id)) })
            ] }, set2.map((t) => t.id).join("-"));
          }) })
        ] }),
        ghost ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-ghost", style: { left: ghost.x, top: ghost.y }, children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(TileView, { t: ghost.t, style: { ["--tw"]: ghost.w + "px" } }) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-act", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-big rk-down", disabled: !mine || (g.wait ? !(g.drew && g.sel.length === 1) : g.sel.length === 0), onClick: () => g.wait ? discardSel() : putDown(), children: g.wait ? "\u{1F5D1} \u05D6\u05E8\u05E7\u05D9" : `\u2B07 \u05D4\u05D5\u05E8\u05D9\u05D3\u05D9 \u05DC\u05E9\u05D5\u05DC\u05D7\u05DF${g.sel.length ? ` (${g.sel.length})` : ""}` }),
          g.wait && mine && g.drew && winIdx.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-chip rk-winb", onClick: winNow, children: "\u{1F3C6} \u05E0\u05D9\u05E6\u05D7\u05EA\u05D9" }) : null,
          !g.wait && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-chip", disabled: !mine || placed <= 0 && g.board.length === g.snap.board.length, onClick: reset, children: "\u21BA \u05D1\u05D8\u05DC\u05D9" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-chip", disabled: !mine, onClick: hint, children: "\u{1F4A1} \u05E8\u05DE\u05D6" }),
          g.sel.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-chip", onClick: () => setG({ ...g, sel: [] }), children: "\u2715" }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: `rk-rackbox${mine ? " is-turn" : ""}`, children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-rack rk-row", style: { ["--tw"]: rw + "px" }, children: g.hands[0].map((t) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(TileView, { t, sel: selSet.has(t.id), fresh: freshSet.has(t.id), onClick: () => toggle(t, false), onDown: (e2) => startDrag(e2, t, "rack") }, t.id)) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-side", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-sortb", onClick: () => setG({ ...g, hands: g.hands.map((h2, i) => i === 0 ? sortHand(h2, "color") : h2) }), children: "789" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-sortb", onClick: () => setG({ ...g, hands: g.hands.map((h2, i) => i === 0 ? sortHand(h2, "num") : h2) }), children: "777" }),
          mine && !g.wait && !g.melded[0] && g.board.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-first2", children: [
            "\u05D4\u05D5\u05E8\u05D3\u05D4 \u05E8\u05D0\u05E9\u05D5\u05E0\u05D4: ",
            openPts,
            " \u05DE\u05EA\u05D5\u05DA 30"
          ] }) : null,
          poolBtn
        ] }),
        tut >= 0 && !exitAsk && !setOpen ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-exitov", role: "dialog", dir: "rtl", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-exitbox", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("strong", { children: [
            "\u05D0\u05D9\u05DA \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD (",
            tut + 1,
            " \u05DE\u05EA\u05D5\u05DA 4)"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { children: ["\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05D0\u05D1\u05E0\u05D9\u05DD: \u05DE\u05E7\u05D9\u05E9\u05D9\u05DD \u05E2\u05DC \u05D0\u05D1\u05DF \u05DE\u05D4\u05D0\u05D1\u05E0\u05D9\u05DD \u05E9\u05DC\u05DA \u05D5\u05EA\u05D5\u05E4\u05D9\u05E2 \u05E2\u05DC\u05D9\u05D4 \u2713. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D1\u05D7\u05D5\u05E8 \u05DB\u05DE\u05D4 \u05D0\u05D1\u05E0\u05D9\u05DD.", "\u05D4\u05D4\u05D5\u05E8\u05D3\u05D4 \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4 \u05E6\u05E8\u05D9\u05DB\u05D4 \u05DC\u05D4\u05D9\u05D5\u05EA \u05E1\u05D8\u05D9\u05DD \u05E9\u05E9\u05D5\u05D5\u05D9\u05DD \u05D1\u05D9\u05D7\u05D3 30 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DC\u05E4\u05D7\u05D5\u05EA. \u05E1\u05D8 \u05D4\u05D5\u05D0 \u05E7\u05D1\u05D5\u05E6\u05D4 (\u05D0\u05D5\u05EA\u05D5 \u05DE\u05E1\u05E4\u05E8 \u05D1\u05E6\u05D1\u05E2\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD) \u05D0\u05D5 \u05E8\u05E6\u05E3 (\u05D0\u05D5\u05EA\u05D5 \u05E6\u05D1\u05E2, \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D1\u05E8\u05E6\u05E3).", '\u05D0\u05D7\u05E8\u05D9 \u05E9\u05D1\u05D7\u05E8\u05EA\u05DD \u05D0\u05D1\u05E0\u05D9\u05DD, \u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC "\u05D4\u05D5\u05E8\u05D9\u05D3\u05D9 \u05DC\u05E9\u05D5\u05DC\u05D7\u05DF" \u05D5\u05D4\u05DF \u05E2\u05D5\u05D1\u05E8\u05D5\u05EA \u05DC\u05E9\u05D5\u05DC\u05D7\u05DF.', "\u05D0\u05D9\u05DF \u05DE\u05D4 \u05DC\u05D4\u05D5\u05E8\u05D9\u05D3? \u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D4\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D4\u05DB\u05EA\u05D5\u05DD \u05E2\u05DD \u05D4-+ \u05D5\u05DE\u05D5\u05E9\u05DB\u05D9\u05DD \u05D0\u05D1\u05DF, \u05D5\u05D4\u05EA\u05D5\u05E8 \u05E2\u05D5\u05D1\u05E8. \u05DB\u05E9\u05D4\u05D6\u05DE\u05DF \u05E0\u05D2\u05DE\u05E8, \u05D4\u05EA\u05D5\u05E8 \u05E2\u05D5\u05D1\u05E8 \u05D2\u05DD \u05DB\u05DF."][tut] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-main", onClick: () => setTut(tut + 1 >= 4 ? -1 : tut + 1), children: tut + 1 >= 4 ? "\u05D9\u05D0\u05DC\u05DC\u05D4, \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD!" : "\u05D4\u05D1\u05D0" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-link", onClick: () => setTut(-1), children: "\u05D3\u05DC\u05D2\u05D9 \u05E2\u05DC \u05D4\u05D4\u05D3\u05E8\u05DB\u05D4" })
        ] }) }) : null,
        setOpen ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-exitov", role: "dialog", dir: "rtl", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-exitbox", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("strong", { children: "\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("button", { type: "button", className: `rk-choice rk-wide${night ? " is-on" : ""}`, onClick: () => setNight(!night), children: [
            "\u{1F319} \u05DE\u05E6\u05D1 \u05DC\u05D9\u05DC\u05D4 ",
            night ? "(\u05E4\u05D5\u05E2\u05DC)" : ""
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("button", { type: "button", className: `rk-choice rk-wide${big ? " is-on" : ""}`, onClick: () => setBig(!big), children: [
            "\u{1F50D} \u05D0\u05D1\u05E0\u05D9\u05DD \u05D2\u05D3\u05D5\u05DC\u05D5\u05EA \u05D1\u05DE\u05D9\u05D5\u05D7\u05D3 ",
            big ? "(\u05E4\u05D5\u05E2\u05DC)" : ""
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("button", { type: "button", className: `rk-choice rk-wide${music ? " is-on" : ""}`, onClick: () => setMus(!music), children: [
            "\u{1F3B5} \u05DE\u05D5\u05D6\u05D9\u05E7\u05EA \u05E8\u05E7\u05E2 \u05E9\u05E7\u05D8\u05D4 ",
            music ? "(\u05E4\u05D5\u05E2\u05DC\u05EA)" : ""
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { children: "\u05D4\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05E0\u05E9\u05D0\u05E8\u05D5\u05EA \u05E2\u05D3 \u05E9\u05E1\u05D5\u05D2\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05E9\u05D7\u05E7." }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-main", onClick: () => setSetOpen(false), children: "\u05E1\u05D2\u05D9\u05E8\u05D4" })
        ] }) }) : null,
        exitAsk ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-exitov", role: "dialog", dir: "rtl", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-exitbox", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("strong", { children: "\u05DC\u05E6\u05D0\u05EA \u05DE\u05D4\u05DE\u05E9\u05D7\u05E7?" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { children: mpRef.current.on ? "\u05D4\u05DE\u05E9\u05D7\u05E7 \u05D9\u05DE\u05E9\u05D9\u05DA \u05D1\u05DC\u05E2\u05D3\u05D9\u05D9\u05DA, \u05D5\u05D1\u05D5\u05D8 \u05D9\u05E9\u05D7\u05E7 \u05D1\u05DE\u05E7\u05D5\u05DE\u05DA. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D7\u05D6\u05D5\u05E8: \u05E4\u05D5\u05EA\u05D7\u05D9\u05DD \u05E9\u05D5\u05D1 \u05D0\u05EA \u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05E9\u05DC \u05D4\u05D7\u05D3\u05E8 \u05D5\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D0\u05D5\u05EA\u05D5 \u05E9\u05DD." : "\u05D4\u05DE\u05E9\u05D7\u05E7 \u05D4\u05E0\u05D5\u05DB\u05D7\u05D9 \u05D9\u05D0\u05D1\u05D3." }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-main", onClick: () => {
            setExitAsk(false);
            leaveMp();
            setScr("home");
            setG({ ...empty, nBots: g.nBots, easy: g.easy, timer: g.timer });
          }, children: "\u05DB\u05DF, \u05DC\u05E6\u05D0\u05EA \u05DC\u05EA\u05E4\u05E8\u05D9\u05D8" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-choice rk-wide", onClick: () => setExitAsk(false), children: "\u05DC\u05D4\u05D9\u05E9\u05D0\u05E8 \u05D1\u05DE\u05E9\u05D7\u05E7" })
        ] }) }) : null,
        pick >= 0 && mpRef.current.on && !done ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-pick", dir: "rtl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { children: [
            "\u05E9\u05DC\u05D7\u05D9 \u05DC",
            ROSTER[pick]?.name,
            ":"
          ] }),
          ["\u{1F44F}", "\u{1F602}", "\u{1F62E}", "\u2764\uFE0F", "\u{1F44D}", "\u{1F389}"].map((e2) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", onClick: () => sendDirect(pick, e2), children: e2 }, e2)),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-x", "aria-label": "\u05E1\u05D2\u05E8\u05D9", onClick: () => setPick(-1), children: "\u2715" })
        ] }) : null,
        pop ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-pop", role: "status", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { children: pop.e }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: pop.n })
        ] }, pop.k) : null,
        flash && mine && mpRef.current.on && !done ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-flash", role: "status", children: "\u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC\u05DA!" }) : null,
        toast && !chatOpen ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-toast", role: "status", children: toast.t }) : null,
        chatOpen ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-chat", dir: "rtl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-chath", children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("strong", { children: "\u05E6\u05F3\u05D0\u05D8" }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", "aria-label": "\u05E1\u05D2\u05E8\u05D9", onClick: () => {
              chatOpenRef.current = false;
              setChatOpen(false);
              setUnread(0);
            }, children: "\u2715" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-chatl", ref: (el2) => {
            if (el2) el2.scrollTop = el2.scrollHeight;
          }, children: chat.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-chate", children: "\u05E2\u05D5\u05D3 \u05D0\u05D9\u05DF \u05D4\u05D5\u05D3\u05E2\u05D5\u05EA. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05DB\u05EA\u05D5\u05D1 \u05DE\u05E9\u05D4\u05D5 \u05D0\u05D5 \u05DC\u05DC\u05D7\u05D5\u05E5 \u05E2\u05DC \u05D0\u05D9\u05DE\u05D5\u05D2\u05F3\u05D9." }) : chat.map((m) => /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: `rk-cm${m.mine ? " is-me" : ""}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("b", { children: m.mine ? "\u05D0\u05EA" : m.n }),
            m.to ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("em", { children: [
              " \u2190 ",
              m.toMe ? "\u05D0\u05DC\u05D9\u05D9\u05DA" : m.to
            ] }) : null,
            " ",
            m.x
          ] }, m.k)) }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-voice rk-voice-c", children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("a", { className: "rk-vbtn", href: `https://meet.jit.si/rummi-${lob.code}`, target: "_blank", rel: "noopener noreferrer", children: "\u{1F399}\uFE0F \u05E7\u05D5\u05DC \u05D5\u05D5\u05D9\u05D3\u05D0\u05D5" }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-small", children: "\u05DC\u05D7\u05E6\u05D9 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05E9\u05D9\u05D7\u05D4 (\u05D1\u05DC\u05D9 \u05D4\u05E8\u05E9\u05DE\u05D4) \u05D5\u05D0\u05D6 \u05D7\u05D6\u05E8\u05D9 \u05DC\u05DE\u05E9\u05D7\u05E7. \u05DB\u05D5\u05DC\u05DF \u05E0\u05DB\u05E0\u05E1\u05D5\u05EA \u05DC\u05D0\u05D5\u05EA\u05D4 \u05E9\u05D9\u05D7\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05E9\u05D9\u05D7\u05EA \u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4 \u05E7\u05D1\u05D5\u05E6\u05EA\u05D9\u05EA \u05D5\u05DC\u05E9\u05D7\u05E7 \u05D1\u05DE\u05E7\u05D1\u05D9\u05DC." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-chatq", children: ["\u{1F44F}", "\u{1F602}", "\u{1F62E}", "\u2764\uFE0F"].map((e2) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", onClick: () => sendChat(e2, true), children: e2 }, e2)) }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-chatf", children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("input", { value: chatTxt, maxLength: 120, placeholder: "\u05DB\u05EA\u05D1\u05D9 \u05D4\u05D5\u05D3\u05E2\u05D4\u2026", onChange: (ev) => setChatTxt(ev.target.value), onKeyDown: (ev) => {
              if (ev.key === "Enter") {
                sendChat(chatTxt, false);
                setChatTxt("");
              }
            } }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", onClick: () => {
              sendChat(chatTxt, false);
              setChatTxt("");
            }, children: "\u05E9\u05DC\u05D7\u05D9" })
          ] })
        ] }) : null,
        jokerShow ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-joker", onClick: () => setJokerShow(0), role: "status", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-jt", children: "\u263A" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-jl", children: "\u05D2\u05F3\u05D5\u05E7\u05E8! \u{1F921}" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-js", children: "\u05E7\u05D9\u05D1\u05DC\u05EA \u05D2\u05F3\u05D5\u05E7\u05E8, \u05E9\u05D5\u05D5\u05D4 \u05DB\u05DC \u05D0\u05D1\u05DF" })
        ] }) : null,
        done ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "rk-ov", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Over, { g, fam: mpRef.current.on ? Object.values(tbl) : void 0, onNext: () => {
          if (mpRef.current.on) {
            const ng = start(g.nBots, false, g.timer, g.wait, g.games >= g.hands.length ? void 0 : g);
            lastKey.current = `${ng.games}|${ng.moveNo}|${ng.over}`;
            setG(ng);
            publishState(ng);
          } else setG(start(g.nBots, g.easy, g.timer, g.wait, g.games >= g.hands.length ? void 0 : g));
        }, onSetup: () => {
          leaveMp();
          setScr("home");
          setG({ ...empty, nBots: g.nBots, easy: g.easy, timer: g.timer });
        }, guest: mpRef.current.on && !mpRef.current.isHost }) }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-below", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Rules, {}),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Jo, { children: "\u05D4\u05E6\u05D1\u05E2\u05D9\u05DD \u05D2\u05DD \u05DE\u05E1\u05D5\u05DE\u05E0\u05D9\u05DD \u05D1\u05E6\u05D5\u05E8\u05D4: \u25CF \u05D0\u05D3\u05D5\u05DD, \u25B2 \u05DB\u05D7\u05D5\u05DC, \u25A0 \u05E9\u05D7\u05D5\u05E8, \u25C6 \u05DB\u05EA\u05D5\u05DD." })
      ] })
    ] }) });
  }
  function Dedication() {
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-ded", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-ded-h", children: "\u05DE\u05E9\u05D7\u05E7 \u05D6\u05D4 \u05DE\u05D5\u05E7\u05D3\u05E9 \u05DC\u05D0\u05E1\u05EA\u05E8 \u05D6\u05DC \u05D1\u05EA \u05E8\u05D7\u05DC \u05D6\u05DC" }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("p", { children: [
        "\u05D0\u05DE\u05D9 \u05D4\u05D9\u05E7\u05E8\u05D4 \u05DE\u05D0\u05D5\u05D3 \u05D0\u05D4\u05D1\u05D4 \u05DC\u05E9\u05D7\u05E7 \u05D0\u05EA \u05D4\u05DE\u05E9\u05D7\u05E7 \u05D4\u05D6\u05D4.",
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("br", {}),
        "\u05D1\u05DE\u05D4\u05DC\u05DA \u05D4\u05D9\u05D5\u05DD \u05D4\u05D9\u05D9\u05EA\u05D4 \u05DE\u05E9\u05D7\u05E7\u05EA \u05D1\u05DE\u05E9\u05D7\u05E7 \u05D1\u05D8\u05DC\u05E4\u05D5\u05DF,",
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("br", {}),
        "\u05D5\u05D0\u05E0\u05D9 \u05D5\u05D4\u05D9\u05D0 \u05D4\u05D9\u05D9\u05E0\u05D5 \u05DE\u05E9\u05D7\u05E7\u05D5\u05EA \u05D9\u05D7\u05D3 \u05DB\u05DE\u05E2\u05D8 \u05DB\u05DC \u05E2\u05E8\u05D1.",
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("br", {}),
        "\u05E9\u05E2\u05D5\u05EA \u05E9\u05DC \u05DE\u05E9\u05D7\u05E7 \u05D1\u05D9\u05D7\u05D3. \u05D6\u05D4 \u05D4\u05D9\u05D4 \u05D4\u05DE\u05E9\u05D7\u05E7 \u05D4\u05D0\u05D4\u05D5\u05D1 \u05E2\u05DC\u05D9\u05D4."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("p", { children: [
        "\u05D1\u05E0\u05D9\u05EA\u05D9 \u05D0\u05EA \u05D4\u05DE\u05E9\u05D7\u05E7 \u05D4\u05D6\u05D4 \u05DB\u05D3\u05D9 \u05E9\u05E0\u05DE\u05E9\u05D9\u05DA \u05DC\u05E9\u05D7\u05E7 \u05D9\u05D7\u05D3, \u05D2\u05DD \u05D0\u05DD \u05D1\u05D3\u05E8\u05DA \u05D0\u05D7\u05E8\u05EA.",
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("br", {}),
        "\u05D0\u05DE\u05D0, \u05D4\u05DB\u05D5\u05DC \u05D1\u05E9\u05D1\u05D9\u05DC\u05DA. \u05DE\u05D7\u05DB\u05D4 \u05DC\u05DA \u05EA\u05DE\u05D9\u05D3 \u05DC\u05D9\u05D3 \u05D4\u05E9\u05D5\u05DC\u05D7\u05DF \u{1F499}"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("p", { children: [
        "\u05EA\u05D4\u05E0\u05D5 \u05DB\u05DE\u05D5 \u05E9\u05D0\u05E0\u05D7\u05E0\u05D5 \u05E0\u05D4\u05E0\u05D5 \u05DC\u05E9\u05D7\u05E7.",
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("br", {}),
        "\u05EA\u05E9\u05D7\u05E7\u05D5 \u05D1\u05D9\u05D7\u05D3."
      ] })
    ] });
  }
  function Fireworks() {
    const ref = (0, import_react30.useRef)(null);
    (0, import_react30.useEffect)(() => {
      const cv = ref.current;
      if (!cv) return;
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const fit = () => {
        cv.width = cv.clientWidth * dpr;
        cv.height = cv.clientHeight * dpr;
      };
      fit();
      const cols = ["#ffd34d", "#ff6b6b", "#6bd6ff", "#7dff9a", "#ff9bf5", "#ffffff", "#ff9d3d"];
      let ps2 = [];
      const burst = () => {
        const W3 = cv.width, H3 = cv.height, x2 = W3 * (0.15 + Math.random() * 0.7), y = H3 * (0.12 + Math.random() * 0.4), c = cols[Math.floor(Math.random() * cols.length)];
        const c2 = cols[Math.floor(Math.random() * cols.length)];
        for (let i = 0; i < 70; i++) {
          const a = Math.random() * 6.283, v = (1.6 + Math.random() * 4) * dpr;
          ps2.push({ x: x2, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, c: i % 3 ? c : c2 });
        }
      };
      let raf = 0, last = 0, next = 0, start2 = performance.now();
      const tick = (now) => {
        const dt3 = Math.min(0.05, (now - last) / 1e3 || 0.016);
        last = now;
        const el2 = now - start2;
        if (now > next && el2 < 6500) {
          burst();
          next = now + 450 + Math.random() * 500;
        }
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = "rgba(0,0,0,0.22)";
        ctx.fillRect(0, 0, cv.width, cv.height);
        ctx.globalCompositeOperation = "lighter";
        ps2 = ps2.filter((p) => p.l > 0.02);
        for (const p of ps2) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.04 * dpr;
          p.vx *= 0.985;
          p.l -= dt3 * 0.7;
          ctx.globalAlpha = Math.max(0, p.l);
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.2 * dpr, 0, 6.283);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        if (el2 < 9e3) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("canvas", { ref, className: "rk-fw", "aria-hidden": "true" });
  }
  function Over({ g, fam, onNext, onSetup, guest }) {
    const names = ["\u05D0\u05EA", ...ROSTER.slice(0, g.nBots).map((b) => b.name)];
    const w2 = g.over;
    const total = g.hands.length;
    const finished = g.games >= total;
    let champ = 0;
    g.wins.forEach((x2, i) => {
      if (x2 > g.wins[champ] || x2 === g.wins[champ] && g.scores[i] > g.scores[champ]) champ = i;
    });
    const title = w2 === 0 ? "\u05E0\u05D9\u05E6\u05D7\u05EA! \u{1F389}" : `${names[w2]} \u05E0\u05D9\u05E6\u05D7${ROSTER[w2 - 1].f ? "\u05D4" : ""} \u{1F642}`;
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-over", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Fireworks, {}),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("h3", { className: "rk-win-title", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { children: g.stalemate ? "\u05D4\u05E7\u05D5\u05E4\u05D4 \u05E0\u05D2\u05DE\u05E8\u05D4 \u05D5\u05D0\u05E3 \u05D0\u05D7\u05D3 \u05DC\u05D0 \u05D9\u05DB\u05D5\u05DC \u05DC\u05D4\u05DE\u05E9\u05D9\u05DA. \u05DE\u05E0\u05E6\u05D7 \u05DE\u05D9 \u05E9\u05E0\u05E9\u05D0\u05E8\u05D5 \u05DC\u05D5 \u05D4\u05DB\u05D9 \u05E4\u05D7\u05D5\u05EA \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA." : `${names[w2]} ${w2 === 0 ? "\u05E1\u05D9\u05D9\u05DE\u05EA" : ROSTER[w2 - 1].f ? "\u05E1\u05D9\u05D9\u05DE\u05D4" : "\u05E1\u05D9\u05D9\u05DD"} \u05D0\u05EA \u05DB\u05DC \u05D4\u05D0\u05D1\u05E0\u05D9\u05DD!` }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("table", { className: "rk-score", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("th", {}),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("th", { children: "\u05E0\u05E9\u05D0\u05E8\u05D5" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("th", { children: "\u05D4\u05DE\u05E9\u05D7\u05E7" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("th", { children: "\u05E1\u05D4\u05F4\u05DB" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("th", { children: "\u{1F3C6}" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("tbody", { children: names.map((n, i) => /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("tr", { className: i === w2 ? "is-w" : "", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("td", { children: n }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("td", { children: g.wait && i === w2 && !g.stalemate ? 0 : g.wait ? leftPts(g.hands[i]) : handPoints(g.hands[i]) }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("td", { children: sg(g.delta[i]) }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("td", { children: sg(g.scores[i]) }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("td", { children: g.wins[i] })
        ] }, n)) })
      ] }),
      fam && fam.length > 1 ? (() => {
        const rows = [...fam].sort((a, b) => b.w - a.w || b.pts - a.pts);
        return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rk-fam", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("h4", { children: "\u{1F3C6} \u05D8\u05D1\u05DC\u05EA \u05D4\u05DE\u05E9\u05E4\u05D7\u05D4" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("table", { className: "rk-score", children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("th", {}),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("th", { children: "\u05E0\u05D9\u05E6\u05D7\u05D5\u05E0\u05D5\u05EA" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("th", { children: "\u05DE\u05E9\u05D7\u05E7\u05D9\u05DD" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("th", { children: "\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("th", { children: "\u05E8\u05E6\u05E3 \u{1F525}" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("tbody", { children: rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("tr", { className: i === 0 ? "is-w" : "", children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("td", { children: [
                i === 0 ? "\u{1F451} " : "",
                r.n
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("td", { children: r.w }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("td", { children: r.p }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("td", { children: sg(r.pts) }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("td", { children: [
                r.st > 1 ? r.st : "-",
                r.best > 1 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("small", { children: [
                  " (\u05E9\u05D9\u05D0 ",
                  r.best,
                  ")"
                ] }) : null
              ] })
            ] }, r.n)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("p", { className: "rk-small", children: [
            "\u05D1\u05E8\u05D0\u05E9 \u05D4\u05D8\u05D1\u05DC\u05D4: ",
            rows[0].n,
            ". \u05D4\u05D8\u05D1\u05DC\u05D4 \u05E0\u05E9\u05DE\u05E8\u05EA \u05DB\u05DC \u05E2\u05D5\u05D3 \u05D4\u05D7\u05D3\u05E8 \u05E4\u05EA\u05D5\u05D7."
          ] })
        ] });
      })() : null,
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("p", { className: "rk-small", children: [
        "\u05DE\u05E9\u05D7\u05E7 ",
        g.games,
        " \u05DE\u05EA\u05D5\u05DA ",
        total,
        " \u05D1\u05E1\u05D9\u05D1\u05D5\u05D1"
      ] }),
      finished ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("p", { className: "rk-champ", children: [
        "\u05E1\u05D9\u05D5\u05DD \u05D4\u05E1\u05D9\u05D1\u05D5\u05D1: ",
        champ === 0 ? "\u05D0\u05EA \u05D4\u05DE\u05E0\u05E6\u05D7\u05EA! \u{1F3C6}" : `${names[champ]} \u05D4\u05DE\u05E0\u05E6\u05D7${ROSTER[champ - 1].f ? "\u05EA" : ""} \u{1F3C6}`
      ] }) : null,
      guest ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "rk-small", children: "\u05DE\u05D7\u05DB\u05D5\u05EA \u05E9\u05D9\u05EA\u05D7\u05D9\u05DC \u05DE\u05E9\u05D7\u05E7 \u05D7\u05D3\u05E9\u2026" }) : /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-main", onClick: onNext, children: finished ? "\u05E1\u05D9\u05D1\u05D5\u05D1 \u05D7\u05D3\u05E9" : "\u05D4\u05DE\u05E9\u05D7\u05E7 \u05D4\u05D1\u05D0" }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "rk-link", onClick: onSetup, children: "\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA" })
    ] });
  }
  function Rules({ open }) {
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("details", { className: "rk-rules", open, children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("summary", { children: "\u05D0\u05D9\u05DA \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD" }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("ul", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("li", { children: "\u05D4\u05DE\u05D8\u05E8\u05D4: \u05DC\u05D4\u05D9\u05E4\u05D8\u05E8 \u05DE\u05DB\u05DC \u05D4\u05D0\u05D1\u05E0\u05D9\u05DD \u05E9\u05DC\u05DA \u05E8\u05D0\u05E9\u05D5\u05E0\u05D4." }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("li", { children: "\u05E7\u05D1\u05D5\u05E6\u05D4: \u05D0\u05D5\u05EA\u05D5 \u05DE\u05E1\u05E4\u05E8 \u05D1\u05E6\u05D1\u05E2\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD, 3 \u05D0\u05D5 4 \u05D0\u05D1\u05E0\u05D9\u05DD. \u05DC\u05DE\u05E9\u05DC 7 \u05D0\u05D3\u05D5\u05DD, 7 \u05DB\u05D7\u05D5\u05DC, 7 \u05E9\u05D7\u05D5\u05E8." }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("li", { children: "\u05E8\u05E6\u05E3: \u05D0\u05D5\u05EA\u05D5 \u05E6\u05D1\u05E2 \u05D5\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D1\u05E8\u05E6\u05E3, \u05DC\u05E4\u05D7\u05D5\u05EA 3 \u05D0\u05D1\u05E0\u05D9\u05DD. \u05DC\u05DE\u05E9\u05DC 4, 5, 6 \u05DB\u05D7\u05D5\u05DC\u05D9\u05DD. \u05D4-1 \u05EA\u05DE\u05D9\u05D3 \u05D1\u05D4\u05EA\u05D7\u05DC\u05D4, \u05D4\u05D5\u05D0 \u05DC\u05D0 \u05D1\u05D0 \u05D0\u05D7\u05E8\u05D9 13." }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("li", { children: '\u05D0\u05D9\u05DA \u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD: \u05DE\u05E7\u05D9\u05E9\u05D9\u05DD \u05E2\u05DC \u05D4\u05D0\u05D1\u05E0\u05D9\u05DD (\u05D9\u05D5\u05E4\u05D9\u05E2 \u2713) \u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD "\u05D4\u05D5\u05E8\u05D9\u05D3\u05D9 \u05DC\u05E9\u05D5\u05DC\u05D7\u05DF".' }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("li", { children: "\u05D4\u05D5\u05E8\u05D3\u05D4 \u05E8\u05D0\u05E9\u05D5\u05E0\u05D4: \u05E6\u05E8\u05D9\u05DA \u05E1\u05D8\u05D9\u05DD \u05E9\u05E9\u05D5\u05D5\u05D9\u05DD \u05D1\u05D9\u05D7\u05D3 30 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DC\u05E4\u05D7\u05D5\u05EA, \u05E8\u05E7 \u05DE\u05D4\u05D0\u05D1\u05E0\u05D9\u05DD \u05E9\u05DC\u05DA. \u05D0\u05D6 \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05D0\u05D1\u05E0\u05D9\u05DD \u05E9\u05E2\u05DC \u05D4\u05E9\u05D5\u05DC\u05D7\u05DF." }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("li", { children: '\u05D0\u05D7\u05E8\u05D9 \u05D6\u05D4 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D5\u05E1\u05D9\u05E3 \u05D0\u05D1\u05E0\u05D9\u05DD \u05DC\u05E1\u05D8\u05D9\u05DD \u05E9\u05E2\u05DC \u05D4\u05E9\u05D5\u05DC\u05D7\u05DF, \u05DC\u05E4\u05E6\u05DC \u05E1\u05D8\u05D9\u05DD \u05D5\u05DC\u05E1\u05D3\u05E8 \u05DE\u05D7\u05D3\u05E9. \u05DE\u05E7\u05D9\u05E9\u05D9\u05DD \u05E2\u05DC \u05D0\u05D1\u05E0\u05D9\u05DD \u05DE\u05D4\u05E9\u05D5\u05DC\u05D7\u05DF \u05D5\u05DE\u05D4\u05D0\u05D1\u05E0\u05D9\u05DD \u05E9\u05DC\u05DA \u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD "\u05D4\u05D5\u05E8\u05D9\u05D3\u05D9 \u05DC\u05E9\u05D5\u05DC\u05D7\u05DF". \u05D1\u05E1\u05D5\u05E3 \u05D4\u05EA\u05D5\u05E8 \u05DB\u05DC \u05D4\u05E1\u05D8\u05D9\u05DD \u05E6\u05E8\u05D9\u05DB\u05D9\u05DD \u05DC\u05D4\u05D9\u05D5\u05EA \u05E0\u05DB\u05D5\u05E0\u05D9\u05DD, \u05D5\u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D5\u05E8\u05D9\u05D3 \u05DC\u05E4\u05D7\u05D5\u05EA \u05D0\u05D1\u05DF \u05D0\u05D7\u05EA \u05DE\u05E9\u05DC\u05DA.' }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("li", { children: "\u05D2\u05F3\u05D5\u05E7\u05E8 \u263A \u05DE\u05D7\u05DC\u05D9\u05E3 \u05DB\u05DC \u05D0\u05D1\u05DF. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E7\u05D7\u05EA \u05D2\u05F3\u05D5\u05E7\u05E8 \u05DE\u05D4\u05E9\u05D5\u05DC\u05D7\u05DF \u05D0\u05DD \u05E9\u05DE\u05D9\u05DD \u05D1\u05DE\u05E7\u05D5\u05DE\u05D5 \u05D0\u05EA \u05D4\u05D0\u05D1\u05DF \u05E9\u05D4\u05D5\u05D0 \u05DE\u05D7\u05DC\u05D9\u05E3, \u05D0\u05D1\u05DC \u05D7\u05D9\u05D9\u05D1\u05D9\u05DD \u05DC\u05E9\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5 \u05D1\u05D0\u05D5\u05EA\u05D5 \u05EA\u05D5\u05E8 \u05D1\u05E1\u05D8 \u05D7\u05D3\u05E9." }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("li", { children: "\u05F4\u05E2\u05DD \u05D6\u05E8\u05D9\u05E7\u05D4\u05F4 (\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05D1\u05D4\u05EA\u05D7\u05DC\u05D4): \u05EA\u05DE\u05D9\u05D3 14 \u05D0\u05D1\u05E0\u05D9\u05DD \u05D1\u05D9\u05D3. \u05D1\u05EA\u05D5\u05E8 \u05DC\u05D5\u05E7\u05D7\u05D9\u05DD \u05D0\u05D1\u05DF \u05DE\u05D4\u05E7\u05D5\u05E4\u05D4 \u05D0\u05D5 \u05D0\u05EA \u05D4\u05D0\u05D1\u05DF \u05D4\u05D0\u05D7\u05E8\u05D5\u05E0\u05D4 \u05E9\u05E0\u05D6\u05E8\u05E7\u05D4 (\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D6\u05E8\u05D5\u05E7 \u05DE\u05D9\u05D3 \u05D0\u05EA \u05D0\u05D5\u05EA\u05D4 \u05D0\u05D1\u05DF), \u05D5\u05D0\u05D6 \u05D6\u05D5\u05E8\u05E7\u05D9\u05DD \u05D0\u05D1\u05DF \u05D0\u05D7\u05EA. \u05DE\u05E0\u05E6\u05D7\u05D9\u05DD \u05DB\u05E9\u05DB\u05DC 14 \u05D4\u05D0\u05D1\u05E0\u05D9\u05DD \u05DE\u05E1\u05EA\u05D3\u05E8\u05D5\u05EA \u05D1\u05E1\u05D8\u05D9\u05DD. \u05D1\u05DC\u05D9 \u05E9\u05D5\u05DC\u05D7\u05DF \u05D5\u05D1\u05DC\u05D9 30 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA." }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("li", { children: "\u05D0\u05D9\u05DF \u05DE\u05D4 \u05DC\u05D4\u05D5\u05E8\u05D9\u05D3? \u05DE\u05E9\u05DB\u05D9 \u05D0\u05D1\u05DF \u05DE\u05D4\u05E7\u05D5\u05E4\u05D4 \u05D5\u05D4\u05EA\u05D5\u05E8 \u05E0\u05D2\u05DE\u05E8. \u05D0\u05EA \u05D4\u05D0\u05D1\u05DF \u05E9\u05DE\u05E9\u05DB\u05EA \u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD \u05E8\u05E7 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0." }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("li", { children: "\u05D9\u05E9 \u05D6\u05DE\u05DF \u05DC\u05DB\u05DC \u05EA\u05D5\u05E8 (\u05D0\u05E4\u05E9\u05E8 \u05DC\u05D1\u05D7\u05D5\u05E8 \u05D1\u05D4\u05EA\u05D7\u05DC\u05D4, 60 \u05E9\u05E0\u05D9\u05D5\u05EA \u05DB\u05E8\u05D2\u05D9\u05DC). \u05E0\u05D2\u05DE\u05E8 \u05D4\u05D6\u05DE\u05DF? \u05D0\u05DD \u05DC\u05D0 \u05D4\u05D6\u05D6\u05EA \u05DB\u05DC\u05D5\u05DD, \u05DE\u05D5\u05E9\u05DB\u05D9\u05DD \u05D0\u05D1\u05DF \u05D0\u05D7\u05EA. \u05D0\u05DD \u05D4\u05D9\u05D9\u05EA \u05D1\u05D0\u05DE\u05E6\u05E2 \u05DE\u05D4\u05DC\u05DA, \u05D4\u05DB\u05D5\u05DC \u05D7\u05D5\u05D6\u05E8 \u05DC\u05DE\u05E7\u05D5\u05DD \u05D5\u05DE\u05D5\u05E9\u05DB\u05D9\u05DD 3 \u05D0\u05D1\u05E0\u05D9\u05DD \u05DB\u05E2\u05D5\u05E0\u05E9." }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("li", { children: "\u05DB\u05E9\u05D4\u05E7\u05D5\u05E4\u05D4 \u05E0\u05D2\u05DE\u05E8\u05EA \u05DE\u05DE\u05E9\u05D9\u05DB\u05D9\u05DD \u05E2\u05D3 \u05E9\u05D0\u05E3 \u05D0\u05D7\u05D3 \u05DC\u05D0 \u05D9\u05DB\u05D5\u05DC \u05DC\u05D4\u05D5\u05E8\u05D9\u05D3." }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("li", { children: "\u05E0\u05D9\u05E7\u05D5\u05D3: \u05D4\u05DE\u05E0\u05E6\u05D7 \u05DE\u05E7\u05D1\u05DC \u05D0\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E9\u05DC \u05DB\u05DC \u05D4\u05D0\u05D1\u05E0\u05D9\u05DD \u05E9\u05E0\u05E9\u05D0\u05E8\u05D5 \u05DC\u05D0\u05D7\u05E8\u05D9\u05DD, \u05D5\u05D4\u05DD \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05DE\u05D9\u05E0\u05D5\u05E1. \u05D2\u05F3\u05D5\u05E7\u05E8 \u05E9\u05E0\u05E9\u05D0\u05E8 \u05E9\u05D5\u05D5\u05D4 30. \u05E1\u05D9\u05D1\u05D5\u05D1 \u05D4\u05D5\u05D0 \u05DE\u05E9\u05D7\u05E7 \u05D0\u05D7\u05D3 \u05DC\u05DB\u05DC \u05E9\u05D7\u05E7\u05DF." })
      ] })
    ] });
  }

  // src/main.tsx
  var import_jsx_runtime28 = __toESM(require_jsx_runtime());
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime28.jsx)(FileRouter, { children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(App, {}) }));
})();
/*! Bundled license information:

classnames/index.js:
  (*!
  	Copyright (c) 2018 Jed Watson.
  	Licensed under the MIT License (MIT), see
  	http://jedwatson.github.io/classnames
  *)
*/
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-router/dist/development/chunk-BV7QT456.mjs:
react-router/dist/development/index.mjs:
  (**
   * react-router v7.18.3
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)
*/
