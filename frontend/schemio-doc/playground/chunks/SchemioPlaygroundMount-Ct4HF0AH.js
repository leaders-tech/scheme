var Lh = { exports: {} }, qr = {};
var Zy;
function CA() {
  if (Zy) return qr;
  Zy = 1;
  var l = /* @__PURE__ */ Symbol.for("react.transitional.element"), t = /* @__PURE__ */ Symbol.for("react.fragment");
  function e(i, s, a) {
    var u = null;
    if (a !== void 0 && (u = "" + a), s.key !== void 0 && (u = "" + s.key), "key" in s) {
      a = {};
      for (var c in s)
        c !== "key" && (a[c] = s[c]);
    } else a = s;
    return s = a.ref, {
      $$typeof: l,
      type: i,
      key: u,
      ref: s !== void 0 ? s : null,
      props: a
    };
  }
  return qr.Fragment = t, qr.jsx = e, qr.jsxs = e, qr;
}
var Iy;
function kA() {
  return Iy || (Iy = 1, Lh.exports = CA()), Lh.exports;
}
var Q = kA(), zh = { exports: {} }, jr = {}, Hh = { exports: {} }, _h = {};
var Py;
function MA() {
  return Py || (Py = 1, (function(l) {
    function t(_, I) {
      var lt = _.length;
      _.push(I);
      t: for (; 0 < lt; ) {
        var ct = lt - 1 >>> 1, M = _[ct];
        if (0 < s(M, I))
          _[ct] = I, _[lt] = M, lt = ct;
        else break t;
      }
    }
    function e(_) {
      return _.length === 0 ? null : _[0];
    }
    function i(_) {
      if (_.length === 0) return null;
      var I = _[0], lt = _.pop();
      if (lt !== I) {
        _[0] = lt;
        t: for (var ct = 0, M = _.length, Y = M >>> 1; ct < Y; ) {
          var F = 2 * (ct + 1) - 1, $ = _[F], at = F + 1, xt = _[at];
          if (0 > s($, lt))
            at < M && 0 > s(xt, $) ? (_[ct] = xt, _[at] = lt, ct = at) : (_[ct] = $, _[F] = lt, ct = F);
          else if (at < M && 0 > s(xt, lt))
            _[ct] = xt, _[at] = lt, ct = at;
          else break t;
        }
      }
      return I;
    }
    function s(_, I) {
      var lt = _.sortIndex - I.sortIndex;
      return lt !== 0 ? lt : _.id - I.id;
    }
    if (l.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var a = performance;
      l.unstable_now = function() {
        return a.now();
      };
    } else {
      var u = Date, c = u.now();
      l.unstable_now = function() {
        return u.now() - c;
      };
    }
    var h = [], d = [], p = 1, y = null, b = 3, S = !1, w = !1, A = !1, k = !1, O = typeof setTimeout == "function" ? setTimeout : null, U = typeof clearTimeout == "function" ? clearTimeout : null, V = typeof setImmediate < "u" ? setImmediate : null;
    function Z(_) {
      for (var I = e(d); I !== null; ) {
        if (I.callback === null) i(d);
        else if (I.startTime <= _)
          i(d), I.sortIndex = I.expirationTime, t(h, I);
        else break;
        I = e(d);
      }
    }
    function T(_) {
      if (A = !1, Z(_), !w)
        if (e(h) !== null)
          w = !0, H || (H = !0, et());
        else {
          var I = e(d);
          I !== null && bt(T, I.startTime - _);
        }
    }
    var H = !1, R = -1, P = 5, K = -1;
    function rt() {
      return k ? !0 : !(l.unstable_now() - K < P);
    }
    function ot() {
      if (k = !1, H) {
        var _ = l.unstable_now();
        K = _;
        var I = !0;
        try {
          t: {
            w = !1, A && (A = !1, U(R), R = -1), S = !0;
            var lt = b;
            try {
              e: {
                for (Z(_), y = e(h); y !== null && !(y.expirationTime > _ && rt()); ) {
                  var ct = y.callback;
                  if (typeof ct == "function") {
                    y.callback = null, b = y.priorityLevel;
                    var M = ct(
                      y.expirationTime <= _
                    );
                    if (_ = l.unstable_now(), typeof M == "function") {
                      y.callback = M, Z(_), I = !0;
                      break e;
                    }
                    y === e(h) && i(h), Z(_);
                  } else i(h);
                  y = e(h);
                }
                if (y !== null) I = !0;
                else {
                  var Y = e(d);
                  Y !== null && bt(
                    T,
                    Y.startTime - _
                  ), I = !1;
                }
              }
              break t;
            } finally {
              y = null, b = lt, S = !1;
            }
            I = void 0;
          }
        } finally {
          I ? et() : H = !1;
        }
      }
    }
    var et;
    if (typeof V == "function")
      et = function() {
        V(ot);
      };
    else if (typeof MessageChannel < "u") {
      var ht = new MessageChannel(), yt = ht.port2;
      ht.port1.onmessage = ot, et = function() {
        yt.postMessage(null);
      };
    } else
      et = function() {
        O(ot, 0);
      };
    function bt(_, I) {
      R = O(function() {
        _(l.unstable_now());
      }, I);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(_) {
      _.callback = null;
    }, l.unstable_forceFrameRate = function(_) {
      0 > _ || 125 < _ ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : P = 0 < _ ? Math.floor(1e3 / _) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, l.unstable_next = function(_) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var I = 3;
          break;
        default:
          I = b;
      }
      var lt = b;
      b = I;
      try {
        return _();
      } finally {
        b = lt;
      }
    }, l.unstable_requestPaint = function() {
      k = !0;
    }, l.unstable_runWithPriority = function(_, I) {
      switch (_) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          _ = 3;
      }
      var lt = b;
      b = _;
      try {
        return I();
      } finally {
        b = lt;
      }
    }, l.unstable_scheduleCallback = function(_, I, lt) {
      var ct = l.unstable_now();
      switch (typeof lt == "object" && lt !== null ? (lt = lt.delay, lt = typeof lt == "number" && 0 < lt ? ct + lt : ct) : lt = ct, _) {
        case 1:
          var M = -1;
          break;
        case 2:
          M = 250;
          break;
        case 5:
          M = 1073741823;
          break;
        case 4:
          M = 1e4;
          break;
        default:
          M = 5e3;
      }
      return M = lt + M, _ = {
        id: p++,
        callback: I,
        priorityLevel: _,
        startTime: lt,
        expirationTime: M,
        sortIndex: -1
      }, lt > ct ? (_.sortIndex = lt, t(d, _), e(h) === null && _ === e(d) && (A ? (U(R), R = -1) : A = !0, bt(T, lt - ct))) : (_.sortIndex = M, t(h, _), w || S || (w = !0, H || (H = !0, et()))), _;
    }, l.unstable_shouldYield = rt, l.unstable_wrapCallback = function(_) {
      var I = b;
      return function() {
        var lt = b;
        b = I;
        try {
          return _.apply(this, arguments);
        } finally {
          b = lt;
        }
      };
    };
  })(_h)), _h;
}
var Fy;
function TA() {
  return Fy || (Fy = 1, Hh.exports = MA()), Hh.exports;
}
var Uh = { exports: {} }, St = {};
var $y;
function EA() {
  if ($y) return St;
  $y = 1;
  var l = /* @__PURE__ */ Symbol.for("react.transitional.element"), t = /* @__PURE__ */ Symbol.for("react.portal"), e = /* @__PURE__ */ Symbol.for("react.fragment"), i = /* @__PURE__ */ Symbol.for("react.strict_mode"), s = /* @__PURE__ */ Symbol.for("react.profiler"), a = /* @__PURE__ */ Symbol.for("react.consumer"), u = /* @__PURE__ */ Symbol.for("react.context"), c = /* @__PURE__ */ Symbol.for("react.forward_ref"), h = /* @__PURE__ */ Symbol.for("react.suspense"), d = /* @__PURE__ */ Symbol.for("react.memo"), p = /* @__PURE__ */ Symbol.for("react.lazy"), y = Symbol.iterator;
  function b(M) {
    return M === null || typeof M != "object" ? null : (M = y && M[y] || M["@@iterator"], typeof M == "function" ? M : null);
  }
  var S = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, w = Object.assign, A = {};
  function k(M, Y, F) {
    this.props = M, this.context = Y, this.refs = A, this.updater = F || S;
  }
  k.prototype.isReactComponent = {}, k.prototype.setState = function(M, Y) {
    if (typeof M != "object" && typeof M != "function" && M != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, M, Y, "setState");
  }, k.prototype.forceUpdate = function(M) {
    this.updater.enqueueForceUpdate(this, M, "forceUpdate");
  };
  function O() {
  }
  O.prototype = k.prototype;
  function U(M, Y, F) {
    this.props = M, this.context = Y, this.refs = A, this.updater = F || S;
  }
  var V = U.prototype = new O();
  V.constructor = U, w(V, k.prototype), V.isPureReactComponent = !0;
  var Z = Array.isArray, T = { H: null, A: null, T: null, S: null, V: null }, H = Object.prototype.hasOwnProperty;
  function R(M, Y, F, $, at, xt) {
    return F = xt.ref, {
      $$typeof: l,
      type: M,
      key: Y,
      ref: F !== void 0 ? F : null,
      props: xt
    };
  }
  function P(M, Y) {
    return R(
      M.type,
      Y,
      void 0,
      void 0,
      void 0,
      M.props
    );
  }
  function K(M) {
    return typeof M == "object" && M !== null && M.$$typeof === l;
  }
  function rt(M) {
    var Y = { "=": "=0", ":": "=2" };
    return "$" + M.replace(/[=:]/g, function(F) {
      return Y[F];
    });
  }
  var ot = /\/+/g;
  function et(M, Y) {
    return typeof M == "object" && M !== null && M.key != null ? rt("" + M.key) : Y.toString(36);
  }
  function ht() {
  }
  function yt(M) {
    switch (M.status) {
      case "fulfilled":
        return M.value;
      case "rejected":
        throw M.reason;
      default:
        switch (typeof M.status == "string" ? M.then(ht, ht) : (M.status = "pending", M.then(
          function(Y) {
            M.status === "pending" && (M.status = "fulfilled", M.value = Y);
          },
          function(Y) {
            M.status === "pending" && (M.status = "rejected", M.reason = Y);
          }
        )), M.status) {
          case "fulfilled":
            return M.value;
          case "rejected":
            throw M.reason;
        }
    }
    throw M;
  }
  function bt(M, Y, F, $, at) {
    var xt = typeof M;
    (xt === "undefined" || xt === "boolean") && (M = null);
    var pt = !1;
    if (M === null) pt = !0;
    else
      switch (xt) {
        case "bigint":
        case "string":
        case "number":
          pt = !0;
          break;
        case "object":
          switch (M.$$typeof) {
            case l:
            case t:
              pt = !0;
              break;
            case p:
              return pt = M._init, bt(
                pt(M._payload),
                Y,
                F,
                $,
                at
              );
          }
      }
    if (pt)
      return at = at(M), pt = $ === "" ? "." + et(M, 0) : $, Z(at) ? (F = "", pt != null && (F = pt.replace(ot, "$&/") + "/"), bt(at, Y, F, "", function(bn) {
        return bn;
      })) : at != null && (K(at) && (at = P(
        at,
        F + (at.key == null || M && M.key === at.key ? "" : ("" + at.key).replace(
          ot,
          "$&/"
        ) + "/") + pt
      )), Y.push(at)), 1;
    pt = 0;
    var Ae = $ === "" ? "." : $ + ":";
    if (Z(M))
      for (var Kt = 0; Kt < M.length; Kt++)
        $ = M[Kt], xt = Ae + et($, Kt), pt += bt(
          $,
          Y,
          F,
          xt,
          at
        );
    else if (Kt = b(M), typeof Kt == "function")
      for (M = Kt.call(M), Kt = 0; !($ = M.next()).done; )
        $ = $.value, xt = Ae + et($, Kt++), pt += bt(
          $,
          Y,
          F,
          xt,
          at
        );
    else if (xt === "object") {
      if (typeof M.then == "function")
        return bt(
          yt(M),
          Y,
          F,
          $,
          at
        );
      throw Y = String(M), Error(
        "Objects are not valid as a React child (found: " + (Y === "[object Object]" ? "object with keys {" + Object.keys(M).join(", ") + "}" : Y) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return pt;
  }
  function _(M, Y, F) {
    if (M == null) return M;
    var $ = [], at = 0;
    return bt(M, $, "", "", function(xt) {
      return Y.call(F, xt, at++);
    }), $;
  }
  function I(M) {
    if (M._status === -1) {
      var Y = M._result;
      Y = Y(), Y.then(
        function(F) {
          (M._status === 0 || M._status === -1) && (M._status = 1, M._result = F);
        },
        function(F) {
          (M._status === 0 || M._status === -1) && (M._status = 2, M._result = F);
        }
      ), M._status === -1 && (M._status = 0, M._result = Y);
    }
    if (M._status === 1) return M._result.default;
    throw M._result;
  }
  var lt = typeof reportError == "function" ? reportError : function(M) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Y = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof M == "object" && M !== null && typeof M.message == "string" ? String(M.message) : String(M),
        error: M
      });
      if (!window.dispatchEvent(Y)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", M);
      return;
    }
    console.error(M);
  };
  function ct() {
  }
  return St.Children = {
    map: _,
    forEach: function(M, Y, F) {
      _(
        M,
        function() {
          Y.apply(this, arguments);
        },
        F
      );
    },
    count: function(M) {
      var Y = 0;
      return _(M, function() {
        Y++;
      }), Y;
    },
    toArray: function(M) {
      return _(M, function(Y) {
        return Y;
      }) || [];
    },
    only: function(M) {
      if (!K(M))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return M;
    }
  }, St.Component = k, St.Fragment = e, St.Profiler = s, St.PureComponent = U, St.StrictMode = i, St.Suspense = h, St.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = T, St.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(M) {
      return T.H.useMemoCache(M);
    }
  }, St.cache = function(M) {
    return function() {
      return M.apply(null, arguments);
    };
  }, St.cloneElement = function(M, Y, F) {
    if (M == null)
      throw Error(
        "The argument must be a React element, but you passed " + M + "."
      );
    var $ = w({}, M.props), at = M.key, xt = void 0;
    if (Y != null)
      for (pt in Y.ref !== void 0 && (xt = void 0), Y.key !== void 0 && (at = "" + Y.key), Y)
        !H.call(Y, pt) || pt === "key" || pt === "__self" || pt === "__source" || pt === "ref" && Y.ref === void 0 || ($[pt] = Y[pt]);
    var pt = arguments.length - 2;
    if (pt === 1) $.children = F;
    else if (1 < pt) {
      for (var Ae = Array(pt), Kt = 0; Kt < pt; Kt++)
        Ae[Kt] = arguments[Kt + 2];
      $.children = Ae;
    }
    return R(M.type, at, void 0, void 0, xt, $);
  }, St.createContext = function(M) {
    return M = {
      $$typeof: u,
      _currentValue: M,
      _currentValue2: M,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, M.Provider = M, M.Consumer = {
      $$typeof: a,
      _context: M
    }, M;
  }, St.createElement = function(M, Y, F) {
    var $, at = {}, xt = null;
    if (Y != null)
      for ($ in Y.key !== void 0 && (xt = "" + Y.key), Y)
        H.call(Y, $) && $ !== "key" && $ !== "__self" && $ !== "__source" && (at[$] = Y[$]);
    var pt = arguments.length - 2;
    if (pt === 1) at.children = F;
    else if (1 < pt) {
      for (var Ae = Array(pt), Kt = 0; Kt < pt; Kt++)
        Ae[Kt] = arguments[Kt + 2];
      at.children = Ae;
    }
    if (M && M.defaultProps)
      for ($ in pt = M.defaultProps, pt)
        at[$] === void 0 && (at[$] = pt[$]);
    return R(M, xt, void 0, void 0, null, at);
  }, St.createRef = function() {
    return { current: null };
  }, St.forwardRef = function(M) {
    return { $$typeof: c, render: M };
  }, St.isValidElement = K, St.lazy = function(M) {
    return {
      $$typeof: p,
      _payload: { _status: -1, _result: M },
      _init: I
    };
  }, St.memo = function(M, Y) {
    return {
      $$typeof: d,
      type: M,
      compare: Y === void 0 ? null : Y
    };
  }, St.startTransition = function(M) {
    var Y = T.T, F = {};
    T.T = F;
    try {
      var $ = M(), at = T.S;
      at !== null && at(F, $), typeof $ == "object" && $ !== null && typeof $.then == "function" && $.then(ct, lt);
    } catch (xt) {
      lt(xt);
    } finally {
      T.T = Y;
    }
  }, St.unstable_useCacheRefresh = function() {
    return T.H.useCacheRefresh();
  }, St.use = function(M) {
    return T.H.use(M);
  }, St.useActionState = function(M, Y, F) {
    return T.H.useActionState(M, Y, F);
  }, St.useCallback = function(M, Y) {
    return T.H.useCallback(M, Y);
  }, St.useContext = function(M) {
    return T.H.useContext(M);
  }, St.useDebugValue = function() {
  }, St.useDeferredValue = function(M, Y) {
    return T.H.useDeferredValue(M, Y);
  }, St.useEffect = function(M, Y, F) {
    var $ = T.H;
    if (typeof F == "function")
      throw Error(
        "useEffect CRUD overload is not enabled in this build of React."
      );
    return $.useEffect(M, Y);
  }, St.useId = function() {
    return T.H.useId();
  }, St.useImperativeHandle = function(M, Y, F) {
    return T.H.useImperativeHandle(M, Y, F);
  }, St.useInsertionEffect = function(M, Y) {
    return T.H.useInsertionEffect(M, Y);
  }, St.useLayoutEffect = function(M, Y) {
    return T.H.useLayoutEffect(M, Y);
  }, St.useMemo = function(M, Y) {
    return T.H.useMemo(M, Y);
  }, St.useOptimistic = function(M, Y) {
    return T.H.useOptimistic(M, Y);
  }, St.useReducer = function(M, Y, F) {
    return T.H.useReducer(M, Y, F);
  }, St.useRef = function(M) {
    return T.H.useRef(M);
  }, St.useState = function(M) {
    return T.H.useState(M);
  }, St.useSyncExternalStore = function(M, Y, F) {
    return T.H.useSyncExternalStore(
      M,
      Y,
      F
    );
  }, St.useTransition = function() {
    return T.H.useTransition();
  }, St.version = "19.1.1", St;
}
var Jy;
function gm() {
  return Jy || (Jy = 1, Uh.exports = EA()), Uh.exports;
}
var Vh = { exports: {} }, Me = {};
var t1;
function DA() {
  if (t1) return Me;
  t1 = 1;
  var l = gm();
  function t(h) {
    var d = "https://react.dev/errors/" + h;
    if (1 < arguments.length) {
      d += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var p = 2; p < arguments.length; p++)
        d += "&args[]=" + encodeURIComponent(arguments[p]);
    }
    return "Minified React error #" + h + "; visit " + d + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function e() {
  }
  var i = {
    d: {
      f: e,
      r: function() {
        throw Error(t(522));
      },
      D: e,
      C: e,
      L: e,
      m: e,
      X: e,
      S: e,
      M: e
    },
    p: 0,
    findDOMNode: null
  }, s = /* @__PURE__ */ Symbol.for("react.portal");
  function a(h, d, p) {
    var y = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: y == null ? null : "" + y,
      children: h,
      containerInfo: d,
      implementation: p
    };
  }
  var u = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function c(h, d) {
    if (h === "font") return "";
    if (typeof d == "string")
      return d === "use-credentials" ? d : "";
  }
  return Me.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, Me.createPortal = function(h, d) {
    var p = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!d || d.nodeType !== 1 && d.nodeType !== 9 && d.nodeType !== 11)
      throw Error(t(299));
    return a(h, d, null, p);
  }, Me.flushSync = function(h) {
    var d = u.T, p = i.p;
    try {
      if (u.T = null, i.p = 2, h) return h();
    } finally {
      u.T = d, i.p = p, i.d.f();
    }
  }, Me.preconnect = function(h, d) {
    typeof h == "string" && (d ? (d = d.crossOrigin, d = typeof d == "string" ? d === "use-credentials" ? d : "" : void 0) : d = null, i.d.C(h, d));
  }, Me.prefetchDNS = function(h) {
    typeof h == "string" && i.d.D(h);
  }, Me.preinit = function(h, d) {
    if (typeof h == "string" && d && typeof d.as == "string") {
      var p = d.as, y = c(p, d.crossOrigin), b = typeof d.integrity == "string" ? d.integrity : void 0, S = typeof d.fetchPriority == "string" ? d.fetchPriority : void 0;
      p === "style" ? i.d.S(
        h,
        typeof d.precedence == "string" ? d.precedence : void 0,
        {
          crossOrigin: y,
          integrity: b,
          fetchPriority: S
        }
      ) : p === "script" && i.d.X(h, {
        crossOrigin: y,
        integrity: b,
        fetchPriority: S,
        nonce: typeof d.nonce == "string" ? d.nonce : void 0
      });
    }
  }, Me.preinitModule = function(h, d) {
    if (typeof h == "string")
      if (typeof d == "object" && d !== null) {
        if (d.as == null || d.as === "script") {
          var p = c(
            d.as,
            d.crossOrigin
          );
          i.d.M(h, {
            crossOrigin: p,
            integrity: typeof d.integrity == "string" ? d.integrity : void 0,
            nonce: typeof d.nonce == "string" ? d.nonce : void 0
          });
        }
      } else d == null && i.d.M(h);
  }, Me.preload = function(h, d) {
    if (typeof h == "string" && typeof d == "object" && d !== null && typeof d.as == "string") {
      var p = d.as, y = c(p, d.crossOrigin);
      i.d.L(h, p, {
        crossOrigin: y,
        integrity: typeof d.integrity == "string" ? d.integrity : void 0,
        nonce: typeof d.nonce == "string" ? d.nonce : void 0,
        type: typeof d.type == "string" ? d.type : void 0,
        fetchPriority: typeof d.fetchPriority == "string" ? d.fetchPriority : void 0,
        referrerPolicy: typeof d.referrerPolicy == "string" ? d.referrerPolicy : void 0,
        imageSrcSet: typeof d.imageSrcSet == "string" ? d.imageSrcSet : void 0,
        imageSizes: typeof d.imageSizes == "string" ? d.imageSizes : void 0,
        media: typeof d.media == "string" ? d.media : void 0
      });
    }
  }, Me.preloadModule = function(h, d) {
    if (typeof h == "string")
      if (d) {
        var p = c(d.as, d.crossOrigin);
        i.d.m(h, {
          as: typeof d.as == "string" && d.as !== "script" ? d.as : void 0,
          crossOrigin: p,
          integrity: typeof d.integrity == "string" ? d.integrity : void 0
        });
      } else i.d.m(h);
  }, Me.requestFormReset = function(h) {
    i.d.r(h);
  }, Me.unstable_batchedUpdates = function(h, d) {
    return h(d);
  }, Me.useFormState = function(h, d, p) {
    return u.H.useFormState(h, d, p);
  }, Me.useFormStatus = function() {
    return u.H.useHostTransitionStatus();
  }, Me.version = "19.1.1", Me;
}
var e1;
function OA() {
  if (e1) return Vh.exports;
  e1 = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (t) {
        console.error(t);
      }
  }
  return l(), Vh.exports = DA(), Vh.exports;
}
var i1;
function RA() {
  if (i1) return jr;
  i1 = 1;
  var l = TA(), t = gm(), e = OA();
  function i(n) {
    var r = "https://react.dev/errors/" + n;
    if (1 < arguments.length) {
      r += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var o = 2; o < arguments.length; o++)
        r += "&args[]=" + encodeURIComponent(arguments[o]);
    }
    return "Minified React error #" + n + "; visit " + r + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11);
  }
  function a(n) {
    var r = n, o = n;
    if (n.alternate) for (; r.return; ) r = r.return;
    else {
      n = r;
      do
        r = n, (r.flags & 4098) !== 0 && (o = r.return), n = r.return;
      while (n);
    }
    return r.tag === 3 ? o : null;
  }
  function u(n) {
    if (n.tag === 13) {
      var r = n.memoizedState;
      if (r === null && (n = n.alternate, n !== null && (r = n.memoizedState)), r !== null) return r.dehydrated;
    }
    return null;
  }
  function c(n) {
    if (a(n) !== n)
      throw Error(i(188));
  }
  function h(n) {
    var r = n.alternate;
    if (!r) {
      if (r = a(n), r === null) throw Error(i(188));
      return r !== n ? null : n;
    }
    for (var o = n, f = r; ; ) {
      var m = o.return;
      if (m === null) break;
      var g = m.alternate;
      if (g === null) {
        if (f = m.return, f !== null) {
          o = f;
          continue;
        }
        break;
      }
      if (m.child === g.child) {
        for (g = m.child; g; ) {
          if (g === o) return c(m), n;
          if (g === f) return c(m), r;
          g = g.sibling;
        }
        throw Error(i(188));
      }
      if (o.return !== f.return) o = m, f = g;
      else {
        for (var v = !1, x = m.child; x; ) {
          if (x === o) {
            v = !0, o = m, f = g;
            break;
          }
          if (x === f) {
            v = !0, f = m, o = g;
            break;
          }
          x = x.sibling;
        }
        if (!v) {
          for (x = g.child; x; ) {
            if (x === o) {
              v = !0, o = g, f = m;
              break;
            }
            if (x === f) {
              v = !0, f = g, o = m;
              break;
            }
            x = x.sibling;
          }
          if (!v) throw Error(i(189));
        }
      }
      if (o.alternate !== f) throw Error(i(190));
    }
    if (o.tag !== 3) throw Error(i(188));
    return o.stateNode.current === o ? n : r;
  }
  function d(n) {
    var r = n.tag;
    if (r === 5 || r === 26 || r === 27 || r === 6) return n;
    for (n = n.child; n !== null; ) {
      if (r = d(n), r !== null) return r;
      n = n.sibling;
    }
    return null;
  }
  var p = Object.assign, y = /* @__PURE__ */ Symbol.for("react.element"), b = /* @__PURE__ */ Symbol.for("react.transitional.element"), S = /* @__PURE__ */ Symbol.for("react.portal"), w = /* @__PURE__ */ Symbol.for("react.fragment"), A = /* @__PURE__ */ Symbol.for("react.strict_mode"), k = /* @__PURE__ */ Symbol.for("react.profiler"), O = /* @__PURE__ */ Symbol.for("react.provider"), U = /* @__PURE__ */ Symbol.for("react.consumer"), V = /* @__PURE__ */ Symbol.for("react.context"), Z = /* @__PURE__ */ Symbol.for("react.forward_ref"), T = /* @__PURE__ */ Symbol.for("react.suspense"), H = /* @__PURE__ */ Symbol.for("react.suspense_list"), R = /* @__PURE__ */ Symbol.for("react.memo"), P = /* @__PURE__ */ Symbol.for("react.lazy"), K = /* @__PURE__ */ Symbol.for("react.activity"), rt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), ot = Symbol.iterator;
  function et(n) {
    return n === null || typeof n != "object" ? null : (n = ot && n[ot] || n["@@iterator"], typeof n == "function" ? n : null);
  }
  var ht = /* @__PURE__ */ Symbol.for("react.client.reference");
  function yt(n) {
    if (n == null) return null;
    if (typeof n == "function")
      return n.$$typeof === ht ? null : n.displayName || n.name || null;
    if (typeof n == "string") return n;
    switch (n) {
      case w:
        return "Fragment";
      case k:
        return "Profiler";
      case A:
        return "StrictMode";
      case T:
        return "Suspense";
      case H:
        return "SuspenseList";
      case K:
        return "Activity";
    }
    if (typeof n == "object")
      switch (n.$$typeof) {
        case S:
          return "Portal";
        case V:
          return (n.displayName || "Context") + ".Provider";
        case U:
          return (n._context.displayName || "Context") + ".Consumer";
        case Z:
          var r = n.render;
          return n = n.displayName, n || (n = r.displayName || r.name || "", n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"), n;
        case R:
          return r = n.displayName || null, r !== null ? r : yt(n.type) || "Memo";
        case P:
          r = n._payload, n = n._init;
          try {
            return yt(n(r));
          } catch {
          }
      }
    return null;
  }
  var bt = Array.isArray, _ = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, I = e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, lt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ct = [], M = -1;
  function Y(n) {
    return { current: n };
  }
  function F(n) {
    0 > M || (n.current = ct[M], ct[M] = null, M--);
  }
  function $(n, r) {
    M++, ct[M] = n.current, n.current = r;
  }
  var at = Y(null), xt = Y(null), pt = Y(null), Ae = Y(null);
  function Kt(n, r) {
    switch ($(pt, r), $(xt, n), $(at, null), r.nodeType) {
      case 9:
      case 11:
        n = (n = r.documentElement) && (n = n.namespaceURI) ? wy(n) : 0;
        break;
      default:
        if (n = r.tagName, r = r.namespaceURI)
          r = wy(r), n = Ay(r, n);
        else
          switch (n) {
            case "svg":
              n = 1;
              break;
            case "math":
              n = 2;
              break;
            default:
              n = 0;
          }
    }
    F(at), $(at, n);
  }
  function bn() {
    F(at), F(xt), F(pt);
  }
  function bc(n) {
    n.memoizedState !== null && $(Ae, n);
    var r = at.current, o = Ay(r, n.type);
    r !== o && ($(xt, n), $(at, o));
  }
  function Ra(n) {
    xt.current === n && (F(at), F(xt)), Ae.current === n && (F(Ae), zr._currentValue = lt);
  }
  var vc = Object.prototype.hasOwnProperty, Sc = l.unstable_scheduleCallback, xc = l.unstable_cancelCallback, iw = l.unstable_shouldYield, nw = l.unstable_requestPaint, Di = l.unstable_now, lw = l.unstable_getCurrentPriorityLevel, ip = l.unstable_ImmediatePriority, np = l.unstable_UserBlockingPriority, Ba = l.unstable_NormalPriority, sw = l.unstable_LowPriority, lp = l.unstable_IdlePriority, rw = l.log, aw = l.unstable_setDisableYieldValue, Gs = null, Ke = null;
  function vn(n) {
    if (typeof rw == "function" && aw(n), Ke && typeof Ke.setStrictMode == "function")
      try {
        Ke.setStrictMode(Gs, n);
      } catch {
      }
  }
  var Qe = Math.clz32 ? Math.clz32 : cw, ow = Math.log, uw = Math.LN2;
  function cw(n) {
    return n >>>= 0, n === 0 ? 32 : 31 - (ow(n) / uw | 0) | 0;
  }
  var Na = 256, La = 4194304;
  function ll(n) {
    var r = n & 42;
    if (r !== 0) return r;
    switch (n & -n) {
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
        return 64;
      case 128:
        return 128;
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
        return n & 4194048;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return n & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return n;
    }
  }
  function za(n, r, o) {
    var f = n.pendingLanes;
    if (f === 0) return 0;
    var m = 0, g = n.suspendedLanes, v = n.pingedLanes;
    n = n.warmLanes;
    var x = f & 134217727;
    return x !== 0 ? (f = x & ~g, f !== 0 ? m = ll(f) : (v &= x, v !== 0 ? m = ll(v) : o || (o = x & ~n, o !== 0 && (m = ll(o))))) : (x = f & ~g, x !== 0 ? m = ll(x) : v !== 0 ? m = ll(v) : o || (o = f & ~n, o !== 0 && (m = ll(o)))), m === 0 ? 0 : r !== 0 && r !== m && (r & g) === 0 && (g = m & -m, o = r & -r, g >= o || g === 32 && (o & 4194048) !== 0) ? r : m;
  }
  function Xs(n, r) {
    return (n.pendingLanes & ~(n.suspendedLanes & ~n.pingedLanes) & r) === 0;
  }
  function fw(n, r) {
    switch (n) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return r + 250;
      case 16:
      case 32:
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
        return r + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function sp() {
    var n = Na;
    return Na <<= 1, (Na & 4194048) === 0 && (Na = 256), n;
  }
  function rp() {
    var n = La;
    return La <<= 1, (La & 62914560) === 0 && (La = 4194304), n;
  }
  function wc(n) {
    for (var r = [], o = 0; 31 > o; o++) r.push(n);
    return r;
  }
  function Ws(n, r) {
    n.pendingLanes |= r, r !== 268435456 && (n.suspendedLanes = 0, n.pingedLanes = 0, n.warmLanes = 0);
  }
  function hw(n, r, o, f, m, g) {
    var v = n.pendingLanes;
    n.pendingLanes = o, n.suspendedLanes = 0, n.pingedLanes = 0, n.warmLanes = 0, n.expiredLanes &= o, n.entangledLanes &= o, n.errorRecoveryDisabledLanes &= o, n.shellSuspendCounter = 0;
    var x = n.entanglements, C = n.expirationTimes, N = n.hiddenUpdates;
    for (o = v & ~o; 0 < o; ) {
      var q = 31 - Qe(o), W = 1 << q;
      x[q] = 0, C[q] = -1;
      var L = N[q];
      if (L !== null)
        for (N[q] = null, q = 0; q < L.length; q++) {
          var z = L[q];
          z !== null && (z.lane &= -536870913);
        }
      o &= ~W;
    }
    f !== 0 && ap(n, f, 0), g !== 0 && m === 0 && n.tag !== 0 && (n.suspendedLanes |= g & ~(v & ~r));
  }
  function ap(n, r, o) {
    n.pendingLanes |= r, n.suspendedLanes &= ~r;
    var f = 31 - Qe(r);
    n.entangledLanes |= r, n.entanglements[f] = n.entanglements[f] | 1073741824 | o & 4194090;
  }
  function op(n, r) {
    var o = n.entangledLanes |= r;
    for (n = n.entanglements; o; ) {
      var f = 31 - Qe(o), m = 1 << f;
      m & r | n[f] & r && (n[f] |= r), o &= ~m;
    }
  }
  function Ac(n) {
    switch (n) {
      case 2:
        n = 1;
        break;
      case 8:
        n = 4;
        break;
      case 32:
        n = 16;
        break;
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
        n = 128;
        break;
      case 268435456:
        n = 134217728;
        break;
      default:
        n = 0;
    }
    return n;
  }
  function Cc(n) {
    return n &= -n, 2 < n ? 8 < n ? (n & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function up() {
    var n = I.p;
    return n !== 0 ? n : (n = window.event, n === void 0 ? 32 : Yy(n.type));
  }
  function dw(n, r) {
    var o = I.p;
    try {
      return I.p = n, r();
    } finally {
      I.p = o;
    }
  }
  var Sn = Math.random().toString(36).slice(2), Ce = "__reactFiber$" + Sn, ze = "__reactProps$" + Sn, Hl = "__reactContainer$" + Sn, kc = "__reactEvents$" + Sn, mw = "__reactListeners$" + Sn, pw = "__reactHandles$" + Sn, cp = "__reactResources$" + Sn, Ks = "__reactMarker$" + Sn;
  function Mc(n) {
    delete n[Ce], delete n[ze], delete n[kc], delete n[mw], delete n[pw];
  }
  function _l(n) {
    var r = n[Ce];
    if (r) return r;
    for (var o = n.parentNode; o; ) {
      if (r = o[Hl] || o[Ce]) {
        if (o = r.alternate, r.child !== null || o !== null && o.child !== null)
          for (n = Ty(n); n !== null; ) {
            if (o = n[Ce]) return o;
            n = Ty(n);
          }
        return r;
      }
      n = o, o = n.parentNode;
    }
    return null;
  }
  function Ul(n) {
    if (n = n[Ce] || n[Hl]) {
      var r = n.tag;
      if (r === 5 || r === 6 || r === 13 || r === 26 || r === 27 || r === 3)
        return n;
    }
    return null;
  }
  function Qs(n) {
    var r = n.tag;
    if (r === 5 || r === 26 || r === 27 || r === 6) return n.stateNode;
    throw Error(i(33));
  }
  function Vl(n) {
    var r = n[cp];
    return r || (r = n[cp] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), r;
  }
  function ce(n) {
    n[Ks] = !0;
  }
  var fp = /* @__PURE__ */ new Set(), hp = {};
  function sl(n, r) {
    ql(n, r), ql(n + "Capture", r);
  }
  function ql(n, r) {
    for (hp[n] = r, n = 0; n < r.length; n++)
      fp.add(r[n]);
  }
  var gw = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), dp = {}, mp = {};
  function yw(n) {
    return vc.call(mp, n) ? !0 : vc.call(dp, n) ? !1 : gw.test(n) ? mp[n] = !0 : (dp[n] = !0, !1);
  }
  function Ha(n, r, o) {
    if (yw(r))
      if (o === null) n.removeAttribute(r);
      else {
        switch (typeof o) {
          case "undefined":
          case "function":
          case "symbol":
            n.removeAttribute(r);
            return;
          case "boolean":
            var f = r.toLowerCase().slice(0, 5);
            if (f !== "data-" && f !== "aria-") {
              n.removeAttribute(r);
              return;
            }
        }
        n.setAttribute(r, "" + o);
      }
  }
  function _a(n, r, o) {
    if (o === null) n.removeAttribute(r);
    else {
      switch (typeof o) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          n.removeAttribute(r);
          return;
      }
      n.setAttribute(r, "" + o);
    }
  }
  function Fi(n, r, o, f) {
    if (f === null) n.removeAttribute(o);
    else {
      switch (typeof f) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          n.removeAttribute(o);
          return;
      }
      n.setAttributeNS(r, o, "" + f);
    }
  }
  var Tc, pp;
  function jl(n) {
    if (Tc === void 0)
      try {
        throw Error();
      } catch (o) {
        var r = o.stack.trim().match(/\n( *(at )?)/);
        Tc = r && r[1] || "", pp = -1 < o.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < o.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Tc + n + pp;
  }
  var Ec = !1;
  function Dc(n, r) {
    if (!n || Ec) return "";
    Ec = !0;
    var o = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var f = {
        DetermineComponentFrameRoot: function() {
          try {
            if (r) {
              var W = function() {
                throw Error();
              };
              if (Object.defineProperty(W.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(W, []);
                } catch (z) {
                  var L = z;
                }
                Reflect.construct(n, [], W);
              } else {
                try {
                  W.call();
                } catch (z) {
                  L = z;
                }
                n.call(W.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (z) {
                L = z;
              }
              (W = n()) && typeof W.catch == "function" && W.catch(function() {
              });
            }
          } catch (z) {
            if (z && L && typeof z.stack == "string")
              return [z.stack, L.stack];
          }
          return [null, null];
        }
      };
      f.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var m = Object.getOwnPropertyDescriptor(
        f.DetermineComponentFrameRoot,
        "name"
      );
      m && m.configurable && Object.defineProperty(
        f.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var g = f.DetermineComponentFrameRoot(), v = g[0], x = g[1];
      if (v && x) {
        var C = v.split(`
`), N = x.split(`
`);
        for (m = f = 0; f < C.length && !C[f].includes("DetermineComponentFrameRoot"); )
          f++;
        for (; m < N.length && !N[m].includes(
          "DetermineComponentFrameRoot"
        ); )
          m++;
        if (f === C.length || m === N.length)
          for (f = C.length - 1, m = N.length - 1; 1 <= f && 0 <= m && C[f] !== N[m]; )
            m--;
        for (; 1 <= f && 0 <= m; f--, m--)
          if (C[f] !== N[m]) {
            if (f !== 1 || m !== 1)
              do
                if (f--, m--, 0 > m || C[f] !== N[m]) {
                  var q = `
` + C[f].replace(" at new ", " at ");
                  return n.displayName && q.includes("<anonymous>") && (q = q.replace("<anonymous>", n.displayName)), q;
                }
              while (1 <= f && 0 <= m);
            break;
          }
      }
    } finally {
      Ec = !1, Error.prepareStackTrace = o;
    }
    return (o = n ? n.displayName || n.name : "") ? jl(o) : "";
  }
  function bw(n) {
    switch (n.tag) {
      case 26:
      case 27:
      case 5:
        return jl(n.type);
      case 16:
        return jl("Lazy");
      case 13:
        return jl("Suspense");
      case 19:
        return jl("SuspenseList");
      case 0:
      case 15:
        return Dc(n.type, !1);
      case 11:
        return Dc(n.type.render, !1);
      case 1:
        return Dc(n.type, !0);
      case 31:
        return jl("Activity");
      default:
        return "";
    }
  }
  function gp(n) {
    try {
      var r = "";
      do
        r += bw(n), n = n.return;
      while (n);
      return r;
    } catch (o) {
      return `
Error generating stack: ` + o.message + `
` + o.stack;
    }
  }
  function si(n) {
    switch (typeof n) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return n;
      case "object":
        return n;
      default:
        return "";
    }
  }
  function yp(n) {
    var r = n.type;
    return (n = n.nodeName) && n.toLowerCase() === "input" && (r === "checkbox" || r === "radio");
  }
  function vw(n) {
    var r = yp(n) ? "checked" : "value", o = Object.getOwnPropertyDescriptor(
      n.constructor.prototype,
      r
    ), f = "" + n[r];
    if (!n.hasOwnProperty(r) && typeof o < "u" && typeof o.get == "function" && typeof o.set == "function") {
      var m = o.get, g = o.set;
      return Object.defineProperty(n, r, {
        configurable: !0,
        get: function() {
          return m.call(this);
        },
        set: function(v) {
          f = "" + v, g.call(this, v);
        }
      }), Object.defineProperty(n, r, {
        enumerable: o.enumerable
      }), {
        getValue: function() {
          return f;
        },
        setValue: function(v) {
          f = "" + v;
        },
        stopTracking: function() {
          n._valueTracker = null, delete n[r];
        }
      };
    }
  }
  function Ua(n) {
    n._valueTracker || (n._valueTracker = vw(n));
  }
  function bp(n) {
    if (!n) return !1;
    var r = n._valueTracker;
    if (!r) return !0;
    var o = r.getValue(), f = "";
    return n && (f = yp(n) ? n.checked ? "true" : "false" : n.value), n = f, n !== o ? (r.setValue(n), !0) : !1;
  }
  function Va(n) {
    if (n = n || (typeof document < "u" ? document : void 0), typeof n > "u") return null;
    try {
      return n.activeElement || n.body;
    } catch {
      return n.body;
    }
  }
  var Sw = /[\n"\\]/g;
  function ri(n) {
    return n.replace(
      Sw,
      function(r) {
        return "\\" + r.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Oc(n, r, o, f, m, g, v, x) {
    n.name = "", v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? n.type = v : n.removeAttribute("type"), r != null ? v === "number" ? (r === 0 && n.value === "" || n.value != r) && (n.value = "" + si(r)) : n.value !== "" + si(r) && (n.value = "" + si(r)) : v !== "submit" && v !== "reset" || n.removeAttribute("value"), r != null ? Rc(n, v, si(r)) : o != null ? Rc(n, v, si(o)) : f != null && n.removeAttribute("value"), m == null && g != null && (n.defaultChecked = !!g), m != null && (n.checked = m && typeof m != "function" && typeof m != "symbol"), x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? n.name = "" + si(x) : n.removeAttribute("name");
  }
  function vp(n, r, o, f, m, g, v, x) {
    if (g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" && (n.type = g), r != null || o != null) {
      if (!(g !== "submit" && g !== "reset" || r != null))
        return;
      o = o != null ? "" + si(o) : "", r = r != null ? "" + si(r) : o, x || r === n.value || (n.value = r), n.defaultValue = r;
    }
    f = f ?? m, f = typeof f != "function" && typeof f != "symbol" && !!f, n.checked = x ? n.checked : !!f, n.defaultChecked = !!f, v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" && (n.name = v);
  }
  function Rc(n, r, o) {
    r === "number" && Va(n.ownerDocument) === n || n.defaultValue === "" + o || (n.defaultValue = "" + o);
  }
  function Yl(n, r, o, f) {
    if (n = n.options, r) {
      r = {};
      for (var m = 0; m < o.length; m++)
        r["$" + o[m]] = !0;
      for (o = 0; o < n.length; o++)
        m = r.hasOwnProperty("$" + n[o].value), n[o].selected !== m && (n[o].selected = m), m && f && (n[o].defaultSelected = !0);
    } else {
      for (o = "" + si(o), r = null, m = 0; m < n.length; m++) {
        if (n[m].value === o) {
          n[m].selected = !0, f && (n[m].defaultSelected = !0);
          return;
        }
        r !== null || n[m].disabled || (r = n[m]);
      }
      r !== null && (r.selected = !0);
    }
  }
  function Sp(n, r, o) {
    if (r != null && (r = "" + si(r), r !== n.value && (n.value = r), o == null)) {
      n.defaultValue !== r && (n.defaultValue = r);
      return;
    }
    n.defaultValue = o != null ? "" + si(o) : "";
  }
  function xp(n, r, o, f) {
    if (r == null) {
      if (f != null) {
        if (o != null) throw Error(i(92));
        if (bt(f)) {
          if (1 < f.length) throw Error(i(93));
          f = f[0];
        }
        o = f;
      }
      o == null && (o = ""), r = o;
    }
    o = si(r), n.defaultValue = o, f = n.textContent, f === o && f !== "" && f !== null && (n.value = f);
  }
  function Gl(n, r) {
    if (r) {
      var o = n.firstChild;
      if (o && o === n.lastChild && o.nodeType === 3) {
        o.nodeValue = r;
        return;
      }
    }
    n.textContent = r;
  }
  var xw = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function wp(n, r, o) {
    var f = r.indexOf("--") === 0;
    o == null || typeof o == "boolean" || o === "" ? f ? n.setProperty(r, "") : r === "float" ? n.cssFloat = "" : n[r] = "" : f ? n.setProperty(r, o) : typeof o != "number" || o === 0 || xw.has(r) ? r === "float" ? n.cssFloat = o : n[r] = ("" + o).trim() : n[r] = o + "px";
  }
  function Ap(n, r, o) {
    if (r != null && typeof r != "object")
      throw Error(i(62));
    if (n = n.style, o != null) {
      for (var f in o)
        !o.hasOwnProperty(f) || r != null && r.hasOwnProperty(f) || (f.indexOf("--") === 0 ? n.setProperty(f, "") : f === "float" ? n.cssFloat = "" : n[f] = "");
      for (var m in r)
        f = r[m], r.hasOwnProperty(m) && o[m] !== f && wp(n, m, f);
    } else
      for (var g in r)
        r.hasOwnProperty(g) && wp(n, g, r[g]);
  }
  function Bc(n) {
    if (n.indexOf("-") === -1) return !1;
    switch (n) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var ww = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Aw = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function qa(n) {
    return Aw.test("" + n) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : n;
  }
  var Nc = null;
  function Lc(n) {
    return n = n.target || n.srcElement || window, n.correspondingUseElement && (n = n.correspondingUseElement), n.nodeType === 3 ? n.parentNode : n;
  }
  var Xl = null, Wl = null;
  function Cp(n) {
    var r = Ul(n);
    if (r && (n = r.stateNode)) {
      var o = n[ze] || null;
      t: switch (n = r.stateNode, r.type) {
        case "input":
          if (Oc(
            n,
            o.value,
            o.defaultValue,
            o.defaultValue,
            o.checked,
            o.defaultChecked,
            o.type,
            o.name
          ), r = o.name, o.type === "radio" && r != null) {
            for (o = n; o.parentNode; ) o = o.parentNode;
            for (o = o.querySelectorAll(
              'input[name="' + ri(
                "" + r
              ) + '"][type="radio"]'
            ), r = 0; r < o.length; r++) {
              var f = o[r];
              if (f !== n && f.form === n.form) {
                var m = f[ze] || null;
                if (!m) throw Error(i(90));
                Oc(
                  f,
                  m.value,
                  m.defaultValue,
                  m.defaultValue,
                  m.checked,
                  m.defaultChecked,
                  m.type,
                  m.name
                );
              }
            }
            for (r = 0; r < o.length; r++)
              f = o[r], f.form === n.form && bp(f);
          }
          break t;
        case "textarea":
          Sp(n, o.value, o.defaultValue);
          break t;
        case "select":
          r = o.value, r != null && Yl(n, !!o.multiple, r, !1);
      }
    }
  }
  var zc = !1;
  function kp(n, r, o) {
    if (zc) return n(r, o);
    zc = !0;
    try {
      var f = n(r);
      return f;
    } finally {
      if (zc = !1, (Xl !== null || Wl !== null) && (Mo(), Xl && (r = Xl, n = Wl, Wl = Xl = null, Cp(r), n)))
        for (r = 0; r < n.length; r++) Cp(n[r]);
    }
  }
  function Zs(n, r) {
    var o = n.stateNode;
    if (o === null) return null;
    var f = o[ze] || null;
    if (f === null) return null;
    o = f[r];
    t: switch (r) {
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
        (f = !f.disabled) || (n = n.type, f = !(n === "button" || n === "input" || n === "select" || n === "textarea")), n = !f;
        break t;
      default:
        n = !1;
    }
    if (n) return null;
    if (o && typeof o != "function")
      throw Error(
        i(231, r, typeof o)
      );
    return o;
  }
  var $i = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Hc = !1;
  if ($i)
    try {
      var Is = {};
      Object.defineProperty(Is, "passive", {
        get: function() {
          Hc = !0;
        }
      }), window.addEventListener("test", Is, Is), window.removeEventListener("test", Is, Is);
    } catch {
      Hc = !1;
    }
  var xn = null, _c = null, ja = null;
  function Mp() {
    if (ja) return ja;
    var n, r = _c, o = r.length, f, m = "value" in xn ? xn.value : xn.textContent, g = m.length;
    for (n = 0; n < o && r[n] === m[n]; n++) ;
    var v = o - n;
    for (f = 1; f <= v && r[o - f] === m[g - f]; f++) ;
    return ja = m.slice(n, 1 < f ? 1 - f : void 0);
  }
  function Ya(n) {
    var r = n.keyCode;
    return "charCode" in n ? (n = n.charCode, n === 0 && r === 13 && (n = 13)) : n = r, n === 10 && (n = 13), 32 <= n || n === 13 ? n : 0;
  }
  function Ga() {
    return !0;
  }
  function Tp() {
    return !1;
  }
  function He(n) {
    function r(o, f, m, g, v) {
      this._reactName = o, this._targetInst = m, this.type = f, this.nativeEvent = g, this.target = v, this.currentTarget = null;
      for (var x in n)
        n.hasOwnProperty(x) && (o = n[x], this[x] = o ? o(g) : g[x]);
      return this.isDefaultPrevented = (g.defaultPrevented != null ? g.defaultPrevented : g.returnValue === !1) ? Ga : Tp, this.isPropagationStopped = Tp, this;
    }
    return p(r.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var o = this.nativeEvent;
        o && (o.preventDefault ? o.preventDefault() : typeof o.returnValue != "unknown" && (o.returnValue = !1), this.isDefaultPrevented = Ga);
      },
      stopPropagation: function() {
        var o = this.nativeEvent;
        o && (o.stopPropagation ? o.stopPropagation() : typeof o.cancelBubble != "unknown" && (o.cancelBubble = !0), this.isPropagationStopped = Ga);
      },
      persist: function() {
      },
      isPersistent: Ga
    }), r;
  }
  var rl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(n) {
      return n.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Xa = He(rl), Ps = p({}, rl, { view: 0, detail: 0 }), Cw = He(Ps), Uc, Vc, Fs, Wa = p({}, Ps, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: jc,
    button: 0,
    buttons: 0,
    relatedTarget: function(n) {
      return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget;
    },
    movementX: function(n) {
      return "movementX" in n ? n.movementX : (n !== Fs && (Fs && n.type === "mousemove" ? (Uc = n.screenX - Fs.screenX, Vc = n.screenY - Fs.screenY) : Vc = Uc = 0, Fs = n), Uc);
    },
    movementY: function(n) {
      return "movementY" in n ? n.movementY : Vc;
    }
  }), Ep = He(Wa), kw = p({}, Wa, { dataTransfer: 0 }), Mw = He(kw), Tw = p({}, Ps, { relatedTarget: 0 }), qc = He(Tw), Ew = p({}, rl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Dw = He(Ew), Ow = p({}, rl, {
    clipboardData: function(n) {
      return "clipboardData" in n ? n.clipboardData : window.clipboardData;
    }
  }), Rw = He(Ow), Bw = p({}, rl, { data: 0 }), Dp = He(Bw), Nw = {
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
  }, Lw = {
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
  }, zw = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Hw(n) {
    var r = this.nativeEvent;
    return r.getModifierState ? r.getModifierState(n) : (n = zw[n]) ? !!r[n] : !1;
  }
  function jc() {
    return Hw;
  }
  var _w = p({}, Ps, {
    key: function(n) {
      if (n.key) {
        var r = Nw[n.key] || n.key;
        if (r !== "Unidentified") return r;
      }
      return n.type === "keypress" ? (n = Ya(n), n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? Lw[n.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: jc,
    charCode: function(n) {
      return n.type === "keypress" ? Ya(n) : 0;
    },
    keyCode: function(n) {
      return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
    },
    which: function(n) {
      return n.type === "keypress" ? Ya(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
    }
  }), Uw = He(_w), Vw = p({}, Wa, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Op = He(Vw), qw = p({}, Ps, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: jc
  }), jw = He(qw), Yw = p({}, rl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Gw = He(Yw), Xw = p({}, Wa, {
    deltaX: function(n) {
      return "deltaX" in n ? n.deltaX : "wheelDeltaX" in n ? -n.wheelDeltaX : 0;
    },
    deltaY: function(n) {
      return "deltaY" in n ? n.deltaY : "wheelDeltaY" in n ? -n.wheelDeltaY : "wheelDelta" in n ? -n.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Ww = He(Xw), Kw = p({}, rl, {
    newState: 0,
    oldState: 0
  }), Qw = He(Kw), Zw = [9, 13, 27, 32], Yc = $i && "CompositionEvent" in window, $s = null;
  $i && "documentMode" in document && ($s = document.documentMode);
  var Iw = $i && "TextEvent" in window && !$s, Rp = $i && (!Yc || $s && 8 < $s && 11 >= $s), Bp = " ", Np = !1;
  function Lp(n, r) {
    switch (n) {
      case "keyup":
        return Zw.indexOf(r.keyCode) !== -1;
      case "keydown":
        return r.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function zp(n) {
    return n = n.detail, typeof n == "object" && "data" in n ? n.data : null;
  }
  var Kl = !1;
  function Pw(n, r) {
    switch (n) {
      case "compositionend":
        return zp(r);
      case "keypress":
        return r.which !== 32 ? null : (Np = !0, Bp);
      case "textInput":
        return n = r.data, n === Bp && Np ? null : n;
      default:
        return null;
    }
  }
  function Fw(n, r) {
    if (Kl)
      return n === "compositionend" || !Yc && Lp(n, r) ? (n = Mp(), ja = _c = xn = null, Kl = !1, n) : null;
    switch (n) {
      case "paste":
        return null;
      case "keypress":
        if (!(r.ctrlKey || r.altKey || r.metaKey) || r.ctrlKey && r.altKey) {
          if (r.char && 1 < r.char.length)
            return r.char;
          if (r.which) return String.fromCharCode(r.which);
        }
        return null;
      case "compositionend":
        return Rp && r.locale !== "ko" ? null : r.data;
      default:
        return null;
    }
  }
  var $w = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Hp(n) {
    var r = n && n.nodeName && n.nodeName.toLowerCase();
    return r === "input" ? !!$w[n.type] : r === "textarea";
  }
  function _p(n, r, o, f) {
    Xl ? Wl ? Wl.push(f) : Wl = [f] : Xl = f, r = Bo(r, "onChange"), 0 < r.length && (o = new Xa(
      "onChange",
      "change",
      null,
      o,
      f
    ), n.push({ event: o, listeners: r }));
  }
  var Js = null, tr = null;
  function Jw(n) {
    yy(n, 0);
  }
  function Ka(n) {
    var r = Qs(n);
    if (bp(r)) return n;
  }
  function Up(n, r) {
    if (n === "change") return r;
  }
  var Vp = !1;
  if ($i) {
    var Gc;
    if ($i) {
      var Xc = "oninput" in document;
      if (!Xc) {
        var qp = document.createElement("div");
        qp.setAttribute("oninput", "return;"), Xc = typeof qp.oninput == "function";
      }
      Gc = Xc;
    } else Gc = !1;
    Vp = Gc && (!document.documentMode || 9 < document.documentMode);
  }
  function jp() {
    Js && (Js.detachEvent("onpropertychange", Yp), tr = Js = null);
  }
  function Yp(n) {
    if (n.propertyName === "value" && Ka(tr)) {
      var r = [];
      _p(
        r,
        tr,
        n,
        Lc(n)
      ), kp(Jw, r);
    }
  }
  function t2(n, r, o) {
    n === "focusin" ? (jp(), Js = r, tr = o, Js.attachEvent("onpropertychange", Yp)) : n === "focusout" && jp();
  }
  function e2(n) {
    if (n === "selectionchange" || n === "keyup" || n === "keydown")
      return Ka(tr);
  }
  function i2(n, r) {
    if (n === "click") return Ka(r);
  }
  function n2(n, r) {
    if (n === "input" || n === "change")
      return Ka(r);
  }
  function l2(n, r) {
    return n === r && (n !== 0 || 1 / n === 1 / r) || n !== n && r !== r;
  }
  var Ze = typeof Object.is == "function" ? Object.is : l2;
  function er(n, r) {
    if (Ze(n, r)) return !0;
    if (typeof n != "object" || n === null || typeof r != "object" || r === null)
      return !1;
    var o = Object.keys(n), f = Object.keys(r);
    if (o.length !== f.length) return !1;
    for (f = 0; f < o.length; f++) {
      var m = o[f];
      if (!vc.call(r, m) || !Ze(n[m], r[m]))
        return !1;
    }
    return !0;
  }
  function Gp(n) {
    for (; n && n.firstChild; ) n = n.firstChild;
    return n;
  }
  function Xp(n, r) {
    var o = Gp(n);
    n = 0;
    for (var f; o; ) {
      if (o.nodeType === 3) {
        if (f = n + o.textContent.length, n <= r && f >= r)
          return { node: o, offset: r - n };
        n = f;
      }
      t: {
        for (; o; ) {
          if (o.nextSibling) {
            o = o.nextSibling;
            break t;
          }
          o = o.parentNode;
        }
        o = void 0;
      }
      o = Gp(o);
    }
  }
  function Wp(n, r) {
    return n && r ? n === r ? !0 : n && n.nodeType === 3 ? !1 : r && r.nodeType === 3 ? Wp(n, r.parentNode) : "contains" in n ? n.contains(r) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(r) & 16) : !1 : !1;
  }
  function Kp(n) {
    n = n != null && n.ownerDocument != null && n.ownerDocument.defaultView != null ? n.ownerDocument.defaultView : window;
    for (var r = Va(n.document); r instanceof n.HTMLIFrameElement; ) {
      try {
        var o = typeof r.contentWindow.location.href == "string";
      } catch {
        o = !1;
      }
      if (o) n = r.contentWindow;
      else break;
      r = Va(n.document);
    }
    return r;
  }
  function Wc(n) {
    var r = n && n.nodeName && n.nodeName.toLowerCase();
    return r && (r === "input" && (n.type === "text" || n.type === "search" || n.type === "tel" || n.type === "url" || n.type === "password") || r === "textarea" || n.contentEditable === "true");
  }
  var s2 = $i && "documentMode" in document && 11 >= document.documentMode, Ql = null, Kc = null, ir = null, Qc = !1;
  function Qp(n, r, o) {
    var f = o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
    Qc || Ql == null || Ql !== Va(f) || (f = Ql, "selectionStart" in f && Wc(f) ? f = { start: f.selectionStart, end: f.selectionEnd } : (f = (f.ownerDocument && f.ownerDocument.defaultView || window).getSelection(), f = {
      anchorNode: f.anchorNode,
      anchorOffset: f.anchorOffset,
      focusNode: f.focusNode,
      focusOffset: f.focusOffset
    }), ir && er(ir, f) || (ir = f, f = Bo(Kc, "onSelect"), 0 < f.length && (r = new Xa(
      "onSelect",
      "select",
      null,
      r,
      o
    ), n.push({ event: r, listeners: f }), r.target = Ql)));
  }
  function al(n, r) {
    var o = {};
    return o[n.toLowerCase()] = r.toLowerCase(), o["Webkit" + n] = "webkit" + r, o["Moz" + n] = "moz" + r, o;
  }
  var Zl = {
    animationend: al("Animation", "AnimationEnd"),
    animationiteration: al("Animation", "AnimationIteration"),
    animationstart: al("Animation", "AnimationStart"),
    transitionrun: al("Transition", "TransitionRun"),
    transitionstart: al("Transition", "TransitionStart"),
    transitioncancel: al("Transition", "TransitionCancel"),
    transitionend: al("Transition", "TransitionEnd")
  }, Zc = {}, Zp = {};
  $i && (Zp = document.createElement("div").style, "AnimationEvent" in window || (delete Zl.animationend.animation, delete Zl.animationiteration.animation, delete Zl.animationstart.animation), "TransitionEvent" in window || delete Zl.transitionend.transition);
  function ol(n) {
    if (Zc[n]) return Zc[n];
    if (!Zl[n]) return n;
    var r = Zl[n], o;
    for (o in r)
      if (r.hasOwnProperty(o) && o in Zp)
        return Zc[n] = r[o];
    return n;
  }
  var Ip = ol("animationend"), Pp = ol("animationiteration"), Fp = ol("animationstart"), r2 = ol("transitionrun"), a2 = ol("transitionstart"), o2 = ol("transitioncancel"), $p = ol("transitionend"), Jp = /* @__PURE__ */ new Map(), Ic = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Ic.push("scrollEnd");
  function xi(n, r) {
    Jp.set(n, r), sl(r, [n]);
  }
  var tg = /* @__PURE__ */ new WeakMap();
  function ai(n, r) {
    if (typeof n == "object" && n !== null) {
      var o = tg.get(n);
      return o !== void 0 ? o : (r = {
        value: n,
        source: r,
        stack: gp(r)
      }, tg.set(n, r), r);
    }
    return {
      value: n,
      source: r,
      stack: gp(r)
    };
  }
  var oi = [], Il = 0, Pc = 0;
  function Qa() {
    for (var n = Il, r = Pc = Il = 0; r < n; ) {
      var o = oi[r];
      oi[r++] = null;
      var f = oi[r];
      oi[r++] = null;
      var m = oi[r];
      oi[r++] = null;
      var g = oi[r];
      if (oi[r++] = null, f !== null && m !== null) {
        var v = f.pending;
        v === null ? m.next = m : (m.next = v.next, v.next = m), f.pending = m;
      }
      g !== 0 && eg(o, m, g);
    }
  }
  function Za(n, r, o, f) {
    oi[Il++] = n, oi[Il++] = r, oi[Il++] = o, oi[Il++] = f, Pc |= f, n.lanes |= f, n = n.alternate, n !== null && (n.lanes |= f);
  }
  function Fc(n, r, o, f) {
    return Za(n, r, o, f), Ia(n);
  }
  function Pl(n, r) {
    return Za(n, null, null, r), Ia(n);
  }
  function eg(n, r, o) {
    n.lanes |= o;
    var f = n.alternate;
    f !== null && (f.lanes |= o);
    for (var m = !1, g = n.return; g !== null; )
      g.childLanes |= o, f = g.alternate, f !== null && (f.childLanes |= o), g.tag === 22 && (n = g.stateNode, n === null || n._visibility & 1 || (m = !0)), n = g, g = g.return;
    return n.tag === 3 ? (g = n.stateNode, m && r !== null && (m = 31 - Qe(o), n = g.hiddenUpdates, f = n[m], f === null ? n[m] = [r] : f.push(r), r.lane = o | 536870912), g) : null;
  }
  function Ia(n) {
    if (50 < Tr)
      throw Tr = 0, lh = null, Error(i(185));
    for (var r = n.return; r !== null; )
      n = r, r = n.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Fl = {};
  function u2(n, r, o, f) {
    this.tag = n, this.key = o, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = r, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = f, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ie(n, r, o, f) {
    return new u2(n, r, o, f);
  }
  function $c(n) {
    return n = n.prototype, !(!n || !n.isReactComponent);
  }
  function Ji(n, r) {
    var o = n.alternate;
    return o === null ? (o = Ie(
      n.tag,
      r,
      n.key,
      n.mode
    ), o.elementType = n.elementType, o.type = n.type, o.stateNode = n.stateNode, o.alternate = n, n.alternate = o) : (o.pendingProps = r, o.type = n.type, o.flags = 0, o.subtreeFlags = 0, o.deletions = null), o.flags = n.flags & 65011712, o.childLanes = n.childLanes, o.lanes = n.lanes, o.child = n.child, o.memoizedProps = n.memoizedProps, o.memoizedState = n.memoizedState, o.updateQueue = n.updateQueue, r = n.dependencies, o.dependencies = r === null ? null : { lanes: r.lanes, firstContext: r.firstContext }, o.sibling = n.sibling, o.index = n.index, o.ref = n.ref, o.refCleanup = n.refCleanup, o;
  }
  function ig(n, r) {
    n.flags &= 65011714;
    var o = n.alternate;
    return o === null ? (n.childLanes = 0, n.lanes = r, n.child = null, n.subtreeFlags = 0, n.memoizedProps = null, n.memoizedState = null, n.updateQueue = null, n.dependencies = null, n.stateNode = null) : (n.childLanes = o.childLanes, n.lanes = o.lanes, n.child = o.child, n.subtreeFlags = 0, n.deletions = null, n.memoizedProps = o.memoizedProps, n.memoizedState = o.memoizedState, n.updateQueue = o.updateQueue, n.type = o.type, r = o.dependencies, n.dependencies = r === null ? null : {
      lanes: r.lanes,
      firstContext: r.firstContext
    }), n;
  }
  function Pa(n, r, o, f, m, g) {
    var v = 0;
    if (f = n, typeof n == "function") $c(n) && (v = 1);
    else if (typeof n == "string")
      v = fA(
        n,
        o,
        at.current
      ) ? 26 : n === "html" || n === "head" || n === "body" ? 27 : 5;
    else
      t: switch (n) {
        case K:
          return n = Ie(31, o, r, m), n.elementType = K, n.lanes = g, n;
        case w:
          return ul(o.children, m, g, r);
        case A:
          v = 8, m |= 24;
          break;
        case k:
          return n = Ie(12, o, r, m | 2), n.elementType = k, n.lanes = g, n;
        case T:
          return n = Ie(13, o, r, m), n.elementType = T, n.lanes = g, n;
        case H:
          return n = Ie(19, o, r, m), n.elementType = H, n.lanes = g, n;
        default:
          if (typeof n == "object" && n !== null)
            switch (n.$$typeof) {
              case O:
              case V:
                v = 10;
                break t;
              case U:
                v = 9;
                break t;
              case Z:
                v = 11;
                break t;
              case R:
                v = 14;
                break t;
              case P:
                v = 16, f = null;
                break t;
            }
          v = 29, o = Error(
            i(130, n === null ? "null" : typeof n, "")
          ), f = null;
      }
    return r = Ie(v, o, r, m), r.elementType = n, r.type = f, r.lanes = g, r;
  }
  function ul(n, r, o, f) {
    return n = Ie(7, n, f, r), n.lanes = o, n;
  }
  function Jc(n, r, o) {
    return n = Ie(6, n, null, r), n.lanes = o, n;
  }
  function tf(n, r, o) {
    return r = Ie(
      4,
      n.children !== null ? n.children : [],
      n.key,
      r
    ), r.lanes = o, r.stateNode = {
      containerInfo: n.containerInfo,
      pendingChildren: null,
      implementation: n.implementation
    }, r;
  }
  var $l = [], Jl = 0, Fa = null, $a = 0, ui = [], ci = 0, cl = null, tn = 1, en = "";
  function fl(n, r) {
    $l[Jl++] = $a, $l[Jl++] = Fa, Fa = n, $a = r;
  }
  function ng(n, r, o) {
    ui[ci++] = tn, ui[ci++] = en, ui[ci++] = cl, cl = n;
    var f = tn;
    n = en;
    var m = 32 - Qe(f) - 1;
    f &= ~(1 << m), o += 1;
    var g = 32 - Qe(r) + m;
    if (30 < g) {
      var v = m - m % 5;
      g = (f & (1 << v) - 1).toString(32), f >>= v, m -= v, tn = 1 << 32 - Qe(r) + m | o << m | f, en = g + n;
    } else
      tn = 1 << g | o << m | f, en = n;
  }
  function ef(n) {
    n.return !== null && (fl(n, 1), ng(n, 1, 0));
  }
  function nf(n) {
    for (; n === Fa; )
      Fa = $l[--Jl], $l[Jl] = null, $a = $l[--Jl], $l[Jl] = null;
    for (; n === cl; )
      cl = ui[--ci], ui[ci] = null, en = ui[--ci], ui[ci] = null, tn = ui[--ci], ui[ci] = null;
  }
  var Re = null, Ft = null, Nt = !1, hl = null, Oi = !1, lf = Error(i(519));
  function dl(n) {
    var r = Error(i(418, ""));
    throw sr(ai(r, n)), lf;
  }
  function lg(n) {
    var r = n.stateNode, o = n.type, f = n.memoizedProps;
    switch (r[Ce] = n, r[ze] = f, o) {
      case "dialog":
        kt("cancel", r), kt("close", r);
        break;
      case "iframe":
      case "object":
      case "embed":
        kt("load", r);
        break;
      case "video":
      case "audio":
        for (o = 0; o < Dr.length; o++)
          kt(Dr[o], r);
        break;
      case "source":
        kt("error", r);
        break;
      case "img":
      case "image":
      case "link":
        kt("error", r), kt("load", r);
        break;
      case "details":
        kt("toggle", r);
        break;
      case "input":
        kt("invalid", r), vp(
          r,
          f.value,
          f.defaultValue,
          f.checked,
          f.defaultChecked,
          f.type,
          f.name,
          !0
        ), Ua(r);
        break;
      case "select":
        kt("invalid", r);
        break;
      case "textarea":
        kt("invalid", r), xp(r, f.value, f.defaultValue, f.children), Ua(r);
    }
    o = f.children, typeof o != "string" && typeof o != "number" && typeof o != "bigint" || r.textContent === "" + o || f.suppressHydrationWarning === !0 || xy(r.textContent, o) ? (f.popover != null && (kt("beforetoggle", r), kt("toggle", r)), f.onScroll != null && kt("scroll", r), f.onScrollEnd != null && kt("scrollend", r), f.onClick != null && (r.onclick = No), r = !0) : r = !1, r || dl(n);
  }
  function sg(n) {
    for (Re = n.return; Re; )
      switch (Re.tag) {
        case 5:
        case 13:
          Oi = !1;
          return;
        case 27:
        case 3:
          Oi = !0;
          return;
        default:
          Re = Re.return;
      }
  }
  function nr(n) {
    if (n !== Re) return !1;
    if (!Nt) return sg(n), Nt = !0, !1;
    var r = n.tag, o;
    if ((o = r !== 3 && r !== 27) && ((o = r === 5) && (o = n.type, o = !(o !== "form" && o !== "button") || Sh(n.type, n.memoizedProps)), o = !o), o && Ft && dl(n), sg(n), r === 13) {
      if (n = n.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(i(317));
      t: {
        for (n = n.nextSibling, r = 0; n; ) {
          if (n.nodeType === 8)
            if (o = n.data, o === "/$") {
              if (r === 0) {
                Ft = Ai(n.nextSibling);
                break t;
              }
              r--;
            } else
              o !== "$" && o !== "$!" && o !== "$?" || r++;
          n = n.nextSibling;
        }
        Ft = null;
      }
    } else
      r === 27 ? (r = Ft, _n(n.type) ? (n = Ch, Ch = null, Ft = n) : Ft = r) : Ft = Re ? Ai(n.stateNode.nextSibling) : null;
    return !0;
  }
  function lr() {
    Ft = Re = null, Nt = !1;
  }
  function rg() {
    var n = hl;
    return n !== null && (Ve === null ? Ve = n : Ve.push.apply(
      Ve,
      n
    ), hl = null), n;
  }
  function sr(n) {
    hl === null ? hl = [n] : hl.push(n);
  }
  var sf = Y(null), ml = null, nn = null;
  function wn(n, r, o) {
    $(sf, r._currentValue), r._currentValue = o;
  }
  function ln(n) {
    n._currentValue = sf.current, F(sf);
  }
  function rf(n, r, o) {
    for (; n !== null; ) {
      var f = n.alternate;
      if ((n.childLanes & r) !== r ? (n.childLanes |= r, f !== null && (f.childLanes |= r)) : f !== null && (f.childLanes & r) !== r && (f.childLanes |= r), n === o) break;
      n = n.return;
    }
  }
  function af(n, r, o, f) {
    var m = n.child;
    for (m !== null && (m.return = n); m !== null; ) {
      var g = m.dependencies;
      if (g !== null) {
        var v = m.child;
        g = g.firstContext;
        t: for (; g !== null; ) {
          var x = g;
          g = m;
          for (var C = 0; C < r.length; C++)
            if (x.context === r[C]) {
              g.lanes |= o, x = g.alternate, x !== null && (x.lanes |= o), rf(
                g.return,
                o,
                n
              ), f || (v = null);
              break t;
            }
          g = x.next;
        }
      } else if (m.tag === 18) {
        if (v = m.return, v === null) throw Error(i(341));
        v.lanes |= o, g = v.alternate, g !== null && (g.lanes |= o), rf(v, o, n), v = null;
      } else v = m.child;
      if (v !== null) v.return = m;
      else
        for (v = m; v !== null; ) {
          if (v === n) {
            v = null;
            break;
          }
          if (m = v.sibling, m !== null) {
            m.return = v.return, v = m;
            break;
          }
          v = v.return;
        }
      m = v;
    }
  }
  function rr(n, r, o, f) {
    n = null;
    for (var m = r, g = !1; m !== null; ) {
      if (!g) {
        if ((m.flags & 524288) !== 0) g = !0;
        else if ((m.flags & 262144) !== 0) break;
      }
      if (m.tag === 10) {
        var v = m.alternate;
        if (v === null) throw Error(i(387));
        if (v = v.memoizedProps, v !== null) {
          var x = m.type;
          Ze(m.pendingProps.value, v.value) || (n !== null ? n.push(x) : n = [x]);
        }
      } else if (m === Ae.current) {
        if (v = m.alternate, v === null) throw Error(i(387));
        v.memoizedState.memoizedState !== m.memoizedState.memoizedState && (n !== null ? n.push(zr) : n = [zr]);
      }
      m = m.return;
    }
    n !== null && af(
      r,
      n,
      o,
      f
    ), r.flags |= 262144;
  }
  function Ja(n) {
    for (n = n.firstContext; n !== null; ) {
      if (!Ze(
        n.context._currentValue,
        n.memoizedValue
      ))
        return !0;
      n = n.next;
    }
    return !1;
  }
  function pl(n) {
    ml = n, nn = null, n = n.dependencies, n !== null && (n.firstContext = null);
  }
  function ke(n) {
    return ag(ml, n);
  }
  function to(n, r) {
    return ml === null && pl(n), ag(n, r);
  }
  function ag(n, r) {
    var o = r._currentValue;
    if (r = { context: r, memoizedValue: o, next: null }, nn === null) {
      if (n === null) throw Error(i(308));
      nn = r, n.dependencies = { lanes: 0, firstContext: r }, n.flags |= 524288;
    } else nn = nn.next = r;
    return o;
  }
  var c2 = typeof AbortController < "u" ? AbortController : function() {
    var n = [], r = this.signal = {
      aborted: !1,
      addEventListener: function(o, f) {
        n.push(f);
      }
    };
    this.abort = function() {
      r.aborted = !0, n.forEach(function(o) {
        return o();
      });
    };
  }, f2 = l.unstable_scheduleCallback, h2 = l.unstable_NormalPriority, re = {
    $$typeof: V,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function of() {
    return {
      controller: new c2(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function ar(n) {
    n.refCount--, n.refCount === 0 && f2(h2, function() {
      n.controller.abort();
    });
  }
  var or = null, uf = 0, ts = 0, es = null;
  function d2(n, r) {
    if (or === null) {
      var o = or = [];
      uf = 0, ts = fh(), es = {
        status: "pending",
        value: void 0,
        then: function(f) {
          o.push(f);
        }
      };
    }
    return uf++, r.then(og, og), r;
  }
  function og() {
    if (--uf === 0 && or !== null) {
      es !== null && (es.status = "fulfilled");
      var n = or;
      or = null, ts = 0, es = null;
      for (var r = 0; r < n.length; r++) (0, n[r])();
    }
  }
  function m2(n, r) {
    var o = [], f = {
      status: "pending",
      value: null,
      reason: null,
      then: function(m) {
        o.push(m);
      }
    };
    return n.then(
      function() {
        f.status = "fulfilled", f.value = r;
        for (var m = 0; m < o.length; m++) (0, o[m])(r);
      },
      function(m) {
        for (f.status = "rejected", f.reason = m, m = 0; m < o.length; m++)
          (0, o[m])(void 0);
      }
    ), f;
  }
  var ug = _.S;
  _.S = function(n, r) {
    typeof r == "object" && r !== null && typeof r.then == "function" && d2(n, r), ug !== null && ug(n, r);
  };
  var gl = Y(null);
  function cf() {
    var n = gl.current;
    return n !== null ? n : Gt.pooledCache;
  }
  function eo(n, r) {
    r === null ? $(gl, gl.current) : $(gl, r.pool);
  }
  function cg() {
    var n = cf();
    return n === null ? null : { parent: re._currentValue, pool: n };
  }
  var ur = Error(i(460)), fg = Error(i(474)), io = Error(i(542)), ff = { then: function() {
  } };
  function hg(n) {
    return n = n.status, n === "fulfilled" || n === "rejected";
  }
  function no() {
  }
  function dg(n, r, o) {
    switch (o = n[o], o === void 0 ? n.push(r) : o !== r && (r.then(no, no), r = o), r.status) {
      case "fulfilled":
        return r.value;
      case "rejected":
        throw n = r.reason, pg(n), n;
      default:
        if (typeof r.status == "string") r.then(no, no);
        else {
          if (n = Gt, n !== null && 100 < n.shellSuspendCounter)
            throw Error(i(482));
          n = r, n.status = "pending", n.then(
            function(f) {
              if (r.status === "pending") {
                var m = r;
                m.status = "fulfilled", m.value = f;
              }
            },
            function(f) {
              if (r.status === "pending") {
                var m = r;
                m.status = "rejected", m.reason = f;
              }
            }
          );
        }
        switch (r.status) {
          case "fulfilled":
            return r.value;
          case "rejected":
            throw n = r.reason, pg(n), n;
        }
        throw cr = r, ur;
    }
  }
  var cr = null;
  function mg() {
    if (cr === null) throw Error(i(459));
    var n = cr;
    return cr = null, n;
  }
  function pg(n) {
    if (n === ur || n === io)
      throw Error(i(483));
  }
  var An = !1;
  function hf(n) {
    n.updateQueue = {
      baseState: n.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function df(n, r) {
    n = n.updateQueue, r.updateQueue === n && (r.updateQueue = {
      baseState: n.baseState,
      firstBaseUpdate: n.firstBaseUpdate,
      lastBaseUpdate: n.lastBaseUpdate,
      shared: n.shared,
      callbacks: null
    });
  }
  function Cn(n) {
    return { lane: n, tag: 0, payload: null, callback: null, next: null };
  }
  function kn(n, r, o) {
    var f = n.updateQueue;
    if (f === null) return null;
    if (f = f.shared, (Lt & 2) !== 0) {
      var m = f.pending;
      return m === null ? r.next = r : (r.next = m.next, m.next = r), f.pending = r, r = Ia(n), eg(n, null, o), r;
    }
    return Za(n, f, r, o), Ia(n);
  }
  function fr(n, r, o) {
    if (r = r.updateQueue, r !== null && (r = r.shared, (o & 4194048) !== 0)) {
      var f = r.lanes;
      f &= n.pendingLanes, o |= f, r.lanes = o, op(n, o);
    }
  }
  function mf(n, r) {
    var o = n.updateQueue, f = n.alternate;
    if (f !== null && (f = f.updateQueue, o === f)) {
      var m = null, g = null;
      if (o = o.firstBaseUpdate, o !== null) {
        do {
          var v = {
            lane: o.lane,
            tag: o.tag,
            payload: o.payload,
            callback: null,
            next: null
          };
          g === null ? m = g = v : g = g.next = v, o = o.next;
        } while (o !== null);
        g === null ? m = g = r : g = g.next = r;
      } else m = g = r;
      o = {
        baseState: f.baseState,
        firstBaseUpdate: m,
        lastBaseUpdate: g,
        shared: f.shared,
        callbacks: f.callbacks
      }, n.updateQueue = o;
      return;
    }
    n = o.lastBaseUpdate, n === null ? o.firstBaseUpdate = r : n.next = r, o.lastBaseUpdate = r;
  }
  var pf = !1;
  function hr() {
    if (pf) {
      var n = es;
      if (n !== null) throw n;
    }
  }
  function dr(n, r, o, f) {
    pf = !1;
    var m = n.updateQueue;
    An = !1;
    var g = m.firstBaseUpdate, v = m.lastBaseUpdate, x = m.shared.pending;
    if (x !== null) {
      m.shared.pending = null;
      var C = x, N = C.next;
      C.next = null, v === null ? g = N : v.next = N, v = C;
      var q = n.alternate;
      q !== null && (q = q.updateQueue, x = q.lastBaseUpdate, x !== v && (x === null ? q.firstBaseUpdate = N : x.next = N, q.lastBaseUpdate = C));
    }
    if (g !== null) {
      var W = m.baseState;
      v = 0, q = N = C = null, x = g;
      do {
        var L = x.lane & -536870913, z = L !== x.lane;
        if (z ? (Ot & L) === L : (f & L) === L) {
          L !== 0 && L === ts && (pf = !0), q !== null && (q = q.next = {
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: null,
            next: null
          });
          t: {
            var gt = n, dt = x;
            L = r;
            var Ut = o;
            switch (dt.tag) {
              case 1:
                if (gt = dt.payload, typeof gt == "function") {
                  W = gt.call(Ut, W, L);
                  break t;
                }
                W = gt;
                break t;
              case 3:
                gt.flags = gt.flags & -65537 | 128;
              case 0:
                if (gt = dt.payload, L = typeof gt == "function" ? gt.call(Ut, W, L) : gt, L == null) break t;
                W = p({}, W, L);
                break t;
              case 2:
                An = !0;
            }
          }
          L = x.callback, L !== null && (n.flags |= 64, z && (n.flags |= 8192), z = m.callbacks, z === null ? m.callbacks = [L] : z.push(L));
        } else
          z = {
            lane: L,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          }, q === null ? (N = q = z, C = W) : q = q.next = z, v |= L;
        if (x = x.next, x === null) {
          if (x = m.shared.pending, x === null)
            break;
          z = x, x = z.next, z.next = null, m.lastBaseUpdate = z, m.shared.pending = null;
        }
      } while (!0);
      q === null && (C = W), m.baseState = C, m.firstBaseUpdate = N, m.lastBaseUpdate = q, g === null && (m.shared.lanes = 0), Nn |= v, n.lanes = v, n.memoizedState = W;
    }
  }
  function gg(n, r) {
    if (typeof n != "function")
      throw Error(i(191, n));
    n.call(r);
  }
  function yg(n, r) {
    var o = n.callbacks;
    if (o !== null)
      for (n.callbacks = null, n = 0; n < o.length; n++)
        gg(o[n], r);
  }
  var is = Y(null), lo = Y(0);
  function bg(n, r) {
    n = fn, $(lo, n), $(is, r), fn = n | r.baseLanes;
  }
  function gf() {
    $(lo, fn), $(is, is.current);
  }
  function yf() {
    fn = lo.current, F(is), F(lo);
  }
  var Mn = 0, wt = null, Ht = null, le = null, so = !1, ns = !1, yl = !1, ro = 0, mr = 0, ls = null, p2 = 0;
  function te() {
    throw Error(i(321));
  }
  function bf(n, r) {
    if (r === null) return !1;
    for (var o = 0; o < r.length && o < n.length; o++)
      if (!Ze(n[o], r[o])) return !1;
    return !0;
  }
  function vf(n, r, o, f, m, g) {
    return Mn = g, wt = r, r.memoizedState = null, r.updateQueue = null, r.lanes = 0, _.H = n === null || n.memoizedState === null ? e0 : i0, yl = !1, g = o(f, m), yl = !1, ns && (g = Sg(
      r,
      o,
      f,
      m
    )), vg(n), g;
  }
  function vg(n) {
    _.H = ho;
    var r = Ht !== null && Ht.next !== null;
    if (Mn = 0, le = Ht = wt = null, so = !1, mr = 0, ls = null, r) throw Error(i(300));
    n === null || fe || (n = n.dependencies, n !== null && Ja(n) && (fe = !0));
  }
  function Sg(n, r, o, f) {
    wt = n;
    var m = 0;
    do {
      if (ns && (ls = null), mr = 0, ns = !1, 25 <= m) throw Error(i(301));
      if (m += 1, le = Ht = null, n.updateQueue != null) {
        var g = n.updateQueue;
        g.lastEffect = null, g.events = null, g.stores = null, g.memoCache != null && (g.memoCache.index = 0);
      }
      _.H = w2, g = r(o, f);
    } while (ns);
    return g;
  }
  function g2() {
    var n = _.H, r = n.useState()[0];
    return r = typeof r.then == "function" ? pr(r) : r, n = n.useState()[0], (Ht !== null ? Ht.memoizedState : null) !== n && (wt.flags |= 1024), r;
  }
  function Sf() {
    var n = ro !== 0;
    return ro = 0, n;
  }
  function xf(n, r, o) {
    r.updateQueue = n.updateQueue, r.flags &= -2053, n.lanes &= ~o;
  }
  function wf(n) {
    if (so) {
      for (n = n.memoizedState; n !== null; ) {
        var r = n.queue;
        r !== null && (r.pending = null), n = n.next;
      }
      so = !1;
    }
    Mn = 0, le = Ht = wt = null, ns = !1, mr = ro = 0, ls = null;
  }
  function _e() {
    var n = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return le === null ? wt.memoizedState = le = n : le = le.next = n, le;
  }
  function se() {
    if (Ht === null) {
      var n = wt.alternate;
      n = n !== null ? n.memoizedState : null;
    } else n = Ht.next;
    var r = le === null ? wt.memoizedState : le.next;
    if (r !== null)
      le = r, Ht = n;
    else {
      if (n === null)
        throw wt.alternate === null ? Error(i(467)) : Error(i(310));
      Ht = n, n = {
        memoizedState: Ht.memoizedState,
        baseState: Ht.baseState,
        baseQueue: Ht.baseQueue,
        queue: Ht.queue,
        next: null
      }, le === null ? wt.memoizedState = le = n : le = le.next = n;
    }
    return le;
  }
  function Af() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function pr(n) {
    var r = mr;
    return mr += 1, ls === null && (ls = []), n = dg(ls, n, r), r = wt, (le === null ? r.memoizedState : le.next) === null && (r = r.alternate, _.H = r === null || r.memoizedState === null ? e0 : i0), n;
  }
  function ao(n) {
    if (n !== null && typeof n == "object") {
      if (typeof n.then == "function") return pr(n);
      if (n.$$typeof === V) return ke(n);
    }
    throw Error(i(438, String(n)));
  }
  function Cf(n) {
    var r = null, o = wt.updateQueue;
    if (o !== null && (r = o.memoCache), r == null) {
      var f = wt.alternate;
      f !== null && (f = f.updateQueue, f !== null && (f = f.memoCache, f != null && (r = {
        data: f.data.map(function(m) {
          return m.slice();
        }),
        index: 0
      })));
    }
    if (r == null && (r = { data: [], index: 0 }), o === null && (o = Af(), wt.updateQueue = o), o.memoCache = r, o = r.data[r.index], o === void 0)
      for (o = r.data[r.index] = Array(n), f = 0; f < n; f++)
        o[f] = rt;
    return r.index++, o;
  }
  function sn(n, r) {
    return typeof r == "function" ? r(n) : r;
  }
  function oo(n) {
    var r = se();
    return kf(r, Ht, n);
  }
  function kf(n, r, o) {
    var f = n.queue;
    if (f === null) throw Error(i(311));
    f.lastRenderedReducer = o;
    var m = n.baseQueue, g = f.pending;
    if (g !== null) {
      if (m !== null) {
        var v = m.next;
        m.next = g.next, g.next = v;
      }
      r.baseQueue = m = g, f.pending = null;
    }
    if (g = n.baseState, m === null) n.memoizedState = g;
    else {
      r = m.next;
      var x = v = null, C = null, N = r, q = !1;
      do {
        var W = N.lane & -536870913;
        if (W !== N.lane ? (Ot & W) === W : (Mn & W) === W) {
          var L = N.revertLane;
          if (L === 0)
            C !== null && (C = C.next = {
              lane: 0,
              revertLane: 0,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }), W === ts && (q = !0);
          else if ((Mn & L) === L) {
            N = N.next, L === ts && (q = !0);
            continue;
          } else
            W = {
              lane: 0,
              revertLane: N.revertLane,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }, C === null ? (x = C = W, v = g) : C = C.next = W, wt.lanes |= L, Nn |= L;
          W = N.action, yl && o(g, W), g = N.hasEagerState ? N.eagerState : o(g, W);
        } else
          L = {
            lane: W,
            revertLane: N.revertLane,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          }, C === null ? (x = C = L, v = g) : C = C.next = L, wt.lanes |= W, Nn |= W;
        N = N.next;
      } while (N !== null && N !== r);
      if (C === null ? v = g : C.next = x, !Ze(g, n.memoizedState) && (fe = !0, q && (o = es, o !== null)))
        throw o;
      n.memoizedState = g, n.baseState = v, n.baseQueue = C, f.lastRenderedState = g;
    }
    return m === null && (f.lanes = 0), [n.memoizedState, f.dispatch];
  }
  function Mf(n) {
    var r = se(), o = r.queue;
    if (o === null) throw Error(i(311));
    o.lastRenderedReducer = n;
    var f = o.dispatch, m = o.pending, g = r.memoizedState;
    if (m !== null) {
      o.pending = null;
      var v = m = m.next;
      do
        g = n(g, v.action), v = v.next;
      while (v !== m);
      Ze(g, r.memoizedState) || (fe = !0), r.memoizedState = g, r.baseQueue === null && (r.baseState = g), o.lastRenderedState = g;
    }
    return [g, f];
  }
  function xg(n, r, o) {
    var f = wt, m = se(), g = Nt;
    if (g) {
      if (o === void 0) throw Error(i(407));
      o = o();
    } else o = r();
    var v = !Ze(
      (Ht || m).memoizedState,
      o
    );
    v && (m.memoizedState = o, fe = !0), m = m.queue;
    var x = Cg.bind(null, f, m, n);
    if (gr(2048, 8, x, [n]), m.getSnapshot !== r || v || le !== null && le.memoizedState.tag & 1) {
      if (f.flags |= 2048, ss(
        9,
        uo(),
        Ag.bind(
          null,
          f,
          m,
          o,
          r
        ),
        null
      ), Gt === null) throw Error(i(349));
      g || (Mn & 124) !== 0 || wg(f, r, o);
    }
    return o;
  }
  function wg(n, r, o) {
    n.flags |= 16384, n = { getSnapshot: r, value: o }, r = wt.updateQueue, r === null ? (r = Af(), wt.updateQueue = r, r.stores = [n]) : (o = r.stores, o === null ? r.stores = [n] : o.push(n));
  }
  function Ag(n, r, o, f) {
    r.value = o, r.getSnapshot = f, kg(r) && Mg(n);
  }
  function Cg(n, r, o) {
    return o(function() {
      kg(r) && Mg(n);
    });
  }
  function kg(n) {
    var r = n.getSnapshot;
    n = n.value;
    try {
      var o = r();
      return !Ze(n, o);
    } catch {
      return !0;
    }
  }
  function Mg(n) {
    var r = Pl(n, 2);
    r !== null && ti(r, n, 2);
  }
  function Tf(n) {
    var r = _e();
    if (typeof n == "function") {
      var o = n;
      if (n = o(), yl) {
        vn(!0);
        try {
          o();
        } finally {
          vn(!1);
        }
      }
    }
    return r.memoizedState = r.baseState = n, r.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: sn,
      lastRenderedState: n
    }, r;
  }
  function Tg(n, r, o, f) {
    return n.baseState = o, kf(
      n,
      Ht,
      typeof f == "function" ? f : sn
    );
  }
  function y2(n, r, o, f, m) {
    if (fo(n)) throw Error(i(485));
    if (n = r.action, n !== null) {
      var g = {
        payload: m,
        action: n,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(v) {
          g.listeners.push(v);
        }
      };
      _.T !== null ? o(!0) : g.isTransition = !1, f(g), o = r.pending, o === null ? (g.next = r.pending = g, Eg(r, g)) : (g.next = o.next, r.pending = o.next = g);
    }
  }
  function Eg(n, r) {
    var o = r.action, f = r.payload, m = n.state;
    if (r.isTransition) {
      var g = _.T, v = {};
      _.T = v;
      try {
        var x = o(m, f), C = _.S;
        C !== null && C(v, x), Dg(n, r, x);
      } catch (N) {
        Ef(n, r, N);
      } finally {
        _.T = g;
      }
    } else
      try {
        g = o(m, f), Dg(n, r, g);
      } catch (N) {
        Ef(n, r, N);
      }
  }
  function Dg(n, r, o) {
    o !== null && typeof o == "object" && typeof o.then == "function" ? o.then(
      function(f) {
        Og(n, r, f);
      },
      function(f) {
        return Ef(n, r, f);
      }
    ) : Og(n, r, o);
  }
  function Og(n, r, o) {
    r.status = "fulfilled", r.value = o, Rg(r), n.state = o, r = n.pending, r !== null && (o = r.next, o === r ? n.pending = null : (o = o.next, r.next = o, Eg(n, o)));
  }
  function Ef(n, r, o) {
    var f = n.pending;
    if (n.pending = null, f !== null) {
      f = f.next;
      do
        r.status = "rejected", r.reason = o, Rg(r), r = r.next;
      while (r !== f);
    }
    n.action = null;
  }
  function Rg(n) {
    n = n.listeners;
    for (var r = 0; r < n.length; r++) (0, n[r])();
  }
  function Bg(n, r) {
    return r;
  }
  function Ng(n, r) {
    if (Nt) {
      var o = Gt.formState;
      if (o !== null) {
        t: {
          var f = wt;
          if (Nt) {
            if (Ft) {
              e: {
                for (var m = Ft, g = Oi; m.nodeType !== 8; ) {
                  if (!g) {
                    m = null;
                    break e;
                  }
                  if (m = Ai(
                    m.nextSibling
                  ), m === null) {
                    m = null;
                    break e;
                  }
                }
                g = m.data, m = g === "F!" || g === "F" ? m : null;
              }
              if (m) {
                Ft = Ai(
                  m.nextSibling
                ), f = m.data === "F!";
                break t;
              }
            }
            dl(f);
          }
          f = !1;
        }
        f && (r = o[0]);
      }
    }
    return o = _e(), o.memoizedState = o.baseState = r, f = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Bg,
      lastRenderedState: r
    }, o.queue = f, o = $g.bind(
      null,
      wt,
      f
    ), f.dispatch = o, f = Tf(!1), g = Nf.bind(
      null,
      wt,
      !1,
      f.queue
    ), f = _e(), m = {
      state: r,
      dispatch: null,
      action: n,
      pending: null
    }, f.queue = m, o = y2.bind(
      null,
      wt,
      m,
      g,
      o
    ), m.dispatch = o, f.memoizedState = n, [r, o, !1];
  }
  function Lg(n) {
    var r = se();
    return zg(r, Ht, n);
  }
  function zg(n, r, o) {
    if (r = kf(
      n,
      r,
      Bg
    )[0], n = oo(sn)[0], typeof r == "object" && r !== null && typeof r.then == "function")
      try {
        var f = pr(r);
      } catch (v) {
        throw v === ur ? io : v;
      }
    else f = r;
    r = se();
    var m = r.queue, g = m.dispatch;
    return o !== r.memoizedState && (wt.flags |= 2048, ss(
      9,
      uo(),
      b2.bind(null, m, o),
      null
    )), [f, g, n];
  }
  function b2(n, r) {
    n.action = r;
  }
  function Hg(n) {
    var r = se(), o = Ht;
    if (o !== null)
      return zg(r, o, n);
    se(), r = r.memoizedState, o = se();
    var f = o.queue.dispatch;
    return o.memoizedState = n, [r, f, !1];
  }
  function ss(n, r, o, f) {
    return n = { tag: n, create: o, deps: f, inst: r, next: null }, r = wt.updateQueue, r === null && (r = Af(), wt.updateQueue = r), o = r.lastEffect, o === null ? r.lastEffect = n.next = n : (f = o.next, o.next = n, n.next = f, r.lastEffect = n), n;
  }
  function uo() {
    return { destroy: void 0, resource: void 0 };
  }
  function _g() {
    return se().memoizedState;
  }
  function co(n, r, o, f) {
    var m = _e();
    f = f === void 0 ? null : f, wt.flags |= n, m.memoizedState = ss(
      1 | r,
      uo(),
      o,
      f
    );
  }
  function gr(n, r, o, f) {
    var m = se();
    f = f === void 0 ? null : f;
    var g = m.memoizedState.inst;
    Ht !== null && f !== null && bf(f, Ht.memoizedState.deps) ? m.memoizedState = ss(r, g, o, f) : (wt.flags |= n, m.memoizedState = ss(
      1 | r,
      g,
      o,
      f
    ));
  }
  function Ug(n, r) {
    co(8390656, 8, n, r);
  }
  function Vg(n, r) {
    gr(2048, 8, n, r);
  }
  function qg(n, r) {
    return gr(4, 2, n, r);
  }
  function jg(n, r) {
    return gr(4, 4, n, r);
  }
  function Yg(n, r) {
    if (typeof r == "function") {
      n = n();
      var o = r(n);
      return function() {
        typeof o == "function" ? o() : r(null);
      };
    }
    if (r != null)
      return n = n(), r.current = n, function() {
        r.current = null;
      };
  }
  function Gg(n, r, o) {
    o = o != null ? o.concat([n]) : null, gr(4, 4, Yg.bind(null, r, n), o);
  }
  function Df() {
  }
  function Xg(n, r) {
    var o = se();
    r = r === void 0 ? null : r;
    var f = o.memoizedState;
    return r !== null && bf(r, f[1]) ? f[0] : (o.memoizedState = [n, r], n);
  }
  function Wg(n, r) {
    var o = se();
    r = r === void 0 ? null : r;
    var f = o.memoizedState;
    if (r !== null && bf(r, f[1]))
      return f[0];
    if (f = n(), yl) {
      vn(!0);
      try {
        n();
      } finally {
        vn(!1);
      }
    }
    return o.memoizedState = [f, r], f;
  }
  function Of(n, r, o) {
    return o === void 0 || (Mn & 1073741824) !== 0 ? n.memoizedState = r : (n.memoizedState = o, n = Z0(), wt.lanes |= n, Nn |= n, o);
  }
  function Kg(n, r, o, f) {
    return Ze(o, r) ? o : is.current !== null ? (n = Of(n, o, f), Ze(n, r) || (fe = !0), n) : (Mn & 42) === 0 ? (fe = !0, n.memoizedState = o) : (n = Z0(), wt.lanes |= n, Nn |= n, r);
  }
  function Qg(n, r, o, f, m) {
    var g = I.p;
    I.p = g !== 0 && 8 > g ? g : 8;
    var v = _.T, x = {};
    _.T = x, Nf(n, !1, r, o);
    try {
      var C = m(), N = _.S;
      if (N !== null && N(x, C), C !== null && typeof C == "object" && typeof C.then == "function") {
        var q = m2(
          C,
          f
        );
        yr(
          n,
          r,
          q,
          Je(n)
        );
      } else
        yr(
          n,
          r,
          f,
          Je(n)
        );
    } catch (W) {
      yr(
        n,
        r,
        { then: function() {
        }, status: "rejected", reason: W },
        Je()
      );
    } finally {
      I.p = g, _.T = v;
    }
  }
  function v2() {
  }
  function Rf(n, r, o, f) {
    if (n.tag !== 5) throw Error(i(476));
    var m = Zg(n).queue;
    Qg(
      n,
      m,
      r,
      lt,
      o === null ? v2 : function() {
        return Ig(n), o(f);
      }
    );
  }
  function Zg(n) {
    var r = n.memoizedState;
    if (r !== null) return r;
    r = {
      memoizedState: lt,
      baseState: lt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: sn,
        lastRenderedState: lt
      },
      next: null
    };
    var o = {};
    return r.next = {
      memoizedState: o,
      baseState: o,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: sn,
        lastRenderedState: o
      },
      next: null
    }, n.memoizedState = r, n = n.alternate, n !== null && (n.memoizedState = r), r;
  }
  function Ig(n) {
    var r = Zg(n).next.queue;
    yr(n, r, {}, Je());
  }
  function Bf() {
    return ke(zr);
  }
  function Pg() {
    return se().memoizedState;
  }
  function Fg() {
    return se().memoizedState;
  }
  function S2(n) {
    for (var r = n.return; r !== null; ) {
      switch (r.tag) {
        case 24:
        case 3:
          var o = Je();
          n = Cn(o);
          var f = kn(r, n, o);
          f !== null && (ti(f, r, o), fr(f, r, o)), r = { cache: of() }, n.payload = r;
          return;
      }
      r = r.return;
    }
  }
  function x2(n, r, o) {
    var f = Je();
    o = {
      lane: f,
      revertLane: 0,
      action: o,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, fo(n) ? Jg(r, o) : (o = Fc(n, r, o, f), o !== null && (ti(o, n, f), t0(o, r, f)));
  }
  function $g(n, r, o) {
    var f = Je();
    yr(n, r, o, f);
  }
  function yr(n, r, o, f) {
    var m = {
      lane: f,
      revertLane: 0,
      action: o,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (fo(n)) Jg(r, m);
    else {
      var g = n.alternate;
      if (n.lanes === 0 && (g === null || g.lanes === 0) && (g = r.lastRenderedReducer, g !== null))
        try {
          var v = r.lastRenderedState, x = g(v, o);
          if (m.hasEagerState = !0, m.eagerState = x, Ze(x, v))
            return Za(n, r, m, 0), Gt === null && Qa(), !1;
        } catch {
        }
      if (o = Fc(n, r, m, f), o !== null)
        return ti(o, n, f), t0(o, r, f), !0;
    }
    return !1;
  }
  function Nf(n, r, o, f) {
    if (f = {
      lane: 2,
      revertLane: fh(),
      action: f,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, fo(n)) {
      if (r) throw Error(i(479));
    } else
      r = Fc(
        n,
        o,
        f,
        2
      ), r !== null && ti(r, n, 2);
  }
  function fo(n) {
    var r = n.alternate;
    return n === wt || r !== null && r === wt;
  }
  function Jg(n, r) {
    ns = so = !0;
    var o = n.pending;
    o === null ? r.next = r : (r.next = o.next, o.next = r), n.pending = r;
  }
  function t0(n, r, o) {
    if ((o & 4194048) !== 0) {
      var f = r.lanes;
      f &= n.pendingLanes, o |= f, r.lanes = o, op(n, o);
    }
  }
  var ho = {
    readContext: ke,
    use: ao,
    useCallback: te,
    useContext: te,
    useEffect: te,
    useImperativeHandle: te,
    useLayoutEffect: te,
    useInsertionEffect: te,
    useMemo: te,
    useReducer: te,
    useRef: te,
    useState: te,
    useDebugValue: te,
    useDeferredValue: te,
    useTransition: te,
    useSyncExternalStore: te,
    useId: te,
    useHostTransitionStatus: te,
    useFormState: te,
    useActionState: te,
    useOptimistic: te,
    useMemoCache: te,
    useCacheRefresh: te
  }, e0 = {
    readContext: ke,
    use: ao,
    useCallback: function(n, r) {
      return _e().memoizedState = [
        n,
        r === void 0 ? null : r
      ], n;
    },
    useContext: ke,
    useEffect: Ug,
    useImperativeHandle: function(n, r, o) {
      o = o != null ? o.concat([n]) : null, co(
        4194308,
        4,
        Yg.bind(null, r, n),
        o
      );
    },
    useLayoutEffect: function(n, r) {
      return co(4194308, 4, n, r);
    },
    useInsertionEffect: function(n, r) {
      co(4, 2, n, r);
    },
    useMemo: function(n, r) {
      var o = _e();
      r = r === void 0 ? null : r;
      var f = n();
      if (yl) {
        vn(!0);
        try {
          n();
        } finally {
          vn(!1);
        }
      }
      return o.memoizedState = [f, r], f;
    },
    useReducer: function(n, r, o) {
      var f = _e();
      if (o !== void 0) {
        var m = o(r);
        if (yl) {
          vn(!0);
          try {
            o(r);
          } finally {
            vn(!1);
          }
        }
      } else m = r;
      return f.memoizedState = f.baseState = m, n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: n,
        lastRenderedState: m
      }, f.queue = n, n = n.dispatch = x2.bind(
        null,
        wt,
        n
      ), [f.memoizedState, n];
    },
    useRef: function(n) {
      var r = _e();
      return n = { current: n }, r.memoizedState = n;
    },
    useState: function(n) {
      n = Tf(n);
      var r = n.queue, o = $g.bind(null, wt, r);
      return r.dispatch = o, [n.memoizedState, o];
    },
    useDebugValue: Df,
    useDeferredValue: function(n, r) {
      var o = _e();
      return Of(o, n, r);
    },
    useTransition: function() {
      var n = Tf(!1);
      return n = Qg.bind(
        null,
        wt,
        n.queue,
        !0,
        !1
      ), _e().memoizedState = n, [!1, n];
    },
    useSyncExternalStore: function(n, r, o) {
      var f = wt, m = _e();
      if (Nt) {
        if (o === void 0)
          throw Error(i(407));
        o = o();
      } else {
        if (o = r(), Gt === null)
          throw Error(i(349));
        (Ot & 124) !== 0 || wg(f, r, o);
      }
      m.memoizedState = o;
      var g = { value: o, getSnapshot: r };
      return m.queue = g, Ug(Cg.bind(null, f, g, n), [
        n
      ]), f.flags |= 2048, ss(
        9,
        uo(),
        Ag.bind(
          null,
          f,
          g,
          o,
          r
        ),
        null
      ), o;
    },
    useId: function() {
      var n = _e(), r = Gt.identifierPrefix;
      if (Nt) {
        var o = en, f = tn;
        o = (f & ~(1 << 32 - Qe(f) - 1)).toString(32) + o, r = "«" + r + "R" + o, o = ro++, 0 < o && (r += "H" + o.toString(32)), r += "»";
      } else
        o = p2++, r = "«" + r + "r" + o.toString(32) + "»";
      return n.memoizedState = r;
    },
    useHostTransitionStatus: Bf,
    useFormState: Ng,
    useActionState: Ng,
    useOptimistic: function(n) {
      var r = _e();
      r.memoizedState = r.baseState = n;
      var o = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return r.queue = o, r = Nf.bind(
        null,
        wt,
        !0,
        o
      ), o.dispatch = r, [n, r];
    },
    useMemoCache: Cf,
    useCacheRefresh: function() {
      return _e().memoizedState = S2.bind(
        null,
        wt
      );
    }
  }, i0 = {
    readContext: ke,
    use: ao,
    useCallback: Xg,
    useContext: ke,
    useEffect: Vg,
    useImperativeHandle: Gg,
    useInsertionEffect: qg,
    useLayoutEffect: jg,
    useMemo: Wg,
    useReducer: oo,
    useRef: _g,
    useState: function() {
      return oo(sn);
    },
    useDebugValue: Df,
    useDeferredValue: function(n, r) {
      var o = se();
      return Kg(
        o,
        Ht.memoizedState,
        n,
        r
      );
    },
    useTransition: function() {
      var n = oo(sn)[0], r = se().memoizedState;
      return [
        typeof n == "boolean" ? n : pr(n),
        r
      ];
    },
    useSyncExternalStore: xg,
    useId: Pg,
    useHostTransitionStatus: Bf,
    useFormState: Lg,
    useActionState: Lg,
    useOptimistic: function(n, r) {
      var o = se();
      return Tg(o, Ht, n, r);
    },
    useMemoCache: Cf,
    useCacheRefresh: Fg
  }, w2 = {
    readContext: ke,
    use: ao,
    useCallback: Xg,
    useContext: ke,
    useEffect: Vg,
    useImperativeHandle: Gg,
    useInsertionEffect: qg,
    useLayoutEffect: jg,
    useMemo: Wg,
    useReducer: Mf,
    useRef: _g,
    useState: function() {
      return Mf(sn);
    },
    useDebugValue: Df,
    useDeferredValue: function(n, r) {
      var o = se();
      return Ht === null ? Of(o, n, r) : Kg(
        o,
        Ht.memoizedState,
        n,
        r
      );
    },
    useTransition: function() {
      var n = Mf(sn)[0], r = se().memoizedState;
      return [
        typeof n == "boolean" ? n : pr(n),
        r
      ];
    },
    useSyncExternalStore: xg,
    useId: Pg,
    useHostTransitionStatus: Bf,
    useFormState: Hg,
    useActionState: Hg,
    useOptimistic: function(n, r) {
      var o = se();
      return Ht !== null ? Tg(o, Ht, n, r) : (o.baseState = n, [n, o.queue.dispatch]);
    },
    useMemoCache: Cf,
    useCacheRefresh: Fg
  }, rs = null, br = 0;
  function mo(n) {
    var r = br;
    return br += 1, rs === null && (rs = []), dg(rs, n, r);
  }
  function vr(n, r) {
    r = r.props.ref, n.ref = r !== void 0 ? r : null;
  }
  function po(n, r) {
    throw r.$$typeof === y ? Error(i(525)) : (n = Object.prototype.toString.call(r), Error(
      i(
        31,
        n === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : n
      )
    ));
  }
  function n0(n) {
    var r = n._init;
    return r(n._payload);
  }
  function l0(n) {
    function r(D, E) {
      if (n) {
        var B = D.deletions;
        B === null ? (D.deletions = [E], D.flags |= 16) : B.push(E);
      }
    }
    function o(D, E) {
      if (!n) return null;
      for (; E !== null; )
        r(D, E), E = E.sibling;
      return null;
    }
    function f(D) {
      for (var E = /* @__PURE__ */ new Map(); D !== null; )
        D.key !== null ? E.set(D.key, D) : E.set(D.index, D), D = D.sibling;
      return E;
    }
    function m(D, E) {
      return D = Ji(D, E), D.index = 0, D.sibling = null, D;
    }
    function g(D, E, B) {
      return D.index = B, n ? (B = D.alternate, B !== null ? (B = B.index, B < E ? (D.flags |= 67108866, E) : B) : (D.flags |= 67108866, E)) : (D.flags |= 1048576, E);
    }
    function v(D) {
      return n && D.alternate === null && (D.flags |= 67108866), D;
    }
    function x(D, E, B, X) {
      return E === null || E.tag !== 6 ? (E = Jc(B, D.mode, X), E.return = D, E) : (E = m(E, B), E.return = D, E);
    }
    function C(D, E, B, X) {
      var st = B.type;
      return st === w ? q(
        D,
        E,
        B.props.children,
        X,
        B.key
      ) : E !== null && (E.elementType === st || typeof st == "object" && st !== null && st.$$typeof === P && n0(st) === E.type) ? (E = m(E, B.props), vr(E, B), E.return = D, E) : (E = Pa(
        B.type,
        B.key,
        B.props,
        null,
        D.mode,
        X
      ), vr(E, B), E.return = D, E);
    }
    function N(D, E, B, X) {
      return E === null || E.tag !== 4 || E.stateNode.containerInfo !== B.containerInfo || E.stateNode.implementation !== B.implementation ? (E = tf(B, D.mode, X), E.return = D, E) : (E = m(E, B.children || []), E.return = D, E);
    }
    function q(D, E, B, X, st) {
      return E === null || E.tag !== 7 ? (E = ul(
        B,
        D.mode,
        X,
        st
      ), E.return = D, E) : (E = m(E, B), E.return = D, E);
    }
    function W(D, E, B) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return E = Jc(
          "" + E,
          D.mode,
          B
        ), E.return = D, E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case b:
            return B = Pa(
              E.type,
              E.key,
              E.props,
              null,
              D.mode,
              B
            ), vr(B, E), B.return = D, B;
          case S:
            return E = tf(
              E,
              D.mode,
              B
            ), E.return = D, E;
          case P:
            var X = E._init;
            return E = X(E._payload), W(D, E, B);
        }
        if (bt(E) || et(E))
          return E = ul(
            E,
            D.mode,
            B,
            null
          ), E.return = D, E;
        if (typeof E.then == "function")
          return W(D, mo(E), B);
        if (E.$$typeof === V)
          return W(
            D,
            to(D, E),
            B
          );
        po(D, E);
      }
      return null;
    }
    function L(D, E, B, X) {
      var st = E !== null ? E.key : null;
      if (typeof B == "string" && B !== "" || typeof B == "number" || typeof B == "bigint")
        return st !== null ? null : x(D, E, "" + B, X);
      if (typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case b:
            return B.key === st ? C(D, E, B, X) : null;
          case S:
            return B.key === st ? N(D, E, B, X) : null;
          case P:
            return st = B._init, B = st(B._payload), L(D, E, B, X);
        }
        if (bt(B) || et(B))
          return st !== null ? null : q(D, E, B, X, null);
        if (typeof B.then == "function")
          return L(
            D,
            E,
            mo(B),
            X
          );
        if (B.$$typeof === V)
          return L(
            D,
            E,
            to(D, B),
            X
          );
        po(D, B);
      }
      return null;
    }
    function z(D, E, B, X, st) {
      if (typeof X == "string" && X !== "" || typeof X == "number" || typeof X == "bigint")
        return D = D.get(B) || null, x(E, D, "" + X, st);
      if (typeof X == "object" && X !== null) {
        switch (X.$$typeof) {
          case b:
            return D = D.get(
              X.key === null ? B : X.key
            ) || null, C(E, D, X, st);
          case S:
            return D = D.get(
              X.key === null ? B : X.key
            ) || null, N(E, D, X, st);
          case P:
            var At = X._init;
            return X = At(X._payload), z(
              D,
              E,
              B,
              X,
              st
            );
        }
        if (bt(X) || et(X))
          return D = D.get(B) || null, q(E, D, X, st, null);
        if (typeof X.then == "function")
          return z(
            D,
            E,
            B,
            mo(X),
            st
          );
        if (X.$$typeof === V)
          return z(
            D,
            E,
            B,
            to(E, X),
            st
          );
        po(E, X);
      }
      return null;
    }
    function gt(D, E, B, X) {
      for (var st = null, At = null, ut = E, mt = E = 0, de = null; ut !== null && mt < B.length; mt++) {
        ut.index > mt ? (de = ut, ut = null) : de = ut.sibling;
        var Bt = L(
          D,
          ut,
          B[mt],
          X
        );
        if (Bt === null) {
          ut === null && (ut = de);
          break;
        }
        n && ut && Bt.alternate === null && r(D, ut), E = g(Bt, E, mt), At === null ? st = Bt : At.sibling = Bt, At = Bt, ut = de;
      }
      if (mt === B.length)
        return o(D, ut), Nt && fl(D, mt), st;
      if (ut === null) {
        for (; mt < B.length; mt++)
          ut = W(D, B[mt], X), ut !== null && (E = g(
            ut,
            E,
            mt
          ), At === null ? st = ut : At.sibling = ut, At = ut);
        return Nt && fl(D, mt), st;
      }
      for (ut = f(ut); mt < B.length; mt++)
        de = z(
          ut,
          D,
          mt,
          B[mt],
          X
        ), de !== null && (n && de.alternate !== null && ut.delete(
          de.key === null ? mt : de.key
        ), E = g(
          de,
          E,
          mt
        ), At === null ? st = de : At.sibling = de, At = de);
      return n && ut.forEach(function(Yn) {
        return r(D, Yn);
      }), Nt && fl(D, mt), st;
    }
    function dt(D, E, B, X) {
      if (B == null) throw Error(i(151));
      for (var st = null, At = null, ut = E, mt = E = 0, de = null, Bt = B.next(); ut !== null && !Bt.done; mt++, Bt = B.next()) {
        ut.index > mt ? (de = ut, ut = null) : de = ut.sibling;
        var Yn = L(D, ut, Bt.value, X);
        if (Yn === null) {
          ut === null && (ut = de);
          break;
        }
        n && ut && Yn.alternate === null && r(D, ut), E = g(Yn, E, mt), At === null ? st = Yn : At.sibling = Yn, At = Yn, ut = de;
      }
      if (Bt.done)
        return o(D, ut), Nt && fl(D, mt), st;
      if (ut === null) {
        for (; !Bt.done; mt++, Bt = B.next())
          Bt = W(D, Bt.value, X), Bt !== null && (E = g(Bt, E, mt), At === null ? st = Bt : At.sibling = Bt, At = Bt);
        return Nt && fl(D, mt), st;
      }
      for (ut = f(ut); !Bt.done; mt++, Bt = B.next())
        Bt = z(ut, D, mt, Bt.value, X), Bt !== null && (n && Bt.alternate !== null && ut.delete(Bt.key === null ? mt : Bt.key), E = g(Bt, E, mt), At === null ? st = Bt : At.sibling = Bt, At = Bt);
      return n && ut.forEach(function(AA) {
        return r(D, AA);
      }), Nt && fl(D, mt), st;
    }
    function Ut(D, E, B, X) {
      if (typeof B == "object" && B !== null && B.type === w && B.key === null && (B = B.props.children), typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case b:
            t: {
              for (var st = B.key; E !== null; ) {
                if (E.key === st) {
                  if (st = B.type, st === w) {
                    if (E.tag === 7) {
                      o(
                        D,
                        E.sibling
                      ), X = m(
                        E,
                        B.props.children
                      ), X.return = D, D = X;
                      break t;
                    }
                  } else if (E.elementType === st || typeof st == "object" && st !== null && st.$$typeof === P && n0(st) === E.type) {
                    o(
                      D,
                      E.sibling
                    ), X = m(E, B.props), vr(X, B), X.return = D, D = X;
                    break t;
                  }
                  o(D, E);
                  break;
                } else r(D, E);
                E = E.sibling;
              }
              B.type === w ? (X = ul(
                B.props.children,
                D.mode,
                X,
                B.key
              ), X.return = D, D = X) : (X = Pa(
                B.type,
                B.key,
                B.props,
                null,
                D.mode,
                X
              ), vr(X, B), X.return = D, D = X);
            }
            return v(D);
          case S:
            t: {
              for (st = B.key; E !== null; ) {
                if (E.key === st)
                  if (E.tag === 4 && E.stateNode.containerInfo === B.containerInfo && E.stateNode.implementation === B.implementation) {
                    o(
                      D,
                      E.sibling
                    ), X = m(E, B.children || []), X.return = D, D = X;
                    break t;
                  } else {
                    o(D, E);
                    break;
                  }
                else r(D, E);
                E = E.sibling;
              }
              X = tf(B, D.mode, X), X.return = D, D = X;
            }
            return v(D);
          case P:
            return st = B._init, B = st(B._payload), Ut(
              D,
              E,
              B,
              X
            );
        }
        if (bt(B))
          return gt(
            D,
            E,
            B,
            X
          );
        if (et(B)) {
          if (st = et(B), typeof st != "function") throw Error(i(150));
          return B = st.call(B), dt(
            D,
            E,
            B,
            X
          );
        }
        if (typeof B.then == "function")
          return Ut(
            D,
            E,
            mo(B),
            X
          );
        if (B.$$typeof === V)
          return Ut(
            D,
            E,
            to(D, B),
            X
          );
        po(D, B);
      }
      return typeof B == "string" && B !== "" || typeof B == "number" || typeof B == "bigint" ? (B = "" + B, E !== null && E.tag === 6 ? (o(D, E.sibling), X = m(E, B), X.return = D, D = X) : (o(D, E), X = Jc(B, D.mode, X), X.return = D, D = X), v(D)) : o(D, E);
    }
    return function(D, E, B, X) {
      try {
        br = 0;
        var st = Ut(
          D,
          E,
          B,
          X
        );
        return rs = null, st;
      } catch (ut) {
        if (ut === ur || ut === io) throw ut;
        var At = Ie(29, ut, null, D.mode);
        return At.lanes = X, At.return = D, At;
      }
    };
  }
  var as = l0(!0), s0 = l0(!1), fi = Y(null), Ri = null;
  function Tn(n) {
    var r = n.alternate;
    $(ae, ae.current & 1), $(fi, n), Ri === null && (r === null || is.current !== null || r.memoizedState !== null) && (Ri = n);
  }
  function r0(n) {
    if (n.tag === 22) {
      if ($(ae, ae.current), $(fi, n), Ri === null) {
        var r = n.alternate;
        r !== null && r.memoizedState !== null && (Ri = n);
      }
    } else En();
  }
  function En() {
    $(ae, ae.current), $(fi, fi.current);
  }
  function rn(n) {
    F(fi), Ri === n && (Ri = null), F(ae);
  }
  var ae = Y(0);
  function go(n) {
    for (var r = n; r !== null; ) {
      if (r.tag === 13) {
        var o = r.memoizedState;
        if (o !== null && (o = o.dehydrated, o === null || o.data === "$?" || Ah(o)))
          return r;
      } else if (r.tag === 19 && r.memoizedProps.revealOrder !== void 0) {
        if ((r.flags & 128) !== 0) return r;
      } else if (r.child !== null) {
        r.child.return = r, r = r.child;
        continue;
      }
      if (r === n) break;
      for (; r.sibling === null; ) {
        if (r.return === null || r.return === n) return null;
        r = r.return;
      }
      r.sibling.return = r.return, r = r.sibling;
    }
    return null;
  }
  function Lf(n, r, o, f) {
    r = n.memoizedState, o = o(f, r), o = o == null ? r : p({}, r, o), n.memoizedState = o, n.lanes === 0 && (n.updateQueue.baseState = o);
  }
  var zf = {
    enqueueSetState: function(n, r, o) {
      n = n._reactInternals;
      var f = Je(), m = Cn(f);
      m.payload = r, o != null && (m.callback = o), r = kn(n, m, f), r !== null && (ti(r, n, f), fr(r, n, f));
    },
    enqueueReplaceState: function(n, r, o) {
      n = n._reactInternals;
      var f = Je(), m = Cn(f);
      m.tag = 1, m.payload = r, o != null && (m.callback = o), r = kn(n, m, f), r !== null && (ti(r, n, f), fr(r, n, f));
    },
    enqueueForceUpdate: function(n, r) {
      n = n._reactInternals;
      var o = Je(), f = Cn(o);
      f.tag = 2, r != null && (f.callback = r), r = kn(n, f, o), r !== null && (ti(r, n, o), fr(r, n, o));
    }
  };
  function a0(n, r, o, f, m, g, v) {
    return n = n.stateNode, typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(f, g, v) : r.prototype && r.prototype.isPureReactComponent ? !er(o, f) || !er(m, g) : !0;
  }
  function o0(n, r, o, f) {
    n = r.state, typeof r.componentWillReceiveProps == "function" && r.componentWillReceiveProps(o, f), typeof r.UNSAFE_componentWillReceiveProps == "function" && r.UNSAFE_componentWillReceiveProps(o, f), r.state !== n && zf.enqueueReplaceState(r, r.state, null);
  }
  function bl(n, r) {
    var o = r;
    if ("ref" in r) {
      o = {};
      for (var f in r)
        f !== "ref" && (o[f] = r[f]);
    }
    if (n = n.defaultProps) {
      o === r && (o = p({}, o));
      for (var m in n)
        o[m] === void 0 && (o[m] = n[m]);
    }
    return o;
  }
  var yo = typeof reportError == "function" ? reportError : function(n) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var r = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof n == "object" && n !== null && typeof n.message == "string" ? String(n.message) : String(n),
        error: n
      });
      if (!window.dispatchEvent(r)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", n);
      return;
    }
    console.error(n);
  };
  function u0(n) {
    yo(n);
  }
  function c0(n) {
    console.error(n);
  }
  function f0(n) {
    yo(n);
  }
  function bo(n, r) {
    try {
      var o = n.onUncaughtError;
      o(r.value, { componentStack: r.stack });
    } catch (f) {
      setTimeout(function() {
        throw f;
      });
    }
  }
  function h0(n, r, o) {
    try {
      var f = n.onCaughtError;
      f(o.value, {
        componentStack: o.stack,
        errorBoundary: r.tag === 1 ? r.stateNode : null
      });
    } catch (m) {
      setTimeout(function() {
        throw m;
      });
    }
  }
  function Hf(n, r, o) {
    return o = Cn(o), o.tag = 3, o.payload = { element: null }, o.callback = function() {
      bo(n, r);
    }, o;
  }
  function d0(n) {
    return n = Cn(n), n.tag = 3, n;
  }
  function m0(n, r, o, f) {
    var m = o.type.getDerivedStateFromError;
    if (typeof m == "function") {
      var g = f.value;
      n.payload = function() {
        return m(g);
      }, n.callback = function() {
        h0(r, o, f);
      };
    }
    var v = o.stateNode;
    v !== null && typeof v.componentDidCatch == "function" && (n.callback = function() {
      h0(r, o, f), typeof m != "function" && (Ln === null ? Ln = /* @__PURE__ */ new Set([this]) : Ln.add(this));
      var x = f.stack;
      this.componentDidCatch(f.value, {
        componentStack: x !== null ? x : ""
      });
    });
  }
  function A2(n, r, o, f, m) {
    if (o.flags |= 32768, f !== null && typeof f == "object" && typeof f.then == "function") {
      if (r = o.alternate, r !== null && rr(
        r,
        o,
        m,
        !0
      ), o = fi.current, o !== null) {
        switch (o.tag) {
          case 13:
            return Ri === null ? rh() : o.alternate === null && $t === 0 && ($t = 3), o.flags &= -257, o.flags |= 65536, o.lanes = m, f === ff ? o.flags |= 16384 : (r = o.updateQueue, r === null ? o.updateQueue = /* @__PURE__ */ new Set([f]) : r.add(f), oh(n, f, m)), !1;
          case 22:
            return o.flags |= 65536, f === ff ? o.flags |= 16384 : (r = o.updateQueue, r === null ? (r = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([f])
            }, o.updateQueue = r) : (o = r.retryQueue, o === null ? r.retryQueue = /* @__PURE__ */ new Set([f]) : o.add(f)), oh(n, f, m)), !1;
        }
        throw Error(i(435, o.tag));
      }
      return oh(n, f, m), rh(), !1;
    }
    if (Nt)
      return r = fi.current, r !== null ? ((r.flags & 65536) === 0 && (r.flags |= 256), r.flags |= 65536, r.lanes = m, f !== lf && (n = Error(i(422), { cause: f }), sr(ai(n, o)))) : (f !== lf && (r = Error(i(423), {
        cause: f
      }), sr(
        ai(r, o)
      )), n = n.current.alternate, n.flags |= 65536, m &= -m, n.lanes |= m, f = ai(f, o), m = Hf(
        n.stateNode,
        f,
        m
      ), mf(n, m), $t !== 4 && ($t = 2)), !1;
    var g = Error(i(520), { cause: f });
    if (g = ai(g, o), Mr === null ? Mr = [g] : Mr.push(g), $t !== 4 && ($t = 2), r === null) return !0;
    f = ai(f, o), o = r;
    do {
      switch (o.tag) {
        case 3:
          return o.flags |= 65536, n = m & -m, o.lanes |= n, n = Hf(o.stateNode, f, n), mf(o, n), !1;
        case 1:
          if (r = o.type, g = o.stateNode, (o.flags & 128) === 0 && (typeof r.getDerivedStateFromError == "function" || g !== null && typeof g.componentDidCatch == "function" && (Ln === null || !Ln.has(g))))
            return o.flags |= 65536, m &= -m, o.lanes |= m, m = d0(m), m0(
              m,
              n,
              o,
              f
            ), mf(o, m), !1;
      }
      o = o.return;
    } while (o !== null);
    return !1;
  }
  var p0 = Error(i(461)), fe = !1;
  function ge(n, r, o, f) {
    r.child = n === null ? s0(r, null, o, f) : as(
      r,
      n.child,
      o,
      f
    );
  }
  function g0(n, r, o, f, m) {
    o = o.render;
    var g = r.ref;
    if ("ref" in f) {
      var v = {};
      for (var x in f)
        x !== "ref" && (v[x] = f[x]);
    } else v = f;
    return pl(r), f = vf(
      n,
      r,
      o,
      v,
      g,
      m
    ), x = Sf(), n !== null && !fe ? (xf(n, r, m), an(n, r, m)) : (Nt && x && ef(r), r.flags |= 1, ge(n, r, f, m), r.child);
  }
  function y0(n, r, o, f, m) {
    if (n === null) {
      var g = o.type;
      return typeof g == "function" && !$c(g) && g.defaultProps === void 0 && o.compare === null ? (r.tag = 15, r.type = g, b0(
        n,
        r,
        g,
        f,
        m
      )) : (n = Pa(
        o.type,
        null,
        f,
        r,
        r.mode,
        m
      ), n.ref = r.ref, n.return = r, r.child = n);
    }
    if (g = n.child, !Xf(n, m)) {
      var v = g.memoizedProps;
      if (o = o.compare, o = o !== null ? o : er, o(v, f) && n.ref === r.ref)
        return an(n, r, m);
    }
    return r.flags |= 1, n = Ji(g, f), n.ref = r.ref, n.return = r, r.child = n;
  }
  function b0(n, r, o, f, m) {
    if (n !== null) {
      var g = n.memoizedProps;
      if (er(g, f) && n.ref === r.ref)
        if (fe = !1, r.pendingProps = f = g, Xf(n, m))
          (n.flags & 131072) !== 0 && (fe = !0);
        else
          return r.lanes = n.lanes, an(n, r, m);
    }
    return _f(
      n,
      r,
      o,
      f,
      m
    );
  }
  function v0(n, r, o) {
    var f = r.pendingProps, m = f.children, g = n !== null ? n.memoizedState : null;
    if (f.mode === "hidden") {
      if ((r.flags & 128) !== 0) {
        if (f = g !== null ? g.baseLanes | o : o, n !== null) {
          for (m = r.child = n.child, g = 0; m !== null; )
            g = g | m.lanes | m.childLanes, m = m.sibling;
          r.childLanes = g & ~f;
        } else r.childLanes = 0, r.child = null;
        return S0(
          n,
          r,
          f,
          o
        );
      }
      if ((o & 536870912) !== 0)
        r.memoizedState = { baseLanes: 0, cachePool: null }, n !== null && eo(
          r,
          g !== null ? g.cachePool : null
        ), g !== null ? bg(r, g) : gf(), r0(r);
      else
        return r.lanes = r.childLanes = 536870912, S0(
          n,
          r,
          g !== null ? g.baseLanes | o : o,
          o
        );
    } else
      g !== null ? (eo(r, g.cachePool), bg(r, g), En(), r.memoizedState = null) : (n !== null && eo(r, null), gf(), En());
    return ge(n, r, m, o), r.child;
  }
  function S0(n, r, o, f) {
    var m = cf();
    return m = m === null ? null : { parent: re._currentValue, pool: m }, r.memoizedState = {
      baseLanes: o,
      cachePool: m
    }, n !== null && eo(r, null), gf(), r0(r), n !== null && rr(n, r, f, !0), null;
  }
  function vo(n, r) {
    var o = r.ref;
    if (o === null)
      n !== null && n.ref !== null && (r.flags |= 4194816);
    else {
      if (typeof o != "function" && typeof o != "object")
        throw Error(i(284));
      (n === null || n.ref !== o) && (r.flags |= 4194816);
    }
  }
  function _f(n, r, o, f, m) {
    return pl(r), o = vf(
      n,
      r,
      o,
      f,
      void 0,
      m
    ), f = Sf(), n !== null && !fe ? (xf(n, r, m), an(n, r, m)) : (Nt && f && ef(r), r.flags |= 1, ge(n, r, o, m), r.child);
  }
  function x0(n, r, o, f, m, g) {
    return pl(r), r.updateQueue = null, o = Sg(
      r,
      f,
      o,
      m
    ), vg(n), f = Sf(), n !== null && !fe ? (xf(n, r, g), an(n, r, g)) : (Nt && f && ef(r), r.flags |= 1, ge(n, r, o, g), r.child);
  }
  function w0(n, r, o, f, m) {
    if (pl(r), r.stateNode === null) {
      var g = Fl, v = o.contextType;
      typeof v == "object" && v !== null && (g = ke(v)), g = new o(f, g), r.memoizedState = g.state !== null && g.state !== void 0 ? g.state : null, g.updater = zf, r.stateNode = g, g._reactInternals = r, g = r.stateNode, g.props = f, g.state = r.memoizedState, g.refs = {}, hf(r), v = o.contextType, g.context = typeof v == "object" && v !== null ? ke(v) : Fl, g.state = r.memoizedState, v = o.getDerivedStateFromProps, typeof v == "function" && (Lf(
        r,
        o,
        v,
        f
      ), g.state = r.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof g.getSnapshotBeforeUpdate == "function" || typeof g.UNSAFE_componentWillMount != "function" && typeof g.componentWillMount != "function" || (v = g.state, typeof g.componentWillMount == "function" && g.componentWillMount(), typeof g.UNSAFE_componentWillMount == "function" && g.UNSAFE_componentWillMount(), v !== g.state && zf.enqueueReplaceState(g, g.state, null), dr(r, f, g, m), hr(), g.state = r.memoizedState), typeof g.componentDidMount == "function" && (r.flags |= 4194308), f = !0;
    } else if (n === null) {
      g = r.stateNode;
      var x = r.memoizedProps, C = bl(o, x);
      g.props = C;
      var N = g.context, q = o.contextType;
      v = Fl, typeof q == "object" && q !== null && (v = ke(q));
      var W = o.getDerivedStateFromProps;
      q = typeof W == "function" || typeof g.getSnapshotBeforeUpdate == "function", x = r.pendingProps !== x, q || typeof g.UNSAFE_componentWillReceiveProps != "function" && typeof g.componentWillReceiveProps != "function" || (x || N !== v) && o0(
        r,
        g,
        f,
        v
      ), An = !1;
      var L = r.memoizedState;
      g.state = L, dr(r, f, g, m), hr(), N = r.memoizedState, x || L !== N || An ? (typeof W == "function" && (Lf(
        r,
        o,
        W,
        f
      ), N = r.memoizedState), (C = An || a0(
        r,
        o,
        C,
        f,
        L,
        N,
        v
      )) ? (q || typeof g.UNSAFE_componentWillMount != "function" && typeof g.componentWillMount != "function" || (typeof g.componentWillMount == "function" && g.componentWillMount(), typeof g.UNSAFE_componentWillMount == "function" && g.UNSAFE_componentWillMount()), typeof g.componentDidMount == "function" && (r.flags |= 4194308)) : (typeof g.componentDidMount == "function" && (r.flags |= 4194308), r.memoizedProps = f, r.memoizedState = N), g.props = f, g.state = N, g.context = v, f = C) : (typeof g.componentDidMount == "function" && (r.flags |= 4194308), f = !1);
    } else {
      g = r.stateNode, df(n, r), v = r.memoizedProps, q = bl(o, v), g.props = q, W = r.pendingProps, L = g.context, N = o.contextType, C = Fl, typeof N == "object" && N !== null && (C = ke(N)), x = o.getDerivedStateFromProps, (N = typeof x == "function" || typeof g.getSnapshotBeforeUpdate == "function") || typeof g.UNSAFE_componentWillReceiveProps != "function" && typeof g.componentWillReceiveProps != "function" || (v !== W || L !== C) && o0(
        r,
        g,
        f,
        C
      ), An = !1, L = r.memoizedState, g.state = L, dr(r, f, g, m), hr();
      var z = r.memoizedState;
      v !== W || L !== z || An || n !== null && n.dependencies !== null && Ja(n.dependencies) ? (typeof x == "function" && (Lf(
        r,
        o,
        x,
        f
      ), z = r.memoizedState), (q = An || a0(
        r,
        o,
        q,
        f,
        L,
        z,
        C
      ) || n !== null && n.dependencies !== null && Ja(n.dependencies)) ? (N || typeof g.UNSAFE_componentWillUpdate != "function" && typeof g.componentWillUpdate != "function" || (typeof g.componentWillUpdate == "function" && g.componentWillUpdate(f, z, C), typeof g.UNSAFE_componentWillUpdate == "function" && g.UNSAFE_componentWillUpdate(
        f,
        z,
        C
      )), typeof g.componentDidUpdate == "function" && (r.flags |= 4), typeof g.getSnapshotBeforeUpdate == "function" && (r.flags |= 1024)) : (typeof g.componentDidUpdate != "function" || v === n.memoizedProps && L === n.memoizedState || (r.flags |= 4), typeof g.getSnapshotBeforeUpdate != "function" || v === n.memoizedProps && L === n.memoizedState || (r.flags |= 1024), r.memoizedProps = f, r.memoizedState = z), g.props = f, g.state = z, g.context = C, f = q) : (typeof g.componentDidUpdate != "function" || v === n.memoizedProps && L === n.memoizedState || (r.flags |= 4), typeof g.getSnapshotBeforeUpdate != "function" || v === n.memoizedProps && L === n.memoizedState || (r.flags |= 1024), f = !1);
    }
    return g = f, vo(n, r), f = (r.flags & 128) !== 0, g || f ? (g = r.stateNode, o = f && typeof o.getDerivedStateFromError != "function" ? null : g.render(), r.flags |= 1, n !== null && f ? (r.child = as(
      r,
      n.child,
      null,
      m
    ), r.child = as(
      r,
      null,
      o,
      m
    )) : ge(n, r, o, m), r.memoizedState = g.state, n = r.child) : n = an(
      n,
      r,
      m
    ), n;
  }
  function A0(n, r, o, f) {
    return lr(), r.flags |= 256, ge(n, r, o, f), r.child;
  }
  var Uf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Vf(n) {
    return { baseLanes: n, cachePool: cg() };
  }
  function qf(n, r, o) {
    return n = n !== null ? n.childLanes & ~o : 0, r && (n |= hi), n;
  }
  function C0(n, r, o) {
    var f = r.pendingProps, m = !1, g = (r.flags & 128) !== 0, v;
    if ((v = g) || (v = n !== null && n.memoizedState === null ? !1 : (ae.current & 2) !== 0), v && (m = !0, r.flags &= -129), v = (r.flags & 32) !== 0, r.flags &= -33, n === null) {
      if (Nt) {
        if (m ? Tn(r) : En(), Nt) {
          var x = Ft, C;
          if (C = x) {
            t: {
              for (C = x, x = Oi; C.nodeType !== 8; ) {
                if (!x) {
                  x = null;
                  break t;
                }
                if (C = Ai(
                  C.nextSibling
                ), C === null) {
                  x = null;
                  break t;
                }
              }
              x = C;
            }
            x !== null ? (r.memoizedState = {
              dehydrated: x,
              treeContext: cl !== null ? { id: tn, overflow: en } : null,
              retryLane: 536870912,
              hydrationErrors: null
            }, C = Ie(
              18,
              null,
              null,
              0
            ), C.stateNode = x, C.return = r, r.child = C, Re = r, Ft = null, C = !0) : C = !1;
          }
          C || dl(r);
        }
        if (x = r.memoizedState, x !== null && (x = x.dehydrated, x !== null))
          return Ah(x) ? r.lanes = 32 : r.lanes = 536870912, null;
        rn(r);
      }
      return x = f.children, f = f.fallback, m ? (En(), m = r.mode, x = So(
        { mode: "hidden", children: x },
        m
      ), f = ul(
        f,
        m,
        o,
        null
      ), x.return = r, f.return = r, x.sibling = f, r.child = x, m = r.child, m.memoizedState = Vf(o), m.childLanes = qf(
        n,
        v,
        o
      ), r.memoizedState = Uf, f) : (Tn(r), jf(r, x));
    }
    if (C = n.memoizedState, C !== null && (x = C.dehydrated, x !== null)) {
      if (g)
        r.flags & 256 ? (Tn(r), r.flags &= -257, r = Yf(
          n,
          r,
          o
        )) : r.memoizedState !== null ? (En(), r.child = n.child, r.flags |= 128, r = null) : (En(), m = f.fallback, x = r.mode, f = So(
          { mode: "visible", children: f.children },
          x
        ), m = ul(
          m,
          x,
          o,
          null
        ), m.flags |= 2, f.return = r, m.return = r, f.sibling = m, r.child = f, as(
          r,
          n.child,
          null,
          o
        ), f = r.child, f.memoizedState = Vf(o), f.childLanes = qf(
          n,
          v,
          o
        ), r.memoizedState = Uf, r = m);
      else if (Tn(r), Ah(x)) {
        if (v = x.nextSibling && x.nextSibling.dataset, v) var N = v.dgst;
        v = N, f = Error(i(419)), f.stack = "", f.digest = v, sr({ value: f, source: null, stack: null }), r = Yf(
          n,
          r,
          o
        );
      } else if (fe || rr(n, r, o, !1), v = (o & n.childLanes) !== 0, fe || v) {
        if (v = Gt, v !== null && (f = o & -o, f = (f & 42) !== 0 ? 1 : Ac(f), f = (f & (v.suspendedLanes | o)) !== 0 ? 0 : f, f !== 0 && f !== C.retryLane))
          throw C.retryLane = f, Pl(n, f), ti(v, n, f), p0;
        x.data === "$?" || rh(), r = Yf(
          n,
          r,
          o
        );
      } else
        x.data === "$?" ? (r.flags |= 192, r.child = n.child, r = null) : (n = C.treeContext, Ft = Ai(
          x.nextSibling
        ), Re = r, Nt = !0, hl = null, Oi = !1, n !== null && (ui[ci++] = tn, ui[ci++] = en, ui[ci++] = cl, tn = n.id, en = n.overflow, cl = r), r = jf(
          r,
          f.children
        ), r.flags |= 4096);
      return r;
    }
    return m ? (En(), m = f.fallback, x = r.mode, C = n.child, N = C.sibling, f = Ji(C, {
      mode: "hidden",
      children: f.children
    }), f.subtreeFlags = C.subtreeFlags & 65011712, N !== null ? m = Ji(N, m) : (m = ul(
      m,
      x,
      o,
      null
    ), m.flags |= 2), m.return = r, f.return = r, f.sibling = m, r.child = f, f = m, m = r.child, x = n.child.memoizedState, x === null ? x = Vf(o) : (C = x.cachePool, C !== null ? (N = re._currentValue, C = C.parent !== N ? { parent: N, pool: N } : C) : C = cg(), x = {
      baseLanes: x.baseLanes | o,
      cachePool: C
    }), m.memoizedState = x, m.childLanes = qf(
      n,
      v,
      o
    ), r.memoizedState = Uf, f) : (Tn(r), o = n.child, n = o.sibling, o = Ji(o, {
      mode: "visible",
      children: f.children
    }), o.return = r, o.sibling = null, n !== null && (v = r.deletions, v === null ? (r.deletions = [n], r.flags |= 16) : v.push(n)), r.child = o, r.memoizedState = null, o);
  }
  function jf(n, r) {
    return r = So(
      { mode: "visible", children: r },
      n.mode
    ), r.return = n, n.child = r;
  }
  function So(n, r) {
    return n = Ie(22, n, null, r), n.lanes = 0, n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }, n;
  }
  function Yf(n, r, o) {
    return as(r, n.child, null, o), n = jf(
      r,
      r.pendingProps.children
    ), n.flags |= 2, r.memoizedState = null, n;
  }
  function k0(n, r, o) {
    n.lanes |= r;
    var f = n.alternate;
    f !== null && (f.lanes |= r), rf(n.return, r, o);
  }
  function Gf(n, r, o, f, m) {
    var g = n.memoizedState;
    g === null ? n.memoizedState = {
      isBackwards: r,
      rendering: null,
      renderingStartTime: 0,
      last: f,
      tail: o,
      tailMode: m
    } : (g.isBackwards = r, g.rendering = null, g.renderingStartTime = 0, g.last = f, g.tail = o, g.tailMode = m);
  }
  function M0(n, r, o) {
    var f = r.pendingProps, m = f.revealOrder, g = f.tail;
    if (ge(n, r, f.children, o), f = ae.current, (f & 2) !== 0)
      f = f & 1 | 2, r.flags |= 128;
    else {
      if (n !== null && (n.flags & 128) !== 0)
        t: for (n = r.child; n !== null; ) {
          if (n.tag === 13)
            n.memoizedState !== null && k0(n, o, r);
          else if (n.tag === 19)
            k0(n, o, r);
          else if (n.child !== null) {
            n.child.return = n, n = n.child;
            continue;
          }
          if (n === r) break t;
          for (; n.sibling === null; ) {
            if (n.return === null || n.return === r)
              break t;
            n = n.return;
          }
          n.sibling.return = n.return, n = n.sibling;
        }
      f &= 1;
    }
    switch ($(ae, f), m) {
      case "forwards":
        for (o = r.child, m = null; o !== null; )
          n = o.alternate, n !== null && go(n) === null && (m = o), o = o.sibling;
        o = m, o === null ? (m = r.child, r.child = null) : (m = o.sibling, o.sibling = null), Gf(
          r,
          !1,
          m,
          o,
          g
        );
        break;
      case "backwards":
        for (o = null, m = r.child, r.child = null; m !== null; ) {
          if (n = m.alternate, n !== null && go(n) === null) {
            r.child = m;
            break;
          }
          n = m.sibling, m.sibling = o, o = m, m = n;
        }
        Gf(
          r,
          !0,
          o,
          null,
          g
        );
        break;
      case "together":
        Gf(r, !1, null, null, void 0);
        break;
      default:
        r.memoizedState = null;
    }
    return r.child;
  }
  function an(n, r, o) {
    if (n !== null && (r.dependencies = n.dependencies), Nn |= r.lanes, (o & r.childLanes) === 0)
      if (n !== null) {
        if (rr(
          n,
          r,
          o,
          !1
        ), (o & r.childLanes) === 0)
          return null;
      } else return null;
    if (n !== null && r.child !== n.child)
      throw Error(i(153));
    if (r.child !== null) {
      for (n = r.child, o = Ji(n, n.pendingProps), r.child = o, o.return = r; n.sibling !== null; )
        n = n.sibling, o = o.sibling = Ji(n, n.pendingProps), o.return = r;
      o.sibling = null;
    }
    return r.child;
  }
  function Xf(n, r) {
    return (n.lanes & r) !== 0 ? !0 : (n = n.dependencies, !!(n !== null && Ja(n)));
  }
  function C2(n, r, o) {
    switch (r.tag) {
      case 3:
        Kt(r, r.stateNode.containerInfo), wn(r, re, n.memoizedState.cache), lr();
        break;
      case 27:
      case 5:
        bc(r);
        break;
      case 4:
        Kt(r, r.stateNode.containerInfo);
        break;
      case 10:
        wn(
          r,
          r.type,
          r.memoizedProps.value
        );
        break;
      case 13:
        var f = r.memoizedState;
        if (f !== null)
          return f.dehydrated !== null ? (Tn(r), r.flags |= 128, null) : (o & r.child.childLanes) !== 0 ? C0(n, r, o) : (Tn(r), n = an(
            n,
            r,
            o
          ), n !== null ? n.sibling : null);
        Tn(r);
        break;
      case 19:
        var m = (n.flags & 128) !== 0;
        if (f = (o & r.childLanes) !== 0, f || (rr(
          n,
          r,
          o,
          !1
        ), f = (o & r.childLanes) !== 0), m) {
          if (f)
            return M0(
              n,
              r,
              o
            );
          r.flags |= 128;
        }
        if (m = r.memoizedState, m !== null && (m.rendering = null, m.tail = null, m.lastEffect = null), $(ae, ae.current), f) break;
        return null;
      case 22:
      case 23:
        return r.lanes = 0, v0(n, r, o);
      case 24:
        wn(r, re, n.memoizedState.cache);
    }
    return an(n, r, o);
  }
  function T0(n, r, o) {
    if (n !== null)
      if (n.memoizedProps !== r.pendingProps)
        fe = !0;
      else {
        if (!Xf(n, o) && (r.flags & 128) === 0)
          return fe = !1, C2(
            n,
            r,
            o
          );
        fe = (n.flags & 131072) !== 0;
      }
    else
      fe = !1, Nt && (r.flags & 1048576) !== 0 && ng(r, $a, r.index);
    switch (r.lanes = 0, r.tag) {
      case 16:
        t: {
          n = r.pendingProps;
          var f = r.elementType, m = f._init;
          if (f = m(f._payload), r.type = f, typeof f == "function")
            $c(f) ? (n = bl(f, n), r.tag = 1, r = w0(
              null,
              r,
              f,
              n,
              o
            )) : (r.tag = 0, r = _f(
              null,
              r,
              f,
              n,
              o
            ));
          else {
            if (f != null) {
              if (m = f.$$typeof, m === Z) {
                r.tag = 11, r = g0(
                  null,
                  r,
                  f,
                  n,
                  o
                );
                break t;
              } else if (m === R) {
                r.tag = 14, r = y0(
                  null,
                  r,
                  f,
                  n,
                  o
                );
                break t;
              }
            }
            throw r = yt(f) || f, Error(i(306, r, ""));
          }
        }
        return r;
      case 0:
        return _f(
          n,
          r,
          r.type,
          r.pendingProps,
          o
        );
      case 1:
        return f = r.type, m = bl(
          f,
          r.pendingProps
        ), w0(
          n,
          r,
          f,
          m,
          o
        );
      case 3:
        t: {
          if (Kt(
            r,
            r.stateNode.containerInfo
          ), n === null) throw Error(i(387));
          f = r.pendingProps;
          var g = r.memoizedState;
          m = g.element, df(n, r), dr(r, f, null, o);
          var v = r.memoizedState;
          if (f = v.cache, wn(r, re, f), f !== g.cache && af(
            r,
            [re],
            o,
            !0
          ), hr(), f = v.element, g.isDehydrated)
            if (g = {
              element: f,
              isDehydrated: !1,
              cache: v.cache
            }, r.updateQueue.baseState = g, r.memoizedState = g, r.flags & 256) {
              r = A0(
                n,
                r,
                f,
                o
              );
              break t;
            } else if (f !== m) {
              m = ai(
                Error(i(424)),
                r
              ), sr(m), r = A0(
                n,
                r,
                f,
                o
              );
              break t;
            } else
              for (n = r.stateNode.containerInfo, n.nodeType === 9 ? n = n.body : n = n.nodeName === "HTML" ? n.ownerDocument.body : n, Ft = Ai(n.firstChild), Re = r, Nt = !0, hl = null, Oi = !0, o = s0(
                r,
                null,
                f,
                o
              ), r.child = o; o; )
                o.flags = o.flags & -3 | 4096, o = o.sibling;
          else {
            if (lr(), f === m) {
              r = an(
                n,
                r,
                o
              );
              break t;
            }
            ge(
              n,
              r,
              f,
              o
            );
          }
          r = r.child;
        }
        return r;
      case 26:
        return vo(n, r), n === null ? (o = Ry(
          r.type,
          null,
          r.pendingProps,
          null
        )) ? r.memoizedState = o : Nt || (o = r.type, n = r.pendingProps, f = Lo(
          pt.current
        ).createElement(o), f[Ce] = r, f[ze] = n, be(f, o, n), ce(f), r.stateNode = f) : r.memoizedState = Ry(
          r.type,
          n.memoizedProps,
          r.pendingProps,
          n.memoizedState
        ), null;
      case 27:
        return bc(r), n === null && Nt && (f = r.stateNode = Ey(
          r.type,
          r.pendingProps,
          pt.current
        ), Re = r, Oi = !0, m = Ft, _n(r.type) ? (Ch = m, Ft = Ai(
          f.firstChild
        )) : Ft = m), ge(
          n,
          r,
          r.pendingProps.children,
          o
        ), vo(n, r), n === null && (r.flags |= 4194304), r.child;
      case 5:
        return n === null && Nt && ((m = f = Ft) && (f = $2(
          f,
          r.type,
          r.pendingProps,
          Oi
        ), f !== null ? (r.stateNode = f, Re = r, Ft = Ai(
          f.firstChild
        ), Oi = !1, m = !0) : m = !1), m || dl(r)), bc(r), m = r.type, g = r.pendingProps, v = n !== null ? n.memoizedProps : null, f = g.children, Sh(m, g) ? f = null : v !== null && Sh(m, v) && (r.flags |= 32), r.memoizedState !== null && (m = vf(
          n,
          r,
          g2,
          null,
          null,
          o
        ), zr._currentValue = m), vo(n, r), ge(n, r, f, o), r.child;
      case 6:
        return n === null && Nt && ((n = o = Ft) && (o = J2(
          o,
          r.pendingProps,
          Oi
        ), o !== null ? (r.stateNode = o, Re = r, Ft = null, n = !0) : n = !1), n || dl(r)), null;
      case 13:
        return C0(n, r, o);
      case 4:
        return Kt(
          r,
          r.stateNode.containerInfo
        ), f = r.pendingProps, n === null ? r.child = as(
          r,
          null,
          f,
          o
        ) : ge(
          n,
          r,
          f,
          o
        ), r.child;
      case 11:
        return g0(
          n,
          r,
          r.type,
          r.pendingProps,
          o
        );
      case 7:
        return ge(
          n,
          r,
          r.pendingProps,
          o
        ), r.child;
      case 8:
        return ge(
          n,
          r,
          r.pendingProps.children,
          o
        ), r.child;
      case 12:
        return ge(
          n,
          r,
          r.pendingProps.children,
          o
        ), r.child;
      case 10:
        return f = r.pendingProps, wn(r, r.type, f.value), ge(
          n,
          r,
          f.children,
          o
        ), r.child;
      case 9:
        return m = r.type._context, f = r.pendingProps.children, pl(r), m = ke(m), f = f(m), r.flags |= 1, ge(n, r, f, o), r.child;
      case 14:
        return y0(
          n,
          r,
          r.type,
          r.pendingProps,
          o
        );
      case 15:
        return b0(
          n,
          r,
          r.type,
          r.pendingProps,
          o
        );
      case 19:
        return M0(n, r, o);
      case 31:
        return f = r.pendingProps, o = r.mode, f = {
          mode: f.mode,
          children: f.children
        }, n === null ? (o = So(
          f,
          o
        ), o.ref = r.ref, r.child = o, o.return = r, r = o) : (o = Ji(n.child, f), o.ref = r.ref, r.child = o, o.return = r, r = o), r;
      case 22:
        return v0(n, r, o);
      case 24:
        return pl(r), f = ke(re), n === null ? (m = cf(), m === null && (m = Gt, g = of(), m.pooledCache = g, g.refCount++, g !== null && (m.pooledCacheLanes |= o), m = g), r.memoizedState = {
          parent: f,
          cache: m
        }, hf(r), wn(r, re, m)) : ((n.lanes & o) !== 0 && (df(n, r), dr(r, null, null, o), hr()), m = n.memoizedState, g = r.memoizedState, m.parent !== f ? (m = { parent: f, cache: f }, r.memoizedState = m, r.lanes === 0 && (r.memoizedState = r.updateQueue.baseState = m), wn(r, re, f)) : (f = g.cache, wn(r, re, f), f !== m.cache && af(
          r,
          [re],
          o,
          !0
        ))), ge(
          n,
          r,
          r.pendingProps.children,
          o
        ), r.child;
      case 29:
        throw r.pendingProps;
    }
    throw Error(i(156, r.tag));
  }
  function on(n) {
    n.flags |= 4;
  }
  function E0(n, r) {
    if (r.type !== "stylesheet" || (r.state.loading & 4) !== 0)
      n.flags &= -16777217;
    else if (n.flags |= 16777216, !Hy(r)) {
      if (r = fi.current, r !== null && ((Ot & 4194048) === Ot ? Ri !== null : (Ot & 62914560) !== Ot && (Ot & 536870912) === 0 || r !== Ri))
        throw cr = ff, fg;
      n.flags |= 8192;
    }
  }
  function xo(n, r) {
    r !== null && (n.flags |= 4), n.flags & 16384 && (r = n.tag !== 22 ? rp() : 536870912, n.lanes |= r, fs |= r);
  }
  function Sr(n, r) {
    if (!Nt)
      switch (n.tailMode) {
        case "hidden":
          r = n.tail;
          for (var o = null; r !== null; )
            r.alternate !== null && (o = r), r = r.sibling;
          o === null ? n.tail = null : o.sibling = null;
          break;
        case "collapsed":
          o = n.tail;
          for (var f = null; o !== null; )
            o.alternate !== null && (f = o), o = o.sibling;
          f === null ? r || n.tail === null ? n.tail = null : n.tail.sibling = null : f.sibling = null;
      }
  }
  function It(n) {
    var r = n.alternate !== null && n.alternate.child === n.child, o = 0, f = 0;
    if (r)
      for (var m = n.child; m !== null; )
        o |= m.lanes | m.childLanes, f |= m.subtreeFlags & 65011712, f |= m.flags & 65011712, m.return = n, m = m.sibling;
    else
      for (m = n.child; m !== null; )
        o |= m.lanes | m.childLanes, f |= m.subtreeFlags, f |= m.flags, m.return = n, m = m.sibling;
    return n.subtreeFlags |= f, n.childLanes = o, r;
  }
  function k2(n, r, o) {
    var f = r.pendingProps;
    switch (nf(r), r.tag) {
      case 31:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return It(r), null;
      case 1:
        return It(r), null;
      case 3:
        return o = r.stateNode, f = null, n !== null && (f = n.memoizedState.cache), r.memoizedState.cache !== f && (r.flags |= 2048), ln(re), bn(), o.pendingContext && (o.context = o.pendingContext, o.pendingContext = null), (n === null || n.child === null) && (nr(r) ? on(r) : n === null || n.memoizedState.isDehydrated && (r.flags & 256) === 0 || (r.flags |= 1024, rg())), It(r), null;
      case 26:
        return o = r.memoizedState, n === null ? (on(r), o !== null ? (It(r), E0(r, o)) : (It(r), r.flags &= -16777217)) : o ? o !== n.memoizedState ? (on(r), It(r), E0(r, o)) : (It(r), r.flags &= -16777217) : (n.memoizedProps !== f && on(r), It(r), r.flags &= -16777217), null;
      case 27:
        Ra(r), o = pt.current;
        var m = r.type;
        if (n !== null && r.stateNode != null)
          n.memoizedProps !== f && on(r);
        else {
          if (!f) {
            if (r.stateNode === null)
              throw Error(i(166));
            return It(r), null;
          }
          n = at.current, nr(r) ? lg(r) : (n = Ey(m, f, o), r.stateNode = n, on(r));
        }
        return It(r), null;
      case 5:
        if (Ra(r), o = r.type, n !== null && r.stateNode != null)
          n.memoizedProps !== f && on(r);
        else {
          if (!f) {
            if (r.stateNode === null)
              throw Error(i(166));
            return It(r), null;
          }
          if (n = at.current, nr(r))
            lg(r);
          else {
            switch (m = Lo(
              pt.current
            ), n) {
              case 1:
                n = m.createElementNS(
                  "http://www.w3.org/2000/svg",
                  o
                );
                break;
              case 2:
                n = m.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  o
                );
                break;
              default:
                switch (o) {
                  case "svg":
                    n = m.createElementNS(
                      "http://www.w3.org/2000/svg",
                      o
                    );
                    break;
                  case "math":
                    n = m.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      o
                    );
                    break;
                  case "script":
                    n = m.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild);
                    break;
                  case "select":
                    n = typeof f.is == "string" ? m.createElement("select", { is: f.is }) : m.createElement("select"), f.multiple ? n.multiple = !0 : f.size && (n.size = f.size);
                    break;
                  default:
                    n = typeof f.is == "string" ? m.createElement(o, { is: f.is }) : m.createElement(o);
                }
            }
            n[Ce] = r, n[ze] = f;
            t: for (m = r.child; m !== null; ) {
              if (m.tag === 5 || m.tag === 6)
                n.appendChild(m.stateNode);
              else if (m.tag !== 4 && m.tag !== 27 && m.child !== null) {
                m.child.return = m, m = m.child;
                continue;
              }
              if (m === r) break t;
              for (; m.sibling === null; ) {
                if (m.return === null || m.return === r)
                  break t;
                m = m.return;
              }
              m.sibling.return = m.return, m = m.sibling;
            }
            r.stateNode = n;
            t: switch (be(n, o, f), o) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!f.autoFocus;
                break t;
              case "img":
                n = !0;
                break t;
              default:
                n = !1;
            }
            n && on(r);
          }
        }
        return It(r), r.flags &= -16777217, null;
      case 6:
        if (n && r.stateNode != null)
          n.memoizedProps !== f && on(r);
        else {
          if (typeof f != "string" && r.stateNode === null)
            throw Error(i(166));
          if (n = pt.current, nr(r)) {
            if (n = r.stateNode, o = r.memoizedProps, f = null, m = Re, m !== null)
              switch (m.tag) {
                case 27:
                case 5:
                  f = m.memoizedProps;
              }
            n[Ce] = r, n = !!(n.nodeValue === o || f !== null && f.suppressHydrationWarning === !0 || xy(n.nodeValue, o)), n || dl(r);
          } else
            n = Lo(n).createTextNode(
              f
            ), n[Ce] = r, r.stateNode = n;
        }
        return It(r), null;
      case 13:
        if (f = r.memoizedState, n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
          if (m = nr(r), f !== null && f.dehydrated !== null) {
            if (n === null) {
              if (!m) throw Error(i(318));
              if (m = r.memoizedState, m = m !== null ? m.dehydrated : null, !m) throw Error(i(317));
              m[Ce] = r;
            } else
              lr(), (r.flags & 128) === 0 && (r.memoizedState = null), r.flags |= 4;
            It(r), m = !1;
          } else
            m = rg(), n !== null && n.memoizedState !== null && (n.memoizedState.hydrationErrors = m), m = !0;
          if (!m)
            return r.flags & 256 ? (rn(r), r) : (rn(r), null);
        }
        if (rn(r), (r.flags & 128) !== 0)
          return r.lanes = o, r;
        if (o = f !== null, n = n !== null && n.memoizedState !== null, o) {
          f = r.child, m = null, f.alternate !== null && f.alternate.memoizedState !== null && f.alternate.memoizedState.cachePool !== null && (m = f.alternate.memoizedState.cachePool.pool);
          var g = null;
          f.memoizedState !== null && f.memoizedState.cachePool !== null && (g = f.memoizedState.cachePool.pool), g !== m && (f.flags |= 2048);
        }
        return o !== n && o && (r.child.flags |= 8192), xo(r, r.updateQueue), It(r), null;
      case 4:
        return bn(), n === null && ph(r.stateNode.containerInfo), It(r), null;
      case 10:
        return ln(r.type), It(r), null;
      case 19:
        if (F(ae), m = r.memoizedState, m === null) return It(r), null;
        if (f = (r.flags & 128) !== 0, g = m.rendering, g === null)
          if (f) Sr(m, !1);
          else {
            if ($t !== 0 || n !== null && (n.flags & 128) !== 0)
              for (n = r.child; n !== null; ) {
                if (g = go(n), g !== null) {
                  for (r.flags |= 128, Sr(m, !1), n = g.updateQueue, r.updateQueue = n, xo(r, n), r.subtreeFlags = 0, n = o, o = r.child; o !== null; )
                    ig(o, n), o = o.sibling;
                  return $(
                    ae,
                    ae.current & 1 | 2
                  ), r.child;
                }
                n = n.sibling;
              }
            m.tail !== null && Di() > Co && (r.flags |= 128, f = !0, Sr(m, !1), r.lanes = 4194304);
          }
        else {
          if (!f)
            if (n = go(g), n !== null) {
              if (r.flags |= 128, f = !0, n = n.updateQueue, r.updateQueue = n, xo(r, n), Sr(m, !0), m.tail === null && m.tailMode === "hidden" && !g.alternate && !Nt)
                return It(r), null;
            } else
              2 * Di() - m.renderingStartTime > Co && o !== 536870912 && (r.flags |= 128, f = !0, Sr(m, !1), r.lanes = 4194304);
          m.isBackwards ? (g.sibling = r.child, r.child = g) : (n = m.last, n !== null ? n.sibling = g : r.child = g, m.last = g);
        }
        return m.tail !== null ? (r = m.tail, m.rendering = r, m.tail = r.sibling, m.renderingStartTime = Di(), r.sibling = null, n = ae.current, $(ae, f ? n & 1 | 2 : n & 1), r) : (It(r), null);
      case 22:
      case 23:
        return rn(r), yf(), f = r.memoizedState !== null, n !== null ? n.memoizedState !== null !== f && (r.flags |= 8192) : f && (r.flags |= 8192), f ? (o & 536870912) !== 0 && (r.flags & 128) === 0 && (It(r), r.subtreeFlags & 6 && (r.flags |= 8192)) : It(r), o = r.updateQueue, o !== null && xo(r, o.retryQueue), o = null, n !== null && n.memoizedState !== null && n.memoizedState.cachePool !== null && (o = n.memoizedState.cachePool.pool), f = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (f = r.memoizedState.cachePool.pool), f !== o && (r.flags |= 2048), n !== null && F(gl), null;
      case 24:
        return o = null, n !== null && (o = n.memoizedState.cache), r.memoizedState.cache !== o && (r.flags |= 2048), ln(re), It(r), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(i(156, r.tag));
  }
  function M2(n, r) {
    switch (nf(r), r.tag) {
      case 1:
        return n = r.flags, n & 65536 ? (r.flags = n & -65537 | 128, r) : null;
      case 3:
        return ln(re), bn(), n = r.flags, (n & 65536) !== 0 && (n & 128) === 0 ? (r.flags = n & -65537 | 128, r) : null;
      case 26:
      case 27:
      case 5:
        return Ra(r), null;
      case 13:
        if (rn(r), n = r.memoizedState, n !== null && n.dehydrated !== null) {
          if (r.alternate === null)
            throw Error(i(340));
          lr();
        }
        return n = r.flags, n & 65536 ? (r.flags = n & -65537 | 128, r) : null;
      case 19:
        return F(ae), null;
      case 4:
        return bn(), null;
      case 10:
        return ln(r.type), null;
      case 22:
      case 23:
        return rn(r), yf(), n !== null && F(gl), n = r.flags, n & 65536 ? (r.flags = n & -65537 | 128, r) : null;
      case 24:
        return ln(re), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function D0(n, r) {
    switch (nf(r), r.tag) {
      case 3:
        ln(re), bn();
        break;
      case 26:
      case 27:
      case 5:
        Ra(r);
        break;
      case 4:
        bn();
        break;
      case 13:
        rn(r);
        break;
      case 19:
        F(ae);
        break;
      case 10:
        ln(r.type);
        break;
      case 22:
      case 23:
        rn(r), yf(), n !== null && F(gl);
        break;
      case 24:
        ln(re);
    }
  }
  function xr(n, r) {
    try {
      var o = r.updateQueue, f = o !== null ? o.lastEffect : null;
      if (f !== null) {
        var m = f.next;
        o = m;
        do {
          if ((o.tag & n) === n) {
            f = void 0;
            var g = o.create, v = o.inst;
            f = g(), v.destroy = f;
          }
          o = o.next;
        } while (o !== m);
      }
    } catch (x) {
      qt(r, r.return, x);
    }
  }
  function Dn(n, r, o) {
    try {
      var f = r.updateQueue, m = f !== null ? f.lastEffect : null;
      if (m !== null) {
        var g = m.next;
        f = g;
        do {
          if ((f.tag & n) === n) {
            var v = f.inst, x = v.destroy;
            if (x !== void 0) {
              v.destroy = void 0, m = r;
              var C = o, N = x;
              try {
                N();
              } catch (q) {
                qt(
                  m,
                  C,
                  q
                );
              }
            }
          }
          f = f.next;
        } while (f !== g);
      }
    } catch (q) {
      qt(r, r.return, q);
    }
  }
  function O0(n) {
    var r = n.updateQueue;
    if (r !== null) {
      var o = n.stateNode;
      try {
        yg(r, o);
      } catch (f) {
        qt(n, n.return, f);
      }
    }
  }
  function R0(n, r, o) {
    o.props = bl(
      n.type,
      n.memoizedProps
    ), o.state = n.memoizedState;
    try {
      o.componentWillUnmount();
    } catch (f) {
      qt(n, r, f);
    }
  }
  function wr(n, r) {
    try {
      var o = n.ref;
      if (o !== null) {
        switch (n.tag) {
          case 26:
          case 27:
          case 5:
            var f = n.stateNode;
            break;
          case 30:
            f = n.stateNode;
            break;
          default:
            f = n.stateNode;
        }
        typeof o == "function" ? n.refCleanup = o(f) : o.current = f;
      }
    } catch (m) {
      qt(n, r, m);
    }
  }
  function Bi(n, r) {
    var o = n.ref, f = n.refCleanup;
    if (o !== null)
      if (typeof f == "function")
        try {
          f();
        } catch (m) {
          qt(n, r, m);
        } finally {
          n.refCleanup = null, n = n.alternate, n != null && (n.refCleanup = null);
        }
      else if (typeof o == "function")
        try {
          o(null);
        } catch (m) {
          qt(n, r, m);
        }
      else o.current = null;
  }
  function B0(n) {
    var r = n.type, o = n.memoizedProps, f = n.stateNode;
    try {
      t: switch (r) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          o.autoFocus && f.focus();
          break t;
        case "img":
          o.src ? f.src = o.src : o.srcSet && (f.srcset = o.srcSet);
      }
    } catch (m) {
      qt(n, n.return, m);
    }
  }
  function Wf(n, r, o) {
    try {
      var f = n.stateNode;
      Q2(f, n.type, o, r), f[ze] = r;
    } catch (m) {
      qt(n, n.return, m);
    }
  }
  function N0(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 26 || n.tag === 27 && _n(n.type) || n.tag === 4;
  }
  function Kf(n) {
    t: for (; ; ) {
      for (; n.sibling === null; ) {
        if (n.return === null || N0(n.return)) return null;
        n = n.return;
      }
      for (n.sibling.return = n.return, n = n.sibling; n.tag !== 5 && n.tag !== 6 && n.tag !== 18; ) {
        if (n.tag === 27 && _n(n.type) || n.flags & 2 || n.child === null || n.tag === 4) continue t;
        n.child.return = n, n = n.child;
      }
      if (!(n.flags & 2)) return n.stateNode;
    }
  }
  function Qf(n, r, o) {
    var f = n.tag;
    if (f === 5 || f === 6)
      n = n.stateNode, r ? (o.nodeType === 9 ? o.body : o.nodeName === "HTML" ? o.ownerDocument.body : o).insertBefore(n, r) : (r = o.nodeType === 9 ? o.body : o.nodeName === "HTML" ? o.ownerDocument.body : o, r.appendChild(n), o = o._reactRootContainer, o != null || r.onclick !== null || (r.onclick = No));
    else if (f !== 4 && (f === 27 && _n(n.type) && (o = n.stateNode, r = null), n = n.child, n !== null))
      for (Qf(n, r, o), n = n.sibling; n !== null; )
        Qf(n, r, o), n = n.sibling;
  }
  function wo(n, r, o) {
    var f = n.tag;
    if (f === 5 || f === 6)
      n = n.stateNode, r ? o.insertBefore(n, r) : o.appendChild(n);
    else if (f !== 4 && (f === 27 && _n(n.type) && (o = n.stateNode), n = n.child, n !== null))
      for (wo(n, r, o), n = n.sibling; n !== null; )
        wo(n, r, o), n = n.sibling;
  }
  function L0(n) {
    var r = n.stateNode, o = n.memoizedProps;
    try {
      for (var f = n.type, m = r.attributes; m.length; )
        r.removeAttributeNode(m[0]);
      be(r, f, o), r[Ce] = n, r[ze] = o;
    } catch (g) {
      qt(n, n.return, g);
    }
  }
  var un = !1, ee = !1, Zf = !1, z0 = typeof WeakSet == "function" ? WeakSet : Set, he = null;
  function T2(n, r) {
    if (n = n.containerInfo, bh = qo, n = Kp(n), Wc(n)) {
      if ("selectionStart" in n)
        var o = {
          start: n.selectionStart,
          end: n.selectionEnd
        };
      else
        t: {
          o = (o = n.ownerDocument) && o.defaultView || window;
          var f = o.getSelection && o.getSelection();
          if (f && f.rangeCount !== 0) {
            o = f.anchorNode;
            var m = f.anchorOffset, g = f.focusNode;
            f = f.focusOffset;
            try {
              o.nodeType, g.nodeType;
            } catch {
              o = null;
              break t;
            }
            var v = 0, x = -1, C = -1, N = 0, q = 0, W = n, L = null;
            e: for (; ; ) {
              for (var z; W !== o || m !== 0 && W.nodeType !== 3 || (x = v + m), W !== g || f !== 0 && W.nodeType !== 3 || (C = v + f), W.nodeType === 3 && (v += W.nodeValue.length), (z = W.firstChild) !== null; )
                L = W, W = z;
              for (; ; ) {
                if (W === n) break e;
                if (L === o && ++N === m && (x = v), L === g && ++q === f && (C = v), (z = W.nextSibling) !== null) break;
                W = L, L = W.parentNode;
              }
              W = z;
            }
            o = x === -1 || C === -1 ? null : { start: x, end: C };
          } else o = null;
        }
      o = o || { start: 0, end: 0 };
    } else o = null;
    for (vh = { focusedElem: n, selectionRange: o }, qo = !1, he = r; he !== null; )
      if (r = he, n = r.child, (r.subtreeFlags & 1024) !== 0 && n !== null)
        n.return = r, he = n;
      else
        for (; he !== null; ) {
          switch (r = he, g = r.alternate, n = r.flags, r.tag) {
            case 0:
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((n & 1024) !== 0 && g !== null) {
                n = void 0, o = r, m = g.memoizedProps, g = g.memoizedState, f = o.stateNode;
                try {
                  var gt = bl(
                    o.type,
                    m,
                    o.elementType === o.type
                  );
                  n = f.getSnapshotBeforeUpdate(
                    gt,
                    g
                  ), f.__reactInternalSnapshotBeforeUpdate = n;
                } catch (dt) {
                  qt(
                    o,
                    o.return,
                    dt
                  );
                }
              }
              break;
            case 3:
              if ((n & 1024) !== 0) {
                if (n = r.stateNode.containerInfo, o = n.nodeType, o === 9)
                  wh(n);
                else if (o === 1)
                  switch (n.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      wh(n);
                      break;
                    default:
                      n.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((n & 1024) !== 0) throw Error(i(163));
          }
          if (n = r.sibling, n !== null) {
            n.return = r.return, he = n;
            break;
          }
          he = r.return;
        }
  }
  function H0(n, r, o) {
    var f = o.flags;
    switch (o.tag) {
      case 0:
      case 11:
      case 15:
        On(n, o), f & 4 && xr(5, o);
        break;
      case 1:
        if (On(n, o), f & 4)
          if (n = o.stateNode, r === null)
            try {
              n.componentDidMount();
            } catch (v) {
              qt(o, o.return, v);
            }
          else {
            var m = bl(
              o.type,
              r.memoizedProps
            );
            r = r.memoizedState;
            try {
              n.componentDidUpdate(
                m,
                r,
                n.__reactInternalSnapshotBeforeUpdate
              );
            } catch (v) {
              qt(
                o,
                o.return,
                v
              );
            }
          }
        f & 64 && O0(o), f & 512 && wr(o, o.return);
        break;
      case 3:
        if (On(n, o), f & 64 && (n = o.updateQueue, n !== null)) {
          if (r = null, o.child !== null)
            switch (o.child.tag) {
              case 27:
              case 5:
                r = o.child.stateNode;
                break;
              case 1:
                r = o.child.stateNode;
            }
          try {
            yg(n, r);
          } catch (v) {
            qt(o, o.return, v);
          }
        }
        break;
      case 27:
        r === null && f & 4 && L0(o);
      case 26:
      case 5:
        On(n, o), r === null && f & 4 && B0(o), f & 512 && wr(o, o.return);
        break;
      case 12:
        On(n, o);
        break;
      case 13:
        On(n, o), f & 4 && V0(n, o), f & 64 && (n = o.memoizedState, n !== null && (n = n.dehydrated, n !== null && (o = H2.bind(
          null,
          o
        ), tA(n, o))));
        break;
      case 22:
        if (f = o.memoizedState !== null || un, !f) {
          r = r !== null && r.memoizedState !== null || ee, m = un;
          var g = ee;
          un = f, (ee = r) && !g ? Rn(
            n,
            o,
            (o.subtreeFlags & 8772) !== 0
          ) : On(n, o), un = m, ee = g;
        }
        break;
      case 30:
        break;
      default:
        On(n, o);
    }
  }
  function _0(n) {
    var r = n.alternate;
    r !== null && (n.alternate = null, _0(r)), n.child = null, n.deletions = null, n.sibling = null, n.tag === 5 && (r = n.stateNode, r !== null && Mc(r)), n.stateNode = null, n.return = null, n.dependencies = null, n.memoizedProps = null, n.memoizedState = null, n.pendingProps = null, n.stateNode = null, n.updateQueue = null;
  }
  var Qt = null, Ue = !1;
  function cn(n, r, o) {
    for (o = o.child; o !== null; )
      U0(n, r, o), o = o.sibling;
  }
  function U0(n, r, o) {
    if (Ke && typeof Ke.onCommitFiberUnmount == "function")
      try {
        Ke.onCommitFiberUnmount(Gs, o);
      } catch {
      }
    switch (o.tag) {
      case 26:
        ee || Bi(o, r), cn(
          n,
          r,
          o
        ), o.memoizedState ? o.memoizedState.count-- : o.stateNode && (o = o.stateNode, o.parentNode.removeChild(o));
        break;
      case 27:
        ee || Bi(o, r);
        var f = Qt, m = Ue;
        _n(o.type) && (Qt = o.stateNode, Ue = !1), cn(
          n,
          r,
          o
        ), Rr(o.stateNode), Qt = f, Ue = m;
        break;
      case 5:
        ee || Bi(o, r);
      case 6:
        if (f = Qt, m = Ue, Qt = null, cn(
          n,
          r,
          o
        ), Qt = f, Ue = m, Qt !== null)
          if (Ue)
            try {
              (Qt.nodeType === 9 ? Qt.body : Qt.nodeName === "HTML" ? Qt.ownerDocument.body : Qt).removeChild(o.stateNode);
            } catch (g) {
              qt(
                o,
                r,
                g
              );
            }
          else
            try {
              Qt.removeChild(o.stateNode);
            } catch (g) {
              qt(
                o,
                r,
                g
              );
            }
        break;
      case 18:
        Qt !== null && (Ue ? (n = Qt, My(
          n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n,
          o.stateNode
        ), Vr(n)) : My(Qt, o.stateNode));
        break;
      case 4:
        f = Qt, m = Ue, Qt = o.stateNode.containerInfo, Ue = !0, cn(
          n,
          r,
          o
        ), Qt = f, Ue = m;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ee || Dn(2, o, r), ee || Dn(4, o, r), cn(
          n,
          r,
          o
        );
        break;
      case 1:
        ee || (Bi(o, r), f = o.stateNode, typeof f.componentWillUnmount == "function" && R0(
          o,
          r,
          f
        )), cn(
          n,
          r,
          o
        );
        break;
      case 21:
        cn(
          n,
          r,
          o
        );
        break;
      case 22:
        ee = (f = ee) || o.memoizedState !== null, cn(
          n,
          r,
          o
        ), ee = f;
        break;
      default:
        cn(
          n,
          r,
          o
        );
    }
  }
  function V0(n, r) {
    if (r.memoizedState === null && (n = r.alternate, n !== null && (n = n.memoizedState, n !== null && (n = n.dehydrated, n !== null))))
      try {
        Vr(n);
      } catch (o) {
        qt(r, r.return, o);
      }
  }
  function E2(n) {
    switch (n.tag) {
      case 13:
      case 19:
        var r = n.stateNode;
        return r === null && (r = n.stateNode = new z0()), r;
      case 22:
        return n = n.stateNode, r = n._retryCache, r === null && (r = n._retryCache = new z0()), r;
      default:
        throw Error(i(435, n.tag));
    }
  }
  function If(n, r) {
    var o = E2(n);
    r.forEach(function(f) {
      var m = _2.bind(null, n, f);
      o.has(f) || (o.add(f), f.then(m, m));
    });
  }
  function Pe(n, r) {
    var o = r.deletions;
    if (o !== null)
      for (var f = 0; f < o.length; f++) {
        var m = o[f], g = n, v = r, x = v;
        t: for (; x !== null; ) {
          switch (x.tag) {
            case 27:
              if (_n(x.type)) {
                Qt = x.stateNode, Ue = !1;
                break t;
              }
              break;
            case 5:
              Qt = x.stateNode, Ue = !1;
              break t;
            case 3:
            case 4:
              Qt = x.stateNode.containerInfo, Ue = !0;
              break t;
          }
          x = x.return;
        }
        if (Qt === null) throw Error(i(160));
        U0(g, v, m), Qt = null, Ue = !1, g = m.alternate, g !== null && (g.return = null), m.return = null;
      }
    if (r.subtreeFlags & 13878)
      for (r = r.child; r !== null; )
        q0(r, n), r = r.sibling;
  }
  var wi = null;
  function q0(n, r) {
    var o = n.alternate, f = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Pe(r, n), Fe(n), f & 4 && (Dn(3, n, n.return), xr(3, n), Dn(5, n, n.return));
        break;
      case 1:
        Pe(r, n), Fe(n), f & 512 && (ee || o === null || Bi(o, o.return)), f & 64 && un && (n = n.updateQueue, n !== null && (f = n.callbacks, f !== null && (o = n.shared.hiddenCallbacks, n.shared.hiddenCallbacks = o === null ? f : o.concat(f))));
        break;
      case 26:
        var m = wi;
        if (Pe(r, n), Fe(n), f & 512 && (ee || o === null || Bi(o, o.return)), f & 4) {
          var g = o !== null ? o.memoizedState : null;
          if (f = n.memoizedState, o === null)
            if (f === null)
              if (n.stateNode === null) {
                t: {
                  f = n.type, o = n.memoizedProps, m = m.ownerDocument || m;
                  e: switch (f) {
                    case "title":
                      g = m.getElementsByTagName("title")[0], (!g || g[Ks] || g[Ce] || g.namespaceURI === "http://www.w3.org/2000/svg" || g.hasAttribute("itemprop")) && (g = m.createElement(f), m.head.insertBefore(
                        g,
                        m.querySelector("head > title")
                      )), be(g, f, o), g[Ce] = n, ce(g), f = g;
                      break t;
                    case "link":
                      var v = Ly(
                        "link",
                        "href",
                        m
                      ).get(f + (o.href || ""));
                      if (v) {
                        for (var x = 0; x < v.length; x++)
                          if (g = v[x], g.getAttribute("href") === (o.href == null || o.href === "" ? null : o.href) && g.getAttribute("rel") === (o.rel == null ? null : o.rel) && g.getAttribute("title") === (o.title == null ? null : o.title) && g.getAttribute("crossorigin") === (o.crossOrigin == null ? null : o.crossOrigin)) {
                            v.splice(x, 1);
                            break e;
                          }
                      }
                      g = m.createElement(f), be(g, f, o), m.head.appendChild(g);
                      break;
                    case "meta":
                      if (v = Ly(
                        "meta",
                        "content",
                        m
                      ).get(f + (o.content || ""))) {
                        for (x = 0; x < v.length; x++)
                          if (g = v[x], g.getAttribute("content") === (o.content == null ? null : "" + o.content) && g.getAttribute("name") === (o.name == null ? null : o.name) && g.getAttribute("property") === (o.property == null ? null : o.property) && g.getAttribute("http-equiv") === (o.httpEquiv == null ? null : o.httpEquiv) && g.getAttribute("charset") === (o.charSet == null ? null : o.charSet)) {
                            v.splice(x, 1);
                            break e;
                          }
                      }
                      g = m.createElement(f), be(g, f, o), m.head.appendChild(g);
                      break;
                    default:
                      throw Error(i(468, f));
                  }
                  g[Ce] = n, ce(g), f = g;
                }
                n.stateNode = f;
              } else
                zy(
                  m,
                  n.type,
                  n.stateNode
                );
            else
              n.stateNode = Ny(
                m,
                f,
                n.memoizedProps
              );
          else
            g !== f ? (g === null ? o.stateNode !== null && (o = o.stateNode, o.parentNode.removeChild(o)) : g.count--, f === null ? zy(
              m,
              n.type,
              n.stateNode
            ) : Ny(
              m,
              f,
              n.memoizedProps
            )) : f === null && n.stateNode !== null && Wf(
              n,
              n.memoizedProps,
              o.memoizedProps
            );
        }
        break;
      case 27:
        Pe(r, n), Fe(n), f & 512 && (ee || o === null || Bi(o, o.return)), o !== null && f & 4 && Wf(
          n,
          n.memoizedProps,
          o.memoizedProps
        );
        break;
      case 5:
        if (Pe(r, n), Fe(n), f & 512 && (ee || o === null || Bi(o, o.return)), n.flags & 32) {
          m = n.stateNode;
          try {
            Gl(m, "");
          } catch (z) {
            qt(n, n.return, z);
          }
        }
        f & 4 && n.stateNode != null && (m = n.memoizedProps, Wf(
          n,
          m,
          o !== null ? o.memoizedProps : m
        )), f & 1024 && (Zf = !0);
        break;
      case 6:
        if (Pe(r, n), Fe(n), f & 4) {
          if (n.stateNode === null)
            throw Error(i(162));
          f = n.memoizedProps, o = n.stateNode;
          try {
            o.nodeValue = f;
          } catch (z) {
            qt(n, n.return, z);
          }
        }
        break;
      case 3:
        if (_o = null, m = wi, wi = zo(r.containerInfo), Pe(r, n), wi = m, Fe(n), f & 4 && o !== null && o.memoizedState.isDehydrated)
          try {
            Vr(r.containerInfo);
          } catch (z) {
            qt(n, n.return, z);
          }
        Zf && (Zf = !1, j0(n));
        break;
      case 4:
        f = wi, wi = zo(
          n.stateNode.containerInfo
        ), Pe(r, n), Fe(n), wi = f;
        break;
      case 12:
        Pe(r, n), Fe(n);
        break;
      case 13:
        Pe(r, n), Fe(n), n.child.flags & 8192 && n.memoizedState !== null != (o !== null && o.memoizedState !== null) && (eh = Di()), f & 4 && (f = n.updateQueue, f !== null && (n.updateQueue = null, If(n, f)));
        break;
      case 22:
        m = n.memoizedState !== null;
        var C = o !== null && o.memoizedState !== null, N = un, q = ee;
        if (un = N || m, ee = q || C, Pe(r, n), ee = q, un = N, Fe(n), f & 8192)
          t: for (r = n.stateNode, r._visibility = m ? r._visibility & -2 : r._visibility | 1, m && (o === null || C || un || ee || vl(n)), o = null, r = n; ; ) {
            if (r.tag === 5 || r.tag === 26) {
              if (o === null) {
                C = o = r;
                try {
                  if (g = C.stateNode, m)
                    v = g.style, typeof v.setProperty == "function" ? v.setProperty("display", "none", "important") : v.display = "none";
                  else {
                    x = C.stateNode;
                    var W = C.memoizedProps.style, L = W != null && W.hasOwnProperty("display") ? W.display : null;
                    x.style.display = L == null || typeof L == "boolean" ? "" : ("" + L).trim();
                  }
                } catch (z) {
                  qt(C, C.return, z);
                }
              }
            } else if (r.tag === 6) {
              if (o === null) {
                C = r;
                try {
                  C.stateNode.nodeValue = m ? "" : C.memoizedProps;
                } catch (z) {
                  qt(C, C.return, z);
                }
              }
            } else if ((r.tag !== 22 && r.tag !== 23 || r.memoizedState === null || r === n) && r.child !== null) {
              r.child.return = r, r = r.child;
              continue;
            }
            if (r === n) break t;
            for (; r.sibling === null; ) {
              if (r.return === null || r.return === n) break t;
              o === r && (o = null), r = r.return;
            }
            o === r && (o = null), r.sibling.return = r.return, r = r.sibling;
          }
        f & 4 && (f = n.updateQueue, f !== null && (o = f.retryQueue, o !== null && (f.retryQueue = null, If(n, o))));
        break;
      case 19:
        Pe(r, n), Fe(n), f & 4 && (f = n.updateQueue, f !== null && (n.updateQueue = null, If(n, f)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Pe(r, n), Fe(n);
    }
  }
  function Fe(n) {
    var r = n.flags;
    if (r & 2) {
      try {
        for (var o, f = n.return; f !== null; ) {
          if (N0(f)) {
            o = f;
            break;
          }
          f = f.return;
        }
        if (o == null) throw Error(i(160));
        switch (o.tag) {
          case 27:
            var m = o.stateNode, g = Kf(n);
            wo(n, g, m);
            break;
          case 5:
            var v = o.stateNode;
            o.flags & 32 && (Gl(v, ""), o.flags &= -33);
            var x = Kf(n);
            wo(n, x, v);
            break;
          case 3:
          case 4:
            var C = o.stateNode.containerInfo, N = Kf(n);
            Qf(
              n,
              N,
              C
            );
            break;
          default:
            throw Error(i(161));
        }
      } catch (q) {
        qt(n, n.return, q);
      }
      n.flags &= -3;
    }
    r & 4096 && (n.flags &= -4097);
  }
  function j0(n) {
    if (n.subtreeFlags & 1024)
      for (n = n.child; n !== null; ) {
        var r = n;
        j0(r), r.tag === 5 && r.flags & 1024 && r.stateNode.reset(), n = n.sibling;
      }
  }
  function On(n, r) {
    if (r.subtreeFlags & 8772)
      for (r = r.child; r !== null; )
        H0(n, r.alternate, r), r = r.sibling;
  }
  function vl(n) {
    for (n = n.child; n !== null; ) {
      var r = n;
      switch (r.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Dn(4, r, r.return), vl(r);
          break;
        case 1:
          Bi(r, r.return);
          var o = r.stateNode;
          typeof o.componentWillUnmount == "function" && R0(
            r,
            r.return,
            o
          ), vl(r);
          break;
        case 27:
          Rr(r.stateNode);
        case 26:
        case 5:
          Bi(r, r.return), vl(r);
          break;
        case 22:
          r.memoizedState === null && vl(r);
          break;
        case 30:
          vl(r);
          break;
        default:
          vl(r);
      }
      n = n.sibling;
    }
  }
  function Rn(n, r, o) {
    for (o = o && (r.subtreeFlags & 8772) !== 0, r = r.child; r !== null; ) {
      var f = r.alternate, m = n, g = r, v = g.flags;
      switch (g.tag) {
        case 0:
        case 11:
        case 15:
          Rn(
            m,
            g,
            o
          ), xr(4, g);
          break;
        case 1:
          if (Rn(
            m,
            g,
            o
          ), f = g, m = f.stateNode, typeof m.componentDidMount == "function")
            try {
              m.componentDidMount();
            } catch (N) {
              qt(f, f.return, N);
            }
          if (f = g, m = f.updateQueue, m !== null) {
            var x = f.stateNode;
            try {
              var C = m.shared.hiddenCallbacks;
              if (C !== null)
                for (m.shared.hiddenCallbacks = null, m = 0; m < C.length; m++)
                  gg(C[m], x);
            } catch (N) {
              qt(f, f.return, N);
            }
          }
          o && v & 64 && O0(g), wr(g, g.return);
          break;
        case 27:
          L0(g);
        case 26:
        case 5:
          Rn(
            m,
            g,
            o
          ), o && f === null && v & 4 && B0(g), wr(g, g.return);
          break;
        case 12:
          Rn(
            m,
            g,
            o
          );
          break;
        case 13:
          Rn(
            m,
            g,
            o
          ), o && v & 4 && V0(m, g);
          break;
        case 22:
          g.memoizedState === null && Rn(
            m,
            g,
            o
          ), wr(g, g.return);
          break;
        case 30:
          break;
        default:
          Rn(
            m,
            g,
            o
          );
      }
      r = r.sibling;
    }
  }
  function Pf(n, r) {
    var o = null;
    n !== null && n.memoizedState !== null && n.memoizedState.cachePool !== null && (o = n.memoizedState.cachePool.pool), n = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (n = r.memoizedState.cachePool.pool), n !== o && (n != null && n.refCount++, o != null && ar(o));
  }
  function Ff(n, r) {
    n = null, r.alternate !== null && (n = r.alternate.memoizedState.cache), r = r.memoizedState.cache, r !== n && (r.refCount++, n != null && ar(n));
  }
  function Ni(n, r, o, f) {
    if (r.subtreeFlags & 10256)
      for (r = r.child; r !== null; )
        Y0(
          n,
          r,
          o,
          f
        ), r = r.sibling;
  }
  function Y0(n, r, o, f) {
    var m = r.flags;
    switch (r.tag) {
      case 0:
      case 11:
      case 15:
        Ni(
          n,
          r,
          o,
          f
        ), m & 2048 && xr(9, r);
        break;
      case 1:
        Ni(
          n,
          r,
          o,
          f
        );
        break;
      case 3:
        Ni(
          n,
          r,
          o,
          f
        ), m & 2048 && (n = null, r.alternate !== null && (n = r.alternate.memoizedState.cache), r = r.memoizedState.cache, r !== n && (r.refCount++, n != null && ar(n)));
        break;
      case 12:
        if (m & 2048) {
          Ni(
            n,
            r,
            o,
            f
          ), n = r.stateNode;
          try {
            var g = r.memoizedProps, v = g.id, x = g.onPostCommit;
            typeof x == "function" && x(
              v,
              r.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (C) {
            qt(r, r.return, C);
          }
        } else
          Ni(
            n,
            r,
            o,
            f
          );
        break;
      case 13:
        Ni(
          n,
          r,
          o,
          f
        );
        break;
      case 23:
        break;
      case 22:
        g = r.stateNode, v = r.alternate, r.memoizedState !== null ? g._visibility & 2 ? Ni(
          n,
          r,
          o,
          f
        ) : Ar(n, r) : g._visibility & 2 ? Ni(
          n,
          r,
          o,
          f
        ) : (g._visibility |= 2, os(
          n,
          r,
          o,
          f,
          (r.subtreeFlags & 10256) !== 0
        )), m & 2048 && Pf(v, r);
        break;
      case 24:
        Ni(
          n,
          r,
          o,
          f
        ), m & 2048 && Ff(r.alternate, r);
        break;
      default:
        Ni(
          n,
          r,
          o,
          f
        );
    }
  }
  function os(n, r, o, f, m) {
    for (m = m && (r.subtreeFlags & 10256) !== 0, r = r.child; r !== null; ) {
      var g = n, v = r, x = o, C = f, N = v.flags;
      switch (v.tag) {
        case 0:
        case 11:
        case 15:
          os(
            g,
            v,
            x,
            C,
            m
          ), xr(8, v);
          break;
        case 23:
          break;
        case 22:
          var q = v.stateNode;
          v.memoizedState !== null ? q._visibility & 2 ? os(
            g,
            v,
            x,
            C,
            m
          ) : Ar(
            g,
            v
          ) : (q._visibility |= 2, os(
            g,
            v,
            x,
            C,
            m
          )), m && N & 2048 && Pf(
            v.alternate,
            v
          );
          break;
        case 24:
          os(
            g,
            v,
            x,
            C,
            m
          ), m && N & 2048 && Ff(v.alternate, v);
          break;
        default:
          os(
            g,
            v,
            x,
            C,
            m
          );
      }
      r = r.sibling;
    }
  }
  function Ar(n, r) {
    if (r.subtreeFlags & 10256)
      for (r = r.child; r !== null; ) {
        var o = n, f = r, m = f.flags;
        switch (f.tag) {
          case 22:
            Ar(o, f), m & 2048 && Pf(
              f.alternate,
              f
            );
            break;
          case 24:
            Ar(o, f), m & 2048 && Ff(f.alternate, f);
            break;
          default:
            Ar(o, f);
        }
        r = r.sibling;
      }
  }
  var Cr = 8192;
  function us(n) {
    if (n.subtreeFlags & Cr)
      for (n = n.child; n !== null; )
        G0(n), n = n.sibling;
  }
  function G0(n) {
    switch (n.tag) {
      case 26:
        us(n), n.flags & Cr && n.memoizedState !== null && dA(
          wi,
          n.memoizedState,
          n.memoizedProps
        );
        break;
      case 5:
        us(n);
        break;
      case 3:
      case 4:
        var r = wi;
        wi = zo(n.stateNode.containerInfo), us(n), wi = r;
        break;
      case 22:
        n.memoizedState === null && (r = n.alternate, r !== null && r.memoizedState !== null ? (r = Cr, Cr = 16777216, us(n), Cr = r) : us(n));
        break;
      default:
        us(n);
    }
  }
  function X0(n) {
    var r = n.alternate;
    if (r !== null && (n = r.child, n !== null)) {
      r.child = null;
      do
        r = n.sibling, n.sibling = null, n = r;
      while (n !== null);
    }
  }
  function kr(n) {
    var r = n.deletions;
    if ((n.flags & 16) !== 0) {
      if (r !== null)
        for (var o = 0; o < r.length; o++) {
          var f = r[o];
          he = f, K0(
            f,
            n
          );
        }
      X0(n);
    }
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; )
        W0(n), n = n.sibling;
  }
  function W0(n) {
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        kr(n), n.flags & 2048 && Dn(9, n, n.return);
        break;
      case 3:
        kr(n);
        break;
      case 12:
        kr(n);
        break;
      case 22:
        var r = n.stateNode;
        n.memoizedState !== null && r._visibility & 2 && (n.return === null || n.return.tag !== 13) ? (r._visibility &= -3, Ao(n)) : kr(n);
        break;
      default:
        kr(n);
    }
  }
  function Ao(n) {
    var r = n.deletions;
    if ((n.flags & 16) !== 0) {
      if (r !== null)
        for (var o = 0; o < r.length; o++) {
          var f = r[o];
          he = f, K0(
            f,
            n
          );
        }
      X0(n);
    }
    for (n = n.child; n !== null; ) {
      switch (r = n, r.tag) {
        case 0:
        case 11:
        case 15:
          Dn(8, r, r.return), Ao(r);
          break;
        case 22:
          o = r.stateNode, o._visibility & 2 && (o._visibility &= -3, Ao(r));
          break;
        default:
          Ao(r);
      }
      n = n.sibling;
    }
  }
  function K0(n, r) {
    for (; he !== null; ) {
      var o = he;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Dn(8, o, r);
          break;
        case 23:
        case 22:
          if (o.memoizedState !== null && o.memoizedState.cachePool !== null) {
            var f = o.memoizedState.cachePool.pool;
            f != null && f.refCount++;
          }
          break;
        case 24:
          ar(o.memoizedState.cache);
      }
      if (f = o.child, f !== null) f.return = o, he = f;
      else
        t: for (o = n; he !== null; ) {
          f = he;
          var m = f.sibling, g = f.return;
          if (_0(f), f === o) {
            he = null;
            break t;
          }
          if (m !== null) {
            m.return = g, he = m;
            break t;
          }
          he = g;
        }
    }
  }
  var D2 = {
    getCacheForType: function(n) {
      var r = ke(re), o = r.data.get(n);
      return o === void 0 && (o = n(), r.data.set(n, o)), o;
    }
  }, O2 = typeof WeakMap == "function" ? WeakMap : Map, Lt = 0, Gt = null, Ct = null, Ot = 0, zt = 0, $e = null, Bn = !1, cs = !1, $f = !1, fn = 0, $t = 0, Nn = 0, Sl = 0, Jf = 0, hi = 0, fs = 0, Mr = null, Ve = null, th = !1, eh = 0, Co = 1 / 0, ko = null, Ln = null, ye = 0, zn = null, hs = null, ds = 0, ih = 0, nh = null, Q0 = null, Tr = 0, lh = null;
  function Je() {
    if ((Lt & 2) !== 0 && Ot !== 0)
      return Ot & -Ot;
    if (_.T !== null) {
      var n = ts;
      return n !== 0 ? n : fh();
    }
    return up();
  }
  function Z0() {
    hi === 0 && (hi = (Ot & 536870912) === 0 || Nt ? sp() : 536870912);
    var n = fi.current;
    return n !== null && (n.flags |= 32), hi;
  }
  function ti(n, r, o) {
    (n === Gt && (zt === 2 || zt === 9) || n.cancelPendingCommit !== null) && (ms(n, 0), Hn(
      n,
      Ot,
      hi,
      !1
    )), Ws(n, o), ((Lt & 2) === 0 || n !== Gt) && (n === Gt && ((Lt & 2) === 0 && (Sl |= o), $t === 4 && Hn(
      n,
      Ot,
      hi,
      !1
    )), Li(n));
  }
  function I0(n, r, o) {
    if ((Lt & 6) !== 0) throw Error(i(327));
    var f = !o && (r & 124) === 0 && (r & n.expiredLanes) === 0 || Xs(n, r), m = f ? N2(n, r) : ah(n, r, !0), g = f;
    do {
      if (m === 0) {
        cs && !f && Hn(n, r, 0, !1);
        break;
      } else {
        if (o = n.current.alternate, g && !R2(o)) {
          m = ah(n, r, !1), g = !1;
          continue;
        }
        if (m === 2) {
          if (g = r, n.errorRecoveryDisabledLanes & g)
            var v = 0;
          else
            v = n.pendingLanes & -536870913, v = v !== 0 ? v : v & 536870912 ? 536870912 : 0;
          if (v !== 0) {
            r = v;
            t: {
              var x = n;
              m = Mr;
              var C = x.current.memoizedState.isDehydrated;
              if (C && (ms(x, v).flags |= 256), v = ah(
                x,
                v,
                !1
              ), v !== 2) {
                if ($f && !C) {
                  x.errorRecoveryDisabledLanes |= g, Sl |= g, m = 4;
                  break t;
                }
                g = Ve, Ve = m, g !== null && (Ve === null ? Ve = g : Ve.push.apply(
                  Ve,
                  g
                ));
              }
              m = v;
            }
            if (g = !1, m !== 2) continue;
          }
        }
        if (m === 1) {
          ms(n, 0), Hn(n, r, 0, !0);
          break;
        }
        t: {
          switch (f = n, g = m, g) {
            case 0:
            case 1:
              throw Error(i(345));
            case 4:
              if ((r & 4194048) !== r) break;
            case 6:
              Hn(
                f,
                r,
                hi,
                !Bn
              );
              break t;
            case 2:
              Ve = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(i(329));
          }
          if ((r & 62914560) === r && (m = eh + 300 - Di(), 10 < m)) {
            if (Hn(
              f,
              r,
              hi,
              !Bn
            ), za(f, 0, !0) !== 0) break t;
            f.timeoutHandle = Cy(
              P0.bind(
                null,
                f,
                o,
                Ve,
                ko,
                th,
                r,
                hi,
                Sl,
                fs,
                Bn,
                g,
                2,
                -0,
                0
              ),
              m
            );
            break t;
          }
          P0(
            f,
            o,
            Ve,
            ko,
            th,
            r,
            hi,
            Sl,
            fs,
            Bn,
            g,
            0,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Li(n);
  }
  function P0(n, r, o, f, m, g, v, x, C, N, q, W, L, z) {
    if (n.timeoutHandle = -1, W = r.subtreeFlags, (W & 8192 || (W & 16785408) === 16785408) && (Lr = { stylesheets: null, count: 0, unsuspend: hA }, G0(r), W = mA(), W !== null)) {
      n.cancelPendingCommit = W(
        ny.bind(
          null,
          n,
          r,
          g,
          o,
          f,
          m,
          v,
          x,
          C,
          q,
          1,
          L,
          z
        )
      ), Hn(n, g, v, !N);
      return;
    }
    ny(
      n,
      r,
      g,
      o,
      f,
      m,
      v,
      x,
      C
    );
  }
  function R2(n) {
    for (var r = n; ; ) {
      var o = r.tag;
      if ((o === 0 || o === 11 || o === 15) && r.flags & 16384 && (o = r.updateQueue, o !== null && (o = o.stores, o !== null)))
        for (var f = 0; f < o.length; f++) {
          var m = o[f], g = m.getSnapshot;
          m = m.value;
          try {
            if (!Ze(g(), m)) return !1;
          } catch {
            return !1;
          }
        }
      if (o = r.child, r.subtreeFlags & 16384 && o !== null)
        o.return = r, r = o;
      else {
        if (r === n) break;
        for (; r.sibling === null; ) {
          if (r.return === null || r.return === n) return !0;
          r = r.return;
        }
        r.sibling.return = r.return, r = r.sibling;
      }
    }
    return !0;
  }
  function Hn(n, r, o, f) {
    r &= ~Jf, r &= ~Sl, n.suspendedLanes |= r, n.pingedLanes &= ~r, f && (n.warmLanes |= r), f = n.expirationTimes;
    for (var m = r; 0 < m; ) {
      var g = 31 - Qe(m), v = 1 << g;
      f[g] = -1, m &= ~v;
    }
    o !== 0 && ap(n, o, r);
  }
  function Mo() {
    return (Lt & 6) === 0 ? (Er(0), !1) : !0;
  }
  function sh() {
    if (Ct !== null) {
      if (zt === 0)
        var n = Ct.return;
      else
        n = Ct, nn = ml = null, wf(n), rs = null, br = 0, n = Ct;
      for (; n !== null; )
        D0(n.alternate, n), n = n.return;
      Ct = null;
    }
  }
  function ms(n, r) {
    var o = n.timeoutHandle;
    o !== -1 && (n.timeoutHandle = -1, I2(o)), o = n.cancelPendingCommit, o !== null && (n.cancelPendingCommit = null, o()), sh(), Gt = n, Ct = o = Ji(n.current, null), Ot = r, zt = 0, $e = null, Bn = !1, cs = Xs(n, r), $f = !1, fs = hi = Jf = Sl = Nn = $t = 0, Ve = Mr = null, th = !1, (r & 8) !== 0 && (r |= r & 32);
    var f = n.entangledLanes;
    if (f !== 0)
      for (n = n.entanglements, f &= r; 0 < f; ) {
        var m = 31 - Qe(f), g = 1 << m;
        r |= n[m], f &= ~g;
      }
    return fn = r, Qa(), o;
  }
  function F0(n, r) {
    wt = null, _.H = ho, r === ur || r === io ? (r = mg(), zt = 3) : r === fg ? (r = mg(), zt = 4) : zt = r === p0 ? 8 : r !== null && typeof r == "object" && typeof r.then == "function" ? 6 : 1, $e = r, Ct === null && ($t = 1, bo(
      n,
      ai(r, n.current)
    ));
  }
  function $0() {
    var n = _.H;
    return _.H = ho, n === null ? ho : n;
  }
  function J0() {
    var n = _.A;
    return _.A = D2, n;
  }
  function rh() {
    $t = 4, Bn || (Ot & 4194048) !== Ot && fi.current !== null || (cs = !0), (Nn & 134217727) === 0 && (Sl & 134217727) === 0 || Gt === null || Hn(
      Gt,
      Ot,
      hi,
      !1
    );
  }
  function ah(n, r, o) {
    var f = Lt;
    Lt |= 2;
    var m = $0(), g = J0();
    (Gt !== n || Ot !== r) && (ko = null, ms(n, r)), r = !1;
    var v = $t;
    t: do
      try {
        if (zt !== 0 && Ct !== null) {
          var x = Ct, C = $e;
          switch (zt) {
            case 8:
              sh(), v = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              fi.current === null && (r = !0);
              var N = zt;
              if (zt = 0, $e = null, ps(n, x, C, N), o && cs) {
                v = 0;
                break t;
              }
              break;
            default:
              N = zt, zt = 0, $e = null, ps(n, x, C, N);
          }
        }
        B2(), v = $t;
        break;
      } catch (q) {
        F0(n, q);
      }
    while (!0);
    return r && n.shellSuspendCounter++, nn = ml = null, Lt = f, _.H = m, _.A = g, Ct === null && (Gt = null, Ot = 0, Qa()), v;
  }
  function B2() {
    for (; Ct !== null; ) ty(Ct);
  }
  function N2(n, r) {
    var o = Lt;
    Lt |= 2;
    var f = $0(), m = J0();
    Gt !== n || Ot !== r ? (ko = null, Co = Di() + 500, ms(n, r)) : cs = Xs(
      n,
      r
    );
    t: do
      try {
        if (zt !== 0 && Ct !== null) {
          r = Ct;
          var g = $e;
          e: switch (zt) {
            case 1:
              zt = 0, $e = null, ps(n, r, g, 1);
              break;
            case 2:
            case 9:
              if (hg(g)) {
                zt = 0, $e = null, ey(r);
                break;
              }
              r = function() {
                zt !== 2 && zt !== 9 || Gt !== n || (zt = 7), Li(n);
              }, g.then(r, r);
              break t;
            case 3:
              zt = 7;
              break t;
            case 4:
              zt = 5;
              break t;
            case 7:
              hg(g) ? (zt = 0, $e = null, ey(r)) : (zt = 0, $e = null, ps(n, r, g, 7));
              break;
            case 5:
              var v = null;
              switch (Ct.tag) {
                case 26:
                  v = Ct.memoizedState;
                case 5:
                case 27:
                  var x = Ct;
                  if (!v || Hy(v)) {
                    zt = 0, $e = null;
                    var C = x.sibling;
                    if (C !== null) Ct = C;
                    else {
                      var N = x.return;
                      N !== null ? (Ct = N, To(N)) : Ct = null;
                    }
                    break e;
                  }
              }
              zt = 0, $e = null, ps(n, r, g, 5);
              break;
            case 6:
              zt = 0, $e = null, ps(n, r, g, 6);
              break;
            case 8:
              sh(), $t = 6;
              break t;
            default:
              throw Error(i(462));
          }
        }
        L2();
        break;
      } catch (q) {
        F0(n, q);
      }
    while (!0);
    return nn = ml = null, _.H = f, _.A = m, Lt = o, Ct !== null ? 0 : (Gt = null, Ot = 0, Qa(), $t);
  }
  function L2() {
    for (; Ct !== null && !iw(); )
      ty(Ct);
  }
  function ty(n) {
    var r = T0(n.alternate, n, fn);
    n.memoizedProps = n.pendingProps, r === null ? To(n) : Ct = r;
  }
  function ey(n) {
    var r = n, o = r.alternate;
    switch (r.tag) {
      case 15:
      case 0:
        r = x0(
          o,
          r,
          r.pendingProps,
          r.type,
          void 0,
          Ot
        );
        break;
      case 11:
        r = x0(
          o,
          r,
          r.pendingProps,
          r.type.render,
          r.ref,
          Ot
        );
        break;
      case 5:
        wf(r);
      default:
        D0(o, r), r = Ct = ig(r, fn), r = T0(o, r, fn);
    }
    n.memoizedProps = n.pendingProps, r === null ? To(n) : Ct = r;
  }
  function ps(n, r, o, f) {
    nn = ml = null, wf(r), rs = null, br = 0;
    var m = r.return;
    try {
      if (A2(
        n,
        m,
        r,
        o,
        Ot
      )) {
        $t = 1, bo(
          n,
          ai(o, n.current)
        ), Ct = null;
        return;
      }
    } catch (g) {
      if (m !== null) throw Ct = m, g;
      $t = 1, bo(
        n,
        ai(o, n.current)
      ), Ct = null;
      return;
    }
    r.flags & 32768 ? (Nt || f === 1 ? n = !0 : cs || (Ot & 536870912) !== 0 ? n = !1 : (Bn = n = !0, (f === 2 || f === 9 || f === 3 || f === 6) && (f = fi.current, f !== null && f.tag === 13 && (f.flags |= 16384))), iy(r, n)) : To(r);
  }
  function To(n) {
    var r = n;
    do {
      if ((r.flags & 32768) !== 0) {
        iy(
          r,
          Bn
        );
        return;
      }
      n = r.return;
      var o = k2(
        r.alternate,
        r,
        fn
      );
      if (o !== null) {
        Ct = o;
        return;
      }
      if (r = r.sibling, r !== null) {
        Ct = r;
        return;
      }
      Ct = r = n;
    } while (r !== null);
    $t === 0 && ($t = 5);
  }
  function iy(n, r) {
    do {
      var o = M2(n.alternate, n);
      if (o !== null) {
        o.flags &= 32767, Ct = o;
        return;
      }
      if (o = n.return, o !== null && (o.flags |= 32768, o.subtreeFlags = 0, o.deletions = null), !r && (n = n.sibling, n !== null)) {
        Ct = n;
        return;
      }
      Ct = n = o;
    } while (n !== null);
    $t = 6, Ct = null;
  }
  function ny(n, r, o, f, m, g, v, x, C) {
    n.cancelPendingCommit = null;
    do
      Eo();
    while (ye !== 0);
    if ((Lt & 6) !== 0) throw Error(i(327));
    if (r !== null) {
      if (r === n.current) throw Error(i(177));
      if (g = r.lanes | r.childLanes, g |= Pc, hw(
        n,
        o,
        g,
        v,
        x,
        C
      ), n === Gt && (Ct = Gt = null, Ot = 0), hs = r, zn = n, ds = o, ih = g, nh = m, Q0 = f, (r.subtreeFlags & 10256) !== 0 || (r.flags & 10256) !== 0 ? (n.callbackNode = null, n.callbackPriority = 0, U2(Ba, function() {
        return oy(), null;
      })) : (n.callbackNode = null, n.callbackPriority = 0), f = (r.flags & 13878) !== 0, (r.subtreeFlags & 13878) !== 0 || f) {
        f = _.T, _.T = null, m = I.p, I.p = 2, v = Lt, Lt |= 4;
        try {
          T2(n, r, o);
        } finally {
          Lt = v, I.p = m, _.T = f;
        }
      }
      ye = 1, ly(), sy(), ry();
    }
  }
  function ly() {
    if (ye === 1) {
      ye = 0;
      var n = zn, r = hs, o = (r.flags & 13878) !== 0;
      if ((r.subtreeFlags & 13878) !== 0 || o) {
        o = _.T, _.T = null;
        var f = I.p;
        I.p = 2;
        var m = Lt;
        Lt |= 4;
        try {
          q0(r, n);
          var g = vh, v = Kp(n.containerInfo), x = g.focusedElem, C = g.selectionRange;
          if (v !== x && x && x.ownerDocument && Wp(
            x.ownerDocument.documentElement,
            x
          )) {
            if (C !== null && Wc(x)) {
              var N = C.start, q = C.end;
              if (q === void 0 && (q = N), "selectionStart" in x)
                x.selectionStart = N, x.selectionEnd = Math.min(
                  q,
                  x.value.length
                );
              else {
                var W = x.ownerDocument || document, L = W && W.defaultView || window;
                if (L.getSelection) {
                  var z = L.getSelection(), gt = x.textContent.length, dt = Math.min(C.start, gt), Ut = C.end === void 0 ? dt : Math.min(C.end, gt);
                  !z.extend && dt > Ut && (v = Ut, Ut = dt, dt = v);
                  var D = Xp(
                    x,
                    dt
                  ), E = Xp(
                    x,
                    Ut
                  );
                  if (D && E && (z.rangeCount !== 1 || z.anchorNode !== D.node || z.anchorOffset !== D.offset || z.focusNode !== E.node || z.focusOffset !== E.offset)) {
                    var B = W.createRange();
                    B.setStart(D.node, D.offset), z.removeAllRanges(), dt > Ut ? (z.addRange(B), z.extend(E.node, E.offset)) : (B.setEnd(E.node, E.offset), z.addRange(B));
                  }
                }
              }
            }
            for (W = [], z = x; z = z.parentNode; )
              z.nodeType === 1 && W.push({
                element: z,
                left: z.scrollLeft,
                top: z.scrollTop
              });
            for (typeof x.focus == "function" && x.focus(), x = 0; x < W.length; x++) {
              var X = W[x];
              X.element.scrollLeft = X.left, X.element.scrollTop = X.top;
            }
          }
          qo = !!bh, vh = bh = null;
        } finally {
          Lt = m, I.p = f, _.T = o;
        }
      }
      n.current = r, ye = 2;
    }
  }
  function sy() {
    if (ye === 2) {
      ye = 0;
      var n = zn, r = hs, o = (r.flags & 8772) !== 0;
      if ((r.subtreeFlags & 8772) !== 0 || o) {
        o = _.T, _.T = null;
        var f = I.p;
        I.p = 2;
        var m = Lt;
        Lt |= 4;
        try {
          H0(n, r.alternate, r);
        } finally {
          Lt = m, I.p = f, _.T = o;
        }
      }
      ye = 3;
    }
  }
  function ry() {
    if (ye === 4 || ye === 3) {
      ye = 0, nw();
      var n = zn, r = hs, o = ds, f = Q0;
      (r.subtreeFlags & 10256) !== 0 || (r.flags & 10256) !== 0 ? ye = 5 : (ye = 0, hs = zn = null, ay(n, n.pendingLanes));
      var m = n.pendingLanes;
      if (m === 0 && (Ln = null), Cc(o), r = r.stateNode, Ke && typeof Ke.onCommitFiberRoot == "function")
        try {
          Ke.onCommitFiberRoot(
            Gs,
            r,
            void 0,
            (r.current.flags & 128) === 128
          );
        } catch {
        }
      if (f !== null) {
        r = _.T, m = I.p, I.p = 2, _.T = null;
        try {
          for (var g = n.onRecoverableError, v = 0; v < f.length; v++) {
            var x = f[v];
            g(x.value, {
              componentStack: x.stack
            });
          }
        } finally {
          _.T = r, I.p = m;
        }
      }
      (ds & 3) !== 0 && Eo(), Li(n), m = n.pendingLanes, (o & 4194090) !== 0 && (m & 42) !== 0 ? n === lh ? Tr++ : (Tr = 0, lh = n) : Tr = 0, Er(0);
    }
  }
  function ay(n, r) {
    (n.pooledCacheLanes &= r) === 0 && (r = n.pooledCache, r != null && (n.pooledCache = null, ar(r)));
  }
  function Eo(n) {
    return ly(), sy(), ry(), oy();
  }
  function oy() {
    if (ye !== 5) return !1;
    var n = zn, r = ih;
    ih = 0;
    var o = Cc(ds), f = _.T, m = I.p;
    try {
      I.p = 32 > o ? 32 : o, _.T = null, o = nh, nh = null;
      var g = zn, v = ds;
      if (ye = 0, hs = zn = null, ds = 0, (Lt & 6) !== 0) throw Error(i(331));
      var x = Lt;
      if (Lt |= 4, W0(g.current), Y0(
        g,
        g.current,
        v,
        o
      ), Lt = x, Er(0, !1), Ke && typeof Ke.onPostCommitFiberRoot == "function")
        try {
          Ke.onPostCommitFiberRoot(Gs, g);
        } catch {
        }
      return !0;
    } finally {
      I.p = m, _.T = f, ay(n, r);
    }
  }
  function uy(n, r, o) {
    r = ai(o, r), r = Hf(n.stateNode, r, 2), n = kn(n, r, 2), n !== null && (Ws(n, 2), Li(n));
  }
  function qt(n, r, o) {
    if (n.tag === 3)
      uy(n, n, o);
    else
      for (; r !== null; ) {
        if (r.tag === 3) {
          uy(
            r,
            n,
            o
          );
          break;
        } else if (r.tag === 1) {
          var f = r.stateNode;
          if (typeof r.type.getDerivedStateFromError == "function" || typeof f.componentDidCatch == "function" && (Ln === null || !Ln.has(f))) {
            n = ai(o, n), o = d0(2), f = kn(r, o, 2), f !== null && (m0(
              o,
              f,
              r,
              n
            ), Ws(f, 2), Li(f));
            break;
          }
        }
        r = r.return;
      }
  }
  function oh(n, r, o) {
    var f = n.pingCache;
    if (f === null) {
      f = n.pingCache = new O2();
      var m = /* @__PURE__ */ new Set();
      f.set(r, m);
    } else
      m = f.get(r), m === void 0 && (m = /* @__PURE__ */ new Set(), f.set(r, m));
    m.has(o) || ($f = !0, m.add(o), n = z2.bind(null, n, r, o), r.then(n, n));
  }
  function z2(n, r, o) {
    var f = n.pingCache;
    f !== null && f.delete(r), n.pingedLanes |= n.suspendedLanes & o, n.warmLanes &= ~o, Gt === n && (Ot & o) === o && ($t === 4 || $t === 3 && (Ot & 62914560) === Ot && 300 > Di() - eh ? (Lt & 2) === 0 && ms(n, 0) : Jf |= o, fs === Ot && (fs = 0)), Li(n);
  }
  function cy(n, r) {
    r === 0 && (r = rp()), n = Pl(n, r), n !== null && (Ws(n, r), Li(n));
  }
  function H2(n) {
    var r = n.memoizedState, o = 0;
    r !== null && (o = r.retryLane), cy(n, o);
  }
  function _2(n, r) {
    var o = 0;
    switch (n.tag) {
      case 13:
        var f = n.stateNode, m = n.memoizedState;
        m !== null && (o = m.retryLane);
        break;
      case 19:
        f = n.stateNode;
        break;
      case 22:
        f = n.stateNode._retryCache;
        break;
      default:
        throw Error(i(314));
    }
    f !== null && f.delete(r), cy(n, o);
  }
  function U2(n, r) {
    return Sc(n, r);
  }
  var Do = null, gs = null, uh = !1, Oo = !1, ch = !1, xl = 0;
  function Li(n) {
    n !== gs && n.next === null && (gs === null ? Do = gs = n : gs = gs.next = n), Oo = !0, uh || (uh = !0, q2());
  }
  function Er(n, r) {
    if (!ch && Oo) {
      ch = !0;
      do
        for (var o = !1, f = Do; f !== null; ) {
          if (n !== 0) {
            var m = f.pendingLanes;
            if (m === 0) var g = 0;
            else {
              var v = f.suspendedLanes, x = f.pingedLanes;
              g = (1 << 31 - Qe(42 | n) + 1) - 1, g &= m & ~(v & ~x), g = g & 201326741 ? g & 201326741 | 1 : g ? g | 2 : 0;
            }
            g !== 0 && (o = !0, my(f, g));
          } else
            g = Ot, g = za(
              f,
              f === Gt ? g : 0,
              f.cancelPendingCommit !== null || f.timeoutHandle !== -1
            ), (g & 3) === 0 || Xs(f, g) || (o = !0, my(f, g));
          f = f.next;
        }
      while (o);
      ch = !1;
    }
  }
  function V2() {
    fy();
  }
  function fy() {
    Oo = uh = !1;
    var n = 0;
    xl !== 0 && (Z2() && (n = xl), xl = 0);
    for (var r = Di(), o = null, f = Do; f !== null; ) {
      var m = f.next, g = hy(f, r);
      g === 0 ? (f.next = null, o === null ? Do = m : o.next = m, m === null && (gs = o)) : (o = f, (n !== 0 || (g & 3) !== 0) && (Oo = !0)), f = m;
    }
    Er(n);
  }
  function hy(n, r) {
    for (var o = n.suspendedLanes, f = n.pingedLanes, m = n.expirationTimes, g = n.pendingLanes & -62914561; 0 < g; ) {
      var v = 31 - Qe(g), x = 1 << v, C = m[v];
      C === -1 ? ((x & o) === 0 || (x & f) !== 0) && (m[v] = fw(x, r)) : C <= r && (n.expiredLanes |= x), g &= ~x;
    }
    if (r = Gt, o = Ot, o = za(
      n,
      n === r ? o : 0,
      n.cancelPendingCommit !== null || n.timeoutHandle !== -1
    ), f = n.callbackNode, o === 0 || n === r && (zt === 2 || zt === 9) || n.cancelPendingCommit !== null)
      return f !== null && f !== null && xc(f), n.callbackNode = null, n.callbackPriority = 0;
    if ((o & 3) === 0 || Xs(n, o)) {
      if (r = o & -o, r === n.callbackPriority) return r;
      switch (f !== null && xc(f), Cc(o)) {
        case 2:
        case 8:
          o = np;
          break;
        case 32:
          o = Ba;
          break;
        case 268435456:
          o = lp;
          break;
        default:
          o = Ba;
      }
      return f = dy.bind(null, n), o = Sc(o, f), n.callbackPriority = r, n.callbackNode = o, r;
    }
    return f !== null && f !== null && xc(f), n.callbackPriority = 2, n.callbackNode = null, 2;
  }
  function dy(n, r) {
    if (ye !== 0 && ye !== 5)
      return n.callbackNode = null, n.callbackPriority = 0, null;
    var o = n.callbackNode;
    if (Eo() && n.callbackNode !== o)
      return null;
    var f = Ot;
    return f = za(
      n,
      n === Gt ? f : 0,
      n.cancelPendingCommit !== null || n.timeoutHandle !== -1
    ), f === 0 ? null : (I0(n, f, r), hy(n, Di()), n.callbackNode != null && n.callbackNode === o ? dy.bind(null, n) : null);
  }
  function my(n, r) {
    if (Eo()) return null;
    I0(n, r, !0);
  }
  function q2() {
    P2(function() {
      (Lt & 6) !== 0 ? Sc(
        ip,
        V2
      ) : fy();
    });
  }
  function fh() {
    return xl === 0 && (xl = sp()), xl;
  }
  function py(n) {
    return n == null || typeof n == "symbol" || typeof n == "boolean" ? null : typeof n == "function" ? n : qa("" + n);
  }
  function gy(n, r) {
    var o = r.ownerDocument.createElement("input");
    return o.name = r.name, o.value = r.value, n.id && o.setAttribute("form", n.id), r.parentNode.insertBefore(o, r), n = new FormData(n), o.parentNode.removeChild(o), n;
  }
  function j2(n, r, o, f, m) {
    if (r === "submit" && o && o.stateNode === m) {
      var g = py(
        (m[ze] || null).action
      ), v = f.submitter;
      v && (r = (r = v[ze] || null) ? py(r.formAction) : v.getAttribute("formAction"), r !== null && (g = r, v = null));
      var x = new Xa(
        "action",
        "action",
        null,
        f,
        m
      );
      n.push({
        event: x,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (f.defaultPrevented) {
                if (xl !== 0) {
                  var C = v ? gy(m, v) : new FormData(m);
                  Rf(
                    o,
                    {
                      pending: !0,
                      data: C,
                      method: m.method,
                      action: g
                    },
                    null,
                    C
                  );
                }
              } else
                typeof g == "function" && (x.preventDefault(), C = v ? gy(m, v) : new FormData(m), Rf(
                  o,
                  {
                    pending: !0,
                    data: C,
                    method: m.method,
                    action: g
                  },
                  g,
                  C
                ));
            },
            currentTarget: m
          }
        ]
      });
    }
  }
  for (var hh = 0; hh < Ic.length; hh++) {
    var dh = Ic[hh], Y2 = dh.toLowerCase(), G2 = dh[0].toUpperCase() + dh.slice(1);
    xi(
      Y2,
      "on" + G2
    );
  }
  xi(Ip, "onAnimationEnd"), xi(Pp, "onAnimationIteration"), xi(Fp, "onAnimationStart"), xi("dblclick", "onDoubleClick"), xi("focusin", "onFocus"), xi("focusout", "onBlur"), xi(r2, "onTransitionRun"), xi(a2, "onTransitionStart"), xi(o2, "onTransitionCancel"), xi($p, "onTransitionEnd"), ql("onMouseEnter", ["mouseout", "mouseover"]), ql("onMouseLeave", ["mouseout", "mouseover"]), ql("onPointerEnter", ["pointerout", "pointerover"]), ql("onPointerLeave", ["pointerout", "pointerover"]), sl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), sl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), sl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), sl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), sl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), sl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Dr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), X2 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Dr)
  );
  function yy(n, r) {
    r = (r & 4) !== 0;
    for (var o = 0; o < n.length; o++) {
      var f = n[o], m = f.event;
      f = f.listeners;
      t: {
        var g = void 0;
        if (r)
          for (var v = f.length - 1; 0 <= v; v--) {
            var x = f[v], C = x.instance, N = x.currentTarget;
            if (x = x.listener, C !== g && m.isPropagationStopped())
              break t;
            g = x, m.currentTarget = N;
            try {
              g(m);
            } catch (q) {
              yo(q);
            }
            m.currentTarget = null, g = C;
          }
        else
          for (v = 0; v < f.length; v++) {
            if (x = f[v], C = x.instance, N = x.currentTarget, x = x.listener, C !== g && m.isPropagationStopped())
              break t;
            g = x, m.currentTarget = N;
            try {
              g(m);
            } catch (q) {
              yo(q);
            }
            m.currentTarget = null, g = C;
          }
      }
    }
  }
  function kt(n, r) {
    var o = r[kc];
    o === void 0 && (o = r[kc] = /* @__PURE__ */ new Set());
    var f = n + "__bubble";
    o.has(f) || (by(r, n, 2, !1), o.add(f));
  }
  function mh(n, r, o) {
    var f = 0;
    r && (f |= 4), by(
      o,
      n,
      f,
      r
    );
  }
  var Ro = "_reactListening" + Math.random().toString(36).slice(2);
  function ph(n) {
    if (!n[Ro]) {
      n[Ro] = !0, fp.forEach(function(o) {
        o !== "selectionchange" && (X2.has(o) || mh(o, !1, n), mh(o, !0, n));
      });
      var r = n.nodeType === 9 ? n : n.ownerDocument;
      r === null || r[Ro] || (r[Ro] = !0, mh("selectionchange", !1, r));
    }
  }
  function by(n, r, o, f) {
    switch (Yy(r)) {
      case 2:
        var m = yA;
        break;
      case 8:
        m = bA;
        break;
      default:
        m = Dh;
    }
    o = m.bind(
      null,
      r,
      o,
      n
    ), m = void 0, !Hc || r !== "touchstart" && r !== "touchmove" && r !== "wheel" || (m = !0), f ? m !== void 0 ? n.addEventListener(r, o, {
      capture: !0,
      passive: m
    }) : n.addEventListener(r, o, !0) : m !== void 0 ? n.addEventListener(r, o, {
      passive: m
    }) : n.addEventListener(r, o, !1);
  }
  function gh(n, r, o, f, m) {
    var g = f;
    if ((r & 1) === 0 && (r & 2) === 0 && f !== null)
      t: for (; ; ) {
        if (f === null) return;
        var v = f.tag;
        if (v === 3 || v === 4) {
          var x = f.stateNode.containerInfo;
          if (x === m) break;
          if (v === 4)
            for (v = f.return; v !== null; ) {
              var C = v.tag;
              if ((C === 3 || C === 4) && v.stateNode.containerInfo === m)
                return;
              v = v.return;
            }
          for (; x !== null; ) {
            if (v = _l(x), v === null) return;
            if (C = v.tag, C === 5 || C === 6 || C === 26 || C === 27) {
              f = g = v;
              continue t;
            }
            x = x.parentNode;
          }
        }
        f = f.return;
      }
    kp(function() {
      var N = g, q = Lc(o), W = [];
      t: {
        var L = Jp.get(n);
        if (L !== void 0) {
          var z = Xa, gt = n;
          switch (n) {
            case "keypress":
              if (Ya(o) === 0) break t;
            case "keydown":
            case "keyup":
              z = Uw;
              break;
            case "focusin":
              gt = "focus", z = qc;
              break;
            case "focusout":
              gt = "blur", z = qc;
              break;
            case "beforeblur":
            case "afterblur":
              z = qc;
              break;
            case "click":
              if (o.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              z = Ep;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              z = Mw;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              z = jw;
              break;
            case Ip:
            case Pp:
            case Fp:
              z = Dw;
              break;
            case $p:
              z = Gw;
              break;
            case "scroll":
            case "scrollend":
              z = Cw;
              break;
            case "wheel":
              z = Ww;
              break;
            case "copy":
            case "cut":
            case "paste":
              z = Rw;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              z = Op;
              break;
            case "toggle":
            case "beforetoggle":
              z = Qw;
          }
          var dt = (r & 4) !== 0, Ut = !dt && (n === "scroll" || n === "scrollend"), D = dt ? L !== null ? L + "Capture" : null : L;
          dt = [];
          for (var E = N, B; E !== null; ) {
            var X = E;
            if (B = X.stateNode, X = X.tag, X !== 5 && X !== 26 && X !== 27 || B === null || D === null || (X = Zs(E, D), X != null && dt.push(
              Or(E, X, B)
            )), Ut) break;
            E = E.return;
          }
          0 < dt.length && (L = new z(
            L,
            gt,
            null,
            o,
            q
          ), W.push({ event: L, listeners: dt }));
        }
      }
      if ((r & 7) === 0) {
        t: {
          if (L = n === "mouseover" || n === "pointerover", z = n === "mouseout" || n === "pointerout", L && o !== Nc && (gt = o.relatedTarget || o.fromElement) && (_l(gt) || gt[Hl]))
            break t;
          if ((z || L) && (L = q.window === q ? q : (L = q.ownerDocument) ? L.defaultView || L.parentWindow : window, z ? (gt = o.relatedTarget || o.toElement, z = N, gt = gt ? _l(gt) : null, gt !== null && (Ut = a(gt), dt = gt.tag, gt !== Ut || dt !== 5 && dt !== 27 && dt !== 6) && (gt = null)) : (z = null, gt = N), z !== gt)) {
            if (dt = Ep, X = "onMouseLeave", D = "onMouseEnter", E = "mouse", (n === "pointerout" || n === "pointerover") && (dt = Op, X = "onPointerLeave", D = "onPointerEnter", E = "pointer"), Ut = z == null ? L : Qs(z), B = gt == null ? L : Qs(gt), L = new dt(
              X,
              E + "leave",
              z,
              o,
              q
            ), L.target = Ut, L.relatedTarget = B, X = null, _l(q) === N && (dt = new dt(
              D,
              E + "enter",
              gt,
              o,
              q
            ), dt.target = B, dt.relatedTarget = Ut, X = dt), Ut = X, z && gt)
              e: {
                for (dt = z, D = gt, E = 0, B = dt; B; B = ys(B))
                  E++;
                for (B = 0, X = D; X; X = ys(X))
                  B++;
                for (; 0 < E - B; )
                  dt = ys(dt), E--;
                for (; 0 < B - E; )
                  D = ys(D), B--;
                for (; E--; ) {
                  if (dt === D || D !== null && dt === D.alternate)
                    break e;
                  dt = ys(dt), D = ys(D);
                }
                dt = null;
              }
            else dt = null;
            z !== null && vy(
              W,
              L,
              z,
              dt,
              !1
            ), gt !== null && Ut !== null && vy(
              W,
              Ut,
              gt,
              dt,
              !0
            );
          }
        }
        t: {
          if (L = N ? Qs(N) : window, z = L.nodeName && L.nodeName.toLowerCase(), z === "select" || z === "input" && L.type === "file")
            var st = Up;
          else if (Hp(L))
            if (Vp)
              st = n2;
            else {
              st = e2;
              var At = t2;
            }
          else
            z = L.nodeName, !z || z.toLowerCase() !== "input" || L.type !== "checkbox" && L.type !== "radio" ? N && Bc(N.elementType) && (st = Up) : st = i2;
          if (st && (st = st(n, N))) {
            _p(
              W,
              st,
              o,
              q
            );
            break t;
          }
          At && At(n, L, N), n === "focusout" && N && L.type === "number" && N.memoizedProps.value != null && Rc(L, "number", L.value);
        }
        switch (At = N ? Qs(N) : window, n) {
          case "focusin":
            (Hp(At) || At.contentEditable === "true") && (Ql = At, Kc = N, ir = null);
            break;
          case "focusout":
            ir = Kc = Ql = null;
            break;
          case "mousedown":
            Qc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Qc = !1, Qp(W, o, q);
            break;
          case "selectionchange":
            if (s2) break;
          case "keydown":
          case "keyup":
            Qp(W, o, q);
        }
        var ut;
        if (Yc)
          t: {
            switch (n) {
              case "compositionstart":
                var mt = "onCompositionStart";
                break t;
              case "compositionend":
                mt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                mt = "onCompositionUpdate";
                break t;
            }
            mt = void 0;
          }
        else
          Kl ? Lp(n, o) && (mt = "onCompositionEnd") : n === "keydown" && o.keyCode === 229 && (mt = "onCompositionStart");
        mt && (Rp && o.locale !== "ko" && (Kl || mt !== "onCompositionStart" ? mt === "onCompositionEnd" && Kl && (ut = Mp()) : (xn = q, _c = "value" in xn ? xn.value : xn.textContent, Kl = !0)), At = Bo(N, mt), 0 < At.length && (mt = new Dp(
          mt,
          n,
          null,
          o,
          q
        ), W.push({ event: mt, listeners: At }), ut ? mt.data = ut : (ut = zp(o), ut !== null && (mt.data = ut)))), (ut = Iw ? Pw(n, o) : Fw(n, o)) && (mt = Bo(N, "onBeforeInput"), 0 < mt.length && (At = new Dp(
          "onBeforeInput",
          "beforeinput",
          null,
          o,
          q
        ), W.push({
          event: At,
          listeners: mt
        }), At.data = ut)), j2(
          W,
          n,
          N,
          o,
          q
        );
      }
      yy(W, r);
    });
  }
  function Or(n, r, o) {
    return {
      instance: n,
      listener: r,
      currentTarget: o
    };
  }
  function Bo(n, r) {
    for (var o = r + "Capture", f = []; n !== null; ) {
      var m = n, g = m.stateNode;
      if (m = m.tag, m !== 5 && m !== 26 && m !== 27 || g === null || (m = Zs(n, o), m != null && f.unshift(
        Or(n, m, g)
      ), m = Zs(n, r), m != null && f.push(
        Or(n, m, g)
      )), n.tag === 3) return f;
      n = n.return;
    }
    return [];
  }
  function ys(n) {
    if (n === null) return null;
    do
      n = n.return;
    while (n && n.tag !== 5 && n.tag !== 27);
    return n || null;
  }
  function vy(n, r, o, f, m) {
    for (var g = r._reactName, v = []; o !== null && o !== f; ) {
      var x = o, C = x.alternate, N = x.stateNode;
      if (x = x.tag, C !== null && C === f) break;
      x !== 5 && x !== 26 && x !== 27 || N === null || (C = N, m ? (N = Zs(o, g), N != null && v.unshift(
        Or(o, N, C)
      )) : m || (N = Zs(o, g), N != null && v.push(
        Or(o, N, C)
      ))), o = o.return;
    }
    v.length !== 0 && n.push({ event: r, listeners: v });
  }
  var W2 = /\r\n?/g, K2 = /\u0000|\uFFFD/g;
  function Sy(n) {
    return (typeof n == "string" ? n : "" + n).replace(W2, `
`).replace(K2, "");
  }
  function xy(n, r) {
    return r = Sy(r), Sy(n) === r;
  }
  function No() {
  }
  function _t(n, r, o, f, m, g) {
    switch (o) {
      case "children":
        typeof f == "string" ? r === "body" || r === "textarea" && f === "" || Gl(n, f) : (typeof f == "number" || typeof f == "bigint") && r !== "body" && Gl(n, "" + f);
        break;
      case "className":
        _a(n, "class", f);
        break;
      case "tabIndex":
        _a(n, "tabindex", f);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        _a(n, o, f);
        break;
      case "style":
        Ap(n, f, g);
        break;
      case "data":
        if (r !== "object") {
          _a(n, "data", f);
          break;
        }
      case "src":
      case "href":
        if (f === "" && (r !== "a" || o !== "href")) {
          n.removeAttribute(o);
          break;
        }
        if (f == null || typeof f == "function" || typeof f == "symbol" || typeof f == "boolean") {
          n.removeAttribute(o);
          break;
        }
        f = qa("" + f), n.setAttribute(o, f);
        break;
      case "action":
      case "formAction":
        if (typeof f == "function") {
          n.setAttribute(
            o,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof g == "function" && (o === "formAction" ? (r !== "input" && _t(n, r, "name", m.name, m, null), _t(
            n,
            r,
            "formEncType",
            m.formEncType,
            m,
            null
          ), _t(
            n,
            r,
            "formMethod",
            m.formMethod,
            m,
            null
          ), _t(
            n,
            r,
            "formTarget",
            m.formTarget,
            m,
            null
          )) : (_t(n, r, "encType", m.encType, m, null), _t(n, r, "method", m.method, m, null), _t(n, r, "target", m.target, m, null)));
        if (f == null || typeof f == "symbol" || typeof f == "boolean") {
          n.removeAttribute(o);
          break;
        }
        f = qa("" + f), n.setAttribute(o, f);
        break;
      case "onClick":
        f != null && (n.onclick = No);
        break;
      case "onScroll":
        f != null && kt("scroll", n);
        break;
      case "onScrollEnd":
        f != null && kt("scrollend", n);
        break;
      case "dangerouslySetInnerHTML":
        if (f != null) {
          if (typeof f != "object" || !("__html" in f))
            throw Error(i(61));
          if (o = f.__html, o != null) {
            if (m.children != null) throw Error(i(60));
            n.innerHTML = o;
          }
        }
        break;
      case "multiple":
        n.multiple = f && typeof f != "function" && typeof f != "symbol";
        break;
      case "muted":
        n.muted = f && typeof f != "function" && typeof f != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (f == null || typeof f == "function" || typeof f == "boolean" || typeof f == "symbol") {
          n.removeAttribute("xlink:href");
          break;
        }
        o = qa("" + f), n.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          o
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        f != null && typeof f != "function" && typeof f != "symbol" ? n.setAttribute(o, "" + f) : n.removeAttribute(o);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        f && typeof f != "function" && typeof f != "symbol" ? n.setAttribute(o, "") : n.removeAttribute(o);
        break;
      case "capture":
      case "download":
        f === !0 ? n.setAttribute(o, "") : f !== !1 && f != null && typeof f != "function" && typeof f != "symbol" ? n.setAttribute(o, f) : n.removeAttribute(o);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        f != null && typeof f != "function" && typeof f != "symbol" && !isNaN(f) && 1 <= f ? n.setAttribute(o, f) : n.removeAttribute(o);
        break;
      case "rowSpan":
      case "start":
        f == null || typeof f == "function" || typeof f == "symbol" || isNaN(f) ? n.removeAttribute(o) : n.setAttribute(o, f);
        break;
      case "popover":
        kt("beforetoggle", n), kt("toggle", n), Ha(n, "popover", f);
        break;
      case "xlinkActuate":
        Fi(
          n,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          f
        );
        break;
      case "xlinkArcrole":
        Fi(
          n,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          f
        );
        break;
      case "xlinkRole":
        Fi(
          n,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          f
        );
        break;
      case "xlinkShow":
        Fi(
          n,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          f
        );
        break;
      case "xlinkTitle":
        Fi(
          n,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          f
        );
        break;
      case "xlinkType":
        Fi(
          n,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          f
        );
        break;
      case "xmlBase":
        Fi(
          n,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          f
        );
        break;
      case "xmlLang":
        Fi(
          n,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          f
        );
        break;
      case "xmlSpace":
        Fi(
          n,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          f
        );
        break;
      case "is":
        Ha(n, "is", f);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < o.length) || o[0] !== "o" && o[0] !== "O" || o[1] !== "n" && o[1] !== "N") && (o = ww.get(o) || o, Ha(n, o, f));
    }
  }
  function yh(n, r, o, f, m, g) {
    switch (o) {
      case "style":
        Ap(n, f, g);
        break;
      case "dangerouslySetInnerHTML":
        if (f != null) {
          if (typeof f != "object" || !("__html" in f))
            throw Error(i(61));
          if (o = f.__html, o != null) {
            if (m.children != null) throw Error(i(60));
            n.innerHTML = o;
          }
        }
        break;
      case "children":
        typeof f == "string" ? Gl(n, f) : (typeof f == "number" || typeof f == "bigint") && Gl(n, "" + f);
        break;
      case "onScroll":
        f != null && kt("scroll", n);
        break;
      case "onScrollEnd":
        f != null && kt("scrollend", n);
        break;
      case "onClick":
        f != null && (n.onclick = No);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!hp.hasOwnProperty(o))
          t: {
            if (o[0] === "o" && o[1] === "n" && (m = o.endsWith("Capture"), r = o.slice(2, m ? o.length - 7 : void 0), g = n[ze] || null, g = g != null ? g[o] : null, typeof g == "function" && n.removeEventListener(r, g, m), typeof f == "function")) {
              typeof g != "function" && g !== null && (o in n ? n[o] = null : n.hasAttribute(o) && n.removeAttribute(o)), n.addEventListener(r, f, m);
              break t;
            }
            o in n ? n[o] = f : f === !0 ? n.setAttribute(o, "") : Ha(n, o, f);
          }
    }
  }
  function be(n, r, o) {
    switch (r) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        kt("error", n), kt("load", n);
        var f = !1, m = !1, g;
        for (g in o)
          if (o.hasOwnProperty(g)) {
            var v = o[g];
            if (v != null)
              switch (g) {
                case "src":
                  f = !0;
                  break;
                case "srcSet":
                  m = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(i(137, r));
                default:
                  _t(n, r, g, v, o, null);
              }
          }
        m && _t(n, r, "srcSet", o.srcSet, o, null), f && _t(n, r, "src", o.src, o, null);
        return;
      case "input":
        kt("invalid", n);
        var x = g = v = m = null, C = null, N = null;
        for (f in o)
          if (o.hasOwnProperty(f)) {
            var q = o[f];
            if (q != null)
              switch (f) {
                case "name":
                  m = q;
                  break;
                case "type":
                  v = q;
                  break;
                case "checked":
                  C = q;
                  break;
                case "defaultChecked":
                  N = q;
                  break;
                case "value":
                  g = q;
                  break;
                case "defaultValue":
                  x = q;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (q != null)
                    throw Error(i(137, r));
                  break;
                default:
                  _t(n, r, f, q, o, null);
              }
          }
        vp(
          n,
          g,
          x,
          C,
          N,
          v,
          m,
          !1
        ), Ua(n);
        return;
      case "select":
        kt("invalid", n), f = v = g = null;
        for (m in o)
          if (o.hasOwnProperty(m) && (x = o[m], x != null))
            switch (m) {
              case "value":
                g = x;
                break;
              case "defaultValue":
                v = x;
                break;
              case "multiple":
                f = x;
              default:
                _t(n, r, m, x, o, null);
            }
        r = g, o = v, n.multiple = !!f, r != null ? Yl(n, !!f, r, !1) : o != null && Yl(n, !!f, o, !0);
        return;
      case "textarea":
        kt("invalid", n), g = m = f = null;
        for (v in o)
          if (o.hasOwnProperty(v) && (x = o[v], x != null))
            switch (v) {
              case "value":
                f = x;
                break;
              case "defaultValue":
                m = x;
                break;
              case "children":
                g = x;
                break;
              case "dangerouslySetInnerHTML":
                if (x != null) throw Error(i(91));
                break;
              default:
                _t(n, r, v, x, o, null);
            }
        xp(n, f, m, g), Ua(n);
        return;
      case "option":
        for (C in o)
          o.hasOwnProperty(C) && (f = o[C], f != null) && (C === "selected" ? n.selected = f && typeof f != "function" && typeof f != "symbol" : _t(n, r, C, f, o, null));
        return;
      case "dialog":
        kt("beforetoggle", n), kt("toggle", n), kt("cancel", n), kt("close", n);
        break;
      case "iframe":
      case "object":
        kt("load", n);
        break;
      case "video":
      case "audio":
        for (f = 0; f < Dr.length; f++)
          kt(Dr[f], n);
        break;
      case "image":
        kt("error", n), kt("load", n);
        break;
      case "details":
        kt("toggle", n);
        break;
      case "embed":
      case "source":
      case "link":
        kt("error", n), kt("load", n);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (N in o)
          if (o.hasOwnProperty(N) && (f = o[N], f != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(i(137, r));
              default:
                _t(n, r, N, f, o, null);
            }
        return;
      default:
        if (Bc(r)) {
          for (q in o)
            o.hasOwnProperty(q) && (f = o[q], f !== void 0 && yh(
              n,
              r,
              q,
              f,
              o,
              void 0
            ));
          return;
        }
    }
    for (x in o)
      o.hasOwnProperty(x) && (f = o[x], f != null && _t(n, r, x, f, o, null));
  }
  function Q2(n, r, o, f) {
    switch (r) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var m = null, g = null, v = null, x = null, C = null, N = null, q = null;
        for (z in o) {
          var W = o[z];
          if (o.hasOwnProperty(z) && W != null)
            switch (z) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                C = W;
              default:
                f.hasOwnProperty(z) || _t(n, r, z, null, f, W);
            }
        }
        for (var L in f) {
          var z = f[L];
          if (W = o[L], f.hasOwnProperty(L) && (z != null || W != null))
            switch (L) {
              case "type":
                g = z;
                break;
              case "name":
                m = z;
                break;
              case "checked":
                N = z;
                break;
              case "defaultChecked":
                q = z;
                break;
              case "value":
                v = z;
                break;
              case "defaultValue":
                x = z;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(i(137, r));
                break;
              default:
                z !== W && _t(
                  n,
                  r,
                  L,
                  z,
                  f,
                  W
                );
            }
        }
        Oc(
          n,
          v,
          x,
          C,
          N,
          q,
          g,
          m
        );
        return;
      case "select":
        z = v = x = L = null;
        for (g in o)
          if (C = o[g], o.hasOwnProperty(g) && C != null)
            switch (g) {
              case "value":
                break;
              case "multiple":
                z = C;
              default:
                f.hasOwnProperty(g) || _t(
                  n,
                  r,
                  g,
                  null,
                  f,
                  C
                );
            }
        for (m in f)
          if (g = f[m], C = o[m], f.hasOwnProperty(m) && (g != null || C != null))
            switch (m) {
              case "value":
                L = g;
                break;
              case "defaultValue":
                x = g;
                break;
              case "multiple":
                v = g;
              default:
                g !== C && _t(
                  n,
                  r,
                  m,
                  g,
                  f,
                  C
                );
            }
        r = x, o = v, f = z, L != null ? Yl(n, !!o, L, !1) : !!f != !!o && (r != null ? Yl(n, !!o, r, !0) : Yl(n, !!o, o ? [] : "", !1));
        return;
      case "textarea":
        z = L = null;
        for (x in o)
          if (m = o[x], o.hasOwnProperty(x) && m != null && !f.hasOwnProperty(x))
            switch (x) {
              case "value":
                break;
              case "children":
                break;
              default:
                _t(n, r, x, null, f, m);
            }
        for (v in f)
          if (m = f[v], g = o[v], f.hasOwnProperty(v) && (m != null || g != null))
            switch (v) {
              case "value":
                L = m;
                break;
              case "defaultValue":
                z = m;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(i(91));
                break;
              default:
                m !== g && _t(n, r, v, m, f, g);
            }
        Sp(n, L, z);
        return;
      case "option":
        for (var gt in o)
          L = o[gt], o.hasOwnProperty(gt) && L != null && !f.hasOwnProperty(gt) && (gt === "selected" ? n.selected = !1 : _t(
            n,
            r,
            gt,
            null,
            f,
            L
          ));
        for (C in f)
          L = f[C], z = o[C], f.hasOwnProperty(C) && L !== z && (L != null || z != null) && (C === "selected" ? n.selected = L && typeof L != "function" && typeof L != "symbol" : _t(
            n,
            r,
            C,
            L,
            f,
            z
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var dt in o)
          L = o[dt], o.hasOwnProperty(dt) && L != null && !f.hasOwnProperty(dt) && _t(n, r, dt, null, f, L);
        for (N in f)
          if (L = f[N], z = o[N], f.hasOwnProperty(N) && L !== z && (L != null || z != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (L != null)
                  throw Error(i(137, r));
                break;
              default:
                _t(
                  n,
                  r,
                  N,
                  L,
                  f,
                  z
                );
            }
        return;
      default:
        if (Bc(r)) {
          for (var Ut in o)
            L = o[Ut], o.hasOwnProperty(Ut) && L !== void 0 && !f.hasOwnProperty(Ut) && yh(
              n,
              r,
              Ut,
              void 0,
              f,
              L
            );
          for (q in f)
            L = f[q], z = o[q], !f.hasOwnProperty(q) || L === z || L === void 0 && z === void 0 || yh(
              n,
              r,
              q,
              L,
              f,
              z
            );
          return;
        }
    }
    for (var D in o)
      L = o[D], o.hasOwnProperty(D) && L != null && !f.hasOwnProperty(D) && _t(n, r, D, null, f, L);
    for (W in f)
      L = f[W], z = o[W], !f.hasOwnProperty(W) || L === z || L == null && z == null || _t(n, r, W, L, f, z);
  }
  var bh = null, vh = null;
  function Lo(n) {
    return n.nodeType === 9 ? n : n.ownerDocument;
  }
  function wy(n) {
    switch (n) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Ay(n, r) {
    if (n === 0)
      switch (r) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return n === 1 && r === "foreignObject" ? 0 : n;
  }
  function Sh(n, r) {
    return n === "textarea" || n === "noscript" || typeof r.children == "string" || typeof r.children == "number" || typeof r.children == "bigint" || typeof r.dangerouslySetInnerHTML == "object" && r.dangerouslySetInnerHTML !== null && r.dangerouslySetInnerHTML.__html != null;
  }
  var xh = null;
  function Z2() {
    var n = window.event;
    return n && n.type === "popstate" ? n === xh ? !1 : (xh = n, !0) : (xh = null, !1);
  }
  var Cy = typeof setTimeout == "function" ? setTimeout : void 0, I2 = typeof clearTimeout == "function" ? clearTimeout : void 0, ky = typeof Promise == "function" ? Promise : void 0, P2 = typeof queueMicrotask == "function" ? queueMicrotask : typeof ky < "u" ? function(n) {
    return ky.resolve(null).then(n).catch(F2);
  } : Cy;
  function F2(n) {
    setTimeout(function() {
      throw n;
    });
  }
  function _n(n) {
    return n === "head";
  }
  function My(n, r) {
    var o = r, f = 0, m = 0;
    do {
      var g = o.nextSibling;
      if (n.removeChild(o), g && g.nodeType === 8)
        if (o = g.data, o === "/$") {
          if (0 < f && 8 > f) {
            o = f;
            var v = n.ownerDocument;
            if (o & 1 && Rr(v.documentElement), o & 2 && Rr(v.body), o & 4)
              for (o = v.head, Rr(o), v = o.firstChild; v; ) {
                var x = v.nextSibling, C = v.nodeName;
                v[Ks] || C === "SCRIPT" || C === "STYLE" || C === "LINK" && v.rel.toLowerCase() === "stylesheet" || o.removeChild(v), v = x;
              }
          }
          if (m === 0) {
            n.removeChild(g), Vr(r);
            return;
          }
          m--;
        } else
          o === "$" || o === "$?" || o === "$!" ? m++ : f = o.charCodeAt(0) - 48;
      else f = 0;
      o = g;
    } while (o);
    Vr(r);
  }
  function wh(n) {
    var r = n.firstChild;
    for (r && r.nodeType === 10 && (r = r.nextSibling); r; ) {
      var o = r;
      switch (r = r.nextSibling, o.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          wh(o), Mc(o);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (o.rel.toLowerCase() === "stylesheet") continue;
      }
      n.removeChild(o);
    }
  }
  function $2(n, r, o, f) {
    for (; n.nodeType === 1; ) {
      var m = o;
      if (n.nodeName.toLowerCase() !== r.toLowerCase()) {
        if (!f && (n.nodeName !== "INPUT" || n.type !== "hidden"))
          break;
      } else if (f) {
        if (!n[Ks])
          switch (r) {
            case "meta":
              if (!n.hasAttribute("itemprop")) break;
              return n;
            case "link":
              if (g = n.getAttribute("rel"), g === "stylesheet" && n.hasAttribute("data-precedence"))
                break;
              if (g !== m.rel || n.getAttribute("href") !== (m.href == null || m.href === "" ? null : m.href) || n.getAttribute("crossorigin") !== (m.crossOrigin == null ? null : m.crossOrigin) || n.getAttribute("title") !== (m.title == null ? null : m.title))
                break;
              return n;
            case "style":
              if (n.hasAttribute("data-precedence")) break;
              return n;
            case "script":
              if (g = n.getAttribute("src"), (g !== (m.src == null ? null : m.src) || n.getAttribute("type") !== (m.type == null ? null : m.type) || n.getAttribute("crossorigin") !== (m.crossOrigin == null ? null : m.crossOrigin)) && g && n.hasAttribute("async") && !n.hasAttribute("itemprop"))
                break;
              return n;
            default:
              return n;
          }
      } else if (r === "input" && n.type === "hidden") {
        var g = m.name == null ? null : "" + m.name;
        if (m.type === "hidden" && n.getAttribute("name") === g)
          return n;
      } else return n;
      if (n = Ai(n.nextSibling), n === null) break;
    }
    return null;
  }
  function J2(n, r, o) {
    if (r === "") return null;
    for (; n.nodeType !== 3; )
      if ((n.nodeType !== 1 || n.nodeName !== "INPUT" || n.type !== "hidden") && !o || (n = Ai(n.nextSibling), n === null)) return null;
    return n;
  }
  function Ah(n) {
    return n.data === "$!" || n.data === "$?" && n.ownerDocument.readyState === "complete";
  }
  function tA(n, r) {
    var o = n.ownerDocument;
    if (n.data !== "$?" || o.readyState === "complete")
      r();
    else {
      var f = function() {
        r(), o.removeEventListener("DOMContentLoaded", f);
      };
      o.addEventListener("DOMContentLoaded", f), n._reactRetry = f;
    }
  }
  function Ai(n) {
    for (; n != null; n = n.nextSibling) {
      var r = n.nodeType;
      if (r === 1 || r === 3) break;
      if (r === 8) {
        if (r = n.data, r === "$" || r === "$!" || r === "$?" || r === "F!" || r === "F")
          break;
        if (r === "/$") return null;
      }
    }
    return n;
  }
  var Ch = null;
  function Ty(n) {
    n = n.previousSibling;
    for (var r = 0; n; ) {
      if (n.nodeType === 8) {
        var o = n.data;
        if (o === "$" || o === "$!" || o === "$?") {
          if (r === 0) return n;
          r--;
        } else o === "/$" && r++;
      }
      n = n.previousSibling;
    }
    return null;
  }
  function Ey(n, r, o) {
    switch (r = Lo(o), n) {
      case "html":
        if (n = r.documentElement, !n) throw Error(i(452));
        return n;
      case "head":
        if (n = r.head, !n) throw Error(i(453));
        return n;
      case "body":
        if (n = r.body, !n) throw Error(i(454));
        return n;
      default:
        throw Error(i(451));
    }
  }
  function Rr(n) {
    for (var r = n.attributes; r.length; )
      n.removeAttributeNode(r[0]);
    Mc(n);
  }
  var di = /* @__PURE__ */ new Map(), Dy = /* @__PURE__ */ new Set();
  function zo(n) {
    return typeof n.getRootNode == "function" ? n.getRootNode() : n.nodeType === 9 ? n : n.ownerDocument;
  }
  var hn = I.d;
  I.d = {
    f: eA,
    r: iA,
    D: nA,
    C: lA,
    L: sA,
    m: rA,
    X: oA,
    S: aA,
    M: uA
  };
  function eA() {
    var n = hn.f(), r = Mo();
    return n || r;
  }
  function iA(n) {
    var r = Ul(n);
    r !== null && r.tag === 5 && r.type === "form" ? Ig(r) : hn.r(n);
  }
  var bs = typeof document > "u" ? null : document;
  function Oy(n, r, o) {
    var f = bs;
    if (f && typeof r == "string" && r) {
      var m = ri(r);
      m = 'link[rel="' + n + '"][href="' + m + '"]', typeof o == "string" && (m += '[crossorigin="' + o + '"]'), Dy.has(m) || (Dy.add(m), n = { rel: n, crossOrigin: o, href: r }, f.querySelector(m) === null && (r = f.createElement("link"), be(r, "link", n), ce(r), f.head.appendChild(r)));
    }
  }
  function nA(n) {
    hn.D(n), Oy("dns-prefetch", n, null);
  }
  function lA(n, r) {
    hn.C(n, r), Oy("preconnect", n, r);
  }
  function sA(n, r, o) {
    hn.L(n, r, o);
    var f = bs;
    if (f && n && r) {
      var m = 'link[rel="preload"][as="' + ri(r) + '"]';
      r === "image" && o && o.imageSrcSet ? (m += '[imagesrcset="' + ri(
        o.imageSrcSet
      ) + '"]', typeof o.imageSizes == "string" && (m += '[imagesizes="' + ri(
        o.imageSizes
      ) + '"]')) : m += '[href="' + ri(n) + '"]';
      var g = m;
      switch (r) {
        case "style":
          g = vs(n);
          break;
        case "script":
          g = Ss(n);
      }
      di.has(g) || (n = p(
        {
          rel: "preload",
          href: r === "image" && o && o.imageSrcSet ? void 0 : n,
          as: r
        },
        o
      ), di.set(g, n), f.querySelector(m) !== null || r === "style" && f.querySelector(Br(g)) || r === "script" && f.querySelector(Nr(g)) || (r = f.createElement("link"), be(r, "link", n), ce(r), f.head.appendChild(r)));
    }
  }
  function rA(n, r) {
    hn.m(n, r);
    var o = bs;
    if (o && n) {
      var f = r && typeof r.as == "string" ? r.as : "script", m = 'link[rel="modulepreload"][as="' + ri(f) + '"][href="' + ri(n) + '"]', g = m;
      switch (f) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          g = Ss(n);
      }
      if (!di.has(g) && (n = p({ rel: "modulepreload", href: n }, r), di.set(g, n), o.querySelector(m) === null)) {
        switch (f) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (o.querySelector(Nr(g)))
              return;
        }
        f = o.createElement("link"), be(f, "link", n), ce(f), o.head.appendChild(f);
      }
    }
  }
  function aA(n, r, o) {
    hn.S(n, r, o);
    var f = bs;
    if (f && n) {
      var m = Vl(f).hoistableStyles, g = vs(n);
      r = r || "default";
      var v = m.get(g);
      if (!v) {
        var x = { loading: 0, preload: null };
        if (v = f.querySelector(
          Br(g)
        ))
          x.loading = 5;
        else {
          n = p(
            { rel: "stylesheet", href: n, "data-precedence": r },
            o
          ), (o = di.get(g)) && kh(n, o);
          var C = v = f.createElement("link");
          ce(C), be(C, "link", n), C._p = new Promise(function(N, q) {
            C.onload = N, C.onerror = q;
          }), C.addEventListener("load", function() {
            x.loading |= 1;
          }), C.addEventListener("error", function() {
            x.loading |= 2;
          }), x.loading |= 4, Ho(v, r, f);
        }
        v = {
          type: "stylesheet",
          instance: v,
          count: 1,
          state: x
        }, m.set(g, v);
      }
    }
  }
  function oA(n, r) {
    hn.X(n, r);
    var o = bs;
    if (o && n) {
      var f = Vl(o).hoistableScripts, m = Ss(n), g = f.get(m);
      g || (g = o.querySelector(Nr(m)), g || (n = p({ src: n, async: !0 }, r), (r = di.get(m)) && Mh(n, r), g = o.createElement("script"), ce(g), be(g, "link", n), o.head.appendChild(g)), g = {
        type: "script",
        instance: g,
        count: 1,
        state: null
      }, f.set(m, g));
    }
  }
  function uA(n, r) {
    hn.M(n, r);
    var o = bs;
    if (o && n) {
      var f = Vl(o).hoistableScripts, m = Ss(n), g = f.get(m);
      g || (g = o.querySelector(Nr(m)), g || (n = p({ src: n, async: !0, type: "module" }, r), (r = di.get(m)) && Mh(n, r), g = o.createElement("script"), ce(g), be(g, "link", n), o.head.appendChild(g)), g = {
        type: "script",
        instance: g,
        count: 1,
        state: null
      }, f.set(m, g));
    }
  }
  function Ry(n, r, o, f) {
    var m = (m = pt.current) ? zo(m) : null;
    if (!m) throw Error(i(446));
    switch (n) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof o.precedence == "string" && typeof o.href == "string" ? (r = vs(o.href), o = Vl(
          m
        ).hoistableStyles, f = o.get(r), f || (f = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, o.set(r, f)), f) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (o.rel === "stylesheet" && typeof o.href == "string" && typeof o.precedence == "string") {
          n = vs(o.href);
          var g = Vl(
            m
          ).hoistableStyles, v = g.get(n);
          if (v || (m = m.ownerDocument || m, v = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, g.set(n, v), (g = m.querySelector(
            Br(n)
          )) && !g._p && (v.instance = g, v.state.loading = 5), di.has(n) || (o = {
            rel: "preload",
            as: "style",
            href: o.href,
            crossOrigin: o.crossOrigin,
            integrity: o.integrity,
            media: o.media,
            hrefLang: o.hrefLang,
            referrerPolicy: o.referrerPolicy
          }, di.set(n, o), g || cA(
            m,
            n,
            o,
            v.state
          ))), r && f === null)
            throw Error(i(528, ""));
          return v;
        }
        if (r && f !== null)
          throw Error(i(529, ""));
        return null;
      case "script":
        return r = o.async, o = o.src, typeof o == "string" && r && typeof r != "function" && typeof r != "symbol" ? (r = Ss(o), o = Vl(
          m
        ).hoistableScripts, f = o.get(r), f || (f = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, o.set(r, f)), f) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(i(444, n));
    }
  }
  function vs(n) {
    return 'href="' + ri(n) + '"';
  }
  function Br(n) {
    return 'link[rel="stylesheet"][' + n + "]";
  }
  function By(n) {
    return p({}, n, {
      "data-precedence": n.precedence,
      precedence: null
    });
  }
  function cA(n, r, o, f) {
    n.querySelector('link[rel="preload"][as="style"][' + r + "]") ? f.loading = 1 : (r = n.createElement("link"), f.preload = r, r.addEventListener("load", function() {
      return f.loading |= 1;
    }), r.addEventListener("error", function() {
      return f.loading |= 2;
    }), be(r, "link", o), ce(r), n.head.appendChild(r));
  }
  function Ss(n) {
    return '[src="' + ri(n) + '"]';
  }
  function Nr(n) {
    return "script[async]" + n;
  }
  function Ny(n, r, o) {
    if (r.count++, r.instance === null)
      switch (r.type) {
        case "style":
          var f = n.querySelector(
            'style[data-href~="' + ri(o.href) + '"]'
          );
          if (f)
            return r.instance = f, ce(f), f;
          var m = p({}, o, {
            "data-href": o.href,
            "data-precedence": o.precedence,
            href: null,
            precedence: null
          });
          return f = (n.ownerDocument || n).createElement(
            "style"
          ), ce(f), be(f, "style", m), Ho(f, o.precedence, n), r.instance = f;
        case "stylesheet":
          m = vs(o.href);
          var g = n.querySelector(
            Br(m)
          );
          if (g)
            return r.state.loading |= 4, r.instance = g, ce(g), g;
          f = By(o), (m = di.get(m)) && kh(f, m), g = (n.ownerDocument || n).createElement("link"), ce(g);
          var v = g;
          return v._p = new Promise(function(x, C) {
            v.onload = x, v.onerror = C;
          }), be(g, "link", f), r.state.loading |= 4, Ho(g, o.precedence, n), r.instance = g;
        case "script":
          return g = Ss(o.src), (m = n.querySelector(
            Nr(g)
          )) ? (r.instance = m, ce(m), m) : (f = o, (m = di.get(g)) && (f = p({}, o), Mh(f, m)), n = n.ownerDocument || n, m = n.createElement("script"), ce(m), be(m, "link", f), n.head.appendChild(m), r.instance = m);
        case "void":
          return null;
        default:
          throw Error(i(443, r.type));
      }
    else
      r.type === "stylesheet" && (r.state.loading & 4) === 0 && (f = r.instance, r.state.loading |= 4, Ho(f, o.precedence, n));
    return r.instance;
  }
  function Ho(n, r, o) {
    for (var f = o.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), m = f.length ? f[f.length - 1] : null, g = m, v = 0; v < f.length; v++) {
      var x = f[v];
      if (x.dataset.precedence === r) g = x;
      else if (g !== m) break;
    }
    g ? g.parentNode.insertBefore(n, g.nextSibling) : (r = o.nodeType === 9 ? o.head : o, r.insertBefore(n, r.firstChild));
  }
  function kh(n, r) {
    n.crossOrigin == null && (n.crossOrigin = r.crossOrigin), n.referrerPolicy == null && (n.referrerPolicy = r.referrerPolicy), n.title == null && (n.title = r.title);
  }
  function Mh(n, r) {
    n.crossOrigin == null && (n.crossOrigin = r.crossOrigin), n.referrerPolicy == null && (n.referrerPolicy = r.referrerPolicy), n.integrity == null && (n.integrity = r.integrity);
  }
  var _o = null;
  function Ly(n, r, o) {
    if (_o === null) {
      var f = /* @__PURE__ */ new Map(), m = _o = /* @__PURE__ */ new Map();
      m.set(o, f);
    } else
      m = _o, f = m.get(o), f || (f = /* @__PURE__ */ new Map(), m.set(o, f));
    if (f.has(n)) return f;
    for (f.set(n, null), o = o.getElementsByTagName(n), m = 0; m < o.length; m++) {
      var g = o[m];
      if (!(g[Ks] || g[Ce] || n === "link" && g.getAttribute("rel") === "stylesheet") && g.namespaceURI !== "http://www.w3.org/2000/svg") {
        var v = g.getAttribute(r) || "";
        v = n + v;
        var x = f.get(v);
        x ? x.push(g) : f.set(v, [g]);
      }
    }
    return f;
  }
  function zy(n, r, o) {
    n = n.ownerDocument || n, n.head.insertBefore(
      o,
      r === "title" ? n.querySelector("head > title") : null
    );
  }
  function fA(n, r, o) {
    if (o === 1 || r.itemProp != null) return !1;
    switch (n) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof r.precedence != "string" || typeof r.href != "string" || r.href === "")
          break;
        return !0;
      case "link":
        if (typeof r.rel != "string" || typeof r.href != "string" || r.href === "" || r.onLoad || r.onError)
          break;
        return r.rel === "stylesheet" ? (n = r.disabled, typeof r.precedence == "string" && n == null) : !0;
      case "script":
        if (r.async && typeof r.async != "function" && typeof r.async != "symbol" && !r.onLoad && !r.onError && r.src && typeof r.src == "string")
          return !0;
    }
    return !1;
  }
  function Hy(n) {
    return !(n.type === "stylesheet" && (n.state.loading & 3) === 0);
  }
  var Lr = null;
  function hA() {
  }
  function dA(n, r, o) {
    if (Lr === null) throw Error(i(475));
    var f = Lr;
    if (r.type === "stylesheet" && (typeof o.media != "string" || matchMedia(o.media).matches !== !1) && (r.state.loading & 4) === 0) {
      if (r.instance === null) {
        var m = vs(o.href), g = n.querySelector(
          Br(m)
        );
        if (g) {
          n = g._p, n !== null && typeof n == "object" && typeof n.then == "function" && (f.count++, f = Uo.bind(f), n.then(f, f)), r.state.loading |= 4, r.instance = g, ce(g);
          return;
        }
        g = n.ownerDocument || n, o = By(o), (m = di.get(m)) && kh(o, m), g = g.createElement("link"), ce(g);
        var v = g;
        v._p = new Promise(function(x, C) {
          v.onload = x, v.onerror = C;
        }), be(g, "link", o), r.instance = g;
      }
      f.stylesheets === null && (f.stylesheets = /* @__PURE__ */ new Map()), f.stylesheets.set(r, n), (n = r.state.preload) && (r.state.loading & 3) === 0 && (f.count++, r = Uo.bind(f), n.addEventListener("load", r), n.addEventListener("error", r));
    }
  }
  function mA() {
    if (Lr === null) throw Error(i(475));
    var n = Lr;
    return n.stylesheets && n.count === 0 && Th(n, n.stylesheets), 0 < n.count ? function(r) {
      var o = setTimeout(function() {
        if (n.stylesheets && Th(n, n.stylesheets), n.unsuspend) {
          var f = n.unsuspend;
          n.unsuspend = null, f();
        }
      }, 6e4);
      return n.unsuspend = r, function() {
        n.unsuspend = null, clearTimeout(o);
      };
    } : null;
  }
  function Uo() {
    if (this.count--, this.count === 0) {
      if (this.stylesheets) Th(this, this.stylesheets);
      else if (this.unsuspend) {
        var n = this.unsuspend;
        this.unsuspend = null, n();
      }
    }
  }
  var Vo = null;
  function Th(n, r) {
    n.stylesheets = null, n.unsuspend !== null && (n.count++, Vo = /* @__PURE__ */ new Map(), r.forEach(pA, n), Vo = null, Uo.call(n));
  }
  function pA(n, r) {
    if (!(r.state.loading & 4)) {
      var o = Vo.get(n);
      if (o) var f = o.get(null);
      else {
        o = /* @__PURE__ */ new Map(), Vo.set(n, o);
        for (var m = n.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), g = 0; g < m.length; g++) {
          var v = m[g];
          (v.nodeName === "LINK" || v.getAttribute("media") !== "not all") && (o.set(v.dataset.precedence, v), f = v);
        }
        f && o.set(null, f);
      }
      m = r.instance, v = m.getAttribute("data-precedence"), g = o.get(v) || f, g === f && o.set(null, m), o.set(v, m), this.count++, f = Uo.bind(this), m.addEventListener("load", f), m.addEventListener("error", f), g ? g.parentNode.insertBefore(m, g.nextSibling) : (n = n.nodeType === 9 ? n.head : n, n.insertBefore(m, n.firstChild)), r.state.loading |= 4;
    }
  }
  var zr = {
    $$typeof: V,
    Provider: null,
    Consumer: null,
    _currentValue: lt,
    _currentValue2: lt,
    _threadCount: 0
  };
  function gA(n, r, o, f, m, g, v, x) {
    this.tag = 1, this.containerInfo = n, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = wc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = wc(0), this.hiddenUpdates = wc(null), this.identifierPrefix = f, this.onUncaughtError = m, this.onCaughtError = g, this.onRecoverableError = v, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = x, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function _y(n, r, o, f, m, g, v, x, C, N, q, W) {
    return n = new gA(
      n,
      r,
      o,
      v,
      x,
      C,
      N,
      W
    ), r = 1, g === !0 && (r |= 24), g = Ie(3, null, null, r), n.current = g, g.stateNode = n, r = of(), r.refCount++, n.pooledCache = r, r.refCount++, g.memoizedState = {
      element: f,
      isDehydrated: o,
      cache: r
    }, hf(g), n;
  }
  function Uy(n) {
    return n ? (n = Fl, n) : Fl;
  }
  function Vy(n, r, o, f, m, g) {
    m = Uy(m), f.context === null ? f.context = m : f.pendingContext = m, f = Cn(r), f.payload = { element: o }, g = g === void 0 ? null : g, g !== null && (f.callback = g), o = kn(n, f, r), o !== null && (ti(o, n, r), fr(o, n, r));
  }
  function qy(n, r) {
    if (n = n.memoizedState, n !== null && n.dehydrated !== null) {
      var o = n.retryLane;
      n.retryLane = o !== 0 && o < r ? o : r;
    }
  }
  function Eh(n, r) {
    qy(n, r), (n = n.alternate) && qy(n, r);
  }
  function jy(n) {
    if (n.tag === 13) {
      var r = Pl(n, 67108864);
      r !== null && ti(r, n, 67108864), Eh(n, 67108864);
    }
  }
  var qo = !0;
  function yA(n, r, o, f) {
    var m = _.T;
    _.T = null;
    var g = I.p;
    try {
      I.p = 2, Dh(n, r, o, f);
    } finally {
      I.p = g, _.T = m;
    }
  }
  function bA(n, r, o, f) {
    var m = _.T;
    _.T = null;
    var g = I.p;
    try {
      I.p = 8, Dh(n, r, o, f);
    } finally {
      I.p = g, _.T = m;
    }
  }
  function Dh(n, r, o, f) {
    if (qo) {
      var m = Oh(f);
      if (m === null)
        gh(
          n,
          r,
          f,
          jo,
          o
        ), Gy(n, f);
      else if (SA(
        m,
        n,
        r,
        o,
        f
      ))
        f.stopPropagation();
      else if (Gy(n, f), r & 4 && -1 < vA.indexOf(n)) {
        for (; m !== null; ) {
          var g = Ul(m);
          if (g !== null)
            switch (g.tag) {
              case 3:
                if (g = g.stateNode, g.current.memoizedState.isDehydrated) {
                  var v = ll(g.pendingLanes);
                  if (v !== 0) {
                    var x = g;
                    for (x.pendingLanes |= 2, x.entangledLanes |= 2; v; ) {
                      var C = 1 << 31 - Qe(v);
                      x.entanglements[1] |= C, v &= ~C;
                    }
                    Li(g), (Lt & 6) === 0 && (Co = Di() + 500, Er(0));
                  }
                }
                break;
              case 13:
                x = Pl(g, 2), x !== null && ti(x, g, 2), Mo(), Eh(g, 2);
            }
          if (g = Oh(f), g === null && gh(
            n,
            r,
            f,
            jo,
            o
          ), g === m) break;
          m = g;
        }
        m !== null && f.stopPropagation();
      } else
        gh(
          n,
          r,
          f,
          null,
          o
        );
    }
  }
  function Oh(n) {
    return n = Lc(n), Rh(n);
  }
  var jo = null;
  function Rh(n) {
    if (jo = null, n = _l(n), n !== null) {
      var r = a(n);
      if (r === null) n = null;
      else {
        var o = r.tag;
        if (o === 13) {
          if (n = u(r), n !== null) return n;
          n = null;
        } else if (o === 3) {
          if (r.stateNode.current.memoizedState.isDehydrated)
            return r.tag === 3 ? r.stateNode.containerInfo : null;
          n = null;
        } else r !== n && (n = null);
      }
    }
    return jo = n, null;
  }
  function Yy(n) {
    switch (n) {
      case "beforetoggle":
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
      case "toggle":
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
        return 2;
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
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (lw()) {
          case ip:
            return 2;
          case np:
            return 8;
          case Ba:
          case sw:
            return 32;
          case lp:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Bh = !1, Un = null, Vn = null, qn = null, Hr = /* @__PURE__ */ new Map(), _r = /* @__PURE__ */ new Map(), jn = [], vA = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Gy(n, r) {
    switch (n) {
      case "focusin":
      case "focusout":
        Un = null;
        break;
      case "dragenter":
      case "dragleave":
        Vn = null;
        break;
      case "mouseover":
      case "mouseout":
        qn = null;
        break;
      case "pointerover":
      case "pointerout":
        Hr.delete(r.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        _r.delete(r.pointerId);
    }
  }
  function Ur(n, r, o, f, m, g) {
    return n === null || n.nativeEvent !== g ? (n = {
      blockedOn: r,
      domEventName: o,
      eventSystemFlags: f,
      nativeEvent: g,
      targetContainers: [m]
    }, r !== null && (r = Ul(r), r !== null && jy(r)), n) : (n.eventSystemFlags |= f, r = n.targetContainers, m !== null && r.indexOf(m) === -1 && r.push(m), n);
  }
  function SA(n, r, o, f, m) {
    switch (r) {
      case "focusin":
        return Un = Ur(
          Un,
          n,
          r,
          o,
          f,
          m
        ), !0;
      case "dragenter":
        return Vn = Ur(
          Vn,
          n,
          r,
          o,
          f,
          m
        ), !0;
      case "mouseover":
        return qn = Ur(
          qn,
          n,
          r,
          o,
          f,
          m
        ), !0;
      case "pointerover":
        var g = m.pointerId;
        return Hr.set(
          g,
          Ur(
            Hr.get(g) || null,
            n,
            r,
            o,
            f,
            m
          )
        ), !0;
      case "gotpointercapture":
        return g = m.pointerId, _r.set(
          g,
          Ur(
            _r.get(g) || null,
            n,
            r,
            o,
            f,
            m
          )
        ), !0;
    }
    return !1;
  }
  function Xy(n) {
    var r = _l(n.target);
    if (r !== null) {
      var o = a(r);
      if (o !== null) {
        if (r = o.tag, r === 13) {
          if (r = u(o), r !== null) {
            n.blockedOn = r, dw(n.priority, function() {
              if (o.tag === 13) {
                var f = Je();
                f = Ac(f);
                var m = Pl(o, f);
                m !== null && ti(m, o, f), Eh(o, f);
              }
            });
            return;
          }
        } else if (r === 3 && o.stateNode.current.memoizedState.isDehydrated) {
          n.blockedOn = o.tag === 3 ? o.stateNode.containerInfo : null;
          return;
        }
      }
    }
    n.blockedOn = null;
  }
  function Yo(n) {
    if (n.blockedOn !== null) return !1;
    for (var r = n.targetContainers; 0 < r.length; ) {
      var o = Oh(n.nativeEvent);
      if (o === null) {
        o = n.nativeEvent;
        var f = new o.constructor(
          o.type,
          o
        );
        Nc = f, o.target.dispatchEvent(f), Nc = null;
      } else
        return r = Ul(o), r !== null && jy(r), n.blockedOn = o, !1;
      r.shift();
    }
    return !0;
  }
  function Wy(n, r, o) {
    Yo(n) && o.delete(r);
  }
  function xA() {
    Bh = !1, Un !== null && Yo(Un) && (Un = null), Vn !== null && Yo(Vn) && (Vn = null), qn !== null && Yo(qn) && (qn = null), Hr.forEach(Wy), _r.forEach(Wy);
  }
  function Go(n, r) {
    n.blockedOn === r && (n.blockedOn = null, Bh || (Bh = !0, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      xA
    )));
  }
  var Xo = null;
  function Ky(n) {
    Xo !== n && (Xo = n, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      function() {
        Xo === n && (Xo = null);
        for (var r = 0; r < n.length; r += 3) {
          var o = n[r], f = n[r + 1], m = n[r + 2];
          if (typeof f != "function") {
            if (Rh(f || o) === null)
              continue;
            break;
          }
          var g = Ul(o);
          g !== null && (n.splice(r, 3), r -= 3, Rf(
            g,
            {
              pending: !0,
              data: m,
              method: o.method,
              action: f
            },
            f,
            m
          ));
        }
      }
    ));
  }
  function Vr(n) {
    function r(C) {
      return Go(C, n);
    }
    Un !== null && Go(Un, n), Vn !== null && Go(Vn, n), qn !== null && Go(qn, n), Hr.forEach(r), _r.forEach(r);
    for (var o = 0; o < jn.length; o++) {
      var f = jn[o];
      f.blockedOn === n && (f.blockedOn = null);
    }
    for (; 0 < jn.length && (o = jn[0], o.blockedOn === null); )
      Xy(o), o.blockedOn === null && jn.shift();
    if (o = (n.ownerDocument || n).$$reactFormReplay, o != null)
      for (f = 0; f < o.length; f += 3) {
        var m = o[f], g = o[f + 1], v = m[ze] || null;
        if (typeof g == "function")
          v || Ky(o);
        else if (v) {
          var x = null;
          if (g && g.hasAttribute("formAction")) {
            if (m = g, v = g[ze] || null)
              x = v.formAction;
            else if (Rh(m) !== null) continue;
          } else x = v.action;
          typeof x == "function" ? o[f + 1] = x : (o.splice(f, 3), f -= 3), Ky(o);
        }
      }
  }
  function Nh(n) {
    this._internalRoot = n;
  }
  Wo.prototype.render = Nh.prototype.render = function(n) {
    var r = this._internalRoot;
    if (r === null) throw Error(i(409));
    var o = r.current, f = Je();
    Vy(o, f, n, r, null, null);
  }, Wo.prototype.unmount = Nh.prototype.unmount = function() {
    var n = this._internalRoot;
    if (n !== null) {
      this._internalRoot = null;
      var r = n.containerInfo;
      Vy(n.current, 2, null, n, null, null), Mo(), r[Hl] = null;
    }
  };
  function Wo(n) {
    this._internalRoot = n;
  }
  Wo.prototype.unstable_scheduleHydration = function(n) {
    if (n) {
      var r = up();
      n = { blockedOn: null, target: n, priority: r };
      for (var o = 0; o < jn.length && r !== 0 && r < jn[o].priority; o++) ;
      jn.splice(o, 0, n), o === 0 && Xy(n);
    }
  };
  var Qy = t.version;
  if (Qy !== "19.1.1")
    throw Error(
      i(
        527,
        Qy,
        "19.1.1"
      )
    );
  I.findDOMNode = function(n) {
    var r = n._reactInternals;
    if (r === void 0)
      throw typeof n.render == "function" ? Error(i(188)) : (n = Object.keys(n).join(","), Error(i(268, n)));
    return n = h(r), n = n !== null ? d(n) : null, n = n === null ? null : n.stateNode, n;
  };
  var wA = {
    bundleType: 0,
    version: "19.1.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: _,
    reconcilerVersion: "19.1.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ko = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ko.isDisabled && Ko.supportsFiber)
      try {
        Gs = Ko.inject(
          wA
        ), Ke = Ko;
      } catch {
      }
  }
  return jr.createRoot = function(n, r) {
    if (!s(n)) throw Error(i(299));
    var o = !1, f = "", m = u0, g = c0, v = f0, x = null;
    return r != null && (r.unstable_strictMode === !0 && (o = !0), r.identifierPrefix !== void 0 && (f = r.identifierPrefix), r.onUncaughtError !== void 0 && (m = r.onUncaughtError), r.onCaughtError !== void 0 && (g = r.onCaughtError), r.onRecoverableError !== void 0 && (v = r.onRecoverableError), r.unstable_transitionCallbacks !== void 0 && (x = r.unstable_transitionCallbacks)), r = _y(
      n,
      1,
      !1,
      null,
      null,
      o,
      f,
      m,
      g,
      v,
      x,
      null
    ), n[Hl] = r.current, ph(n), new Nh(r);
  }, jr.hydrateRoot = function(n, r, o) {
    if (!s(n)) throw Error(i(299));
    var f = !1, m = "", g = u0, v = c0, x = f0, C = null, N = null;
    return o != null && (o.unstable_strictMode === !0 && (f = !0), o.identifierPrefix !== void 0 && (m = o.identifierPrefix), o.onUncaughtError !== void 0 && (g = o.onUncaughtError), o.onCaughtError !== void 0 && (v = o.onCaughtError), o.onRecoverableError !== void 0 && (x = o.onRecoverableError), o.unstable_transitionCallbacks !== void 0 && (C = o.unstable_transitionCallbacks), o.formState !== void 0 && (N = o.formState)), r = _y(
      n,
      1,
      !0,
      r,
      o ?? null,
      f,
      m,
      g,
      v,
      x,
      C,
      N
    ), r.context = Uy(null), o = r.current, f = Je(), f = Ac(f), m = Cn(f), m.callback = null, kn(o, m, f), o = f, r.current.lanes = o, Ws(r, o), Li(r), n[Hl] = r.current, ph(n), new Wo(r);
  }, jr.version = "19.1.1", jr;
}
var n1;
function BA() {
  if (n1) return zh.exports;
  n1 = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (t) {
        console.error(t);
      }
  }
  return l(), zh.exports = RA(), zh.exports;
}
var NA = BA();
function Sd() {
  return Sd = Object.assign ? Object.assign.bind() : function(l) {
    for (var t = 1; t < arguments.length; t++) {
      var e = arguments[t];
      for (var i in e) ({}).hasOwnProperty.call(e, i) && (l[i] = e[i]);
    }
    return l;
  }, Sd.apply(null, arguments);
}
function LA(l, t) {
  if (l == null) return {};
  var e = {};
  for (var i in l) if ({}.hasOwnProperty.call(l, i)) {
    if (t.indexOf(i) !== -1) continue;
    e[i] = l[i];
  }
  return e;
}
var Tt = gm();
let xd = [], ev = [];
(() => {
  let l = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((t) => t ? parseInt(t, 36) : 1);
  for (let t = 0, e = 0; t < l.length; t++)
    (t % 2 ? ev : xd).push(e = e + l[t]);
})();
function zA(l) {
  if (l < 768) return !1;
  for (let t = 0, e = xd.length; ; ) {
    let i = t + e >> 1;
    if (l < xd[i]) e = i;
    else if (l >= ev[i]) t = i + 1;
    else return !0;
    if (t == e) return !1;
  }
}
function l1(l) {
  return l >= 127462 && l <= 127487;
}
const s1 = 8205;
function HA(l, t, e = !0, i = !0) {
  return (e ? iv : _A)(l, t, i);
}
function iv(l, t, e) {
  if (t == l.length) return t;
  t && nv(l.charCodeAt(t)) && lv(l.charCodeAt(t - 1)) && t--;
  let i = qh(l, t);
  for (t += r1(i); t < l.length; ) {
    let s = qh(l, t);
    if (i == s1 || s == s1 || e && zA(s))
      t += r1(s), i = s;
    else if (l1(s)) {
      let a = 0, u = t - 2;
      for (; u >= 0 && l1(qh(l, u)); )
        a++, u -= 2;
      if (a % 2 == 0) break;
      t += 2;
    } else
      break;
  }
  return t;
}
function _A(l, t, e) {
  for (; t > 0; ) {
    let i = iv(l, t - 2, e);
    if (i < t) return i;
    t--;
  }
  return 0;
}
function qh(l, t) {
  let e = l.charCodeAt(t);
  if (!lv(e) || t + 1 == l.length) return e;
  let i = l.charCodeAt(t + 1);
  return nv(i) ? (e - 55296 << 10) + (i - 56320) + 65536 : e;
}
function nv(l) {
  return l >= 56320 && l < 57344;
}
function lv(l) {
  return l >= 55296 && l < 56320;
}
function r1(l) {
  return l < 65536 ? 1 : 2;
}
class Rt {
  /**
  Get the line description around the given position.
  */
  lineAt(t) {
    if (t < 0 || t > this.length)
      throw new RangeError(`Invalid position ${t} in document of length ${this.length}`);
    return this.lineInner(t, !1, 1, 0);
  }
  /**
  Get the description for the given (1-based) line number.
  */
  line(t) {
    if (t < 1 || t > this.lines)
      throw new RangeError(`Invalid line number ${t} in ${this.lines}-line document`);
    return this.lineInner(t, !0, 1, 0);
  }
  /**
  Replace a range of the text with the given content.
  */
  replace(t, e, i) {
    [t, e] = Ns(this, t, e);
    let s = [];
    return this.decompose(
      0,
      t,
      s,
      2
      /* Open.To */
    ), i.length && i.decompose(
      0,
      i.length,
      s,
      3
      /* Open.To */
    ), this.decompose(
      e,
      this.length,
      s,
      1
      /* Open.From */
    ), Vi.from(s, this.length - (e - t) + i.length);
  }
  /**
  Append another document to this one.
  */
  append(t) {
    return this.replace(this.length, this.length, t);
  }
  /**
  Retrieve the text between the given points.
  */
  slice(t, e = this.length) {
    [t, e] = Ns(this, t, e);
    let i = [];
    return this.decompose(t, e, i, 0), Vi.from(i, e - t);
  }
  /**
  Test whether this text is equal to another instance.
  */
  eq(t) {
    if (t == this)
      return !0;
    if (t.length != this.length || t.lines != this.lines)
      return !1;
    let e = this.scanIdentical(t, 1), i = this.length - this.scanIdentical(t, -1), s = new Fr(this), a = new Fr(t);
    for (let u = e, c = e; ; ) {
      if (s.next(u), a.next(u), u = 0, s.lineBreak != a.lineBreak || s.done != a.done || s.value != a.value)
        return !1;
      if (c += s.value.length, s.done || c >= i)
        return !0;
    }
  }
  /**
  Iterate over the text. When `dir` is `-1`, iteration happens
  from end to start. This will return lines and the breaks between
  them as separate strings.
  */
  iter(t = 1) {
    return new Fr(this, t);
  }
  /**
  Iterate over a range of the text. When `from` > `to`, the
  iterator will run in reverse.
  */
  iterRange(t, e = this.length) {
    return new sv(this, t, e);
  }
  /**
  Return a cursor that iterates over the given range of lines,
  _without_ returning the line breaks between, and yielding empty
  strings for empty lines.
  
  When `from` and `to` are given, they should be 1-based line numbers.
  */
  iterLines(t, e) {
    let i;
    if (t == null)
      i = this.iter();
    else {
      e == null && (e = this.lines + 1);
      let s = this.line(t).from;
      i = this.iterRange(s, Math.max(s, e == this.lines + 1 ? this.length : e <= 1 ? 0 : this.line(e - 1).to));
    }
    return new rv(i);
  }
  /**
  Return the document as a string, using newline characters to
  separate lines.
  */
  toString() {
    return this.sliceString(0);
  }
  /**
  Convert the document to an array of lines (which can be
  deserialized again via [`Text.of`](https://codemirror.net/6/docs/ref/#state.Text^of)).
  */
  toJSON() {
    let t = [];
    return this.flatten(t), t;
  }
  /**
  @internal
  */
  constructor() {
  }
  /**
  Create a `Text` instance for the given array of lines.
  */
  static of(t) {
    if (t.length == 0)
      throw new RangeError("A document must have at least one line");
    return t.length == 1 && !t[0] ? Rt.empty : t.length <= 32 ? new ie(t) : Vi.from(ie.split(t, []));
  }
}
class ie extends Rt {
  constructor(t, e = UA(t)) {
    super(), this.text = t, this.length = e;
  }
  get lines() {
    return this.text.length;
  }
  get children() {
    return null;
  }
  lineInner(t, e, i, s) {
    for (let a = 0; ; a++) {
      let u = this.text[a], c = s + u.length;
      if ((e ? i : c) >= t)
        return new VA(s, c, i, u);
      s = c + 1, i++;
    }
  }
  decompose(t, e, i, s) {
    let a = t <= 0 && e >= this.length ? this : new ie(a1(this.text, t, e), Math.min(e, this.length) - Math.max(0, t));
    if (s & 1) {
      let u = i.pop(), c = bu(a.text, u.text.slice(), 0, a.length);
      if (c.length <= 32)
        i.push(new ie(c, u.length + a.length));
      else {
        let h = c.length >> 1;
        i.push(new ie(c.slice(0, h)), new ie(c.slice(h)));
      }
    } else
      i.push(a);
  }
  replace(t, e, i) {
    if (!(i instanceof ie))
      return super.replace(t, e, i);
    [t, e] = Ns(this, t, e);
    let s = bu(this.text, bu(i.text, a1(this.text, 0, t)), e), a = this.length + i.length - (e - t);
    return s.length <= 32 ? new ie(s, a) : Vi.from(ie.split(s, []), a);
  }
  sliceString(t, e = this.length, i = `
`) {
    [t, e] = Ns(this, t, e);
    let s = "";
    for (let a = 0, u = 0; a <= e && u < this.text.length; u++) {
      let c = this.text[u], h = a + c.length;
      a > t && u && (s += i), t < h && e > a && (s += c.slice(Math.max(0, t - a), e - a)), a = h + 1;
    }
    return s;
  }
  flatten(t) {
    for (let e of this.text)
      t.push(e);
  }
  scanIdentical() {
    return 0;
  }
  static split(t, e) {
    let i = [], s = -1;
    for (let a of t)
      i.push(a), s += a.length + 1, i.length == 32 && (e.push(new ie(i, s)), i = [], s = -1);
    return s > -1 && e.push(new ie(i, s)), e;
  }
}
class Vi extends Rt {
  constructor(t, e) {
    super(), this.children = t, this.length = e, this.lines = 0;
    for (let i of t)
      this.lines += i.lines;
  }
  lineInner(t, e, i, s) {
    for (let a = 0; ; a++) {
      let u = this.children[a], c = s + u.length, h = i + u.lines - 1;
      if ((e ? h : c) >= t)
        return u.lineInner(t, e, i, s);
      s = c + 1, i = h + 1;
    }
  }
  decompose(t, e, i, s) {
    for (let a = 0, u = 0; u <= e && a < this.children.length; a++) {
      let c = this.children[a], h = u + c.length;
      if (t <= h && e >= u) {
        let d = s & ((u <= t ? 1 : 0) | (h >= e ? 2 : 0));
        u >= t && h <= e && !d ? i.push(c) : c.decompose(t - u, e - u, i, d);
      }
      u = h + 1;
    }
  }
  replace(t, e, i) {
    if ([t, e] = Ns(this, t, e), i.lines < this.lines)
      for (let s = 0, a = 0; s < this.children.length; s++) {
        let u = this.children[s], c = a + u.length;
        if (t >= a && e <= c) {
          let h = u.replace(t - a, e - a, i), d = this.lines - u.lines + h.lines;
          if (h.lines < d >> 4 && h.lines > d >> 6) {
            let p = this.children.slice();
            return p[s] = h, new Vi(p, this.length - (e - t) + i.length);
          }
          return super.replace(a, c, h);
        }
        a = c + 1;
      }
    return super.replace(t, e, i);
  }
  sliceString(t, e = this.length, i = `
`) {
    [t, e] = Ns(this, t, e);
    let s = "";
    for (let a = 0, u = 0; a < this.children.length && u <= e; a++) {
      let c = this.children[a], h = u + c.length;
      u > t && a && (s += i), t < h && e > u && (s += c.sliceString(t - u, e - u, i)), u = h + 1;
    }
    return s;
  }
  flatten(t) {
    for (let e of this.children)
      e.flatten(t);
  }
  scanIdentical(t, e) {
    if (!(t instanceof Vi))
      return 0;
    let i = 0, [s, a, u, c] = e > 0 ? [0, 0, this.children.length, t.children.length] : [this.children.length - 1, t.children.length - 1, -1, -1];
    for (; ; s += e, a += e) {
      if (s == u || a == c)
        return i;
      let h = this.children[s], d = t.children[a];
      if (h != d)
        return i + h.scanIdentical(d, e);
      i += h.length + 1;
    }
  }
  static from(t, e = t.reduce((i, s) => i + s.length + 1, -1)) {
    let i = 0;
    for (let S of t)
      i += S.lines;
    if (i < 32) {
      let S = [];
      for (let w of t)
        w.flatten(S);
      return new ie(S, e);
    }
    let s = Math.max(
      32,
      i >> 5
      /* Tree.BranchShift */
    ), a = s << 1, u = s >> 1, c = [], h = 0, d = -1, p = [];
    function y(S) {
      let w;
      if (S.lines > a && S instanceof Vi)
        for (let A of S.children)
          y(A);
      else S.lines > u && (h > u || !h) ? (b(), c.push(S)) : S instanceof ie && h && (w = p[p.length - 1]) instanceof ie && S.lines + w.lines <= 32 ? (h += S.lines, d += S.length + 1, p[p.length - 1] = new ie(w.text.concat(S.text), w.length + 1 + S.length)) : (h + S.lines > s && b(), h += S.lines, d += S.length + 1, p.push(S));
    }
    function b() {
      h != 0 && (c.push(p.length == 1 ? p[0] : Vi.from(p, d)), d = -1, h = p.length = 0);
    }
    for (let S of t)
      y(S);
    return b(), c.length == 1 ? c[0] : new Vi(c, e);
  }
}
Rt.empty = /* @__PURE__ */ new ie([""], 0);
function UA(l) {
  let t = -1;
  for (let e of l)
    t += e.length + 1;
  return t;
}
function bu(l, t, e = 0, i = 1e9) {
  for (let s = 0, a = 0, u = !0; a < l.length && s <= i; a++) {
    let c = l[a], h = s + c.length;
    h >= e && (h > i && (c = c.slice(0, i - s)), s < e && (c = c.slice(e - s)), u ? (t[t.length - 1] += c, u = !1) : t.push(c)), s = h + 1;
  }
  return t;
}
function a1(l, t, e) {
  return bu(l, [""], t, e);
}
class Fr {
  constructor(t, e = 1) {
    this.dir = e, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [t], this.offsets = [e > 0 ? 1 : (t instanceof ie ? t.text.length : t.children.length) << 1];
  }
  nextInner(t, e) {
    for (this.done = this.lineBreak = !1; ; ) {
      let i = this.nodes.length - 1, s = this.nodes[i], a = this.offsets[i], u = a >> 1, c = s instanceof ie ? s.text.length : s.children.length;
      if (u == (e > 0 ? c : 0)) {
        if (i == 0)
          return this.done = !0, this.value = "", this;
        e > 0 && this.offsets[i - 1]++, this.nodes.pop(), this.offsets.pop();
      } else if ((a & 1) == (e > 0 ? 0 : 1)) {
        if (this.offsets[i] += e, t == 0)
          return this.lineBreak = !0, this.value = `
`, this;
        t--;
      } else if (s instanceof ie) {
        let h = s.text[u + (e < 0 ? -1 : 0)];
        if (this.offsets[i] += e, h.length > Math.max(0, t))
          return this.value = t == 0 ? h : e > 0 ? h.slice(t) : h.slice(0, h.length - t), this;
        t -= h.length;
      } else {
        let h = s.children[u + (e < 0 ? -1 : 0)];
        t > h.length ? (t -= h.length, this.offsets[i] += e) : (e < 0 && this.offsets[i]--, this.nodes.push(h), this.offsets.push(e > 0 ? 1 : (h instanceof ie ? h.text.length : h.children.length) << 1));
      }
    }
  }
  next(t = 0) {
    return t < 0 && (this.nextInner(-t, -this.dir), t = this.value.length), this.nextInner(t, this.dir);
  }
}
class sv {
  constructor(t, e, i) {
    this.value = "", this.done = !1, this.cursor = new Fr(t, e > i ? -1 : 1), this.pos = e > i ? t.length : 0, this.from = Math.min(e, i), this.to = Math.max(e, i);
  }
  nextInner(t, e) {
    if (e < 0 ? this.pos <= this.from : this.pos >= this.to)
      return this.value = "", this.done = !0, this;
    t += Math.max(0, e < 0 ? this.pos - this.to : this.from - this.pos);
    let i = e < 0 ? this.pos - this.from : this.to - this.pos;
    t > i && (t = i), i -= t;
    let { value: s } = this.cursor.next(t);
    return this.pos += (s.length + t) * e, this.value = s.length <= i ? s : e < 0 ? s.slice(s.length - i) : s.slice(0, i), this.done = !this.value, this;
  }
  next(t = 0) {
    return t < 0 ? t = Math.max(t, this.from - this.pos) : t > 0 && (t = Math.min(t, this.to - this.pos)), this.nextInner(t, this.cursor.dir);
  }
  get lineBreak() {
    return this.cursor.lineBreak && this.value != "";
  }
}
class rv {
  constructor(t) {
    this.inner = t, this.afterBreak = !0, this.value = "", this.done = !1;
  }
  next(t = 0) {
    let { done: e, lineBreak: i, value: s } = this.inner.next(t);
    return e && this.afterBreak ? (this.value = "", this.afterBreak = !1) : e ? (this.done = !0, this.value = "") : i ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = s, this.afterBreak = !1), this;
  }
  get lineBreak() {
    return !1;
  }
}
typeof Symbol < "u" && (Rt.prototype[Symbol.iterator] = function() {
  return this.iter();
}, Fr.prototype[Symbol.iterator] = sv.prototype[Symbol.iterator] = rv.prototype[Symbol.iterator] = function() {
  return this;
});
class VA {
  /**
  @internal
  */
  constructor(t, e, i, s) {
    this.from = t, this.to = e, this.number = i, this.text = s;
  }
  /**
  The length of the line (not including any line break after it).
  */
  get length() {
    return this.to - this.from;
  }
}
function Ns(l, t, e) {
  return t = Math.max(0, Math.min(l.length, t)), [t, Math.max(t, Math.min(l.length, e))];
}
function pe(l, t, e = !0, i = !0) {
  return HA(l, t, e, i);
}
function qA(l) {
  return l >= 56320 && l < 57344;
}
function jA(l) {
  return l >= 55296 && l < 56320;
}
function qe(l, t) {
  let e = l.charCodeAt(t);
  if (!jA(e) || t + 1 == l.length)
    return e;
  let i = l.charCodeAt(t + 1);
  return qA(i) ? (e - 55296 << 10) + (i - 56320) + 65536 : e;
}
function ym(l) {
  return l <= 65535 ? String.fromCharCode(l) : (l -= 65536, String.fromCharCode((l >> 10) + 55296, (l & 1023) + 56320));
}
function qi(l) {
  return l < 65536 ? 1 : 2;
}
const wd = /\r\n?|\n/;
var Ne = /* @__PURE__ */ (function(l) {
  return l[l.Simple = 0] = "Simple", l[l.TrackDel = 1] = "TrackDel", l[l.TrackBefore = 2] = "TrackBefore", l[l.TrackAfter = 3] = "TrackAfter", l;
})(Ne || (Ne = {}));
class Ki {
  // Sections are encoded as pairs of integers. The first is the
  // length in the current document, and the second is -1 for
  // unaffected sections, and the length of the replacement content
  // otherwise. So an insertion would be (0, n>0), a deletion (n>0,
  // 0), and a replacement two positive numbers.
  /**
  @internal
  */
  constructor(t) {
    this.sections = t;
  }
  /**
  The length of the document before the change.
  */
  get length() {
    let t = 0;
    for (let e = 0; e < this.sections.length; e += 2)
      t += this.sections[e];
    return t;
  }
  /**
  The length of the document after the change.
  */
  get newLength() {
    let t = 0;
    for (let e = 0; e < this.sections.length; e += 2) {
      let i = this.sections[e + 1];
      t += i < 0 ? this.sections[e] : i;
    }
    return t;
  }
  /**
  False when there are actual changes in this set.
  */
  get empty() {
    return this.sections.length == 0 || this.sections.length == 2 && this.sections[1] < 0;
  }
  /**
  Iterate over the unchanged parts left by these changes. `posA`
  provides the position of the range in the old document, `posB`
  the new position in the changed document.
  */
  iterGaps(t) {
    for (let e = 0, i = 0, s = 0; e < this.sections.length; ) {
      let a = this.sections[e++], u = this.sections[e++];
      u < 0 ? (t(i, s, a), s += a) : s += u, i += a;
    }
  }
  /**
  Iterate over the ranges changed by these changes. (See
  [`ChangeSet.iterChanges`](https://codemirror.net/6/docs/ref/#state.ChangeSet.iterChanges) for a
  variant that also provides you with the inserted text.)
  `fromA`/`toA` provides the extent of the change in the starting
  document, `fromB`/`toB` the extent of the replacement in the
  changed document.
  
  When `individual` is true, adjacent changes (which are kept
  separate for [position mapping](https://codemirror.net/6/docs/ref/#state.ChangeDesc.mapPos)) are
  reported separately.
  */
  iterChangedRanges(t, e = !1) {
    Ad(this, t, e);
  }
  /**
  Get a description of the inverted form of these changes.
  */
  get invertedDesc() {
    let t = [];
    for (let e = 0; e < this.sections.length; ) {
      let i = this.sections[e++], s = this.sections[e++];
      s < 0 ? t.push(i, s) : t.push(s, i);
    }
    return new Ki(t);
  }
  /**
  Compute the combined effect of applying another set of changes
  after this one. The length of the document after this set should
  match the length before `other`.
  */
  composeDesc(t) {
    return this.empty ? t : t.empty ? this : av(this, t);
  }
  /**
  Map this description, which should start with the same document
  as `other`, over another set of changes, so that it can be
  applied after it. When `before` is true, map as if the changes
  in `this` happened before the ones in `other`.
  */
  mapDesc(t, e = !1) {
    return t.empty ? this : Cd(this, t, e);
  }
  mapPos(t, e = -1, i = Ne.Simple) {
    let s = 0, a = 0;
    for (let u = 0; u < this.sections.length; ) {
      let c = this.sections[u++], h = this.sections[u++], d = s + c;
      if (h < 0) {
        if (d > t)
          return a + (t - s);
        a += c;
      } else {
        if (i != Ne.Simple && d >= t && (i == Ne.TrackDel && s < t && d > t || i == Ne.TrackBefore && s < t || i == Ne.TrackAfter && d > t))
          return null;
        if (d > t || d == t && e < 0 && !c)
          return t == s || e < 0 ? a : a + h;
        a += h;
      }
      s = d;
    }
    if (t > s)
      throw new RangeError(`Position ${t} is out of range for changeset of length ${s}`);
    return a;
  }
  /**
  Check whether these changes touch a given range. When one of the
  changes entirely covers the range, the string `"cover"` is
  returned.
  */
  touchesRange(t, e = t) {
    for (let i = 0, s = 0; i < this.sections.length && s <= e; ) {
      let a = this.sections[i++], u = this.sections[i++], c = s + a;
      if (u >= 0 && s <= e && c >= t)
        return s < t && c > e ? "cover" : !0;
      s = c;
    }
    return !1;
  }
  /**
  @internal
  */
  toString() {
    let t = "";
    for (let e = 0; e < this.sections.length; ) {
      let i = this.sections[e++], s = this.sections[e++];
      t += (t ? " " : "") + i + (s >= 0 ? ":" + s : "");
    }
    return t;
  }
  /**
  Serialize this change desc to a JSON-representable value.
  */
  toJSON() {
    return this.sections;
  }
  /**
  Create a change desc from its JSON representation (as produced
  by [`toJSON`](https://codemirror.net/6/docs/ref/#state.ChangeDesc.toJSON).
  */
  static fromJSON(t) {
    if (!Array.isArray(t) || t.length % 2 || t.some((e) => typeof e != "number"))
      throw new RangeError("Invalid JSON representation of ChangeDesc");
    return new Ki(t);
  }
  /**
  @internal
  */
  static create(t) {
    return new Ki(t);
  }
}
class oe extends Ki {
  constructor(t, e) {
    super(t), this.inserted = e;
  }
  /**
  Apply the changes to a document, returning the modified
  document.
  */
  apply(t) {
    if (this.length != t.length)
      throw new RangeError("Applying change set to a document with the wrong length");
    return Ad(this, (e, i, s, a, u) => t = t.replace(s, s + (i - e), u), !1), t;
  }
  mapDesc(t, e = !1) {
    return Cd(this, t, e, !0);
  }
  /**
  Given the document as it existed _before_ the changes, return a
  change set that represents the inverse of this set, which could
  be used to go from the document created by the changes back to
  the document as it existed before the changes.
  */
  invert(t) {
    let e = this.sections.slice(), i = [];
    for (let s = 0, a = 0; s < e.length; s += 2) {
      let u = e[s], c = e[s + 1];
      if (c >= 0) {
        e[s] = c, e[s + 1] = u;
        let h = s >> 1;
        for (; i.length < h; )
          i.push(Rt.empty);
        i.push(u ? t.slice(a, a + u) : Rt.empty);
      }
      a += u;
    }
    return new oe(e, i);
  }
  /**
  Combine two subsequent change sets into a single set. `other`
  must start in the document produced by `this`. If `this` goes
  `docA` → `docB` and `other` represents `docB` → `docC`, the
  returned value will represent the change `docA` → `docC`.
  */
  compose(t) {
    return this.empty ? t : t.empty ? this : av(this, t, !0);
  }
  /**
  Given another change set starting in the same document, maps this
  change set over the other, producing a new change set that can be
  applied to the document produced by applying `other`. When
  `before` is `true`, order changes as if `this` comes before
  `other`, otherwise (the default) treat `other` as coming first.
  
  Given two changes `A` and `B`, `A.compose(B.map(A))` and
  `B.compose(A.map(B, true))` will produce the same document. This
  provides a basic form of [operational
  transformation](https://en.wikipedia.org/wiki/Operational_transformation),
  and can be used for collaborative editing.
  */
  map(t, e = !1) {
    return t.empty ? this : Cd(this, t, e, !0);
  }
  /**
  Iterate over the changed ranges in the document, calling `f` for
  each, with the range in the original document (`fromA`-`toA`)
  and the range that replaces it in the new document
  (`fromB`-`toB`).
  
  When `individual` is true, adjacent changes are reported
  separately.
  */
  iterChanges(t, e = !1) {
    Ad(this, t, e);
  }
  /**
  Get a [change description](https://codemirror.net/6/docs/ref/#state.ChangeDesc) for this change
  set.
  */
  get desc() {
    return Ki.create(this.sections);
  }
  /**
  @internal
  */
  filter(t) {
    let e = [], i = [], s = [], a = new ra(this);
    t: for (let u = 0, c = 0; ; ) {
      let h = u == t.length ? 1e9 : t[u++];
      for (; c < h || c == h && a.len == 0; ) {
        if (a.done)
          break t;
        let p = Math.min(a.len, h - c);
        Te(s, p, -1);
        let y = a.ins == -1 ? -1 : a.off == 0 ? a.ins : 0;
        Te(e, p, y), y > 0 && Kn(i, e, a.text), a.forward(p), c += p;
      }
      let d = t[u++];
      for (; c < d; ) {
        if (a.done)
          break t;
        let p = Math.min(a.len, d - c);
        Te(e, p, -1), Te(s, p, a.ins == -1 ? -1 : a.off == 0 ? a.ins : 0), a.forward(p), c += p;
      }
    }
    return {
      changes: new oe(e, i),
      filtered: Ki.create(s)
    };
  }
  /**
  Serialize this change set to a JSON-representable value.
  */
  toJSON() {
    let t = [];
    for (let e = 0; e < this.sections.length; e += 2) {
      let i = this.sections[e], s = this.sections[e + 1];
      s < 0 ? t.push(i) : s == 0 ? t.push([i]) : t.push([i].concat(this.inserted[e >> 1].toJSON()));
    }
    return t;
  }
  /**
  Create a change set for the given changes, for a document of the
  given length, using `lineSep` as line separator.
  */
  static of(t, e, i) {
    let s = [], a = [], u = 0, c = null;
    function h(p = !1) {
      if (!p && !s.length)
        return;
      u < e && Te(s, e - u, -1);
      let y = new oe(s, a);
      c = c ? c.compose(y.map(c)) : y, s = [], a = [], u = 0;
    }
    function d(p) {
      if (Array.isArray(p))
        for (let y of p)
          d(y);
      else if (p instanceof oe) {
        if (p.length != e)
          throw new RangeError(`Mismatched change set length (got ${p.length}, expected ${e})`);
        h(), c = c ? c.compose(p.map(c)) : p;
      } else {
        let { from: y, to: b = y, insert: S } = p;
        if (y > b || y < 0 || b > e)
          throw new RangeError(`Invalid change range ${y} to ${b} (in doc of length ${e})`);
        let w = S ? typeof S == "string" ? Rt.of(S.split(i || wd)) : S : Rt.empty, A = w.length;
        if (y == b && A == 0)
          return;
        y < u && h(), y > u && Te(s, y - u, -1), Te(s, b - y, A), Kn(a, s, w), u = b;
      }
    }
    return d(t), h(!c), c;
  }
  /**
  Create an empty changeset of the given length.
  */
  static empty(t) {
    return new oe(t ? [t, -1] : [], []);
  }
  /**
  Create a changeset from its JSON representation (as produced by
  [`toJSON`](https://codemirror.net/6/docs/ref/#state.ChangeSet.toJSON).
  */
  static fromJSON(t) {
    if (!Array.isArray(t))
      throw new RangeError("Invalid JSON representation of ChangeSet");
    let e = [], i = [];
    for (let s = 0; s < t.length; s++) {
      let a = t[s];
      if (typeof a == "number")
        e.push(a, -1);
      else {
        if (!Array.isArray(a) || typeof a[0] != "number" || a.some((u, c) => c && typeof u != "string"))
          throw new RangeError("Invalid JSON representation of ChangeSet");
        if (a.length == 1)
          e.push(a[0], 0);
        else {
          for (; i.length < s; )
            i.push(Rt.empty);
          i[s] = Rt.of(a.slice(1)), e.push(a[0], i[s].length);
        }
      }
    }
    return new oe(e, i);
  }
  /**
  @internal
  */
  static createSet(t, e) {
    return new oe(t, e);
  }
}
function Te(l, t, e, i = !1) {
  if (t == 0 && e <= 0)
    return;
  let s = l.length - 2;
  s >= 0 && e <= 0 && e == l[s + 1] ? l[s] += t : s >= 0 && t == 0 && l[s] == 0 ? l[s + 1] += e : i ? (l[s] += t, l[s + 1] += e) : l.push(t, e);
}
function Kn(l, t, e) {
  if (e.length == 0)
    return;
  let i = t.length - 2 >> 1;
  if (i < l.length)
    l[l.length - 1] = l[l.length - 1].append(e);
  else {
    for (; l.length < i; )
      l.push(Rt.empty);
    l.push(e);
  }
}
function Ad(l, t, e) {
  let i = l.inserted;
  for (let s = 0, a = 0, u = 0; u < l.sections.length; ) {
    let c = l.sections[u++], h = l.sections[u++];
    if (h < 0)
      s += c, a += c;
    else {
      let d = s, p = a, y = Rt.empty;
      for (; d += c, p += h, h && i && (y = y.append(i[u - 2 >> 1])), !(e || u == l.sections.length || l.sections[u + 1] < 0); )
        c = l.sections[u++], h = l.sections[u++];
      t(s, d, a, p, y), s = d, a = p;
    }
  }
}
function Cd(l, t, e, i = !1) {
  let s = [], a = i ? [] : null, u = new ra(l), c = new ra(t);
  for (let h = -1; ; ) {
    if (u.done && c.len || c.done && u.len)
      throw new Error("Mismatched change set lengths");
    if (u.ins == -1 && c.ins == -1) {
      let d = Math.min(u.len, c.len);
      Te(s, d, -1), u.forward(d), c.forward(d);
    } else if (c.ins >= 0 && (u.ins < 0 || h == u.i || u.off == 0 && (c.len < u.len || c.len == u.len && !e))) {
      let d = c.len;
      for (Te(s, c.ins, -1); d; ) {
        let p = Math.min(u.len, d);
        u.ins >= 0 && h < u.i && u.len <= p && (Te(s, 0, u.ins), a && Kn(a, s, u.text), h = u.i), u.forward(p), d -= p;
      }
      c.next();
    } else if (u.ins >= 0) {
      let d = 0, p = u.len;
      for (; p; )
        if (c.ins == -1) {
          let y = Math.min(p, c.len);
          d += y, p -= y, c.forward(y);
        } else if (c.ins == 0 && c.len < p)
          p -= c.len, c.next();
        else
          break;
      Te(s, d, h < u.i ? u.ins : 0), a && h < u.i && Kn(a, s, u.text), h = u.i, u.forward(u.len - p);
    } else {
      if (u.done && c.done)
        return a ? oe.createSet(s, a) : Ki.create(s);
      throw new Error("Mismatched change set lengths");
    }
  }
}
function av(l, t, e = !1) {
  let i = [], s = e ? [] : null, a = new ra(l), u = new ra(t);
  for (let c = !1; ; ) {
    if (a.done && u.done)
      return s ? oe.createSet(i, s) : Ki.create(i);
    if (a.ins == 0)
      Te(i, a.len, 0, c), a.next();
    else if (u.len == 0 && !u.done)
      Te(i, 0, u.ins, c), s && Kn(s, i, u.text), u.next();
    else {
      if (a.done || u.done)
        throw new Error("Mismatched change set lengths");
      {
        let h = Math.min(a.len2, u.len), d = i.length;
        if (a.ins == -1) {
          let p = u.ins == -1 ? -1 : u.off ? 0 : u.ins;
          Te(i, h, p, c), s && p && Kn(s, i, u.text);
        } else u.ins == -1 ? (Te(i, a.off ? 0 : a.len, h, c), s && Kn(s, i, a.textBit(h))) : (Te(i, a.off ? 0 : a.len, u.off ? 0 : u.ins, c), s && !u.off && Kn(s, i, u.text));
        c = (a.ins > h || u.ins >= 0 && u.len > h) && (c || i.length > d), a.forward2(h), u.forward(h);
      }
    }
  }
}
class ra {
  constructor(t) {
    this.set = t, this.i = 0, this.next();
  }
  next() {
    let { sections: t } = this.set;
    this.i < t.length ? (this.len = t[this.i++], this.ins = t[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0;
  }
  get done() {
    return this.ins == -2;
  }
  get len2() {
    return this.ins < 0 ? this.len : this.ins;
  }
  get text() {
    let { inserted: t } = this.set, e = this.i - 2 >> 1;
    return e >= t.length ? Rt.empty : t[e];
  }
  textBit(t) {
    let { inserted: e } = this.set, i = this.i - 2 >> 1;
    return i >= e.length && !t ? Rt.empty : e[i].slice(this.off, t == null ? void 0 : this.off + t);
  }
  forward(t) {
    t == this.len ? this.next() : (this.len -= t, this.off += t);
  }
  forward2(t) {
    this.ins == -1 ? this.forward(t) : t == this.ins ? this.next() : (this.ins -= t, this.off += t);
  }
}
class Ml {
  constructor(t, e, i) {
    this.from = t, this.to = e, this.flags = i;
  }
  /**
  The anchor of the range—the side that doesn't move when you
  extend it.
  */
  get anchor() {
    return this.flags & 32 ? this.to : this.from;
  }
  /**
  The head of the range, which is moved when the range is
  [extended](https://codemirror.net/6/docs/ref/#state.SelectionRange.extend).
  */
  get head() {
    return this.flags & 32 ? this.from : this.to;
  }
  /**
  True when `anchor` and `head` are at the same position.
  */
  get empty() {
    return this.from == this.to;
  }
  /**
  If this is a cursor that is explicitly associated with the
  character on one of its sides, this returns the side. -1 means
  the character before its position, 1 the character after, and 0
  means no association.
  */
  get assoc() {
    return this.flags & 8 ? -1 : this.flags & 16 ? 1 : 0;
  }
  /**
  The bidirectional text level associated with this cursor, if
  any.
  */
  get bidiLevel() {
    let t = this.flags & 7;
    return t == 7 ? null : t;
  }
  /**
  The goal column (stored vertical offset) associated with a
  cursor. This is used to preserve the vertical position when
  [moving](https://codemirror.net/6/docs/ref/#view.EditorView.moveVertically) across
  lines of different length.
  */
  get goalColumn() {
    let t = this.flags >> 6;
    return t == 16777215 ? void 0 : t;
  }
  /**
  Map this range through a change, producing a valid range in the
  updated document.
  */
  map(t, e = -1) {
    let i, s;
    return this.empty ? i = s = t.mapPos(this.from, e) : (i = t.mapPos(this.from, 1), s = t.mapPos(this.to, -1)), i == this.from && s == this.to ? this : new Ml(i, s, this.flags);
  }
  /**
  Extend this range to cover at least `from` to `to`.
  */
  extend(t, e = t, i = 0) {
    if (t <= this.anchor && e >= this.anchor)
      return G.range(t, e, void 0, void 0, i);
    let s = Math.abs(t - this.anchor) > Math.abs(e - this.anchor) ? t : e;
    return G.range(this.anchor, s, void 0, void 0, i);
  }
  /**
  Compare this range to another range.
  */
  eq(t, e = !1) {
    return this.anchor == t.anchor && this.head == t.head && this.goalColumn == t.goalColumn && (!e || !this.empty || this.assoc == t.assoc);
  }
  /**
  Return a JSON-serializable object representing the range.
  */
  toJSON() {
    return { anchor: this.anchor, head: this.head };
  }
  /**
  Convert a JSON representation of a range to a `SelectionRange`
  instance.
  */
  static fromJSON(t) {
    if (!t || typeof t.anchor != "number" || typeof t.head != "number")
      throw new RangeError("Invalid JSON representation for SelectionRange");
    return G.range(t.anchor, t.head);
  }
  /**
  @internal
  */
  static create(t, e, i) {
    return new Ml(t, e, i);
  }
}
class G {
  constructor(t, e) {
    this.ranges = t, this.mainIndex = e;
  }
  /**
  Map a selection through a change. Used to adjust the selection
  position for changes.
  */
  map(t, e = -1) {
    return t.empty ? this : G.create(this.ranges.map((i) => i.map(t, e)), this.mainIndex);
  }
  /**
  Compare this selection to another selection. By default, ranges
  are compared only by position. When `includeAssoc` is true,
  cursor ranges must also have the same
  [`assoc`](https://codemirror.net/6/docs/ref/#state.SelectionRange.assoc) value.
  */
  eq(t, e = !1) {
    if (this.ranges.length != t.ranges.length || this.mainIndex != t.mainIndex)
      return !1;
    for (let i = 0; i < this.ranges.length; i++)
      if (!this.ranges[i].eq(t.ranges[i], e))
        return !1;
    return !0;
  }
  /**
  Get the primary selection range. Usually, you should make sure
  your code applies to _all_ ranges, by using methods like
  [`changeByRange`](https://codemirror.net/6/docs/ref/#state.EditorState.changeByRange).
  */
  get main() {
    return this.ranges[this.mainIndex];
  }
  /**
  Make sure the selection only has one range. Returns a selection
  holding only the main range from this selection.
  */
  asSingle() {
    return this.ranges.length == 1 ? this : new G([this.main], 0);
  }
  /**
  Extend this selection with an extra range.
  */
  addRange(t, e = !0) {
    return G.create([t].concat(this.ranges), e ? 0 : this.mainIndex + 1);
  }
  /**
  Replace a given range with another range, and then normalize the
  selection to merge and sort ranges if necessary.
  */
  replaceRange(t, e = this.mainIndex) {
    let i = this.ranges.slice();
    return i[e] = t, G.create(i, this.mainIndex);
  }
  /**
  Convert this selection to an object that can be serialized to
  JSON.
  */
  toJSON() {
    return { ranges: this.ranges.map((t) => t.toJSON()), main: this.mainIndex };
  }
  /**
  Create a selection from a JSON representation.
  */
  static fromJSON(t) {
    if (!t || !Array.isArray(t.ranges) || typeof t.main != "number" || t.main >= t.ranges.length)
      throw new RangeError("Invalid JSON representation for EditorSelection");
    return new G(t.ranges.map((e) => Ml.fromJSON(e)), t.main);
  }
  /**
  Create a selection holding a single range.
  */
  static single(t, e = t) {
    return new G([G.range(t, e)], 0);
  }
  /**
  Sort and merge the given set of ranges, creating a valid
  selection.
  */
  static create(t, e = 0) {
    if (t.length == 0)
      throw new RangeError("A selection needs at least one range");
    for (let i = 0, s = 0; s < t.length; s++) {
      let a = t[s];
      if (a.empty ? a.from <= i : a.from < i)
        return G.normalized(t.slice(), e);
      i = a.to;
    }
    return new G(t, e);
  }
  /**
  Create a cursor selection range at the given position. You can
  safely ignore the optional arguments in most situations.
  */
  static cursor(t, e = 0, i, s) {
    return Ml.create(t, t, (e == 0 ? 0 : e < 0 ? 8 : 16) | (i == null ? 7 : Math.min(6, i)) | (s ?? 16777215) << 6);
  }
  /**
  Create a selection range.
  */
  static range(t, e, i, s, a) {
    let u = (i ?? 16777215) << 6 | (s == null ? 7 : Math.min(6, s));
    return !a && t != e && (a = e < t ? 1 : -1), e < t ? Ml.create(e, t, 48 | u) : Ml.create(t, e, (a ? a < 0 ? 8 : 16 : 0) | u);
  }
  /**
  @internal
  */
  static normalized(t, e = 0) {
    let i = t[e];
    t.sort((s, a) => s.from - a.from), e = t.indexOf(i);
    for (let s = 1; s < t.length; s++) {
      let a = t[s], u = t[s - 1];
      if (a.empty ? a.from <= u.to : a.from < u.to) {
        let c = u.from, h = Math.max(a.to, u.to);
        s <= e && e--, t.splice(--s, 2, a.anchor > a.head ? G.range(h, c) : G.range(c, h));
      }
    }
    return new G(t, e);
  }
}
function ov(l, t) {
  for (let e of l.ranges)
    if (e.to > t)
      throw new RangeError("Selection points outside of document");
}
let bm = 0;
class nt {
  constructor(t, e, i, s, a) {
    this.combine = t, this.compareInput = e, this.compare = i, this.isStatic = s, this.id = bm++, this.default = t([]), this.extensions = typeof a == "function" ? a(this) : a;
  }
  /**
  Returns a facet reader for this facet, which can be used to
  [read](https://codemirror.net/6/docs/ref/#state.EditorState.facet) it but not to define values for it.
  */
  get reader() {
    return this;
  }
  /**
  Define a new facet.
  */
  static define(t = {}) {
    return new nt(t.combine || ((e) => e), t.compareInput || ((e, i) => e === i), t.compare || (t.combine ? (e, i) => e === i : vm), !!t.static, t.enables);
  }
  /**
  Returns an extension that adds the given value to this facet.
  */
  of(t) {
    return new vu([], this, 0, t);
  }
  /**
  Create an extension that computes a value for the facet from a
  state. You must take care to declare the parts of the state that
  this value depends on, since your function is only called again
  for a new state when one of those parts changed.
  
  In cases where your value depends only on a single field, you'll
  want to use the [`from`](https://codemirror.net/6/docs/ref/#state.Facet.from) method instead.
  */
  compute(t, e) {
    if (this.isStatic)
      throw new Error("Can't compute a static facet");
    return new vu(t, this, 1, e);
  }
  /**
  Create an extension that computes zero or more values for this
  facet from a state.
  */
  computeN(t, e) {
    if (this.isStatic)
      throw new Error("Can't compute a static facet");
    return new vu(t, this, 2, e);
  }
  from(t, e) {
    return e || (e = (i) => i), this.compute([t], (i) => e(i.field(t)));
  }
}
function vm(l, t) {
  return l == t || l.length == t.length && l.every((e, i) => e === t[i]);
}
class vu {
  constructor(t, e, i, s) {
    this.dependencies = t, this.facet = e, this.type = i, this.value = s, this.id = bm++;
  }
  dynamicSlot(t) {
    var e;
    let i = this.value, s = this.facet.compareInput, a = this.id, u = t[a] >> 1, c = this.type == 2, h = !1, d = !1, p = [];
    for (let y of this.dependencies)
      y == "doc" ? h = !0 : y == "selection" ? d = !0 : (((e = t[y.id]) !== null && e !== void 0 ? e : 1) & 1) == 0 && p.push(t[y.id]);
    return {
      create(y) {
        return y.values[u] = i(y), 1;
      },
      update(y, b) {
        if (h && b.docChanged || d && (b.docChanged || b.selection) || kd(y, p)) {
          let S = i(y);
          if (c ? !o1(S, y.values[u], s) : !s(S, y.values[u]))
            return y.values[u] = S, 1;
        }
        return 0;
      },
      reconfigure: (y, b) => {
        let S, w = b.config.address[a];
        if (w != null) {
          let A = Tu(b, w);
          if (this.dependencies.every((k) => k instanceof nt ? b.facet(k) === y.facet(k) : k instanceof De ? b.field(k, !1) == y.field(k, !1) : !0) || (c ? o1(S = i(y), A, s) : s(S = i(y), A)))
            return y.values[u] = A, 0;
        } else
          S = i(y);
        return y.values[u] = S, 1;
      }
    };
  }
}
function o1(l, t, e) {
  if (l.length != t.length)
    return !1;
  for (let i = 0; i < l.length; i++)
    if (!e(l[i], t[i]))
      return !1;
  return !0;
}
function kd(l, t) {
  let e = !1;
  for (let i of t)
    $r(l, i) & 1 && (e = !0);
  return e;
}
function YA(l, t, e) {
  let i = e.map((h) => l[h.id]), s = e.map((h) => h.type), a = i.filter((h) => !(h & 1)), u = l[t.id] >> 1;
  function c(h) {
    let d = [];
    for (let p = 0; p < i.length; p++) {
      let y = Tu(h, i[p]);
      if (s[p] == 2)
        for (let b of y)
          d.push(b);
      else
        d.push(y);
    }
    return t.combine(d);
  }
  return {
    create(h) {
      for (let d of i)
        $r(h, d);
      return h.values[u] = c(h), 1;
    },
    update(h, d) {
      if (!kd(h, a))
        return 0;
      let p = c(h);
      return t.compare(p, h.values[u]) ? 0 : (h.values[u] = p, 1);
    },
    reconfigure(h, d) {
      let p = kd(h, i), y = d.config.facets[t.id], b = d.facet(t);
      if (y && !p && vm(e, y))
        return h.values[u] = b, 0;
      let S = c(h);
      return t.compare(S, b) ? (h.values[u] = b, 0) : (h.values[u] = S, 1);
    }
  };
}
const Qo = /* @__PURE__ */ nt.define({ static: !0 });
class De {
  constructor(t, e, i, s, a) {
    this.id = t, this.createF = e, this.updateF = i, this.compareF = s, this.spec = a, this.provides = void 0;
  }
  /**
  Define a state field.
  */
  static define(t) {
    let e = new De(bm++, t.create, t.update, t.compare || ((i, s) => i === s), t);
    return t.provide && (e.provides = t.provide(e)), e;
  }
  create(t) {
    let e = t.facet(Qo).find((i) => i.field == this);
    return (e?.create || this.createF)(t);
  }
  /**
  @internal
  */
  slot(t) {
    let e = t[this.id] >> 1;
    return {
      create: (i) => (i.values[e] = this.create(i), 1),
      update: (i, s) => {
        let a = i.values[e], u = this.updateF(a, s);
        return this.compareF(a, u) ? 0 : (i.values[e] = u, 1);
      },
      reconfigure: (i, s) => {
        let a = i.facet(Qo), u = s.facet(Qo), c;
        return (c = a.find((h) => h.field == this)) && c != u.find((h) => h.field == this) ? (i.values[e] = c.create(i), 1) : s.config.address[this.id] != null ? (i.values[e] = s.field(this), 0) : (i.values[e] = this.create(i), 1);
      }
    };
  }
  /**
  Returns an extension that enables this field and overrides the
  way it is initialized. Can be useful when you need to provide a
  non-default starting value for the field.
  */
  init(t) {
    return [this, Qo.of({ field: this, create: t })];
  }
  /**
  State field instances can be used as
  [`Extension`](https://codemirror.net/6/docs/ref/#state.Extension) values to enable the field in a
  given state.
  */
  get extension() {
    return this;
  }
}
const Cl = { lowest: 4, low: 3, default: 2, high: 1, highest: 0 };
function Yr(l) {
  return (t) => new uv(t, l);
}
const il = {
  /**
  The highest precedence level, for extensions that should end up
  near the start of the precedence ordering.
  */
  highest: /* @__PURE__ */ Yr(Cl.highest),
  /**
  A higher-than-default precedence, for extensions that should
  come before those with default precedence.
  */
  high: /* @__PURE__ */ Yr(Cl.high),
  /**
  The default precedence, which is also used for extensions
  without an explicit precedence.
  */
  default: /* @__PURE__ */ Yr(Cl.default),
  /**
  A lower-than-default precedence.
  */
  low: /* @__PURE__ */ Yr(Cl.low),
  /**
  The lowest precedence level. Meant for things that should end up
  near the end of the extension order.
  */
  lowest: /* @__PURE__ */ Yr(Cl.lowest)
};
class uv {
  constructor(t, e) {
    this.inner = t, this.prec = e;
  }
}
class tc {
  /**
  Create an instance of this compartment to add to your [state
  configuration](https://codemirror.net/6/docs/ref/#state.EditorStateConfig.extensions).
  */
  of(t) {
    return new Md(this, t);
  }
  /**
  Create an [effect](https://codemirror.net/6/docs/ref/#state.TransactionSpec.effects) that
  reconfigures this compartment.
  */
  reconfigure(t) {
    return tc.reconfigure.of({ compartment: this, extension: t });
  }
  /**
  Get the current content of the compartment in the state, or
  `undefined` if it isn't present.
  */
  get(t) {
    return t.config.compartments.get(this);
  }
}
class Md {
  constructor(t, e) {
    this.compartment = t, this.inner = e;
  }
}
class Mu {
  constructor(t, e, i, s, a, u) {
    for (this.base = t, this.compartments = e, this.dynamicSlots = i, this.address = s, this.staticValues = a, this.facets = u, this.statusTemplate = []; this.statusTemplate.length < i.length; )
      this.statusTemplate.push(
        0
        /* SlotStatus.Unresolved */
      );
  }
  staticFacet(t) {
    let e = this.address[t.id];
    return e == null ? t.default : this.staticValues[e >> 1];
  }
  static resolve(t, e, i) {
    let s = [], a = /* @__PURE__ */ Object.create(null), u = /* @__PURE__ */ new Map();
    for (let b of GA(t, e, u))
      b instanceof De ? s.push(b) : (a[b.facet.id] || (a[b.facet.id] = [])).push(b);
    let c = /* @__PURE__ */ Object.create(null), h = [], d = [];
    for (let b of s)
      c[b.id] = d.length << 1, d.push((S) => b.slot(S));
    let p = i?.config.facets;
    for (let b in a) {
      let S = a[b], w = S[0].facet, A = p && p[b] || [];
      if (S.every(
        (k) => k.type == 0
        /* Provider.Static */
      ))
        if (c[w.id] = h.length << 1 | 1, vm(A, S))
          h.push(i.facet(w));
        else {
          let k = w.combine(S.map((O) => O.value));
          h.push(i && w.compare(k, i.facet(w)) ? i.facet(w) : k);
        }
      else {
        for (let k of S)
          k.type == 0 ? (c[k.id] = h.length << 1 | 1, h.push(k.value)) : (c[k.id] = d.length << 1, d.push((O) => k.dynamicSlot(O)));
        c[w.id] = d.length << 1, d.push((k) => YA(k, w, S));
      }
    }
    let y = d.map((b) => b(c));
    return new Mu(t, u, y, c, h, a);
  }
}
function GA(l, t, e) {
  let i = [[], [], [], [], []], s = /* @__PURE__ */ new Map();
  function a(u, c) {
    let h = s.get(u);
    if (h != null) {
      if (h <= c)
        return;
      let d = i[h].indexOf(u);
      d > -1 && i[h].splice(d, 1), u instanceof Md && e.delete(u.compartment);
    }
    if (s.set(u, c), Array.isArray(u))
      for (let d of u)
        a(d, c);
    else if (u instanceof Md) {
      if (e.has(u.compartment))
        throw new RangeError("Duplicate use of compartment in extensions");
      let d = t.get(u.compartment) || u.inner;
      e.set(u.compartment, d), a(d, c);
    } else if (u instanceof uv)
      a(u.inner, u.prec);
    else if (u instanceof De)
      i[c].push(u), u.provides && a(u.provides, c);
    else if (u instanceof vu)
      i[c].push(u), u.facet.extensions && a(u.facet.extensions, Cl.default);
    else {
      let d = u.extension;
      if (!d)
        throw new Error(`Unrecognized extension value in extension set (${u}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
      a(d, c);
    }
  }
  return a(l, Cl.default), i.reduce((u, c) => u.concat(c));
}
function $r(l, t) {
  if (t & 1)
    return 2;
  let e = t >> 1, i = l.status[e];
  if (i == 4)
    throw new Error("Cyclic dependency between fields and/or facets");
  if (i & 2)
    return i;
  l.status[e] = 4;
  let s = l.computeSlot(l, l.config.dynamicSlots[e]);
  return l.status[e] = 2 | s;
}
function Tu(l, t) {
  return t & 1 ? l.config.staticValues[t >> 1] : l.values[t >> 1];
}
const cv = /* @__PURE__ */ nt.define(), Td = /* @__PURE__ */ nt.define({
  combine: (l) => l.some((t) => t),
  static: !0
}), fv = /* @__PURE__ */ nt.define({
  combine: (l) => l.length ? l[0] : void 0,
  static: !0
}), hv = /* @__PURE__ */ nt.define(), dv = /* @__PURE__ */ nt.define(), mv = /* @__PURE__ */ nt.define(), pv = /* @__PURE__ */ nt.define({
  combine: (l) => l.length ? l[0] : !1
});
class Zi {
  /**
  @internal
  */
  constructor(t, e) {
    this.type = t, this.value = e;
  }
  /**
  Define a new type of annotation.
  */
  static define() {
    return new XA();
  }
}
class XA {
  /**
  Create an instance of this annotation.
  */
  of(t) {
    return new Zi(this, t);
  }
}
class WA {
  /**
  @internal
  */
  constructor(t) {
    this.map = t;
  }
  /**
  Create a [state effect](https://codemirror.net/6/docs/ref/#state.StateEffect) instance of this
  type.
  */
  of(t) {
    return new vt(this, t);
  }
}
class vt {
  /**
  @internal
  */
  constructor(t, e) {
    this.type = t, this.value = e;
  }
  /**
  Map this effect through a position mapping. Will return
  `undefined` when that ends up deleting the effect.
  */
  map(t) {
    let e = this.type.map(this.value, t);
    return e === void 0 ? void 0 : e == this.value ? this : new vt(this.type, e);
  }
  /**
  Tells you whether this effect object is of a given
  [type](https://codemirror.net/6/docs/ref/#state.StateEffectType).
  */
  is(t) {
    return this.type == t;
  }
  /**
  Define a new effect type. The type parameter indicates the type
  of values that his effect holds. It should be a type that
  doesn't include `undefined`, since that is used in
  [mapping](https://codemirror.net/6/docs/ref/#state.StateEffect.map) to indicate that an effect is
  removed.
  */
  static define(t = {}) {
    return new WA(t.map || ((e) => e));
  }
  /**
  Map an array of effects through a change set.
  */
  static mapEffects(t, e) {
    if (!t.length)
      return t;
    let i = [];
    for (let s of t) {
      let a = s.map(e);
      a && i.push(a);
    }
    return i;
  }
}
vt.reconfigure = /* @__PURE__ */ vt.define();
vt.appendConfig = /* @__PURE__ */ vt.define();
class ue {
  constructor(t, e, i, s, a, u) {
    this.startState = t, this.changes = e, this.selection = i, this.effects = s, this.annotations = a, this.scrollIntoView = u, this._doc = null, this._state = null, i && ov(i, e.newLength), a.some((c) => c.type == ue.time) || (this.annotations = a.concat(ue.time.of(Date.now())));
  }
  /**
  @internal
  */
  static create(t, e, i, s, a, u) {
    return new ue(t, e, i, s, a, u);
  }
  /**
  The new document produced by the transaction. Contrary to
  [`.state`](https://codemirror.net/6/docs/ref/#state.Transaction.state)`.doc`, accessing this won't
  force the entire new state to be computed right away, so it is
  recommended that [transaction
  filters](https://codemirror.net/6/docs/ref/#state.EditorState^transactionFilter) use this getter
  when they need to look at the new document.
  */
  get newDoc() {
    return this._doc || (this._doc = this.changes.apply(this.startState.doc));
  }
  /**
  The new selection produced by the transaction. If
  [`this.selection`](https://codemirror.net/6/docs/ref/#state.Transaction.selection) is undefined,
  this will [map](https://codemirror.net/6/docs/ref/#state.EditorSelection.map) the start state's
  current selection through the changes made by the transaction.
  */
  get newSelection() {
    return this.selection || this.startState.selection.map(this.changes);
  }
  /**
  The new state created by the transaction. Computed on demand
  (but retained for subsequent access), so it is recommended not to
  access it in [transaction
  filters](https://codemirror.net/6/docs/ref/#state.EditorState^transactionFilter) when possible.
  */
  get state() {
    return this._state || this.startState.applyTransaction(this), this._state;
  }
  /**
  Get the value of the given annotation type, if any.
  */
  annotation(t) {
    for (let e of this.annotations)
      if (e.type == t)
        return e.value;
  }
  /**
  Indicates whether the transaction changed the document.
  */
  get docChanged() {
    return !this.changes.empty;
  }
  /**
  Indicates whether this transaction reconfigures the state
  (through a [configuration compartment](https://codemirror.net/6/docs/ref/#state.Compartment) or
  with a top-level configuration
  [effect](https://codemirror.net/6/docs/ref/#state.StateEffect^reconfigure).
  */
  get reconfigured() {
    return this.startState.config != this.state.config;
  }
  /**
  Returns true if the transaction has a [user
  event](https://codemirror.net/6/docs/ref/#state.Transaction^userEvent) annotation that is equal to
  or more specific than `event`. For example, if the transaction
  has `"select.pointer"` as user event, `"select"` and
  `"select.pointer"` will match it.
  */
  isUserEvent(t) {
    let e = this.annotation(ue.userEvent);
    return !!(e && (e == t || e.length > t.length && e.slice(0, t.length) == t && e[t.length] == "."));
  }
}
ue.time = /* @__PURE__ */ Zi.define();
ue.userEvent = /* @__PURE__ */ Zi.define();
ue.addToHistory = /* @__PURE__ */ Zi.define();
ue.remote = /* @__PURE__ */ Zi.define();
function KA(l, t) {
  let e = [];
  for (let i = 0, s = 0; ; ) {
    let a, u;
    if (i < l.length && (s == t.length || t[s] >= l[i]))
      a = l[i++], u = l[i++];
    else if (s < t.length)
      a = t[s++], u = t[s++];
    else
      return e;
    !e.length || e[e.length - 1] < a ? e.push(a, u) : e[e.length - 1] < u && (e[e.length - 1] = u);
  }
}
function gv(l, t, e) {
  var i;
  let s, a, u;
  return e ? (s = t.changes, a = oe.empty(t.changes.length), u = l.changes.compose(t.changes)) : (s = t.changes.map(l.changes), a = l.changes.mapDesc(t.changes, !0), u = l.changes.compose(s)), {
    changes: u,
    selection: t.selection ? t.selection.map(a) : (i = l.selection) === null || i === void 0 ? void 0 : i.map(s),
    effects: vt.mapEffects(l.effects, s).concat(vt.mapEffects(t.effects, a)),
    annotations: l.annotations.length ? l.annotations.concat(t.annotations) : t.annotations,
    scrollIntoView: l.scrollIntoView || t.scrollIntoView
  };
}
function Ed(l, t, e) {
  let i = t.selection, s = Ts(t.annotations);
  return t.userEvent && (s = s.concat(ue.userEvent.of(t.userEvent))), {
    changes: t.changes instanceof oe ? t.changes : oe.of(t.changes || [], e, l.facet(fv)),
    selection: i && (i instanceof G ? i : G.single(i.anchor, i.head)),
    effects: Ts(t.effects),
    annotations: s,
    scrollIntoView: !!t.scrollIntoView
  };
}
function yv(l, t, e) {
  let i = Ed(l, t.length ? t[0] : {}, l.doc.length);
  t.length && t[0].filter === !1 && (e = !1);
  for (let a = 1; a < t.length; a++) {
    t[a].filter === !1 && (e = !1);
    let u = !!t[a].sequential;
    i = gv(i, Ed(l, t[a], u ? i.changes.newLength : l.doc.length), u);
  }
  let s = ue.create(l, i.changes, i.selection, i.effects, i.annotations, i.scrollIntoView);
  return ZA(e ? QA(s) : s);
}
function QA(l) {
  let t = l.startState, e = !0;
  for (let s of t.facet(hv)) {
    let a = s(l);
    if (a === !1) {
      e = !1;
      break;
    }
    Array.isArray(a) && (e = e === !0 ? a : KA(e, a));
  }
  if (e !== !0) {
    let s, a;
    if (e === !1)
      a = l.changes.invertedDesc, s = oe.empty(t.doc.length);
    else {
      let u = l.changes.filter(e);
      s = u.changes, a = u.filtered.mapDesc(u.changes).invertedDesc;
    }
    l = ue.create(t, s, l.selection && l.selection.map(a), vt.mapEffects(l.effects, a), l.annotations, l.scrollIntoView);
  }
  let i = t.facet(dv);
  for (let s = i.length - 1; s >= 0; s--) {
    let a = i[s](l);
    a instanceof ue ? l = a : Array.isArray(a) && a.length == 1 && a[0] instanceof ue ? l = a[0] : l = yv(t, Ts(a), !1);
  }
  return l;
}
function ZA(l) {
  let t = l.startState, e = t.facet(mv), i = l;
  for (let s = e.length - 1; s >= 0; s--) {
    let a = e[s](l);
    a && Object.keys(a).length && (i = gv(i, Ed(t, a, l.changes.newLength), !0));
  }
  return i == l ? l : ue.create(t, l.changes, l.selection, i.effects, i.annotations, i.scrollIntoView);
}
const IA = [];
function Ts(l) {
  return l == null ? IA : Array.isArray(l) ? l : [l];
}
var Zt = /* @__PURE__ */ (function(l) {
  return l[l.Word = 0] = "Word", l[l.Space = 1] = "Space", l[l.Other = 2] = "Other", l;
})(Zt || (Zt = {}));
const PA = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
let Dd;
try {
  Dd = /* @__PURE__ */ new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u");
} catch {
}
function FA(l) {
  if (Dd)
    return Dd.test(l);
  for (let t = 0; t < l.length; t++) {
    let e = l[t];
    if (/\w/.test(e) || e > "" && (e.toUpperCase() != e.toLowerCase() || PA.test(e)))
      return !0;
  }
  return !1;
}
function $A(l) {
  return (t) => {
    if (!/\S/.test(t))
      return Zt.Space;
    if (FA(t))
      return Zt.Word;
    for (let e = 0; e < l.length; e++)
      if (t.indexOf(l[e]) > -1)
        return Zt.Word;
    return Zt.Other;
  };
}
class Et {
  constructor(t, e, i, s, a, u) {
    this.config = t, this.doc = e, this.selection = i, this.values = s, this.status = t.statusTemplate.slice(), this.computeSlot = a, u && (u._state = this);
    for (let c = 0; c < this.config.dynamicSlots.length; c++)
      $r(this, c << 1);
    this.computeSlot = null;
  }
  field(t, e = !0) {
    let i = this.config.address[t.id];
    if (i == null) {
      if (e)
        throw new RangeError("Field is not present in this state");
      return;
    }
    return $r(this, i), Tu(this, i);
  }
  /**
  Create a [transaction](https://codemirror.net/6/docs/ref/#state.Transaction) that updates this
  state. Any number of [transaction specs](https://codemirror.net/6/docs/ref/#state.TransactionSpec)
  can be passed. Unless
  [`sequential`](https://codemirror.net/6/docs/ref/#state.TransactionSpec.sequential) is set, the
  [changes](https://codemirror.net/6/docs/ref/#state.TransactionSpec.changes) (if any) of each spec
  are assumed to start in the _current_ document (not the document
  produced by previous specs), and its
  [selection](https://codemirror.net/6/docs/ref/#state.TransactionSpec.selection) and
  [effects](https://codemirror.net/6/docs/ref/#state.TransactionSpec.effects) are assumed to refer
  to the document created by its _own_ changes. The resulting
  transaction contains the combined effect of all the different
  specs. For [selection](https://codemirror.net/6/docs/ref/#state.TransactionSpec.selection), later
  specs take precedence over earlier ones.
  */
  update(...t) {
    return yv(this, t, !0);
  }
  /**
  @internal
  */
  applyTransaction(t) {
    let e = this.config, { base: i, compartments: s } = e;
    for (let c of t.effects)
      c.is(tc.reconfigure) ? (e && (s = /* @__PURE__ */ new Map(), e.compartments.forEach((h, d) => s.set(d, h)), e = null), s.set(c.value.compartment, c.value.extension)) : c.is(vt.reconfigure) ? (e = null, i = c.value) : c.is(vt.appendConfig) && (e = null, i = Ts(i).concat(c.value));
    let a;
    e ? a = t.startState.values.slice() : (e = Mu.resolve(i, s, this), a = new Et(e, this.doc, this.selection, e.dynamicSlots.map(() => null), (h, d) => d.reconfigure(h, this), null).values);
    let u = t.startState.facet(Td) ? t.newSelection : t.newSelection.asSingle();
    new Et(e, t.newDoc, u, a, (c, h) => h.update(c, t), t);
  }
  /**
  Create a [transaction spec](https://codemirror.net/6/docs/ref/#state.TransactionSpec) that
  replaces every selection range with the given content.
  */
  replaceSelection(t) {
    return typeof t == "string" && (t = this.toText(t)), this.changeByRange((e) => ({
      changes: { from: e.from, to: e.to, insert: t },
      range: G.cursor(e.from + t.length)
    }));
  }
  /**
  Create a set of changes and a new selection by running the given
  function for each range in the active selection. The function
  can return an optional set of changes (in the coordinate space
  of the start document), plus an updated range (in the coordinate
  space of the document produced by the call's own changes). This
  method will merge all the changes and ranges into a single
  changeset and selection, and return it as a [transaction
  spec](https://codemirror.net/6/docs/ref/#state.TransactionSpec), which can be passed to
  [`update`](https://codemirror.net/6/docs/ref/#state.EditorState.update).
  */
  changeByRange(t) {
    let e = this.selection, i = t(e.ranges[0]), s = this.changes(i.changes), a = [i.range], u = Ts(i.effects);
    for (let c = 1; c < e.ranges.length; c++) {
      let h = t(e.ranges[c]), d = this.changes(h.changes), p = d.map(s);
      for (let b = 0; b < c; b++)
        a[b] = a[b].map(p);
      let y = s.mapDesc(d, !0);
      a.push(h.range.map(y)), s = s.compose(p), u = vt.mapEffects(u, p).concat(vt.mapEffects(Ts(h.effects), y));
    }
    return {
      changes: s,
      selection: G.create(a, e.mainIndex),
      effects: u
    };
  }
  /**
  Create a [change set](https://codemirror.net/6/docs/ref/#state.ChangeSet) from the given change
  description, taking the state's document length and line
  separator into account.
  */
  changes(t = []) {
    return t instanceof oe ? t : oe.of(t, this.doc.length, this.facet(Et.lineSeparator));
  }
  /**
  Using the state's [line
  separator](https://codemirror.net/6/docs/ref/#state.EditorState^lineSeparator), create a
  [`Text`](https://codemirror.net/6/docs/ref/#state.Text) instance from the given string.
  */
  toText(t) {
    return Rt.of(t.split(this.facet(Et.lineSeparator) || wd));
  }
  /**
  Return the given range of the document as a string.
  */
  sliceDoc(t = 0, e = this.doc.length) {
    return this.doc.sliceString(t, e, this.lineBreak);
  }
  /**
  Get the value of a state [facet](https://codemirror.net/6/docs/ref/#state.Facet).
  */
  facet(t) {
    let e = this.config.address[t.id];
    return e == null ? t.default : ($r(this, e), Tu(this, e));
  }
  /**
  Convert this state to a JSON-serializable object. When custom
  fields should be serialized, you can pass them in as an object
  mapping property names (in the resulting object, which should
  not use `doc` or `selection`) to fields.
  */
  toJSON(t) {
    let e = {
      doc: this.sliceDoc(),
      selection: this.selection.toJSON()
    };
    if (t)
      for (let i in t) {
        let s = t[i];
        s instanceof De && this.config.address[s.id] != null && (e[i] = s.spec.toJSON(this.field(t[i]), this));
      }
    return e;
  }
  /**
  Deserialize a state from its JSON representation. When custom
  fields should be deserialized, pass the same object you passed
  to [`toJSON`](https://codemirror.net/6/docs/ref/#state.EditorState.toJSON) when serializing as
  third argument.
  */
  static fromJSON(t, e = {}, i) {
    if (!t || typeof t.doc != "string")
      throw new RangeError("Invalid JSON representation for EditorState");
    let s = [];
    if (i) {
      for (let a in i)
        if (Object.prototype.hasOwnProperty.call(t, a)) {
          let u = i[a], c = t[a];
          s.push(u.init((h) => u.spec.fromJSON(c, h)));
        }
    }
    return Et.create({
      doc: t.doc,
      selection: G.fromJSON(t.selection),
      extensions: e.extensions ? s.concat([e.extensions]) : s
    });
  }
  /**
  Create a new state. You'll usually only need this when
  initializing an editor—updated states are created by applying
  transactions.
  */
  static create(t = {}) {
    let e = Mu.resolve(t.extensions || [], /* @__PURE__ */ new Map()), i = t.doc instanceof Rt ? t.doc : Rt.of((t.doc || "").split(e.staticFacet(Et.lineSeparator) || wd)), s = t.selection ? t.selection instanceof G ? t.selection : G.single(t.selection.anchor, t.selection.head) : G.single(0);
    return ov(s, i.length), e.staticFacet(Td) || (s = s.asSingle()), new Et(e, i, s, e.dynamicSlots.map(() => null), (a, u) => u.create(a), null);
  }
  /**
  The size (in columns) of a tab in the document, determined by
  the [`tabSize`](https://codemirror.net/6/docs/ref/#state.EditorState^tabSize) facet.
  */
  get tabSize() {
    return this.facet(Et.tabSize);
  }
  /**
  Get the proper [line-break](https://codemirror.net/6/docs/ref/#state.EditorState^lineSeparator)
  string for this state.
  */
  get lineBreak() {
    return this.facet(Et.lineSeparator) || `
`;
  }
  /**
  Returns true when the editor is
  [configured](https://codemirror.net/6/docs/ref/#state.EditorState^readOnly) to be read-only.
  */
  get readOnly() {
    return this.facet(pv);
  }
  /**
  Look up a translation for the given phrase (via the
  [`phrases`](https://codemirror.net/6/docs/ref/#state.EditorState^phrases) facet), or return the
  original string if no translation is found.
  
  If additional arguments are passed, they will be inserted in
  place of markers like `$1` (for the first value) and `$2`, etc.
  A single `$` is equivalent to `$1`, and `$$` will produce a
  literal dollar sign.
  */
  phrase(t, ...e) {
    for (let i of this.facet(Et.phrases))
      if (Object.prototype.hasOwnProperty.call(i, t)) {
        t = i[t];
        break;
      }
    return e.length && (t = t.replace(/\$(\$|\d*)/g, (i, s) => {
      if (s == "$")
        return "$";
      let a = +(s || 1);
      return !a || a > e.length ? i : e[a - 1];
    })), t;
  }
  /**
  Find the values for a given language data field, provided by the
  the [`languageData`](https://codemirror.net/6/docs/ref/#state.EditorState^languageData) facet.
  
  Examples of language data fields are...
  
  - [`"commentTokens"`](https://codemirror.net/6/docs/ref/#commands.CommentTokens) for specifying
    comment syntax.
  - [`"autocomplete"`](https://codemirror.net/6/docs/ref/#autocomplete.autocompletion^config.override)
    for providing language-specific completion sources.
  - [`"wordChars"`](https://codemirror.net/6/docs/ref/#state.EditorState.charCategorizer) for adding
    characters that should be considered part of words in this
    language.
  - [`"closeBrackets"`](https://codemirror.net/6/docs/ref/#autocomplete.CloseBracketConfig) controls
    bracket closing behavior.
  */
  languageDataAt(t, e, i = -1) {
    let s = [];
    for (let a of this.facet(cv))
      for (let u of a(this, e, i))
        Object.prototype.hasOwnProperty.call(u, t) && s.push(u[t]);
    return s;
  }
  /**
  Return a function that can categorize strings (expected to
  represent a single [grapheme cluster](https://codemirror.net/6/docs/ref/#state.findClusterBreak))
  into one of:
  
   - Word (contains an alphanumeric character or a character
     explicitly listed in the local language's `"wordChars"`
     language data, which should be a string)
   - Space (contains only whitespace)
   - Other (anything else)
  */
  charCategorizer(t) {
    let e = this.languageDataAt("wordChars", t);
    return $A(e.length ? e[0] : "");
  }
  /**
  Find the word at the given position, meaning the range
  containing all [word](https://codemirror.net/6/docs/ref/#state.CharCategory.Word) characters
  around it. If no word characters are adjacent to the position,
  this returns null.
  */
  wordAt(t) {
    let { text: e, from: i, length: s } = this.doc.lineAt(t), a = this.charCategorizer(t), u = t - i, c = t - i;
    for (; u > 0; ) {
      let h = pe(e, u, !1);
      if (a(e.slice(h, u)) != Zt.Word)
        break;
      u = h;
    }
    for (; c < s; ) {
      let h = pe(e, c);
      if (a(e.slice(c, h)) != Zt.Word)
        break;
      c = h;
    }
    return u == c ? null : G.range(u + i, c + i);
  }
}
Et.allowMultipleSelections = Td;
Et.tabSize = /* @__PURE__ */ nt.define({
  combine: (l) => l.length ? l[0] : 4
});
Et.lineSeparator = fv;
Et.readOnly = pv;
Et.phrases = /* @__PURE__ */ nt.define({
  compare(l, t) {
    let e = Object.keys(l), i = Object.keys(t);
    return e.length == i.length && e.every((s) => l[s] == t[s]);
  }
});
Et.languageData = cv;
Et.changeFilter = hv;
Et.transactionFilter = dv;
Et.transactionExtender = mv;
tc.reconfigure = /* @__PURE__ */ vt.define();
function Ii(l, t, e = {}) {
  let i = {};
  for (let s of l)
    for (let a of Object.keys(s)) {
      let u = s[a], c = i[a];
      if (c === void 0)
        i[a] = u;
      else if (!(c === u || u === void 0)) if (Object.hasOwnProperty.call(e, a))
        i[a] = e[a](c, u);
      else
        throw new Error("Config merge conflict for field " + a);
    }
  for (let s in t)
    i[s] === void 0 && (i[s] = t[s]);
  return i;
}
class In {
  /**
  Compare this value with another value. Used when comparing
  rangesets. The default implementation compares by identity.
  Unless you are only creating a fixed number of unique instances
  of your value type, it is a good idea to implement this
  properly.
  */
  eq(t) {
    return this == t;
  }
  /**
  Create a [range](https://codemirror.net/6/docs/ref/#state.Range) with this value.
  */
  range(t, e = t) {
    return Od.create(t, e, this);
  }
}
In.prototype.startSide = In.prototype.endSide = 0;
In.prototype.point = !1;
In.prototype.mapMode = Ne.TrackDel;
function Sm(l, t) {
  return l == t || l.constructor == t.constructor && l.eq(t);
}
let Od = class bv {
  constructor(t, e, i) {
    this.from = t, this.to = e, this.value = i;
  }
  /**
  @internal
  */
  static create(t, e, i) {
    return new bv(t, e, i);
  }
};
function Rd(l, t) {
  return l.from - t.from || l.value.startSide - t.value.startSide;
}
class xm {
  constructor(t, e, i, s) {
    this.from = t, this.to = e, this.value = i, this.maxPoint = s;
  }
  get length() {
    return this.to[this.to.length - 1];
  }
  // Find the index of the given position and side. Use the ranges'
  // `from` pos when `end == false`, `to` when `end == true`.
  findIndex(t, e, i, s = 0) {
    let a = i ? this.to : this.from;
    for (let u = s, c = a.length; ; ) {
      if (u == c)
        return u;
      let h = u + c >> 1, d = a[h] - t || (i ? this.value[h].endSide : this.value[h].startSide) - e;
      if (h == u)
        return d >= 0 ? u : c;
      d >= 0 ? c = h : u = h + 1;
    }
  }
  between(t, e, i, s) {
    for (let a = this.findIndex(e, -1e9, !0), u = this.findIndex(i, 1e9, !1, a); a < u; a++)
      if (s(this.from[a] + t, this.to[a] + t, this.value[a]) === !1)
        return !1;
  }
  map(t, e) {
    let i = [], s = [], a = [], u = -1, c = -1;
    for (let h = 0; h < this.value.length; h++) {
      let d = this.value[h], p = this.from[h] + t, y = this.to[h] + t, b, S;
      if (p == y) {
        let w = e.mapPos(p, d.startSide, d.mapMode);
        if (w == null || (b = S = w, d.startSide != d.endSide && (S = e.mapPos(p, d.endSide), S < b)))
          continue;
      } else if (b = e.mapPos(p, d.startSide), S = e.mapPos(y, d.endSide), b > S || b == S && d.startSide > 0 && d.endSide <= 0)
        continue;
      (S - b || d.endSide - d.startSide) < 0 || (u < 0 && (u = b), d.point && (c = Math.max(c, S - b)), i.push(d), s.push(b - u), a.push(S - u));
    }
    return { mapped: i.length ? new xm(s, a, i, c) : null, pos: u };
  }
}
class Mt {
  constructor(t, e, i, s) {
    this.chunkPos = t, this.chunk = e, this.nextLayer = i, this.maxPoint = s;
  }
  /**
  @internal
  */
  static create(t, e, i, s) {
    return new Mt(t, e, i, s);
  }
  /**
  @internal
  */
  get length() {
    let t = this.chunk.length - 1;
    return t < 0 ? 0 : Math.max(this.chunkEnd(t), this.nextLayer.length);
  }
  /**
  The number of ranges in the set.
  */
  get size() {
    if (this.isEmpty)
      return 0;
    let t = this.nextLayer.size;
    for (let e of this.chunk)
      t += e.value.length;
    return t;
  }
  /**
  @internal
  */
  chunkEnd(t) {
    return this.chunkPos[t] + this.chunk[t].length;
  }
  /**
  Update the range set, optionally adding new ranges or filtering
  out existing ones.
  
  (Note: The type parameter is just there as a kludge to work
  around TypeScript variance issues that prevented `RangeSet<X>`
  from being a subtype of `RangeSet<Y>` when `X` is a subtype of
  `Y`.)
  */
  update(t) {
    let { add: e = [], sort: i = !1, filterFrom: s = 0, filterTo: a = this.length } = t, u = t.filter;
    if (e.length == 0 && !u)
      return this;
    if (i && (e = e.slice().sort(Rd)), this.isEmpty)
      return e.length ? Mt.of(e) : this;
    let c = new vv(this, null, -1).goto(0), h = 0, d = [], p = new Qi();
    for (; c.value || h < e.length; )
      if (h < e.length && (c.from - e[h].from || c.startSide - e[h].value.startSide) >= 0) {
        let y = e[h++];
        p.addInner(y.from, y.to, y.value) || d.push(y);
      } else c.rangeIndex == 1 && c.chunkIndex < this.chunk.length && (h == e.length || this.chunkEnd(c.chunkIndex) < e[h].from) && (!u || s > this.chunkEnd(c.chunkIndex) || a < this.chunkPos[c.chunkIndex]) && p.addChunk(this.chunkPos[c.chunkIndex], this.chunk[c.chunkIndex]) ? c.nextChunk() : ((!u || s > c.to || a < c.from || u(c.from, c.to, c.value)) && (p.addInner(c.from, c.to, c.value) || d.push(Od.create(c.from, c.to, c.value))), c.next());
    return p.finishInner(this.nextLayer.isEmpty && !d.length ? Mt.empty : this.nextLayer.update({ add: d, filter: u, filterFrom: s, filterTo: a }));
  }
  /**
  Map this range set through a set of changes, return the new set.
  */
  map(t) {
    if (t.empty || this.isEmpty)
      return this;
    let e = [], i = [], s = -1;
    for (let u = 0; u < this.chunk.length; u++) {
      let c = this.chunkPos[u], h = this.chunk[u], d = t.touchesRange(c, c + h.length);
      if (d === !1)
        s = Math.max(s, h.maxPoint), e.push(h), i.push(t.mapPos(c));
      else if (d === !0) {
        let { mapped: p, pos: y } = h.map(c, t);
        p && (s = Math.max(s, p.maxPoint), e.push(p), i.push(y));
      }
    }
    let a = this.nextLayer.map(t);
    return e.length == 0 ? a : new Mt(i, e, a || Mt.empty, s);
  }
  /**
  Iterate over the ranges that touch the region `from` to `to`,
  calling `f` for each. There is no guarantee that the ranges will
  be reported in any specific order. When the callback returns
  `false`, iteration stops.
  */
  between(t, e, i) {
    if (!this.isEmpty) {
      for (let s = 0; s < this.chunk.length; s++) {
        let a = this.chunkPos[s], u = this.chunk[s];
        if (e >= a && t <= a + u.length && u.between(a, t - a, e - a, i) === !1)
          return;
      }
      this.nextLayer.between(t, e, i);
    }
  }
  /**
  Iterate over the ranges in this set, in order, including all
  ranges that end at or after `from`.
  */
  iter(t = 0) {
    return aa.from([this]).goto(t);
  }
  /**
  @internal
  */
  get isEmpty() {
    return this.nextLayer == this;
  }
  /**
  Iterate over the ranges in a collection of sets, in order,
  starting from `from`.
  */
  static iter(t, e = 0) {
    return aa.from(t).goto(e);
  }
  /**
  Iterate over two groups of sets, calling methods on `comparator`
  to notify it of possible differences.
  */
  static compare(t, e, i, s, a = -1) {
    let u = t.filter((y) => y.maxPoint > 0 || !y.isEmpty && y.maxPoint >= a), c = e.filter((y) => y.maxPoint > 0 || !y.isEmpty && y.maxPoint >= a), h = u1(u, c, i), d = new Gr(u, h, a), p = new Gr(c, h, a);
    i.iterGaps((y, b, S) => c1(d, y, p, b, S, s)), i.empty && i.length == 0 && c1(d, 0, p, 0, 0, s);
  }
  /**
  Compare the contents of two groups of range sets, returning true
  if they are equivalent in the given range.
  */
  static eq(t, e, i = 0, s) {
    s == null && (s = 999999999);
    let a = t.filter((p) => !p.isEmpty && e.indexOf(p) < 0), u = e.filter((p) => !p.isEmpty && t.indexOf(p) < 0);
    if (a.length != u.length)
      return !1;
    if (!a.length)
      return !0;
    let c = u1(a, u), h = new Gr(a, c, 0).goto(i), d = new Gr(u, c, 0).goto(i);
    for (; ; ) {
      if (h.to != d.to || !Bd(h.active, d.active) || h.point && (!d.point || !Sm(h.point, d.point)))
        return !1;
      if (h.to > s)
        return !0;
      h.next(), d.next();
    }
  }
  /**
  Iterate over a group of range sets at the same time, notifying
  the iterator about the ranges covering every given piece of
  content. Returns the open count (see
  [`SpanIterator.span`](https://codemirror.net/6/docs/ref/#state.SpanIterator.span)) at the end
  of the iteration.
  */
  static spans(t, e, i, s, a = -1) {
    let u = new Gr(t, null, a).goto(e), c = e, h = u.openStart;
    for (; ; ) {
      let d = Math.min(u.to, i);
      if (u.point) {
        let p = u.activeForPoint(u.to), y = u.pointFrom < e ? p.length + 1 : u.point.startSide < 0 ? p.length : Math.min(p.length, h);
        s.point(c, d, u.point, p, y, u.pointRank), h = Math.min(u.openEnd(d), p.length);
      } else d > c && (s.span(c, d, u.active, h), h = u.openEnd(d));
      if (u.to > i)
        return h + (u.point && u.to > i ? 1 : 0);
      c = u.to, u.next();
    }
  }
  /**
  Create a range set for the given range or array of ranges. By
  default, this expects the ranges to be _sorted_ (by start
  position and, if two start at the same position,
  `value.startSide`). You can pass `true` as second argument to
  cause the method to sort them.
  */
  static of(t, e = !1) {
    let i = new Qi();
    for (let s of t instanceof Od ? [t] : e ? JA(t) : t)
      i.add(s.from, s.to, s.value);
    return i.finish();
  }
  /**
  Join an array of range sets into a single set.
  */
  static join(t) {
    if (!t.length)
      return Mt.empty;
    let e = t[t.length - 1];
    for (let i = t.length - 2; i >= 0; i--)
      for (let s = t[i]; s != Mt.empty; s = s.nextLayer)
        e = new Mt(s.chunkPos, s.chunk, e, Math.max(s.maxPoint, e.maxPoint));
    return e;
  }
}
Mt.empty = /* @__PURE__ */ new Mt([], [], null, -1);
function JA(l) {
  if (l.length > 1)
    for (let t = l[0], e = 1; e < l.length; e++) {
      let i = l[e];
      if (Rd(t, i) > 0)
        return l.slice().sort(Rd);
      t = i;
    }
  return l;
}
Mt.empty.nextLayer = Mt.empty;
class Qi {
  finishChunk(t) {
    this.chunks.push(new xm(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, t && (this.from = [], this.to = [], this.value = []);
  }
  /**
  Create an empty builder.
  */
  constructor() {
    this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null;
  }
  /**
  Add a range. Ranges should be added in sorted (by `from` and
  `value.startSide`) order.
  */
  add(t, e, i) {
    this.addInner(t, e, i) || (this.nextLayer || (this.nextLayer = new Qi())).add(t, e, i);
  }
  /**
  @internal
  */
  addInner(t, e, i) {
    let s = t - this.lastTo || i.startSide - this.last.endSide;
    if (s <= 0 && (t - this.lastFrom || i.startSide - this.last.startSide) < 0)
      throw new Error("Ranges must be added sorted by `from` position and `startSide`");
    return s < 0 ? !1 : (this.from.length == 250 && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = t), this.from.push(t - this.chunkStart), this.to.push(e - this.chunkStart), this.last = i, this.lastFrom = t, this.lastTo = e, this.value.push(i), i.point && (this.maxPoint = Math.max(this.maxPoint, e - t)), !0);
  }
  /**
  @internal
  */
  addChunk(t, e) {
    if ((t - this.lastTo || e.value[0].startSide - this.last.endSide) < 0)
      return !1;
    this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, e.maxPoint), this.chunks.push(e), this.chunkPos.push(t);
    let i = e.value.length - 1;
    return this.last = e.value[i], this.lastFrom = e.from[i] + t, this.lastTo = e.to[i] + t, !0;
  }
  /**
  Finish the range set. Returns the new set. The builder can't be
  used anymore after this has been called.
  */
  finish() {
    return this.finishInner(Mt.empty);
  }
  /**
  @internal
  */
  finishInner(t) {
    if (this.from.length && this.finishChunk(!1), this.chunks.length == 0)
      return t;
    let e = Mt.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(t) : t, this.setMaxPoint);
    return this.from = null, e;
  }
}
function u1(l, t, e) {
  let i = /* @__PURE__ */ new Map();
  for (let a of l)
    for (let u = 0; u < a.chunk.length; u++)
      a.chunk[u].maxPoint <= 0 && i.set(a.chunk[u], a.chunkPos[u]);
  let s = /* @__PURE__ */ new Set();
  for (let a of t)
    for (let u = 0; u < a.chunk.length; u++) {
      let c = i.get(a.chunk[u]);
      c != null && (e ? e.mapPos(c) : c) == a.chunkPos[u] && !e?.touchesRange(c, c + a.chunk[u].length) && s.add(a.chunk[u]);
    }
  return s;
}
class vv {
  constructor(t, e, i, s = 0) {
    this.layer = t, this.skip = e, this.minPoint = i, this.rank = s;
  }
  get startSide() {
    return this.value ? this.value.startSide : 0;
  }
  get endSide() {
    return this.value ? this.value.endSide : 0;
  }
  goto(t, e = -1e9) {
    return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(t, e, !1), this;
  }
  gotoInner(t, e, i) {
    for (; this.chunkIndex < this.layer.chunk.length; ) {
      let s = this.layer.chunk[this.chunkIndex];
      if (!(this.skip && this.skip.has(s) || this.layer.chunkEnd(this.chunkIndex) < t || s.maxPoint < this.minPoint))
        break;
      this.chunkIndex++, i = !1;
    }
    if (this.chunkIndex < this.layer.chunk.length) {
      let s = this.layer.chunk[this.chunkIndex].findIndex(t - this.layer.chunkPos[this.chunkIndex], e, !0);
      (!i || this.rangeIndex < s) && this.setRangeIndex(s);
    }
    this.next();
  }
  forward(t, e) {
    (this.to - t || this.endSide - e) < 0 && this.gotoInner(t, e, !0);
  }
  next() {
    for (; ; )
      if (this.chunkIndex == this.layer.chunk.length) {
        this.from = this.to = 1e9, this.value = null;
        break;
      } else {
        let t = this.layer.chunkPos[this.chunkIndex], e = this.layer.chunk[this.chunkIndex], i = t + e.from[this.rangeIndex];
        if (this.from = i, this.to = t + e.to[this.rangeIndex], this.value = e.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint)
          break;
      }
  }
  setRangeIndex(t) {
    if (t == this.layer.chunk[this.chunkIndex].value.length) {
      if (this.chunkIndex++, this.skip)
        for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]); )
          this.chunkIndex++;
      this.rangeIndex = 0;
    } else
      this.rangeIndex = t;
  }
  nextChunk() {
    this.chunkIndex++, this.rangeIndex = 0, this.next();
  }
  compare(t) {
    return this.from - t.from || this.startSide - t.startSide || this.rank - t.rank || this.to - t.to || this.endSide - t.endSide;
  }
}
class aa {
  constructor(t) {
    this.heap = t;
  }
  static from(t, e = null, i = -1) {
    let s = [];
    for (let a = 0; a < t.length; a++)
      for (let u = t[a]; !u.isEmpty; u = u.nextLayer)
        u.maxPoint >= i && s.push(new vv(u, e, i, a));
    return s.length == 1 ? s[0] : new aa(s);
  }
  get startSide() {
    return this.value ? this.value.startSide : 0;
  }
  goto(t, e = -1e9) {
    for (let i of this.heap)
      i.goto(t, e);
    for (let i = this.heap.length >> 1; i >= 0; i--)
      jh(this.heap, i);
    return this.next(), this;
  }
  forward(t, e) {
    for (let i of this.heap)
      i.forward(t, e);
    for (let i = this.heap.length >> 1; i >= 0; i--)
      jh(this.heap, i);
    (this.to - t || this.value.endSide - e) < 0 && this.next();
  }
  next() {
    if (this.heap.length == 0)
      this.from = this.to = 1e9, this.value = null, this.rank = -1;
    else {
      let t = this.heap[0];
      this.from = t.from, this.to = t.to, this.value = t.value, this.rank = t.rank, t.value && t.next(), jh(this.heap, 0);
    }
  }
}
function jh(l, t) {
  for (let e = l[t]; ; ) {
    let i = (t << 1) + 1;
    if (i >= l.length)
      break;
    let s = l[i];
    if (i + 1 < l.length && s.compare(l[i + 1]) >= 0 && (s = l[i + 1], i++), e.compare(s) < 0)
      break;
    l[i] = e, l[t] = s, t = i;
  }
}
class Gr {
  constructor(t, e, i) {
    this.minPoint = i, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = aa.from(t, e, i);
  }
  goto(t, e = -1e9) {
    return this.cursor.goto(t, e), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = t, this.endSide = e, this.openStart = -1, this.next(), this;
  }
  forward(t, e) {
    for (; this.minActive > -1 && (this.activeTo[this.minActive] - t || this.active[this.minActive].endSide - e) < 0; )
      this.removeActive(this.minActive);
    this.cursor.forward(t, e);
  }
  removeActive(t) {
    Zo(this.active, t), Zo(this.activeTo, t), Zo(this.activeRank, t), this.minActive = f1(this.active, this.activeTo);
  }
  addActive(t) {
    let e = 0, { value: i, to: s, rank: a } = this.cursor;
    for (; e < this.activeRank.length && (a - this.activeRank[e] || s - this.activeTo[e]) > 0; )
      e++;
    Io(this.active, e, i), Io(this.activeTo, e, s), Io(this.activeRank, e, a), t && Io(t, e, this.cursor.from), this.minActive = f1(this.active, this.activeTo);
  }
  // After calling this, if `this.point` != null, the next range is a
  // point. Otherwise, it's a regular range, covered by `this.active`.
  next() {
    let t = this.to, e = this.point;
    this.point = null;
    let i = this.openStart < 0 ? [] : null;
    for (; ; ) {
      let s = this.minActive;
      if (s > -1 && (this.activeTo[s] - this.cursor.from || this.active[s].endSide - this.cursor.startSide) < 0) {
        if (this.activeTo[s] > t) {
          this.to = this.activeTo[s], this.endSide = this.active[s].endSide;
          break;
        }
        this.removeActive(s), i && Zo(i, s);
      } else if (this.cursor.value)
        if (this.cursor.from > t) {
          this.to = this.cursor.from, this.endSide = this.cursor.startSide;
          break;
        } else {
          let a = this.cursor.value;
          if (!a.point)
            this.addActive(i), this.cursor.next();
          else if (e && this.cursor.to == this.to && this.cursor.from < this.cursor.to)
            this.cursor.next();
          else {
            this.point = a, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = a.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
            break;
          }
        }
      else {
        this.to = this.endSide = 1e9;
        break;
      }
    }
    if (i) {
      this.openStart = 0;
      for (let s = i.length - 1; s >= 0 && i[s] < t; s--)
        this.openStart++;
    }
  }
  activeForPoint(t) {
    if (!this.active.length)
      return this.active;
    let e = [];
    for (let i = this.active.length - 1; i >= 0 && !(this.activeRank[i] < this.pointRank); i--)
      (this.activeTo[i] > t || this.activeTo[i] == t && this.active[i].endSide >= this.point.endSide) && e.push(this.active[i]);
    return e.reverse();
  }
  openEnd(t) {
    let e = 0;
    for (let i = this.activeTo.length - 1; i >= 0 && this.activeTo[i] > t; i--)
      e++;
    return e;
  }
}
function c1(l, t, e, i, s, a) {
  l.goto(t), e.goto(i);
  let u = i + s, c = i, h = i - t, d = !!a.boundChange;
  for (let p = !1; ; ) {
    let y = l.to + h - e.to, b = y || l.endSide - e.endSide, S = b < 0 ? l.to + h : e.to, w = Math.min(S, u);
    if (l.point || e.point ? (l.point && e.point && Sm(l.point, e.point) && Bd(l.activeForPoint(l.to), e.activeForPoint(e.to)) || a.comparePoint(c, w, l.point, e.point), p = !1) : (p && a.boundChange(c), w > c && !Bd(l.active, e.active) && a.compareRange(c, w, l.active, e.active), d && w < u && (y || l.openEnd(S) != e.openEnd(S)) && (p = !0)), S > u)
      break;
    c = S, b <= 0 && l.next(), b >= 0 && e.next();
  }
}
function Bd(l, t) {
  if (l.length != t.length)
    return !1;
  for (let e = 0; e < l.length; e++)
    if (l[e] != t[e] && !Sm(l[e], t[e]))
      return !1;
  return !0;
}
function Zo(l, t) {
  for (let e = t, i = l.length - 1; e < i; e++)
    l[e] = l[e + 1];
  l.pop();
}
function Io(l, t, e) {
  for (let i = l.length - 1; i >= t; i--)
    l[i + 1] = l[i];
  l[t] = e;
}
function f1(l, t) {
  let e = -1, i = 1e9;
  for (let s = 0; s < t.length; s++)
    (t[s] - i || l[s].endSide - l[e].endSide) < 0 && (e = s, i = t[s]);
  return e;
}
function qs(l, t, e = l.length) {
  let i = 0;
  for (let s = 0; s < e && s < l.length; )
    l.charCodeAt(s) == 9 ? (i += t - i % t, s++) : (i++, s = pe(l, s));
  return i;
}
function Nd(l, t, e, i) {
  for (let s = 0, a = 0; ; ) {
    if (a >= t)
      return s;
    if (s == l.length)
      break;
    a += l.charCodeAt(s) == 9 ? e - a % e : 1, s = pe(l, s);
  }
  return i === !0 ? -1 : l.length;
}
const Ld = "ͼ", h1 = typeof Symbol > "u" ? "__" + Ld : Symbol.for(Ld), zd = typeof Symbol > "u" ? "__styleSet" + Math.floor(Math.random() * 1e8) : /* @__PURE__ */ Symbol("styleSet"), d1 = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : {};
class Pn {
  // :: (Object<Style>, ?{finish: ?(string) → string})
  // Create a style module from the given spec.
  //
  // When `finish` is given, it is called on regular (non-`@`)
  // selectors (after `&` expansion) to compute the final selector.
  constructor(t, e) {
    this.rules = [];
    let { finish: i } = e || {};
    function s(u) {
      return /^@/.test(u) ? [u] : u.split(/,\s*/);
    }
    function a(u, c, h, d) {
      let p = [], y = /^@(\w+)\b/.exec(u[0]), b = y && y[1] == "keyframes";
      if (y && c == null) return h.push(u[0] + ";");
      for (let S in c) {
        let w = c[S];
        if (/&/.test(S))
          a(
            S.split(/,\s*/).map((A) => u.map((k) => A.replace(/&/, k))).reduce((A, k) => A.concat(k)),
            w,
            h
          );
        else if (w && typeof w == "object") {
          if (!y) throw new RangeError("The value of a property (" + S + ") should be a primitive value.");
          a(s(S), w, p, b);
        } else w != null && p.push(S.replace(/_.*/, "").replace(/[A-Z]/g, (A) => "-" + A.toLowerCase()) + ": " + w + ";");
      }
      (p.length || b) && h.push((i && !y && !d ? u.map(i) : u).join(", ") + " {" + p.join(" ") + "}");
    }
    for (let u in t) a(s(u), t[u], this.rules);
  }
  // :: () → string
  // Returns a string containing the module's CSS rules.
  getRules() {
    return this.rules.join(`
`);
  }
  // :: () → string
  // Generate a new unique CSS class name.
  static newName() {
    let t = d1[h1] || 1;
    return d1[h1] = t + 1, Ld + t.toString(36);
  }
  // :: (union<Document, ShadowRoot>, union<[StyleModule], StyleModule>, ?{nonce: ?string})
  //
  // Mount the given set of modules in the given DOM root, which ensures
  // that the CSS rules defined by the module are available in that
  // context.
  //
  // Rules are only added to the document once per root.
  //
  // Rule order will follow the order of the modules, so that rules from
  // modules later in the array take precedence of those from earlier
  // modules. If you call this function multiple times for the same root
  // in a way that changes the order of already mounted modules, the old
  // order will be changed.
  //
  // If a Content Security Policy nonce is provided, it is added to
  // the `<style>` tag generated by the library.
  static mount(t, e, i) {
    let s = t[zd], a = i && i.nonce;
    s ? a && s.setNonce(a) : s = new tC(t, a), s.mount(Array.isArray(e) ? e : [e], t);
  }
}
let m1 = /* @__PURE__ */ new Map();
class tC {
  constructor(t, e) {
    let i = t.ownerDocument || t, s = i.defaultView;
    if (!t.head && t.adoptedStyleSheets && s.CSSStyleSheet) {
      let a = m1.get(i);
      if (a) return t[zd] = a;
      this.sheet = new s.CSSStyleSheet(), m1.set(i, this);
    } else
      this.styleTag = i.createElement("style"), e && this.styleTag.setAttribute("nonce", e);
    this.modules = [], t[zd] = this;
  }
  mount(t, e) {
    let i = this.sheet, s = 0, a = 0;
    for (let u = 0; u < t.length; u++) {
      let c = t[u], h = this.modules.indexOf(c);
      if (h < a && h > -1 && (this.modules.splice(h, 1), a--, h = -1), h == -1) {
        if (this.modules.splice(a++, 0, c), i) for (let d = 0; d < c.rules.length; d++)
          i.insertRule(c.rules[d], s++);
      } else {
        for (; a < h; ) s += this.modules[a++].rules.length;
        s += c.rules.length, a++;
      }
    }
    if (i)
      e.adoptedStyleSheets.indexOf(this.sheet) < 0 && (e.adoptedStyleSheets = [this.sheet, ...e.adoptedStyleSheets]);
    else {
      let u = "";
      for (let h = 0; h < this.modules.length; h++)
        u += this.modules[h].getRules() + `
`;
      this.styleTag.textContent = u;
      let c = e.head || e;
      this.styleTag.parentNode != c && c.insertBefore(this.styleTag, c.firstChild);
    }
  }
  setNonce(t) {
    this.styleTag && this.styleTag.getAttribute("nonce") != t && this.styleTag.setAttribute("nonce", t);
  }
}
var Fn = {
  8: "Backspace",
  9: "Tab",
  10: "Enter",
  12: "NumLock",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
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
  44: "PrintScreen",
  45: "Insert",
  46: "Delete",
  59: ";",
  61: "=",
  91: "Meta",
  92: "Meta",
  106: "*",
  107: "+",
  108: ",",
  109: "-",
  110: ".",
  111: "/",
  144: "NumLock",
  145: "ScrollLock",
  160: "Shift",
  161: "Shift",
  162: "Control",
  163: "Control",
  164: "Alt",
  165: "Alt",
  173: "-",
  186: ";",
  187: "=",
  188: ",",
  189: "-",
  190: ".",
  191: "/",
  192: "`",
  219: "[",
  220: "\\",
  221: "]",
  222: "'"
}, oa = {
  48: ")",
  49: "!",
  50: "@",
  51: "#",
  52: "$",
  53: "%",
  54: "^",
  55: "&",
  56: "*",
  57: "(",
  59: ":",
  61: "+",
  173: "_",
  186: ":",
  187: "+",
  188: "<",
  189: "_",
  190: ">",
  191: "?",
  192: "~",
  219: "{",
  220: "|",
  221: "}",
  222: '"'
}, eC = typeof navigator < "u" && /Mac/.test(navigator.platform), iC = typeof navigator < "u" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);
for (var Se = 0; Se < 10; Se++) Fn[48 + Se] = Fn[96 + Se] = String(Se);
for (var Se = 1; Se <= 24; Se++) Fn[Se + 111] = "F" + Se;
for (var Se = 65; Se <= 90; Se++)
  Fn[Se] = String.fromCharCode(Se + 32), oa[Se] = String.fromCharCode(Se);
for (var Yh in Fn) oa.hasOwnProperty(Yh) || (oa[Yh] = Fn[Yh]);
function nC(l) {
  var t = eC && l.metaKey && l.shiftKey && !l.ctrlKey && !l.altKey || iC && l.shiftKey && l.key && l.key.length == 1 || l.key == "Unidentified", e = !t && l.key || (l.shiftKey ? oa : Fn)[l.keyCode] || l.key || "Unidentified";
  return e == "Esc" && (e = "Escape"), e == "Del" && (e = "Delete"), e == "Left" && (e = "ArrowLeft"), e == "Up" && (e = "ArrowUp"), e == "Right" && (e = "ArrowRight"), e == "Down" && (e = "ArrowDown"), e;
}
function Vt() {
  var l = arguments[0];
  typeof l == "string" && (l = document.createElement(l));
  var t = 1, e = arguments[1];
  if (e && typeof e == "object" && e.nodeType == null && !Array.isArray(e)) {
    for (var i in e) if (Object.prototype.hasOwnProperty.call(e, i)) {
      var s = e[i];
      typeof s == "string" ? l.setAttribute(i, s) : s != null && (l[i] = s);
    }
    t++;
  }
  for (; t < arguments.length; t++) Sv(l, arguments[t]);
  return l;
}
function Sv(l, t) {
  if (typeof t == "string")
    l.appendChild(document.createTextNode(t));
  else if (t != null) if (t.nodeType != null)
    l.appendChild(t);
  else if (Array.isArray(t))
    for (var e = 0; e < t.length; e++) Sv(l, t[e]);
  else
    throw new RangeError("Unsupported child node: " + t);
}
let Be = typeof navigator < "u" ? navigator : { userAgent: "", vendor: "", platform: "" }, Hd = typeof document < "u" ? document : { documentElement: { style: {} } };
const _d = /* @__PURE__ */ /Edge\/(\d+)/.exec(Be.userAgent), xv = /* @__PURE__ */ /MSIE \d/.test(Be.userAgent), Ud = /* @__PURE__ */ /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Be.userAgent), ec = !!(xv || Ud || _d), p1 = !ec && /* @__PURE__ */ /gecko\/(\d+)/i.test(Be.userAgent), Gh = !ec && /* @__PURE__ */ /Chrome\/(\d+)/.exec(Be.userAgent), g1 = "webkitFontSmoothing" in Hd.documentElement.style, Vd = !ec && /* @__PURE__ */ /Apple Computer/.test(Be.vendor), y1 = Vd && (/* @__PURE__ */ /Mobile\/\w+/.test(Be.userAgent) || Be.maxTouchPoints > 2);
var it = {
  mac: y1 || /* @__PURE__ */ /Mac/.test(Be.platform),
  windows: /* @__PURE__ */ /Win/.test(Be.platform),
  linux: /* @__PURE__ */ /Linux|X11/.test(Be.platform),
  ie: ec,
  ie_version: xv ? Hd.documentMode || 6 : Ud ? +Ud[1] : _d ? +_d[1] : 0,
  gecko: p1,
  gecko_version: p1 ? +(/* @__PURE__ */ /Firefox\/(\d+)/.exec(Be.userAgent) || [0, 0])[1] : 0,
  chrome: !!Gh,
  chrome_version: Gh ? +Gh[1] : 0,
  ios: y1,
  android: /* @__PURE__ */ /Android\b/.test(Be.userAgent),
  webkit: g1,
  webkit_version: g1 ? +(/* @__PURE__ */ /\bAppleWebKit\/(\d+)/.exec(Be.userAgent) || [0, 0])[1] : 0,
  safari: Vd,
  safari_version: Vd ? +(/* @__PURE__ */ /\bVersion\/(\d+(\.\d+)?)/.exec(Be.userAgent) || [0, 0])[1] : 0,
  tabSize: Hd.documentElement.style.tabSize != null ? "tab-size" : "-moz-tab-size"
};
function wm(l, t) {
  for (let e in l)
    e == "class" && t.class ? t.class += " " + l.class : e == "style" && t.style ? t.style += ";" + l.style : t[e] = l[e];
  return t;
}
const Eu = /* @__PURE__ */ Object.create(null);
function Am(l, t, e) {
  if (l == t)
    return !0;
  l || (l = Eu), t || (t = Eu);
  let i = Object.keys(l), s = Object.keys(t);
  if (i.length - 0 != s.length - 0)
    return !1;
  for (let a of i)
    if (a != e && (s.indexOf(a) == -1 || l[a] !== t[a]))
      return !1;
  return !0;
}
function lC(l, t) {
  for (let e = l.attributes.length - 1; e >= 0; e--) {
    let i = l.attributes[e].name;
    t[i] == null && l.removeAttribute(i);
  }
  for (let e in t) {
    let i = t[e];
    e == "style" ? l.style.cssText = i : l.getAttribute(e) != i && l.setAttribute(e, i);
  }
}
function b1(l, t, e) {
  let i = !1;
  if (t)
    for (let s in t)
      e && s in e || (i = !0, s == "style" ? l.style.cssText = "" : l.removeAttribute(s));
  if (e)
    for (let s in e)
      t && t[s] == e[s] || (i = !0, s == "style" ? l.style.cssText = e[s] : l.setAttribute(s, e[s]));
  return i;
}
function sC(l) {
  let t = /* @__PURE__ */ Object.create(null);
  for (let e = 0; e < l.attributes.length; e++) {
    let i = l.attributes[e];
    t[i.name] = i.value;
  }
  return t;
}
class Pi {
  /**
  Compare this instance to another instance of the same type.
  (TypeScript can't express this, but only instances of the same
  specific class will be passed to this method.) This is used to
  avoid redrawing widgets when they are replaced by a new
  decoration of the same type. The default implementation just
  returns `false`, which will cause new instances of the widget to
  always be redrawn.
  */
  eq(t) {
    return !1;
  }
  /**
  Update a DOM element created by a widget of the same type (but
  different, non-`eq` content) to reflect this widget. May return
  true to indicate that it could update, false to indicate it
  couldn't (in which case the widget will be redrawn). The default
  implementation just returns false.
  */
  updateDOM(t, e, i) {
    return !1;
  }
  /**
  @internal
  */
  compare(t) {
    return this == t || this.constructor == t.constructor && this.eq(t);
  }
  /**
  The estimated height this widget will have, to be used when
  estimating the height of content that hasn't been drawn. May
  return -1 to indicate you don't know. The default implementation
  returns -1.
  */
  get estimatedHeight() {
    return -1;
  }
  /**
  For inline widgets that are displayed inline (as opposed to
  `inline-block`) and introduce line breaks (through `<br>` tags
  or textual newlines), this must indicate the amount of line
  breaks they introduce. Defaults to 0.
  */
  get lineBreaks() {
    return 0;
  }
  /**
  Can be used to configure which kinds of events inside the widget
  should be ignored by the editor. The default is to ignore all
  events.
  */
  ignoreEvent(t) {
    return !0;
  }
  /**
  Override the way screen coordinates for positions at/in the
  widget are found. `pos` will be the offset into the widget, and
  `side` the side of the position that is being queried—less than
  zero for before, greater than zero for after, and zero for
  directly at that position.
  */
  coordsAt(t, e, i) {
    return null;
  }
  /**
  @internal
  */
  get isHidden() {
    return !1;
  }
  /**
  @internal
  */
  get editable() {
    return !1;
  }
  /**
  This is called when the an instance of the widget is removed
  from the editor view.
  */
  destroy(t) {
  }
}
var we = /* @__PURE__ */ (function(l) {
  return l[l.Text = 0] = "Text", l[l.WidgetBefore = 1] = "WidgetBefore", l[l.WidgetAfter = 2] = "WidgetAfter", l[l.WidgetRange = 3] = "WidgetRange", l;
})(we || (we = {}));
class ft extends In {
  constructor(t, e, i, s) {
    super(), this.startSide = t, this.endSide = e, this.widget = i, this.spec = s;
  }
  /**
  @internal
  */
  get heightRelevant() {
    return !1;
  }
  /**
  Create a mark decoration, which influences the styling of the
  content in its range. Nested mark decorations will cause nested
  DOM elements to be created. Nesting order is determined by
  precedence of the [facet](https://codemirror.net/6/docs/ref/#view.EditorView^decorations), with
  the higher-precedence decorations creating the inner DOM nodes.
  Such elements are split on line boundaries and on the boundaries
  of lower-precedence decorations.
  */
  static mark(t) {
    return new Aa(t);
  }
  /**
  Create a widget decoration, which displays a DOM element at the
  given position.
  */
  static widget(t) {
    let e = Math.max(-1e4, Math.min(1e4, t.side || 0)), i = !!t.block;
    return e += i && !t.inlineOrder ? e > 0 ? 3e8 : -4e8 : e > 0 ? 1e8 : -1e8, new Bl(t, e, e, i, t.widget || null, !1);
  }
  /**
  Create a replace decoration which replaces the given range with
  a widget, or simply hides it.
  */
  static replace(t) {
    let e = !!t.block, i, s;
    if (t.isBlockGap)
      i = -5e8, s = 4e8;
    else {
      let { start: a, end: u } = wv(t, e);
      i = (a ? e ? -3e8 : -1 : 5e8) - 1, s = (u ? e ? 2e8 : 1 : -6e8) + 1;
    }
    return new Bl(t, i, s, e, t.widget || null, !0);
  }
  /**
  Create a line decoration, which can add DOM attributes to the
  line starting at the given position.
  */
  static line(t) {
    return new Ca(t);
  }
  /**
  Build a [`DecorationSet`](https://codemirror.net/6/docs/ref/#view.DecorationSet) from the given
  decorated range or ranges. If the ranges aren't already sorted,
  pass `true` for `sort` to make the library sort them for you.
  */
  static set(t, e = !1) {
    return Mt.of(t, e);
  }
  /**
  @internal
  */
  hasHeight() {
    return this.widget ? this.widget.estimatedHeight > -1 : !1;
  }
}
ft.none = Mt.empty;
class Aa extends ft {
  constructor(t) {
    let { start: e, end: i } = wv(t);
    super(e ? -1 : 5e8, i ? 1 : -6e8, null, t), this.tagName = t.tagName || "span", this.attrs = t.class && t.attributes ? wm(t.attributes, { class: t.class }) : t.class ? { class: t.class } : t.attributes || Eu;
  }
  eq(t) {
    return this == t || t instanceof Aa && this.tagName == t.tagName && Am(this.attrs, t.attrs);
  }
  range(t, e = t) {
    if (t >= e)
      throw new RangeError("Mark decorations may not be empty");
    return super.range(t, e);
  }
}
Aa.prototype.point = !1;
class Ca extends ft {
  constructor(t) {
    super(-2e8, -2e8, null, t);
  }
  eq(t) {
    return t instanceof Ca && this.spec.class == t.spec.class && Am(this.spec.attributes, t.spec.attributes);
  }
  range(t, e = t) {
    if (e != t)
      throw new RangeError("Line decoration ranges must be zero-length");
    return super.range(t, e);
  }
}
Ca.prototype.mapMode = Ne.TrackBefore;
Ca.prototype.point = !0;
class Bl extends ft {
  constructor(t, e, i, s, a, u) {
    super(e, i, a, t), this.block = s, this.isReplace = u, this.mapMode = s ? e <= 0 ? Ne.TrackBefore : Ne.TrackAfter : Ne.TrackDel;
  }
  // Only relevant when this.block == true
  get type() {
    return this.startSide != this.endSide ? we.WidgetRange : this.startSide <= 0 ? we.WidgetBefore : we.WidgetAfter;
  }
  get heightRelevant() {
    return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0);
  }
  eq(t) {
    return t instanceof Bl && rC(this.widget, t.widget) && this.block == t.block && this.startSide == t.startSide && this.endSide == t.endSide;
  }
  range(t, e = t) {
    if (this.isReplace && (t > e || t == e && this.startSide > 0 && this.endSide <= 0))
      throw new RangeError("Invalid range for replacement decoration");
    if (!this.isReplace && e != t)
      throw new RangeError("Widget decorations can only have zero-length ranges");
    return super.range(t, e);
  }
}
Bl.prototype.point = !0;
function wv(l, t = !1) {
  let { inclusiveStart: e, inclusiveEnd: i } = l;
  return e == null && (e = l.inclusive), i == null && (i = l.inclusive), { start: e ?? t, end: i ?? t };
}
function rC(l, t) {
  return l == t || !!(l && t && l.compare(t));
}
function Es(l, t, e, i = 0) {
  let s = e.length - 1;
  s >= 0 && e[s] + i >= l ? e[s] = Math.max(e[s], t) : e.push(l, t);
}
class ua extends In {
  constructor(t, e) {
    super(), this.tagName = t, this.attributes = e;
  }
  eq(t) {
    return t == this || t instanceof ua && this.tagName == t.tagName && Am(this.attributes, t.attributes);
  }
  /**
  Create a block wrapper object with the given tag name and
  attributes.
  */
  static create(t) {
    return new ua(t.tagName, t.attributes || Eu);
  }
  /**
  Create a range set from the given block wrapper ranges.
  */
  static set(t, e = !1) {
    return Mt.of(t, e);
  }
}
ua.prototype.startSide = ua.prototype.endSide = -1;
function ca(l) {
  let t;
  return l.nodeType == 11 ? t = l.getSelection ? l : l.ownerDocument : t = l, t.getSelection();
}
function qd(l, t) {
  return t ? l == t || l.contains(t.nodeType != 1 ? t.parentNode : t) : !1;
}
function Jr(l, t) {
  if (!t.anchorNode)
    return !1;
  try {
    return qd(l, t.anchorNode);
  } catch {
    return !1;
  }
}
function ta(l) {
  return l.nodeType == 3 ? ha(l, 0, l.nodeValue.length).getClientRects() : l.nodeType == 1 ? l.getClientRects() : [];
}
function ea(l, t, e, i) {
  return e ? v1(l, t, e, i, -1) || v1(l, t, e, i, 1) : !1;
}
function $n(l) {
  for (var t = 0; ; t++)
    if (l = l.previousSibling, !l)
      return t;
}
function Du(l) {
  return l.nodeType == 1 && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(l.nodeName);
}
function v1(l, t, e, i, s) {
  for (; ; ) {
    if (l == e && t == i)
      return !0;
    if (t == (s < 0 ? 0 : gn(l))) {
      if (l.nodeName == "DIV")
        return !1;
      let a = l.parentNode;
      if (!a || a.nodeType != 1)
        return !1;
      t = $n(l) + (s < 0 ? 0 : 1), l = a;
    } else if (l.nodeType == 1) {
      if (l = l.childNodes[t + (s < 0 ? -1 : 0)], l.nodeType == 1 && l.contentEditable == "false")
        return !1;
      t = s < 0 ? gn(l) : 0;
    } else
      return !1;
  }
}
function gn(l) {
  return l.nodeType == 3 ? l.nodeValue.length : l.childNodes.length;
}
function fa(l, t) {
  let e = t ? l.left : l.right;
  return { left: e, right: e, top: l.top, bottom: l.bottom };
}
function aC(l) {
  let t = l.visualViewport;
  return t ? {
    left: 0,
    right: t.width,
    top: 0,
    bottom: t.height
  } : {
    left: 0,
    right: l.innerWidth,
    top: 0,
    bottom: l.innerHeight
  };
}
function Av(l, t) {
  let e = t.width / l.offsetWidth, i = t.height / l.offsetHeight;
  return (e > 0.995 && e < 1.005 || !isFinite(e) || Math.abs(t.width - l.offsetWidth) < 1) && (e = 1), (i > 0.995 && i < 1.005 || !isFinite(i) || Math.abs(t.height - l.offsetHeight) < 1) && (i = 1), { scaleX: e, scaleY: i };
}
function oC(l, t, e, i, s, a, u, c) {
  let h = l.ownerDocument, d = h.defaultView || window;
  for (let p = l, y = !1; p && !y; )
    if (p.nodeType == 1) {
      let b, S = p == h.body, w = 1, A = 1;
      if (S)
        b = aC(d);
      else {
        if (/^(fixed|sticky)$/.test(getComputedStyle(p).position) && (y = !0), p.scrollHeight <= p.clientHeight && p.scrollWidth <= p.clientWidth) {
          p = p.assignedSlot || p.parentNode;
          continue;
        }
        let U = p.getBoundingClientRect();
        ({ scaleX: w, scaleY: A } = Av(p, U)), b = {
          left: U.left,
          right: U.left + p.clientWidth * w,
          top: U.top,
          bottom: U.top + p.clientHeight * A
        };
      }
      let k = 0, O = 0;
      if (s == "nearest")
        t.top < b.top + u ? (O = t.top - (b.top + u), e > 0 && t.bottom > b.bottom + O && (O = t.bottom - b.bottom + u)) : t.bottom > b.bottom - u && (O = t.bottom - b.bottom + u, e < 0 && t.top - O < b.top && (O = t.top - (b.top + u)));
      else {
        let U = t.bottom - t.top, V = b.bottom - b.top;
        O = (s == "center" && U <= V ? t.top + U / 2 - V / 2 : s == "start" || s == "center" && e < 0 ? t.top - u : t.bottom - V + u) - b.top;
      }
      if (i == "nearest" ? t.left < b.left + a ? (k = t.left - (b.left + a), e > 0 && t.right > b.right + k && (k = t.right - b.right + a)) : t.right > b.right - a && (k = t.right - b.right + a, e < 0 && t.left < b.left + k && (k = t.left - (b.left + a))) : k = (i == "center" ? t.left + (t.right - t.left) / 2 - (b.right - b.left) / 2 : i == "start" == c ? t.left - a : t.right - (b.right - b.left) + a) - b.left, k || O)
        if (S)
          d.scrollBy(k, O);
        else {
          let U = 0, V = 0;
          if (O) {
            let Z = p.scrollTop;
            p.scrollTop += O / A, V = (p.scrollTop - Z) * A;
          }
          if (k) {
            let Z = p.scrollLeft;
            p.scrollLeft += k / w, U = (p.scrollLeft - Z) * w;
          }
          t = {
            left: t.left - U,
            top: t.top - V,
            right: t.right - U,
            bottom: t.bottom - V
          }, U && Math.abs(U - k) < 1 && (i = "nearest"), V && Math.abs(V - O) < 1 && (s = "nearest");
        }
      if (S)
        break;
      (t.top < b.top || t.bottom > b.bottom || t.left < b.left || t.right > b.right) && (t = {
        left: Math.max(t.left, b.left),
        right: Math.min(t.right, b.right),
        top: Math.max(t.top, b.top),
        bottom: Math.min(t.bottom, b.bottom)
      }), p = p.assignedSlot || p.parentNode;
    } else if (p.nodeType == 11)
      p = p.host;
    else
      break;
}
function Cv(l, t = !0) {
  let e = l.ownerDocument, i = null, s = null;
  for (let a = l.parentNode; a && !(a == e.body || (!t || i) && s); )
    if (a.nodeType == 1)
      !s && a.scrollHeight > a.clientHeight && (s = a), t && !i && a.scrollWidth > a.clientWidth && (i = a), a = a.assignedSlot || a.parentNode;
    else if (a.nodeType == 11)
      a = a.host;
    else
      break;
  return { x: i, y: s };
}
class uC {
  constructor() {
    this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0;
  }
  eq(t) {
    return this.anchorNode == t.anchorNode && this.anchorOffset == t.anchorOffset && this.focusNode == t.focusNode && this.focusOffset == t.focusOffset;
  }
  setRange(t) {
    let { anchorNode: e, focusNode: i } = t;
    this.set(e, Math.min(t.anchorOffset, e ? gn(e) : 0), i, Math.min(t.focusOffset, i ? gn(i) : 0));
  }
  set(t, e, i, s) {
    this.anchorNode = t, this.anchorOffset = e, this.focusNode = i, this.focusOffset = s;
  }
}
let Al = null;
it.safari && it.safari_version >= 26 && (Al = !1);
function kv(l) {
  if (l.setActive)
    return l.setActive();
  if (Al)
    return l.focus(Al);
  let t = [];
  for (let e = l; e && (t.push(e, e.scrollTop, e.scrollLeft), e != e.ownerDocument); e = e.parentNode)
    ;
  if (l.focus(Al == null ? {
    get preventScroll() {
      return Al = { preventScroll: !0 }, !0;
    }
  } : void 0), !Al) {
    Al = !1;
    for (let e = 0; e < t.length; ) {
      let i = t[e++], s = t[e++], a = t[e++];
      i.scrollTop != s && (i.scrollTop = s), i.scrollLeft != a && (i.scrollLeft = a);
    }
  }
}
let S1;
function ha(l, t, e = t) {
  let i = S1 || (S1 = document.createRange());
  return i.setEnd(l, e), i.setStart(l, t), i;
}
function Ds(l, t, e, i) {
  let s = { key: t, code: t, keyCode: e, which: e, cancelable: !0 };
  i && ({ altKey: s.altKey, ctrlKey: s.ctrlKey, shiftKey: s.shiftKey, metaKey: s.metaKey } = i);
  let a = new KeyboardEvent("keydown", s);
  a.synthetic = !0, l.dispatchEvent(a);
  let u = new KeyboardEvent("keyup", s);
  return u.synthetic = !0, l.dispatchEvent(u), a.defaultPrevented || u.defaultPrevented;
}
function cC(l) {
  for (; l; ) {
    if (l && (l.nodeType == 9 || l.nodeType == 11 && l.host))
      return l;
    l = l.assignedSlot || l.parentNode;
  }
  return null;
}
function fC(l, t) {
  let e = t.focusNode, i = t.focusOffset;
  if (!e || t.anchorNode != e || t.anchorOffset != i)
    return !1;
  for (i = Math.min(i, gn(e)); ; )
    if (i) {
      if (e.nodeType != 1)
        return !1;
      let s = e.childNodes[i - 1];
      s.contentEditable == "false" ? i-- : (e = s, i = gn(e));
    } else {
      if (e == l)
        return !0;
      i = $n(e), e = e.parentNode;
    }
}
function Mv(l) {
  return l instanceof Window ? l.pageYOffset > Math.max(0, l.document.documentElement.scrollHeight - l.innerHeight - 4) : l.scrollTop > Math.max(1, l.scrollHeight - l.clientHeight - 4);
}
function Tv(l, t) {
  for (let e = l, i = t; ; ) {
    if (e.nodeType == 3 && i > 0)
      return { node: e, offset: i };
    if (e.nodeType == 1 && i > 0) {
      if (e.contentEditable == "false")
        return null;
      e = e.childNodes[i - 1], i = gn(e);
    } else if (e.parentNode && !Du(e))
      i = $n(e), e = e.parentNode;
    else
      return null;
  }
}
function Ev(l, t) {
  for (let e = l, i = t; ; ) {
    if (e.nodeType == 3 && i < e.nodeValue.length)
      return { node: e, offset: i };
    if (e.nodeType == 1 && i < e.childNodes.length) {
      if (e.contentEditable == "false")
        return null;
      e = e.childNodes[i], i = 0;
    } else if (e.parentNode && !Du(e))
      i = $n(e) + 1, e = e.parentNode;
    else
      return null;
  }
}
class ki {
  constructor(t, e, i = !0) {
    this.node = t, this.offset = e, this.precise = i;
  }
  static before(t, e) {
    return new ki(t.parentNode, $n(t), e);
  }
  static after(t, e) {
    return new ki(t.parentNode, $n(t) + 1, e);
  }
}
var Yt = /* @__PURE__ */ (function(l) {
  return l[l.LTR = 0] = "LTR", l[l.RTL = 1] = "RTL", l;
})(Yt || (Yt = {}));
const Nl = Yt.LTR, Cm = Yt.RTL;
function Dv(l) {
  let t = [];
  for (let e = 0; e < l.length; e++)
    t.push(1 << +l[e]);
  return t;
}
const hC = /* @__PURE__ */ Dv("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"), dC = /* @__PURE__ */ Dv("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"), jd = /* @__PURE__ */ Object.create(null), zi = [];
for (let l of ["()", "[]", "{}"]) {
  let t = /* @__PURE__ */ l.charCodeAt(0), e = /* @__PURE__ */ l.charCodeAt(1);
  jd[t] = e, jd[e] = -t;
}
function Ov(l) {
  return l <= 247 ? hC[l] : 1424 <= l && l <= 1524 ? 2 : 1536 <= l && l <= 1785 ? dC[l - 1536] : 1774 <= l && l <= 2220 ? 4 : 8192 <= l && l <= 8204 ? 256 : 64336 <= l && l <= 65023 ? 4 : 1;
}
const mC = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
class Yi {
  /**
  The direction of this span.
  */
  get dir() {
    return this.level % 2 ? Cm : Nl;
  }
  /**
  @internal
  */
  constructor(t, e, i) {
    this.from = t, this.to = e, this.level = i;
  }
  /**
  @internal
  */
  side(t, e) {
    return this.dir == e == t ? this.to : this.from;
  }
  /**
  @internal
  */
  forward(t, e) {
    return t == (this.dir == e);
  }
  /**
  @internal
  */
  static find(t, e, i, s) {
    let a = -1;
    for (let u = 0; u < t.length; u++) {
      let c = t[u];
      if (c.from <= e && c.to >= e) {
        if (c.level == i)
          return u;
        (a < 0 || (s != 0 ? s < 0 ? c.from < e : c.to > e : t[a].level > c.level)) && (a = u);
      }
    }
    if (a < 0)
      throw new RangeError("Index out of range");
    return a;
  }
}
function Rv(l, t) {
  if (l.length != t.length)
    return !1;
  for (let e = 0; e < l.length; e++) {
    let i = l[e], s = t[e];
    if (i.from != s.from || i.to != s.to || i.direction != s.direction || !Rv(i.inner, s.inner))
      return !1;
  }
  return !0;
}
const jt = [];
function pC(l, t, e, i, s) {
  for (let a = 0; a <= i.length; a++) {
    let u = a ? i[a - 1].to : t, c = a < i.length ? i[a].from : e, h = a ? 256 : s;
    for (let d = u, p = h, y = h; d < c; d++) {
      let b = Ov(l.charCodeAt(d));
      b == 512 ? b = p : b == 8 && y == 4 && (b = 16), jt[d] = b == 4 ? 2 : b, b & 7 && (y = b), p = b;
    }
    for (let d = u, p = h, y = h; d < c; d++) {
      let b = jt[d];
      if (b == 128)
        d < c - 1 && p == jt[d + 1] && p & 24 ? b = jt[d] = p : jt[d] = 256;
      else if (b == 64) {
        let S = d + 1;
        for (; S < c && jt[S] == 64; )
          S++;
        let w = d && p == 8 || S < e && jt[S] == 8 ? y == 1 ? 1 : 8 : 256;
        for (let A = d; A < S; A++)
          jt[A] = w;
        d = S - 1;
      } else b == 8 && y == 1 && (jt[d] = 1);
      p = b, b & 7 && (y = b);
    }
  }
}
function gC(l, t, e, i, s) {
  let a = s == 1 ? 2 : 1;
  for (let u = 0, c = 0, h = 0; u <= i.length; u++) {
    let d = u ? i[u - 1].to : t, p = u < i.length ? i[u].from : e;
    for (let y = d, b, S, w; y < p; y++)
      if (S = jd[b = l.charCodeAt(y)])
        if (S < 0) {
          for (let A = c - 3; A >= 0; A -= 3)
            if (zi[A + 1] == -S) {
              let k = zi[A + 2], O = k & 2 ? s : k & 4 ? k & 1 ? a : s : 0;
              O && (jt[y] = jt[zi[A]] = O), c = A;
              break;
            }
        } else {
          if (zi.length == 189)
            break;
          zi[c++] = y, zi[c++] = b, zi[c++] = h;
        }
      else if ((w = jt[y]) == 2 || w == 1) {
        let A = w == s;
        h = A ? 0 : 1;
        for (let k = c - 3; k >= 0; k -= 3) {
          let O = zi[k + 2];
          if (O & 2)
            break;
          if (A)
            zi[k + 2] |= 2;
          else {
            if (O & 4)
              break;
            zi[k + 2] |= 4;
          }
        }
      }
  }
}
function yC(l, t, e, i) {
  for (let s = 0, a = i; s <= e.length; s++) {
    let u = s ? e[s - 1].to : l, c = s < e.length ? e[s].from : t;
    for (let h = u; h < c; ) {
      let d = jt[h];
      if (d == 256) {
        let p = h + 1;
        for (; ; )
          if (p == c) {
            if (s == e.length)
              break;
            p = e[s++].to, c = s < e.length ? e[s].from : t;
          } else if (jt[p] == 256)
            p++;
          else
            break;
        let y = a == 1, b = (p < t ? jt[p] : i) == 1, S = y == b ? y ? 1 : 2 : i;
        for (let w = p, A = s, k = A ? e[A - 1].to : l; w > h; )
          w == k && (w = e[--A].from, k = A ? e[A - 1].to : l), jt[--w] = S;
        h = p;
      } else
        a = d, h++;
    }
  }
}
function Yd(l, t, e, i, s, a, u) {
  let c = i % 2 ? 2 : 1;
  if (i % 2 == s % 2)
    for (let h = t, d = 0; h < e; ) {
      let p = !0, y = !1;
      if (d == a.length || h < a[d].from) {
        let A = jt[h];
        A != c && (p = !1, y = A == 16);
      }
      let b = !p && c == 1 ? [] : null, S = p ? i : i + 1, w = h;
      t: for (; ; )
        if (d < a.length && w == a[d].from) {
          if (y)
            break t;
          let A = a[d];
          if (!p)
            for (let k = A.to, O = d + 1; ; ) {
              if (k == e)
                break t;
              if (O < a.length && a[O].from == k)
                k = a[O++].to;
              else {
                if (jt[k] == c)
                  break t;
                break;
              }
            }
          if (d++, b)
            b.push(A);
          else {
            A.from > h && u.push(new Yi(h, A.from, S));
            let k = A.direction == Nl != !(S % 2);
            Gd(l, k ? i + 1 : i, s, A.inner, A.from, A.to, u), h = A.to;
          }
          w = A.to;
        } else {
          if (w == e || (p ? jt[w] != c : jt[w] == c))
            break;
          w++;
        }
      b ? Yd(l, h, w, i + 1, s, b, u) : h < w && u.push(new Yi(h, w, S)), h = w;
    }
  else
    for (let h = e, d = a.length; h > t; ) {
      let p = !0, y = !1;
      if (!d || h > a[d - 1].to) {
        let A = jt[h - 1];
        A != c && (p = !1, y = A == 16);
      }
      let b = !p && c == 1 ? [] : null, S = p ? i : i + 1, w = h;
      t: for (; ; )
        if (d && w == a[d - 1].to) {
          if (y)
            break t;
          let A = a[--d];
          if (!p)
            for (let k = A.from, O = d; ; ) {
              if (k == t)
                break t;
              if (O && a[O - 1].to == k)
                k = a[--O].from;
              else {
                if (jt[k - 1] == c)
                  break t;
                break;
              }
            }
          if (b)
            b.push(A);
          else {
            A.to < h && u.push(new Yi(A.to, h, S));
            let k = A.direction == Nl != !(S % 2);
            Gd(l, k ? i + 1 : i, s, A.inner, A.from, A.to, u), h = A.from;
          }
          w = A.from;
        } else {
          if (w == t || (p ? jt[w - 1] != c : jt[w - 1] == c))
            break;
          w--;
        }
      b ? Yd(l, w, h, i + 1, s, b, u) : w < h && u.push(new Yi(w, h, S)), h = w;
    }
}
function Gd(l, t, e, i, s, a, u) {
  let c = t % 2 ? 2 : 1;
  pC(l, s, a, i, c), gC(l, s, a, i, c), yC(s, a, i, c), Yd(l, s, a, t, e, i, u);
}
function bC(l, t, e) {
  if (!l)
    return [new Yi(0, 0, t == Cm ? 1 : 0)];
  if (t == Nl && !e.length && !mC.test(l))
    return Bv(l.length);
  if (e.length)
    for (; l.length > jt.length; )
      jt[jt.length] = 256;
  let i = [], s = t == Nl ? 0 : 1;
  return Gd(l, s, s, e, 0, l.length, i), i;
}
function Bv(l) {
  return [new Yi(0, l, 0)];
}
let Nv = "";
function vC(l, t, e, i, s) {
  var a;
  let u = i.head - l.from, c = Yi.find(t, u, (a = i.bidiLevel) !== null && a !== void 0 ? a : -1, i.assoc), h = t[c], d = h.side(s, e);
  if (u == d) {
    let b = c += s ? 1 : -1;
    if (b < 0 || b >= t.length)
      return null;
    h = t[c = b], u = h.side(!s, e), d = h.side(s, e);
  }
  let p = pe(l.text, u, h.forward(s, e));
  (p < h.from || p > h.to) && (p = d), Nv = l.text.slice(Math.min(u, p), Math.max(u, p));
  let y = c == (s ? t.length - 1 : 0) ? null : t[c + (s ? 1 : -1)];
  return y && p == d && y.level + (s ? 0 : 1) < h.level ? G.cursor(y.side(!s, e) + l.from, y.forward(s, e) ? 1 : -1, y.level) : G.cursor(p + l.from, h.forward(s, e) ? -1 : 1, h.level);
}
function SC(l, t, e) {
  for (let i = t; i < e; i++) {
    let s = Ov(l.charCodeAt(i));
    if (s == 1)
      return Nl;
    if (s == 2 || s == 4)
      return Cm;
  }
  return Nl;
}
const Lv = /* @__PURE__ */ nt.define(), zv = /* @__PURE__ */ nt.define(), Hv = /* @__PURE__ */ nt.define(), _v = /* @__PURE__ */ nt.define(), Xd = /* @__PURE__ */ nt.define(), Uv = /* @__PURE__ */ nt.define(), Vv = /* @__PURE__ */ nt.define(), km = /* @__PURE__ */ nt.define(), Mm = /* @__PURE__ */ nt.define(), qv = /* @__PURE__ */ nt.define({
  combine: (l) => l.some((t) => t)
}), jv = /* @__PURE__ */ nt.define({
  combine: (l) => l.some((t) => t)
}), Yv = /* @__PURE__ */ nt.define();
class Os {
  constructor(t, e, i, s, a, u = !1) {
    this.range = t, this.y = e, this.x = i, this.yMargin = s, this.xMargin = a, this.isSnapshot = u;
  }
  map(t) {
    return t.empty ? this : new Os(this.range.map(t), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot);
  }
  clip(t) {
    return this.range.to <= t.doc.length ? this : new Os(G.cursor(t.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot);
  }
}
const Po = /* @__PURE__ */ vt.define({ map: (l, t) => l.map(t) }), Gv = /* @__PURE__ */ vt.define();
function Ge(l, t, e) {
  let i = l.facet(_v);
  i.length ? i[0](t) : window.onerror && window.onerror(String(t), e, void 0, void 0, t) || (e ? console.error(e + ":", t) : console.error(t));
}
const dn = /* @__PURE__ */ nt.define({ combine: (l) => l.length ? l[0] : !0 });
let xC = 0;
const Cs = /* @__PURE__ */ nt.define({
  combine(l) {
    return l.filter((t, e) => {
      for (let i = 0; i < e; i++)
        if (l[i].plugin == t.plugin)
          return !1;
      return !0;
    });
  }
});
class Pt {
  constructor(t, e, i, s, a) {
    this.id = t, this.create = e, this.domEventHandlers = i, this.domEventObservers = s, this.baseExtensions = a(this), this.extension = this.baseExtensions.concat(Cs.of({ plugin: this, arg: void 0 }));
  }
  /**
  Create an extension for this plugin with the given argument.
  */
  of(t) {
    return this.baseExtensions.concat(Cs.of({ plugin: this, arg: t }));
  }
  /**
  Define a plugin from a constructor function that creates the
  plugin's value, given an editor view.
  */
  static define(t, e) {
    const { eventHandlers: i, eventObservers: s, provide: a, decorations: u } = e || {};
    return new Pt(xC++, t, i, s, (c) => {
      let h = [];
      return u && h.push(ic.of((d) => {
        let p = d.plugin(c);
        return p ? u(p) : ft.none;
      })), a && h.push(a(c)), h;
    });
  }
  /**
  Create a plugin for a class whose constructor takes a single
  editor view as argument.
  */
  static fromClass(t, e) {
    return Pt.define((i, s) => new t(i, s), e);
  }
}
class Xh {
  constructor(t) {
    this.spec = t, this.mustUpdate = null, this.value = null;
  }
  get plugin() {
    return this.spec && this.spec.plugin;
  }
  update(t) {
    if (this.value) {
      if (this.mustUpdate) {
        let e = this.mustUpdate;
        if (this.mustUpdate = null, this.value.update)
          try {
            this.value.update(e);
          } catch (i) {
            if (Ge(e.state, i, "CodeMirror plugin crashed"), this.value.destroy)
              try {
                this.value.destroy();
              } catch {
              }
            this.deactivate();
          }
      }
    } else if (this.spec)
      try {
        this.value = this.spec.plugin.create(t, this.spec.arg);
      } catch (e) {
        Ge(t.state, e, "CodeMirror plugin crashed"), this.deactivate();
      }
    return this;
  }
  destroy(t) {
    var e;
    if (!((e = this.value) === null || e === void 0) && e.destroy)
      try {
        this.value.destroy();
      } catch (i) {
        Ge(t.state, i, "CodeMirror plugin crashed");
      }
  }
  deactivate() {
    this.spec = this.value = null;
  }
}
const Xv = /* @__PURE__ */ nt.define(), Tm = /* @__PURE__ */ nt.define(), ic = /* @__PURE__ */ nt.define(), Wv = /* @__PURE__ */ nt.define(), Em = /* @__PURE__ */ nt.define(), ka = /* @__PURE__ */ nt.define(), Kv = /* @__PURE__ */ nt.define();
function x1(l, t) {
  let e = l.state.facet(Kv);
  if (!e.length)
    return e;
  let i = e.map((a) => a instanceof Function ? a(l) : a), s = [];
  return Mt.spans(i, t.from, t.to, {
    point() {
    },
    span(a, u, c, h) {
      let d = a - t.from, p = u - t.from, y = s;
      for (let b = c.length - 1; b >= 0; b--, h--) {
        let S = c[b].spec.bidiIsolate, w;
        if (S == null && (S = SC(t.text, d, p)), h > 0 && y.length && (w = y[y.length - 1]).to == d && w.direction == S)
          w.to = p, y = w.inner;
        else {
          let A = { from: d, to: p, direction: S, inner: [] };
          y.push(A), y = A.inner;
        }
      }
    }
  }), s;
}
const Qv = /* @__PURE__ */ nt.define();
function Dm(l) {
  let t = 0, e = 0, i = 0, s = 0;
  for (let a of l.state.facet(Qv)) {
    let u = a(l);
    u && (u.left != null && (t = Math.max(t, u.left)), u.right != null && (e = Math.max(e, u.right)), u.top != null && (i = Math.max(i, u.top)), u.bottom != null && (s = Math.max(s, u.bottom)));
  }
  return { left: t, right: e, top: i, bottom: s };
}
const Qr = /* @__PURE__ */ nt.define();
class pi {
  constructor(t, e, i, s) {
    this.fromA = t, this.toA = e, this.fromB = i, this.toB = s;
  }
  join(t) {
    return new pi(Math.min(this.fromA, t.fromA), Math.max(this.toA, t.toA), Math.min(this.fromB, t.fromB), Math.max(this.toB, t.toB));
  }
  addToSet(t) {
    let e = t.length, i = this;
    for (; e > 0; e--) {
      let s = t[e - 1];
      if (!(s.fromA > i.toA)) {
        if (s.toA < i.fromA)
          break;
        i = i.join(s), t.splice(e - 1, 1);
      }
    }
    return t.splice(e, 0, i), t;
  }
  // Extend a set to cover all the content in `ranges`, which is a
  // flat array with each pair of numbers representing fromB/toB
  // positions. These pairs are generated in unchanged ranges, so the
  // offset between doc A and doc B is the same for their start and
  // end points.
  static extendWithRanges(t, e) {
    if (e.length == 0)
      return t;
    let i = [];
    for (let s = 0, a = 0, u = 0; ; ) {
      let c = s < t.length ? t[s].fromB : 1e9, h = a < e.length ? e[a] : 1e9, d = Math.min(c, h);
      if (d == 1e9)
        break;
      let p = d + u, y = d, b = p;
      for (; ; )
        if (a < e.length && e[a] <= y) {
          let S = e[a + 1];
          a += 2, y = Math.max(y, S);
          for (let w = s; w < t.length && t[w].fromB <= y; w++)
            u = t[w].toA - t[w].toB;
          b = Math.max(b, S + u);
        } else if (s < t.length && t[s].fromB <= y) {
          let S = t[s++];
          y = Math.max(y, S.toB), b = Math.max(b, S.toA), u = S.toA - S.toB;
        } else
          break;
      i.push(new pi(p, b, d, y));
    }
    return i;
  }
}
class Ou {
  constructor(t, e, i) {
    this.view = t, this.state = e, this.transactions = i, this.flags = 0, this.startState = t.state, this.changes = oe.empty(this.startState.doc.length);
    for (let a of i)
      this.changes = this.changes.compose(a.changes);
    let s = [];
    this.changes.iterChangedRanges((a, u, c, h) => s.push(new pi(a, u, c, h))), this.changedRanges = s;
  }
  /**
  @internal
  */
  static create(t, e, i) {
    return new Ou(t, e, i);
  }
  /**
  Tells you whether the [viewport](https://codemirror.net/6/docs/ref/#view.EditorView.viewport) or
  [visible ranges](https://codemirror.net/6/docs/ref/#view.EditorView.visibleRanges) changed in this
  update.
  */
  get viewportChanged() {
    return (this.flags & 4) > 0;
  }
  /**
  Returns true when
  [`viewportChanged`](https://codemirror.net/6/docs/ref/#view.ViewUpdate.viewportChanged) is true
  and the viewport change is not just the result of mapping it in
  response to document changes.
  */
  get viewportMoved() {
    return (this.flags & 8) > 0;
  }
  /**
  Indicates whether the height of a block element in the editor
  changed in this update.
  */
  get heightChanged() {
    return (this.flags & 2) > 0;
  }
  /**
  Returns true when the document was modified or the size of the
  editor, or elements within the editor, changed.
  */
  get geometryChanged() {
    return this.docChanged || (this.flags & 18) > 0;
  }
  /**
  True when this update indicates a focus change.
  */
  get focusChanged() {
    return (this.flags & 1) > 0;
  }
  /**
  Whether the document changed in this update.
  */
  get docChanged() {
    return !this.changes.empty;
  }
  /**
  Whether the selection was explicitly set in this update.
  */
  get selectionSet() {
    return this.transactions.some((t) => t.selection);
  }
  /**
  @internal
  */
  get empty() {
    return this.flags == 0 && this.transactions.length == 0;
  }
}
const wC = [];
class Jt {
  constructor(t, e, i = 0) {
    this.dom = t, this.length = e, this.flags = i, this.parent = null, t.cmTile = this;
  }
  get breakAfter() {
    return this.flags & 1;
  }
  get children() {
    return wC;
  }
  isWidget() {
    return !1;
  }
  get isHidden() {
    return !1;
  }
  isComposite() {
    return !1;
  }
  isLine() {
    return !1;
  }
  isText() {
    return !1;
  }
  isBlock() {
    return !1;
  }
  get domAttrs() {
    return null;
  }
  sync(t) {
    if (this.flags |= 2, this.flags & 4) {
      this.flags &= -5;
      let e = this.domAttrs;
      e && lC(this.dom, e);
    }
  }
  toString() {
    return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "");
  }
  destroy() {
    this.parent = null;
  }
  setDOM(t) {
    this.dom = t, t.cmTile = this;
  }
  get posAtStart() {
    return this.parent ? this.parent.posBefore(this) : 0;
  }
  get posAtEnd() {
    return this.posAtStart + this.length;
  }
  posBefore(t, e = this.posAtStart) {
    let i = e;
    for (let s of this.children) {
      if (s == t)
        return i;
      i += s.length + s.breakAfter;
    }
    throw new RangeError("Invalid child in posBefore");
  }
  posAfter(t) {
    return this.posBefore(t) + t.length;
  }
  covers(t) {
    return !0;
  }
  coordsIn(t, e) {
    return null;
  }
  domPosFor(t, e) {
    let i = $n(this.dom), s = this.length ? t > 0 : e > 0;
    return new ki(this.parent.dom, i + (s ? 1 : 0), t == 0 || t == this.length);
  }
  markDirty(t) {
    this.flags &= -3, t && (this.flags |= 4), this.parent && this.parent.flags & 2 && this.parent.markDirty(!1);
  }
  get overrideDOMText() {
    return null;
  }
  get root() {
    for (let t = this; t; t = t.parent)
      if (t instanceof lc)
        return t;
    return null;
  }
  static get(t) {
    return t.cmTile;
  }
}
class nc extends Jt {
  constructor(t) {
    super(t, 0), this._children = [];
  }
  isComposite() {
    return !0;
  }
  get children() {
    return this._children;
  }
  get lastChild() {
    return this.children.length ? this.children[this.children.length - 1] : null;
  }
  append(t) {
    this.children.push(t), t.parent = this;
  }
  sync(t) {
    if (this.flags & 2)
      return;
    super.sync(t);
    let e = this.dom, i = null, s, a = t?.node == e ? t : null, u = 0;
    for (let c of this.children) {
      if (c.sync(t), u += c.length + c.breakAfter, s = i ? i.nextSibling : e.firstChild, a && s != c.dom && (a.written = !0), c.dom.parentNode == e)
        for (; s && s != c.dom; )
          s = w1(s);
      else
        e.insertBefore(c.dom, s);
      i = c.dom;
    }
    for (s = i ? i.nextSibling : e.firstChild, a && s && (a.written = !0); s; )
      s = w1(s);
    this.length = u;
  }
}
function w1(l) {
  let t = l.nextSibling;
  return l.parentNode.removeChild(l), t;
}
class lc extends nc {
  constructor(t, e) {
    super(e), this.view = t;
  }
  owns(t) {
    for (; t; t = t.parent)
      if (t == this)
        return !0;
    return !1;
  }
  isBlock() {
    return !0;
  }
  nearest(t) {
    for (; ; ) {
      if (!t)
        return null;
      let e = Jt.get(t);
      if (e && this.owns(e))
        return e;
      t = t.parentNode;
    }
  }
  blockTiles(t) {
    for (let e = [], i = this, s = 0, a = 0; ; )
      if (s == i.children.length) {
        if (!e.length)
          return;
        i = i.parent, i.breakAfter && a++, s = e.pop();
      } else {
        let u = i.children[s++];
        if (u instanceof mn)
          e.push(s), i = u, s = 0;
        else {
          let c = a + u.length, h = t(u, a);
          if (h !== void 0)
            return h;
          a = c + u.breakAfter;
        }
      }
  }
  // Find the block at the given position. If side < -1, make sure to
  // stay before block widgets at that position, if side > 1, after
  // such widgets (used for selection drawing, which needs to be able
  // to get coordinates for positions that aren't valid cursor positions).
  resolveBlock(t, e) {
    let i, s = -1, a, u = -1;
    if (this.blockTiles((c, h) => {
      let d = h + c.length;
      if (t >= h && t <= d) {
        if (c.isWidget() && e >= -1 && e <= 1) {
          if (c.flags & 32)
            return !0;
          c.flags & 16 && (i = void 0);
        }
        (h < t || t == d && (e < -1 ? c.length : c.covers(1))) && (!i || !c.isWidget() && i.isWidget()) && (i = c, s = t - h), (d > t || t == h && (e > 1 ? c.length : c.covers(-1))) && (!a || !c.isWidget() && a.isWidget()) && (a = c, u = t - h);
      }
    }), !i && !a)
      throw new Error("No tile at position " + t);
    return i && e < 0 || !a ? { tile: i, offset: s } : { tile: a, offset: u };
  }
}
class mn extends nc {
  constructor(t, e) {
    super(t), this.wrapper = e;
  }
  isBlock() {
    return !0;
  }
  covers(t) {
    return this.children.length ? t < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1) : !1;
  }
  get domAttrs() {
    return this.wrapper.attributes;
  }
  static of(t, e) {
    let i = new mn(e || document.createElement(t.tagName), t);
    return e || (i.flags |= 4), i;
  }
}
class Ls extends nc {
  constructor(t, e) {
    super(t), this.attrs = e;
  }
  isLine() {
    return !0;
  }
  static start(t, e, i) {
    let s = new Ls(e || document.createElement("div"), t);
    return (!e || !i) && (s.flags |= 4), s;
  }
  get domAttrs() {
    return this.attrs;
  }
  // Find the tile associated with a given position in this line.
  resolveInline(t, e, i) {
    let s = null, a = -1, u = null, c = -1;
    function h(p, y) {
      for (let b = 0, S = 0; b < p.children.length && S <= y; b++) {
        let w = p.children[b], A = S + w.length;
        A >= y && (w.isComposite() ? h(w, y - S) : (!u || u.isHidden && (e > 0 || i && CC(u, w))) && (A > y || w.flags & 32) ? (u = w, c = y - S) : (S < y || w.flags & 16 && !w.isHidden) && (s = w, a = y - S)), S = A;
      }
    }
    h(this, t);
    let d = (e < 0 ? s : u) || s || u;
    return d ? { tile: d, offset: d == s ? a : c } : null;
  }
  coordsIn(t, e) {
    let i = this.resolveInline(t, e, !0);
    return i ? i.tile.coordsIn(Math.max(0, i.offset), e) : AC(this);
  }
  domIn(t, e) {
    let i = this.resolveInline(t, e);
    if (i) {
      let { tile: s, offset: a } = i;
      if (this.dom.contains(s.dom))
        return s.isText() ? new ki(s.dom, Math.min(s.dom.nodeValue.length, a)) : s.domPosFor(a, s.flags & 16 ? 1 : s.flags & 32 ? -1 : e);
      let u = i.tile.parent, c = !1;
      for (let h of u.children) {
        if (c)
          return new ki(h.dom, 0);
        h == i.tile && (c = !0);
      }
    }
    return new ki(this.dom, 0);
  }
}
function AC(l) {
  let t = l.dom.lastChild;
  if (!t)
    return l.dom.getBoundingClientRect();
  let e = ta(t);
  return e[e.length - 1] || null;
}
function CC(l, t) {
  let e = l.coordsIn(0, 1), i = t.coordsIn(0, 1);
  return e && i && i.top < e.bottom;
}
class Ye extends nc {
  constructor(t, e) {
    super(t), this.mark = e;
  }
  get domAttrs() {
    return this.mark.attrs;
  }
  static of(t, e) {
    let i = new Ye(e || document.createElement(t.tagName), t);
    return e || (i.flags |= 4), i;
  }
}
class Tl extends Jt {
  constructor(t, e) {
    super(t, e.length), this.text = e;
  }
  sync(t) {
    this.flags & 2 || (super.sync(t), this.dom.nodeValue != this.text && (t && t.node == this.dom && (t.written = !0), this.dom.nodeValue = this.text));
  }
  isText() {
    return !0;
  }
  toString() {
    return JSON.stringify(this.text);
  }
  coordsIn(t, e) {
    let i = this.dom.nodeValue.length;
    t > i && (t = i);
    let s = t, a = t, u = 0;
    t == 0 && e < 0 || t == i && e >= 0 ? it.chrome || it.gecko || (t ? (s--, u = 1) : a < i && (a++, u = -1)) : e < 0 ? s-- : a < i && a++;
    let c = ha(this.dom, s, a).getClientRects();
    if (!c.length)
      return null;
    let h = c[(u ? u < 0 : e >= 0) ? 0 : c.length - 1];
    return it.safari && !u && h.width == 0 && (h = Array.prototype.find.call(c, (d) => d.width) || h), u ? fa(h, u < 0) : h || null;
  }
  static of(t, e) {
    let i = new Tl(e || document.createTextNode(t), t);
    return e || (i.flags |= 2), i;
  }
}
class Ll extends Jt {
  constructor(t, e, i, s) {
    super(t, e, s), this.widget = i;
  }
  isWidget() {
    return !0;
  }
  get isHidden() {
    return this.widget.isHidden;
  }
  covers(t) {
    return this.flags & 48 ? !1 : (this.flags & (t < 0 ? 64 : 128)) > 0;
  }
  coordsIn(t, e) {
    return this.coordsInWidget(t, e, !1);
  }
  coordsInWidget(t, e, i) {
    let s = this.widget.coordsAt(this.dom, t, e);
    if (s)
      return s;
    if (i)
      return fa(this.dom.getBoundingClientRect(), this.length ? t == 0 : e <= 0);
    {
      let a = this.dom.getClientRects(), u = null;
      if (!a.length)
        return null;
      let c = this.flags & 16 ? !0 : this.flags & 32 ? !1 : t > 0;
      for (let h = c ? a.length - 1 : 0; u = a[h], !(t > 0 ? h == 0 : h == a.length - 1 || u.top < u.bottom); h += c ? -1 : 1)
        ;
      return fa(u, !c);
    }
  }
  get overrideDOMText() {
    if (!this.length)
      return Rt.empty;
    let { root: t } = this;
    if (!t)
      return Rt.empty;
    let e = this.posAtStart;
    return t.view.state.doc.slice(e, e + this.length);
  }
  destroy() {
    super.destroy(), this.widget.destroy(this.dom);
  }
  static of(t, e, i, s, a) {
    return a || (a = t.toDOM(e), t.editable || (a.contentEditable = "false")), new Ll(a, i, t, s);
  }
}
class Ru extends Jt {
  constructor(t) {
    let e = document.createElement("img");
    e.className = "cm-widgetBuffer", e.setAttribute("aria-hidden", "true"), super(e, 0, t);
  }
  get isHidden() {
    return !0;
  }
  get overrideDOMText() {
    return Rt.empty;
  }
  coordsIn(t) {
    return this.dom.getBoundingClientRect();
  }
}
class kC {
  constructor(t) {
    this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = t;
  }
  // Advance by the given distance. If side is -1, stop leaving or
  // entering tiles, or skipping zero-length tiles, once the distance
  // has been traversed. When side is 1, leave, enter, or skip
  // everything at the end position.
  advance(t, e, i) {
    let { tile: s, index: a, beforeBreak: u, parents: c } = this;
    for (; t || e > 0; )
      if (s.isComposite())
        if (u) {
          if (!t)
            break;
          i && i.break(), t--, u = !1;
        } else if (a == s.children.length) {
          if (!t && !c.length)
            break;
          i && i.leave(s), u = !!s.breakAfter, { tile: s, index: a } = c.pop(), a++;
        } else {
          let h = s.children[a], d = h.breakAfter;
          (e > 0 ? h.length <= t : h.length < t) && (!i || i.skip(h, 0, h.length) !== !1 || !h.isComposite) ? (u = !!d, a++, t -= h.length) : (c.push({ tile: s, index: a }), s = h, a = 0, i && h.isComposite() && i.enter(h));
        }
      else if (a == s.length)
        u = !!s.breakAfter, { tile: s, index: a } = c.pop(), a++;
      else if (t) {
        let h = Math.min(t, s.length - a);
        i && i.skip(s, a, a + h), t -= h, a += h;
      } else
        break;
    return this.tile = s, this.index = a, this.beforeBreak = u, this;
  }
  get root() {
    return this.parents.length ? this.parents[0].tile : this.tile;
  }
}
class MC {
  constructor(t, e, i, s) {
    this.from = t, this.to = e, this.wrapper = i, this.rank = s;
  }
}
class TC {
  constructor(t, e, i) {
    this.cache = t, this.root = e, this.blockWrappers = i, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0;
  }
  addText(t, e, i, s) {
    var a;
    this.flushBuffer();
    let u = this.ensureMarks(e, i), c = u.lastChild;
    if (c && c.isText() && !(c.flags & 8) && c.length + t.length < 512) {
      this.cache.reused.set(
        c,
        2
        /* Reused.DOM */
      );
      let h = u.children[u.children.length - 1] = new Tl(c.dom, c.text + t);
      h.parent = u;
    } else
      u.append(s || Tl.of(t, (a = this.cache.find(Tl)) === null || a === void 0 ? void 0 : a.dom));
    this.pos += t.length, this.afterWidget = null;
  }
  addComposition(t, e) {
    let i = this.curLine;
    i.dom != e.line.dom && (i.setDOM(this.cache.reused.has(e.line) ? Wh(e.line.dom) : e.line.dom), this.cache.reused.set(
      e.line,
      2
      /* Reused.DOM */
    ));
    let s = i;
    for (let c = e.marks.length - 1; c >= 0; c--) {
      let h = e.marks[c], d = s.lastChild;
      if (d instanceof Ye && d.mark.eq(h.mark))
        d.dom != h.dom && d.setDOM(Wh(h.dom)), s = d;
      else {
        if (this.cache.reused.get(h)) {
          let y = Jt.get(h.dom);
          y && y.setDOM(Wh(h.dom));
        }
        let p = Ye.of(h.mark, h.dom);
        s.append(p), s = p;
      }
      this.cache.reused.set(
        h,
        2
        /* Reused.DOM */
      );
    }
    let a = Jt.get(t.text);
    a && this.cache.reused.set(
      a,
      2
      /* Reused.DOM */
    );
    let u = new Tl(t.text, t.text.nodeValue);
    u.flags |= 8, s.append(u);
  }
  addInlineWidget(t, e, i) {
    let s = this.afterWidget && t.flags & 48 && (this.afterWidget.flags & 48) == (t.flags & 48);
    s || this.flushBuffer();
    let a = this.ensureMarks(e, i);
    !s && !(t.flags & 16) && a.append(this.getBuffer(1)), a.append(t), this.pos += t.length, this.afterWidget = t;
  }
  addMark(t, e, i) {
    this.flushBuffer(), this.ensureMarks(e, i).append(t), this.pos += t.length, this.afterWidget = null;
  }
  addBlockWidget(t) {
    this.getBlockPos().append(t), this.pos += t.length, this.lastBlock = t, this.endLine();
  }
  continueWidget(t) {
    let e = this.afterWidget || this.lastBlock;
    e.length += t, this.pos += t;
  }
  addLineStart(t, e) {
    var i;
    t || (t = Zv);
    let s = Ls.start(t, e || ((i = this.cache.find(Ls)) === null || i === void 0 ? void 0 : i.dom), !!e);
    this.getBlockPos().append(this.lastBlock = this.curLine = s);
  }
  addLine(t) {
    this.getBlockPos().append(t), this.pos += t.length, this.lastBlock = t, this.endLine();
  }
  addBreak() {
    this.lastBlock.flags |= 1, this.endLine(), this.pos++;
  }
  addLineStartIfNotCovered(t) {
    this.blockPosCovered() || this.addLineStart(t);
  }
  ensureLine(t) {
    this.curLine || this.addLineStart(t);
  }
  ensureMarks(t, e) {
    var i;
    let s = this.curLine;
    for (let a = t.length - 1; a >= 0; a--) {
      let u = t[a], c;
      if (e > 0 && (c = s.lastChild) && c instanceof Ye && c.mark.eq(u))
        s = c, e--;
      else {
        let h = Ye.of(u, (i = this.cache.find(Ye, (d) => d.mark.eq(u))) === null || i === void 0 ? void 0 : i.dom);
        s.append(h), s = h, e = 0;
      }
    }
    return s;
  }
  endLine() {
    if (this.curLine) {
      this.flushBuffer();
      let t = this.curLine.lastChild;
      (!t || !A1(this.curLine, !1) || t.dom.nodeName != "BR" && t.isWidget() && !(it.ios && A1(this.curLine, !0))) && this.curLine.append(this.cache.findWidget(
        Kh,
        0,
        32
        /* TileFlag.After */
      ) || new Ll(
        Kh.toDOM(),
        0,
        Kh,
        32
        /* TileFlag.After */
      )), this.curLine = this.afterWidget = null;
    }
  }
  updateBlockWrappers() {
    this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
    for (let t = this.wrappers.length - 1; t >= 0; t--)
      this.wrappers[t].to < this.pos && this.wrappers.splice(t, 1);
    for (let t = this.blockWrappers; t.value && t.from <= this.pos; t.next())
      if (t.to >= this.pos) {
        let e = new MC(t.from, t.to, t.value, t.rank), i = this.wrappers.length;
        for (; i > 0 && (this.wrappers[i - 1].rank - e.rank || this.wrappers[i - 1].to - e.to) < 0; )
          i--;
        this.wrappers.splice(i, 0, e);
      }
    this.wrapperPos = this.pos;
  }
  getBlockPos() {
    var t;
    this.updateBlockWrappers();
    let e = this.root;
    for (let i of this.wrappers) {
      let s = e.lastChild;
      if (i.from < this.pos && s instanceof mn && s.wrapper.eq(i.wrapper))
        e = s;
      else {
        let a = mn.of(i.wrapper, (t = this.cache.find(mn, (u) => u.wrapper.eq(i.wrapper))) === null || t === void 0 ? void 0 : t.dom);
        e.append(a), e = a;
      }
    }
    return e;
  }
  blockPosCovered() {
    let t = this.lastBlock;
    return t != null && !t.breakAfter && (!t.isWidget() || (t.flags & 160) > 0);
  }
  getBuffer(t) {
    let e = 2 | (t < 0 ? 16 : 32), i = this.cache.find(
      Ru,
      void 0,
      1
      /* Reused.Full */
    );
    return i && (i.flags = e), i || new Ru(e);
  }
  flushBuffer() {
    this.afterWidget && !(this.afterWidget.flags & 32) && (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null);
  }
}
class EC {
  constructor(t) {
    this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = t.iter();
  }
  skip(t) {
    this.textOff + t <= this.text.length ? this.textOff += t : (this.skipCount += t - (this.text.length - this.textOff), this.text = "", this.textOff = 0);
  }
  next(t) {
    if (this.textOff == this.text.length) {
      let { value: s, lineBreak: a, done: u } = this.cursor.next(this.skipCount);
      if (this.skipCount = 0, u)
        throw new Error("Ran out of text content when drawing inline views");
      this.text = s;
      let c = this.textOff = Math.min(t, s.length);
      return a ? null : s.slice(0, c);
    }
    let e = Math.min(this.text.length, this.textOff + t), i = this.text.slice(this.textOff, e);
    return this.textOff = e, i;
  }
}
const Bu = [Ll, Ls, Tl, Ye, Ru, mn, lc];
for (let l = 0; l < Bu.length; l++)
  Bu[l].bucket = l;
class DC {
  constructor(t) {
    this.view = t, this.buckets = Bu.map(() => []), this.index = Bu.map(() => 0), this.reused = /* @__PURE__ */ new Map();
  }
  // Put a tile in the cache.
  add(t) {
    let e = t.constructor.bucket, i = this.buckets[e];
    i.length < 6 ? i.push(t) : i[
      this.index[e] = (this.index[e] + 1) % 6
      /* C.Bucket */
    ] = t;
  }
  find(t, e, i = 2) {
    let s = t.bucket, a = this.buckets[s], u = this.index[s];
    for (let c = a.length - 1; c >= 0; c--) {
      let h = (c + u) % a.length, d = a[h];
      if ((!e || e(d)) && !this.reused.has(d))
        return a.splice(h, 1), h < u && this.index[s]--, this.reused.set(d, i), d;
    }
    return null;
  }
  findWidget(t, e, i) {
    let s = this.buckets[0];
    if (s.length)
      for (let a = 0, u = 0; ; a++) {
        if (a == s.length) {
          if (u)
            return null;
          u = 1, a = 0;
        }
        let c = s[a];
        if (!this.reused.has(c) && (u == 0 ? c.widget.compare(t) : c.widget.constructor == t.constructor && t.updateDOM(c.dom, this.view, c.widget)))
          return s.splice(a, 1), a < this.index[0] && this.index[0]--, c.widget == t && c.length == e && (c.flags & 497) == i ? (this.reused.set(
            c,
            1
            /* Reused.Full */
          ), c) : (this.reused.set(
            c,
            2
            /* Reused.DOM */
          ), new Ll(c.dom, e, t, c.flags & -498 | i));
      }
  }
  reuse(t) {
    return this.reused.set(
      t,
      1
      /* Reused.Full */
    ), t;
  }
  maybeReuse(t, e = 2) {
    if (!this.reused.has(t))
      return this.reused.set(t, e), t.dom;
  }
  clear() {
    for (let t = 0; t < this.buckets.length; t++)
      this.buckets[t].length = this.index[t] = 0;
  }
}
class OC {
  constructor(t, e, i, s, a) {
    this.view = t, this.decorations = s, this.disallowBlockEffectsFor = a, this.openWidget = !1, this.openMarks = 0, this.cache = new DC(t), this.text = new EC(t.state.doc), this.builder = new TC(this.cache, new lc(t, t.contentDOM), Mt.iter(i)), this.cache.reused.set(
      e,
      2
      /* Reused.DOM */
    ), this.old = new kC(e), this.reuseWalker = {
      skip: (u, c, h) => {
        if (this.cache.add(u), u.isComposite())
          return !1;
      },
      enter: (u) => this.cache.add(u),
      leave: () => {
      },
      break: () => {
      }
    };
  }
  run(t, e) {
    let i = e && this.getCompositionContext(e.text);
    for (let s = 0, a = 0, u = 0; ; ) {
      let c = u < t.length ? t[u++] : null, h = c ? c.fromA : this.old.root.length;
      if (h > s) {
        let d = h - s;
        this.preserve(d, !u, !c), s = h, a += d;
      }
      if (!c)
        break;
      e && c.fromA <= e.range.fromA && c.toA >= e.range.toA ? (this.forward(c.fromA, e.range.fromA, e.range.fromA < e.range.toA ? 1 : -1), this.emit(a, e.range.fromB), this.cache.clear(), this.builder.addComposition(e, i), this.text.skip(e.range.toB - e.range.fromB), this.forward(e.range.fromA, c.toA), this.emit(e.range.toB, c.toB)) : (this.forward(c.fromA, c.toA), this.emit(a, c.toB)), a = c.toB, s = c.toA;
    }
    return this.builder.curLine && this.builder.endLine(), this.builder.root;
  }
  preserve(t, e, i) {
    let s = NC(this.old), a = this.openMarks;
    this.old.advance(t, i ? 1 : -1, {
      skip: (u, c, h) => {
        if (u.isWidget())
          if (this.openWidget)
            this.builder.continueWidget(h - c);
          else {
            let d = h > 0 || c < u.length ? Ll.of(u.widget, this.view, h - c, u.flags & 496, this.cache.maybeReuse(u)) : this.cache.reuse(u);
            d.flags & 256 ? (d.flags &= -2, this.builder.addBlockWidget(d)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(d, s, a), a = s.length);
          }
        else if (u.isText())
          this.builder.ensureLine(null), !c && h == u.length && !this.cache.reused.has(u) ? this.builder.addText(u.text, s, a, this.cache.reuse(u)) : (this.cache.add(u), this.builder.addText(u.text.slice(c, h), s, a)), a = s.length;
        else if (u.isLine())
          u.flags &= -2, this.cache.reused.set(
            u,
            1
            /* Reused.Full */
          ), this.builder.addLine(u);
        else if (u instanceof Ru)
          this.cache.add(u);
        else if (u instanceof Ye)
          this.builder.ensureLine(null), this.builder.addMark(u, s, a), this.cache.reused.set(
            u,
            1
            /* Reused.Full */
          ), a = s.length;
        else
          return !1;
        this.openWidget = !1;
      },
      enter: (u) => {
        u.isLine() ? this.builder.addLineStart(u.attrs, this.cache.maybeReuse(u)) : (this.cache.add(u), u instanceof Ye && s.unshift(u.mark)), this.openWidget = !1;
      },
      leave: (u) => {
        u.isLine() ? s.length && (s.length = a = 0) : u instanceof Ye && (s.shift(), a = Math.min(a, s.length));
      },
      break: () => {
        this.builder.addBreak(), this.openWidget = !1;
      }
    }), this.text.skip(t);
  }
  emit(t, e) {
    let i = null, s = this.builder, a = 0, u = Mt.spans(this.decorations, t, e, {
      point: (c, h, d, p, y, b) => {
        if (d instanceof Bl) {
          if (this.disallowBlockEffectsFor[b]) {
            if (d.block)
              throw new RangeError("Block decorations may not be specified via plugins");
            if (h > this.view.state.doc.lineAt(c).to)
              throw new RangeError("Decorations that replace line breaks may not be specified via plugins");
          }
          if (a = p.length, y > p.length)
            s.continueWidget(h - c);
          else {
            let S = d.widget || (d.block ? zs.block : zs.inline), w = RC(d), A = this.cache.findWidget(S, h - c, w) || Ll.of(S, this.view, h - c, w);
            d.block ? (d.startSide > 0 && s.addLineStartIfNotCovered(i), s.addBlockWidget(A)) : (s.ensureLine(i), s.addInlineWidget(A, p, y));
          }
          i = null;
        } else
          i = BC(i, d);
        h > c && this.text.skip(h - c);
      },
      span: (c, h, d, p) => {
        for (let y = c; y < h; ) {
          let b = this.text.next(Math.min(512, h - y));
          b == null ? (s.addLineStartIfNotCovered(i), s.addBreak(), y++) : (s.ensureLine(i), s.addText(b, d, y == c ? p : d.length), y += b.length), i = null;
        }
      }
    });
    s.addLineStartIfNotCovered(i), this.openWidget = u > a, this.openMarks = u;
  }
  forward(t, e, i = 1) {
    e - t <= 10 ? this.old.advance(e - t, i, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(e - t - 10, -1), this.old.advance(5, i, this.reuseWalker));
  }
  getCompositionContext(t) {
    let e = [], i = null;
    for (let s = t.parentNode; ; s = s.parentNode) {
      let a = Jt.get(s);
      if (s == this.view.contentDOM)
        break;
      a instanceof Ye ? e.push(a) : a?.isLine() ? i = a : a instanceof mn || (s.nodeName == "DIV" && !i && s != this.view.contentDOM ? i = new Ls(s, Zv) : i || e.push(Ye.of(new Aa({ tagName: s.nodeName.toLowerCase(), attributes: sC(s) }), s)));
    }
    return { line: i, marks: e };
  }
}
function A1(l, t) {
  let e = (i) => {
    for (let s of i.children)
      if ((t ? s.isText() : s.length) || e(s))
        return !0;
    return !1;
  };
  return e(l);
}
function RC(l) {
  let t = l.isReplace ? (l.startSide < 0 ? 64 : 0) | (l.endSide > 0 ? 128 : 0) : l.startSide > 0 ? 32 : 16;
  return l.block && (t |= 256), t;
}
const Zv = { class: "cm-line" };
function BC(l, t) {
  let e = t.spec.attributes, i = t.spec.class;
  return !e && !i || (l || (l = { class: "cm-line" }), e && wm(e, l), i && (l.class += " " + i)), l;
}
function NC(l) {
  let t = [];
  for (let e = l.parents.length; e > 1; e--) {
    let i = e == l.parents.length ? l.tile : l.parents[e].tile;
    i instanceof Ye && t.push(i.mark);
  }
  return t;
}
function Wh(l) {
  let t = Jt.get(l);
  return t && t.setDOM(l.cloneNode()), l;
}
class zs extends Pi {
  constructor(t) {
    super(), this.tag = t;
  }
  eq(t) {
    return t.tag == this.tag;
  }
  toDOM() {
    return document.createElement(this.tag);
  }
  updateDOM(t) {
    return t.nodeName.toLowerCase() == this.tag;
  }
  get isHidden() {
    return !0;
  }
}
zs.inline = /* @__PURE__ */ new zs("span");
zs.block = /* @__PURE__ */ new zs("div");
const Kh = /* @__PURE__ */ new class extends Pi {
  toDOM() {
    return document.createElement("br");
  }
  get isHidden() {
    return !0;
  }
  get editable() {
    return !0;
  }
}();
class C1 {
  constructor(t) {
    this.view = t, this.decorations = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = ft.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new lc(t, t.contentDOM), this.updateInner([new pi(0, 0, 0, t.state.doc.length)], null);
  }
  // Update the document view to a given state.
  update(t) {
    var e;
    let i = t.changedRanges;
    this.minWidth > 0 && i.length && (i.every(({ fromA: p, toA: y }) => y < this.minWidthFrom || p > this.minWidthTo) ? (this.minWidthFrom = t.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = t.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(t);
    let s = -1;
    this.view.inputState.composing >= 0 && !this.view.observer.editContext && (!((e = this.domChanged) === null || e === void 0) && e.newSel ? s = this.domChanged.newSel.head : !YC(t.changes, this.hasComposition) && !t.selectionSet && (s = t.state.selection.main.head));
    let a = s > -1 ? zC(this.view, t.changes, s) : null;
    if (this.domChanged = null, this.hasComposition) {
      let { from: p, to: y } = this.hasComposition;
      i = new pi(p, y, t.changes.mapPos(p, -1), t.changes.mapPos(y, 1)).addToSet(i.slice());
    }
    this.hasComposition = a ? { from: a.range.fromB, to: a.range.toB } : null, (it.ie || it.chrome) && !a && t && t.state.doc.lines != t.startState.doc.lines && (this.forceSelection = !0);
    let u = this.decorations, c = this.blockWrappers;
    this.updateDeco();
    let h = UC(u, this.decorations, t.changes);
    h.length && (i = pi.extendWithRanges(i, h));
    let d = qC(c, this.blockWrappers, t.changes);
    return d.length && (i = pi.extendWithRanges(i, d)), a && !i.some((p) => p.fromA <= a.range.fromA && p.toA >= a.range.toA) && (i = a.range.addToSet(i.slice())), this.tile.flags & 2 && i.length == 0 ? !1 : (this.updateInner(i, a), t.transactions.length && (this.lastUpdate = Date.now()), !0);
  }
  // Used by update and the constructor do perform the actual DOM
  // update
  updateInner(t, e) {
    this.view.viewState.mustMeasureContent = !0;
    let { observer: i } = this.view;
    i.ignore(() => {
      if (e || t.length) {
        let u = this.tile, c = new OC(this.view, u, this.blockWrappers, this.decorations, this.dynamicDecorationMap);
        e && Jt.get(e.text) && c.cache.reused.set(
          Jt.get(e.text),
          2
          /* Reused.DOM */
        ), this.tile = c.run(t, e), Wd(u, c.cache.reused);
      }
      this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
      let a = it.chrome || it.ios ? { node: i.selectionRange.focusNode, written: !1 } : void 0;
      this.tile.sync(a), a && (a.written || i.selectionRange.focusNode != a.node || !this.tile.dom.contains(a.node)) && (this.forceSelection = !0), this.tile.dom.style.height = "";
    });
    let s = [];
    if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
      for (let a of this.tile.children)
        a.isWidget() && a.widget instanceof Qh && s.push(a.dom);
    i.updateGaps(s);
  }
  updateEditContextFormatting(t) {
    this.editContextFormatting = this.editContextFormatting.map(t.changes);
    for (let e of t.transactions)
      for (let i of e.effects)
        i.is(Gv) && (this.editContextFormatting = i.value);
  }
  // Sync the DOM selection to this.state.selection
  updateSelection(t = !1, e = !1) {
    (t || !this.view.observer.selectionRange.focusNode) && this.view.observer.readSelectionRange();
    let { dom: i } = this.tile, s = this.view.root.activeElement, a = s == i, u = !a && !(this.view.state.facet(dn) || i.tabIndex > -1) && Jr(i, this.view.observer.selectionRange) && !(s && i.contains(s));
    if (!(a || e || u))
      return;
    let c = this.forceSelection;
    this.forceSelection = !1;
    let h = this.view.state.selection.main, d, p;
    if (h.empty ? p = d = this.inlineDOMNearPos(h.anchor, h.assoc || 1) : (p = this.inlineDOMNearPos(h.head, h.head == h.from ? 1 : -1), d = this.inlineDOMNearPos(h.anchor, h.anchor == h.from ? 1 : -1)), it.gecko && h.empty && !this.hasComposition && LC(d)) {
      let b = document.createTextNode("");
      this.view.observer.ignore(() => d.node.insertBefore(b, d.node.childNodes[d.offset] || null)), d = p = new ki(b, 0), c = !0;
    }
    let y = this.view.observer.selectionRange;
    (c || !y.focusNode || (!ea(d.node, d.offset, y.anchorNode, y.anchorOffset) || !ea(p.node, p.offset, y.focusNode, y.focusOffset)) && !this.suppressWidgetCursorChange(y, h)) && (this.view.observer.ignore(() => {
      it.android && it.chrome && i.contains(y.focusNode) && jC(y.focusNode, i) && (i.blur(), i.focus({ preventScroll: !0 }));
      let b = ca(this.view.root);
      if (b) if (h.empty) {
        if (it.gecko) {
          let S = HC(d.node, d.offset);
          if (S && S != 3) {
            let w = (S == 1 ? Tv : Ev)(d.node, d.offset);
            w && (d = new ki(w.node, w.offset));
          }
        }
        b.collapse(d.node, d.offset), h.bidiLevel != null && b.caretBidiLevel !== void 0 && (b.caretBidiLevel = h.bidiLevel);
      } else if (b.extend) {
        b.collapse(d.node, d.offset);
        try {
          b.extend(p.node, p.offset);
        } catch {
        }
      } else {
        let S = document.createRange();
        h.anchor > h.head && ([d, p] = [p, d]), S.setEnd(p.node, p.offset), S.setStart(d.node, d.offset), b.removeAllRanges(), b.addRange(S);
      }
      u && this.view.root.activeElement == i && (i.blur(), s && s.focus());
    }), this.view.observer.setSelectionRange(d, p)), this.impreciseAnchor = d.precise ? null : new ki(y.anchorNode, y.anchorOffset), this.impreciseHead = p.precise ? null : new ki(y.focusNode, y.focusOffset);
  }
  // If a zero-length widget is inserted next to the cursor during
  // composition, avoid moving it across it and disrupting the
  // composition.
  suppressWidgetCursorChange(t, e) {
    return this.hasComposition && e.empty && ea(t.focusNode, t.focusOffset, t.anchorNode, t.anchorOffset) && this.posFromDOM(t.focusNode, t.focusOffset) == e.head;
  }
  enforceCursorAssoc() {
    if (this.hasComposition)
      return;
    let { view: t } = this, e = t.state.selection.main, i = ca(t.root), { anchorNode: s, anchorOffset: a } = t.observer.selectionRange;
    if (!i || !e.empty || !e.assoc || !i.modify)
      return;
    let u = this.lineAt(e.head, e.assoc);
    if (!u)
      return;
    let c = u.posAtStart;
    if (e.head == c || e.head == c + u.length)
      return;
    let h = this.coordsAt(e.head, -1), d = this.coordsAt(e.head, 1);
    if (!h || !d || h.bottom > d.top)
      return;
    let p = this.domAtPos(e.head + e.assoc, e.assoc);
    i.collapse(p.node, p.offset), i.modify("move", e.assoc < 0 ? "forward" : "backward", "lineboundary"), t.observer.readSelectionRange();
    let y = t.observer.selectionRange;
    t.docView.posFromDOM(y.anchorNode, y.anchorOffset) != e.from && i.collapse(s, a);
  }
  posFromDOM(t, e) {
    let i = this.tile.nearest(t);
    if (!i)
      return this.tile.dom.compareDocumentPosition(t) & 2 ? 0 : this.view.state.doc.length;
    let s = i.posAtStart;
    if (i.isComposite()) {
      let a;
      if (t == i.dom)
        a = i.dom.childNodes[e];
      else {
        let u = gn(t) == 0 ? 0 : e == 0 ? -1 : 1;
        for (; ; ) {
          let c = t.parentNode;
          if (c == i.dom)
            break;
          u == 0 && c.firstChild != c.lastChild && (t == c.firstChild ? u = -1 : u = 1), t = c;
        }
        u < 0 ? a = t : a = t.nextSibling;
      }
      if (a == i.dom.firstChild)
        return s;
      for (; a && !Jt.get(a); )
        a = a.nextSibling;
      if (!a)
        return s + i.length;
      for (let u = 0, c = s; ; u++) {
        let h = i.children[u];
        if (h.dom == a)
          return c;
        c += h.length + h.breakAfter;
      }
    } else return i.isText() ? t == i.dom ? s + e : s + (e ? i.length : 0) : s;
  }
  domAtPos(t, e) {
    let { tile: i, offset: s } = this.tile.resolveBlock(t, e);
    return i.isWidget() ? i.domPosFor(t, e) : i.domIn(s, e);
  }
  inlineDOMNearPos(t, e) {
    let i, s = -1, a = !1, u, c = -1, h = !1;
    return this.tile.blockTiles((d, p) => {
      if (d.isWidget()) {
        if (d.flags & 32 && p >= t)
          return !0;
        d.flags & 16 && (a = !0);
      } else {
        let y = p + d.length;
        if (p <= t && (i = d, s = t - p, a = y < t), y >= t && !u && (u = d, c = t - p, h = p > t), p > t && u)
          return !0;
      }
    }), !i && !u ? this.domAtPos(t, e) : (a && u ? i = null : h && i && (u = null), i && e < 0 || !u ? i.domIn(s, e) : u.domIn(c, e));
  }
  coordsAt(t, e) {
    let { tile: i, offset: s } = this.tile.resolveBlock(t, e);
    return i.isWidget() ? i.widget instanceof Qh ? null : i.coordsInWidget(s, e, !0) : i.coordsIn(s, e);
  }
  lineAt(t, e) {
    let { tile: i } = this.tile.resolveBlock(t, e);
    return i.isLine() ? i : null;
  }
  coordsForChar(t) {
    let { tile: e, offset: i } = this.tile.resolveBlock(t, 1);
    if (!e.isLine())
      return null;
    function s(a, u) {
      if (a.isComposite())
        for (let c of a.children) {
          if (c.length >= u) {
            let h = s(c, u);
            if (h)
              return h;
          }
          if (u -= c.length, u < 0)
            break;
        }
      else if (a.isText() && u < a.length) {
        let c = pe(a.text, u);
        if (c == u)
          return null;
        let h = ha(a.dom, u, c).getClientRects();
        for (let d = 0; d < h.length; d++) {
          let p = h[d];
          if (d == h.length - 1 || p.top < p.bottom && p.left < p.right)
            return p;
        }
      }
      return null;
    }
    return s(e, i);
  }
  measureVisibleLineHeights(t) {
    let e = [], { from: i, to: s } = t, a = this.view.contentDOM.clientWidth, u = a > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1, c = -1, h = this.view.textDirection == Yt.LTR, d = 0, p = (y, b, S) => {
      for (let w = 0; w < y.children.length && !(b > s); w++) {
        let A = y.children[w], k = b + A.length, O = A.dom.getBoundingClientRect(), { height: U } = O;
        if (S && !w && (d += O.top - S.top), A instanceof mn)
          k > i && p(A, b, O);
        else if (b >= i && (d > 0 && e.push(-d), e.push(U + d), d = 0, u)) {
          let V = A.dom.lastChild, Z = V ? ta(V) : [];
          if (Z.length) {
            let T = Z[Z.length - 1], H = h ? T.right - O.left : O.right - T.left;
            H > c && (c = H, this.minWidth = a, this.minWidthFrom = b, this.minWidthTo = k);
          }
        }
        S && w == y.children.length - 1 && (d += S.bottom - O.bottom), b = k + A.breakAfter;
      }
    };
    return p(this.tile, 0, null), e;
  }
  textDirectionAt(t) {
    let { tile: e } = this.tile.resolveBlock(t, 1);
    return getComputedStyle(e.dom).direction == "rtl" ? Yt.RTL : Yt.LTR;
  }
  measureTextSize() {
    let t = this.tile.blockTiles((u) => {
      if (u.isLine() && u.children.length && u.length <= 20) {
        let c = 0, h;
        for (let d of u.children) {
          if (!d.isText() || /[^ -~]/.test(d.text))
            return;
          let p = ta(d.dom);
          if (p.length != 1)
            return;
          c += p[0].width, h = p[0].height;
        }
        if (c)
          return {
            lineHeight: u.dom.getBoundingClientRect().height,
            charWidth: c / u.length,
            textHeight: h
          };
      }
    });
    if (t)
      return t;
    let e = document.createElement("div"), i, s, a;
    return e.className = "cm-line", e.style.width = "99999px", e.style.position = "absolute", e.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore(() => {
      this.tile.dom.appendChild(e);
      let u = ta(e.firstChild)[0];
      i = e.getBoundingClientRect().height, s = u && u.width ? u.width / 27 : 7, a = u && u.height ? u.height : i, e.remove();
    }), { lineHeight: i, charWidth: s, textHeight: a };
  }
  computeBlockGapDeco() {
    let t = [], e = this.view.viewState;
    for (let i = 0, s = 0; ; s++) {
      let a = s == e.viewports.length ? null : e.viewports[s], u = a ? a.from - 1 : this.view.state.doc.length;
      if (u > i) {
        let c = (e.lineBlockAt(u).bottom - e.lineBlockAt(i).top) / this.view.scaleY;
        t.push(ft.replace({
          widget: new Qh(c),
          block: !0,
          inclusive: !0,
          isBlockGap: !0
        }).range(i, u));
      }
      if (!a)
        break;
      i = a.to + 1;
    }
    return ft.set(t);
  }
  updateDeco() {
    let t = 1, e = this.view.state.facet(ic).map((a) => (this.dynamicDecorationMap[t++] = typeof a == "function") ? a(this.view) : a), i = !1, s = this.view.state.facet(Em).map((a, u) => {
      let c = typeof a == "function";
      return c && (i = !0), c ? a(this.view) : a;
    });
    for (s.length && (this.dynamicDecorationMap[t++] = i, e.push(Mt.join(s))), this.decorations = [
      this.editContextFormatting,
      ...e,
      this.computeBlockGapDeco(),
      this.view.viewState.lineGapDeco
    ]; t < this.decorations.length; )
      this.dynamicDecorationMap[t++] = !1;
    this.blockWrappers = this.view.state.facet(Wv).map((a) => typeof a == "function" ? a(this.view) : a);
  }
  scrollIntoView(t) {
    var e;
    if (t.isSnapshot) {
      let p = this.view.viewState.lineBlockAt(t.range.head);
      this.view.scrollDOM.scrollTop = p.top - t.yMargin, this.view.scrollDOM.scrollLeft = t.xMargin;
      return;
    }
    for (let p of this.view.state.facet(Yv))
      try {
        if (p(this.view, t.range, t))
          return !0;
      } catch (y) {
        Ge(this.view.state, y, "scroll handler");
      }
    let { range: i } = t, s = this.coordsAt(i.head, (e = i.assoc) !== null && e !== void 0 ? e : i.empty ? 0 : i.head > i.anchor ? -1 : 1), a;
    if (!s)
      return;
    !i.empty && (a = this.coordsAt(i.anchor, i.anchor > i.head ? -1 : 1)) && (s = {
      left: Math.min(s.left, a.left),
      top: Math.min(s.top, a.top),
      right: Math.max(s.right, a.right),
      bottom: Math.max(s.bottom, a.bottom)
    });
    let u = Dm(this.view), c = {
      left: s.left - u.left,
      top: s.top - u.top,
      right: s.right + u.right,
      bottom: s.bottom + u.bottom
    }, { offsetWidth: h, offsetHeight: d } = this.view.scrollDOM;
    if (oC(this.view.scrollDOM, c, i.head < i.anchor ? -1 : 1, t.x, t.y, Math.max(Math.min(t.xMargin, h), -h), Math.max(Math.min(t.yMargin, d), -d), this.view.textDirection == Yt.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (s.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || s.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
      let p = this.view.docView.lineAt(i.head, 1);
      p && p.dom.scrollIntoView({ block: "nearest" });
    }
  }
  lineHasWidget(t) {
    let e = (i) => i.isWidget() || i.children.some(e);
    return e(this.tile.resolveBlock(t, 1).tile);
  }
  destroy() {
    Wd(this.tile);
  }
}
function Wd(l, t) {
  let e = t?.get(l);
  if (e != 1) {
    e == null && l.destroy();
    for (let i of l.children)
      Wd(i, t);
  }
}
function LC(l) {
  return l.node.nodeType == 1 && l.node.firstChild && (l.offset == 0 || l.node.childNodes[l.offset - 1].contentEditable == "false") && (l.offset == l.node.childNodes.length || l.node.childNodes[l.offset].contentEditable == "false");
}
function Iv(l, t) {
  let e = l.observer.selectionRange;
  if (!e.focusNode)
    return null;
  let i = Tv(e.focusNode, e.focusOffset), s = Ev(e.focusNode, e.focusOffset), a = i || s;
  if (s && i && s.node != i.node) {
    let c = Jt.get(s.node);
    if (!c || c.isText() && c.text != s.node.nodeValue)
      a = s;
    else if (l.docView.lastCompositionAfterCursor) {
      let h = Jt.get(i.node);
      !h || h.isText() && h.text != i.node.nodeValue || (a = s);
    }
  }
  if (l.docView.lastCompositionAfterCursor = a != i, !a)
    return null;
  let u = t - a.offset;
  return { from: u, to: u + a.node.nodeValue.length, node: a.node };
}
function zC(l, t, e) {
  let i = Iv(l, e);
  if (!i)
    return null;
  let { node: s, from: a, to: u } = i, c = s.nodeValue;
  if (/[\n\r]/.test(c) || l.state.doc.sliceString(i.from, i.to) != c)
    return null;
  let h = t.invertedDesc;
  return { range: new pi(h.mapPos(a), h.mapPos(u), a, u), text: s };
}
function HC(l, t) {
  return l.nodeType != 1 ? 0 : (t && l.childNodes[t - 1].contentEditable == "false" ? 1 : 0) | (t < l.childNodes.length && l.childNodes[t].contentEditable == "false" ? 2 : 0);
}
let _C = class {
  constructor() {
    this.changes = [];
  }
  compareRange(t, e) {
    Es(t, e, this.changes);
  }
  comparePoint(t, e) {
    Es(t, e, this.changes);
  }
  boundChange(t) {
    Es(t, t, this.changes);
  }
};
function UC(l, t, e) {
  let i = new _C();
  return Mt.compare(l, t, e, i), i.changes;
}
class VC {
  constructor() {
    this.changes = [];
  }
  compareRange(t, e) {
    Es(t, e, this.changes);
  }
  comparePoint() {
  }
  boundChange(t) {
    Es(t, t, this.changes);
  }
}
function qC(l, t, e) {
  let i = new VC();
  return Mt.compare(l, t, e, i), i.changes;
}
function jC(l, t) {
  for (let e = l; e && e != t; e = e.assignedSlot || e.parentNode)
    if (e.nodeType == 1 && e.contentEditable == "false")
      return !0;
  return !1;
}
function YC(l, t) {
  let e = !1;
  return t && l.iterChangedRanges((i, s) => {
    i < t.to && s > t.from && (e = !0);
  }), e;
}
class Qh extends Pi {
  constructor(t) {
    super(), this.height = t;
  }
  toDOM() {
    let t = document.createElement("div");
    return t.className = "cm-gap", this.updateDOM(t), t;
  }
  eq(t) {
    return t.height == this.height;
  }
  updateDOM(t) {
    return t.style.height = this.height + "px", !0;
  }
  get editable() {
    return !0;
  }
  get estimatedHeight() {
    return this.height;
  }
  ignoreEvent() {
    return !1;
  }
}
function GC(l, t, e = 1) {
  let i = l.charCategorizer(t), s = l.doc.lineAt(t), a = t - s.from;
  if (s.length == 0)
    return G.cursor(t);
  a == 0 ? e = 1 : a == s.length && (e = -1);
  let u = a, c = a;
  e < 0 ? u = pe(s.text, a, !1) : c = pe(s.text, a);
  let h = i(s.text.slice(u, c));
  for (; u > 0; ) {
    let d = pe(s.text, u, !1);
    if (i(s.text.slice(d, u)) != h)
      break;
    u = d;
  }
  for (; c < s.length; ) {
    let d = pe(s.text, c);
    if (i(s.text.slice(c, d)) != h)
      break;
    c = d;
  }
  return G.range(u + s.from, c + s.from);
}
function XC(l, t, e, i, s) {
  let a = Math.round((i - t.left) * l.defaultCharacterWidth);
  if (l.lineWrapping && e.height > l.defaultLineHeight * 1.5) {
    let c = l.viewState.heightOracle.textHeight, h = Math.floor((s - e.top - (l.defaultLineHeight - c) * 0.5) / c);
    a += h * l.viewState.heightOracle.lineLength;
  }
  let u = l.state.sliceDoc(e.from, e.to);
  return e.from + Nd(u, a, l.state.tabSize);
}
function Kd(l, t, e) {
  let i = l.lineBlockAt(t);
  if (Array.isArray(i.type)) {
    let s;
    for (let a of i.type) {
      if (a.from > t)
        break;
      if (!(a.to < t)) {
        if (a.from < t && a.to > t)
          return a;
        (!s || a.type == we.Text && (s.type != a.type || (e < 0 ? a.from < t : a.to > t))) && (s = a);
      }
    }
    return s || i;
  }
  return i;
}
function WC(l, t, e, i) {
  let s = Kd(l, t.head, t.assoc || -1), a = !i || s.type != we.Text || !(l.lineWrapping || s.widgetLineBreaks) ? null : l.coordsAtPos(t.assoc < 0 && t.head > s.from ? t.head - 1 : t.head);
  if (a) {
    let u = l.dom.getBoundingClientRect(), c = l.textDirectionAt(s.from), h = l.posAtCoords({
      x: e == (c == Yt.LTR) ? u.right - 1 : u.left + 1,
      y: (a.top + a.bottom) / 2
    });
    if (h != null)
      return G.cursor(h, e ? -1 : 1);
  }
  return G.cursor(e ? s.to : s.from, e ? -1 : 1);
}
function k1(l, t, e, i) {
  let s = l.state.doc.lineAt(t.head), a = l.bidiSpans(s), u = l.textDirectionAt(s.from);
  for (let c = t, h = null; ; ) {
    let d = vC(s, a, u, c, e), p = Nv;
    if (!d) {
      if (s.number == (e ? l.state.doc.lines : 1))
        return c;
      p = `
`, s = l.state.doc.line(s.number + (e ? 1 : -1)), a = l.bidiSpans(s), d = l.visualLineSide(s, !e);
    }
    if (h) {
      if (!h(p))
        return c;
    } else {
      if (!i)
        return d;
      h = i(p);
    }
    c = d;
  }
}
function KC(l, t, e) {
  let i = l.state.charCategorizer(t), s = i(e);
  return (a) => {
    let u = i(a);
    return s == Zt.Space && (s = u), s == u;
  };
}
function QC(l, t, e, i) {
  let s = t.head, a = e ? 1 : -1;
  if (s == (e ? l.state.doc.length : 0))
    return G.cursor(s, t.assoc);
  let u = t.goalColumn, c, h = l.contentDOM.getBoundingClientRect(), d = l.coordsAtPos(s, t.assoc || ((t.empty ? e : t.head == t.from) ? 1 : -1)), p = l.documentTop;
  if (d)
    u == null && (u = d.left - h.left), c = a < 0 ? d.top : d.bottom;
  else {
    let w = l.viewState.lineBlockAt(s);
    u == null && (u = Math.min(h.right - h.left, l.defaultCharacterWidth * (s - w.from))), c = (a < 0 ? w.top : w.bottom) + p;
  }
  let y = h.left + u, b = l.viewState.heightOracle.textHeight >> 1, S = i ?? b;
  for (let w = 0; ; w += b) {
    let A = c + (S + w) * a, k = Qd(l, { x: y, y: A }, !1, a);
    if (e ? A > h.bottom : A < h.top)
      return G.cursor(k.pos, k.assoc);
    let O = l.coordsAtPos(k.pos, k.assoc), U = O ? (O.top + O.bottom) / 2 : 0;
    if (!O || (e ? U > c : U < c))
      return G.cursor(k.pos, k.assoc, void 0, u);
  }
}
function ia(l, t, e) {
  for (; ; ) {
    let i = 0;
    for (let s of l)
      s.between(t - 1, t + 1, (a, u, c) => {
        if (t > a && t < u) {
          let h = i || e || (t - a < u - t ? -1 : 1);
          t = h < 0 ? a : u, i = h;
        }
      });
    if (!i)
      return t;
  }
}
function Pv(l, t) {
  let e = null;
  for (let i = 0; i < t.ranges.length; i++) {
    let s = t.ranges[i], a = null;
    if (s.empty) {
      let u = ia(l, s.from, 0);
      u != s.from && (a = G.cursor(u, -1));
    } else {
      let u = ia(l, s.from, -1), c = ia(l, s.to, 1);
      (u != s.from || c != s.to) && (a = G.range(s.from == s.anchor ? u : c, s.from == s.head ? u : c));
    }
    a && (e || (e = t.ranges.slice()), e[i] = a);
  }
  return e ? G.create(e, t.mainIndex) : t;
}
function Zh(l, t, e) {
  let i = ia(l.state.facet(ka).map((s) => s(l)), e.from, t.head > e.from ? -1 : 1);
  return i == e.from ? e : G.cursor(i, i < e.from ? 1 : -1);
}
class ji {
  constructor(t, e) {
    this.pos = t, this.assoc = e;
  }
}
function Qd(l, t, e, i) {
  let s = l.contentDOM.getBoundingClientRect(), a = s.top + l.viewState.paddingTop, { x: u, y: c } = t, h = c - a, d;
  for (; ; ) {
    if (h < 0)
      return new ji(0, 1);
    if (h > l.viewState.docHeight)
      return new ji(l.state.doc.length, -1);
    if (d = l.elementAtHeight(h), i == null)
      break;
    if (d.type == we.Text) {
      if (i < 0 ? d.to < l.viewport.from : d.from > l.viewport.to)
        break;
      let b = l.docView.coordsAt(i < 0 ? d.from : d.to, i > 0 ? -1 : 1);
      if (b && (i < 0 ? b.top <= h + a : b.bottom >= h + a))
        break;
    }
    let y = l.viewState.heightOracle.textHeight / 2;
    h = i > 0 ? d.bottom + y : d.top - y;
  }
  if (l.viewport.from >= d.to || l.viewport.to <= d.from) {
    if (e)
      return null;
    if (d.type == we.Text) {
      let y = XC(l, s, d, u, c);
      return new ji(y, y == d.from ? 1 : -1);
    }
  }
  if (d.type != we.Text)
    return h < (d.top + d.bottom) / 2 ? new ji(d.from, 1) : new ji(d.to, -1);
  let p = l.docView.lineAt(d.from, 2);
  return (!p || p.length != d.length) && (p = l.docView.lineAt(d.from, -2)), new ZC(l, u, c, l.textDirectionAt(d.from)).scanTile(p, d.from);
}
class ZC {
  constructor(t, e, i, s) {
    this.view = t, this.x = e, this.y = i, this.baseDir = s, this.line = null, this.spans = null;
  }
  bidiSpansAt(t) {
    return (!this.line || this.line.from > t || this.line.to < t) && (this.line = this.view.state.doc.lineAt(t), this.spans = this.view.bidiSpans(this.line)), this;
  }
  baseDirAt(t, e) {
    let { line: i, spans: s } = this.bidiSpansAt(t);
    return s[Yi.find(s, t - i.from, -1, e)].level == this.baseDir;
  }
  dirAt(t, e) {
    let { line: i, spans: s } = this.bidiSpansAt(t);
    return s[Yi.find(s, t - i.from, -1, e)].dir;
  }
  // Used to short-circuit bidi tests for content with a uniform direction
  bidiIn(t, e) {
    let { spans: i, line: s } = this.bidiSpansAt(t);
    return i.length > 1 || i.length && (i[0].level != this.baseDir || i[0].to + s.from < e);
  }
  // Scan through the rectangles for the content of a tile with inline
  // content, looking for one that overlaps the queried position
  // vertically andis
  // closest horizontally. The caller is responsible for dividing its
  // content into N pieces, and pass an array with N+1 positions
  // (including the position after the last piece). For a text tile,
  // these will be character clusters, for a composite tile, these
  // will be child tiles.
  scan(t, e) {
    let i = 0, s = t.length - 1, a = /* @__PURE__ */ new Set(), u = this.bidiIn(t[0], t[s]), c, h, d = -1, p = 1e9, y;
    t: for (; i < s; ) {
      let S = s - i, w = i + s >> 1;
      e: if (a.has(w)) {
        let k = i + Math.floor(Math.random() * S);
        for (let O = 0; O < S; O++) {
          if (!a.has(k)) {
            w = k;
            break e;
          }
          k++, k == s && (k = i);
        }
        break t;
      }
      a.add(w);
      let A = e(w);
      if (A)
        for (let k = 0; k < A.length; k++) {
          let O = A[k], U = 0;
          if (!(O.width == 0 && A.length > 1)) {
            if (O.bottom < this.y)
              (!c || c.bottom < O.bottom) && (c = O), U = 1;
            else if (O.top > this.y)
              (!h || h.top > O.top) && (h = O), U = -1;
            else {
              let V = O.left > this.x ? this.x - O.left : O.right < this.x ? this.x - O.right : 0, Z = Math.abs(V);
              Z < p && (d = w, p = Z, y = O), V && (U = V < 0 == (this.baseDir == Yt.LTR) ? -1 : 1);
            }
            U == -1 && (!u || this.baseDirAt(t[w], 1)) ? s = w : U == 1 && (!u || this.baseDirAt(t[w + 1], -1)) && (i = w + 1);
          }
        }
    }
    if (!y) {
      let S = c && (!h || this.y - c.bottom < h.top - this.y) ? c : h;
      return this.y = (S.top + S.bottom) / 2, this.scan(t, e);
    }
    if (p) {
      if (c && c.bottom > y.top)
        return this.y = c.bottom - 1, this.scan(t, e);
      if (h && h.top < y.bottom)
        return this.y = h.top + 1, this.scan(t, e);
    }
    let b = (u ? this.dirAt(t[d], 1) : this.baseDir) == Yt.LTR;
    return {
      i: d,
      // Test whether x is closes to the start or end of this element
      after: this.x > (y.left + y.right) / 2 == b
    };
  }
  scanText(t, e) {
    let i = [];
    for (let a = 0; a < t.length; a = pe(t.text, a))
      i.push(e + a);
    i.push(e + t.length);
    let s = this.scan(i, (a) => {
      let u = i[a] - e, c = i[a + 1] - e;
      return ha(t.dom, u, c).getClientRects();
    });
    return s.after ? new ji(i[s.i + 1], -1) : new ji(i[s.i], 1);
  }
  scanTile(t, e) {
    if (!t.length)
      return new ji(e, 1);
    if (t.children.length == 1) {
      let c = t.children[0];
      if (c.isText())
        return this.scanText(c, e);
      if (c.isComposite())
        return this.scanTile(c, e);
    }
    let i = [e];
    for (let c = 0, h = e; c < t.children.length; c++)
      i.push(h += t.children[c].length);
    let s = this.scan(i, (c) => {
      let h = t.children[c];
      return h.flags & 48 ? null : (h.dom.nodeType == 1 ? h.dom : ha(h.dom, 0, h.length)).getClientRects();
    }), a = t.children[s.i], u = i[s.i];
    return a.isText() ? this.scanText(a, u) : a.isComposite() ? this.scanTile(a, u) : s.after ? new ji(i[s.i + 1], -1) : new ji(u, 1);
  }
}
const xs = "￿";
class IC {
  constructor(t, e) {
    this.points = t, this.view = e, this.text = "", this.lineSeparator = e.state.facet(Et.lineSeparator);
  }
  append(t) {
    this.text += t;
  }
  lineBreak() {
    this.text += xs;
  }
  readRange(t, e) {
    if (!t)
      return this;
    let i = t.parentNode;
    for (let s = t; ; ) {
      this.findPointBefore(i, s);
      let a = this.text.length;
      this.readNode(s);
      let u = Jt.get(s), c = s.nextSibling;
      if (c == e) {
        u?.breakAfter && !c && i != this.view.contentDOM && this.lineBreak();
        break;
      }
      let h = Jt.get(c);
      (u && h ? u.breakAfter : (u ? u.breakAfter : Du(s)) || Du(c) && (s.nodeName != "BR" || u?.isWidget()) && this.text.length > a) && !FC(c, e) && this.lineBreak(), s = c;
    }
    return this.findPointBefore(i, e), this;
  }
  readTextNode(t) {
    let e = t.nodeValue;
    for (let i of this.points)
      i.node == t && (i.pos = this.text.length + Math.min(i.offset, e.length));
    for (let i = 0, s = this.lineSeparator ? null : /\r\n?|\n/g; ; ) {
      let a = -1, u = 1, c;
      if (this.lineSeparator ? (a = e.indexOf(this.lineSeparator, i), u = this.lineSeparator.length) : (c = s.exec(e)) && (a = c.index, u = c[0].length), this.append(e.slice(i, a < 0 ? e.length : a)), a < 0)
        break;
      if (this.lineBreak(), u > 1)
        for (let h of this.points)
          h.node == t && h.pos > this.text.length && (h.pos -= u - 1);
      i = a + u;
    }
  }
  readNode(t) {
    let e = Jt.get(t), i = e && e.overrideDOMText;
    if (i != null) {
      this.findPointInside(t, i.length);
      for (let s = i.iter(); !s.next().done; )
        s.lineBreak ? this.lineBreak() : this.append(s.value);
    } else t.nodeType == 3 ? this.readTextNode(t) : t.nodeName == "BR" ? t.nextSibling && this.lineBreak() : t.nodeType == 1 && this.readRange(t.firstChild, null);
  }
  findPointBefore(t, e) {
    for (let i of this.points)
      i.node == t && t.childNodes[i.offset] == e && (i.pos = this.text.length);
  }
  findPointInside(t, e) {
    for (let i of this.points)
      (t.nodeType == 3 ? i.node == t : t.contains(i.node)) && (i.pos = this.text.length + (PC(t, i.node, i.offset) ? e : 0));
  }
}
function PC(l, t, e) {
  for (; ; ) {
    if (!t || e < gn(t))
      return !1;
    if (t == l)
      return !0;
    e = $n(t) + 1, t = t.parentNode;
  }
}
function FC(l, t) {
  let e;
  for (; !(l == t || !l); l = l.nextSibling) {
    let i = Jt.get(l);
    if (!i?.isWidget())
      return !1;
    i && (e || (e = [])).push(i);
  }
  if (e)
    for (let i of e) {
      let s = i.overrideDOMText;
      if (s?.length)
        return !1;
    }
  return !0;
}
class M1 {
  constructor(t, e) {
    this.node = t, this.offset = e, this.pos = -1;
  }
}
class $C {
  constructor(t, e, i, s) {
    this.typeOver = s, this.bounds = null, this.text = "", this.domChanged = e > -1;
    let { impreciseHead: a, impreciseAnchor: u } = t.docView, c = t.state.selection;
    if (t.state.readOnly && e > -1)
      this.newSel = null;
    else if (e > -1 && (this.bounds = Fv(t.docView.tile, e, i, 0))) {
      let h = a || u ? [] : tk(t), d = new IC(h, t);
      d.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = d.text, this.newSel = ek(h, this.bounds.from);
    } else {
      let h = t.observer.selectionRange, d = a && a.node == h.focusNode && a.offset == h.focusOffset || !qd(t.contentDOM, h.focusNode) ? c.main.head : t.docView.posFromDOM(h.focusNode, h.focusOffset), p = u && u.node == h.anchorNode && u.offset == h.anchorOffset || !qd(t.contentDOM, h.anchorNode) ? c.main.anchor : t.docView.posFromDOM(h.anchorNode, h.anchorOffset), y = t.viewport;
      if ((it.ios || it.chrome) && c.main.empty && d != p && (y.from > 0 || y.to < t.state.doc.length)) {
        let b = Math.min(d, p), S = Math.max(d, p), w = y.from - b, A = y.to - S;
        (w == 0 || w == 1 || b == 0) && (A == 0 || A == -1 || S == t.state.doc.length) && (d = 0, p = t.state.doc.length);
      }
      if (t.inputState.composing > -1 && c.ranges.length > 1)
        this.newSel = c.replaceRange(G.range(p, d));
      else if (t.lineWrapping && p == d && !(c.main.empty && c.main.head == d) && t.inputState.lastTouchTime > Date.now() - 100) {
        let b = t.coordsAtPos(d, -1), S = 0;
        b && (S = t.inputState.lastTouchY <= b.bottom ? -1 : 1), this.newSel = G.create([G.cursor(d, S)]);
      } else
        this.newSel = G.single(p, d);
    }
  }
}
function Fv(l, t, e, i) {
  if (l.isComposite()) {
    let s = -1, a = -1, u = -1, c = -1;
    for (let h = 0, d = i, p = i; h < l.children.length; h++) {
      let y = l.children[h], b = d + y.length;
      if (d < t && b > e)
        return Fv(y, t, e, d);
      if (b >= t && s == -1 && (s = h, a = d), d > e && y.dom.parentNode == l.dom) {
        u = h, c = p;
        break;
      }
      p = b, d = b + y.breakAfter;
    }
    return {
      from: a,
      to: c < 0 ? i + l.length : c,
      startDOM: (s ? l.children[s - 1].dom.nextSibling : null) || l.dom.firstChild,
      endDOM: u < l.children.length && u >= 0 ? l.children[u].dom : null
    };
  } else return l.isText() ? { from: i, to: i + l.length, startDOM: l.dom, endDOM: l.dom.nextSibling } : null;
}
function $v(l, t) {
  let e, { newSel: i } = t, { state: s } = l, a = s.selection.main, u = l.inputState.lastKeyTime > Date.now() - 100 ? l.inputState.lastKeyCode : -1;
  if (t.bounds) {
    let { from: c, to: h } = t.bounds, d = a.from, p = null;
    (u === 8 || it.android && t.text.length < h - c) && (d = a.to, p = "end");
    let y = s.doc.sliceString(c, h, xs), b, S;
    !a.empty && a.from >= c && a.to <= h && (t.typeOver || y != t.text) && y.slice(0, a.from - c) == t.text.slice(0, a.from - c) && y.slice(a.to - c) == t.text.slice(b = t.text.length - (y.length - (a.to - c))) ? e = {
      from: a.from,
      to: a.to,
      insert: Rt.of(t.text.slice(a.from - c, b).split(xs))
    } : (S = Jv(y, t.text, d - c, p)) && (it.chrome && u == 13 && S.toB == S.from + 2 && t.text.slice(S.from, S.toB) == xs + xs && S.toB--, e = {
      from: c + S.from,
      to: c + S.toA,
      insert: Rt.of(t.text.slice(S.from, S.toB).split(xs))
    });
  } else i && (!l.hasFocus && s.facet(dn) || Nu(i, a)) && (i = null);
  if (!e && !i)
    return !1;
  if ((it.mac || it.android) && e && e.from == e.to && e.from == a.head - 1 && /^\. ?$/.test(e.insert.toString()) && l.contentDOM.getAttribute("autocorrect") == "off" ? (i && e.insert.length == 2 && (i = G.single(i.main.anchor - 1, i.main.head - 1)), e = { from: e.from, to: e.to, insert: Rt.of([e.insert.toString().replace(".", " ")]) }) : s.doc.lineAt(a.from).to < a.to && l.docView.lineHasWidget(a.to) && l.inputState.insertingTextAt > Date.now() - 50 ? e = {
    from: a.from,
    to: a.to,
    insert: s.toText(l.inputState.insertingText)
  } : it.chrome && e && e.from == e.to && e.from == a.head && e.insert.toString() == `
 ` && l.lineWrapping && (i && (i = G.single(i.main.anchor - 1, i.main.head - 1)), e = { from: a.from, to: a.to, insert: Rt.of([" "]) }), e)
    return Om(l, e, i, u);
  if (i && !Nu(i, a)) {
    let c = !1, h = "select";
    return l.inputState.lastSelectionTime > Date.now() - 50 && (l.inputState.lastSelectionOrigin == "select" && (c = !0), h = l.inputState.lastSelectionOrigin, h == "select.pointer" && (i = Pv(s.facet(ka).map((d) => d(l)), i))), l.dispatch({ selection: i, scrollIntoView: c, userEvent: h }), !0;
  } else
    return !1;
}
function Om(l, t, e, i = -1) {
  if (it.ios && l.inputState.flushIOSKey(t))
    return !0;
  let s = l.state.selection.main;
  if (it.android && (t.to == s.to && // GBoard will sometimes remove a space it just inserted
  // after a completion when you press enter
  (t.from == s.from || t.from == s.from - 1 && l.state.sliceDoc(t.from, s.from) == " ") && t.insert.length == 1 && t.insert.lines == 2 && Ds(l.contentDOM, "Enter", 13) || (t.from == s.from - 1 && t.to == s.to && t.insert.length == 0 || i == 8 && t.insert.length < t.to - t.from && t.to > s.head) && Ds(l.contentDOM, "Backspace", 8) || t.from == s.from && t.to == s.to + 1 && t.insert.length == 0 && Ds(l.contentDOM, "Delete", 46)))
    return !0;
  let a = t.insert.toString();
  l.inputState.composing >= 0 && l.inputState.composing++;
  let u, c = () => u || (u = JC(l, t, e));
  return l.state.facet(Uv).some((h) => h(l, t.from, t.to, a, c)) || l.dispatch(c()), !0;
}
function JC(l, t, e) {
  let i, s = l.state, a = s.selection.main, u = -1;
  if (t.from == t.to && t.from < a.from || t.from > a.to) {
    let h = t.from < a.from ? -1 : 1, d = h < 0 ? a.from : a.to, p = ia(s.facet(ka).map((y) => y(l)), d, h);
    t.from == p && (u = p);
  }
  if (u > -1)
    i = {
      changes: t,
      selection: G.cursor(t.from + t.insert.length, -1)
    };
  else if (t.from >= a.from && t.to <= a.to && t.to - t.from >= (a.to - a.from) / 3 && (!e || e.main.empty && e.main.from == t.from + t.insert.length) && l.inputState.composing < 0) {
    let h = a.from < t.from ? s.sliceDoc(a.from, t.from) : "", d = a.to > t.to ? s.sliceDoc(t.to, a.to) : "";
    i = s.replaceSelection(l.state.toText(h + t.insert.sliceString(0, void 0, l.state.lineBreak) + d));
  } else {
    let h = s.changes(t), d = e && e.main.to <= h.newLength ? e.main : void 0;
    if (s.selection.ranges.length > 1 && (l.inputState.composing >= 0 || l.inputState.compositionPendingChange) && t.to <= a.to + 10 && t.to >= a.to - 10) {
      let p = l.state.sliceDoc(t.from, t.to), y, b = e && Iv(l, e.main.head);
      if (b) {
        let w = t.insert.length - (t.to - t.from);
        y = { from: b.from, to: b.to - w };
      } else
        y = l.state.doc.lineAt(a.head);
      let S = a.to - t.to;
      i = s.changeByRange((w) => {
        if (w.from == a.from && w.to == a.to)
          return { changes: h, range: d || w.map(h) };
        let A = w.to - S, k = A - p.length;
        if (l.state.sliceDoc(k, A) != p || // Unfortunately, there's no way to make multiple
        // changes in the same node work without aborting
        // composition, so cursors in the composition range are
        // ignored.
        A >= y.from && k <= y.to)
          return { range: w };
        let O = s.changes({ from: k, to: A, insert: t.insert }), U = w.to - a.to;
        return {
          changes: O,
          range: d ? G.range(Math.max(0, d.anchor + U), Math.max(0, d.head + U)) : w.map(O)
        };
      });
    } else
      i = {
        changes: h,
        selection: d && s.selection.replaceRange(d)
      };
  }
  let c = "input.type";
  return (l.composing || l.inputState.compositionPendingChange && l.inputState.compositionEndedAt > Date.now() - 50) && (l.inputState.compositionPendingChange = !1, c += ".compose", l.inputState.compositionFirstChange && (c += ".start", l.inputState.compositionFirstChange = !1)), s.update(i, { userEvent: c, scrollIntoView: !0 });
}
function Jv(l, t, e, i) {
  let s = Math.min(l.length, t.length), a = 0;
  for (; a < s && l.charCodeAt(a) == t.charCodeAt(a); )
    a++;
  if (a == s && l.length == t.length)
    return null;
  let u = l.length, c = t.length;
  for (; u > 0 && c > 0 && l.charCodeAt(u - 1) == t.charCodeAt(c - 1); )
    u--, c--;
  if (i == "end") {
    let h = Math.max(0, a - Math.min(u, c));
    e -= u + h - a;
  }
  if (u < a && l.length < t.length) {
    let h = e <= a && e >= u ? a - e : 0;
    a -= h, c = a + (c - u), u = a;
  } else if (c < a) {
    let h = e <= a && e >= c ? a - e : 0;
    a -= h, u = a + (u - c), c = a;
  }
  return { from: a, toA: u, toB: c };
}
function tk(l) {
  let t = [];
  if (l.root.activeElement != l.contentDOM)
    return t;
  let { anchorNode: e, anchorOffset: i, focusNode: s, focusOffset: a } = l.observer.selectionRange;
  return e && (t.push(new M1(e, i)), (s != e || a != i) && t.push(new M1(s, a))), t;
}
function ek(l, t) {
  if (l.length == 0)
    return null;
  let e = l[0].pos, i = l.length == 2 ? l[1].pos : e;
  return e > -1 && i > -1 ? G.single(e + t, i + t) : null;
}
function Nu(l, t) {
  return t.head == l.main.head && t.anchor == l.main.anchor;
}
class ik {
  setSelectionOrigin(t) {
    this.lastSelectionOrigin = t, this.lastSelectionTime = Date.now();
  }
  constructor(t) {
    this.view = t, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = /* @__PURE__ */ Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = t.hasFocus, it.safari && t.contentDOM.addEventListener("input", () => null), it.gecko && yk(t.contentDOM.ownerDocument);
  }
  handleEvent(t) {
    !ck(this.view, t) || this.ignoreDuringComposition(t) || t.type == "keydown" && this.keydown(t) || (this.view.updateState != 0 ? Promise.resolve().then(() => this.runHandlers(t.type, t)) : this.runHandlers(t.type, t));
  }
  runHandlers(t, e) {
    let i = this.handlers[t];
    if (i) {
      for (let s of i.observers)
        s(this.view, e);
      for (let s of i.handlers) {
        if (e.defaultPrevented)
          break;
        if (s(this.view, e)) {
          e.preventDefault();
          break;
        }
      }
    }
  }
  ensureHandlers(t) {
    let e = nk(t), i = this.handlers, s = this.view.contentDOM;
    for (let a in e)
      if (a != "scroll") {
        let u = !e[a].handlers.length, c = i[a];
        c && u != !c.handlers.length && (s.removeEventListener(a, this.handleEvent), c = null), c || s.addEventListener(a, this.handleEvent, { passive: u });
      }
    for (let a in i)
      a != "scroll" && !e[a] && s.removeEventListener(a, this.handleEvent);
    this.handlers = e;
  }
  keydown(t) {
    if (this.lastKeyCode = t.keyCode, this.lastKeyTime = Date.now(), t.keyCode == 9 && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode))
      return !0;
    if (this.tabFocusMode > 0 && t.keyCode != 27 && eS.indexOf(t.keyCode) < 0 && (this.tabFocusMode = -1), it.android && it.chrome && !t.synthetic && (t.keyCode == 13 || t.keyCode == 8))
      return this.view.observer.delayAndroidKey(t.key, t.keyCode), !0;
    let e;
    return it.ios && !t.synthetic && !t.altKey && !t.metaKey && !t.shiftKey && ((e = tS.find((i) => i.keyCode == t.keyCode)) && !t.ctrlKey || lk.indexOf(t.key) > -1 && t.ctrlKey) ? (this.pendingIOSKey = e || t, setTimeout(() => this.flushIOSKey(), 250), !0) : (t.keyCode != 229 && this.view.observer.forceFlush(), !1);
  }
  flushIOSKey(t) {
    let e = this.pendingIOSKey;
    return !e || e.key == "Enter" && t && t.from < t.to && /^\S+$/.test(t.insert.toString()) ? !1 : (this.pendingIOSKey = void 0, Ds(this.view.contentDOM, e.key, e.keyCode, e instanceof KeyboardEvent ? e : void 0));
  }
  ignoreDuringComposition(t) {
    return !/^key/.test(t.type) || t.synthetic ? !1 : this.composing > 0 ? !0 : it.safari && !it.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100 ? (this.compositionPendingKey = !1, !0) : !1;
  }
  startMouseSelection(t) {
    this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = t;
  }
  update(t) {
    this.view.observer.update(t), this.mouseSelection && this.mouseSelection.update(t), this.draggedContent && t.docChanged && (this.draggedContent = this.draggedContent.map(t.changes)), t.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0);
  }
  destroy() {
    this.mouseSelection && this.mouseSelection.destroy();
  }
}
function T1(l, t) {
  return (e, i) => {
    try {
      return t.call(l, i, e);
    } catch (s) {
      Ge(e.state, s);
    }
  };
}
function nk(l) {
  let t = /* @__PURE__ */ Object.create(null);
  function e(i) {
    return t[i] || (t[i] = { observers: [], handlers: [] });
  }
  for (let i of l) {
    let s = i.spec, a = s && s.plugin.domEventHandlers, u = s && s.plugin.domEventObservers;
    if (a)
      for (let c in a) {
        let h = a[c];
        h && e(c).handlers.push(T1(i.value, h));
      }
    if (u)
      for (let c in u) {
        let h = u[c];
        h && e(c).observers.push(T1(i.value, h));
      }
  }
  for (let i in Mi)
    e(i).handlers.push(Mi[i]);
  for (let i in We)
    e(i).observers.push(We[i]);
  return t;
}
const tS = [
  { key: "Backspace", keyCode: 8, inputType: "deleteContentBackward" },
  { key: "Enter", keyCode: 13, inputType: "insertParagraph" },
  { key: "Enter", keyCode: 13, inputType: "insertLineBreak" },
  { key: "Delete", keyCode: 46, inputType: "deleteContentForward" }
], lk = "dthko", eS = [16, 17, 18, 20, 91, 92, 224, 225], Fo = 6;
function $o(l) {
  return Math.max(0, l) * 0.7 + 8;
}
function sk(l, t) {
  return Math.max(Math.abs(l.clientX - t.clientX), Math.abs(l.clientY - t.clientY));
}
class rk {
  constructor(t, e, i, s) {
    this.view = t, this.startEvent = e, this.style = i, this.mustSelect = s, this.scrollSpeed = { x: 0, y: 0 }, this.scrolling = -1, this.lastEvent = e, this.scrollParents = Cv(t.contentDOM), this.atoms = t.state.facet(ka).map((u) => u(t));
    let a = t.contentDOM.ownerDocument;
    a.addEventListener("mousemove", this.move = this.move.bind(this)), a.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = e.shiftKey, this.multiple = t.state.facet(Et.allowMultipleSelections) && ak(t, e), this.dragging = uk(t, e) && lS(e) == 1 ? null : !1;
  }
  start(t) {
    this.dragging === !1 && this.select(t);
  }
  move(t) {
    if (t.buttons == 0)
      return this.destroy();
    if (this.dragging || this.dragging == null && sk(this.startEvent, t) < 10)
      return;
    this.select(this.lastEvent = t);
    let e = 0, i = 0, s = 0, a = 0, u = this.view.win.innerWidth, c = this.view.win.innerHeight;
    this.scrollParents.x && ({ left: s, right: u } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({ top: a, bottom: c } = this.scrollParents.y.getBoundingClientRect());
    let h = Dm(this.view);
    t.clientX - h.left <= s + Fo ? e = -$o(s - t.clientX) : t.clientX + h.right >= u - Fo && (e = $o(t.clientX - u)), t.clientY - h.top <= a + Fo ? i = -$o(a - t.clientY) : t.clientY + h.bottom >= c - Fo && (i = $o(t.clientY - c)), this.setScrollSpeed(e, i);
  }
  up(t) {
    this.dragging == null && this.select(this.lastEvent), this.dragging || t.preventDefault(), this.destroy();
  }
  destroy() {
    this.setScrollSpeed(0, 0);
    let t = this.view.contentDOM.ownerDocument;
    t.removeEventListener("mousemove", this.move), t.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null;
  }
  setScrollSpeed(t, e) {
    this.scrollSpeed = { x: t, y: e }, t || e ? this.scrolling < 0 && (this.scrolling = setInterval(() => this.scroll(), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1);
  }
  scroll() {
    let { x: t, y: e } = this.scrollSpeed;
    t && this.scrollParents.x && (this.scrollParents.x.scrollLeft += t, t = 0), e && this.scrollParents.y && (this.scrollParents.y.scrollTop += e, e = 0), (t || e) && this.view.win.scrollBy(t, e), this.dragging === !1 && this.select(this.lastEvent);
  }
  select(t) {
    let { view: e } = this, i = Pv(this.atoms, this.style.get(t, this.extend, this.multiple));
    (this.mustSelect || !i.eq(e.state.selection, this.dragging === !1)) && this.view.dispatch({
      selection: i,
      userEvent: "select.pointer"
    }), this.mustSelect = !1;
  }
  update(t) {
    t.transactions.some((e) => e.isUserEvent("input.type")) ? this.destroy() : this.style.update(t) && setTimeout(() => this.select(this.lastEvent), 20);
  }
}
function ak(l, t) {
  let e = l.state.facet(Lv);
  return e.length ? e[0](t) : it.mac ? t.metaKey : t.ctrlKey;
}
function ok(l, t) {
  let e = l.state.facet(zv);
  return e.length ? e[0](t) : it.mac ? !t.altKey : !t.ctrlKey;
}
function uk(l, t) {
  let { main: e } = l.state.selection;
  if (e.empty)
    return !1;
  let i = ca(l.root);
  if (!i || i.rangeCount == 0)
    return !0;
  let s = i.getRangeAt(0).getClientRects();
  for (let a = 0; a < s.length; a++) {
    let u = s[a];
    if (u.left <= t.clientX && u.right >= t.clientX && u.top <= t.clientY && u.bottom >= t.clientY)
      return !0;
  }
  return !1;
}
function ck(l, t) {
  if (!t.bubbles)
    return !0;
  if (t.defaultPrevented)
    return !1;
  for (let e = t.target, i; e != l.contentDOM; e = e.parentNode)
    if (!e || e.nodeType == 11 || (i = Jt.get(e)) && i.isWidget() && !i.isHidden && i.widget.ignoreEvent(t))
      return !1;
  return !0;
}
const Mi = /* @__PURE__ */ Object.create(null), We = /* @__PURE__ */ Object.create(null), iS = it.ie && it.ie_version < 15 || it.ios && it.webkit_version < 604;
function fk(l) {
  let t = l.dom.parentNode;
  if (!t)
    return;
  let e = t.appendChild(document.createElement("textarea"));
  e.style.cssText = "position: fixed; left: -10000px; top: 10px", e.focus(), setTimeout(() => {
    l.focus(), e.remove(), nS(l, e.value);
  }, 50);
}
function sc(l, t, e) {
  for (let i of l.facet(t))
    e = i(e, l);
  return e;
}
function nS(l, t) {
  t = sc(l.state, km, t);
  let { state: e } = l, i, s = 1, a = e.toText(t), u = a.lines == e.selection.ranges.length;
  if (Zd != null && e.selection.ranges.every((h) => h.empty) && Zd == a.toString()) {
    let h = -1;
    i = e.changeByRange((d) => {
      let p = e.doc.lineAt(d.from);
      if (p.from == h)
        return { range: d };
      h = p.from;
      let y = e.toText((u ? a.line(s++).text : t) + e.lineBreak);
      return {
        changes: { from: p.from, insert: y },
        range: G.cursor(d.from + y.length)
      };
    });
  } else u ? i = e.changeByRange((h) => {
    let d = a.line(s++);
    return {
      changes: { from: h.from, to: h.to, insert: d.text },
      range: G.cursor(h.from + d.length)
    };
  }) : i = e.replaceSelection(a);
  l.dispatch(i, {
    userEvent: "input.paste",
    scrollIntoView: !0
  });
}
We.scroll = (l) => {
  l.inputState.lastScrollTop = l.scrollDOM.scrollTop, l.inputState.lastScrollLeft = l.scrollDOM.scrollLeft;
};
We.wheel = We.mousewheel = (l) => {
  l.inputState.lastWheelEvent = Date.now();
};
Mi.keydown = (l, t) => (l.inputState.setSelectionOrigin("select"), t.keyCode == 27 && l.inputState.tabFocusMode != 0 && (l.inputState.tabFocusMode = Date.now() + 2e3), !1);
We.touchstart = (l, t) => {
  let e = l.inputState, i = t.targetTouches[0];
  e.lastTouchTime = Date.now(), i && (e.lastTouchX = i.clientX, e.lastTouchY = i.clientY), e.setSelectionOrigin("select.pointer");
};
We.touchmove = (l) => {
  l.inputState.setSelectionOrigin("select.pointer");
};
Mi.mousedown = (l, t) => {
  if (l.observer.flush(), l.inputState.lastTouchTime > Date.now() - 2e3)
    return !1;
  let e = null;
  for (let i of l.state.facet(Hv))
    if (e = i(l, t), e)
      break;
  if (!e && t.button == 0 && (e = dk(l, t)), e) {
    let i = !l.hasFocus;
    l.inputState.startMouseSelection(new rk(l, t, e, i)), i && l.observer.ignore(() => {
      kv(l.contentDOM);
      let a = l.root.activeElement;
      a && !a.contains(l.contentDOM) && a.blur();
    });
    let s = l.inputState.mouseSelection;
    if (s)
      return s.start(t), s.dragging === !1;
  } else
    l.inputState.setSelectionOrigin("select.pointer");
  return !1;
};
function E1(l, t, e, i) {
  if (i == 1)
    return G.cursor(t, e);
  if (i == 2)
    return GC(l.state, t, e);
  {
    let s = l.docView.lineAt(t, e), a = l.state.doc.lineAt(s ? s.posAtEnd : t), u = s ? s.posAtStart : a.from, c = s ? s.posAtEnd : a.to;
    return c < l.state.doc.length && c == a.to && c++, G.range(u, c);
  }
}
const hk = it.ie && it.ie_version <= 11;
let D1 = null, O1 = 0, R1 = 0;
function lS(l) {
  if (!hk)
    return l.detail;
  let t = D1, e = R1;
  return D1 = l, R1 = Date.now(), O1 = !t || e > Date.now() - 400 && Math.abs(t.clientX - l.clientX) < 2 && Math.abs(t.clientY - l.clientY) < 2 ? (O1 + 1) % 3 : 1;
}
function dk(l, t) {
  let e = l.posAndSideAtCoords({ x: t.clientX, y: t.clientY }, !1), i = lS(t), s = l.state.selection;
  return {
    update(a) {
      a.docChanged && (e.pos = a.changes.mapPos(e.pos), s = s.map(a.changes));
    },
    get(a, u, c) {
      let h = l.posAndSideAtCoords({ x: a.clientX, y: a.clientY }, !1), d, p = E1(l, h.pos, h.assoc, i);
      if (e.pos != h.pos && !u) {
        let y = E1(l, e.pos, e.assoc, i), b = Math.min(y.from, p.from), S = Math.max(y.to, p.to);
        p = b < p.from ? G.range(b, S, p.assoc) : G.range(S, b, p.assoc);
      }
      return u ? s.replaceRange(s.main.extend(p.from, p.to, p.assoc)) : c && i == 1 && s.ranges.length > 1 && (d = mk(s, h.pos)) ? d : c ? s.addRange(p) : G.create([p]);
    }
  };
}
function mk(l, t) {
  for (let e = 0; e < l.ranges.length; e++) {
    let { from: i, to: s } = l.ranges[e];
    if (i <= t && s >= t)
      return G.create(l.ranges.slice(0, e).concat(l.ranges.slice(e + 1)), l.mainIndex == e ? 0 : l.mainIndex - (l.mainIndex > e ? 1 : 0));
  }
  return null;
}
Mi.dragstart = (l, t) => {
  let { selection: { main: e } } = l.state;
  if (t.target.draggable) {
    let s = l.docView.tile.nearest(t.target);
    if (s && s.isWidget()) {
      let a = s.posAtStart, u = a + s.length;
      (a >= e.to || u <= e.from) && (e = G.range(a, u));
    }
  }
  let { inputState: i } = l;
  return i.mouseSelection && (i.mouseSelection.dragging = !0), i.draggedContent = e, t.dataTransfer && (t.dataTransfer.setData("Text", sc(l.state, Mm, l.state.sliceDoc(e.from, e.to))), t.dataTransfer.effectAllowed = "copyMove"), !1;
};
Mi.dragend = (l) => (l.inputState.draggedContent = null, !1);
function B1(l, t, e, i) {
  if (e = sc(l.state, km, e), !e)
    return;
  let s = l.posAtCoords({ x: t.clientX, y: t.clientY }, !1), { draggedContent: a } = l.inputState, u = i && a && ok(l, t) ? { from: a.from, to: a.to } : null, c = { from: s, insert: e }, h = l.state.changes(u ? [u, c] : c);
  l.focus(), l.dispatch({
    changes: h,
    selection: { anchor: h.mapPos(s, -1), head: h.mapPos(s, 1) },
    userEvent: u ? "move.drop" : "input.drop"
  }), l.inputState.draggedContent = null;
}
Mi.drop = (l, t) => {
  if (!t.dataTransfer)
    return !1;
  if (l.state.readOnly)
    return !0;
  let e = t.dataTransfer.files;
  if (e && e.length) {
    let i = Array(e.length), s = 0, a = () => {
      ++s == e.length && B1(l, t, i.filter((u) => u != null).join(l.state.lineBreak), !1);
    };
    for (let u = 0; u < e.length; u++) {
      let c = new FileReader();
      c.onerror = a, c.onload = () => {
        /[\x00-\x08\x0e-\x1f]{2}/.test(c.result) || (i[u] = c.result), a();
      }, c.readAsText(e[u]);
    }
    return !0;
  } else {
    let i = t.dataTransfer.getData("Text");
    if (i)
      return B1(l, t, i, !0), !0;
  }
  return !1;
};
Mi.paste = (l, t) => {
  if (l.state.readOnly)
    return !0;
  l.observer.flush();
  let e = iS ? null : t.clipboardData;
  return e ? (nS(l, e.getData("text/plain") || e.getData("text/uri-list")), !0) : (fk(l), !1);
};
function pk(l, t) {
  let e = l.dom.parentNode;
  if (!e)
    return;
  let i = e.appendChild(document.createElement("textarea"));
  i.style.cssText = "position: fixed; left: -10000px; top: 10px", i.value = t, i.focus(), i.selectionEnd = t.length, i.selectionStart = 0, setTimeout(() => {
    i.remove(), l.focus();
  }, 50);
}
function gk(l) {
  let t = [], e = [], i = !1;
  for (let s of l.selection.ranges)
    s.empty || (t.push(l.sliceDoc(s.from, s.to)), e.push(s));
  if (!t.length) {
    let s = -1;
    for (let { from: a } of l.selection.ranges) {
      let u = l.doc.lineAt(a);
      u.number > s && (t.push(u.text), e.push({ from: u.from, to: Math.min(l.doc.length, u.to + 1) })), s = u.number;
    }
    i = !0;
  }
  return { text: sc(l, Mm, t.join(l.lineBreak)), ranges: e, linewise: i };
}
let Zd = null;
Mi.copy = Mi.cut = (l, t) => {
  if (!Jr(l.contentDOM, l.observer.selectionRange))
    return !1;
  let { text: e, ranges: i, linewise: s } = gk(l.state);
  if (!e && !s)
    return !1;
  Zd = s ? e : null, t.type == "cut" && !l.state.readOnly && l.dispatch({
    changes: i,
    scrollIntoView: !0,
    userEvent: "delete.cut"
  });
  let a = iS ? null : t.clipboardData;
  return a ? (a.clearData(), a.setData("text/plain", e), !0) : (pk(l, e), !1);
};
const sS = /* @__PURE__ */ Zi.define();
function rS(l, t) {
  let e = [];
  for (let i of l.facet(Vv)) {
    let s = i(l, t);
    s && e.push(s);
  }
  return e.length ? l.update({ effects: e, annotations: sS.of(!0) }) : null;
}
function aS(l) {
  setTimeout(() => {
    let t = l.hasFocus;
    if (t != l.inputState.notifiedFocused) {
      let e = rS(l.state, t);
      e ? l.dispatch(e) : l.update([]);
    }
  }, 10);
}
We.focus = (l) => {
  l.inputState.lastFocusTime = Date.now(), !l.scrollDOM.scrollTop && (l.inputState.lastScrollTop || l.inputState.lastScrollLeft) && (l.scrollDOM.scrollTop = l.inputState.lastScrollTop, l.scrollDOM.scrollLeft = l.inputState.lastScrollLeft), aS(l);
};
We.blur = (l) => {
  l.observer.clearSelectionRange(), aS(l);
};
We.compositionstart = We.compositionupdate = (l) => {
  l.observer.editContext || (l.inputState.compositionFirstChange == null && (l.inputState.compositionFirstChange = !0), l.inputState.composing < 0 && (l.inputState.composing = 0));
};
We.compositionend = (l) => {
  l.observer.editContext || (l.inputState.composing = -1, l.inputState.compositionEndedAt = Date.now(), l.inputState.compositionPendingKey = !0, l.inputState.compositionPendingChange = l.observer.pendingRecords().length > 0, l.inputState.compositionFirstChange = null, it.chrome && it.android ? l.observer.flushSoon() : l.inputState.compositionPendingChange ? Promise.resolve().then(() => l.observer.flush()) : setTimeout(() => {
    l.inputState.composing < 0 && l.docView.hasComposition && l.update([]);
  }, 50));
};
We.contextmenu = (l) => {
  l.inputState.lastContextMenu = Date.now();
};
Mi.beforeinput = (l, t) => {
  var e, i;
  if ((t.inputType == "insertText" || t.inputType == "insertCompositionText") && (l.inputState.insertingText = t.data, l.inputState.insertingTextAt = Date.now()), t.inputType == "insertReplacementText" && l.observer.editContext) {
    let a = (e = t.dataTransfer) === null || e === void 0 ? void 0 : e.getData("text/plain"), u = t.getTargetRanges();
    if (a && u.length) {
      let c = u[0], h = l.posAtDOM(c.startContainer, c.startOffset), d = l.posAtDOM(c.endContainer, c.endOffset);
      return Om(l, { from: h, to: d, insert: l.state.toText(a) }, null), !0;
    }
  }
  let s;
  if (it.chrome && it.android && (s = tS.find((a) => a.inputType == t.inputType)) && (l.observer.delayAndroidKey(s.key, s.keyCode), s.key == "Backspace" || s.key == "Delete")) {
    let a = ((i = window.visualViewport) === null || i === void 0 ? void 0 : i.height) || 0;
    setTimeout(() => {
      var u;
      (((u = window.visualViewport) === null || u === void 0 ? void 0 : u.height) || 0) > a + 10 && l.hasFocus && (l.contentDOM.blur(), l.focus());
    }, 100);
  }
  return it.ios && t.inputType == "deleteContentForward" && l.observer.flushSoon(), it.safari && t.inputType == "insertText" && l.inputState.composing >= 0 && setTimeout(() => We.compositionend(l, t), 20), !1;
};
const N1 = /* @__PURE__ */ new Set();
function yk(l) {
  N1.has(l) || (N1.add(l), l.addEventListener("copy", () => {
  }), l.addEventListener("cut", () => {
  }));
}
const L1 = ["pre-wrap", "normal", "pre-line", "break-spaces"];
let Hs = !1;
function z1() {
  Hs = !1;
}
class bk {
  constructor(t) {
    this.lineWrapping = t, this.doc = Rt.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30;
  }
  heightForGap(t, e) {
    let i = this.doc.lineAt(e).number - this.doc.lineAt(t).number + 1;
    return this.lineWrapping && (i += Math.max(0, Math.ceil((e - t - i * this.lineLength * 0.5) / this.lineLength))), this.lineHeight * i;
  }
  heightForLine(t) {
    return this.lineWrapping ? (1 + Math.max(0, Math.ceil((t - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight : this.lineHeight;
  }
  setDoc(t) {
    return this.doc = t, this;
  }
  mustRefreshForWrapping(t) {
    return L1.indexOf(t) > -1 != this.lineWrapping;
  }
  mustRefreshForHeights(t) {
    let e = !1;
    for (let i = 0; i < t.length; i++) {
      let s = t[i];
      s < 0 ? i++ : this.heightSamples[Math.floor(s * 10)] || (e = !0, this.heightSamples[Math.floor(s * 10)] = !0);
    }
    return e;
  }
  refresh(t, e, i, s, a, u) {
    let c = L1.indexOf(t) > -1, h = Math.abs(e - this.lineHeight) > 0.3 || this.lineWrapping != c || Math.abs(i - this.charWidth) > 0.1;
    if (this.lineWrapping = c, this.lineHeight = e, this.charWidth = i, this.textHeight = s, this.lineLength = a, h) {
      this.heightSamples = {};
      for (let d = 0; d < u.length; d++) {
        let p = u[d];
        p < 0 ? d++ : this.heightSamples[Math.floor(p * 10)] = !0;
      }
    }
    return h;
  }
}
class vk {
  constructor(t, e) {
    this.from = t, this.heights = e, this.index = 0;
  }
  get more() {
    return this.index < this.heights.length;
  }
}
class Ci {
  /**
  @internal
  */
  constructor(t, e, i, s, a) {
    this.from = t, this.length = e, this.top = i, this.height = s, this._content = a;
  }
  /**
  The type of element this is. When querying lines, this may be
  an array of all the blocks that make up the line.
  */
  get type() {
    return typeof this._content == "number" ? we.Text : Array.isArray(this._content) ? this._content : this._content.type;
  }
  /**
  The end of the element as a document position.
  */
  get to() {
    return this.from + this.length;
  }
  /**
  The bottom position of the element.
  */
  get bottom() {
    return this.top + this.height;
  }
  /**
  If this is a widget block, this will return the widget
  associated with it.
  */
  get widget() {
    return this._content instanceof Bl ? this._content.widget : null;
  }
  /**
  If this is a textblock, this holds the number of line breaks
  that appear in widgets inside the block.
  */
  get widgetLineBreaks() {
    return typeof this._content == "number" ? this._content : 0;
  }
  /**
  @internal
  */
  join(t) {
    let e = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(t._content) ? t._content : [t]);
    return new Ci(this.from, this.length + t.length, this.top, this.height + t.height, e);
  }
}
var Wt = /* @__PURE__ */ (function(l) {
  return l[l.ByPos = 0] = "ByPos", l[l.ByHeight = 1] = "ByHeight", l[l.ByPosNoHeight = 2] = "ByPosNoHeight", l;
})(Wt || (Wt = {}));
const Su = 1e-3;
class Le {
  constructor(t, e, i = 2) {
    this.length = t, this.height = e, this.flags = i;
  }
  get outdated() {
    return (this.flags & 2) > 0;
  }
  set outdated(t) {
    this.flags = (t ? 2 : 0) | this.flags & -3;
  }
  setHeight(t) {
    this.height != t && (Math.abs(this.height - t) > Su && (Hs = !0), this.height = t);
  }
  // Base case is to replace a leaf node, which simply builds a tree
  // from the new nodes and returns that (HeightMapBranch and
  // HeightMapGap override this to actually use from/to)
  replace(t, e, i) {
    return Le.of(i);
  }
  // Again, these are base cases, and are overridden for branch and gap nodes.
  decomposeLeft(t, e) {
    e.push(this);
  }
  decomposeRight(t, e) {
    e.push(this);
  }
  applyChanges(t, e, i, s) {
    let a = this, u = i.doc;
    for (let c = s.length - 1; c >= 0; c--) {
      let { fromA: h, toA: d, fromB: p, toB: y } = s[c], b = a.lineAt(h, Wt.ByPosNoHeight, i.setDoc(e), 0, 0), S = b.to >= d ? b : a.lineAt(d, Wt.ByPosNoHeight, i, 0, 0);
      for (y += S.to - d, d = S.to; c > 0 && b.from <= s[c - 1].toA; )
        h = s[c - 1].fromA, p = s[c - 1].fromB, c--, h < b.from && (b = a.lineAt(h, Wt.ByPosNoHeight, i, 0, 0));
      p += b.from - h, h = b.from;
      let w = Rm.build(i.setDoc(u), t, p, y);
      a = Lu(a, a.replace(h, d, w));
    }
    return a.updateHeight(i, 0);
  }
  static empty() {
    return new ii(0, 0, 0);
  }
  // nodes uses null values to indicate the position of line breaks.
  // There are never line breaks at the start or end of the array, or
  // two line breaks next to each other, and the array isn't allowed
  // to be empty (same restrictions as return value from the builder).
  static of(t) {
    if (t.length == 1)
      return t[0];
    let e = 0, i = t.length, s = 0, a = 0;
    for (; ; )
      if (e == i)
        if (s > a * 2) {
          let c = t[e - 1];
          c.break ? t.splice(--e, 1, c.left, null, c.right) : t.splice(--e, 1, c.left, c.right), i += 1 + c.break, s -= c.size;
        } else if (a > s * 2) {
          let c = t[i];
          c.break ? t.splice(i, 1, c.left, null, c.right) : t.splice(i, 1, c.left, c.right), i += 2 + c.break, a -= c.size;
        } else
          break;
      else if (s < a) {
        let c = t[e++];
        c && (s += c.size);
      } else {
        let c = t[--i];
        c && (a += c.size);
      }
    let u = 0;
    return t[e - 1] == null ? (u = 1, e--) : t[e] == null && (u = 1, i++), new xk(Le.of(t.slice(0, e)), u, Le.of(t.slice(i)));
  }
}
function Lu(l, t) {
  return l == t ? l : (l.constructor != t.constructor && (Hs = !0), t);
}
Le.prototype.size = 1;
const Sk = /* @__PURE__ */ ft.replace({});
class oS extends Le {
  constructor(t, e, i) {
    super(t, e), this.deco = i, this.spaceAbove = 0;
  }
  mainBlock(t, e) {
    return new Ci(e, this.length, t + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0);
  }
  blockAt(t, e, i, s) {
    return this.spaceAbove && t < i + this.spaceAbove ? new Ci(s, 0, i, this.spaceAbove, Sk) : this.mainBlock(i, s);
  }
  lineAt(t, e, i, s, a) {
    let u = this.mainBlock(s, a);
    return this.spaceAbove ? this.blockAt(0, i, s, a).join(u) : u;
  }
  forEachLine(t, e, i, s, a, u) {
    t <= a + this.length && e >= a && u(this.lineAt(0, Wt.ByPos, i, s, a));
  }
  setMeasuredHeight(t) {
    let e = t.heights[t.index++];
    e < 0 ? (this.spaceAbove = -e, e = t.heights[t.index++]) : this.spaceAbove = 0, this.setHeight(e);
  }
  updateHeight(t, e = 0, i = !1, s) {
    return s && s.from <= e && s.more && this.setMeasuredHeight(s), this.outdated = !1, this;
  }
  toString() {
    return `block(${this.length})`;
  }
}
class ii extends oS {
  constructor(t, e, i) {
    super(t, e, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = i;
  }
  mainBlock(t, e) {
    return new Ci(e, this.length, t + this.spaceAbove, this.height - this.spaceAbove, this.breaks);
  }
  replace(t, e, i) {
    let s = i[0];
    return i.length == 1 && (s instanceof ii || s instanceof ve && s.flags & 4) && Math.abs(this.length - s.length) < 10 ? (s instanceof ve ? s = new ii(s.length, this.height, this.spaceAbove) : s.height = this.height, this.outdated || (s.outdated = !1), s) : Le.of(i);
  }
  updateHeight(t, e = 0, i = !1, s) {
    return s && s.from <= e && s.more ? this.setMeasuredHeight(s) : (i || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, t.heightForLine(this.length - this.collapsed)) + this.breaks * t.lineHeight)), this.outdated = !1, this;
  }
  toString() {
    return `line(${this.length}${this.collapsed ? -this.collapsed : ""}${this.widgetHeight ? ":" + this.widgetHeight : ""})`;
  }
}
class ve extends Le {
  constructor(t) {
    super(t, 0);
  }
  heightMetrics(t, e) {
    let i = t.doc.lineAt(e).number, s = t.doc.lineAt(e + this.length).number, a = s - i + 1, u, c = 0;
    if (t.lineWrapping) {
      let h = Math.min(this.height, t.lineHeight * a);
      u = h / a, this.length > a + 1 && (c = (this.height - h) / (this.length - a - 1));
    } else
      u = this.height / a;
    return { firstLine: i, lastLine: s, perLine: u, perChar: c };
  }
  blockAt(t, e, i, s) {
    let { firstLine: a, lastLine: u, perLine: c, perChar: h } = this.heightMetrics(e, s);
    if (e.lineWrapping) {
      let d = s + (t < e.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (t - i) / this.height)) * this.length)), p = e.doc.lineAt(d), y = c + p.length * h, b = Math.max(i, t - y / 2);
      return new Ci(p.from, p.length, b, y, 0);
    } else {
      let d = Math.max(0, Math.min(u - a, Math.floor((t - i) / c))), { from: p, length: y } = e.doc.line(a + d);
      return new Ci(p, y, i + c * d, c, 0);
    }
  }
  lineAt(t, e, i, s, a) {
    if (e == Wt.ByHeight)
      return this.blockAt(t, i, s, a);
    if (e == Wt.ByPosNoHeight) {
      let { from: S, to: w } = i.doc.lineAt(t);
      return new Ci(S, w - S, 0, 0, 0);
    }
    let { firstLine: u, perLine: c, perChar: h } = this.heightMetrics(i, a), d = i.doc.lineAt(t), p = c + d.length * h, y = d.number - u, b = s + c * y + h * (d.from - a - y);
    return new Ci(d.from, d.length, Math.max(s, Math.min(b, s + this.height - p)), p, 0);
  }
  forEachLine(t, e, i, s, a, u) {
    t = Math.max(t, a), e = Math.min(e, a + this.length);
    let { firstLine: c, perLine: h, perChar: d } = this.heightMetrics(i, a);
    for (let p = t, y = s; p <= e; ) {
      let b = i.doc.lineAt(p);
      if (p == t) {
        let w = b.number - c;
        y += h * w + d * (t - a - w);
      }
      let S = h + d * b.length;
      u(new Ci(b.from, b.length, y, S, 0)), y += S, p = b.to + 1;
    }
  }
  replace(t, e, i) {
    let s = this.length - e;
    if (s > 0) {
      let a = i[i.length - 1];
      a instanceof ve ? i[i.length - 1] = new ve(a.length + s) : i.push(null, new ve(s - 1));
    }
    if (t > 0) {
      let a = i[0];
      a instanceof ve ? i[0] = new ve(t + a.length) : i.unshift(new ve(t - 1), null);
    }
    return Le.of(i);
  }
  decomposeLeft(t, e) {
    e.push(new ve(t - 1), null);
  }
  decomposeRight(t, e) {
    e.push(null, new ve(this.length - t - 1));
  }
  updateHeight(t, e = 0, i = !1, s) {
    let a = e + this.length;
    if (s && s.from <= e + this.length && s.more) {
      let u = [], c = Math.max(e, s.from), h = -1;
      for (s.from > e && u.push(new ve(s.from - e - 1).updateHeight(t, e)); c <= a && s.more; ) {
        let p = t.doc.lineAt(c).length;
        u.length && u.push(null);
        let y = s.heights[s.index++], b = 0;
        y < 0 && (b = -y, y = s.heights[s.index++]), h == -1 ? h = y : Math.abs(y - h) >= Su && (h = -2);
        let S = new ii(p, y, b);
        S.outdated = !1, u.push(S), c += p + 1;
      }
      c <= a && u.push(null, new ve(a - c).updateHeight(t, c));
      let d = Le.of(u);
      return (h < 0 || Math.abs(d.height - this.height) >= Su || Math.abs(h - this.heightMetrics(t, e).perLine) >= Su) && (Hs = !0), Lu(this, d);
    } else (i || this.outdated) && (this.setHeight(t.heightForGap(e, e + this.length)), this.outdated = !1);
    return this;
  }
  toString() {
    return `gap(${this.length})`;
  }
}
class xk extends Le {
  constructor(t, e, i) {
    super(t.length + e + i.length, t.height + i.height, e | (t.outdated || i.outdated ? 2 : 0)), this.left = t, this.right = i, this.size = t.size + i.size;
  }
  get break() {
    return this.flags & 1;
  }
  blockAt(t, e, i, s) {
    let a = i + this.left.height;
    return t < a ? this.left.blockAt(t, e, i, s) : this.right.blockAt(t, e, a, s + this.left.length + this.break);
  }
  lineAt(t, e, i, s, a) {
    let u = s + this.left.height, c = a + this.left.length + this.break, h = e == Wt.ByHeight ? t < u : t < c, d = h ? this.left.lineAt(t, e, i, s, a) : this.right.lineAt(t, e, i, u, c);
    if (this.break || (h ? d.to < c : d.from > c))
      return d;
    let p = e == Wt.ByPosNoHeight ? Wt.ByPosNoHeight : Wt.ByPos;
    return h ? d.join(this.right.lineAt(c, p, i, u, c)) : this.left.lineAt(c, p, i, s, a).join(d);
  }
  forEachLine(t, e, i, s, a, u) {
    let c = s + this.left.height, h = a + this.left.length + this.break;
    if (this.break)
      t < h && this.left.forEachLine(t, e, i, s, a, u), e >= h && this.right.forEachLine(t, e, i, c, h, u);
    else {
      let d = this.lineAt(h, Wt.ByPos, i, s, a);
      t < d.from && this.left.forEachLine(t, d.from - 1, i, s, a, u), d.to >= t && d.from <= e && u(d), e > d.to && this.right.forEachLine(d.to + 1, e, i, c, h, u);
    }
  }
  replace(t, e, i) {
    let s = this.left.length + this.break;
    if (e < s)
      return this.balanced(this.left.replace(t, e, i), this.right);
    if (t > this.left.length)
      return this.balanced(this.left, this.right.replace(t - s, e - s, i));
    let a = [];
    t > 0 && this.decomposeLeft(t, a);
    let u = a.length;
    for (let c of i)
      a.push(c);
    if (t > 0 && H1(a, u - 1), e < this.length) {
      let c = a.length;
      this.decomposeRight(e, a), H1(a, c);
    }
    return Le.of(a);
  }
  decomposeLeft(t, e) {
    let i = this.left.length;
    if (t <= i)
      return this.left.decomposeLeft(t, e);
    e.push(this.left), this.break && (i++, t >= i && e.push(null)), t > i && this.right.decomposeLeft(t - i, e);
  }
  decomposeRight(t, e) {
    let i = this.left.length, s = i + this.break;
    if (t >= s)
      return this.right.decomposeRight(t - s, e);
    t < i && this.left.decomposeRight(t, e), this.break && t < s && e.push(null), e.push(this.right);
  }
  balanced(t, e) {
    return t.size > 2 * e.size || e.size > 2 * t.size ? Le.of(this.break ? [t, null, e] : [t, e]) : (this.left = Lu(this.left, t), this.right = Lu(this.right, e), this.setHeight(t.height + e.height), this.outdated = t.outdated || e.outdated, this.size = t.size + e.size, this.length = t.length + this.break + e.length, this);
  }
  updateHeight(t, e = 0, i = !1, s) {
    let { left: a, right: u } = this, c = e + a.length + this.break, h = null;
    return s && s.from <= e + a.length && s.more ? h = a = a.updateHeight(t, e, i, s) : a.updateHeight(t, e, i), s && s.from <= c + u.length && s.more ? h = u = u.updateHeight(t, c, i, s) : u.updateHeight(t, c, i), h ? this.balanced(a, u) : (this.height = this.left.height + this.right.height, this.outdated = !1, this);
  }
  toString() {
    return this.left + (this.break ? " " : "-") + this.right;
  }
}
function H1(l, t) {
  let e, i;
  l[t] == null && (e = l[t - 1]) instanceof ve && (i = l[t + 1]) instanceof ve && l.splice(t - 1, 3, new ve(e.length + 1 + i.length));
}
const wk = 5;
class Rm {
  constructor(t, e) {
    this.pos = t, this.oracle = e, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = t;
  }
  get isCovered() {
    return this.covering && this.nodes[this.nodes.length - 1] == this.covering;
  }
  span(t, e) {
    if (this.lineStart > -1) {
      let i = Math.min(e, this.lineEnd), s = this.nodes[this.nodes.length - 1];
      s instanceof ii ? s.length += i - this.pos : (i > this.pos || !this.isCovered) && this.nodes.push(new ii(i - this.pos, -1, 0)), this.writtenTo = i, e > i && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1);
    }
    this.pos = e;
  }
  point(t, e, i) {
    if (t < e || i.heightRelevant) {
      let s = i.widget ? i.widget.estimatedHeight : 0, a = i.widget ? i.widget.lineBreaks : 0;
      s < 0 && (s = this.oracle.lineHeight);
      let u = e - t;
      i.block ? this.addBlock(new oS(u, s, i)) : (u || a || s >= wk) && this.addLineDeco(s, a, u);
    } else e > t && this.span(t, e);
    this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to);
  }
  enterLine() {
    if (this.lineStart > -1)
      return;
    let { from: t, to: e } = this.oracle.doc.lineAt(this.pos);
    this.lineStart = t, this.lineEnd = e, this.writtenTo < t && ((this.writtenTo < t - 1 || this.nodes[this.nodes.length - 1] == null) && this.nodes.push(this.blankContent(this.writtenTo, t - 1)), this.nodes.push(null)), this.pos > t && this.nodes.push(new ii(this.pos - t, -1, 0)), this.writtenTo = this.pos;
  }
  blankContent(t, e) {
    let i = new ve(e - t);
    return this.oracle.doc.lineAt(t).to == e && (i.flags |= 4), i;
  }
  ensureLine() {
    this.enterLine();
    let t = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
    if (t instanceof ii)
      return t;
    let e = new ii(0, -1, 0);
    return this.nodes.push(e), e;
  }
  addBlock(t) {
    this.enterLine();
    let e = t.deco;
    e && e.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(t), this.writtenTo = this.pos = this.pos + t.length, e && e.endSide > 0 && (this.covering = t);
  }
  addLineDeco(t, e, i) {
    let s = this.ensureLine();
    s.length += i, s.collapsed += i, s.widgetHeight = Math.max(s.widgetHeight, t), s.breaks += e, this.writtenTo = this.pos = this.pos + i;
  }
  finish(t) {
    let e = this.nodes.length == 0 ? null : this.nodes[this.nodes.length - 1];
    this.lineStart > -1 && !(e instanceof ii) && !this.isCovered ? this.nodes.push(new ii(0, -1, 0)) : (this.writtenTo < this.pos || e == null) && this.nodes.push(this.blankContent(this.writtenTo, this.pos));
    let i = t;
    for (let s of this.nodes)
      s instanceof ii && s.updateHeight(this.oracle, i), i += s ? s.length : 1;
    return this.nodes;
  }
  // Always called with a region that on both sides either stretches
  // to a line break or the end of the document.
  // The returned array uses null to indicate line breaks, but never
  // starts or ends in a line break, or has multiple line breaks next
  // to each other.
  static build(t, e, i, s) {
    let a = new Rm(i, t);
    return Mt.spans(e, i, s, a, 0), a.finish(i);
  }
}
function Ak(l, t, e) {
  let i = new Ck();
  return Mt.compare(l, t, e, i, 0), i.changes;
}
class Ck {
  constructor() {
    this.changes = [];
  }
  compareRange() {
  }
  comparePoint(t, e, i, s) {
    (t < e || i && i.heightRelevant || s && s.heightRelevant) && Es(t, e, this.changes, 5);
  }
}
function kk(l, t) {
  let e = l.getBoundingClientRect(), i = l.ownerDocument, s = i.defaultView || window, a = Math.max(0, e.left), u = Math.min(s.innerWidth, e.right), c = Math.max(0, e.top), h = Math.min(s.innerHeight, e.bottom);
  for (let d = l.parentNode; d && d != i.body; )
    if (d.nodeType == 1) {
      let p = d, y = window.getComputedStyle(p);
      if ((p.scrollHeight > p.clientHeight || p.scrollWidth > p.clientWidth) && y.overflow != "visible") {
        let b = p.getBoundingClientRect();
        a = Math.max(a, b.left), u = Math.min(u, b.right), c = Math.max(c, b.top), h = Math.min(d == l.parentNode ? s.innerHeight : h, b.bottom);
      }
      d = y.position == "absolute" || y.position == "fixed" ? p.offsetParent : p.parentNode;
    } else if (d.nodeType == 11)
      d = d.host;
    else
      break;
  return {
    left: a - e.left,
    right: Math.max(a, u) - e.left,
    top: c - (e.top + t),
    bottom: Math.max(c, h) - (e.top + t)
  };
}
function Mk(l) {
  let t = l.getBoundingClientRect(), e = l.ownerDocument.defaultView || window;
  return t.left < e.innerWidth && t.right > 0 && t.top < e.innerHeight && t.bottom > 0;
}
function Tk(l, t) {
  let e = l.getBoundingClientRect();
  return {
    left: 0,
    right: e.right - e.left,
    top: t,
    bottom: e.bottom - (e.top + t)
  };
}
class Ih {
  constructor(t, e, i, s) {
    this.from = t, this.to = e, this.size = i, this.displaySize = s;
  }
  static same(t, e) {
    if (t.length != e.length)
      return !1;
    for (let i = 0; i < t.length; i++) {
      let s = t[i], a = e[i];
      if (s.from != a.from || s.to != a.to || s.size != a.size)
        return !1;
    }
    return !0;
  }
  draw(t, e) {
    return ft.replace({
      widget: new Ek(this.displaySize * (e ? t.scaleY : t.scaleX), e)
    }).range(this.from, this.to);
  }
}
class Ek extends Pi {
  constructor(t, e) {
    super(), this.size = t, this.vertical = e;
  }
  eq(t) {
    return t.size == this.size && t.vertical == this.vertical;
  }
  toDOM() {
    let t = document.createElement("div");
    return this.vertical ? t.style.height = this.size + "px" : (t.style.width = this.size + "px", t.style.height = "2px", t.style.display = "inline-block"), t;
  }
  get estimatedHeight() {
    return this.vertical ? this.size : -1;
  }
}
class _1 {
  constructor(t, e) {
    this.view = t, this.state = e, this.pixelViewport = { left: 0, right: window.innerWidth, top: 0, bottom: 0 }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = U1, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = Yt.LTR, this.visibleRanges = [], this.mustEnforceCursorAssoc = !1;
    let i = e.facet(Tm).some((s) => typeof s != "function" && s.class == "cm-lineWrapping");
    this.heightOracle = new bk(i), this.stateDeco = V1(e), this.heightMap = Le.empty().applyChanges(this.stateDeco, Rt.empty, this.heightOracle.setDoc(e.doc), [new pi(0, 0, 0, e.doc.length)]);
    for (let s = 0; s < 2 && (this.viewport = this.getViewport(0, null), !!this.updateForViewport()); s++)
      ;
    this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = ft.set(this.lineGaps.map((s) => s.draw(this, !1))), this.scrollParent = t.scrollDOM, this.computeVisibleRanges();
  }
  updateForViewport() {
    let t = [this.viewport], { main: e } = this.state.selection;
    for (let i = 0; i <= 1; i++) {
      let s = i ? e.head : e.anchor;
      if (!t.some(({ from: a, to: u }) => s >= a && s <= u)) {
        let { from: a, to: u } = this.lineBlockAt(s);
        t.push(new Jo(a, u));
      }
    }
    return this.viewports = t.sort((i, s) => i.from - s.from), this.updateScaler();
  }
  updateScaler() {
    let t = this.scaler;
    return this.scaler = this.heightMap.height <= 7e6 ? U1 : new Bm(this.heightOracle, this.heightMap, this.viewports), t.eq(this.scaler) ? 0 : 2;
  }
  updateViewportLines() {
    this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (t) => {
      this.viewportLines.push(Zr(t, this.scaler));
    });
  }
  update(t, e = null) {
    this.state = t.state;
    let i = this.stateDeco;
    this.stateDeco = V1(this.state);
    let s = t.changedRanges, a = pi.extendWithRanges(s, Ak(i, this.stateDeco, t ? t.changes : oe.empty(this.state.doc.length))), u = this.heightMap.height, c = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
    z1(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, t.startState.doc, this.heightOracle.setDoc(this.state.doc), a), (this.heightMap.height != u || Hs) && (t.flags |= 2), c ? (this.scrollAnchorPos = t.changes.mapPos(c.from, -1), this.scrollAnchorHeight = c.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = u);
    let h = a.length ? this.mapViewport(this.viewport, t.changes) : this.viewport;
    (e && (e.range.head < h.from || e.range.head > h.to) || !this.viewportIsAppropriate(h)) && (h = this.getViewport(0, e));
    let d = h.from != this.viewport.from || h.to != this.viewport.to;
    this.viewport = h, t.flags |= this.updateForViewport(), (d || !t.changes.empty || t.flags & 2) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, t.changes))), t.flags |= this.computeVisibleRanges(t.changes), e && (this.scrollTarget = e), !this.mustEnforceCursorAssoc && (t.selectionSet || t.focusChanged) && t.view.lineWrapping && t.state.selection.main.empty && t.state.selection.main.assoc && !t.state.facet(jv) && (this.mustEnforceCursorAssoc = !0);
  }
  measure() {
    let { view: t } = this, e = t.contentDOM, i = window.getComputedStyle(e), s = this.heightOracle, a = i.whiteSpace;
    this.defaultTextDirection = i.direction == "rtl" ? Yt.RTL : Yt.LTR;
    let u = this.heightOracle.mustRefreshForWrapping(a) || this.mustMeasureContent === "refresh", c = e.getBoundingClientRect(), h = u || this.mustMeasureContent || this.contentDOMHeight != c.height;
    this.contentDOMHeight = c.height, this.mustMeasureContent = !1;
    let d = 0, p = 0;
    if (c.width && c.height) {
      let { scaleX: T, scaleY: H } = Av(e, c);
      (T > 5e-3 && Math.abs(this.scaleX - T) > 5e-3 || H > 5e-3 && Math.abs(this.scaleY - H) > 5e-3) && (this.scaleX = T, this.scaleY = H, d |= 16, u = h = !0);
    }
    let y = (parseInt(i.paddingTop) || 0) * this.scaleY, b = (parseInt(i.paddingBottom) || 0) * this.scaleY;
    (this.paddingTop != y || this.paddingBottom != b) && (this.paddingTop = y, this.paddingBottom = b, d |= 18), this.editorWidth != t.scrollDOM.clientWidth && (s.lineWrapping && (h = !0), this.editorWidth = t.scrollDOM.clientWidth, d |= 16);
    let S = Cv(this.view.contentDOM, !1).y;
    S != this.scrollParent && (this.scrollParent = S, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
    let w = this.getScrollOffset();
    this.scrollOffset != w && (this.scrollAnchorHeight = -1, this.scrollOffset = w), this.scrolledToBottom = Mv(this.scrollParent || t.win);
    let A = (this.printing ? Tk : kk)(e, this.paddingTop), k = A.top - this.pixelViewport.top, O = A.bottom - this.pixelViewport.bottom;
    this.pixelViewport = A;
    let U = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
    if (U != this.inView && (this.inView = U, U && (h = !0)), !this.inView && !this.scrollTarget && !Mk(t.dom))
      return 0;
    let V = c.width;
    if ((this.contentDOMWidth != V || this.editorHeight != t.scrollDOM.clientHeight) && (this.contentDOMWidth = c.width, this.editorHeight = t.scrollDOM.clientHeight, d |= 16), h) {
      let T = t.docView.measureVisibleLineHeights(this.viewport);
      if (s.mustRefreshForHeights(T) && (u = !0), u || s.lineWrapping && Math.abs(V - this.contentDOMWidth) > s.charWidth) {
        let { lineHeight: H, charWidth: R, textHeight: P } = t.docView.measureTextSize();
        u = H > 0 && s.refresh(a, H, R, P, Math.max(5, V / R), T), u && (t.docView.minWidth = 0, d |= 16);
      }
      k > 0 && O > 0 ? p = Math.max(k, O) : k < 0 && O < 0 && (p = Math.min(k, O)), z1();
      for (let H of this.viewports) {
        let R = H.from == this.viewport.from ? T : t.docView.measureVisibleLineHeights(H);
        this.heightMap = (u ? Le.empty().applyChanges(this.stateDeco, Rt.empty, this.heightOracle, [new pi(0, 0, 0, t.state.doc.length)]) : this.heightMap).updateHeight(s, 0, u, new vk(H.from, R));
      }
      Hs && (d |= 2);
    }
    let Z = !this.viewportIsAppropriate(this.viewport, p) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
    return Z && (d & 2 && (d |= this.updateScaler()), this.viewport = this.getViewport(p, this.scrollTarget), d |= this.updateForViewport()), (d & 2 || Z) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(u ? [] : this.lineGaps, t)), d |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, t.docView.enforceCursorAssoc()), d;
  }
  get visibleTop() {
    return this.scaler.fromDOM(this.pixelViewport.top);
  }
  get visibleBottom() {
    return this.scaler.fromDOM(this.pixelViewport.bottom);
  }
  getViewport(t, e) {
    let i = 0.5 - Math.max(-0.5, Math.min(0.5, t / 1e3 / 2)), s = this.heightMap, a = this.heightOracle, { visibleTop: u, visibleBottom: c } = this, h = new Jo(s.lineAt(u - i * 1e3, Wt.ByHeight, a, 0, 0).from, s.lineAt(c + (1 - i) * 1e3, Wt.ByHeight, a, 0, 0).to);
    if (e) {
      let { head: d } = e.range;
      if (d < h.from || d > h.to) {
        let p = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top), y = s.lineAt(d, Wt.ByPos, a, 0, 0), b;
        e.y == "center" ? b = (y.top + y.bottom) / 2 - p / 2 : e.y == "start" || e.y == "nearest" && d < h.from ? b = y.top : b = y.bottom - p, h = new Jo(s.lineAt(b - 1e3 / 2, Wt.ByHeight, a, 0, 0).from, s.lineAt(b + p + 1e3 / 2, Wt.ByHeight, a, 0, 0).to);
      }
    }
    return h;
  }
  mapViewport(t, e) {
    let i = e.mapPos(t.from, -1), s = e.mapPos(t.to, 1);
    return new Jo(this.heightMap.lineAt(i, Wt.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(s, Wt.ByPos, this.heightOracle, 0, 0).to);
  }
  // Checks if a given viewport covers the visible part of the
  // document and not too much beyond that.
  viewportIsAppropriate({ from: t, to: e }, i = 0) {
    if (!this.inView)
      return !0;
    let { top: s } = this.heightMap.lineAt(t, Wt.ByPos, this.heightOracle, 0, 0), { bottom: a } = this.heightMap.lineAt(e, Wt.ByPos, this.heightOracle, 0, 0), { visibleTop: u, visibleBottom: c } = this;
    return (t == 0 || s <= u - Math.max(10, Math.min(
      -i,
      250
      /* VP.MaxCoverMargin */
    ))) && (e == this.state.doc.length || a >= c + Math.max(10, Math.min(
      i,
      250
      /* VP.MaxCoverMargin */
    ))) && s > u - 2 * 1e3 && a < c + 2 * 1e3;
  }
  mapLineGaps(t, e) {
    if (!t.length || e.empty)
      return t;
    let i = [];
    for (let s of t)
      e.touchesRange(s.from, s.to) || i.push(new Ih(e.mapPos(s.from), e.mapPos(s.to), s.size, s.displaySize));
    return i;
  }
  // Computes positions in the viewport where the start or end of a
  // line should be hidden, trying to reuse existing line gaps when
  // appropriate to avoid unneccesary redraws.
  // Uses crude character-counting for the positioning and sizing,
  // since actual DOM coordinates aren't always available and
  // predictable. Relies on generous margins (see LG.Margin) to hide
  // the artifacts this might produce from the user.
  ensureLineGaps(t, e) {
    let i = this.heightOracle.lineWrapping, s = i ? 1e4 : 2e3, a = s >> 1, u = s << 1;
    if (this.defaultTextDirection != Yt.LTR && !i)
      return [];
    let c = [], h = (p, y, b, S) => {
      if (y - p < a)
        return;
      let w = this.state.selection.main, A = [w.from];
      w.empty || A.push(w.to);
      for (let O of A)
        if (O > p && O < y) {
          h(p, O - 10, b, S), h(O + 10, y, b, S);
          return;
        }
      let k = Ok(t, (O) => O.from >= b.from && O.to <= b.to && Math.abs(O.from - p) < a && Math.abs(O.to - y) < a && !A.some((U) => O.from < U && O.to > U));
      if (!k) {
        if (y < b.to && e && i && e.visibleRanges.some((V) => V.from <= y && V.to >= y)) {
          let V = e.moveToLineBoundary(G.cursor(y), !1, !0).head;
          V > p && (y = V);
        }
        let O = this.gapSize(b, p, y, S), U = i || O < 2e6 ? O : 2e6;
        k = new Ih(p, y, O, U);
      }
      c.push(k);
    }, d = (p) => {
      if (p.length < u || p.type != we.Text)
        return;
      let y = Dk(p.from, p.to, this.stateDeco);
      if (y.total < u)
        return;
      let b = this.scrollTarget ? this.scrollTarget.range.head : null, S, w;
      if (i) {
        let A = s / this.heightOracle.lineLength * this.heightOracle.lineHeight, k, O;
        if (b != null) {
          let U = eu(y, b), V = ((this.visibleBottom - this.visibleTop) / 2 + A) / p.height;
          k = U - V, O = U + V;
        } else
          k = (this.visibleTop - p.top - A) / p.height, O = (this.visibleBottom - p.top + A) / p.height;
        S = tu(y, k), w = tu(y, O);
      } else {
        let A = y.total * this.heightOracle.charWidth, k = s * this.heightOracle.charWidth, O = 0;
        if (A > 2e6)
          for (let H of t)
            H.from >= p.from && H.from < p.to && H.size != H.displaySize && H.from * this.heightOracle.charWidth + O < this.pixelViewport.left && (O = H.size - H.displaySize);
        let U = this.pixelViewport.left + O, V = this.pixelViewport.right + O, Z, T;
        if (b != null) {
          let H = eu(y, b), R = ((V - U) / 2 + k) / A;
          Z = H - R, T = H + R;
        } else
          Z = (U - k) / A, T = (V + k) / A;
        S = tu(y, Z), w = tu(y, T);
      }
      S > p.from && h(p.from, S, p, y), w < p.to && h(w, p.to, p, y);
    };
    for (let p of this.viewportLines)
      Array.isArray(p.type) ? p.type.forEach(d) : d(p);
    return c;
  }
  gapSize(t, e, i, s) {
    let a = eu(s, i) - eu(s, e);
    return this.heightOracle.lineWrapping ? t.height * a : s.total * this.heightOracle.charWidth * a;
  }
  updateLineGaps(t) {
    Ih.same(t, this.lineGaps) || (this.lineGaps = t, this.lineGapDeco = ft.set(t.map((e) => e.draw(this, this.heightOracle.lineWrapping))));
  }
  computeVisibleRanges(t) {
    let e = this.stateDeco;
    this.lineGaps.length && (e = e.concat(this.lineGapDeco));
    let i = [];
    Mt.spans(e, this.viewport.from, this.viewport.to, {
      span(a, u) {
        i.push({ from: a, to: u });
      },
      point() {
      }
    }, 20);
    let s = 0;
    if (i.length != this.visibleRanges.length)
      s = 12;
    else
      for (let a = 0; a < i.length && !(s & 8); a++) {
        let u = this.visibleRanges[a], c = i[a];
        (u.from != c.from || u.to != c.to) && (s |= 4, t && t.mapPos(u.from, -1) == c.from && t.mapPos(u.to, 1) == c.to || (s |= 8));
      }
    return this.visibleRanges = i, s;
  }
  lineBlockAt(t) {
    return t >= this.viewport.from && t <= this.viewport.to && this.viewportLines.find((e) => e.from <= t && e.to >= t) || Zr(this.heightMap.lineAt(t, Wt.ByPos, this.heightOracle, 0, 0), this.scaler);
  }
  lineBlockAtHeight(t) {
    return t >= this.viewportLines[0].top && t <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((e) => e.top <= t && e.bottom >= t) || Zr(this.heightMap.lineAt(this.scaler.fromDOM(t), Wt.ByHeight, this.heightOracle, 0, 0), this.scaler);
  }
  getScrollOffset() {
    return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY;
  }
  scrollAnchorAt(t) {
    let e = this.lineBlockAtHeight(t + 8);
    return e.from >= this.viewport.from || this.viewportLines[0].top - t > 200 ? e : this.viewportLines[0];
  }
  elementAtHeight(t) {
    return Zr(this.heightMap.blockAt(this.scaler.fromDOM(t), this.heightOracle, 0, 0), this.scaler);
  }
  get docHeight() {
    return this.scaler.toDOM(this.heightMap.height);
  }
  get contentHeight() {
    return this.docHeight + this.paddingTop + this.paddingBottom;
  }
}
class Jo {
  constructor(t, e) {
    this.from = t, this.to = e;
  }
}
function Dk(l, t, e) {
  let i = [], s = l, a = 0;
  return Mt.spans(e, l, t, {
    span() {
    },
    point(u, c) {
      u > s && (i.push({ from: s, to: u }), a += u - s), s = c;
    }
  }, 20), s < t && (i.push({ from: s, to: t }), a += t - s), { total: a, ranges: i };
}
function tu({ total: l, ranges: t }, e) {
  if (e <= 0)
    return t[0].from;
  if (e >= 1)
    return t[t.length - 1].to;
  let i = Math.floor(l * e);
  for (let s = 0; ; s++) {
    let { from: a, to: u } = t[s], c = u - a;
    if (i <= c)
      return a + i;
    i -= c;
  }
}
function eu(l, t) {
  let e = 0;
  for (let { from: i, to: s } of l.ranges) {
    if (t <= s) {
      e += t - i;
      break;
    }
    e += s - i;
  }
  return e / l.total;
}
function Ok(l, t) {
  for (let e of l)
    if (t(e))
      return e;
}
const U1 = {
  toDOM(l) {
    return l;
  },
  fromDOM(l) {
    return l;
  },
  scale: 1,
  eq(l) {
    return l == this;
  }
};
function V1(l) {
  let t = l.facet(ic).filter((i) => typeof i != "function"), e = l.facet(Em).filter((i) => typeof i != "function");
  return e.length && t.push(Mt.join(e)), t;
}
class Bm {
  constructor(t, e, i) {
    let s = 0, a = 0, u = 0;
    this.viewports = i.map(({ from: c, to: h }) => {
      let d = e.lineAt(c, Wt.ByPos, t, 0, 0).top, p = e.lineAt(h, Wt.ByPos, t, 0, 0).bottom;
      return s += p - d, { from: c, to: h, top: d, bottom: p, domTop: 0, domBottom: 0 };
    }), this.scale = (7e6 - s) / (e.height - s);
    for (let c of this.viewports)
      c.domTop = u + (c.top - a) * this.scale, u = c.domBottom = c.domTop + (c.bottom - c.top), a = c.bottom;
  }
  toDOM(t) {
    for (let e = 0, i = 0, s = 0; ; e++) {
      let a = e < this.viewports.length ? this.viewports[e] : null;
      if (!a || t < a.top)
        return s + (t - i) * this.scale;
      if (t <= a.bottom)
        return a.domTop + (t - a.top);
      i = a.bottom, s = a.domBottom;
    }
  }
  fromDOM(t) {
    for (let e = 0, i = 0, s = 0; ; e++) {
      let a = e < this.viewports.length ? this.viewports[e] : null;
      if (!a || t < a.domTop)
        return i + (t - s) / this.scale;
      if (t <= a.domBottom)
        return a.top + (t - a.domTop);
      i = a.bottom, s = a.domBottom;
    }
  }
  eq(t) {
    return t instanceof Bm ? this.scale == t.scale && this.viewports.length == t.viewports.length && this.viewports.every((e, i) => e.from == t.viewports[i].from && e.to == t.viewports[i].to) : !1;
  }
}
function Zr(l, t) {
  if (t.scale == 1)
    return l;
  let e = t.toDOM(l.top), i = t.toDOM(l.bottom);
  return new Ci(l.from, l.length, e, i - e, Array.isArray(l._content) ? l._content.map((s) => Zr(s, t)) : l._content);
}
const iu = /* @__PURE__ */ nt.define({ combine: (l) => l.join(" ") }), Id = /* @__PURE__ */ nt.define({ combine: (l) => l.indexOf(!0) > -1 }), Pd = /* @__PURE__ */ Pn.newName(), uS = /* @__PURE__ */ Pn.newName(), cS = /* @__PURE__ */ Pn.newName(), fS = { "&light": "." + uS, "&dark": "." + cS };
function Fd(l, t, e) {
  return new Pn(t, {
    finish(i) {
      return /&/.test(i) ? i.replace(/&\w*/, (s) => {
        if (s == "&")
          return l;
        if (!e || !e[s])
          throw new RangeError(`Unsupported selector: ${s}`);
        return e[s];
      }) : l + " " + i;
    }
  });
}
const Rk = /* @__PURE__ */ Fd("." + Pd, {
  "&": {
    position: "relative !important",
    boxSizing: "border-box",
    "&.cm-focused": {
      // Provide a simple default outline to make sure a focused
      // editor is visually distinct. Can't leave the default behavior
      // because that will apply to the content element, which is
      // inside the scrollable container and doesn't include the
      // gutters. We also can't use an 'auto' outline, since those
      // are, for some reason, drawn behind the element content, which
      // will cause things like the active line background to cover
      // the outline (#297).
      outline: "1px dotted #212121"
    },
    display: "flex !important",
    flexDirection: "column"
  },
  ".cm-scroller": {
    display: "flex !important",
    alignItems: "flex-start !important",
    fontFamily: "monospace",
    lineHeight: 1.4,
    height: "100%",
    overflowX: "auto",
    position: "relative",
    zIndex: 0,
    overflowAnchor: "none"
  },
  ".cm-content": {
    margin: 0,
    flexGrow: 2,
    flexShrink: 0,
    display: "block",
    whiteSpace: "pre",
    wordWrap: "normal",
    // https://github.com/codemirror/dev/issues/456
    boxSizing: "border-box",
    minHeight: "100%",
    padding: "4px 0",
    outline: "none",
    "&[contenteditable=true]": {
      WebkitUserModify: "read-write-plaintext-only"
    }
  },
  ".cm-lineWrapping": {
    whiteSpace_fallback: "pre-wrap",
    // For IE
    whiteSpace: "break-spaces",
    wordBreak: "break-word",
    // For Safari, which doesn't support overflow-wrap: anywhere
    overflowWrap: "anywhere",
    flexShrink: 1
  },
  "&light .cm-content": { caretColor: "black" },
  "&dark .cm-content": { caretColor: "white" },
  ".cm-line": {
    display: "block",
    padding: "0 2px 0 6px"
  },
  ".cm-layer": {
    position: "absolute",
    left: 0,
    top: 0,
    contain: "size style",
    "& > *": {
      position: "absolute"
    }
  },
  "&light .cm-selectionBackground": {
    background: "#d9d9d9"
  },
  "&dark .cm-selectionBackground": {
    background: "#222"
  },
  "&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
    background: "#d7d4f0"
  },
  "&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
    background: "#233"
  },
  ".cm-cursorLayer": {
    pointerEvents: "none"
  },
  "&.cm-focused > .cm-scroller > .cm-cursorLayer": {
    animation: "steps(1) cm-blink 1.2s infinite"
  },
  // Two animations defined so that we can switch between them to
  // restart the animation without forcing another style
  // recomputation.
  "@keyframes cm-blink": { "0%": {}, "50%": { opacity: 0 }, "100%": {} },
  "@keyframes cm-blink2": { "0%": {}, "50%": { opacity: 0 }, "100%": {} },
  ".cm-cursor, .cm-dropCursor": {
    borderLeft: "1.2px solid black",
    marginLeft: "-0.6px",
    pointerEvents: "none"
  },
  ".cm-cursor": {
    display: "none"
  },
  "&dark .cm-cursor": {
    borderLeftColor: "#ddd"
  },
  ".cm-selectionHandle": {
    backgroundColor: "currentColor",
    width: "1.5px"
  },
  ".cm-selectionHandle-start::before, .cm-selectionHandle-end::before": {
    content: '""',
    backgroundColor: "inherit",
    borderRadius: "50%",
    width: "8px",
    height: "8px",
    position: "absolute",
    left: "-3.25px"
  },
  ".cm-selectionHandle-start::before": { top: "-8px" },
  ".cm-selectionHandle-end::before": { bottom: "-8px" },
  ".cm-dropCursor": {
    position: "absolute"
  },
  "&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor": {
    display: "block"
  },
  ".cm-iso": {
    unicodeBidi: "isolate"
  },
  ".cm-announced": {
    position: "fixed",
    top: "-10000px"
  },
  "@media print": {
    ".cm-announced": { display: "none" }
  },
  "&light .cm-activeLine": { backgroundColor: "#cceeff44" },
  "&dark .cm-activeLine": { backgroundColor: "#99eeff33" },
  "&light .cm-specialChar": { color: "red" },
  "&dark .cm-specialChar": { color: "#f78" },
  ".cm-gutters": {
    flexShrink: 0,
    display: "flex",
    height: "100%",
    boxSizing: "border-box",
    zIndex: 200
  },
  ".cm-gutters-before": { insetInlineStart: 0 },
  ".cm-gutters-after": { insetInlineEnd: 0 },
  "&light .cm-gutters": {
    backgroundColor: "#f5f5f5",
    color: "#6c6c6c",
    border: "0px solid #ddd",
    "&.cm-gutters-before": { borderRightWidth: "1px" },
    "&.cm-gutters-after": { borderLeftWidth: "1px" }
  },
  "&dark .cm-gutters": {
    backgroundColor: "#333338",
    color: "#ccc"
  },
  ".cm-gutter": {
    display: "flex !important",
    // Necessary -- prevents margin collapsing
    flexDirection: "column",
    flexShrink: 0,
    boxSizing: "border-box",
    minHeight: "100%",
    overflow: "hidden"
  },
  ".cm-gutterElement": {
    boxSizing: "border-box"
  },
  ".cm-lineNumbers .cm-gutterElement": {
    padding: "0 3px 0 5px",
    minWidth: "20px",
    textAlign: "right",
    whiteSpace: "nowrap"
  },
  "&light .cm-activeLineGutter": {
    backgroundColor: "#e2f2ff"
  },
  "&dark .cm-activeLineGutter": {
    backgroundColor: "#222227"
  },
  ".cm-panels": {
    boxSizing: "border-box",
    position: "sticky",
    left: 0,
    right: 0,
    zIndex: 300
  },
  "&light .cm-panels": {
    backgroundColor: "#f5f5f5",
    color: "black"
  },
  "&light .cm-panels-top": {
    borderBottom: "1px solid #ddd"
  },
  "&light .cm-panels-bottom": {
    borderTop: "1px solid #ddd"
  },
  "&dark .cm-panels": {
    backgroundColor: "#333338",
    color: "white"
  },
  ".cm-dialog": {
    padding: "2px 19px 4px 6px",
    position: "relative",
    "& label": { fontSize: "80%" }
  },
  ".cm-dialog-close": {
    position: "absolute",
    top: "3px",
    right: "4px",
    backgroundColor: "inherit",
    border: "none",
    font: "inherit",
    fontSize: "14px",
    padding: "0"
  },
  ".cm-tab": {
    display: "inline-block",
    overflow: "hidden",
    verticalAlign: "bottom"
  },
  ".cm-widgetBuffer": {
    verticalAlign: "text-top",
    height: "1em",
    width: 0,
    display: "inline"
  },
  ".cm-placeholder": {
    color: "#888",
    display: "inline-block",
    verticalAlign: "top",
    userSelect: "none"
  },
  ".cm-highlightSpace": {
    backgroundImage: "radial-gradient(circle at 50% 55%, #aaa 20%, transparent 5%)",
    backgroundPosition: "center"
  },
  ".cm-highlightTab": {
    backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>')`,
    backgroundSize: "auto 100%",
    backgroundPosition: "right 90%",
    backgroundRepeat: "no-repeat"
  },
  ".cm-trailingSpace": {
    backgroundColor: "#ff332255"
  },
  ".cm-button": {
    verticalAlign: "middle",
    color: "inherit",
    fontSize: "70%",
    padding: ".2em 1em",
    borderRadius: "1px"
  },
  "&light .cm-button": {
    backgroundImage: "linear-gradient(#eff1f5, #d9d9df)",
    border: "1px solid #888",
    "&:active": {
      backgroundImage: "linear-gradient(#b4b4b4, #d0d3d6)"
    }
  },
  "&dark .cm-button": {
    backgroundImage: "linear-gradient(#393939, #111)",
    border: "1px solid #888",
    "&:active": {
      backgroundImage: "linear-gradient(#111, #333)"
    }
  },
  ".cm-textfield": {
    verticalAlign: "middle",
    color: "inherit",
    fontSize: "70%",
    border: "1px solid silver",
    padding: ".2em .5em"
  },
  "&light .cm-textfield": {
    backgroundColor: "white"
  },
  "&dark .cm-textfield": {
    border: "1px solid #555",
    backgroundColor: "inherit"
  }
}, fS), Bk = {
  childList: !0,
  characterData: !0,
  subtree: !0,
  attributes: !0,
  characterDataOldValue: !0
}, Ph = it.ie && it.ie_version <= 11;
class Nk {
  constructor(t) {
    this.view = t, this.active = !1, this.editContext = null, this.selectionRange = new uC(), this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = t.contentDOM, this.observer = new MutationObserver((e) => {
      for (let i of e)
        this.queue.push(i);
      (it.ie && it.ie_version <= 11 || it.ios && t.composing) && e.some((i) => i.type == "childList" && i.removedNodes.length || i.type == "characterData" && i.oldValue.length > i.target.nodeValue.length) ? this.flushSoon() : this.flush();
    }), window.EditContext && it.android && t.constructor.EDIT_CONTEXT !== !1 && // Chrome <126 doesn't support inverted selections in edit context (#1392)
    !(it.chrome && it.chrome_version < 126) && (this.editContext = new zk(t), t.state.facet(dn) && (t.contentDOM.editContext = this.editContext.editContext)), Ph && (this.onCharData = (e) => {
      this.queue.push({
        target: e.target,
        type: "characterData",
        oldValue: e.prevValue
      }), this.flushSoon();
    }), this.onSelectionChange = this.onSelectionChange.bind(this), this.onResize = this.onResize.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), typeof ResizeObserver == "function" && (this.resizeScroll = new ResizeObserver(() => {
      var e;
      ((e = this.view.docView) === null || e === void 0 ? void 0 : e.lastUpdate) < Date.now() - 75 && this.onResize();
    }), this.resizeScroll.observe(t.scrollDOM)), this.addWindowListeners(this.win = t.win), this.start(), typeof IntersectionObserver == "function" && (this.intersection = new IntersectionObserver((e) => {
      this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), e.length > 0 && e[e.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")));
    }, { threshold: [0, 1e-3] }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((e) => {
      e.length > 0 && e[e.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"));
    }, {})), this.listenForScroll(), this.readSelectionRange();
  }
  onScrollChanged(t) {
    this.view.inputState.runHandlers("scroll", t), this.intersecting && this.view.measure();
  }
  onScroll(t) {
    this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(t);
  }
  onResize() {
    this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout(() => {
      this.resizeTimeout = -1, this.view.requestMeasure();
    }, 50));
  }
  onPrint(t) {
    (t.type == "change" || !t.type) && !t.matches || (this.view.viewState.printing = !0, this.view.measure(), setTimeout(() => {
      this.view.viewState.printing = !1, this.view.requestMeasure();
    }, 500));
  }
  updateGaps(t) {
    if (this.gapIntersection && (t.length != this.gaps.length || this.gaps.some((e, i) => e != t[i]))) {
      this.gapIntersection.disconnect();
      for (let e of t)
        this.gapIntersection.observe(e);
      this.gaps = t;
    }
  }
  onSelectionChange(t) {
    let e = this.selectionChanged;
    if (!this.readSelectionRange() || this.delayedAndroidKey)
      return;
    let { view: i } = this, s = this.selectionRange;
    if (i.state.facet(dn) ? i.root.activeElement != this.dom : !Jr(this.dom, s))
      return;
    let a = s.anchorNode && i.docView.tile.nearest(s.anchorNode);
    if (a && a.isWidget() && a.widget.ignoreEvent(t)) {
      e || (this.selectionChanged = !1);
      return;
    }
    (it.ie && it.ie_version <= 11 || it.android && it.chrome) && !i.state.selection.main.empty && // (Selection.isCollapsed isn't reliable on IE)
    s.focusNode && ea(s.focusNode, s.focusOffset, s.anchorNode, s.anchorOffset) ? this.flushSoon() : this.flush(!1);
  }
  readSelectionRange() {
    let { view: t } = this, e = ca(t.root);
    if (!e)
      return !1;
    let i = it.safari && t.root.nodeType == 11 && t.root.activeElement == this.dom && Lk(this.view, e) || e;
    if (!i || this.selectionRange.eq(i))
      return !1;
    let s = Jr(this.dom, i);
    return s && !this.selectionChanged && t.inputState.lastFocusTime > Date.now() - 200 && t.inputState.lastTouchTime < Date.now() - 300 && fC(this.dom, i) ? (this.view.inputState.lastFocusTime = 0, t.docView.updateSelection(), !1) : (this.selectionRange.setRange(i), s && (this.selectionChanged = !0), !0);
  }
  setSelectionRange(t, e) {
    this.selectionRange.set(t.node, t.offset, e.node, e.offset), this.selectionChanged = !1;
  }
  clearSelectionRange() {
    this.selectionRange.set(null, 0, null, 0);
  }
  listenForScroll() {
    this.parentCheck = -1;
    let t = 0, e = null;
    for (let i = this.dom; i; )
      if (i.nodeType == 1)
        !e && t < this.scrollTargets.length && this.scrollTargets[t] == i ? t++ : e || (e = this.scrollTargets.slice(0, t)), e && e.push(i), i = i.assignedSlot || i.parentNode;
      else if (i.nodeType == 11)
        i = i.host;
      else
        break;
    if (t < this.scrollTargets.length && !e && (e = this.scrollTargets.slice(0, t)), e) {
      for (let i of this.scrollTargets)
        i.removeEventListener("scroll", this.onScroll);
      for (let i of this.scrollTargets = e)
        i.addEventListener("scroll", this.onScroll);
    }
  }
  ignore(t) {
    if (!this.active)
      return t();
    try {
      return this.stop(), t();
    } finally {
      this.start(), this.clear();
    }
  }
  start() {
    this.active || (this.observer.observe(this.dom, Bk), Ph && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0);
  }
  stop() {
    this.active && (this.active = !1, this.observer.disconnect(), Ph && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData));
  }
  // Throw away any pending changes
  clear() {
    this.processRecords(), this.queue.length = 0, this.selectionChanged = !1;
  }
  // Chrome Android, especially in combination with GBoard, not only
  // doesn't reliably fire regular key events, but also often
  // surrounds the effect of enter or backspace with a bunch of
  // composition events that, when interrupted, cause text duplication
  // or other kinds of corruption. This hack makes the editor back off
  // from handling DOM changes for a moment when such a key is
  // detected (via beforeinput or keydown), and then tries to flush
  // them or, if that has no effect, dispatches the given key.
  delayAndroidKey(t, e) {
    var i;
    if (!this.delayedAndroidKey) {
      let s = () => {
        let a = this.delayedAndroidKey;
        a && (this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = a.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && a.force && Ds(this.dom, a.key, a.keyCode));
      };
      this.flushingAndroidKey = this.view.win.requestAnimationFrame(s);
    }
    (!this.delayedAndroidKey || t == "Enter") && (this.delayedAndroidKey = {
      key: t,
      keyCode: e,
      // Only run the key handler when no changes are detected if
      // this isn't coming right after another change, in which case
      // it is probably part of a weird chain of updates, and should
      // be ignored if it returns the DOM to its previous state.
      force: this.lastChange < Date.now() - 50 || !!(!((i = this.delayedAndroidKey) === null || i === void 0) && i.force)
    });
  }
  clearDelayedAndroidKey() {
    this.win.cancelAnimationFrame(this.flushingAndroidKey), this.delayedAndroidKey = null, this.flushingAndroidKey = -1;
  }
  flushSoon() {
    this.delayedFlush < 0 && (this.delayedFlush = this.view.win.requestAnimationFrame(() => {
      this.delayedFlush = -1, this.flush();
    }));
  }
  forceFlush() {
    this.delayedFlush >= 0 && (this.view.win.cancelAnimationFrame(this.delayedFlush), this.delayedFlush = -1), this.flush();
  }
  pendingRecords() {
    for (let t of this.observer.takeRecords())
      this.queue.push(t);
    return this.queue;
  }
  processRecords() {
    let t = this.pendingRecords();
    t.length && (this.queue = []);
    let e = -1, i = -1, s = !1;
    for (let a of t) {
      let u = this.readMutation(a);
      u && (u.typeOver && (s = !0), e == -1 ? { from: e, to: i } = u : (e = Math.min(u.from, e), i = Math.max(u.to, i)));
    }
    return { from: e, to: i, typeOver: s };
  }
  readChange() {
    let { from: t, to: e, typeOver: i } = this.processRecords(), s = this.selectionChanged && Jr(this.dom, this.selectionRange);
    if (t < 0 && !s)
      return null;
    t > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
    let a = new $C(this.view, t, e, i);
    return this.view.docView.domChanged = { newSel: a.newSel ? a.newSel.main : null }, a;
  }
  // Apply pending changes, if any
  flush(t = !0) {
    if (this.delayedFlush >= 0 || this.delayedAndroidKey)
      return !1;
    t && this.readSelectionRange();
    let e = this.readChange();
    if (!e)
      return this.view.requestMeasure(), !1;
    let i = this.view.state, s = $v(this.view, e);
    return this.view.state == i && (e.domChanged || e.newSel && !Nu(this.view.state.selection, e.newSel.main)) && this.view.update([]), s;
  }
  readMutation(t) {
    let e = this.view.docView.tile.nearest(t.target);
    if (!e || e.isWidget())
      return null;
    if (e.markDirty(t.type == "attributes"), t.type == "childList") {
      let i = q1(e, t.previousSibling || t.target.previousSibling, -1), s = q1(e, t.nextSibling || t.target.nextSibling, 1);
      return {
        from: i ? e.posAfter(i) : e.posAtStart,
        to: s ? e.posBefore(s) : e.posAtEnd,
        typeOver: !1
      };
    } else return t.type == "characterData" ? { from: e.posAtStart, to: e.posAtEnd, typeOver: t.target.nodeValue == t.oldValue } : null;
  }
  setWindow(t) {
    t != this.win && (this.removeWindowListeners(this.win), this.win = t, this.addWindowListeners(this.win));
  }
  addWindowListeners(t) {
    t.addEventListener("resize", this.onResize), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : t.addEventListener("beforeprint", this.onPrint), t.addEventListener("scroll", this.onScroll), t.document.addEventListener("selectionchange", this.onSelectionChange);
  }
  removeWindowListeners(t) {
    t.removeEventListener("scroll", this.onScroll), t.removeEventListener("resize", this.onResize), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : t.removeEventListener("beforeprint", this.onPrint), t.document.removeEventListener("selectionchange", this.onSelectionChange);
  }
  update(t) {
    this.editContext && (this.editContext.update(t), t.startState.facet(dn) != t.state.facet(dn) && (t.view.contentDOM.editContext = t.state.facet(dn) ? this.editContext.editContext : null));
  }
  destroy() {
    var t, e, i;
    this.stop(), (t = this.intersection) === null || t === void 0 || t.disconnect(), (e = this.gapIntersection) === null || e === void 0 || e.disconnect(), (i = this.resizeScroll) === null || i === void 0 || i.disconnect();
    for (let s of this.scrollTargets)
      s.removeEventListener("scroll", this.onScroll);
    this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy());
  }
}
function q1(l, t, e) {
  for (; t; ) {
    let i = Jt.get(t);
    if (i && i.parent == l)
      return i;
    let s = t.parentNode;
    t = s != l.dom ? s : e > 0 ? t.nextSibling : t.previousSibling;
  }
  return null;
}
function j1(l, t) {
  let e = t.startContainer, i = t.startOffset, s = t.endContainer, a = t.endOffset, u = l.docView.domAtPos(l.state.selection.main.anchor, 1);
  return ea(u.node, u.offset, s, a) && ([e, i, s, a] = [s, a, e, i]), { anchorNode: e, anchorOffset: i, focusNode: s, focusOffset: a };
}
function Lk(l, t) {
  if (t.getComposedRanges) {
    let s = t.getComposedRanges(l.root)[0];
    if (s)
      return j1(l, s);
  }
  let e = null;
  function i(s) {
    s.preventDefault(), s.stopImmediatePropagation(), e = s.getTargetRanges()[0];
  }
  return l.contentDOM.addEventListener("beforeinput", i, !0), l.dom.ownerDocument.execCommand("indent"), l.contentDOM.removeEventListener("beforeinput", i, !0), e ? j1(l, e) : null;
}
class zk {
  constructor(t) {
    this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = /* @__PURE__ */ Object.create(null), this.composing = null, this.resetRange(t.state);
    let e = this.editContext = new window.EditContext({
      text: t.state.doc.sliceString(this.from, this.to),
      selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, t.state.selection.main.anchor))),
      selectionEnd: this.toContextPos(t.state.selection.main.head)
    });
    this.handlers.textupdate = (i) => {
      let s = t.state.selection.main, { anchor: a, head: u } = s, c = this.toEditorPos(i.updateRangeStart), h = this.toEditorPos(i.updateRangeEnd);
      t.inputState.composing >= 0 && !this.composing && (this.composing = { contextBase: i.updateRangeStart, editorBase: c, drifted: !1 });
      let d = h - c > i.text.length;
      c == this.from && a < this.from ? c = a : h == this.to && a > this.to && (h = a);
      let p = Jv(t.state.sliceDoc(c, h), i.text, (d ? s.from : s.to) - c, d ? "end" : null);
      if (!p) {
        let b = G.single(this.toEditorPos(i.selectionStart), this.toEditorPos(i.selectionEnd));
        Nu(b, s) || t.dispatch({ selection: b, userEvent: "select" });
        return;
      }
      let y = {
        from: p.from + c,
        to: p.toA + c,
        insert: Rt.of(i.text.slice(p.from, p.toB).split(`
`))
      };
      if ((it.mac || it.android) && y.from == u - 1 && /^\. ?$/.test(i.text) && t.contentDOM.getAttribute("autocorrect") == "off" && (y = { from: c, to: h, insert: Rt.of([i.text.replace(".", " ")]) }), this.pendingContextChange = y, !t.state.readOnly) {
        let b = this.to - this.from + (y.to - y.from + y.insert.length);
        Om(t, y, G.single(this.toEditorPos(i.selectionStart, b), this.toEditorPos(i.selectionEnd, b)));
      }
      this.pendingContextChange && (this.revertPending(t.state), this.setSelection(t.state)), y.from < y.to && !y.insert.length && t.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(e.text.slice(Math.max(0, i.updateRangeStart - 1), Math.min(e.text.length, i.updateRangeStart + 1))) && this.handlers.compositionend(i);
    }, this.handlers.characterboundsupdate = (i) => {
      let s = [], a = null;
      for (let u = this.toEditorPos(i.rangeStart), c = this.toEditorPos(i.rangeEnd); u < c; u++) {
        let h = t.coordsForChar(u);
        a = h && new DOMRect(h.left, h.top, h.right - h.left, h.bottom - h.top) || a || new DOMRect(), s.push(a);
      }
      e.updateCharacterBounds(i.rangeStart, s);
    }, this.handlers.textformatupdate = (i) => {
      let s = [];
      for (let a of i.getTextFormats()) {
        let u = a.underlineStyle, c = a.underlineThickness;
        if (!/none/i.test(u) && !/none/i.test(c)) {
          let h = this.toEditorPos(a.rangeStart), d = this.toEditorPos(a.rangeEnd);
          if (h < d) {
            let p = `text-decoration: underline ${/^[a-z]/.test(u) ? u + " " : u == "Dashed" ? "dashed " : u == "Squiggle" ? "wavy " : ""}${/thin/i.test(c) ? 1 : 2}px`;
            s.push(ft.mark({ attributes: { style: p } }).range(h, d));
          }
        }
      }
      t.dispatch({ effects: Gv.of(ft.set(s)) });
    }, this.handlers.compositionstart = () => {
      t.inputState.composing < 0 && (t.inputState.composing = 0, t.inputState.compositionFirstChange = !0);
    }, this.handlers.compositionend = () => {
      if (t.inputState.composing = -1, t.inputState.compositionFirstChange = null, this.composing) {
        let { drifted: i } = this.composing;
        this.composing = null, i && this.reset(t.state);
      }
    };
    for (let i in this.handlers)
      e.addEventListener(i, this.handlers[i]);
    this.measureReq = { read: (i) => {
      this.editContext.updateControlBounds(i.contentDOM.getBoundingClientRect());
      let s = ca(i.root);
      s && s.rangeCount && this.editContext.updateSelectionBounds(s.getRangeAt(0).getBoundingClientRect());
    } };
  }
  applyEdits(t) {
    let e = 0, i = !1, s = this.pendingContextChange;
    return t.changes.iterChanges((a, u, c, h, d) => {
      if (i)
        return;
      let p = d.length - (u - a);
      if (s && u >= s.to)
        if (s.from == a && s.to == u && s.insert.eq(d)) {
          s = this.pendingContextChange = null, e += p, this.to += p;
          return;
        } else
          s = null, this.revertPending(t.state);
      if (a += e, u += e, u <= this.from)
        this.from += p, this.to += p;
      else if (a < this.to) {
        if (a < this.from || u > this.to || this.to - this.from + d.length > 3e4) {
          i = !0;
          return;
        }
        this.editContext.updateText(this.toContextPos(a), this.toContextPos(u), d.toString()), this.to += p;
      }
      e += p;
    }), s && !i && this.revertPending(t.state), !i;
  }
  update(t) {
    let e = this.pendingContextChange, i = t.startState.selection.main;
    this.composing && (this.composing.drifted || !t.changes.touchesRange(i.from, i.to) && t.transactions.some((s) => !s.isUserEvent("input.type") && s.changes.touchesRange(this.from, this.to))) ? (this.composing.drifted = !0, this.composing.editorBase = t.changes.mapPos(this.composing.editorBase)) : !this.applyEdits(t) || !this.rangeIsValid(t.state) ? (this.pendingContextChange = null, this.reset(t.state)) : (t.docChanged || t.selectionSet || e) && this.setSelection(t.state), (t.geometryChanged || t.docChanged || t.selectionSet) && t.view.requestMeasure(this.measureReq);
  }
  resetRange(t) {
    let { head: e } = t.selection.main;
    this.from = Math.max(
      0,
      e - 1e4
      /* CxVp.Margin */
    ), this.to = Math.min(
      t.doc.length,
      e + 1e4
      /* CxVp.Margin */
    );
  }
  reset(t) {
    this.resetRange(t), this.editContext.updateText(0, this.editContext.text.length, t.doc.sliceString(this.from, this.to)), this.setSelection(t);
  }
  revertPending(t) {
    let e = this.pendingContextChange;
    this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(e.from), this.toContextPos(e.from + e.insert.length), t.doc.sliceString(e.from, e.to));
  }
  setSelection(t) {
    let { main: e } = t.selection, i = this.toContextPos(Math.max(this.from, Math.min(this.to, e.anchor))), s = this.toContextPos(e.head);
    (this.editContext.selectionStart != i || this.editContext.selectionEnd != s) && this.editContext.updateSelection(i, s);
  }
  rangeIsValid(t) {
    let { head: e } = t.selection.main;
    return !(this.from > 0 && e - this.from < 500 || this.to < t.doc.length && this.to - e < 500 || this.to - this.from > 1e4 * 3);
  }
  toEditorPos(t, e = this.to - this.from) {
    t = Math.min(t, e);
    let i = this.composing;
    return i && i.drifted ? i.editorBase + (t - i.contextBase) : t + this.from;
  }
  toContextPos(t) {
    let e = this.composing;
    return e && e.drifted ? e.contextBase + (t - e.editorBase) : t - this.from;
  }
  destroy() {
    for (let t in this.handlers)
      this.editContext.removeEventListener(t, this.handlers[t]);
  }
}
class tt {
  /**
  The current editor state.
  */
  get state() {
    return this.viewState.state;
  }
  /**
  To be able to display large documents without consuming too much
  memory or overloading the browser, CodeMirror only draws the
  code that is visible (plus a margin around it) to the DOM. This
  property tells you the extent of the current drawn viewport, in
  document positions.
  */
  get viewport() {
    return this.viewState.viewport;
  }
  /**
  When there are, for example, large collapsed ranges in the
  viewport, its size can be a lot bigger than the actual visible
  content. Thus, if you are doing something like styling the
  content in the viewport, it is preferable to only do so for
  these ranges, which are the subset of the viewport that is
  actually drawn.
  */
  get visibleRanges() {
    return this.viewState.visibleRanges;
  }
  /**
  Returns false when the editor is entirely scrolled out of view
  or otherwise hidden.
  */
  get inView() {
    return this.viewState.inView;
  }
  /**
  Indicates whether the user is currently composing text via
  [IME](https://en.wikipedia.org/wiki/Input_method), and at least
  one change has been made in the current composition.
  */
  get composing() {
    return !!this.inputState && this.inputState.composing > 0;
  }
  /**
  Indicates whether the user is currently in composing state. Note
  that on some platforms, like Android, this will be the case a
  lot, since just putting the cursor on a word starts a
  composition there.
  */
  get compositionStarted() {
    return !!this.inputState && this.inputState.composing >= 0;
  }
  /**
  The document or shadow root that the view lives in.
  */
  get root() {
    return this._root;
  }
  /**
  @internal
  */
  get win() {
    return this.dom.ownerDocument.defaultView || window;
  }
  /**
  Construct a new view. You'll want to either provide a `parent`
  option, or put `view.dom` into your document after creating a
  view, so that the user can see the editor.
  */
  constructor(t = {}) {
    var e;
    this.plugins = [], this.pluginMap = /* @__PURE__ */ new Map(), this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), t.parent && t.parent.appendChild(this.dom);
    let { dispatch: i } = t;
    this.dispatchTransactions = t.dispatchTransactions || i && ((s) => s.forEach((a) => i(a, this))) || ((s) => this.update(s)), this.dispatch = this.dispatch.bind(this), this._root = t.root || cC(t.parent) || document, this.viewState = new _1(this, t.state || Et.create(t)), t.scrollTo && t.scrollTo.is(Po) && (this.viewState.scrollTarget = t.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(Cs).map((s) => new Xh(s));
    for (let s of this.plugins)
      s.update(this);
    this.observer = new Nk(this), this.inputState = new ik(this), this.inputState.ensureHandlers(this.plugins), this.docView = new C1(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), !((e = document.fonts) === null || e === void 0) && e.ready && document.fonts.ready.then(() => {
      this.viewState.mustMeasureContent = "refresh", this.requestMeasure();
    });
  }
  dispatch(...t) {
    let e = t.length == 1 && t[0] instanceof ue ? t : t.length == 1 && Array.isArray(t[0]) ? t[0] : [this.state.update(...t)];
    this.dispatchTransactions(e, this);
  }
  /**
  Update the view for the given array of transactions. This will
  update the visible document and selection to match the state
  produced by the transactions, and notify view plugins of the
  change. You should usually call
  [`dispatch`](https://codemirror.net/6/docs/ref/#view.EditorView.dispatch) instead, which uses this
  as a primitive.
  */
  update(t) {
    if (this.updateState != 0)
      throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
    let e = !1, i = !1, s, a = this.state;
    for (let b of t) {
      if (b.startState != a)
        throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
      a = b.state;
    }
    if (this.destroyed) {
      this.viewState.state = a;
      return;
    }
    let u = this.hasFocus, c = 0, h = null;
    t.some((b) => b.annotation(sS)) ? (this.inputState.notifiedFocused = u, c = 1) : u != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = u, h = rS(a, u), h || (c = 1));
    let d = this.observer.delayedAndroidKey, p = null;
    if (d ? (this.observer.clearDelayedAndroidKey(), p = this.observer.readChange(), (p && !this.state.doc.eq(a.doc) || !this.state.selection.eq(a.selection)) && (p = null)) : this.observer.clear(), a.facet(Et.phrases) != this.state.facet(Et.phrases))
      return this.setState(a);
    s = Ou.create(this, a, t), s.flags |= c;
    let y = this.viewState.scrollTarget;
    try {
      this.updateState = 2;
      for (let b of t) {
        if (y && (y = y.map(b.changes)), b.scrollIntoView) {
          let { main: S } = b.state.selection, { x: w, y: A } = this.state.facet(tt.cursorScrollMargin);
          y = new Os(S.empty ? S : G.cursor(S.head, S.head > S.anchor ? -1 : 1), "nearest", "nearest", A, w);
        }
        for (let S of b.effects)
          S.is(Po) && (y = S.value.clip(this.state));
      }
      this.viewState.update(s, y), this.bidiCache = zu.update(this.bidiCache, s.changes), s.empty || (this.updatePlugins(s), this.inputState.update(s)), e = this.docView.update(s), this.state.facet(Qr) != this.styleModules && this.mountStyles(), i = this.updateAttrs(), this.showAnnouncements(t), this.docView.updateSelection(e, t.some((b) => b.isUserEvent("select.pointer")));
    } finally {
      this.updateState = 0;
    }
    if (s.startState.facet(iu) != s.state.facet(iu) && (this.viewState.mustMeasureContent = !0), (e || i || y || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), e && this.docViewUpdate(), !s.empty)
      for (let b of this.state.facet(Xd))
        try {
          b(s);
        } catch (S) {
          Ge(this.state, S, "update listener");
        }
    (h || p) && Promise.resolve().then(() => {
      h && this.state == h.startState && this.dispatch(h), p && !$v(this, p) && d.force && Ds(this.contentDOM, d.key, d.keyCode);
    });
  }
  /**
  Reset the view to the given state. (This will cause the entire
  document to be redrawn and all view plugins to be reinitialized,
  so you should probably only use it when the new state isn't
  derived from the old state. Otherwise, use
  [`dispatch`](https://codemirror.net/6/docs/ref/#view.EditorView.dispatch) instead.)
  */
  setState(t) {
    if (this.updateState != 0)
      throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
    if (this.destroyed) {
      this.viewState.state = t;
      return;
    }
    this.updateState = 2;
    let e = this.hasFocus;
    try {
      for (let i of this.plugins)
        i.destroy(this);
      this.viewState = new _1(this, t), this.plugins = t.facet(Cs).map((i) => new Xh(i)), this.pluginMap.clear();
      for (let i of this.plugins)
        i.update(this);
      this.docView.destroy(), this.docView = new C1(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = [];
    } finally {
      this.updateState = 0;
    }
    e && this.focus(), this.requestMeasure();
  }
  updatePlugins(t) {
    let e = t.startState.facet(Cs), i = t.state.facet(Cs);
    if (e != i) {
      let s = [];
      for (let a of i) {
        let u = e.indexOf(a);
        if (u < 0)
          s.push(new Xh(a));
        else {
          let c = this.plugins[u];
          c.mustUpdate = t, s.push(c);
        }
      }
      for (let a of this.plugins)
        a.mustUpdate != t && a.destroy(this);
      this.plugins = s, this.pluginMap.clear();
    } else
      for (let s of this.plugins)
        s.mustUpdate = t;
    for (let s = 0; s < this.plugins.length; s++)
      this.plugins[s].update(this);
    e != i && this.inputState.ensureHandlers(this.plugins);
  }
  docViewUpdate() {
    for (let t of this.plugins) {
      let e = t.value;
      if (e && e.docViewUpdate)
        try {
          e.docViewUpdate(this);
        } catch (i) {
          Ge(this.state, i, "doc view update listener");
        }
    }
  }
  /**
  @internal
  */
  measure(t = !0) {
    if (this.destroyed)
      return;
    if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) {
      this.measureScheduled = -1, this.requestMeasure();
      return;
    }
    this.measureScheduled = 0, t && this.observer.forceFlush();
    let e = null, i = this.viewState.scrollParent, s = this.viewState.getScrollOffset(), { scrollAnchorPos: a, scrollAnchorHeight: u } = this.viewState;
    Math.abs(s - this.viewState.scrollOffset) > 1 && (u = -1), this.viewState.scrollAnchorHeight = -1;
    try {
      for (let c = 0; ; c++) {
        if (u < 0)
          if (Mv(i || this.win))
            a = -1, u = this.viewState.heightMap.height;
          else {
            let S = this.viewState.scrollAnchorAt(s);
            a = S.from, u = S.top;
          }
        this.updateState = 1;
        let h = this.viewState.measure();
        if (!h && !this.measureRequests.length && this.viewState.scrollTarget == null)
          break;
        if (c > 5) {
          console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
          break;
        }
        let d = [];
        h & 4 || ([this.measureRequests, d] = [d, this.measureRequests]);
        let p = d.map((S) => {
          try {
            return S.read(this);
          } catch (w) {
            return Ge(this.state, w), Y1;
          }
        }), y = Ou.create(this, this.state, []), b = !1;
        y.flags |= h, e ? e.flags |= h : e = y, this.updateState = 2, y.empty || (this.updatePlugins(y), this.inputState.update(y), this.updateAttrs(), b = this.docView.update(y), b && this.docViewUpdate());
        for (let S = 0; S < d.length; S++)
          if (p[S] != Y1)
            try {
              let w = d[S];
              w.write && w.write(p[S], this);
            } catch (w) {
              Ge(this.state, w);
            }
        if (b && this.docView.updateSelection(!0), !y.viewportChanged && this.measureRequests.length == 0) {
          if (this.viewState.editorHeight)
            if (this.viewState.scrollTarget) {
              this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, u = -1;
              continue;
            } else {
              let w = ((a < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(a).top) - u) / this.scaleY;
              if ((w > 1 || w < -1) && (i == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                s = s + w, i ? i.scrollTop += w : this.win.scrollBy(0, w), u = -1;
                continue;
              }
            }
          break;
        }
      }
    } finally {
      this.updateState = 0, this.measureScheduled = -1;
    }
    if (e && !e.empty)
      for (let c of this.state.facet(Xd))
        c(e);
  }
  /**
  Get the CSS classes for the currently active editor themes.
  */
  get themeClasses() {
    return Pd + " " + (this.state.facet(Id) ? cS : uS) + " " + this.state.facet(iu);
  }
  updateAttrs() {
    let t = G1(this, Xv, {
      class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
    }), e = {
      spellcheck: "false",
      autocorrect: "off",
      autocapitalize: "off",
      writingsuggestions: "false",
      translate: "no",
      contenteditable: this.state.facet(dn) ? "true" : "false",
      class: "cm-content",
      style: `${it.tabSize}: ${this.state.tabSize}`,
      role: "textbox",
      "aria-multiline": "true"
    };
    this.state.readOnly && (e["aria-readonly"] = "true"), G1(this, Tm, e);
    let i = this.observer.ignore(() => {
      let s = b1(this.contentDOM, this.contentAttrs, e), a = b1(this.dom, this.editorAttrs, t);
      return s || a;
    });
    return this.editorAttrs = t, this.contentAttrs = e, i;
  }
  showAnnouncements(t) {
    let e = !0;
    for (let i of t)
      for (let s of i.effects)
        if (s.is(tt.announce)) {
          e && (this.announceDOM.textContent = ""), e = !1;
          let a = this.announceDOM.appendChild(document.createElement("div"));
          a.textContent = s.value;
        }
  }
  mountStyles() {
    this.styleModules = this.state.facet(Qr);
    let t = this.state.facet(tt.cspNonce);
    Pn.mount(this.root, this.styleModules.concat(Rk).reverse(), t ? { nonce: t } : void 0);
  }
  readMeasured() {
    if (this.updateState == 2)
      throw new Error("Reading the editor layout isn't allowed during an update");
    this.updateState == 0 && this.measureScheduled > -1 && this.measure(!1);
  }
  /**
  Schedule a layout measurement, optionally providing callbacks to
  do custom DOM measuring followed by a DOM write phase. Using
  this is preferable reading DOM layout directly from, for
  example, an event handler, because it'll make sure measuring and
  drawing done by other components is synchronized, avoiding
  unnecessary DOM layout computations.
  */
  requestMeasure(t) {
    if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame(() => this.measure())), t) {
      if (this.measureRequests.indexOf(t) > -1)
        return;
      if (t.key != null) {
        for (let e = 0; e < this.measureRequests.length; e++)
          if (this.measureRequests[e].key === t.key) {
            this.measureRequests[e] = t;
            return;
          }
      }
      this.measureRequests.push(t);
    }
  }
  /**
  Get the value of a specific plugin, if present. Note that
  plugins that crash can be dropped from a view, so even when you
  know you registered a given plugin, it is recommended to check
  the return value of this method.
  */
  plugin(t) {
    let e = this.pluginMap.get(t);
    return (e === void 0 || e && e.plugin != t) && this.pluginMap.set(t, e = this.plugins.find((i) => i.plugin == t) || null), e && e.update(this).value;
  }
  /**
  The top position of the document, in screen coordinates. This
  may be negative when the editor is scrolled down. Points
  directly to the top of the first line, not above the padding.
  */
  get documentTop() {
    return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop;
  }
  /**
  Reports the padding above and below the document.
  */
  get documentPadding() {
    return { top: this.viewState.paddingTop, bottom: this.viewState.paddingBottom };
  }
  /**
  If the editor is transformed with CSS, this provides the scale
  along the X axis. Otherwise, it will just be 1. Note that
  transforms other than translation and scaling are not supported.
  */
  get scaleX() {
    return this.viewState.scaleX;
  }
  /**
  Provide the CSS transformed scale along the Y axis.
  */
  get scaleY() {
    return this.viewState.scaleY;
  }
  /**
  Find the text line or block widget at the given vertical
  position (which is interpreted as relative to the [top of the
  document](https://codemirror.net/6/docs/ref/#view.EditorView.documentTop)).
  */
  elementAtHeight(t) {
    return this.readMeasured(), this.viewState.elementAtHeight(t);
  }
  /**
  Find the line block (see
  [`lineBlockAt`](https://codemirror.net/6/docs/ref/#view.EditorView.lineBlockAt)) at the given
  height, again interpreted relative to the [top of the
  document](https://codemirror.net/6/docs/ref/#view.EditorView.documentTop).
  */
  lineBlockAtHeight(t) {
    return this.readMeasured(), this.viewState.lineBlockAtHeight(t);
  }
  /**
  Get the extent and vertical position of all [line
  blocks](https://codemirror.net/6/docs/ref/#view.EditorView.lineBlockAt) in the viewport. Positions
  are relative to the [top of the
  document](https://codemirror.net/6/docs/ref/#view.EditorView.documentTop);
  */
  get viewportLineBlocks() {
    return this.viewState.viewportLines;
  }
  /**
  Find the line block around the given document position. A line
  block is a range delimited on both sides by either a
  non-[hidden](https://codemirror.net/6/docs/ref/#view.Decoration^replace) line break, or the
  start/end of the document. It will usually just hold a line of
  text, but may be broken into multiple textblocks by block
  widgets.
  */
  lineBlockAt(t) {
    return this.viewState.lineBlockAt(t);
  }
  /**
  The editor's total content height.
  */
  get contentHeight() {
    return this.viewState.contentHeight;
  }
  /**
  Move a cursor position by [grapheme
  cluster](https://codemirror.net/6/docs/ref/#state.findClusterBreak). `forward` determines whether
  the motion is away from the line start, or towards it. In
  bidirectional text, the line is traversed in visual order, using
  the editor's [text direction](https://codemirror.net/6/docs/ref/#view.EditorView.textDirection).
  When the start position was the last one on the line, the
  returned position will be across the line break. If there is no
  further line, the original position is returned.
  
  By default, this method moves over a single cluster. The
  optional `by` argument can be used to move across more. It will
  be called with the first cluster as argument, and should return
  a predicate that determines, for each subsequent cluster,
  whether it should also be moved over.
  */
  moveByChar(t, e, i) {
    return Zh(this, t, k1(this, t, e, i));
  }
  /**
  Move a cursor position across the next group of either
  [letters](https://codemirror.net/6/docs/ref/#state.EditorState.charCategorizer) or non-letter
  non-whitespace characters.
  */
  moveByGroup(t, e) {
    return Zh(this, t, k1(this, t, e, (i) => KC(this, t.head, i)));
  }
  /**
  Get the cursor position visually at the start or end of a line.
  Note that this may differ from the _logical_ position at its
  start or end (which is simply at `line.from`/`line.to`) if text
  at the start or end goes against the line's base text direction.
  */
  visualLineSide(t, e) {
    let i = this.bidiSpans(t), s = this.textDirectionAt(t.from), a = i[e ? i.length - 1 : 0];
    return G.cursor(a.side(e, s) + t.from, a.forward(!e, s) ? 1 : -1);
  }
  /**
  Move to the next line boundary in the given direction. If
  `includeWrap` is true, line wrapping is on, and there is a
  further wrap point on the current line, the wrap point will be
  returned. Otherwise this function will return the start or end
  of the line.
  */
  moveToLineBoundary(t, e, i = !0) {
    return WC(this, t, e, i);
  }
  /**
  Move a cursor position vertically. When `distance` isn't given,
  it defaults to moving to the next line (including wrapped
  lines). Otherwise, `distance` should provide a positive distance
  in pixels.
  
  When `start` has a
  [`goalColumn`](https://codemirror.net/6/docs/ref/#state.SelectionRange.goalColumn), the vertical
  motion will use that as a target horizontal position. Otherwise,
  the cursor's own horizontal position is used. The returned
  cursor will have its goal column set to whichever column was
  used.
  */
  moveVertically(t, e, i) {
    return Zh(this, t, QC(this, t, e, i));
  }
  /**
  Find the DOM parent node and offset (child offset if `node` is
  an element, character offset when it is a text node) at the
  given document position.
  
  Note that for positions that aren't currently in
  `visibleRanges`, the resulting DOM position isn't necessarily
  meaningful (it may just point before or after a placeholder
  element).
  */
  domAtPos(t, e = 1) {
    return this.docView.domAtPos(t, e);
  }
  /**
  Find the document position at the given DOM node. Can be useful
  for associating positions with DOM events. Will raise an error
  when `node` isn't part of the editor content.
  */
  posAtDOM(t, e = 0) {
    return this.docView.posFromDOM(t, e);
  }
  posAtCoords(t, e = !0) {
    this.readMeasured();
    let i = Qd(this, t, e);
    return i && i.pos;
  }
  posAndSideAtCoords(t, e = !0) {
    return this.readMeasured(), Qd(this, t, e);
  }
  /**
  Get the screen coordinates at the given document position.
  `side` determines whether the coordinates are based on the
  element before (-1) or after (1) the position (if no element is
  available on the given side, the method will transparently use
  another strategy to get reasonable coordinates).
  */
  coordsAtPos(t, e = 1) {
    this.readMeasured();
    let i = this.docView.coordsAt(t, e);
    if (!i || i.left == i.right)
      return i;
    let s = this.state.doc.lineAt(t), a = this.bidiSpans(s), u = a[Yi.find(a, t - s.from, -1, e)];
    return fa(i, u.dir == Yt.LTR == e > 0);
  }
  /**
  Return the rectangle around a given character. If `pos` does not
  point in front of a character that is in the viewport and
  rendered (i.e. not replaced, not a line break), this will return
  null. For space characters that are a line wrap point, this will
  return the position before the line break.
  */
  coordsForChar(t) {
    return this.readMeasured(), this.docView.coordsForChar(t);
  }
  /**
  The default width of a character in the editor. May not
  accurately reflect the width of all characters (given variable
  width fonts or styling of invididual ranges).
  */
  get defaultCharacterWidth() {
    return this.viewState.heightOracle.charWidth;
  }
  /**
  The default height of a line in the editor. May not be accurate
  for all lines.
  */
  get defaultLineHeight() {
    return this.viewState.heightOracle.lineHeight;
  }
  /**
  The text direction
  ([`direction`](https://developer.mozilla.org/en-US/docs/Web/CSS/direction)
  CSS property) of the editor's content element.
  */
  get textDirection() {
    return this.viewState.defaultTextDirection;
  }
  /**
  Find the text direction of the block at the given position, as
  assigned by CSS. If
  [`perLineTextDirection`](https://codemirror.net/6/docs/ref/#view.EditorView^perLineTextDirection)
  isn't enabled, or the given position is outside of the viewport,
  this will always return the same as
  [`textDirection`](https://codemirror.net/6/docs/ref/#view.EditorView.textDirection). Note that
  this may trigger a DOM layout.
  */
  textDirectionAt(t) {
    return !this.state.facet(qv) || t < this.viewport.from || t > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(t));
  }
  /**
  Whether this editor [wraps lines](https://codemirror.net/6/docs/ref/#view.EditorView.lineWrapping)
  (as determined by the
  [`white-space`](https://developer.mozilla.org/en-US/docs/Web/CSS/white-space)
  CSS property of its content element).
  */
  get lineWrapping() {
    return this.viewState.heightOracle.lineWrapping;
  }
  /**
  Returns the bidirectional text structure of the given line
  (which should be in the current document) as an array of span
  objects. The order of these spans matches the [text
  direction](https://codemirror.net/6/docs/ref/#view.EditorView.textDirection)—if that is
  left-to-right, the leftmost spans come first, otherwise the
  rightmost spans come first.
  */
  bidiSpans(t) {
    if (t.length > Hk)
      return Bv(t.length);
    let e = this.textDirectionAt(t.from), i;
    for (let a of this.bidiCache)
      if (a.from == t.from && a.dir == e && (a.fresh || Rv(a.isolates, i = x1(this, t))))
        return a.order;
    i || (i = x1(this, t));
    let s = bC(t.text, e, i);
    return this.bidiCache.push(new zu(t.from, t.to, e, i, !0, s)), s;
  }
  /**
  Check whether the editor has focus.
  */
  get hasFocus() {
    var t;
    return (this.dom.ownerDocument.hasFocus() || it.safari && ((t = this.inputState) === null || t === void 0 ? void 0 : t.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM;
  }
  /**
  Put focus on the editor.
  */
  focus() {
    this.observer.ignore(() => {
      kv(this.contentDOM), this.docView.updateSelection();
    });
  }
  /**
  Update the [root](https://codemirror.net/6/docs/ref/##view.EditorViewConfig.root) in which the editor lives. This is only
  necessary when moving the editor's existing DOM to a new window or shadow root.
  */
  setRoot(t) {
    this._root != t && (this._root = t, this.observer.setWindow((t.nodeType == 9 ? t : t.ownerDocument).defaultView || window), this.mountStyles());
  }
  /**
  Clean up this editor view, removing its element from the
  document, unregistering event handlers, and notifying
  plugins. The view instance can no longer be used after
  calling this.
  */
  destroy() {
    this.root.activeElement == this.contentDOM && this.contentDOM.blur();
    for (let t of this.plugins)
      t.destroy(this);
    this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0;
  }
  /**
  Returns an effect that can be
  [added](https://codemirror.net/6/docs/ref/#state.TransactionSpec.effects) to a transaction to
  cause it to scroll the given position or range into view.
  */
  static scrollIntoView(t, e = {}) {
    var i, s, a, u;
    return Po.of(new Os(typeof t == "number" ? G.cursor(t) : t, (i = e.y) !== null && i !== void 0 ? i : "nearest", (s = e.x) !== null && s !== void 0 ? s : "nearest", (a = e.yMargin) !== null && a !== void 0 ? a : 5, (u = e.xMargin) !== null && u !== void 0 ? u : 5));
  }
  /**
  Return an effect that resets the editor to its current (at the
  time this method was called) scroll position. Note that this
  only affects the editor's own scrollable element, not parents.
  See also
  [`EditorViewConfig.scrollTo`](https://codemirror.net/6/docs/ref/#view.EditorViewConfig.scrollTo).
  
  The effect should be used with a document identical to the one
  it was created for. Failing to do so is not an error, but may
  not scroll to the expected position. You can
  [map](https://codemirror.net/6/docs/ref/#state.StateEffect.map) the effect to account for changes.
  */
  scrollSnapshot() {
    let { scrollTop: t, scrollLeft: e } = this.scrollDOM, i = this.viewState.scrollAnchorAt(t);
    return Po.of(new Os(G.cursor(i.from), "start", "start", i.top - t, e, !0));
  }
  /**
  Enable or disable tab-focus mode, which disables key bindings
  for Tab and Shift-Tab, letting the browser's default
  focus-changing behavior go through instead. This is useful to
  prevent trapping keyboard users in your editor.
  
  Without argument, this toggles the mode. With a boolean, it
  enables (true) or disables it (false). Given a number, it
  temporarily enables the mode until that number of milliseconds
  have passed or another non-Tab key is pressed.
  */
  setTabFocusMode(t) {
    t == null ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : typeof t == "boolean" ? this.inputState.tabFocusMode = t ? 0 : -1 : this.inputState.tabFocusMode != 0 && (this.inputState.tabFocusMode = Date.now() + t);
  }
  /**
  Returns an extension that can be used to add DOM event handlers.
  The value should be an object mapping event names to handler
  functions. For any given event, such functions are ordered by
  extension precedence, and the first handler to return true will
  be assumed to have handled that event, and no other handlers or
  built-in behavior will be activated for it. These are registered
  on the [content element](https://codemirror.net/6/docs/ref/#view.EditorView.contentDOM), except
  for `scroll` handlers, which will be called any time the
  editor's [scroll element](https://codemirror.net/6/docs/ref/#view.EditorView.scrollDOM) or one of
  its parent nodes is scrolled.
  */
  static domEventHandlers(t) {
    return Pt.define(() => ({}), { eventHandlers: t });
  }
  /**
  Create an extension that registers DOM event observers. Contrary
  to event [handlers](https://codemirror.net/6/docs/ref/#view.EditorView^domEventHandlers),
  observers can't be prevented from running by a higher-precedence
  handler returning true. They also don't prevent other handlers
  and observers from running when they return true, and should not
  call `preventDefault`.
  */
  static domEventObservers(t) {
    return Pt.define(() => ({}), { eventObservers: t });
  }
  /**
  Create a theme extension. The first argument can be a
  [`style-mod`](https://github.com/marijnh/style-mod#documentation)
  style spec providing the styles for the theme. These will be
  prefixed with a generated class for the style.
  
  Because the selectors will be prefixed with a scope class, rule
  that directly match the editor's [wrapper
  element](https://codemirror.net/6/docs/ref/#view.EditorView.dom)—to which the scope class will be
  added—need to be explicitly differentiated by adding an `&` to
  the selector for that element—for example
  `&.cm-focused`.
  
  When `dark` is set to true, the theme will be marked as dark,
  which will cause the `&dark` rules from [base
  themes](https://codemirror.net/6/docs/ref/#view.EditorView^baseTheme) to be used (as opposed to
  `&light` when a light theme is active).
  */
  static theme(t, e) {
    let i = Pn.newName(), s = [iu.of(i), Qr.of(Fd(`.${i}`, t))];
    return e && e.dark && s.push(Id.of(!0)), s;
  }
  /**
  Create an extension that adds styles to the base theme. Like
  with [`theme`](https://codemirror.net/6/docs/ref/#view.EditorView^theme), use `&` to indicate the
  place of the editor wrapper element when directly targeting
  that. You can also use `&dark` or `&light` instead to only
  target editors with a dark or light theme.
  */
  static baseTheme(t) {
    return il.lowest(Qr.of(Fd("." + Pd, t, fS)));
  }
  /**
  Retrieve an editor view instance from the view's DOM
  representation.
  */
  static findFromDOM(t) {
    var e;
    let i = t.querySelector(".cm-content"), s = i && Jt.get(i) || Jt.get(t);
    return ((e = s?.root) === null || e === void 0 ? void 0 : e.view) || null;
  }
}
tt.styleModule = Qr;
tt.inputHandler = Uv;
tt.clipboardInputFilter = km;
tt.clipboardOutputFilter = Mm;
tt.scrollHandler = Yv;
tt.focusChangeEffect = Vv;
tt.perLineTextDirection = qv;
tt.exceptionSink = _v;
tt.updateListener = Xd;
tt.editable = dn;
tt.mouseSelectionStyle = Hv;
tt.dragMovesSelection = zv;
tt.clickAddsSelectionRange = Lv;
tt.decorations = ic;
tt.blockWrappers = Wv;
tt.outerDecorations = Em;
tt.atomicRanges = ka;
tt.bidiIsolatedRanges = Kv;
tt.cursorScrollMargin = /* @__PURE__ */ nt.define({
  combine: (l) => {
    let t = 5, e = 5;
    for (let i of l)
      typeof i == "number" ? t = e = i : { x: t, y: e } = i;
    return { x: t, y: e };
  }
});
tt.scrollMargins = Qv;
tt.darkTheme = Id;
tt.cspNonce = /* @__PURE__ */ nt.define({ combine: (l) => l.length ? l[0] : "" });
tt.contentAttributes = Tm;
tt.editorAttributes = Xv;
tt.lineWrapping = /* @__PURE__ */ tt.contentAttributes.of({ class: "cm-lineWrapping" });
tt.announce = /* @__PURE__ */ vt.define();
const Hk = 4096, Y1 = {};
class zu {
  constructor(t, e, i, s, a, u) {
    this.from = t, this.to = e, this.dir = i, this.isolates = s, this.fresh = a, this.order = u;
  }
  static update(t, e) {
    if (e.empty && !t.some((a) => a.fresh))
      return t;
    let i = [], s = t.length ? t[t.length - 1].dir : Yt.LTR;
    for (let a = Math.max(0, t.length - 10); a < t.length; a++) {
      let u = t[a];
      u.dir == s && !e.touchesRange(u.from, u.to) && i.push(new zu(e.mapPos(u.from, 1), e.mapPos(u.to, -1), u.dir, u.isolates, !1, u.order));
    }
    return i;
  }
}
function G1(l, t, e) {
  for (let i = l.state.facet(t), s = i.length - 1; s >= 0; s--) {
    let a = i[s], u = typeof a == "function" ? a(l) : a;
    u && wm(u, e);
  }
  return e;
}
const _k = it.mac ? "mac" : it.windows ? "win" : it.linux ? "linux" : "key";
function Uk(l, t) {
  const e = l.split(/-(?!$)/);
  let i = e[e.length - 1];
  i == "Space" && (i = " ");
  let s, a, u, c;
  for (let h = 0; h < e.length - 1; ++h) {
    const d = e[h];
    if (/^(cmd|meta|m)$/i.test(d))
      c = !0;
    else if (/^a(lt)?$/i.test(d))
      s = !0;
    else if (/^(c|ctrl|control)$/i.test(d))
      a = !0;
    else if (/^s(hift)?$/i.test(d))
      u = !0;
    else if (/^mod$/i.test(d))
      t == "mac" ? c = !0 : a = !0;
    else
      throw new Error("Unrecognized modifier name: " + d);
  }
  return s && (i = "Alt-" + i), a && (i = "Ctrl-" + i), c && (i = "Meta-" + i), u && (i = "Shift-" + i), i;
}
function nu(l, t, e) {
  return t.altKey && (l = "Alt-" + l), t.ctrlKey && (l = "Ctrl-" + l), t.metaKey && (l = "Meta-" + l), e !== !1 && t.shiftKey && (l = "Shift-" + l), l;
}
const Vk = /* @__PURE__ */ il.default(/* @__PURE__ */ tt.domEventHandlers({
  keydown(l, t) {
    return dS(hS(t.state), l, t, "editor");
  }
})), Ma = /* @__PURE__ */ nt.define({ enables: Vk }), X1 = /* @__PURE__ */ new WeakMap();
function hS(l) {
  let t = l.facet(Ma), e = X1.get(t);
  return e || X1.set(t, e = Yk(t.reduce((i, s) => i.concat(s), []))), e;
}
function qk(l, t, e) {
  return dS(hS(l.state), t, l, e);
}
let Wn = null;
const jk = 4e3;
function Yk(l, t = _k) {
  let e = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null), s = (u, c) => {
    let h = i[u];
    if (h == null)
      i[u] = c;
    else if (h != c)
      throw new Error("Key binding " + u + " is used both as a regular binding and as a multi-stroke prefix");
  }, a = (u, c, h, d, p) => {
    var y, b;
    let S = e[u] || (e[u] = /* @__PURE__ */ Object.create(null)), w = c.split(/ (?!$)/).map((O) => Uk(O, t));
    for (let O = 1; O < w.length; O++) {
      let U = w.slice(0, O).join(" ");
      s(U, !0), S[U] || (S[U] = {
        preventDefault: !0,
        stopPropagation: !1,
        run: [(V) => {
          let Z = Wn = { view: V, prefix: U, scope: u };
          return setTimeout(() => {
            Wn == Z && (Wn = null);
          }, jk), !0;
        }]
      });
    }
    let A = w.join(" ");
    s(A, !1);
    let k = S[A] || (S[A] = {
      preventDefault: !1,
      stopPropagation: !1,
      run: ((b = (y = S._any) === null || y === void 0 ? void 0 : y.run) === null || b === void 0 ? void 0 : b.slice()) || []
    });
    h && k.run.push(h), d && (k.preventDefault = !0), p && (k.stopPropagation = !0);
  };
  for (let u of l) {
    let c = u.scope ? u.scope.split(" ") : ["editor"];
    if (u.any)
      for (let d of c) {
        let p = e[d] || (e[d] = /* @__PURE__ */ Object.create(null));
        p._any || (p._any = { preventDefault: !1, stopPropagation: !1, run: [] });
        let { any: y } = u;
        for (let b in p)
          p[b].run.push((S) => y(S, $d));
      }
    let h = u[t] || u.key;
    if (h)
      for (let d of c)
        a(d, h, u.run, u.preventDefault, u.stopPropagation), u.shift && a(d, "Shift-" + h, u.shift, u.preventDefault, u.stopPropagation);
  }
  return e;
}
let $d = null;
function dS(l, t, e, i) {
  $d = t;
  let s = nC(t), a = qe(s, 0), u = qi(a) == s.length && s != " ", c = "", h = !1, d = !1, p = !1;
  Wn && Wn.view == e && Wn.scope == i && (c = Wn.prefix + " ", eS.indexOf(t.keyCode) < 0 && (d = !0, Wn = null));
  let y = /* @__PURE__ */ new Set(), b = (k) => {
    if (k) {
      for (let O of k.run)
        if (!y.has(O) && (y.add(O), O(e)))
          return k.stopPropagation && (p = !0), !0;
      k.preventDefault && (k.stopPropagation && (p = !0), d = !0);
    }
    return !1;
  }, S = l[i], w, A;
  return S && (b(S[c + nu(s, t, !u)]) ? h = !0 : u && (t.altKey || t.metaKey || t.ctrlKey) && // Ctrl-Alt may be used for AltGr on Windows
  !(it.windows && t.ctrlKey && t.altKey) && // Alt-combinations on macOS tend to be typed characters
  !(it.mac && t.altKey && !(t.ctrlKey || t.metaKey)) && (w = Fn[t.keyCode]) && w != s ? (b(S[c + nu(w, t, !0)]) || t.shiftKey && (A = oa[t.keyCode]) != s && A != w && b(S[c + nu(A, t, !1)])) && (h = !0) : u && t.shiftKey && b(S[c + nu(s, t, !0)]) && (h = !0), !h && b(S._any) && (h = !0)), d && (h = !0), h && p && t.stopPropagation(), $d = null, h;
}
class Dl {
  /**
  Create a marker with the given class and dimensions. If `width`
  is null, the DOM element will get no width style.
  */
  constructor(t, e, i, s, a) {
    this.className = t, this.left = e, this.top = i, this.width = s, this.height = a;
  }
  draw() {
    let t = document.createElement("div");
    return t.className = this.className, this.adjust(t), t;
  }
  update(t, e) {
    return e.className != this.className ? !1 : (this.adjust(t), !0);
  }
  adjust(t) {
    t.style.left = this.left + "px", t.style.top = this.top + "px", this.width != null && (t.style.width = this.width + "px"), t.style.height = this.height + "px";
  }
  eq(t) {
    return this.left == t.left && this.top == t.top && this.width == t.width && this.height == t.height && this.className == t.className;
  }
  /**
  Create a set of rectangles for the given selection range,
  assigning them theclass`className`. Will create a single
  rectangle for empty ranges, and a set of selection-style
  rectangles covering the range's content (in a bidi-aware
  way) for non-empty ones.
  */
  static forRange(t, e, i) {
    if (i.empty) {
      let s = t.coordsAtPos(i.head, i.assoc || 1);
      if (!s)
        return [];
      let a = mS(t);
      return [new Dl(e, s.left - a.left, s.top - a.top, null, s.bottom - s.top)];
    } else
      return Gk(t, e, i);
  }
}
function mS(l) {
  let t = l.scrollDOM.getBoundingClientRect();
  return { left: (l.textDirection == Yt.LTR ? t.left : t.right - l.scrollDOM.clientWidth * l.scaleX) - l.scrollDOM.scrollLeft * l.scaleX, top: t.top - l.scrollDOM.scrollTop * l.scaleY };
}
function W1(l, t, e, i) {
  let s = l.coordsAtPos(t, e * 2);
  if (!s)
    return i;
  let a = l.dom.getBoundingClientRect(), u = (s.top + s.bottom) / 2, c = l.posAtCoords({ x: a.left + 1, y: u }), h = l.posAtCoords({ x: a.right - 1, y: u });
  return c == null || h == null ? i : { from: Math.max(i.from, Math.min(c, h)), to: Math.min(i.to, Math.max(c, h)) };
}
function Gk(l, t, e) {
  if (e.to <= l.viewport.from || e.from >= l.viewport.to)
    return [];
  let i = Math.max(e.from, l.viewport.from), s = Math.min(e.to, l.viewport.to), a = l.textDirection == Yt.LTR, u = l.contentDOM, c = u.getBoundingClientRect(), h = mS(l), d = u.querySelector(".cm-line"), p = d && window.getComputedStyle(d), y = c.left + (p ? parseInt(p.paddingLeft) + Math.min(0, parseInt(p.textIndent)) : 0), b = c.right - (p ? parseInt(p.paddingRight) : 0), S = Kd(l, i, 1), w = Kd(l, s, -1), A = S.type == we.Text ? S : null, k = w.type == we.Text ? w : null;
  if (A && (l.lineWrapping || S.widgetLineBreaks) && (A = W1(l, i, 1, A)), k && (l.lineWrapping || w.widgetLineBreaks) && (k = W1(l, s, -1, k)), A && k && A.from == k.from && A.to == k.to)
    return U(V(e.from, e.to, A));
  {
    let T = A ? V(e.from, null, A) : Z(S, !1), H = k ? V(null, e.to, k) : Z(w, !0), R = [];
    return (A || S).to < (k || w).from - (A && k ? 1 : 0) || S.widgetLineBreaks > 1 && T.bottom + l.defaultLineHeight / 2 < H.top ? R.push(O(y, T.bottom, b, H.top)) : T.bottom < H.top && l.elementAtHeight((T.bottom + H.top) / 2).type == we.Text && (T.bottom = H.top = (T.bottom + H.top) / 2), U(T).concat(R).concat(U(H));
  }
  function O(T, H, R, P) {
    return new Dl(t, T - h.left, H - h.top, Math.max(0, R - T), P - H);
  }
  function U({ top: T, bottom: H, horizontal: R }) {
    let P = [];
    for (let K = 0; K < R.length; K += 2)
      P.push(O(R[K], T, R[K + 1], H));
    return P;
  }
  function V(T, H, R) {
    let P = 1e9, K = -1e9, rt = [];
    function ot(yt, bt, _, I, lt) {
      let ct = l.coordsAtPos(yt, yt == R.to ? -2 : 2), M = l.coordsAtPos(_, _ == R.from ? 2 : -2);
      !ct || !M || (P = Math.min(ct.top, M.top, P), K = Math.max(ct.bottom, M.bottom, K), lt == Yt.LTR ? rt.push(a && bt ? y : ct.left, a && I ? b : M.right) : rt.push(!a && I ? y : M.left, !a && bt ? b : ct.right));
    }
    let et = T ?? R.from, ht = H ?? R.to;
    for (let yt of l.visibleRanges)
      if (yt.to > et && yt.from < ht)
        for (let bt = Math.max(yt.from, et), _ = Math.min(yt.to, ht); ; ) {
          let I = l.state.doc.lineAt(bt);
          for (let lt of l.bidiSpans(I)) {
            let ct = lt.from + I.from, M = lt.to + I.from;
            if (ct >= _)
              break;
            M > bt && ot(Math.max(ct, bt), T == null && ct <= et, Math.min(M, _), H == null && M >= ht, lt.dir);
          }
          if (bt = I.to + 1, bt >= _)
            break;
        }
    return rt.length == 0 && ot(et, T == null, ht, H == null, l.textDirection), { top: P, bottom: K, horizontal: rt };
  }
  function Z(T, H) {
    let R = c.top + (H ? T.top : T.bottom);
    return { top: R, bottom: R, horizontal: [] };
  }
}
function Xk(l, t) {
  return l.constructor == t.constructor && l.eq(t);
}
class Wk {
  constructor(t, e) {
    this.view = t, this.layer = e, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = { read: this.measure.bind(this), write: this.draw.bind(this) }, this.dom = t.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), e.above && this.dom.classList.add("cm-layer-above"), e.class && this.dom.classList.add(e.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(t.state), t.requestMeasure(this.measureReq), e.mount && e.mount(this.dom, t);
  }
  update(t) {
    t.startState.facet(xu) != t.state.facet(xu) && this.setOrder(t.state), (this.layer.update(t, this.dom) || t.geometryChanged) && (this.scale(), t.view.requestMeasure(this.measureReq));
  }
  docViewUpdate(t) {
    this.layer.updateOnDocViewUpdate !== !1 && t.requestMeasure(this.measureReq);
  }
  setOrder(t) {
    let e = 0, i = t.facet(xu);
    for (; e < i.length && i[e] != this.layer; )
      e++;
    this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - e);
  }
  measure() {
    return this.layer.markers(this.view);
  }
  scale() {
    let { scaleX: t, scaleY: e } = this.view;
    (t != this.scaleX || e != this.scaleY) && (this.scaleX = t, this.scaleY = e, this.dom.style.transform = `scale(${1 / t}, ${1 / e})`);
  }
  draw(t) {
    if (t.length != this.drawn.length || t.some((e, i) => !Xk(e, this.drawn[i]))) {
      let e = this.dom.firstChild, i = 0;
      for (let s of t)
        s.update && e && s.constructor && this.drawn[i].constructor && s.update(e, this.drawn[i]) ? (e = e.nextSibling, i++) : this.dom.insertBefore(s.draw(), e);
      for (; e; ) {
        let s = e.nextSibling;
        e.remove(), e = s;
      }
      this.drawn = t, it.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none");
    }
  }
  destroy() {
    this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove();
  }
}
const xu = /* @__PURE__ */ nt.define();
function pS(l) {
  return [
    Pt.define((t) => new Wk(t, l)),
    xu.of(l)
  ];
}
const _s = /* @__PURE__ */ nt.define({
  combine(l) {
    return Ii(l, {
      cursorBlinkRate: 1200,
      drawRangeCursor: !0,
      iosSelectionHandles: !0
    }, {
      cursorBlinkRate: (t, e) => Math.min(t, e),
      drawRangeCursor: (t, e) => t || e
    });
  }
});
function Kk(l = {}) {
  return [
    _s.of(l),
    Qk,
    Zk,
    Ik,
    jv.of(!0)
  ];
}
function gS(l) {
  return l.startState.facet(_s) != l.state.facet(_s);
}
const Qk = /* @__PURE__ */ pS({
  above: !0,
  markers(l) {
    let { state: t } = l, e = t.facet(_s), i = [];
    for (let s of t.selection.ranges) {
      let a = s == t.selection.main;
      if (s.empty || e.drawRangeCursor && !(a && it.ios && e.iosSelectionHandles)) {
        let u = a ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary", c = s.empty ? s : G.cursor(s.head, s.assoc);
        for (let h of Dl.forRange(l, u, c))
          i.push(h);
      }
    }
    return i;
  },
  update(l, t) {
    l.transactions.some((i) => i.selection) && (t.style.animationName = t.style.animationName == "cm-blink" ? "cm-blink2" : "cm-blink");
    let e = gS(l);
    return e && K1(l.state, t), l.docChanged || l.selectionSet || e;
  },
  mount(l, t) {
    K1(t.state, l);
  },
  class: "cm-cursorLayer"
});
function K1(l, t) {
  t.style.animationDuration = l.facet(_s).cursorBlinkRate + "ms";
}
const Zk = /* @__PURE__ */ pS({
  above: !1,
  markers(l) {
    let t = [], { main: e, ranges: i } = l.state.selection;
    for (let s of i)
      if (!s.empty)
        for (let a of Dl.forRange(l, "cm-selectionBackground", s))
          t.push(a);
    if (it.ios && !e.empty && l.state.facet(_s).iosSelectionHandles) {
      for (let s of Dl.forRange(l, "cm-selectionHandle cm-selectionHandle-start", G.cursor(e.from, 1)))
        t.push(s);
      for (let s of Dl.forRange(l, "cm-selectionHandle cm-selectionHandle-end", G.cursor(e.to, 1)))
        t.push(s);
    }
    return t;
  },
  update(l, t) {
    return l.docChanged || l.selectionSet || l.viewportChanged || gS(l);
  },
  class: "cm-selectionLayer"
}), Ik = /* @__PURE__ */ il.highest(/* @__PURE__ */ tt.theme({
  ".cm-line": {
    "& ::selection, &::selection": { backgroundColor: "transparent !important" },
    caretColor: "transparent !important"
  },
  ".cm-content": {
    caretColor: "transparent !important",
    "& :focus": {
      caretColor: "initial !important",
      "&::selection, & ::selection": {
        backgroundColor: "Highlight !important"
      }
    }
  }
})), yS = /* @__PURE__ */ vt.define({
  map(l, t) {
    return l == null ? null : t.mapPos(l);
  }
}), Ir = /* @__PURE__ */ De.define({
  create() {
    return null;
  },
  update(l, t) {
    return l != null && (l = t.changes.mapPos(l)), t.effects.reduce((e, i) => i.is(yS) ? i.value : e, l);
  }
}), Pk = /* @__PURE__ */ Pt.fromClass(class {
  constructor(l) {
    this.view = l, this.cursor = null, this.measureReq = { read: this.readPos.bind(this), write: this.drawCursor.bind(this) };
  }
  update(l) {
    var t;
    let e = l.state.field(Ir);
    e == null ? this.cursor != null && ((t = this.cursor) === null || t === void 0 || t.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (l.startState.field(Ir) != e || l.docChanged || l.geometryChanged) && this.view.requestMeasure(this.measureReq));
  }
  readPos() {
    let { view: l } = this, t = l.state.field(Ir), e = t != null && l.coordsAtPos(t);
    if (!e)
      return null;
    let i = l.scrollDOM.getBoundingClientRect();
    return {
      left: e.left - i.left + l.scrollDOM.scrollLeft * l.scaleX,
      top: e.top - i.top + l.scrollDOM.scrollTop * l.scaleY,
      height: e.bottom - e.top
    };
  }
  drawCursor(l) {
    if (this.cursor) {
      let { scaleX: t, scaleY: e } = this.view;
      l ? (this.cursor.style.left = l.left / t + "px", this.cursor.style.top = l.top / e + "px", this.cursor.style.height = l.height / e + "px") : this.cursor.style.left = "-100000px";
    }
  }
  destroy() {
    this.cursor && this.cursor.remove();
  }
  setDropPos(l) {
    this.view.state.field(Ir) != l && this.view.dispatch({ effects: yS.of(l) });
  }
}, {
  eventObservers: {
    dragover(l) {
      this.setDropPos(this.view.posAtCoords({ x: l.clientX, y: l.clientY }));
    },
    dragleave(l) {
      (l.target == this.view.contentDOM || !this.view.contentDOM.contains(l.relatedTarget)) && this.setDropPos(null);
    },
    dragend() {
      this.setDropPos(null);
    },
    drop() {
      this.setDropPos(null);
    }
  }
});
function Fk() {
  return [Ir, Pk];
}
function Q1(l, t, e, i, s) {
  t.lastIndex = 0;
  for (let a = l.iterRange(e, i), u = e, c; !a.next().done; u += a.value.length)
    if (!a.lineBreak)
      for (; c = t.exec(a.value); )
        s(u + c.index, c);
}
function $k(l, t) {
  let e = l.visibleRanges;
  if (e.length == 1 && e[0].from == l.viewport.from && e[0].to == l.viewport.to)
    return e;
  let i = [];
  for (let { from: s, to: a } of e)
    s = Math.max(l.state.doc.lineAt(s).from, s - t), a = Math.min(l.state.doc.lineAt(a).to, a + t), i.length && i[i.length - 1].to >= s ? i[i.length - 1].to = a : i.push({ from: s, to: a });
  return i;
}
class Jk {
  /**
  Create a decorator.
  */
  constructor(t) {
    const { regexp: e, decoration: i, decorate: s, boundary: a, maxLength: u = 1e3 } = t;
    if (!e.global)
      throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
    if (this.regexp = e, s)
      this.addMatch = (c, h, d, p) => s(p, d, d + c[0].length, c, h);
    else if (typeof i == "function")
      this.addMatch = (c, h, d, p) => {
        let y = i(c, h, d);
        y && p(d, d + c[0].length, y);
      };
    else if (i)
      this.addMatch = (c, h, d, p) => p(d, d + c[0].length, i);
    else
      throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
    this.boundary = a, this.maxLength = u;
  }
  /**
  Compute the full set of decorations for matches in the given
  view's viewport. You'll want to call this when initializing your
  plugin.
  */
  createDeco(t) {
    let e = new Qi(), i = e.add.bind(e);
    for (let { from: s, to: a } of $k(t, this.maxLength))
      Q1(t.state.doc, this.regexp, s, a, (u, c) => this.addMatch(c, t, u, i));
    return e.finish();
  }
  /**
  Update a set of decorations for a view update. `deco` _must_ be
  the set of decorations produced by _this_ `MatchDecorator` for
  the view state before the update.
  */
  updateDeco(t, e) {
    let i = 1e9, s = -1;
    return t.docChanged && t.changes.iterChanges((a, u, c, h) => {
      h >= t.view.viewport.from && c <= t.view.viewport.to && (i = Math.min(c, i), s = Math.max(h, s));
    }), t.viewportMoved || s - i > 1e3 ? this.createDeco(t.view) : s > -1 ? this.updateRange(t.view, e.map(t.changes), i, s) : e;
  }
  updateRange(t, e, i, s) {
    for (let a of t.visibleRanges) {
      let u = Math.max(a.from, i), c = Math.min(a.to, s);
      if (c >= u) {
        let h = t.state.doc.lineAt(u), d = h.to < c ? t.state.doc.lineAt(c) : h, p = Math.max(a.from, h.from), y = Math.min(a.to, d.to);
        if (this.boundary) {
          for (; u > h.from; u--)
            if (this.boundary.test(h.text[u - 1 - h.from])) {
              p = u;
              break;
            }
          for (; c < d.to; c++)
            if (this.boundary.test(d.text[c - d.from])) {
              y = c;
              break;
            }
        }
        let b = [], S, w = (A, k, O) => b.push(O.range(A, k));
        if (h == d)
          for (this.regexp.lastIndex = p - h.from; (S = this.regexp.exec(h.text)) && S.index < y - h.from; )
            this.addMatch(S, t, S.index + h.from, w);
        else
          Q1(t.state.doc, this.regexp, p, y, (A, k) => this.addMatch(k, t, A, w));
        e = e.update({ filterFrom: p, filterTo: y, filter: (A, k) => A < p || k > y, add: b });
      }
    }
    return e;
  }
}
const Jd = /x/.unicode != null ? "gu" : "g", tM = /* @__PURE__ */ new RegExp(`[\0-\b
--­؜​‎‏\u2028\u2029‭‮⁦⁧⁩\uFEFF￹-￼]`, Jd), eM = {
  0: "null",
  7: "bell",
  8: "backspace",
  10: "newline",
  11: "vertical tab",
  13: "carriage return",
  27: "escape",
  8203: "zero width space",
  8204: "zero width non-joiner",
  8205: "zero width joiner",
  8206: "left-to-right mark",
  8207: "right-to-left mark",
  8232: "line separator",
  8237: "left-to-right override",
  8238: "right-to-left override",
  8294: "left-to-right isolate",
  8295: "right-to-left isolate",
  8297: "pop directional isolate",
  8233: "paragraph separator",
  65279: "zero width no-break space",
  65532: "object replacement"
};
let Fh = null;
function iM() {
  var l;
  if (Fh == null && typeof document < "u" && document.body) {
    let t = document.body.style;
    Fh = ((l = t.tabSize) !== null && l !== void 0 ? l : t.MozTabSize) != null;
  }
  return Fh || !1;
}
const wu = /* @__PURE__ */ nt.define({
  combine(l) {
    let t = Ii(l, {
      render: null,
      specialChars: tM,
      addSpecialChars: null
    });
    return (t.replaceTabs = !iM()) && (t.specialChars = new RegExp("	|" + t.specialChars.source, Jd)), t.addSpecialChars && (t.specialChars = new RegExp(t.specialChars.source + "|" + t.addSpecialChars.source, Jd)), t;
  }
});
function nM(l = {}) {
  return [wu.of(l), lM()];
}
let Z1 = null;
function lM() {
  return Z1 || (Z1 = Pt.fromClass(class {
    constructor(l) {
      this.view = l, this.decorations = ft.none, this.decorationCache = /* @__PURE__ */ Object.create(null), this.decorator = this.makeDecorator(l.state.facet(wu)), this.decorations = this.decorator.createDeco(l);
    }
    makeDecorator(l) {
      return new Jk({
        regexp: l.specialChars,
        decoration: (t, e, i) => {
          let { doc: s } = e.state, a = qe(t[0], 0);
          if (a == 9) {
            let u = s.lineAt(i), c = e.state.tabSize, h = qs(u.text, c, i - u.from);
            return ft.replace({
              widget: new oM((c - h % c) * this.view.defaultCharacterWidth / this.view.scaleX)
            });
          }
          return this.decorationCache[a] || (this.decorationCache[a] = ft.replace({ widget: new aM(l, a) }));
        },
        boundary: l.replaceTabs ? void 0 : /[^]/
      });
    }
    update(l) {
      let t = l.state.facet(wu);
      l.startState.facet(wu) != t ? (this.decorator = this.makeDecorator(t), this.decorations = this.decorator.createDeco(l.view)) : this.decorations = this.decorator.updateDeco(l, this.decorations);
    }
  }, {
    decorations: (l) => l.decorations
  }));
}
const sM = "•";
function rM(l) {
  return l >= 32 ? sM : l == 10 ? "␤" : String.fromCharCode(9216 + l);
}
class aM extends Pi {
  constructor(t, e) {
    super(), this.options = t, this.code = e;
  }
  eq(t) {
    return t.code == this.code;
  }
  toDOM(t) {
    let e = rM(this.code), i = t.state.phrase("Control character") + " " + (eM[this.code] || "0x" + this.code.toString(16)), s = this.options.render && this.options.render(this.code, i, e);
    if (s)
      return s;
    let a = document.createElement("span");
    return a.textContent = e, a.title = i, a.setAttribute("aria-label", i), a.className = "cm-specialChar", a;
  }
  ignoreEvent() {
    return !1;
  }
}
class oM extends Pi {
  constructor(t) {
    super(), this.width = t;
  }
  eq(t) {
    return t.width == this.width;
  }
  toDOM() {
    let t = document.createElement("span");
    return t.textContent = "	", t.className = "cm-tab", t.style.width = this.width + "px", t;
  }
  ignoreEvent() {
    return !1;
  }
}
function uM() {
  return fM;
}
const cM = /* @__PURE__ */ ft.line({ class: "cm-activeLine" }), fM = /* @__PURE__ */ Pt.fromClass(class {
  constructor(l) {
    this.decorations = this.getDeco(l);
  }
  update(l) {
    (l.docChanged || l.selectionSet) && (this.decorations = this.getDeco(l.view));
  }
  getDeco(l) {
    let t = -1, e = [];
    for (let i of l.state.selection.ranges) {
      let s = l.lineBlockAt(i.head);
      s.from > t && (e.push(cM.range(s.from)), t = s.from);
    }
    return ft.set(e);
  }
}, {
  decorations: (l) => l.decorations
});
class hM extends Pi {
  constructor(t) {
    super(), this.content = t;
  }
  toDOM(t) {
    let e = document.createElement("span");
    return e.className = "cm-placeholder", e.style.pointerEvents = "none", e.appendChild(typeof this.content == "string" ? document.createTextNode(this.content) : typeof this.content == "function" ? this.content(t) : this.content.cloneNode(!0)), e.setAttribute("aria-hidden", "true"), e;
  }
  coordsAt(t) {
    let e = t.firstChild ? ta(t.firstChild) : [];
    if (!e.length)
      return null;
    let i = window.getComputedStyle(t.parentNode), s = fa(e[0], i.direction != "rtl"), a = parseInt(i.lineHeight);
    return s.bottom - s.top > a * 1.5 ? { left: s.left, right: s.right, top: s.top, bottom: s.top + a } : s;
  }
  ignoreEvent() {
    return !1;
  }
}
function dM(l) {
  let t = Pt.fromClass(class {
    constructor(e) {
      this.view = e, this.placeholder = l ? ft.set([ft.widget({ widget: new hM(l), side: 1 }).range(0)]) : ft.none;
    }
    get decorations() {
      return this.view.state.doc.length ? ft.none : this.placeholder;
    }
  }, { decorations: (e) => e.decorations });
  return typeof l == "string" ? [
    t,
    tt.contentAttributes.of({ "aria-placeholder": l })
  ] : t;
}
const tm = 2e3;
function mM(l, t, e) {
  let i = Math.min(t.line, e.line), s = Math.max(t.line, e.line), a = [];
  if (t.off > tm || e.off > tm || t.col < 0 || e.col < 0) {
    let u = Math.min(t.off, e.off), c = Math.max(t.off, e.off);
    for (let h = i; h <= s; h++) {
      let d = l.doc.line(h);
      d.length <= c && a.push(G.range(d.from + u, d.to + c));
    }
  } else {
    let u = Math.min(t.col, e.col), c = Math.max(t.col, e.col);
    for (let h = i; h <= s; h++) {
      let d = l.doc.line(h), p = Nd(d.text, u, l.tabSize, !0);
      if (p < 0)
        a.push(G.cursor(d.to));
      else {
        let y = Nd(d.text, c, l.tabSize);
        a.push(G.range(d.from + p, d.from + y));
      }
    }
  }
  return a;
}
function pM(l, t) {
  let e = l.coordsAtPos(l.viewport.from);
  return e ? Math.round(Math.abs((e.left - t) / l.defaultCharacterWidth)) : -1;
}
function I1(l, t) {
  let e = l.posAtCoords({ x: t.clientX, y: t.clientY }, !1), i = l.state.doc.lineAt(e), s = e - i.from, a = s > tm ? -1 : s == i.length ? pM(l, t.clientX) : qs(i.text, l.state.tabSize, e - i.from);
  return { line: i.number, col: a, off: s };
}
function gM(l, t) {
  let e = I1(l, t), i = l.state.selection;
  return e ? {
    update(s) {
      if (s.docChanged) {
        let a = s.changes.mapPos(s.startState.doc.line(e.line).from), u = s.state.doc.lineAt(a);
        e = { line: u.number, col: e.col, off: Math.min(e.off, u.length) }, i = i.map(s.changes);
      }
    },
    get(s, a, u) {
      let c = I1(l, s);
      if (!c)
        return i;
      let h = mM(l.state, e, c);
      return h.length ? u ? G.create(h.concat(i.ranges)) : G.create(h) : i;
    }
  } : null;
}
function yM(l) {
  let t = ((e) => e.altKey && e.button == 0);
  return tt.mouseSelectionStyle.of((e, i) => t(i) ? gM(e, i) : null);
}
const bM = {
  Alt: [18, (l) => !!l.altKey],
  Control: [17, (l) => !!l.ctrlKey],
  Shift: [16, (l) => !!l.shiftKey],
  Meta: [91, (l) => !!l.metaKey]
}, vM = { style: "cursor: crosshair" };
function SM(l = {}) {
  let [t, e] = bM[l.key || "Alt"], i = Pt.fromClass(class {
    constructor(s) {
      this.view = s, this.isDown = !1;
    }
    set(s) {
      this.isDown != s && (this.isDown = s, this.view.update([]));
    }
  }, {
    eventObservers: {
      keydown(s) {
        this.set(s.keyCode == t || e(s));
      },
      keyup(s) {
        (s.keyCode == t || !e(s)) && this.set(!1);
      },
      mousemove(s) {
        this.set(e(s));
      }
    }
  });
  return [
    i,
    tt.contentAttributes.of((s) => {
      var a;
      return !((a = s.plugin(i)) === null || a === void 0) && a.isDown ? vM : null;
    })
  ];
}
const lu = "-10000px";
class bS {
  constructor(t, e, i, s) {
    this.facet = e, this.createTooltipView = i, this.removeTooltipView = s, this.input = t.state.facet(e), this.tooltips = this.input.filter((u) => u);
    let a = null;
    this.tooltipViews = this.tooltips.map((u) => a = i(u, a));
  }
  update(t, e) {
    var i;
    let s = t.state.facet(this.facet), a = s.filter((h) => h);
    if (s === this.input) {
      for (let h of this.tooltipViews)
        h.update && h.update(t);
      return !1;
    }
    let u = [], c = e ? [] : null;
    for (let h = 0; h < a.length; h++) {
      let d = a[h], p = -1;
      if (d) {
        for (let y = 0; y < this.tooltips.length; y++) {
          let b = this.tooltips[y];
          b && b.create == d.create && (p = y);
        }
        if (p < 0)
          u[h] = this.createTooltipView(d, h ? u[h - 1] : null), c && (c[h] = !!d.above);
        else {
          let y = u[h] = this.tooltipViews[p];
          c && (c[h] = e[p]), y.update && y.update(t);
        }
      }
    }
    for (let h of this.tooltipViews)
      u.indexOf(h) < 0 && (this.removeTooltipView(h), (i = h.destroy) === null || i === void 0 || i.call(h));
    return e && (c.forEach((h, d) => e[d] = h), e.length = c.length), this.input = s, this.tooltips = a, this.tooltipViews = u, !0;
  }
}
function xM(l) {
  let t = l.dom.ownerDocument.documentElement;
  return { top: 0, left: 0, bottom: t.clientHeight, right: t.clientWidth };
}
const $h = /* @__PURE__ */ nt.define({
  combine: (l) => {
    var t, e, i;
    return {
      position: it.ios ? "absolute" : ((t = l.find((s) => s.position)) === null || t === void 0 ? void 0 : t.position) || "fixed",
      parent: ((e = l.find((s) => s.parent)) === null || e === void 0 ? void 0 : e.parent) || null,
      tooltipSpace: ((i = l.find((s) => s.tooltipSpace)) === null || i === void 0 ? void 0 : i.tooltipSpace) || xM
    };
  }
}), P1 = /* @__PURE__ */ new WeakMap(), Nm = /* @__PURE__ */ Pt.fromClass(class {
  constructor(l) {
    this.view = l, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
    let t = l.state.facet($h);
    this.position = t.position, this.parent = t.parent, this.classes = l.themeClasses, this.createContainer(), this.measureReq = { read: this.readMeasure.bind(this), write: this.writeMeasure.bind(this), key: this }, this.resizeObserver = typeof ResizeObserver == "function" ? new ResizeObserver(() => this.measureSoon()) : null, this.manager = new bS(l, Lm, (e, i) => this.createTooltip(e, i), (e) => {
      this.resizeObserver && this.resizeObserver.unobserve(e.dom), e.dom.remove();
    }), this.above = this.manager.tooltips.map((e) => !!e.above), this.intersectionObserver = typeof IntersectionObserver == "function" ? new IntersectionObserver((e) => {
      Date.now() > this.lastTransaction - 50 && e.length > 0 && e[e.length - 1].intersectionRatio < 1 && this.measureSoon();
    }, { threshold: [1] }) : null, this.observeIntersection(), l.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure();
  }
  createContainer() {
    this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom;
  }
  observeIntersection() {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
      for (let l of this.manager.tooltipViews)
        this.intersectionObserver.observe(l.dom);
    }
  }
  measureSoon() {
    this.measureTimeout < 0 && (this.measureTimeout = setTimeout(() => {
      this.measureTimeout = -1, this.maybeMeasure();
    }, 50));
  }
  update(l) {
    l.transactions.length && (this.lastTransaction = Date.now());
    let t = this.manager.update(l, this.above);
    t && this.observeIntersection();
    let e = t || l.geometryChanged, i = l.state.facet($h);
    if (i.position != this.position && !this.madeAbsolute) {
      this.position = i.position;
      for (let s of this.manager.tooltipViews)
        s.dom.style.position = this.position;
      e = !0;
    }
    if (i.parent != this.parent) {
      this.parent && this.container.remove(), this.parent = i.parent, this.createContainer();
      for (let s of this.manager.tooltipViews)
        this.container.appendChild(s.dom);
      e = !0;
    } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
    e && this.maybeMeasure();
  }
  createTooltip(l, t) {
    let e = l.create(this.view), i = t ? t.dom : null;
    if (e.dom.classList.add("cm-tooltip"), l.arrow && !e.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
      let s = document.createElement("div");
      s.className = "cm-tooltip-arrow", e.dom.appendChild(s);
    }
    return e.dom.style.position = this.position, e.dom.style.top = lu, e.dom.style.left = "0px", this.container.insertBefore(e.dom, i), e.mount && e.mount(this.view), this.resizeObserver && this.resizeObserver.observe(e.dom), e;
  }
  destroy() {
    var l, t, e;
    this.view.win.removeEventListener("resize", this.measureSoon);
    for (let i of this.manager.tooltipViews)
      i.dom.remove(), (l = i.destroy) === null || l === void 0 || l.call(i);
    this.parent && this.container.remove(), (t = this.resizeObserver) === null || t === void 0 || t.disconnect(), (e = this.intersectionObserver) === null || e === void 0 || e.disconnect(), clearTimeout(this.measureTimeout);
  }
  readMeasure() {
    let l = 1, t = 1, e = !1;
    if (this.position == "fixed" && this.manager.tooltipViews.length) {
      let { dom: a } = this.manager.tooltipViews[0];
      if (it.safari) {
        let u = a.getBoundingClientRect();
        e = Math.abs(u.top + 1e4) > 1 || Math.abs(u.left) > 1;
      } else
        e = !!a.offsetParent && a.offsetParent != this.container.ownerDocument.body;
    }
    if (e || this.position == "absolute")
      if (this.parent) {
        let a = this.parent.getBoundingClientRect();
        a.width && a.height && (l = a.width / this.parent.offsetWidth, t = a.height / this.parent.offsetHeight);
      } else
        ({ scaleX: l, scaleY: t } = this.view.viewState);
    let i = this.view.scrollDOM.getBoundingClientRect(), s = Dm(this.view);
    return {
      visible: {
        left: i.left + s.left,
        top: i.top + s.top,
        right: i.right - s.right,
        bottom: i.bottom - s.bottom
      },
      parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
      pos: this.manager.tooltips.map((a, u) => {
        let c = this.manager.tooltipViews[u];
        return c.getCoords ? c.getCoords(a.pos) : this.view.coordsAtPos(a.pos);
      }),
      size: this.manager.tooltipViews.map(({ dom: a }) => a.getBoundingClientRect()),
      space: this.view.state.facet($h).tooltipSpace(this.view),
      scaleX: l,
      scaleY: t,
      makeAbsolute: e
    };
  }
  writeMeasure(l) {
    var t;
    if (l.makeAbsolute) {
      this.madeAbsolute = !0, this.position = "absolute";
      for (let c of this.manager.tooltipViews)
        c.dom.style.position = "absolute";
    }
    let { visible: e, space: i, scaleX: s, scaleY: a } = l, u = [];
    for (let c = 0; c < this.manager.tooltips.length; c++) {
      let h = this.manager.tooltips[c], d = this.manager.tooltipViews[c], { dom: p } = d, y = l.pos[c], b = l.size[c];
      if (!y || h.clip !== !1 && (y.bottom <= Math.max(e.top, i.top) || y.top >= Math.min(e.bottom, i.bottom) || y.right < Math.max(e.left, i.left) - 0.1 || y.left > Math.min(e.right, i.right) + 0.1)) {
        p.style.top = lu;
        continue;
      }
      let S = h.arrow ? d.dom.querySelector(".cm-tooltip-arrow") : null, w = S ? 7 : 0, A = b.right - b.left, k = (t = P1.get(d)) !== null && t !== void 0 ? t : b.bottom - b.top, O = d.offset || AM, U = this.view.textDirection == Yt.LTR, V = b.width > i.right - i.left ? U ? i.left : i.right - b.width : U ? Math.max(i.left, Math.min(y.left - (S ? 14 : 0) + O.x, i.right - A)) : Math.min(Math.max(i.left, y.left - A + (S ? 14 : 0) - O.x), i.right - A), Z = this.above[c];
      !h.strictSide && (Z ? y.top - k - w - O.y < i.top : y.bottom + k + w + O.y > i.bottom) && Z == i.bottom - y.bottom > y.top - i.top && (Z = this.above[c] = !Z);
      let T = (Z ? y.top - i.top : i.bottom - y.bottom) - w;
      if (T < k && d.resize !== !1) {
        if (T < this.view.defaultLineHeight) {
          p.style.top = lu;
          continue;
        }
        P1.set(d, k), p.style.height = (k = T) / a + "px";
      } else p.style.height && (p.style.height = "");
      let H = Z ? y.top - k - w - O.y : y.bottom + w + O.y, R = V + A;
      if (d.overlap !== !0)
        for (let P of u)
          P.left < R && P.right > V && P.top < H + k && P.bottom > H && (H = Z ? P.top - k - 2 - w : P.bottom + w + 2);
      if (this.position == "absolute" ? (p.style.top = (H - l.parent.top) / a + "px", F1(p, (V - l.parent.left) / s)) : (p.style.top = H / a + "px", F1(p, V / s)), S) {
        let P = y.left + (U ? O.x : -O.x) - (V + 14 - 7);
        S.style.left = P / s + "px";
      }
      d.overlap !== !0 && u.push({ left: V, top: H, right: R, bottom: H + k }), p.classList.toggle("cm-tooltip-above", Z), p.classList.toggle("cm-tooltip-below", !Z), d.positioned && d.positioned(l.space);
    }
  }
  maybeMeasure() {
    if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
      for (let l of this.manager.tooltipViews)
        l.dom.style.top = lu;
  }
}, {
  eventObservers: {
    scroll() {
      this.maybeMeasure();
    }
  }
});
function F1(l, t) {
  let e = parseInt(l.style.left, 10);
  (isNaN(e) || Math.abs(t - e) > 1) && (l.style.left = t + "px");
}
const wM = /* @__PURE__ */ tt.baseTheme({
  ".cm-tooltip": {
    zIndex: 500,
    boxSizing: "border-box"
  },
  "&light .cm-tooltip": {
    border: "1px solid #bbb",
    backgroundColor: "#f5f5f5"
  },
  "&light .cm-tooltip-section:not(:first-child)": {
    borderTop: "1px solid #bbb"
  },
  "&dark .cm-tooltip": {
    backgroundColor: "#333338",
    color: "white"
  },
  ".cm-tooltip-arrow": {
    height: "7px",
    width: "14px",
    position: "absolute",
    zIndex: -1,
    overflow: "hidden",
    "&:before, &:after": {
      content: "''",
      position: "absolute",
      width: 0,
      height: 0,
      borderLeft: "7px solid transparent",
      borderRight: "7px solid transparent"
    },
    ".cm-tooltip-above &": {
      bottom: "-7px",
      "&:before": {
        borderTop: "7px solid #bbb"
      },
      "&:after": {
        borderTop: "7px solid #f5f5f5",
        bottom: "1px"
      }
    },
    ".cm-tooltip-below &": {
      top: "-7px",
      "&:before": {
        borderBottom: "7px solid #bbb"
      },
      "&:after": {
        borderBottom: "7px solid #f5f5f5",
        top: "1px"
      }
    }
  },
  "&dark .cm-tooltip .cm-tooltip-arrow": {
    "&:before": {
      borderTopColor: "#333338",
      borderBottomColor: "#333338"
    },
    "&:after": {
      borderTopColor: "transparent",
      borderBottomColor: "transparent"
    }
  }
}), AM = { x: 0, y: 0 }, Lm = /* @__PURE__ */ nt.define({
  enables: [Nm, wM]
}), Hu = /* @__PURE__ */ nt.define({
  combine: (l) => l.reduce((t, e) => t.concat(e), [])
});
class rc {
  // Needs to be static so that host tooltip instances always match
  static create(t) {
    return new rc(t);
  }
  constructor(t) {
    this.view = t, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new bS(t, Hu, (e, i) => this.createHostedView(e, i), (e) => e.dom.remove());
  }
  createHostedView(t, e) {
    let i = t.create(this.view);
    return i.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(i.dom, e ? e.dom.nextSibling : this.dom.firstChild), this.mounted && i.mount && i.mount(this.view), i;
  }
  mount(t) {
    for (let e of this.manager.tooltipViews)
      e.mount && e.mount(t);
    this.mounted = !0;
  }
  positioned(t) {
    for (let e of this.manager.tooltipViews)
      e.positioned && e.positioned(t);
  }
  update(t) {
    this.manager.update(t);
  }
  destroy() {
    var t;
    for (let e of this.manager.tooltipViews)
      (t = e.destroy) === null || t === void 0 || t.call(e);
  }
  passProp(t) {
    let e;
    for (let i of this.manager.tooltipViews) {
      let s = i[t];
      if (s !== void 0) {
        if (e === void 0)
          e = s;
        else if (e !== s)
          return;
      }
    }
    return e;
  }
  get offset() {
    return this.passProp("offset");
  }
  get getCoords() {
    return this.passProp("getCoords");
  }
  get overlap() {
    return this.passProp("overlap");
  }
  get resize() {
    return this.passProp("resize");
  }
}
const CM = /* @__PURE__ */ Lm.compute([Hu], (l) => {
  let t = l.facet(Hu);
  return t.length === 0 ? null : {
    pos: Math.min(...t.map((e) => e.pos)),
    end: Math.max(...t.map((e) => {
      var i;
      return (i = e.end) !== null && i !== void 0 ? i : e.pos;
    })),
    create: rc.create,
    above: t[0].above,
    arrow: t.some((e) => e.arrow)
  };
});
class kM {
  constructor(t, e, i, s, a) {
    this.view = t, this.source = e, this.field = i, this.setHover = s, this.hoverTime = a, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = { x: 0, y: 0, target: t.dom, time: 0 }, this.checkHover = this.checkHover.bind(this), t.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), t.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this));
  }
  update() {
    this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout(() => this.startHover(), 20));
  }
  get active() {
    return this.view.state.field(this.field);
  }
  checkHover() {
    if (this.hoverTimeout = -1, this.active.length)
      return;
    let t = Date.now() - this.lastMove.time;
    t < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - t) : this.startHover();
  }
  startHover() {
    clearTimeout(this.restartTimeout);
    let { view: t, lastMove: e } = this, i = t.docView.tile.nearest(e.target);
    if (!i)
      return;
    let s, a = 1;
    if (i.isWidget())
      s = i.posAtStart;
    else {
      if (s = t.posAtCoords(e), s == null)
        return;
      let c = t.coordsAtPos(s);
      if (!c || e.y < c.top || e.y > c.bottom || e.x < c.left - t.defaultCharacterWidth || e.x > c.right + t.defaultCharacterWidth)
        return;
      let h = t.bidiSpans(t.state.doc.lineAt(s)).find((p) => p.from <= s && p.to >= s), d = h && h.dir == Yt.RTL ? -1 : 1;
      a = e.x < c.left ? -d : d;
    }
    let u = this.source(t, s, a);
    if (u?.then) {
      let c = this.pending = { pos: s };
      u.then((h) => {
        this.pending == c && (this.pending = null, h && !(Array.isArray(h) && !h.length) && t.dispatch({ effects: this.setHover.of(Array.isArray(h) ? h : [h]) }));
      }, (h) => Ge(t.state, h, "hover tooltip"));
    } else u && !(Array.isArray(u) && !u.length) && t.dispatch({ effects: this.setHover.of(Array.isArray(u) ? u : [u]) });
  }
  get tooltip() {
    let t = this.view.plugin(Nm), e = t ? t.manager.tooltips.findIndex((i) => i.create == rc.create) : -1;
    return e > -1 ? t.manager.tooltipViews[e] : null;
  }
  mousemove(t) {
    var e, i;
    this.lastMove = { x: t.clientX, y: t.clientY, target: t.target, time: Date.now() }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
    let { active: s, tooltip: a } = this;
    if (s.length && a && !MM(a.dom, t) || this.pending) {
      let { pos: u } = s[0] || this.pending, c = (i = (e = s[0]) === null || e === void 0 ? void 0 : e.end) !== null && i !== void 0 ? i : u;
      (u == c ? this.view.posAtCoords(this.lastMove) != u : !TM(this.view, u, c, t.clientX, t.clientY)) && (this.view.dispatch({ effects: this.setHover.of([]) }), this.pending = null);
    }
  }
  mouseleave(t) {
    clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
    let { active: e } = this;
    if (e.length) {
      let { tooltip: i } = this;
      i && i.dom.contains(t.relatedTarget) ? this.watchTooltipLeave(i.dom) : this.view.dispatch({ effects: this.setHover.of([]) });
    }
  }
  watchTooltipLeave(t) {
    let e = (i) => {
      t.removeEventListener("mouseleave", e), this.active.length && !this.view.dom.contains(i.relatedTarget) && this.view.dispatch({ effects: this.setHover.of([]) });
    };
    t.addEventListener("mouseleave", e);
  }
  destroy() {
    clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove);
  }
}
const su = 4;
function MM(l, t) {
  let { left: e, right: i, top: s, bottom: a } = l.getBoundingClientRect(), u;
  if (u = l.querySelector(".cm-tooltip-arrow")) {
    let c = u.getBoundingClientRect();
    s = Math.min(c.top, s), a = Math.max(c.bottom, a);
  }
  return t.clientX >= e - su && t.clientX <= i + su && t.clientY >= s - su && t.clientY <= a + su;
}
function TM(l, t, e, i, s, a) {
  let u = l.scrollDOM.getBoundingClientRect(), c = l.documentTop + l.documentPadding.top + l.contentHeight;
  if (u.left > i || u.right < i || u.top > s || Math.min(u.bottom, c) < s)
    return !1;
  let h = l.posAtCoords({ x: i, y: s }, !1);
  return h >= t && h <= e;
}
function EM(l, t = {}) {
  let e = vt.define(), i = De.define({
    create() {
      return [];
    },
    update(s, a) {
      if (s.length && (t.hideOnChange && (a.docChanged || a.selection) ? s = [] : t.hideOn && (s = s.filter((u) => !t.hideOn(a, u))), a.docChanged)) {
        let u = [];
        for (let c of s) {
          let h = a.changes.mapPos(c.pos, -1, Ne.TrackDel);
          if (h != null) {
            let d = Object.assign(/* @__PURE__ */ Object.create(null), c);
            d.pos = h, d.end != null && (d.end = a.changes.mapPos(d.end)), u.push(d);
          }
        }
        s = u;
      }
      for (let u of a.effects)
        u.is(e) && (s = u.value), u.is(DM) && (s = []);
      return s;
    },
    provide: (s) => Hu.from(s)
  });
  return {
    active: i,
    extension: [
      i,
      Pt.define((s) => new kM(
        s,
        l,
        i,
        e,
        t.hoverTime || 300
        /* Hover.Time */
      )),
      CM
    ]
  };
}
function vS(l, t) {
  let e = l.plugin(Nm);
  if (!e)
    return null;
  let i = e.manager.tooltips.indexOf(t);
  return i < 0 ? null : e.manager.tooltipViews[i];
}
const DM = /* @__PURE__ */ vt.define(), $1 = /* @__PURE__ */ nt.define({
  combine(l) {
    let t, e;
    for (let i of l)
      t = t || i.topContainer, e = e || i.bottomContainer;
    return { topContainer: t, bottomContainer: e };
  }
});
function zm(l, t) {
  let e = l.plugin(SS), i = e ? e.specs.indexOf(t) : -1;
  return i > -1 ? e.panels[i] : null;
}
const SS = /* @__PURE__ */ Pt.fromClass(class {
  constructor(l) {
    this.input = l.state.facet(da), this.specs = this.input.filter((e) => e), this.panels = this.specs.map((e) => e(l));
    let t = l.state.facet($1);
    this.top = new ru(l, !0, t.topContainer), this.bottom = new ru(l, !1, t.bottomContainer), this.top.sync(this.panels.filter((e) => e.top)), this.bottom.sync(this.panels.filter((e) => !e.top));
    for (let e of this.panels)
      e.dom.classList.add("cm-panel"), e.mount && e.mount();
  }
  update(l) {
    let t = l.state.facet($1);
    this.top.container != t.topContainer && (this.top.sync([]), this.top = new ru(l.view, !0, t.topContainer)), this.bottom.container != t.bottomContainer && (this.bottom.sync([]), this.bottom = new ru(l.view, !1, t.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
    let e = l.state.facet(da);
    if (e != this.input) {
      let i = e.filter((h) => h), s = [], a = [], u = [], c = [];
      for (let h of i) {
        let d = this.specs.indexOf(h), p;
        d < 0 ? (p = h(l.view), c.push(p)) : (p = this.panels[d], p.update && p.update(l)), s.push(p), (p.top ? a : u).push(p);
      }
      this.specs = i, this.panels = s, this.top.sync(a), this.bottom.sync(u);
      for (let h of c)
        h.dom.classList.add("cm-panel"), h.mount && h.mount();
    } else
      for (let i of this.panels)
        i.update && i.update(l);
  }
  destroy() {
    this.top.sync([]), this.bottom.sync([]);
  }
}, {
  provide: (l) => tt.scrollMargins.of((t) => {
    let e = t.plugin(l);
    return e && { top: e.top.scrollMargin(), bottom: e.bottom.scrollMargin() };
  })
});
class ru {
  constructor(t, e, i) {
    this.view = t, this.top = e, this.container = i, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses();
  }
  sync(t) {
    for (let e of this.panels)
      e.destroy && t.indexOf(e) < 0 && e.destroy();
    this.panels = t, this.syncDOM();
  }
  syncDOM() {
    if (this.panels.length == 0) {
      this.dom && (this.dom.remove(), this.dom = void 0);
      return;
    }
    if (!this.dom) {
      this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
      let e = this.container || this.view.dom;
      e.insertBefore(this.dom, this.top ? e.firstChild : null);
    }
    let t = this.dom.firstChild;
    for (let e of this.panels)
      if (e.dom.parentNode == this.dom) {
        for (; t != e.dom; )
          t = J1(t);
        t = t.nextSibling;
      } else
        this.dom.insertBefore(e.dom, t);
    for (; t; )
      t = J1(t);
  }
  scrollMargin() {
    return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top);
  }
  syncClasses() {
    if (!(!this.container || this.classes == this.view.themeClasses)) {
      for (let t of this.classes.split(" "))
        t && this.container.classList.remove(t);
      for (let t of (this.classes = this.view.themeClasses).split(" "))
        t && this.container.classList.add(t);
    }
  }
}
function J1(l) {
  let t = l.nextSibling;
  return l.remove(), t;
}
const da = /* @__PURE__ */ nt.define({
  enables: SS
});
function OM(l, t) {
  let e, i = new Promise((u) => e = u), s = (u) => RM(u, t, e);
  l.state.field(Jh, !1) ? l.dispatch({ effects: xS.of(s) }) : l.dispatch({ effects: vt.appendConfig.of(Jh.init(() => [s])) });
  let a = wS.of(s);
  return { close: a, result: i.then((u) => ((l.win.queueMicrotask || ((h) => l.win.setTimeout(h, 10)))(() => {
    l.state.field(Jh).indexOf(s) > -1 && l.dispatch({ effects: a });
  }), u)) };
}
const Jh = /* @__PURE__ */ De.define({
  create() {
    return [];
  },
  update(l, t) {
    for (let e of t.effects)
      e.is(xS) ? l = [e.value].concat(l) : e.is(wS) && (l = l.filter((i) => i != e.value));
    return l;
  },
  provide: (l) => da.computeN([l], (t) => t.field(l))
}), xS = /* @__PURE__ */ vt.define(), wS = /* @__PURE__ */ vt.define();
function RM(l, t, e) {
  let i = t.content ? t.content(l, () => u(null)) : null;
  if (!i) {
    if (i = Vt("form"), t.input) {
      let c = Vt("input", t.input);
      /^(text|password|number|email|tel|url)$/.test(c.type) && c.classList.add("cm-textfield"), c.name || (c.name = "input"), i.appendChild(Vt("label", (t.label || "") + ": ", c));
    } else
      i.appendChild(document.createTextNode(t.label || ""));
    i.appendChild(document.createTextNode(" ")), i.appendChild(Vt("button", { class: "cm-button", type: "submit" }, t.submitLabel || "OK"));
  }
  let s = i.nodeName == "FORM" ? [i] : i.querySelectorAll("form");
  for (let c = 0; c < s.length; c++) {
    let h = s[c];
    h.addEventListener("keydown", (d) => {
      d.keyCode == 27 ? (d.preventDefault(), u(null)) : d.keyCode == 13 && (d.preventDefault(), u(h));
    }), h.addEventListener("submit", (d) => {
      d.preventDefault(), u(h);
    });
  }
  let a = Vt("div", i, Vt("button", {
    onclick: () => u(null),
    "aria-label": l.state.phrase("close"),
    class: "cm-dialog-close",
    type: "button"
  }, ["×"]));
  t.class && (a.className = t.class), a.classList.add("cm-dialog");
  function u(c) {
    a.contains(a.ownerDocument.activeElement) && l.focus(), e(c);
  }
  return {
    dom: a,
    top: t.top,
    mount: () => {
      if (t.focus) {
        let c;
        typeof t.focus == "string" ? c = i.querySelector(t.focus) : c = i.querySelector("input") || i.querySelector("button"), c && "select" in c ? c.select() : c && "focus" in c && c.focus();
      }
    }
  };
}
class yn extends In {
  /**
  @internal
  */
  compare(t) {
    return this == t || this.constructor == t.constructor && this.eq(t);
  }
  /**
  Compare this marker to another marker of the same type.
  */
  eq(t) {
    return !1;
  }
  /**
  Called if the marker has a `toDOM` method and its representation
  was removed from a gutter.
  */
  destroy(t) {
  }
}
yn.prototype.elementClass = "";
yn.prototype.toDOM = void 0;
yn.prototype.mapMode = Ne.TrackBefore;
yn.prototype.startSide = yn.prototype.endSide = -1;
yn.prototype.point = !0;
const Au = /* @__PURE__ */ nt.define(), BM = /* @__PURE__ */ nt.define(), NM = {
  class: "",
  renderEmptyElements: !1,
  elementStyle: "",
  markers: () => Mt.empty,
  lineMarker: () => null,
  widgetMarker: () => null,
  lineMarkerChange: null,
  initialSpacer: null,
  updateSpacer: null,
  domEventHandlers: {},
  side: "before"
}, na = /* @__PURE__ */ nt.define();
function LM(l) {
  return [AS(), na.of({ ...NM, ...l })];
}
const tb = /* @__PURE__ */ nt.define({
  combine: (l) => l.some((t) => t)
});
function AS(l) {
  return [
    zM
  ];
}
const zM = /* @__PURE__ */ Pt.fromClass(class {
  constructor(l) {
    this.view = l, this.domAfter = null, this.prevViewport = l.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = l.state.facet(na).map((t) => new ib(l, t)), this.fixed = !l.state.facet(tb);
    for (let t of this.gutters)
      t.config.side == "after" ? this.getDOMAfter().appendChild(t.dom) : this.dom.appendChild(t.dom);
    this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), l.scrollDOM.insertBefore(this.dom, l.contentDOM);
  }
  getDOMAfter() {
    return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter;
  }
  update(l) {
    if (this.updateGutters(l)) {
      let t = this.prevViewport, e = l.view.viewport, i = Math.min(t.to, e.to) - Math.max(t.from, e.from);
      this.syncGutters(i < (e.to - e.from) * 0.8);
    }
    if (l.geometryChanged) {
      let t = this.view.contentHeight / this.view.scaleY + "px";
      this.dom.style.minHeight = t, this.domAfter && (this.domAfter.style.minHeight = t);
    }
    this.view.state.facet(tb) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = l.view.viewport;
  }
  syncGutters(l) {
    let t = this.dom.nextSibling;
    l && (this.dom.remove(), this.domAfter && this.domAfter.remove());
    let e = Mt.iter(this.view.state.facet(Au), this.view.viewport.from), i = [], s = this.gutters.map((a) => new HM(a, this.view.viewport, -this.view.documentPadding.top));
    for (let a of this.view.viewportLineBlocks)
      if (i.length && (i = []), Array.isArray(a.type)) {
        let u = !0;
        for (let c of a.type)
          if (c.type == we.Text && u) {
            em(e, i, c.from);
            for (let h of s)
              h.line(this.view, c, i);
            u = !1;
          } else if (c.widget)
            for (let h of s)
              h.widget(this.view, c);
      } else if (a.type == we.Text) {
        em(e, i, a.from);
        for (let u of s)
          u.line(this.view, a, i);
      } else if (a.widget)
        for (let u of s)
          u.widget(this.view, a);
    for (let a of s)
      a.finish();
    l && (this.view.scrollDOM.insertBefore(this.dom, t), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter));
  }
  updateGutters(l) {
    let t = l.startState.facet(na), e = l.state.facet(na), i = l.docChanged || l.heightChanged || l.viewportChanged || !Mt.eq(l.startState.facet(Au), l.state.facet(Au), l.view.viewport.from, l.view.viewport.to);
    if (t == e)
      for (let s of this.gutters)
        s.update(l) && (i = !0);
    else {
      i = !0;
      let s = [];
      for (let a of e) {
        let u = t.indexOf(a);
        u < 0 ? s.push(new ib(this.view, a)) : (this.gutters[u].update(l), s.push(this.gutters[u]));
      }
      for (let a of this.gutters)
        a.dom.remove(), s.indexOf(a) < 0 && a.destroy();
      for (let a of s)
        a.config.side == "after" ? this.getDOMAfter().appendChild(a.dom) : this.dom.appendChild(a.dom);
      this.gutters = s;
    }
    return i;
  }
  destroy() {
    for (let l of this.gutters)
      l.destroy();
    this.dom.remove(), this.domAfter && this.domAfter.remove();
  }
}, {
  provide: (l) => tt.scrollMargins.of((t) => {
    let e = t.plugin(l);
    if (!e || e.gutters.length == 0 || !e.fixed)
      return null;
    let i = e.dom.offsetWidth * t.scaleX, s = e.domAfter ? e.domAfter.offsetWidth * t.scaleX : 0;
    return t.textDirection == Yt.LTR ? { left: i, right: s } : { right: i, left: s };
  })
});
function eb(l) {
  return Array.isArray(l) ? l : [l];
}
function em(l, t, e) {
  for (; l.value && l.from <= e; )
    l.from == e && t.push(l.value), l.next();
}
class HM {
  constructor(t, e, i) {
    this.gutter = t, this.height = i, this.i = 0, this.cursor = Mt.iter(t.markers, e.from);
  }
  addElement(t, e, i) {
    let { gutter: s } = this, a = (e.top - this.height) / t.scaleY, u = e.height / t.scaleY;
    if (this.i == s.elements.length) {
      let c = new CS(t, u, a, i);
      s.elements.push(c), s.dom.appendChild(c.dom);
    } else
      s.elements[this.i].update(t, u, a, i);
    this.height = e.bottom, this.i++;
  }
  line(t, e, i) {
    let s = [];
    em(this.cursor, s, e.from), i.length && (s = s.concat(i));
    let a = this.gutter.config.lineMarker(t, e, s);
    a && s.unshift(a);
    let u = this.gutter;
    s.length == 0 && !u.config.renderEmptyElements || this.addElement(t, e, s);
  }
  widget(t, e) {
    let i = this.gutter.config.widgetMarker(t, e.widget, e), s = i ? [i] : null;
    for (let a of t.state.facet(BM)) {
      let u = a(t, e.widget, e);
      u && (s || (s = [])).push(u);
    }
    s && this.addElement(t, e, s);
  }
  finish() {
    let t = this.gutter;
    for (; t.elements.length > this.i; ) {
      let e = t.elements.pop();
      t.dom.removeChild(e.dom), e.destroy();
    }
  }
}
class ib {
  constructor(t, e) {
    this.view = t, this.config = e, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
    for (let i in e.domEventHandlers)
      this.dom.addEventListener(i, (s) => {
        let a = s.target, u;
        if (a != this.dom && this.dom.contains(a)) {
          for (; a.parentNode != this.dom; )
            a = a.parentNode;
          let h = a.getBoundingClientRect();
          u = (h.top + h.bottom) / 2;
        } else
          u = s.clientY;
        let c = t.lineBlockAtHeight(u - t.documentTop);
        e.domEventHandlers[i](t, c, s) && s.preventDefault();
      });
    this.markers = eb(e.markers(t)), e.initialSpacer && (this.spacer = new CS(t, 0, 0, [e.initialSpacer(t)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none");
  }
  update(t) {
    let e = this.markers;
    if (this.markers = eb(this.config.markers(t.view)), this.spacer && this.config.updateSpacer) {
      let s = this.config.updateSpacer(this.spacer.markers[0], t);
      s != this.spacer.markers[0] && this.spacer.update(t.view, 0, 0, [s]);
    }
    let i = t.view.viewport;
    return !Mt.eq(this.markers, e, i.from, i.to) || (this.config.lineMarkerChange ? this.config.lineMarkerChange(t) : !1);
  }
  destroy() {
    for (let t of this.elements)
      t.destroy();
  }
}
class CS {
  constructor(t, e, i, s) {
    this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(t, e, i, s);
  }
  update(t, e, i, s) {
    this.height != e && (this.height = e, this.dom.style.height = e + "px"), this.above != i && (this.dom.style.marginTop = (this.above = i) ? i + "px" : ""), _M(this.markers, s) || this.setMarkers(t, s);
  }
  setMarkers(t, e) {
    let i = "cm-gutterElement", s = this.dom.firstChild;
    for (let a = 0, u = 0; ; ) {
      let c = u, h = a < e.length ? e[a++] : null, d = !1;
      if (h) {
        let p = h.elementClass;
        p && (i += " " + p);
        for (let y = u; y < this.markers.length; y++)
          if (this.markers[y].compare(h)) {
            c = y, d = !0;
            break;
          }
      } else
        c = this.markers.length;
      for (; u < c; ) {
        let p = this.markers[u++];
        if (p.toDOM) {
          p.destroy(s);
          let y = s.nextSibling;
          s.remove(), s = y;
        }
      }
      if (!h)
        break;
      h.toDOM && (d ? s = s.nextSibling : this.dom.insertBefore(h.toDOM(t), s)), d && u++;
    }
    this.dom.className = i, this.markers = e;
  }
  destroy() {
    this.setMarkers(null, []);
  }
}
function _M(l, t) {
  if (l.length != t.length)
    return !1;
  for (let e = 0; e < l.length; e++)
    if (!l[e].compare(t[e]))
      return !1;
  return !0;
}
const UM = /* @__PURE__ */ nt.define(), VM = /* @__PURE__ */ nt.define(), ks = /* @__PURE__ */ nt.define({
  combine(l) {
    return Ii(l, { formatNumber: String, domEventHandlers: {} }, {
      domEventHandlers(t, e) {
        let i = Object.assign({}, t);
        for (let s in e) {
          let a = i[s], u = e[s];
          i[s] = a ? (c, h, d) => a(c, h, d) || u(c, h, d) : u;
        }
        return i;
      }
    });
  }
});
class td extends yn {
  constructor(t) {
    super(), this.number = t;
  }
  eq(t) {
    return this.number == t.number;
  }
  toDOM() {
    return document.createTextNode(this.number);
  }
}
function ed(l, t) {
  return l.state.facet(ks).formatNumber(t, l.state);
}
const qM = /* @__PURE__ */ na.compute([ks], (l) => ({
  class: "cm-lineNumbers",
  renderEmptyElements: !1,
  markers(t) {
    return t.state.facet(UM);
  },
  lineMarker(t, e, i) {
    return i.some((s) => s.toDOM) ? null : new td(ed(t, t.state.doc.lineAt(e.from).number));
  },
  widgetMarker: (t, e, i) => {
    for (let s of t.state.facet(VM)) {
      let a = s(t, e, i);
      if (a)
        return a;
    }
    return null;
  },
  lineMarkerChange: (t) => t.startState.facet(ks) != t.state.facet(ks),
  initialSpacer(t) {
    return new td(ed(t, nb(t.state.doc.lines)));
  },
  updateSpacer(t, e) {
    let i = ed(e.view, nb(e.view.state.doc.lines));
    return i == t.number ? t : new td(i);
  },
  domEventHandlers: l.facet(ks).domEventHandlers,
  side: "before"
}));
function jM(l = {}) {
  return [
    ks.of(l),
    AS(),
    qM
  ];
}
function nb(l) {
  let t = 9;
  for (; t < l; )
    t = t * 10 + 9;
  return t;
}
const YM = /* @__PURE__ */ new class extends yn {
  constructor() {
    super(...arguments), this.elementClass = "cm-activeLineGutter";
  }
}(), GM = /* @__PURE__ */ Au.compute(["selection"], (l) => {
  let t = [], e = -1;
  for (let i of l.selection.ranges) {
    let s = l.doc.lineAt(i.head).from;
    s > e && (e = s, t.push(YM.range(s)));
  }
  return Mt.of(t);
});
function XM() {
  return GM;
}
const WM = 1024;
let KM = 0;
class id {
  constructor(t, e) {
    this.from = t, this.to = e;
  }
}
class Dt {
  /**
  Create a new node prop type.
  */
  constructor(t = {}) {
    this.id = KM++, this.perNode = !!t.perNode, this.deserialize = t.deserialize || (() => {
      throw new Error("This node type doesn't define a deserialize function");
    }), this.combine = t.combine || null;
  }
  /**
  This is meant to be used with
  [`NodeSet.extend`](#common.NodeSet.extend) or
  [`LRParser.configure`](#lr.ParserConfig.props) to compute
  prop values for each node type in the set. Takes a [match
  object](#common.NodeType^match) or function that returns undefined
  if the node type doesn't get this prop, and the prop's value if
  it does.
  */
  add(t) {
    if (this.perNode)
      throw new RangeError("Can't add per-node props to node types");
    return typeof t != "function" && (t = vi.match(t)), (e) => {
      let i = t(e);
      return i === void 0 ? null : [this, i];
    };
  }
}
Dt.closedBy = new Dt({ deserialize: (l) => l.split(" ") });
Dt.openedBy = new Dt({ deserialize: (l) => l.split(" ") });
Dt.group = new Dt({ deserialize: (l) => l.split(" ") });
Dt.isolate = new Dt({ deserialize: (l) => {
  if (l && l != "rtl" && l != "ltr" && l != "auto")
    throw new RangeError("Invalid value for isolate: " + l);
  return l || "auto";
} });
Dt.contextHash = new Dt({ perNode: !0 });
Dt.lookAhead = new Dt({ perNode: !0 });
Dt.mounted = new Dt({ perNode: !0 });
class la {
  constructor(t, e, i, s = !1) {
    this.tree = t, this.overlay = e, this.parser = i, this.bracketed = s;
  }
  /**
  @internal
  */
  static get(t) {
    return t && t.props && t.props[Dt.mounted.id];
  }
}
const QM = /* @__PURE__ */ Object.create(null);
class vi {
  /**
  @internal
  */
  constructor(t, e, i, s = 0) {
    this.name = t, this.props = e, this.id = i, this.flags = s;
  }
  /**
  Define a node type.
  */
  static define(t) {
    let e = t.props && t.props.length ? /* @__PURE__ */ Object.create(null) : QM, i = (t.top ? 1 : 0) | (t.skipped ? 2 : 0) | (t.error ? 4 : 0) | (t.name == null ? 8 : 0), s = new vi(t.name || "", e, t.id, i);
    if (t.props) {
      for (let a of t.props)
        if (Array.isArray(a) || (a = a(s)), a) {
          if (a[0].perNode)
            throw new RangeError("Can't store a per-node prop on a node type");
          e[a[0].id] = a[1];
        }
    }
    return s;
  }
  /**
  Retrieves a node prop for this type. Will return `undefined` if
  the prop isn't present on this node.
  */
  prop(t) {
    return this.props[t.id];
  }
  /**
  True when this is the top node of a grammar.
  */
  get isTop() {
    return (this.flags & 1) > 0;
  }
  /**
  True when this node is produced by a skip rule.
  */
  get isSkipped() {
    return (this.flags & 2) > 0;
  }
  /**
  Indicates whether this is an error node.
  */
  get isError() {
    return (this.flags & 4) > 0;
  }
  /**
  When true, this node type doesn't correspond to a user-declared
  named node, for example because it is used to cache repetition.
  */
  get isAnonymous() {
    return (this.flags & 8) > 0;
  }
  /**
  Returns true when this node's name or one of its
  [groups](#common.NodeProp^group) matches the given string.
  */
  is(t) {
    if (typeof t == "string") {
      if (this.name == t)
        return !0;
      let e = this.prop(Dt.group);
      return e ? e.indexOf(t) > -1 : !1;
    }
    return this.id == t;
  }
  /**
  Create a function from node types to arbitrary values by
  specifying an object whose property names are node or
  [group](#common.NodeProp^group) names. Often useful with
  [`NodeProp.add`](#common.NodeProp.add). You can put multiple
  names, separated by spaces, in a single property name to map
  multiple node names to a single value.
  */
  static match(t) {
    let e = /* @__PURE__ */ Object.create(null);
    for (let i in t)
      for (let s of i.split(" "))
        e[s] = t[i];
    return (i) => {
      for (let s = i.prop(Dt.group), a = -1; a < (s ? s.length : 0); a++) {
        let u = e[a < 0 ? i.name : s[a]];
        if (u)
          return u;
      }
    };
  }
}
vi.none = new vi(
  "",
  /* @__PURE__ */ Object.create(null),
  0,
  8
  /* NodeFlag.Anonymous */
);
const au = /* @__PURE__ */ new WeakMap(), lb = /* @__PURE__ */ new WeakMap();
var ne;
(function(l) {
  l[l.ExcludeBuffers = 1] = "ExcludeBuffers", l[l.IncludeAnonymous = 2] = "IncludeAnonymous", l[l.IgnoreMounts = 4] = "IgnoreMounts", l[l.IgnoreOverlays = 8] = "IgnoreOverlays", l[l.EnterBracketed = 16] = "EnterBracketed";
})(ne || (ne = {}));
class xe {
  /**
  Construct a new tree. See also [`Tree.build`](#common.Tree^build).
  */
  constructor(t, e, i, s, a) {
    if (this.type = t, this.children = e, this.positions = i, this.length = s, this.props = null, a && a.length) {
      this.props = /* @__PURE__ */ Object.create(null);
      for (let [u, c] of a)
        this.props[typeof u == "number" ? u : u.id] = c;
    }
  }
  /**
  @internal
  */
  toString() {
    let t = la.get(this);
    if (t && !t.overlay)
      return t.tree.toString();
    let e = "";
    for (let i of this.children) {
      let s = i.toString();
      s && (e && (e += ","), e += s);
    }
    return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (e.length ? "(" + e + ")" : "") : e;
  }
  /**
  Get a [tree cursor](#common.TreeCursor) positioned at the top of
  the tree. Mode can be used to [control](#common.IterMode) which
  nodes the cursor visits.
  */
  cursor(t = 0) {
    return new nm(this.topNode, t);
  }
  /**
  Get a [tree cursor](#common.TreeCursor) pointing into this tree
  at the given position and side (see
  [`moveTo`](#common.TreeCursor.moveTo).
  */
  cursorAt(t, e = 0, i = 0) {
    let s = au.get(this) || this.topNode, a = new nm(s);
    return a.moveTo(t, e), au.set(this, a._tree), a;
  }
  /**
  Get a [syntax node](#common.SyntaxNode) object for the top of the
  tree.
  */
  get topNode() {
    return new bi(this, 0, 0, null);
  }
  /**
  Get the [syntax node](#common.SyntaxNode) at the given position.
  If `side` is -1, this will move into nodes that end at the
  position. If 1, it'll move into nodes that start at the
  position. With 0, it'll only enter nodes that cover the position
  from both sides.
  
  Note that this will not enter
  [overlays](#common.MountedTree.overlay), and you often want
  [`resolveInner`](#common.Tree.resolveInner) instead.
  */
  resolve(t, e = 0) {
    let i = ma(au.get(this) || this.topNode, t, e, !1);
    return au.set(this, i), i;
  }
  /**
  Like [`resolve`](#common.Tree.resolve), but will enter
  [overlaid](#common.MountedTree.overlay) nodes, producing a syntax node
  pointing into the innermost overlaid tree at the given position
  (with parent links going through all parent structure, including
  the host trees).
  */
  resolveInner(t, e = 0) {
    let i = ma(lb.get(this) || this.topNode, t, e, !0);
    return lb.set(this, i), i;
  }
  /**
  In some situations, it can be useful to iterate through all
  nodes around a position, including those in overlays that don't
  directly cover the position. This method gives you an iterator
  that will produce all nodes, from small to big, around the given
  position.
  */
  resolveStack(t, e = 0) {
    return PM(this, t, e);
  }
  /**
  Iterate over the tree and its children, calling `enter` for any
  node that touches the `from`/`to` region (if given) before
  running over such a node's children, and `leave` (if given) when
  leaving the node. When `enter` returns `false`, that node will
  not have its children iterated over (or `leave` called).
  */
  iterate(t) {
    let { enter: e, leave: i, from: s = 0, to: a = this.length } = t, u = t.mode || 0, c = (u & ne.IncludeAnonymous) > 0;
    for (let h = this.cursor(u | ne.IncludeAnonymous); ; ) {
      let d = !1;
      if (h.from <= a && h.to >= s && (!c && h.type.isAnonymous || e(h) !== !1)) {
        if (h.firstChild())
          continue;
        d = !0;
      }
      for (; d && i && (c || !h.type.isAnonymous) && i(h), !h.nextSibling(); ) {
        if (!h.parent())
          return;
        d = !0;
      }
    }
  }
  /**
  Get the value of the given [node prop](#common.NodeProp) for this
  node. Works with both per-node and per-type props.
  */
  prop(t) {
    return t.perNode ? this.props ? this.props[t.id] : void 0 : this.type.prop(t);
  }
  /**
  Returns the node's [per-node props](#common.NodeProp.perNode) in a
  format that can be passed to the [`Tree`](#common.Tree)
  constructor.
  */
  get propValues() {
    let t = [];
    if (this.props)
      for (let e in this.props)
        t.push([+e, this.props[e]]);
    return t;
  }
  /**
  Balance the direct children of this tree, producing a copy of
  which may have children grouped into subtrees with type
  [`NodeType.none`](#common.NodeType^none).
  */
  balance(t = {}) {
    return this.children.length <= 8 ? this : Um(vi.none, this.children, this.positions, 0, this.children.length, 0, this.length, (e, i, s) => new xe(this.type, e, i, s, this.propValues), t.makeTree || ((e, i, s) => new xe(vi.none, e, i, s)));
  }
  /**
  Build a tree from a postfix-ordered buffer of node information,
  or a cursor over such a buffer.
  */
  static build(t) {
    return FM(t);
  }
}
xe.empty = new xe(vi.none, [], [], 0);
class Hm {
  constructor(t, e) {
    this.buffer = t, this.index = e;
  }
  get id() {
    return this.buffer[this.index - 4];
  }
  get start() {
    return this.buffer[this.index - 3];
  }
  get end() {
    return this.buffer[this.index - 2];
  }
  get size() {
    return this.buffer[this.index - 1];
  }
  get pos() {
    return this.index;
  }
  next() {
    this.index -= 4;
  }
  fork() {
    return new Hm(this.buffer, this.index);
  }
}
class Jn {
  /**
  Create a tree buffer.
  */
  constructor(t, e, i) {
    this.buffer = t, this.length = e, this.set = i;
  }
  /**
  @internal
  */
  get type() {
    return vi.none;
  }
  /**
  @internal
  */
  toString() {
    let t = [];
    for (let e = 0; e < this.buffer.length; )
      t.push(this.childString(e)), e = this.buffer[e + 3];
    return t.join(",");
  }
  /**
  @internal
  */
  childString(t) {
    let e = this.buffer[t], i = this.buffer[t + 3], s = this.set.types[e], a = s.name;
    if (/\W/.test(a) && !s.isError && (a = JSON.stringify(a)), t += 4, i == t)
      return a;
    let u = [];
    for (; t < i; )
      u.push(this.childString(t)), t = this.buffer[t + 3];
    return a + "(" + u.join(",") + ")";
  }
  /**
  @internal
  */
  findChild(t, e, i, s, a) {
    let { buffer: u } = this, c = -1;
    for (let h = t; h != e && !(kS(a, s, u[h + 1], u[h + 2]) && (c = h, i > 0)); h = u[h + 3])
      ;
    return c;
  }
  /**
  @internal
  */
  slice(t, e, i) {
    let s = this.buffer, a = new Uint16Array(e - t), u = 0;
    for (let c = t, h = 0; c < e; ) {
      a[h++] = s[c++], a[h++] = s[c++] - i;
      let d = a[h++] = s[c++] - i;
      a[h++] = s[c++] - t, u = Math.max(u, d);
    }
    return new Jn(a, u, this.set);
  }
}
function kS(l, t, e, i) {
  switch (l) {
    case -2:
      return e < t;
    case -1:
      return i >= t && e < t;
    case 0:
      return e < t && i > t;
    case 1:
      return e <= t && i > t;
    case 2:
      return i > t;
    case 4:
      return !0;
  }
}
function ma(l, t, e, i) {
  for (var s; l.from == l.to || (e < 1 ? l.from >= t : l.from > t) || (e > -1 ? l.to <= t : l.to < t); ) {
    let u = !i && l instanceof bi && l.index < 0 ? null : l.parent;
    if (!u)
      return l;
    l = u;
  }
  let a = i ? 0 : ne.IgnoreOverlays;
  if (i)
    for (let u = l, c = u.parent; c; u = c, c = u.parent)
      u instanceof bi && u.index < 0 && ((s = c.enter(t, e, a)) === null || s === void 0 ? void 0 : s.from) != u.from && (l = c);
  for (; ; ) {
    let u = l.enter(t, e, a);
    if (!u)
      return l;
    l = u;
  }
}
class MS {
  cursor(t = 0) {
    return new nm(this, t);
  }
  getChild(t, e = null, i = null) {
    let s = sb(this, t, e, i);
    return s.length ? s[0] : null;
  }
  getChildren(t, e = null, i = null) {
    return sb(this, t, e, i);
  }
  resolve(t, e = 0) {
    return ma(this, t, e, !1);
  }
  resolveInner(t, e = 0) {
    return ma(this, t, e, !0);
  }
  matchContext(t) {
    return im(this.parent, t);
  }
  enterUnfinishedNodesBefore(t) {
    let e = this.childBefore(t), i = this;
    for (; e; ) {
      let s = e.lastChild;
      if (!s || s.to != e.to)
        break;
      s.type.isError && s.from == s.to ? (i = e, e = s.prevSibling) : e = s;
    }
    return i;
  }
  get node() {
    return this;
  }
  get next() {
    return this.parent;
  }
}
class bi extends MS {
  constructor(t, e, i, s) {
    super(), this._tree = t, this.from = e, this.index = i, this._parent = s;
  }
  get type() {
    return this._tree.type;
  }
  get name() {
    return this._tree.type.name;
  }
  get to() {
    return this.from + this._tree.length;
  }
  nextChild(t, e, i, s, a = 0) {
    for (let u = this; ; ) {
      for (let { children: c, positions: h } = u._tree, d = e > 0 ? c.length : -1; t != d; t += e) {
        let p = c[t], y = h[t] + u.from, b;
        if (!(!(a & ne.EnterBracketed && p instanceof xe && (b = la.get(p)) && !b.overlay && b.bracketed && i >= y && i <= y + p.length) && !kS(s, i, y, y + p.length))) {
          if (p instanceof Jn) {
            if (a & ne.ExcludeBuffers)
              continue;
            let S = p.findChild(0, p.buffer.length, e, i - y, s);
            if (S > -1)
              return new Qn(new ZM(u, p, t, y), null, S);
          } else if (a & ne.IncludeAnonymous || !p.type.isAnonymous || _m(p)) {
            let S;
            if (!(a & ne.IgnoreMounts) && (S = la.get(p)) && !S.overlay)
              return new bi(S.tree, y, t, u);
            let w = new bi(p, y, t, u);
            return a & ne.IncludeAnonymous || !w.type.isAnonymous ? w : w.nextChild(e < 0 ? p.children.length - 1 : 0, e, i, s, a);
          }
        }
      }
      if (a & ne.IncludeAnonymous || !u.type.isAnonymous || (u.index >= 0 ? t = u.index + e : t = e < 0 ? -1 : u._parent._tree.children.length, u = u._parent, !u))
        return null;
    }
  }
  get firstChild() {
    return this.nextChild(
      0,
      1,
      0,
      4
      /* Side.DontCare */
    );
  }
  get lastChild() {
    return this.nextChild(
      this._tree.children.length - 1,
      -1,
      0,
      4
      /* Side.DontCare */
    );
  }
  childAfter(t) {
    return this.nextChild(
      0,
      1,
      t,
      2
      /* Side.After */
    );
  }
  childBefore(t) {
    return this.nextChild(
      this._tree.children.length - 1,
      -1,
      t,
      -2
      /* Side.Before */
    );
  }
  prop(t) {
    return this._tree.prop(t);
  }
  enter(t, e, i = 0) {
    let s;
    if (!(i & ne.IgnoreOverlays) && (s = la.get(this._tree)) && s.overlay) {
      let a = t - this.from, u = i & ne.EnterBracketed && s.bracketed;
      for (let { from: c, to: h } of s.overlay)
        if ((e > 0 || u ? c <= a : c < a) && (e < 0 || u ? h >= a : h > a))
          return new bi(s.tree, s.overlay[0].from + this.from, -1, this);
    }
    return this.nextChild(0, 1, t, e, i);
  }
  nextSignificantParent() {
    let t = this;
    for (; t.type.isAnonymous && t._parent; )
      t = t._parent;
    return t;
  }
  get parent() {
    return this._parent ? this._parent.nextSignificantParent() : null;
  }
  get nextSibling() {
    return this._parent && this.index >= 0 ? this._parent.nextChild(
      this.index + 1,
      1,
      0,
      4
      /* Side.DontCare */
    ) : null;
  }
  get prevSibling() {
    return this._parent && this.index >= 0 ? this._parent.nextChild(
      this.index - 1,
      -1,
      0,
      4
      /* Side.DontCare */
    ) : null;
  }
  get tree() {
    return this._tree;
  }
  toTree() {
    return this._tree;
  }
  /**
  @internal
  */
  toString() {
    return this._tree.toString();
  }
}
function sb(l, t, e, i) {
  let s = l.cursor(), a = [];
  if (!s.firstChild())
    return a;
  if (e != null) {
    for (let u = !1; !u; )
      if (u = s.type.is(e), !s.nextSibling())
        return a;
  }
  for (; ; ) {
    if (i != null && s.type.is(i))
      return a;
    if (s.type.is(t) && a.push(s.node), !s.nextSibling())
      return i == null ? a : [];
  }
}
function im(l, t, e = t.length - 1) {
  for (let i = l; e >= 0; i = i.parent) {
    if (!i)
      return !1;
    if (!i.type.isAnonymous) {
      if (t[e] && t[e] != i.name)
        return !1;
      e--;
    }
  }
  return !0;
}
class ZM {
  constructor(t, e, i, s) {
    this.parent = t, this.buffer = e, this.index = i, this.start = s;
  }
}
class Qn extends MS {
  get name() {
    return this.type.name;
  }
  get from() {
    return this.context.start + this.context.buffer.buffer[this.index + 1];
  }
  get to() {
    return this.context.start + this.context.buffer.buffer[this.index + 2];
  }
  constructor(t, e, i) {
    super(), this.context = t, this._parent = e, this.index = i, this.type = t.buffer.set.types[t.buffer.buffer[i]];
  }
  child(t, e, i) {
    let { buffer: s } = this.context, a = s.findChild(this.index + 4, s.buffer[this.index + 3], t, e - this.context.start, i);
    return a < 0 ? null : new Qn(this.context, this, a);
  }
  get firstChild() {
    return this.child(
      1,
      0,
      4
      /* Side.DontCare */
    );
  }
  get lastChild() {
    return this.child(
      -1,
      0,
      4
      /* Side.DontCare */
    );
  }
  childAfter(t) {
    return this.child(
      1,
      t,
      2
      /* Side.After */
    );
  }
  childBefore(t) {
    return this.child(
      -1,
      t,
      -2
      /* Side.Before */
    );
  }
  prop(t) {
    return this.type.prop(t);
  }
  enter(t, e, i = 0) {
    if (i & ne.ExcludeBuffers)
      return null;
    let { buffer: s } = this.context, a = s.findChild(this.index + 4, s.buffer[this.index + 3], e > 0 ? 1 : -1, t - this.context.start, e);
    return a < 0 ? null : new Qn(this.context, this, a);
  }
  get parent() {
    return this._parent || this.context.parent.nextSignificantParent();
  }
  externalSibling(t) {
    return this._parent ? null : this.context.parent.nextChild(
      this.context.index + t,
      t,
      0,
      4
      /* Side.DontCare */
    );
  }
  get nextSibling() {
    let { buffer: t } = this.context, e = t.buffer[this.index + 3];
    return e < (this._parent ? t.buffer[this._parent.index + 3] : t.buffer.length) ? new Qn(this.context, this._parent, e) : this.externalSibling(1);
  }
  get prevSibling() {
    let { buffer: t } = this.context, e = this._parent ? this._parent.index + 4 : 0;
    return this.index == e ? this.externalSibling(-1) : new Qn(this.context, this._parent, t.findChild(
      e,
      this.index,
      -1,
      0,
      4
      /* Side.DontCare */
    ));
  }
  get tree() {
    return null;
  }
  toTree() {
    let t = [], e = [], { buffer: i } = this.context, s = this.index + 4, a = i.buffer[this.index + 3];
    if (a > s) {
      let u = i.buffer[this.index + 1];
      t.push(i.slice(s, a, u)), e.push(0);
    }
    return new xe(this.type, t, e, this.to - this.from);
  }
  /**
  @internal
  */
  toString() {
    return this.context.buffer.childString(this.index);
  }
}
function TS(l) {
  if (!l.length)
    return null;
  let t = 0, e = l[0];
  for (let a = 1; a < l.length; a++) {
    let u = l[a];
    (u.from > e.from || u.to < e.to) && (e = u, t = a);
  }
  let i = e instanceof bi && e.index < 0 ? null : e.parent, s = l.slice();
  return i ? s[t] = i : s.splice(t, 1), new IM(s, e);
}
class IM {
  constructor(t, e) {
    this.heads = t, this.node = e;
  }
  get next() {
    return TS(this.heads);
  }
}
function PM(l, t, e) {
  let i = l.resolveInner(t, e), s = null;
  for (let a = i instanceof bi ? i : i.context.parent; a; a = a.parent)
    if (a.index < 0) {
      let u = a.parent;
      (s || (s = [i])).push(u.resolve(t, e)), a = u;
    } else {
      let u = la.get(a.tree);
      if (u && u.overlay && u.overlay[0].from <= t && u.overlay[u.overlay.length - 1].to >= t) {
        let c = new bi(u.tree, u.overlay[0].from + a.from, -1, a);
        (s || (s = [i])).push(ma(c, t, e, !1));
      }
    }
  return s ? TS(s) : i;
}
class nm {
  /**
  Shorthand for `.type.name`.
  */
  get name() {
    return this.type.name;
  }
  /**
  @internal
  */
  constructor(t, e = 0) {
    if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = e & ~ne.EnterBracketed, t instanceof bi)
      this.yieldNode(t);
    else {
      this._tree = t.context.parent, this.buffer = t.context;
      for (let i = t._parent; i; i = i._parent)
        this.stack.unshift(i.index);
      this.bufferNode = t, this.yieldBuf(t.index);
    }
  }
  yieldNode(t) {
    return t ? (this._tree = t, this.type = t.type, this.from = t.from, this.to = t.to, !0) : !1;
  }
  yieldBuf(t, e) {
    this.index = t;
    let { start: i, buffer: s } = this.buffer;
    return this.type = e || s.set.types[s.buffer[t]], this.from = i + s.buffer[t + 1], this.to = i + s.buffer[t + 2], !0;
  }
  /**
  @internal
  */
  yield(t) {
    return t ? t instanceof bi ? (this.buffer = null, this.yieldNode(t)) : (this.buffer = t.context, this.yieldBuf(t.index, t.type)) : !1;
  }
  /**
  @internal
  */
  toString() {
    return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString();
  }
  /**
  @internal
  */
  enterChild(t, e, i) {
    if (!this.buffer)
      return this.yield(this._tree.nextChild(t < 0 ? this._tree._tree.children.length - 1 : 0, t, e, i, this.mode));
    let { buffer: s } = this.buffer, a = s.findChild(this.index + 4, s.buffer[this.index + 3], t, e - this.buffer.start, i);
    return a < 0 ? !1 : (this.stack.push(this.index), this.yieldBuf(a));
  }
  /**
  Move the cursor to this node's first child. When this returns
  false, the node has no child, and the cursor has not been moved.
  */
  firstChild() {
    return this.enterChild(
      1,
      0,
      4
      /* Side.DontCare */
    );
  }
  /**
  Move the cursor to this node's last child.
  */
  lastChild() {
    return this.enterChild(
      -1,
      0,
      4
      /* Side.DontCare */
    );
  }
  /**
  Move the cursor to the first child that ends after `pos`.
  */
  childAfter(t) {
    return this.enterChild(
      1,
      t,
      2
      /* Side.After */
    );
  }
  /**
  Move to the last child that starts before `pos`.
  */
  childBefore(t) {
    return this.enterChild(
      -1,
      t,
      -2
      /* Side.Before */
    );
  }
  /**
  Move the cursor to the child around `pos`. If side is -1 the
  child may end at that position, when 1 it may start there. This
  will also enter [overlaid](#common.MountedTree.overlay)
  [mounted](#common.NodeProp^mounted) trees unless `overlays` is
  set to false.
  */
  enter(t, e, i = this.mode) {
    return this.buffer ? i & ne.ExcludeBuffers ? !1 : this.enterChild(1, t, e) : this.yield(this._tree.enter(t, e, i));
  }
  /**
  Move to the node's parent node, if this isn't the top node.
  */
  parent() {
    if (!this.buffer)
      return this.yieldNode(this.mode & ne.IncludeAnonymous ? this._tree._parent : this._tree.parent);
    if (this.stack.length)
      return this.yieldBuf(this.stack.pop());
    let t = this.mode & ne.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
    return this.buffer = null, this.yieldNode(t);
  }
  /**
  @internal
  */
  sibling(t) {
    if (!this.buffer)
      return this._tree._parent ? this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + t, t, 0, 4, this.mode)) : !1;
    let { buffer: e } = this.buffer, i = this.stack.length - 1;
    if (t < 0) {
      let s = i < 0 ? 0 : this.stack[i] + 4;
      if (this.index != s)
        return this.yieldBuf(e.findChild(
          s,
          this.index,
          -1,
          0,
          4
          /* Side.DontCare */
        ));
    } else {
      let s = e.buffer[this.index + 3];
      if (s < (i < 0 ? e.buffer.length : e.buffer[this.stack[i] + 3]))
        return this.yieldBuf(s);
    }
    return i < 0 ? this.yield(this.buffer.parent.nextChild(this.buffer.index + t, t, 0, 4, this.mode)) : !1;
  }
  /**
  Move to this node's next sibling, if any.
  */
  nextSibling() {
    return this.sibling(1);
  }
  /**
  Move to this node's previous sibling, if any.
  */
  prevSibling() {
    return this.sibling(-1);
  }
  atLastNode(t) {
    let e, i, { buffer: s } = this;
    if (s) {
      if (t > 0) {
        if (this.index < s.buffer.buffer.length)
          return !1;
      } else
        for (let a = 0; a < this.index; a++)
          if (s.buffer.buffer[a + 3] < this.index)
            return !1;
      ({ index: e, parent: i } = s);
    } else
      ({ index: e, _parent: i } = this._tree);
    for (; i; { index: e, _parent: i } = i)
      if (e > -1)
        for (let a = e + t, u = t < 0 ? -1 : i._tree.children.length; a != u; a += t) {
          let c = i._tree.children[a];
          if (this.mode & ne.IncludeAnonymous || c instanceof Jn || !c.type.isAnonymous || _m(c))
            return !1;
        }
    return !0;
  }
  move(t, e) {
    if (e && this.enterChild(
      t,
      0,
      4
      /* Side.DontCare */
    ))
      return !0;
    for (; ; ) {
      if (this.sibling(t))
        return !0;
      if (this.atLastNode(t) || !this.parent())
        return !1;
    }
  }
  /**
  Move to the next node in a
  [pre-order](https://en.wikipedia.org/wiki/Tree_traversal#Pre-order,_NLR)
  traversal, going from a node to its first child or, if the
  current node is empty or `enter` is false, its next sibling or
  the next sibling of the first parent node that has one.
  */
  next(t = !0) {
    return this.move(1, t);
  }
  /**
  Move to the next node in a last-to-first pre-order traversal. A
  node is followed by its last child or, if it has none, its
  previous sibling or the previous sibling of the first parent
  node that has one.
  */
  prev(t = !0) {
    return this.move(-1, t);
  }
  /**
  Move the cursor to the innermost node that covers `pos`. If
  `side` is -1, it will enter nodes that end at `pos`. If it is 1,
  it will enter nodes that start at `pos`.
  */
  moveTo(t, e = 0) {
    for (; (this.from == this.to || (e < 1 ? this.from >= t : this.from > t) || (e > -1 ? this.to <= t : this.to < t)) && this.parent(); )
      ;
    for (; this.enterChild(1, t, e); )
      ;
    return this;
  }
  /**
  Get a [syntax node](#common.SyntaxNode) at the cursor's current
  position.
  */
  get node() {
    if (!this.buffer)
      return this._tree;
    let t = this.bufferNode, e = null, i = 0;
    if (t && t.context == this.buffer)
      t: for (let s = this.index, a = this.stack.length; a >= 0; ) {
        for (let u = t; u; u = u._parent)
          if (u.index == s) {
            if (s == this.index)
              return u;
            e = u, i = a + 1;
            break t;
          }
        s = this.stack[--a];
      }
    for (let s = i; s < this.stack.length; s++)
      e = new Qn(this.buffer, e, this.stack[s]);
    return this.bufferNode = new Qn(this.buffer, e, this.index);
  }
  /**
  Get the [tree](#common.Tree) that represents the current node, if
  any. Will return null when the node is in a [tree
  buffer](#common.TreeBuffer).
  */
  get tree() {
    return this.buffer ? null : this._tree._tree;
  }
  /**
  Iterate over the current node and all its descendants, calling
  `enter` when entering a node and `leave`, if given, when leaving
  one. When `enter` returns `false`, any children of that node are
  skipped, and `leave` isn't called for it.
  */
  iterate(t, e) {
    for (let i = 0; ; ) {
      let s = !1;
      if (this.type.isAnonymous || t(this) !== !1) {
        if (this.firstChild()) {
          i++;
          continue;
        }
        this.type.isAnonymous || (s = !0);
      }
      for (; ; ) {
        if (s && e && e(this), s = this.type.isAnonymous, !i)
          return;
        if (this.nextSibling())
          break;
        this.parent(), i--, s = !0;
      }
    }
  }
  /**
  Test whether the current node matches a given context—a sequence
  of direct parent node names. Empty strings in the context array
  are treated as wildcards.
  */
  matchContext(t) {
    if (!this.buffer)
      return im(this.node.parent, t);
    let { buffer: e } = this.buffer, { types: i } = e.set;
    for (let s = t.length - 1, a = this.stack.length - 1; s >= 0; a--) {
      if (a < 0)
        return im(this._tree, t, s);
      let u = i[e.buffer[this.stack[a]]];
      if (!u.isAnonymous) {
        if (t[s] && t[s] != u.name)
          return !1;
        s--;
      }
    }
    return !0;
  }
}
function _m(l) {
  return l.children.some((t) => t instanceof Jn || !t.type.isAnonymous || _m(t));
}
function FM(l) {
  var t;
  let { buffer: e, nodeSet: i, maxBufferLength: s = WM, reused: a = [], minRepeatType: u = i.types.length } = l, c = Array.isArray(e) ? new Hm(e, e.length) : e, h = i.types, d = 0, p = 0;
  function y(T, H, R, P, K, rt) {
    let { id: ot, start: et, end: ht, size: yt } = c, bt = p, _ = d;
    if (yt < 0)
      if (c.next(), yt == -1) {
        let Y = a[ot];
        R.push(Y), P.push(et - T);
        return;
      } else if (yt == -3) {
        d = ot;
        return;
      } else if (yt == -4) {
        p = ot;
        return;
      } else
        throw new RangeError(`Unrecognized record size: ${yt}`);
    let I = h[ot], lt, ct, M = et - T;
    if (ht - et <= s && (ct = k(c.pos - H, K))) {
      let Y = new Uint16Array(ct.size - ct.skip), F = c.pos - ct.size, $ = Y.length;
      for (; c.pos > F; )
        $ = O(ct.start, Y, $);
      lt = new Jn(Y, ht - ct.start, i), M = ct.start - T;
    } else {
      let Y = c.pos - yt;
      c.next();
      let F = [], $ = [], at = ot >= u ? ot : -1, xt = 0, pt = ht;
      for (; c.pos > Y; )
        at >= 0 && c.id == at && c.size >= 0 ? (c.end <= pt - s && (w(F, $, et, xt, c.end, pt, at, bt, _), xt = F.length, pt = c.end), c.next()) : rt > 2500 ? b(et, Y, F, $) : y(et, Y, F, $, at, rt + 1);
      if (at >= 0 && xt > 0 && xt < F.length && w(F, $, et, xt, et, pt, at, bt, _), F.reverse(), $.reverse(), at > -1 && xt > 0) {
        let Ae = S(I, _);
        lt = Um(I, F, $, 0, F.length, 0, ht - et, Ae, Ae);
      } else
        lt = A(I, F, $, ht - et, bt - ht, _);
    }
    R.push(lt), P.push(M);
  }
  function b(T, H, R, P) {
    let K = [], rt = 0, ot = -1;
    for (; c.pos > H; ) {
      let { id: et, start: ht, end: yt, size: bt } = c;
      if (bt > 4)
        c.next();
      else {
        if (ot > -1 && ht < ot)
          break;
        ot < 0 && (ot = yt - s), K.push(et, ht, yt), rt++, c.next();
      }
    }
    if (rt) {
      let et = new Uint16Array(rt * 4), ht = K[K.length - 2];
      for (let yt = K.length - 3, bt = 0; yt >= 0; yt -= 3)
        et[bt++] = K[yt], et[bt++] = K[yt + 1] - ht, et[bt++] = K[yt + 2] - ht, et[bt++] = bt;
      R.push(new Jn(et, K[2] - ht, i)), P.push(ht - T);
    }
  }
  function S(T, H) {
    return (R, P, K) => {
      let rt = 0, ot = R.length - 1, et, ht;
      if (ot >= 0 && (et = R[ot]) instanceof xe) {
        if (!ot && et.type == T && et.length == K)
          return et;
        (ht = et.prop(Dt.lookAhead)) && (rt = P[ot] + et.length + ht);
      }
      return A(T, R, P, K, rt, H);
    };
  }
  function w(T, H, R, P, K, rt, ot, et, ht) {
    let yt = [], bt = [];
    for (; T.length > P; )
      yt.push(T.pop()), bt.push(H.pop() + R - K);
    T.push(A(i.types[ot], yt, bt, rt - K, et - rt, ht)), H.push(K - R);
  }
  function A(T, H, R, P, K, rt, ot) {
    if (rt) {
      let et = [Dt.contextHash, rt];
      ot = ot ? [et].concat(ot) : [et];
    }
    if (K > 25) {
      let et = [Dt.lookAhead, K];
      ot = ot ? [et].concat(ot) : [et];
    }
    return new xe(T, H, R, P, ot);
  }
  function k(T, H) {
    let R = c.fork(), P = 0, K = 0, rt = 0, ot = R.end - s, et = { size: 0, start: 0, skip: 0 };
    t: for (let ht = R.pos - T; R.pos > ht; ) {
      let yt = R.size;
      if (R.id == H && yt >= 0) {
        et.size = P, et.start = K, et.skip = rt, rt += 4, P += 4, R.next();
        continue;
      }
      let bt = R.pos - yt;
      if (yt < 0 || bt < ht || R.start < ot)
        break;
      let _ = R.id >= u ? 4 : 0, I = R.start;
      for (R.next(); R.pos > bt; ) {
        if (R.size < 0)
          if (R.size == -3 || R.size == -4)
            _ += 4;
          else
            break t;
        else R.id >= u && (_ += 4);
        R.next();
      }
      K = I, P += yt, rt += _;
    }
    return (H < 0 || P == T) && (et.size = P, et.start = K, et.skip = rt), et.size > 4 ? et : void 0;
  }
  function O(T, H, R) {
    let { id: P, start: K, end: rt, size: ot } = c;
    if (c.next(), ot >= 0 && P < u) {
      let et = R;
      if (ot > 4) {
        let ht = c.pos - (ot - 4);
        for (; c.pos > ht; )
          R = O(T, H, R);
      }
      H[--R] = et, H[--R] = rt - T, H[--R] = K - T, H[--R] = P;
    } else ot == -3 ? d = P : ot == -4 && (p = P);
    return R;
  }
  let U = [], V = [];
  for (; c.pos > 0; )
    y(l.start || 0, l.bufferStart || 0, U, V, -1, 0);
  let Z = (t = l.length) !== null && t !== void 0 ? t : U.length ? V[0] + U[0].length : 0;
  return new xe(h[l.topID], U.reverse(), V.reverse(), Z);
}
const rb = /* @__PURE__ */ new WeakMap();
function Cu(l, t) {
  if (!l.isAnonymous || t instanceof Jn || t.type != l)
    return 1;
  let e = rb.get(t);
  if (e == null) {
    e = 1;
    for (let i of t.children) {
      if (i.type != l || !(i instanceof xe)) {
        e = 1;
        break;
      }
      e += Cu(l, i);
    }
    rb.set(t, e);
  }
  return e;
}
function Um(l, t, e, i, s, a, u, c, h) {
  let d = 0;
  for (let w = i; w < s; w++)
    d += Cu(l, t[w]);
  let p = Math.ceil(
    d * 1.5 / 8
    /* Balance.BranchFactor */
  ), y = [], b = [];
  function S(w, A, k, O, U) {
    for (let V = k; V < O; ) {
      let Z = V, T = A[V], H = Cu(l, w[V]);
      for (V++; V < O; V++) {
        let R = Cu(l, w[V]);
        if (H + R >= p)
          break;
        H += R;
      }
      if (V == Z + 1) {
        if (H > p) {
          let R = w[Z];
          S(R.children, R.positions, 0, R.children.length, A[Z] + U);
          continue;
        }
        y.push(w[Z]);
      } else {
        let R = A[V - 1] + w[V - 1].length - T;
        y.push(Um(l, w, A, Z, V, T, R, null, h));
      }
      b.push(T + U - a);
    }
  }
  return S(t, e, i, s, 0), (c || h)(y, b, u);
}
class Ol {
  /**
  Construct a tree fragment. You'll usually want to use
  [`addTree`](#common.TreeFragment^addTree) and
  [`applyChanges`](#common.TreeFragment^applyChanges) instead of
  calling this directly.
  */
  constructor(t, e, i, s, a = !1, u = !1) {
    this.from = t, this.to = e, this.tree = i, this.offset = s, this.open = (a ? 1 : 0) | (u ? 2 : 0);
  }
  /**
  Whether the start of the fragment represents the start of a
  parse, or the end of a change. (In the second case, it may not
  be safe to reuse some nodes at the start, depending on the
  parsing algorithm.)
  */
  get openStart() {
    return (this.open & 1) > 0;
  }
  /**
  Whether the end of the fragment represents the end of a
  full-document parse, or the start of a change.
  */
  get openEnd() {
    return (this.open & 2) > 0;
  }
  /**
  Create a set of fragments from a freshly parsed tree, or update
  an existing set of fragments by replacing the ones that overlap
  with a tree with content from the new tree. When `partial` is
  true, the parse is treated as incomplete, and the resulting
  fragment has [`openEnd`](#common.TreeFragment.openEnd) set to
  true.
  */
  static addTree(t, e = [], i = !1) {
    let s = [new Ol(0, t.length, t, 0, !1, i)];
    for (let a of e)
      a.to > t.length && s.push(a);
    return s;
  }
  /**
  Apply a set of edits to an array of fragments, removing or
  splitting fragments as necessary to remove edited ranges, and
  adjusting offsets for fragments that moved.
  */
  static applyChanges(t, e, i = 128) {
    if (!e.length)
      return t;
    let s = [], a = 1, u = t.length ? t[0] : null;
    for (let c = 0, h = 0, d = 0; ; c++) {
      let p = c < e.length ? e[c] : null, y = p ? p.fromA : 1e9;
      if (y - h >= i)
        for (; u && u.from < y; ) {
          let b = u;
          if (h >= b.from || y <= b.to || d) {
            let S = Math.max(b.from, h) - d, w = Math.min(b.to, y) - d;
            b = S >= w ? null : new Ol(S, w, b.tree, b.offset + d, c > 0, !!p);
          }
          if (b && s.push(b), u.to > y)
            break;
          u = a < t.length ? t[a++] : null;
        }
      if (!p)
        break;
      h = p.toA, d = p.toA - p.toB;
    }
    return s;
  }
}
class $M {
  /**
  Start a parse, returning a [partial parse](#common.PartialParse)
  object. [`fragments`](#common.TreeFragment) can be passed in to
  make the parse incremental.
  
  By default, the entire input is parsed. You can pass `ranges`,
  which should be a sorted array of non-empty, non-overlapping
  ranges, to parse only those ranges. The tree returned in that
  case will start at `ranges[0].from`.
  */
  startParse(t, e, i) {
    return typeof t == "string" && (t = new JM(t)), i = i ? i.length ? i.map((s) => new id(s.from, s.to)) : [new id(0, 0)] : [new id(0, t.length)], this.createParse(t, e || [], i);
  }
  /**
  Run a full parse, returning the resulting tree.
  */
  parse(t, e, i) {
    let s = this.startParse(t, e, i);
    for (; ; ) {
      let a = s.advance();
      if (a)
        return a;
    }
  }
}
class JM {
  constructor(t) {
    this.string = t;
  }
  get length() {
    return this.string.length;
  }
  chunk(t) {
    return this.string.slice(t);
  }
  get lineChunks() {
    return !1;
  }
  read(t, e) {
    return this.string.slice(t, e);
  }
}
new Dt({ perNode: !0 });
let tT = 0;
class mi {
  /**
  @internal
  */
  constructor(t, e, i, s) {
    this.name = t, this.set = e, this.base = i, this.modified = s, this.id = tT++;
  }
  toString() {
    let { name: t } = this;
    for (let e of this.modified)
      e.name && (t = `${e.name}(${t})`);
    return t;
  }
  static define(t, e) {
    let i = typeof t == "string" ? t : "?";
    if (t instanceof mi && (e = t), e?.base)
      throw new Error("Can not derive from a modified tag");
    let s = new mi(i, [], null, []);
    if (s.set.push(s), e)
      for (let a of e.set)
        s.set.push(a);
    return s;
  }
  /**
  Define a tag _modifier_, which is a function that, given a tag,
  will return a tag that is a subtag of the original. Applying the
  same modifier to a twice tag will return the same value (`m1(t1)
  == m1(t1)`) and applying multiple modifiers will, regardless or
  order, produce the same tag (`m1(m2(t1)) == m2(m1(t1))`).
  
  When multiple modifiers are applied to a given base tag, each
  smaller set of modifiers is registered as a parent, so that for
  example `m1(m2(m3(t1)))` is a subtype of `m1(m2(t1))`,
  `m1(m3(t1)`, and so on.
  */
  static defineModifier(t) {
    let e = new _u(t);
    return (i) => i.modified.indexOf(e) > -1 ? i : _u.get(i.base || i, i.modified.concat(e).sort((s, a) => s.id - a.id));
  }
}
let eT = 0;
class _u {
  constructor(t) {
    this.name = t, this.instances = [], this.id = eT++;
  }
  static get(t, e) {
    if (!e.length)
      return t;
    let i = e[0].instances.find((c) => c.base == t && iT(e, c.modified));
    if (i)
      return i;
    let s = [], a = new mi(t.name, s, t, e);
    for (let c of e)
      c.instances.push(a);
    let u = nT(e);
    for (let c of t.set)
      if (!c.modified.length)
        for (let h of u)
          s.push(_u.get(c, h));
    return a;
  }
}
function iT(l, t) {
  return l.length == t.length && l.every((e, i) => e == t[i]);
}
function nT(l) {
  let t = [[]];
  for (let e = 0; e < l.length; e++)
    for (let i = 0, s = t.length; i < s; i++)
      t.push(t[i].concat(l[e]));
  return t.sort((e, i) => i.length - e.length);
}
function lT(l) {
  let t = /* @__PURE__ */ Object.create(null);
  for (let e in l) {
    let i = l[e];
    Array.isArray(i) || (i = [i]);
    for (let s of e.split(" "))
      if (s) {
        let a = [], u = 2, c = s;
        for (let y = 0; ; ) {
          if (c == "..." && y > 0 && y + 3 == s.length) {
            u = 1;
            break;
          }
          let b = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(c);
          if (!b)
            throw new RangeError("Invalid path: " + s);
          if (a.push(b[0] == "*" ? "" : b[0][0] == '"' ? JSON.parse(b[0]) : b[0]), y += b[0].length, y == s.length)
            break;
          let S = s[y++];
          if (y == s.length && S == "!") {
            u = 0;
            break;
          }
          if (S != "/")
            throw new RangeError("Invalid path: " + s);
          c = s.slice(y);
        }
        let h = a.length - 1, d = a[h];
        if (!d)
          throw new RangeError("Invalid path: " + s);
        let p = new pa(i, u, h > 0 ? a.slice(0, h) : null);
        t[d] = p.sort(t[d]);
      }
  }
  return ES.add(t);
}
const ES = new Dt({
  combine(l, t) {
    let e, i, s;
    for (; l || t; ) {
      if (!l || t && l.depth >= t.depth ? (s = t, t = t.next) : (s = l, l = l.next), e && e.mode == s.mode && !s.context && !e.context)
        continue;
      let a = new pa(s.tags, s.mode, s.context);
      e ? e.next = a : i = a, e = a;
    }
    return i;
  }
});
class pa {
  constructor(t, e, i, s) {
    this.tags = t, this.mode = e, this.context = i, this.next = s;
  }
  get opaque() {
    return this.mode == 0;
  }
  get inherit() {
    return this.mode == 1;
  }
  sort(t) {
    return !t || t.depth < this.depth ? (this.next = t, this) : (t.next = this.sort(t.next), t);
  }
  get depth() {
    return this.context ? this.context.length : 0;
  }
}
pa.empty = new pa([], 2, null);
function DS(l, t) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let a of l)
    if (!Array.isArray(a.tag))
      e[a.tag.id] = a.class;
    else
      for (let u of a.tag)
        e[u.id] = a.class;
  let { scope: i, all: s = null } = t || {};
  return {
    style: (a) => {
      let u = s;
      for (let c of a)
        for (let h of c.set) {
          let d = e[h.id];
          if (d) {
            u = u ? u + " " + d : d;
            break;
          }
        }
      return u;
    },
    scope: i
  };
}
function sT(l, t) {
  let e = null;
  for (let i of l) {
    let s = i.style(t);
    s && (e = e ? e + " " + s : s);
  }
  return e;
}
function rT(l, t, e, i = 0, s = l.length) {
  let a = new aT(i, Array.isArray(t) ? t : [t], e);
  a.highlightRange(l.cursor(), i, s, "", a.highlighters), a.flush(s);
}
class aT {
  constructor(t, e, i) {
    this.at = t, this.highlighters = e, this.span = i, this.class = "";
  }
  startSpan(t, e) {
    e != this.class && (this.flush(t), t > this.at && (this.at = t), this.class = e);
  }
  flush(t) {
    t > this.at && this.class && this.span(this.at, t, this.class);
  }
  highlightRange(t, e, i, s, a) {
    let { type: u, from: c, to: h } = t;
    if (c >= i || h <= e)
      return;
    u.isTop && (a = this.highlighters.filter((S) => !S.scope || S.scope(u)));
    let d = s, p = oT(t) || pa.empty, y = sT(a, p.tags);
    if (y && (d && (d += " "), d += y, p.mode == 1 && (s += (s ? " " : "") + y)), this.startSpan(Math.max(e, c), d), p.opaque)
      return;
    let b = t.tree && t.tree.prop(Dt.mounted);
    if (b && b.overlay) {
      let S = t.node.enter(b.overlay[0].from + c, 1), w = this.highlighters.filter((k) => !k.scope || k.scope(b.tree.type)), A = t.firstChild();
      for (let k = 0, O = c; ; k++) {
        let U = k < b.overlay.length ? b.overlay[k] : null, V = U ? U.from + c : h, Z = Math.max(e, O), T = Math.min(i, V);
        if (Z < T && A)
          for (; t.from < T && (this.highlightRange(t, Z, T, s, a), this.startSpan(Math.min(T, t.to), d), !(t.to >= V || !t.nextSibling())); )
            ;
        if (!U || V > i)
          break;
        O = U.to + c, O > e && (this.highlightRange(S.cursor(), Math.max(e, U.from + c), Math.min(i, O), "", w), this.startSpan(Math.min(i, O), d));
      }
      A && t.parent();
    } else if (t.firstChild()) {
      b && (s = "");
      do
        if (!(t.to <= e)) {
          if (t.from >= i)
            break;
          this.highlightRange(t, e, i, s, a), this.startSpan(Math.min(i, t.to), d);
        }
      while (t.nextSibling());
      t.parent();
    }
  }
}
function oT(l) {
  let t = l.type.prop(ES);
  for (; t && t.context && !l.matchContext(t.context); )
    t = t.next;
  return t || null;
}
const J = mi.define, ou = J(), Gn = J(), ab = J(Gn), ob = J(Gn), Xn = J(), uu = J(Xn), nd = J(Xn), Ui = J(), wl = J(Ui), Hi = J(), _i = J(), lm = J(), Xr = J(lm), cu = J(), j = {
  /**
  A comment.
  */
  comment: ou,
  /**
  A line [comment](#highlight.tags.comment).
  */
  lineComment: J(ou),
  /**
  A block [comment](#highlight.tags.comment).
  */
  blockComment: J(ou),
  /**
  A documentation [comment](#highlight.tags.comment).
  */
  docComment: J(ou),
  /**
  Any kind of identifier.
  */
  name: Gn,
  /**
  The [name](#highlight.tags.name) of a variable.
  */
  variableName: J(Gn),
  /**
  A type [name](#highlight.tags.name).
  */
  typeName: ab,
  /**
  A tag name (subtag of [`typeName`](#highlight.tags.typeName)).
  */
  tagName: J(ab),
  /**
  A property or field [name](#highlight.tags.name).
  */
  propertyName: ob,
  /**
  An attribute name (subtag of [`propertyName`](#highlight.tags.propertyName)).
  */
  attributeName: J(ob),
  /**
  The [name](#highlight.tags.name) of a class.
  */
  className: J(Gn),
  /**
  A label [name](#highlight.tags.name).
  */
  labelName: J(Gn),
  /**
  A namespace [name](#highlight.tags.name).
  */
  namespace: J(Gn),
  /**
  The [name](#highlight.tags.name) of a macro.
  */
  macroName: J(Gn),
  /**
  A literal value.
  */
  literal: Xn,
  /**
  A string [literal](#highlight.tags.literal).
  */
  string: uu,
  /**
  A documentation [string](#highlight.tags.string).
  */
  docString: J(uu),
  /**
  A character literal (subtag of [string](#highlight.tags.string)).
  */
  character: J(uu),
  /**
  An attribute value (subtag of [string](#highlight.tags.string)).
  */
  attributeValue: J(uu),
  /**
  A number [literal](#highlight.tags.literal).
  */
  number: nd,
  /**
  An integer [number](#highlight.tags.number) literal.
  */
  integer: J(nd),
  /**
  A floating-point [number](#highlight.tags.number) literal.
  */
  float: J(nd),
  /**
  A boolean [literal](#highlight.tags.literal).
  */
  bool: J(Xn),
  /**
  Regular expression [literal](#highlight.tags.literal).
  */
  regexp: J(Xn),
  /**
  An escape [literal](#highlight.tags.literal), for example a
  backslash escape in a string.
  */
  escape: J(Xn),
  /**
  A color [literal](#highlight.tags.literal).
  */
  color: J(Xn),
  /**
  A URL [literal](#highlight.tags.literal).
  */
  url: J(Xn),
  /**
  A language keyword.
  */
  keyword: Hi,
  /**
  The [keyword](#highlight.tags.keyword) for the self or this
  object.
  */
  self: J(Hi),
  /**
  The [keyword](#highlight.tags.keyword) for null.
  */
  null: J(Hi),
  /**
  A [keyword](#highlight.tags.keyword) denoting some atomic value.
  */
  atom: J(Hi),
  /**
  A [keyword](#highlight.tags.keyword) that represents a unit.
  */
  unit: J(Hi),
  /**
  A modifier [keyword](#highlight.tags.keyword).
  */
  modifier: J(Hi),
  /**
  A [keyword](#highlight.tags.keyword) that acts as an operator.
  */
  operatorKeyword: J(Hi),
  /**
  A control-flow related [keyword](#highlight.tags.keyword).
  */
  controlKeyword: J(Hi),
  /**
  A [keyword](#highlight.tags.keyword) that defines something.
  */
  definitionKeyword: J(Hi),
  /**
  A [keyword](#highlight.tags.keyword) related to defining or
  interfacing with modules.
  */
  moduleKeyword: J(Hi),
  /**
  An operator.
  */
  operator: _i,
  /**
  An [operator](#highlight.tags.operator) that dereferences something.
  */
  derefOperator: J(_i),
  /**
  Arithmetic-related [operator](#highlight.tags.operator).
  */
  arithmeticOperator: J(_i),
  /**
  Logical [operator](#highlight.tags.operator).
  */
  logicOperator: J(_i),
  /**
  Bit [operator](#highlight.tags.operator).
  */
  bitwiseOperator: J(_i),
  /**
  Comparison [operator](#highlight.tags.operator).
  */
  compareOperator: J(_i),
  /**
  [Operator](#highlight.tags.operator) that updates its operand.
  */
  updateOperator: J(_i),
  /**
  [Operator](#highlight.tags.operator) that defines something.
  */
  definitionOperator: J(_i),
  /**
  Type-related [operator](#highlight.tags.operator).
  */
  typeOperator: J(_i),
  /**
  Control-flow [operator](#highlight.tags.operator).
  */
  controlOperator: J(_i),
  /**
  Program or markup punctuation.
  */
  punctuation: lm,
  /**
  [Punctuation](#highlight.tags.punctuation) that separates
  things.
  */
  separator: J(lm),
  /**
  Bracket-style [punctuation](#highlight.tags.punctuation).
  */
  bracket: Xr,
  /**
  Angle [brackets](#highlight.tags.bracket) (usually `<` and `>`
  tokens).
  */
  angleBracket: J(Xr),
  /**
  Square [brackets](#highlight.tags.bracket) (usually `[` and `]`
  tokens).
  */
  squareBracket: J(Xr),
  /**
  Parentheses (usually `(` and `)` tokens). Subtag of
  [bracket](#highlight.tags.bracket).
  */
  paren: J(Xr),
  /**
  Braces (usually `{` and `}` tokens). Subtag of
  [bracket](#highlight.tags.bracket).
  */
  brace: J(Xr),
  /**
  Content, for example plain text in XML or markup documents.
  */
  content: Ui,
  /**
  [Content](#highlight.tags.content) that represents a heading.
  */
  heading: wl,
  /**
  A level 1 [heading](#highlight.tags.heading).
  */
  heading1: J(wl),
  /**
  A level 2 [heading](#highlight.tags.heading).
  */
  heading2: J(wl),
  /**
  A level 3 [heading](#highlight.tags.heading).
  */
  heading3: J(wl),
  /**
  A level 4 [heading](#highlight.tags.heading).
  */
  heading4: J(wl),
  /**
  A level 5 [heading](#highlight.tags.heading).
  */
  heading5: J(wl),
  /**
  A level 6 [heading](#highlight.tags.heading).
  */
  heading6: J(wl),
  /**
  A prose [content](#highlight.tags.content) separator (such as a horizontal rule).
  */
  contentSeparator: J(Ui),
  /**
  [Content](#highlight.tags.content) that represents a list.
  */
  list: J(Ui),
  /**
  [Content](#highlight.tags.content) that represents a quote.
  */
  quote: J(Ui),
  /**
  [Content](#highlight.tags.content) that is emphasized.
  */
  emphasis: J(Ui),
  /**
  [Content](#highlight.tags.content) that is styled strong.
  */
  strong: J(Ui),
  /**
  [Content](#highlight.tags.content) that is part of a link.
  */
  link: J(Ui),
  /**
  [Content](#highlight.tags.content) that is styled as code or
  monospace.
  */
  monospace: J(Ui),
  /**
  [Content](#highlight.tags.content) that has a strike-through
  style.
  */
  strikethrough: J(Ui),
  /**
  Inserted text in a change-tracking format.
  */
  inserted: J(),
  /**
  Deleted text.
  */
  deleted: J(),
  /**
  Changed text.
  */
  changed: J(),
  /**
  An invalid or unsyntactic element.
  */
  invalid: J(),
  /**
  Metadata or meta-instruction.
  */
  meta: cu,
  /**
  [Metadata](#highlight.tags.meta) that applies to the entire
  document.
  */
  documentMeta: J(cu),
  /**
  [Metadata](#highlight.tags.meta) that annotates or adds
  attributes to a given syntactic element.
  */
  annotation: J(cu),
  /**
  Processing instruction or preprocessor directive. Subtag of
  [meta](#highlight.tags.meta).
  */
  processingInstruction: J(cu),
  /**
  [Modifier](#highlight.Tag^defineModifier) that indicates that a
  given element is being defined. Expected to be used with the
  various [name](#highlight.tags.name) tags.
  */
  definition: mi.defineModifier("definition"),
  /**
  [Modifier](#highlight.Tag^defineModifier) that indicates that
  something is constant. Mostly expected to be used with
  [variable names](#highlight.tags.variableName).
  */
  constant: mi.defineModifier("constant"),
  /**
  [Modifier](#highlight.Tag^defineModifier) used to indicate that
  a [variable](#highlight.tags.variableName) or [property
  name](#highlight.tags.propertyName) is being called or defined
  as a function.
  */
  function: mi.defineModifier("function"),
  /**
  [Modifier](#highlight.Tag^defineModifier) that can be applied to
  [names](#highlight.tags.name) to indicate that they belong to
  the language's standard environment.
  */
  standard: mi.defineModifier("standard"),
  /**
  [Modifier](#highlight.Tag^defineModifier) that indicates a given
  [names](#highlight.tags.name) is local to some scope.
  */
  local: mi.defineModifier("local"),
  /**
  A generic variant [modifier](#highlight.Tag^defineModifier) that
  can be used to tag language-specific alternative variants of
  some common tag. It is recommended for themes to define special
  forms of at least the [string](#highlight.tags.string) and
  [variable name](#highlight.tags.variableName) tags, since those
  come up a lot.
  */
  special: mi.defineModifier("special")
};
for (let l in j) {
  let t = j[l];
  t instanceof mi && (t.name = l);
}
DS([
  { tag: j.link, class: "tok-link" },
  { tag: j.heading, class: "tok-heading" },
  { tag: j.emphasis, class: "tok-emphasis" },
  { tag: j.strong, class: "tok-strong" },
  { tag: j.keyword, class: "tok-keyword" },
  { tag: j.atom, class: "tok-atom" },
  { tag: j.bool, class: "tok-bool" },
  { tag: j.url, class: "tok-url" },
  { tag: j.labelName, class: "tok-labelName" },
  { tag: j.inserted, class: "tok-inserted" },
  { tag: j.deleted, class: "tok-deleted" },
  { tag: j.literal, class: "tok-literal" },
  { tag: j.string, class: "tok-string" },
  { tag: j.number, class: "tok-number" },
  { tag: [j.regexp, j.escape, j.special(j.string)], class: "tok-string2" },
  { tag: j.variableName, class: "tok-variableName" },
  { tag: j.local(j.variableName), class: "tok-variableName tok-local" },
  { tag: j.definition(j.variableName), class: "tok-variableName tok-definition" },
  { tag: j.special(j.variableName), class: "tok-variableName2" },
  { tag: j.definition(j.propertyName), class: "tok-propertyName tok-definition" },
  { tag: j.typeName, class: "tok-typeName" },
  { tag: j.namespace, class: "tok-namespace" },
  { tag: j.className, class: "tok-className" },
  { tag: j.macroName, class: "tok-macroName" },
  { tag: j.propertyName, class: "tok-propertyName" },
  { tag: j.operator, class: "tok-operator" },
  { tag: j.comment, class: "tok-comment" },
  { tag: j.meta, class: "tok-meta" },
  { tag: j.invalid, class: "tok-invalid" },
  { tag: j.punctuation, class: "tok-punctuation" }
]);
var ld;
const Pr = /* @__PURE__ */ new Dt(), uT = /* @__PURE__ */ new Dt();
class Gi {
  /**
  Construct a language object. If you need to invoke this
  directly, first define a data facet with
  [`defineLanguageFacet`](https://codemirror.net/6/docs/ref/#language.defineLanguageFacet), and then
  configure your parser to [attach](https://codemirror.net/6/docs/ref/#language.languageDataProp) it
  to the language's outer syntax node.
  */
  constructor(t, e, i = [], s = "") {
    this.data = t, this.name = s, Et.prototype.hasOwnProperty("tree") || Object.defineProperty(Et.prototype, "tree", { get() {
      return Ee(this);
    } }), this.parser = e, this.extension = [
      tl.of(this),
      Et.languageData.of((a, u, c) => {
        let h = ub(a, u, c), d = h.type.prop(Pr);
        if (!d)
          return [];
        let p = a.facet(d), y = h.type.prop(uT);
        if (y) {
          let b = h.resolve(u - h.from, c);
          for (let S of y)
            if (S.test(b, a)) {
              let w = a.facet(S.facet);
              return S.type == "replace" ? w : w.concat(p);
            }
        }
        return p;
      })
    ].concat(i);
  }
  /**
  Query whether this language is active at the given position.
  */
  isActiveAt(t, e, i = -1) {
    return ub(t, e, i).type.prop(Pr) == this.data;
  }
  /**
  Find the document regions that were parsed using this language.
  The returned regions will _include_ any nested languages rooted
  in this language, when those exist.
  */
  findRegions(t) {
    let e = t.facet(tl);
    if (e?.data == this.data)
      return [{ from: 0, to: t.doc.length }];
    if (!e || !e.allowsNesting)
      return [];
    let i = [], s = (a, u) => {
      if (a.prop(Pr) == this.data) {
        i.push({ from: u, to: u + a.length });
        return;
      }
      let c = a.prop(Dt.mounted);
      if (c) {
        if (c.tree.prop(Pr) == this.data) {
          if (c.overlay)
            for (let h of c.overlay)
              i.push({ from: h.from + u, to: h.to + u });
          else
            i.push({ from: u, to: u + a.length });
          return;
        } else if (c.overlay) {
          let h = i.length;
          if (s(c.tree, c.overlay[0].from + u), i.length > h)
            return;
        }
      }
      for (let h = 0; h < a.children.length; h++) {
        let d = a.children[h];
        d instanceof xe && s(d, a.positions[h] + u);
      }
    };
    return s(Ee(t), 0), i;
  }
  /**
  Indicates whether this language allows nested languages. The
  default implementation returns true.
  */
  get allowsNesting() {
    return !0;
  }
}
Gi.setState = /* @__PURE__ */ vt.define();
function ub(l, t, e) {
  let i = l.facet(tl), s = Ee(l).topNode;
  if (!i || i.allowsNesting)
    for (let a = s; a; a = a.enter(t, e, ne.ExcludeBuffers | ne.EnterBracketed))
      a.type.isTop && (s = a);
  return s;
}
function Ee(l) {
  let t = l.field(Gi.state, !1);
  return t ? t.tree : xe.empty;
}
class cT {
  /**
  Create an input object for the given document.
  */
  constructor(t) {
    this.doc = t, this.cursorPos = 0, this.string = "", this.cursor = t.iter();
  }
  get length() {
    return this.doc.length;
  }
  syncTo(t) {
    return this.string = this.cursor.next(t - this.cursorPos).value, this.cursorPos = t + this.string.length, this.cursorPos - this.string.length;
  }
  chunk(t) {
    return this.syncTo(t), this.string;
  }
  get lineChunks() {
    return !0;
  }
  read(t, e) {
    let i = this.cursorPos - this.string.length;
    return t < i || e >= this.cursorPos ? this.doc.sliceString(t, e) : this.string.slice(t - i, e - i);
  }
}
let Wr = null;
class Uu {
  constructor(t, e, i = [], s, a, u, c, h) {
    this.parser = t, this.state = e, this.fragments = i, this.tree = s, this.treeLen = a, this.viewport = u, this.skipped = c, this.scheduleOn = h, this.parse = null, this.tempSkipped = [];
  }
  /**
  @internal
  */
  static create(t, e, i) {
    return new Uu(t, e, [], xe.empty, 0, i, [], null);
  }
  startParse() {
    return this.parser.startParse(new cT(this.state.doc), this.fragments);
  }
  /**
  @internal
  */
  work(t, e) {
    return e != null && e >= this.state.doc.length && (e = void 0), this.tree != xe.empty && this.isDone(e ?? this.state.doc.length) ? (this.takeTree(), !0) : this.withContext(() => {
      var i;
      if (typeof t == "number") {
        let s = Date.now() + t;
        t = () => Date.now() > s;
      }
      for (this.parse || (this.parse = this.startParse()), e != null && (this.parse.stoppedAt == null || this.parse.stoppedAt > e) && e < this.state.doc.length && this.parse.stopAt(e); ; ) {
        let s = this.parse.advance();
        if (s)
          if (this.fragments = this.withoutTempSkipped(Ol.addTree(s, this.fragments, this.parse.stoppedAt != null)), this.treeLen = (i = this.parse.stoppedAt) !== null && i !== void 0 ? i : this.state.doc.length, this.tree = s, this.parse = null, this.treeLen < (e ?? this.state.doc.length))
            this.parse = this.startParse();
          else
            return !0;
        if (t())
          return !1;
      }
    });
  }
  /**
  @internal
  */
  takeTree() {
    let t, e;
    this.parse && (t = this.parse.parsedPos) >= this.treeLen && ((this.parse.stoppedAt == null || this.parse.stoppedAt > t) && this.parse.stopAt(t), this.withContext(() => {
      for (; !(e = this.parse.advance()); )
        ;
    }), this.treeLen = t, this.tree = e, this.fragments = this.withoutTempSkipped(Ol.addTree(this.tree, this.fragments, !0)), this.parse = null);
  }
  withContext(t) {
    let e = Wr;
    Wr = this;
    try {
      return t();
    } finally {
      Wr = e;
    }
  }
  withoutTempSkipped(t) {
    for (let e; e = this.tempSkipped.pop(); )
      t = cb(t, e.from, e.to);
    return t;
  }
  /**
  @internal
  */
  changes(t, e) {
    let { fragments: i, tree: s, treeLen: a, viewport: u, skipped: c } = this;
    if (this.takeTree(), !t.empty) {
      let h = [];
      if (t.iterChangedRanges((d, p, y, b) => h.push({ fromA: d, toA: p, fromB: y, toB: b })), i = Ol.applyChanges(i, h), s = xe.empty, a = 0, u = { from: t.mapPos(u.from, -1), to: t.mapPos(u.to, 1) }, this.skipped.length) {
        c = [];
        for (let d of this.skipped) {
          let p = t.mapPos(d.from, 1), y = t.mapPos(d.to, -1);
          p < y && c.push({ from: p, to: y });
        }
      }
    }
    return new Uu(this.parser, e, i, s, a, u, c, this.scheduleOn);
  }
  /**
  @internal
  */
  updateViewport(t) {
    if (this.viewport.from == t.from && this.viewport.to == t.to)
      return !1;
    this.viewport = t;
    let e = this.skipped.length;
    for (let i = 0; i < this.skipped.length; i++) {
      let { from: s, to: a } = this.skipped[i];
      s < t.to && a > t.from && (this.fragments = cb(this.fragments, s, a), this.skipped.splice(i--, 1));
    }
    return this.skipped.length >= e ? !1 : (this.reset(), !0);
  }
  /**
  @internal
  */
  reset() {
    this.parse && (this.takeTree(), this.parse = null);
  }
  /**
  Notify the parse scheduler that the given region was skipped
  because it wasn't in view, and the parse should be restarted
  when it comes into view.
  */
  skipUntilInView(t, e) {
    this.skipped.push({ from: t, to: e });
  }
  /**
  Returns a parser intended to be used as placeholder when
  asynchronously loading a nested parser. It'll skip its input and
  mark it as not-really-parsed, so that the next update will parse
  it again.
  
  When `until` is given, a reparse will be scheduled when that
  promise resolves.
  */
  static getSkippingParser(t) {
    return new class extends $M {
      createParse(e, i, s) {
        let a = s[0].from, u = s[s.length - 1].to;
        return {
          parsedPos: a,
          advance() {
            let h = Wr;
            if (h) {
              for (let d of s)
                h.tempSkipped.push(d);
              t && (h.scheduleOn = h.scheduleOn ? Promise.all([h.scheduleOn, t]) : t);
            }
            return this.parsedPos = u, new xe(vi.none, [], [], u - a);
          },
          stoppedAt: null,
          stopAt() {
          }
        };
      }
    }();
  }
  /**
  @internal
  */
  isDone(t) {
    t = Math.min(t, this.state.doc.length);
    let e = this.fragments;
    return this.treeLen >= t && e.length && e[0].from == 0 && e[0].to >= t;
  }
  /**
  Get the context for the current parse, or `null` if no editor
  parse is in progress.
  */
  static get() {
    return Wr;
  }
}
function cb(l, t, e) {
  return Ol.applyChanges(l, [{ fromA: t, toA: e, fromB: t, toB: e }]);
}
class Us {
  constructor(t) {
    this.context = t, this.tree = t.tree;
  }
  apply(t) {
    if (!t.docChanged && this.tree == this.context.tree)
      return this;
    let e = this.context.changes(t.changes, t.state), i = this.context.treeLen == t.startState.doc.length ? void 0 : Math.max(t.changes.mapPos(this.context.treeLen), e.viewport.to);
    return e.work(20, i) || e.takeTree(), new Us(e);
  }
  static init(t) {
    let e = Math.min(3e3, t.doc.length), i = Uu.create(t.facet(tl).parser, t, { from: 0, to: e });
    return i.work(20, e) || i.takeTree(), new Us(i);
  }
}
Gi.state = /* @__PURE__ */ De.define({
  create: Us.init,
  update(l, t) {
    for (let e of t.effects)
      if (e.is(Gi.setState))
        return e.value;
    return t.startState.facet(tl) != t.state.facet(tl) ? Us.init(t.state) : l.apply(t);
  }
});
let OS = (l) => {
  let t = setTimeout(
    () => l(),
    500
    /* Work.MaxPause */
  );
  return () => clearTimeout(t);
};
typeof requestIdleCallback < "u" && (OS = (l) => {
  let t = -1, e = setTimeout(
    () => {
      t = requestIdleCallback(l, {
        timeout: 400
        /* Work.MinPause */
      });
    },
    100
    /* Work.MinPause */
  );
  return () => t < 0 ? clearTimeout(e) : cancelIdleCallback(t);
});
const sd = typeof navigator < "u" && (!((ld = navigator.scheduling) === null || ld === void 0) && ld.isInputPending) ? () => navigator.scheduling.isInputPending() : null, fT = /* @__PURE__ */ Pt.fromClass(class {
  constructor(t) {
    this.view = t, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork();
  }
  update(t) {
    let e = this.view.state.field(Gi.state).context;
    (e.updateViewport(t.view.viewport) || this.view.viewport.to > e.treeLen) && this.scheduleWork(), (t.docChanged || t.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(e);
  }
  scheduleWork() {
    if (this.working)
      return;
    let { state: t } = this.view, e = t.field(Gi.state);
    (e.tree != e.context.tree || !e.context.isDone(t.doc.length)) && (this.working = OS(this.work));
  }
  work(t) {
    this.working = null;
    let e = Date.now();
    if (this.chunkEnd < e && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = e + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0)
      return;
    let { state: i, viewport: { to: s } } = this.view, a = i.field(Gi.state);
    if (a.tree == a.context.tree && a.context.isDone(
      s + 1e5
      /* Work.MaxParseAhead */
    ))
      return;
    let u = Date.now() + Math.min(this.chunkBudget, 100, t && !sd ? Math.max(25, t.timeRemaining() - 5) : 1e9), c = a.context.treeLen < s && i.doc.length > s + 1e3, h = a.context.work(() => sd && sd() || Date.now() > u, s + (c ? 0 : 1e5));
    this.chunkBudget -= Date.now() - e, (h || this.chunkBudget <= 0) && (a.context.takeTree(), this.view.dispatch({ effects: Gi.setState.of(new Us(a.context)) })), this.chunkBudget > 0 && !(h && !c) && this.scheduleWork(), this.checkAsyncSchedule(a.context);
  }
  checkAsyncSchedule(t) {
    t.scheduleOn && (this.workScheduled++, t.scheduleOn.then(() => this.scheduleWork()).catch((e) => Ge(this.view.state, e)).then(() => this.workScheduled--), t.scheduleOn = null);
  }
  destroy() {
    this.working && this.working();
  }
  isWorking() {
    return !!(this.working || this.workScheduled > 0);
  }
}, {
  eventHandlers: { focus() {
    this.scheduleWork();
  } }
}), tl = /* @__PURE__ */ nt.define({
  combine(l) {
    return l.length ? l[0] : null;
  },
  enables: (l) => [
    Gi.state,
    fT,
    tt.contentAttributes.compute([l], (t) => {
      let e = t.facet(l);
      return e && e.name ? { "data-language": e.name } : {};
    })
  ]
}), hT = /* @__PURE__ */ nt.define(), ac = /* @__PURE__ */ nt.define({
  combine: (l) => {
    if (!l.length)
      return "  ";
    let t = l[0];
    if (!t || /\S/.test(t) || Array.from(t).some((e) => e != t[0]))
      throw new Error("Invalid indent unit: " + JSON.stringify(l[0]));
    return t;
  }
});
function Vu(l) {
  let t = l.facet(ac);
  return t.charCodeAt(0) == 9 ? l.tabSize * t.length : t.length;
}
function ga(l, t) {
  let e = "", i = l.tabSize, s = l.facet(ac)[0];
  if (s == "	") {
    for (; t >= i; )
      e += "	", t -= i;
    s = " ";
  }
  for (let a = 0; a < t; a++)
    e += s;
  return e;
}
function Vm(l, t) {
  l instanceof Et && (l = new oc(l));
  for (let i of l.state.facet(hT)) {
    let s = i(l, t);
    if (s !== void 0)
      return s;
  }
  let e = Ee(l.state);
  return e.length >= t ? mT(l, e, t) : null;
}
class oc {
  /**
  Create an indent context.
  */
  constructor(t, e = {}) {
    this.state = t, this.options = e, this.unit = Vu(t);
  }
  /**
  Get a description of the line at the given position, taking
  [simulated line
  breaks](https://codemirror.net/6/docs/ref/#language.IndentContext.constructor^options.simulateBreak)
  into account. If there is such a break at `pos`, the `bias`
  argument determines whether the part of the line line before or
  after the break is used.
  */
  lineAt(t, e = 1) {
    let i = this.state.doc.lineAt(t), { simulateBreak: s, simulateDoubleBreak: a } = this.options;
    return s != null && s >= i.from && s <= i.to ? a && s == t ? { text: "", from: t } : (e < 0 ? s < t : s <= t) ? { text: i.text.slice(s - i.from), from: s } : { text: i.text.slice(0, s - i.from), from: i.from } : i;
  }
  /**
  Get the text directly after `pos`, either the entire line
  or the next 100 characters, whichever is shorter.
  */
  textAfterPos(t, e = 1) {
    if (this.options.simulateDoubleBreak && t == this.options.simulateBreak)
      return "";
    let { text: i, from: s } = this.lineAt(t, e);
    return i.slice(t - s, Math.min(i.length, t + 100 - s));
  }
  /**
  Find the column for the given position.
  */
  column(t, e = 1) {
    let { text: i, from: s } = this.lineAt(t, e), a = this.countColumn(i, t - s), u = this.options.overrideIndentation ? this.options.overrideIndentation(s) : -1;
    return u > -1 && (a += u - this.countColumn(i, i.search(/\S|$/))), a;
  }
  /**
  Find the column position (taking tabs into account) of the given
  position in the given string.
  */
  countColumn(t, e = t.length) {
    return qs(t, this.state.tabSize, e);
  }
  /**
  Find the indentation column of the line at the given point.
  */
  lineIndent(t, e = 1) {
    let { text: i, from: s } = this.lineAt(t, e), a = this.options.overrideIndentation;
    if (a) {
      let u = a(s);
      if (u > -1)
        return u;
    }
    return this.countColumn(i, i.search(/\S|$/));
  }
  /**
  Returns the [simulated line
  break](https://codemirror.net/6/docs/ref/#language.IndentContext.constructor^options.simulateBreak)
  for this context, if any.
  */
  get simulatedBreak() {
    return this.options.simulateBreak || null;
  }
}
const dT = /* @__PURE__ */ new Dt();
function mT(l, t, e) {
  let i = t.resolveStack(e), s = t.resolveInner(e, -1).resolve(e, 0).enterUnfinishedNodesBefore(e);
  if (s != i.node) {
    let a = [];
    for (let u = s; u && !(u.from < i.node.from || u.to > i.node.to || u.from == i.node.from && u.type == i.node.type); u = u.parent)
      a.push(u);
    for (let u = a.length - 1; u >= 0; u--)
      i = { node: a[u], next: i };
  }
  return RS(i, l, e);
}
function RS(l, t, e) {
  for (let i = l; i; i = i.next) {
    let s = gT(i.node);
    if (s)
      return s(qm.create(t, e, i));
  }
  return 0;
}
function pT(l) {
  return l.pos == l.options.simulateBreak && l.options.simulateDoubleBreak;
}
function gT(l) {
  let t = l.type.prop(dT);
  if (t)
    return t;
  let e = l.firstChild, i;
  if (e && (i = e.type.prop(Dt.closedBy))) {
    let s = l.lastChild, a = s && i.indexOf(s.name) > -1;
    return (u) => ST(u, !0, 1, void 0, a && !pT(u) ? s.from : void 0);
  }
  return l.parent == null ? yT : null;
}
function yT() {
  return 0;
}
class qm extends oc {
  constructor(t, e, i) {
    super(t.state, t.options), this.base = t, this.pos = e, this.context = i;
  }
  /**
  The syntax tree node to which the indentation strategy
  applies.
  */
  get node() {
    return this.context.node;
  }
  /**
  @internal
  */
  static create(t, e, i) {
    return new qm(t, e, i);
  }
  /**
  Get the text directly after `this.pos`, either the entire line
  or the next 100 characters, whichever is shorter.
  */
  get textAfter() {
    return this.textAfterPos(this.pos);
  }
  /**
  Get the indentation at the reference line for `this.node`, which
  is the line on which it starts, unless there is a node that is
  _not_ a parent of this node covering the start of that line. If
  so, the line at the start of that node is tried, again skipping
  on if it is covered by another such node.
  */
  get baseIndent() {
    return this.baseIndentFor(this.node);
  }
  /**
  Get the indentation for the reference line of the given node
  (see [`baseIndent`](https://codemirror.net/6/docs/ref/#language.TreeIndentContext.baseIndent)).
  */
  baseIndentFor(t) {
    let e = this.state.doc.lineAt(t.from);
    for (; ; ) {
      let i = t.resolve(e.from);
      for (; i.parent && i.parent.from == i.from; )
        i = i.parent;
      if (bT(i, t))
        break;
      e = this.state.doc.lineAt(i.from);
    }
    return this.lineIndent(e.from);
  }
  /**
  Continue looking for indentations in the node's parent nodes,
  and return the result of that.
  */
  continue() {
    return RS(this.context.next, this.base, this.pos);
  }
}
function bT(l, t) {
  for (let e = t; e; e = e.parent)
    if (l == e)
      return !0;
  return !1;
}
function vT(l) {
  let t = l.node, e = t.childAfter(t.from), i = t.lastChild;
  if (!e)
    return null;
  let s = l.options.simulateBreak, a = l.state.doc.lineAt(e.from), u = s == null || s <= a.from ? a.to : Math.min(a.to, s);
  for (let c = e.to; ; ) {
    let h = t.childAfter(c);
    if (!h || h == i)
      return null;
    if (!h.type.isSkipped) {
      if (h.from >= u)
        return null;
      let d = /^ */.exec(a.text.slice(e.to - a.from))[0].length;
      return { from: e.from, to: e.to + d };
    }
    c = h.to;
  }
}
function ST(l, t, e, i, s) {
  let a = l.textAfter, u = a.match(/^\s*/)[0].length, c = i && a.slice(u, u + i.length) == i || s == l.pos + u, h = vT(l);
  return h ? c ? l.column(h.from) : l.column(h.to) : l.baseIndent + (c ? 0 : l.unit * e);
}
const xT = 200;
function wT() {
  return Et.transactionFilter.of((l) => {
    if (!l.docChanged || !l.isUserEvent("input.type") && !l.isUserEvent("input.complete"))
      return l;
    let t = l.startState.languageDataAt("indentOnInput", l.startState.selection.main.head);
    if (!t.length)
      return l;
    let e = l.newDoc, { head: i } = l.newSelection.main, s = e.lineAt(i);
    if (i > s.from + xT)
      return l;
    let a = e.sliceString(s.from, i);
    if (!t.some((d) => d.test(a)))
      return l;
    let { state: u } = l, c = -1, h = [];
    for (let { head: d } of u.selection.ranges) {
      let p = u.doc.lineAt(d);
      if (p.from == c)
        continue;
      c = p.from;
      let y = Vm(u, p.from);
      if (y == null)
        continue;
      let b = /^\s*/.exec(p.text)[0], S = ga(u, y);
      b != S && h.push({ from: p.from, to: p.from + b.length, insert: S });
    }
    return h.length ? [l, { changes: h, sequential: !0 }] : l;
  });
}
const AT = /* @__PURE__ */ nt.define(), CT = /* @__PURE__ */ new Dt();
function kT(l, t, e) {
  let i = Ee(l);
  if (i.length < e)
    return null;
  let s = i.resolveStack(e, 1), a = null;
  for (let u = s; u; u = u.next) {
    let c = u.node;
    if (c.to <= e || c.from > e)
      continue;
    if (a && c.from < t)
      break;
    let h = c.type.prop(CT);
    if (h && (c.to < i.length - 50 || i.length == l.doc.length || !MT(c))) {
      let d = h(c, l);
      d && d.from <= e && d.from >= t && d.to > e && (a = d);
    }
  }
  return a;
}
function MT(l) {
  let t = l.lastChild;
  return t && t.to == l.to && t.type.isError;
}
function qu(l, t, e) {
  for (let i of l.facet(AT)) {
    let s = i(l, t, e);
    if (s)
      return s;
  }
  return kT(l, t, e);
}
function BS(l, t) {
  let e = t.mapPos(l.from, 1), i = t.mapPos(l.to, -1);
  return e >= i ? void 0 : { from: e, to: i };
}
const uc = /* @__PURE__ */ vt.define({ map: BS }), Ta = /* @__PURE__ */ vt.define({ map: BS });
function NS(l) {
  let t = [];
  for (let { head: e } of l.state.selection.ranges)
    t.some((i) => i.from <= e && i.to >= e) || t.push(l.lineBlockAt(e));
  return t;
}
const zl = /* @__PURE__ */ De.define({
  create() {
    return ft.none;
  },
  update(l, t) {
    t.isUserEvent("delete") && t.changes.iterChangedRanges((e, i) => l = fb(l, e, i)), l = l.map(t.changes);
    for (let e of t.effects)
      if (e.is(uc) && !TT(l, e.value.from, e.value.to)) {
        let { preparePlaceholder: i } = t.state.facet(HS), s = i ? ft.replace({ widget: new LT(i(t.state, e.value)) }) : hb;
        l = l.update({ add: [s.range(e.value.from, e.value.to)] });
      } else e.is(Ta) && (l = l.update({
        filter: (i, s) => e.value.from != i || e.value.to != s,
        filterFrom: e.value.from,
        filterTo: e.value.to
      }));
    return t.selection && (l = fb(l, t.selection.main.head)), l;
  },
  provide: (l) => tt.decorations.from(l),
  toJSON(l, t) {
    let e = [];
    return l.between(0, t.doc.length, (i, s) => {
      e.push(i, s);
    }), e;
  },
  fromJSON(l) {
    if (!Array.isArray(l) || l.length % 2)
      throw new RangeError("Invalid JSON for fold state");
    let t = [];
    for (let e = 0; e < l.length; ) {
      let i = l[e++], s = l[e++];
      if (typeof i != "number" || typeof s != "number")
        throw new RangeError("Invalid JSON for fold state");
      t.push(hb.range(i, s));
    }
    return ft.set(t, !0);
  }
});
function fb(l, t, e = t) {
  let i = !1;
  return l.between(t, e, (s, a) => {
    s < e && a > t && (i = !0);
  }), i ? l.update({
    filterFrom: t,
    filterTo: e,
    filter: (s, a) => s >= e || a <= t
  }) : l;
}
function ju(l, t, e) {
  var i;
  let s = null;
  return (i = l.field(zl, !1)) === null || i === void 0 || i.between(t, e, (a, u) => {
    (!s || s.from > a) && (s = { from: a, to: u });
  }), s;
}
function TT(l, t, e) {
  let i = !1;
  return l.between(t, t, (s, a) => {
    s == t && a == e && (i = !0);
  }), i;
}
function LS(l, t) {
  return l.field(zl, !1) ? t : t.concat(vt.appendConfig.of(_S()));
}
const ET = (l) => {
  for (let t of NS(l)) {
    let e = qu(l.state, t.from, t.to);
    if (e)
      return l.dispatch({ effects: LS(l.state, [uc.of(e), zS(l, e)]) }), !0;
  }
  return !1;
}, DT = (l) => {
  if (!l.state.field(zl, !1))
    return !1;
  let t = [];
  for (let e of NS(l)) {
    let i = ju(l.state, e.from, e.to);
    i && t.push(Ta.of(i), zS(l, i, !1));
  }
  return t.length && l.dispatch({ effects: t }), t.length > 0;
};
function zS(l, t, e = !0) {
  let i = l.state.doc.lineAt(t.from).number, s = l.state.doc.lineAt(t.to).number;
  return tt.announce.of(`${l.state.phrase(e ? "Folded lines" : "Unfolded lines")} ${i} ${l.state.phrase("to")} ${s}.`);
}
const OT = (l) => {
  let { state: t } = l, e = [];
  for (let i = 0; i < t.doc.length; ) {
    let s = l.lineBlockAt(i), a = qu(t, s.from, s.to);
    a && e.push(uc.of(a)), i = (a ? l.lineBlockAt(a.to) : s).to + 1;
  }
  return e.length && l.dispatch({ effects: LS(l.state, e) }), !!e.length;
}, RT = (l) => {
  let t = l.state.field(zl, !1);
  if (!t || !t.size)
    return !1;
  let e = [];
  return t.between(0, l.state.doc.length, (i, s) => {
    e.push(Ta.of({ from: i, to: s }));
  }), l.dispatch({ effects: e }), !0;
}, BT = [
  { key: "Ctrl-Shift-[", mac: "Cmd-Alt-[", run: ET },
  { key: "Ctrl-Shift-]", mac: "Cmd-Alt-]", run: DT },
  { key: "Ctrl-Alt-[", run: OT },
  { key: "Ctrl-Alt-]", run: RT }
], NT = {
  placeholderDOM: null,
  preparePlaceholder: null,
  placeholderText: "…"
}, HS = /* @__PURE__ */ nt.define({
  combine(l) {
    return Ii(l, NT);
  }
});
function _S(l) {
  return [zl, _T];
}
function US(l, t) {
  let { state: e } = l, i = e.facet(HS), s = (u) => {
    let c = l.lineBlockAt(l.posAtDOM(u.target)), h = ju(l.state, c.from, c.to);
    h && l.dispatch({ effects: Ta.of(h) }), u.preventDefault();
  };
  if (i.placeholderDOM)
    return i.placeholderDOM(l, s, t);
  let a = document.createElement("span");
  return a.textContent = i.placeholderText, a.setAttribute("aria-label", e.phrase("folded code")), a.title = e.phrase("unfold"), a.className = "cm-foldPlaceholder", a.onclick = s, a;
}
const hb = /* @__PURE__ */ ft.replace({ widget: /* @__PURE__ */ new class extends Pi {
  toDOM(l) {
    return US(l, null);
  }
}() });
class LT extends Pi {
  constructor(t) {
    super(), this.value = t;
  }
  eq(t) {
    return this.value == t.value;
  }
  toDOM(t) {
    return US(t, this.value);
  }
}
const zT = {
  openText: "⌄",
  closedText: "›",
  markerDOM: null,
  domEventHandlers: {},
  foldingChanged: () => !1
};
class rd extends yn {
  constructor(t, e) {
    super(), this.config = t, this.open = e;
  }
  eq(t) {
    return this.config == t.config && this.open == t.open;
  }
  toDOM(t) {
    if (this.config.markerDOM)
      return this.config.markerDOM(this.open);
    let e = document.createElement("span");
    return e.textContent = this.open ? this.config.openText : this.config.closedText, e.title = t.state.phrase(this.open ? "Fold line" : "Unfold line"), e;
  }
}
function HT(l = {}) {
  let t = { ...zT, ...l }, e = new rd(t, !0), i = new rd(t, !1), s = Pt.fromClass(class {
    constructor(u) {
      this.from = u.viewport.from, this.markers = this.buildMarkers(u);
    }
    update(u) {
      (u.docChanged || u.viewportChanged || u.startState.facet(tl) != u.state.facet(tl) || u.startState.field(zl, !1) != u.state.field(zl, !1) || Ee(u.startState) != Ee(u.state) || t.foldingChanged(u)) && (this.markers = this.buildMarkers(u.view));
    }
    buildMarkers(u) {
      let c = new Qi();
      for (let h of u.viewportLineBlocks) {
        let d = ju(u.state, h.from, h.to) ? i : qu(u.state, h.from, h.to) ? e : null;
        d && c.add(h.from, h.from, d);
      }
      return c.finish();
    }
  }), { domEventHandlers: a } = t;
  return [
    s,
    LM({
      class: "cm-foldGutter",
      markers(u) {
        var c;
        return ((c = u.plugin(s)) === null || c === void 0 ? void 0 : c.markers) || Mt.empty;
      },
      initialSpacer() {
        return new rd(t, !1);
      },
      domEventHandlers: {
        ...a,
        click: (u, c, h) => {
          if (a.click && a.click(u, c, h))
            return !0;
          let d = ju(u.state, c.from, c.to);
          if (d)
            return u.dispatch({ effects: Ta.of(d) }), !0;
          let p = qu(u.state, c.from, c.to);
          return p ? (u.dispatch({ effects: uc.of(p) }), !0) : !1;
        }
      }
    }),
    _S()
  ];
}
const _T = /* @__PURE__ */ tt.baseTheme({
  ".cm-foldPlaceholder": {
    backgroundColor: "#eee",
    border: "1px solid #ddd",
    color: "#888",
    borderRadius: ".2em",
    margin: "0 1px",
    padding: "0 1px",
    cursor: "pointer"
  },
  ".cm-foldGutter span": {
    padding: "0 1px",
    cursor: "pointer"
  }
});
class Ea {
  constructor(t, e) {
    this.specs = t;
    let i;
    function s(c) {
      let h = Pn.newName();
      return (i || (i = /* @__PURE__ */ Object.create(null)))["." + h] = c, h;
    }
    const a = typeof e.all == "string" ? e.all : e.all ? s(e.all) : void 0, u = e.scope;
    this.scope = u instanceof Gi ? (c) => c.prop(Pr) == u.data : u ? (c) => c == u : void 0, this.style = DS(t.map((c) => ({
      tag: c.tag,
      class: c.class || s(Object.assign({}, c, { tag: null }))
    })), {
      all: a
    }).style, this.module = i ? new Pn(i) : null, this.themeType = e.themeType;
  }
  /**
  Create a highlighter style that associates the given styles to
  the given tags. The specs must be objects that hold a style tag
  or array of tags in their `tag` property, and either a single
  `class` property providing a static CSS class (for highlighter
  that rely on external styling), or a
  [`style-mod`](https://github.com/marijnh/style-mod#documentation)-style
  set of CSS properties (which define the styling for those tags).
  
  The CSS rules created for a highlighter will be emitted in the
  order of the spec's properties. That means that for elements that
  have multiple tags associated with them, styles defined further
  down in the list will have a higher CSS precedence than styles
  defined earlier.
  */
  static define(t, e) {
    return new Ea(t, e || {});
  }
}
const sm = /* @__PURE__ */ nt.define(), VS = /* @__PURE__ */ nt.define({
  combine(l) {
    return l.length ? [l[0]] : null;
  }
});
function ad(l) {
  let t = l.facet(sm);
  return t.length ? t : l.facet(VS);
}
function qS(l, t) {
  let e = [VT], i;
  return l instanceof Ea && (l.module && e.push(tt.styleModule.of(l.module)), i = l.themeType), t?.fallback ? e.push(VS.of(l)) : i ? e.push(sm.computeN([tt.darkTheme], (s) => s.facet(tt.darkTheme) == (i == "dark") ? [l] : [])) : e.push(sm.of(l)), e;
}
class UT {
  constructor(t) {
    this.markCache = /* @__PURE__ */ Object.create(null), this.tree = Ee(t.state), this.decorations = this.buildDeco(t, ad(t.state)), this.decoratedTo = t.viewport.to;
  }
  update(t) {
    let e = Ee(t.state), i = ad(t.state), s = i != ad(t.startState), { viewport: a } = t.view, u = t.changes.mapPos(this.decoratedTo, 1);
    e.length < a.to && !s && e.type == this.tree.type && u >= a.to ? (this.decorations = this.decorations.map(t.changes), this.decoratedTo = u) : (e != this.tree || t.viewportChanged || s) && (this.tree = e, this.decorations = this.buildDeco(t.view, i), this.decoratedTo = a.to);
  }
  buildDeco(t, e) {
    if (!e || !this.tree.length)
      return ft.none;
    let i = new Qi();
    for (let { from: s, to: a } of t.visibleRanges)
      rT(this.tree, e, (u, c, h) => {
        i.add(u, c, this.markCache[h] || (this.markCache[h] = ft.mark({ class: h })));
      }, s, a);
    return i.finish();
  }
}
const VT = /* @__PURE__ */ il.high(/* @__PURE__ */ Pt.fromClass(UT, {
  decorations: (l) => l.decorations
})), qT = /* @__PURE__ */ Ea.define([
  {
    tag: j.meta,
    color: "#404740"
  },
  {
    tag: j.link,
    textDecoration: "underline"
  },
  {
    tag: j.heading,
    textDecoration: "underline",
    fontWeight: "bold"
  },
  {
    tag: j.emphasis,
    fontStyle: "italic"
  },
  {
    tag: j.strong,
    fontWeight: "bold"
  },
  {
    tag: j.strikethrough,
    textDecoration: "line-through"
  },
  {
    tag: j.keyword,
    color: "#708"
  },
  {
    tag: [j.atom, j.bool, j.url, j.contentSeparator, j.labelName],
    color: "#219"
  },
  {
    tag: [j.literal, j.inserted],
    color: "#164"
  },
  {
    tag: [j.string, j.deleted],
    color: "#a11"
  },
  {
    tag: [j.regexp, j.escape, /* @__PURE__ */ j.special(j.string)],
    color: "#e40"
  },
  {
    tag: /* @__PURE__ */ j.definition(j.variableName),
    color: "#00f"
  },
  {
    tag: /* @__PURE__ */ j.local(j.variableName),
    color: "#30a"
  },
  {
    tag: [j.typeName, j.namespace],
    color: "#085"
  },
  {
    tag: j.className,
    color: "#167"
  },
  {
    tag: [/* @__PURE__ */ j.special(j.variableName), j.macroName],
    color: "#256"
  },
  {
    tag: /* @__PURE__ */ j.definition(j.propertyName),
    color: "#00c"
  },
  {
    tag: j.comment,
    color: "#940"
  },
  {
    tag: j.invalid,
    color: "#f00"
  }
]), jT = /* @__PURE__ */ tt.baseTheme({
  "&.cm-focused .cm-matchingBracket": { backgroundColor: "#328c8252" },
  "&.cm-focused .cm-nonmatchingBracket": { backgroundColor: "#bb555544" }
}), jS = 1e4, YS = "()[]{}", GS = /* @__PURE__ */ nt.define({
  combine(l) {
    return Ii(l, {
      afterCursor: !0,
      brackets: YS,
      maxScanDistance: jS,
      renderMatch: XT
    });
  }
}), YT = /* @__PURE__ */ ft.mark({ class: "cm-matchingBracket" }), GT = /* @__PURE__ */ ft.mark({ class: "cm-nonmatchingBracket" });
function XT(l) {
  let t = [], e = l.matched ? YT : GT;
  return t.push(e.range(l.start.from, l.start.to)), l.end && t.push(e.range(l.end.from, l.end.to)), t;
}
function db(l) {
  let t = [], e = l.facet(GS);
  for (let i of l.selection.ranges) {
    if (!i.empty)
      continue;
    let s = Xi(l, i.head, -1, e) || i.head > 0 && Xi(l, i.head - 1, 1, e) || e.afterCursor && (Xi(l, i.head, 1, e) || i.head < l.doc.length && Xi(l, i.head + 1, -1, e));
    s && (t = t.concat(e.renderMatch(s, l)));
  }
  return ft.set(t, !0);
}
const WT = /* @__PURE__ */ Pt.fromClass(class {
  constructor(l) {
    this.paused = !1, this.decorations = db(l.state);
  }
  update(l) {
    (l.docChanged || l.selectionSet || this.paused) && (l.view.composing ? (this.decorations = this.decorations.map(l.changes), this.paused = !0) : (this.decorations = db(l.state), this.paused = !1));
  }
}, {
  decorations: (l) => l.decorations
}), KT = [
  WT,
  jT
];
function QT(l = {}) {
  return [GS.of(l), KT];
}
const ZT = /* @__PURE__ */ new Dt();
function rm(l, t, e) {
  let i = l.prop(t < 0 ? Dt.openedBy : Dt.closedBy);
  if (i)
    return i;
  if (l.name.length == 1) {
    let s = e.indexOf(l.name);
    if (s > -1 && s % 2 == (t < 0 ? 1 : 0))
      return [e[s + t]];
  }
  return null;
}
function am(l) {
  let t = l.type.prop(ZT);
  return t ? t(l.node) : l;
}
function Xi(l, t, e, i = {}) {
  let s = i.maxScanDistance || jS, a = i.brackets || YS, u = Ee(l), c = u.resolveInner(t, e);
  for (let h = c; h; h = h.parent) {
    let d = rm(h.type, e, a);
    if (d && h.from < h.to) {
      let p = am(h);
      if (p && (e > 0 ? t >= p.from && t < p.to : t > p.from && t <= p.to))
        return IT(l, t, e, h, p, d, a);
    }
  }
  return PT(l, t, e, u, c.type, s, a);
}
function IT(l, t, e, i, s, a, u) {
  let c = i.parent, h = { from: s.from, to: s.to }, d = 0, p = c?.cursor();
  if (p && (e < 0 ? p.childBefore(i.from) : p.childAfter(i.to)))
    do
      if (e < 0 ? p.to <= i.from : p.from >= i.to) {
        if (d == 0 && a.indexOf(p.type.name) > -1 && p.from < p.to) {
          let y = am(p);
          return { start: h, end: y ? { from: y.from, to: y.to } : void 0, matched: !0 };
        } else if (rm(p.type, e, u))
          d++;
        else if (rm(p.type, -e, u)) {
          if (d == 0) {
            let y = am(p);
            return {
              start: h,
              end: y && y.from < y.to ? { from: y.from, to: y.to } : void 0,
              matched: !1
            };
          }
          d--;
        }
      }
    while (e < 0 ? p.prevSibling() : p.nextSibling());
  return { start: h, matched: !1 };
}
function PT(l, t, e, i, s, a, u) {
  if (e < 0 ? !t : t == l.doc.length)
    return null;
  let c = e < 0 ? l.sliceDoc(t - 1, t) : l.sliceDoc(t, t + 1), h = u.indexOf(c);
  if (h < 0 || h % 2 == 0 != e > 0)
    return null;
  let d = { from: e < 0 ? t - 1 : t, to: e > 0 ? t + 1 : t }, p = l.doc.iterRange(t, e > 0 ? l.doc.length : 0), y = 0;
  for (let b = 0; !p.next().done && b <= a; ) {
    let S = p.value;
    e < 0 && (b += S.length);
    let w = t + b * e;
    for (let A = e > 0 ? 0 : S.length - 1, k = e > 0 ? S.length : -1; A != k; A += e) {
      let O = u.indexOf(S[A]);
      if (!(O < 0 || i.resolveInner(w + A, 1).type != s))
        if (O % 2 == 0 == e > 0)
          y++;
        else {
          if (y == 1)
            return { start: d, end: { from: w + A, to: w + A + 1 }, matched: O >> 1 == h >> 1 };
          y--;
        }
    }
    e > 0 && (b += S.length);
  }
  return p.done ? { start: d, matched: !1 } : null;
}
const FT = /* @__PURE__ */ Object.create(null), mb = [vi.none], pb = [], gb = /* @__PURE__ */ Object.create(null), $T = /* @__PURE__ */ Object.create(null);
for (let [l, t] of [
  ["variable", "variableName"],
  ["variable-2", "variableName.special"],
  ["string-2", "string.special"],
  ["def", "variableName.definition"],
  ["tag", "tagName"],
  ["attribute", "attributeName"],
  ["type", "typeName"],
  ["builtin", "variableName.standard"],
  ["qualifier", "modifier"],
  ["error", "invalid"],
  ["header", "heading"],
  ["property", "propertyName"]
])
  $T[l] = /* @__PURE__ */ JT(FT, t);
function od(l, t) {
  pb.indexOf(l) > -1 || (pb.push(l), console.warn(t));
}
function JT(l, t) {
  let e = [];
  for (let c of t.split(" ")) {
    let h = [];
    for (let d of c.split(".")) {
      let p = l[d] || j[d];
      p ? typeof p == "function" ? h.length ? h = h.map(p) : od(d, `Modifier ${d} used at start of tag`) : h.length ? od(d, `Tag ${d} used as modifier`) : h = Array.isArray(p) ? p : [p] : od(d, `Unknown highlighting tag ${d}`);
    }
    for (let d of h)
      e.push(d);
  }
  if (!e.length)
    return 0;
  let i = t.replace(/ /g, "_"), s = i + " " + e.map((c) => c.id), a = gb[s];
  if (a)
    return a.id;
  let u = gb[s] = vi.define({
    id: mb.length,
    name: i,
    props: [lT({ [i]: e })]
  });
  return mb.push(u), u.id;
}
Yt.RTL, Yt.LTR;
const tE = (l) => {
  let { state: t } = l, e = t.doc.lineAt(t.selection.main.from), i = Ym(l.state, e.from);
  return i.line ? eE(l) : i.block ? nE(l) : !1;
};
function jm(l, t) {
  return ({ state: e, dispatch: i }) => {
    if (e.readOnly)
      return !1;
    let s = l(t, e);
    return s ? (i(e.update(s)), !0) : !1;
  };
}
const eE = /* @__PURE__ */ jm(
  rE,
  0
  /* CommentOption.Toggle */
), iE = /* @__PURE__ */ jm(
  XS,
  0
  /* CommentOption.Toggle */
), nE = /* @__PURE__ */ jm(
  (l, t) => XS(l, t, sE(t)),
  0
  /* CommentOption.Toggle */
);
function Ym(l, t) {
  let e = l.languageDataAt("commentTokens", t, 1);
  return e.length ? e[0] : {};
}
const Kr = 50;
function lE(l, { open: t, close: e }, i, s) {
  let a = l.sliceDoc(i - Kr, i), u = l.sliceDoc(s, s + Kr), c = /\s*$/.exec(a)[0].length, h = /^\s*/.exec(u)[0].length, d = a.length - c;
  if (a.slice(d - t.length, d) == t && u.slice(h, h + e.length) == e)
    return {
      open: { pos: i - c, margin: c && 1 },
      close: { pos: s + h, margin: h && 1 }
    };
  let p, y;
  s - i <= 2 * Kr ? p = y = l.sliceDoc(i, s) : (p = l.sliceDoc(i, i + Kr), y = l.sliceDoc(s - Kr, s));
  let b = /^\s*/.exec(p)[0].length, S = /\s*$/.exec(y)[0].length, w = y.length - S - e.length;
  return p.slice(b, b + t.length) == t && y.slice(w, w + e.length) == e ? {
    open: {
      pos: i + b + t.length,
      margin: /\s/.test(p.charAt(b + t.length)) ? 1 : 0
    },
    close: {
      pos: s - S - e.length,
      margin: /\s/.test(y.charAt(w - 1)) ? 1 : 0
    }
  } : null;
}
function sE(l) {
  let t = [];
  for (let e of l.selection.ranges) {
    let i = l.doc.lineAt(e.from), s = e.to <= i.to ? i : l.doc.lineAt(e.to);
    s.from > i.from && s.from == e.to && (s = e.to == i.to + 1 ? i : l.doc.lineAt(e.to - 1));
    let a = t.length - 1;
    a >= 0 && t[a].to > i.from ? t[a].to = s.to : t.push({ from: i.from + /^\s*/.exec(i.text)[0].length, to: s.to });
  }
  return t;
}
function XS(l, t, e = t.selection.ranges) {
  let i = e.map((a) => Ym(t, a.from).block);
  if (!i.every((a) => a))
    return null;
  let s = e.map((a, u) => lE(t, i[u], a.from, a.to));
  if (l != 2 && !s.every((a) => a))
    return { changes: t.changes(e.map((a, u) => s[u] ? [] : [{ from: a.from, insert: i[u].open + " " }, { from: a.to, insert: " " + i[u].close }])) };
  if (l != 1 && s.some((a) => a)) {
    let a = [];
    for (let u = 0, c; u < s.length; u++)
      if (c = s[u]) {
        let h = i[u], { open: d, close: p } = c;
        a.push({ from: d.pos - h.open.length, to: d.pos + d.margin }, { from: p.pos - p.margin, to: p.pos + h.close.length });
      }
    return { changes: a };
  }
  return null;
}
function rE(l, t, e = t.selection.ranges) {
  let i = [], s = -1;
  t: for (let { from: a, to: u } of e) {
    let c = i.length, h = 1e9, d;
    for (let p = a; p <= u; ) {
      let y = t.doc.lineAt(p);
      if (d == null && (d = Ym(t, y.from).line, !d))
        continue t;
      if (y.from > s && (a == u || u > y.from)) {
        s = y.from;
        let b = /^\s*/.exec(y.text)[0].length, S = b == y.length, w = y.text.slice(b, b + d.length) == d ? b : -1;
        b < y.text.length && b < h && (h = b), i.push({ line: y, comment: w, token: d, indent: b, empty: S, single: !1 });
      }
      p = y.to + 1;
    }
    if (h < 1e9)
      for (let p = c; p < i.length; p++)
        i[p].indent < i[p].line.text.length && (i[p].indent = h);
    i.length == c + 1 && (i[c].single = !0);
  }
  if (l != 2 && i.some((a) => a.comment < 0 && (!a.empty || a.single))) {
    let a = [];
    for (let { line: c, token: h, indent: d, empty: p, single: y } of i)
      (y || !p) && a.push({ from: c.from + d, insert: h + " " });
    let u = t.changes(a);
    return { changes: u, selection: t.selection.map(u, 1) };
  } else if (l != 1 && i.some((a) => a.comment >= 0)) {
    let a = [];
    for (let { line: u, comment: c, token: h } of i)
      if (c >= 0) {
        let d = u.from + c, p = d + h.length;
        u.text[p - u.from] == " " && p++, a.push({ from: d, to: p });
      }
    return { changes: a };
  }
  return null;
}
const om = /* @__PURE__ */ Zi.define(), aE = /* @__PURE__ */ Zi.define(), oE = /* @__PURE__ */ nt.define(), WS = /* @__PURE__ */ nt.define({
  combine(l) {
    return Ii(l, {
      minDepth: 100,
      newGroupDelay: 500,
      joinToEvent: (t, e) => e
    }, {
      minDepth: Math.max,
      newGroupDelay: Math.min,
      joinToEvent: (t, e) => (i, s) => t(i, s) || e(i, s)
    });
  }
}), KS = /* @__PURE__ */ De.define({
  create() {
    return Wi.empty;
  },
  update(l, t) {
    let e = t.state.facet(WS), i = t.annotation(om);
    if (i) {
      let h = Xe.fromTransaction(t, i.selection), d = i.side, p = d == 0 ? l.undone : l.done;
      return h ? p = Yu(p, p.length, e.minDepth, h) : p = IS(p, t.startState.selection), new Wi(d == 0 ? i.rest : p, d == 0 ? p : i.rest);
    }
    let s = t.annotation(aE);
    if ((s == "full" || s == "before") && (l = l.isolate()), t.annotation(ue.addToHistory) === !1)
      return t.changes.empty ? l : l.addMapping(t.changes.desc);
    let a = Xe.fromTransaction(t), u = t.annotation(ue.time), c = t.annotation(ue.userEvent);
    return a ? l = l.addChanges(a, u, c, e, t) : t.selection && (l = l.addSelection(t.startState.selection, u, c, e.newGroupDelay)), (s == "full" || s == "after") && (l = l.isolate()), l;
  },
  toJSON(l) {
    return { done: l.done.map((t) => t.toJSON()), undone: l.undone.map((t) => t.toJSON()) };
  },
  fromJSON(l) {
    return new Wi(l.done.map(Xe.fromJSON), l.undone.map(Xe.fromJSON));
  }
});
function uE(l = {}) {
  return [
    KS,
    WS.of(l),
    tt.domEventHandlers({
      beforeinput(t, e) {
        let i = t.inputType == "historyUndo" ? QS : t.inputType == "historyRedo" ? um : null;
        return i ? (t.preventDefault(), i(e)) : !1;
      }
    })
  ];
}
function cc(l, t) {
  return function({ state: e, dispatch: i }) {
    if (!t && e.readOnly)
      return !1;
    let s = e.field(KS, !1);
    if (!s)
      return !1;
    let a = s.pop(l, e, t);
    return a ? (i(a), !0) : !1;
  };
}
const QS = /* @__PURE__ */ cc(0, !1), um = /* @__PURE__ */ cc(1, !1), cE = /* @__PURE__ */ cc(0, !0), fE = /* @__PURE__ */ cc(1, !0);
class Xe {
  constructor(t, e, i, s, a) {
    this.changes = t, this.effects = e, this.mapped = i, this.startSelection = s, this.selectionsAfter = a;
  }
  setSelAfter(t) {
    return new Xe(this.changes, this.effects, this.mapped, this.startSelection, t);
  }
  toJSON() {
    var t, e, i;
    return {
      changes: (t = this.changes) === null || t === void 0 ? void 0 : t.toJSON(),
      mapped: (e = this.mapped) === null || e === void 0 ? void 0 : e.toJSON(),
      startSelection: (i = this.startSelection) === null || i === void 0 ? void 0 : i.toJSON(),
      selectionsAfter: this.selectionsAfter.map((s) => s.toJSON())
    };
  }
  static fromJSON(t) {
    return new Xe(t.changes && oe.fromJSON(t.changes), [], t.mapped && Ki.fromJSON(t.mapped), t.startSelection && G.fromJSON(t.startSelection), t.selectionsAfter.map(G.fromJSON));
  }
  // This does not check `addToHistory` and such, it assumes the
  // transaction needs to be converted to an item. Returns null when
  // there are no changes or effects in the transaction.
  static fromTransaction(t, e) {
    let i = gi;
    for (let s of t.startState.facet(oE)) {
      let a = s(t);
      a.length && (i = i.concat(a));
    }
    return !i.length && t.changes.empty ? null : new Xe(t.changes.invert(t.startState.doc), i, void 0, e || t.startState.selection, gi);
  }
  static selection(t) {
    return new Xe(void 0, gi, void 0, void 0, t);
  }
}
function Yu(l, t, e, i) {
  let s = t + 1 > e + 20 ? t - e - 1 : 0, a = l.slice(s, t);
  return a.push(i), a;
}
function hE(l, t) {
  let e = [], i = !1;
  return l.iterChangedRanges((s, a) => e.push(s, a)), t.iterChangedRanges((s, a, u, c) => {
    for (let h = 0; h < e.length; ) {
      let d = e[h++], p = e[h++];
      c >= d && u <= p && (i = !0);
    }
  }), i;
}
function dE(l, t) {
  return l.ranges.length == t.ranges.length && l.ranges.filter((e, i) => e.empty != t.ranges[i].empty).length === 0;
}
function ZS(l, t) {
  return l.length ? t.length ? l.concat(t) : l : t;
}
const gi = [], mE = 200;
function IS(l, t) {
  if (l.length) {
    let e = l[l.length - 1], i = e.selectionsAfter.slice(Math.max(0, e.selectionsAfter.length - mE));
    return i.length && i[i.length - 1].eq(t) ? l : (i.push(t), Yu(l, l.length - 1, 1e9, e.setSelAfter(i)));
  } else
    return [Xe.selection([t])];
}
function pE(l) {
  let t = l[l.length - 1], e = l.slice();
  return e[l.length - 1] = t.setSelAfter(t.selectionsAfter.slice(0, t.selectionsAfter.length - 1)), e;
}
function ud(l, t) {
  if (!l.length)
    return l;
  let e = l.length, i = gi;
  for (; e; ) {
    let s = gE(l[e - 1], t, i);
    if (s.changes && !s.changes.empty || s.effects.length) {
      let a = l.slice(0, e);
      return a[e - 1] = s, a;
    } else
      t = s.mapped, e--, i = s.selectionsAfter;
  }
  return i.length ? [Xe.selection(i)] : gi;
}
function gE(l, t, e) {
  let i = ZS(l.selectionsAfter.length ? l.selectionsAfter.map((c) => c.map(t)) : gi, e);
  if (!l.changes)
    return Xe.selection(i);
  let s = l.changes.map(t), a = t.mapDesc(l.changes, !0), u = l.mapped ? l.mapped.composeDesc(a) : a;
  return new Xe(s, vt.mapEffects(l.effects, t), u, l.startSelection.map(a), i);
}
const yE = /^(input\.type|delete)($|\.)/;
class Wi {
  constructor(t, e, i = 0, s = void 0) {
    this.done = t, this.undone = e, this.prevTime = i, this.prevUserEvent = s;
  }
  isolate() {
    return this.prevTime ? new Wi(this.done, this.undone) : this;
  }
  addChanges(t, e, i, s, a) {
    let u = this.done, c = u[u.length - 1];
    return c && c.changes && !c.changes.empty && t.changes && (!i || yE.test(i)) && (!c.selectionsAfter.length && e - this.prevTime < s.newGroupDelay && s.joinToEvent(a, hE(c.changes, t.changes)) || // For compose (but not compose.start) events, always join with previous event
    i == "input.type.compose") ? u = Yu(u, u.length - 1, s.minDepth, new Xe(t.changes.compose(c.changes), ZS(vt.mapEffects(t.effects, c.changes), c.effects), c.mapped, c.startSelection, gi)) : u = Yu(u, u.length, s.minDepth, t), new Wi(u, gi, e, i);
  }
  addSelection(t, e, i, s) {
    let a = this.done.length ? this.done[this.done.length - 1].selectionsAfter : gi;
    return a.length > 0 && e - this.prevTime < s && i == this.prevUserEvent && i && /^select($|\.)/.test(i) && dE(a[a.length - 1], t) ? this : new Wi(IS(this.done, t), this.undone, e, i);
  }
  addMapping(t) {
    return new Wi(ud(this.done, t), ud(this.undone, t), this.prevTime, this.prevUserEvent);
  }
  pop(t, e, i) {
    let s = t == 0 ? this.done : this.undone;
    if (s.length == 0)
      return null;
    let a = s[s.length - 1], u = a.selectionsAfter[0] || (a.startSelection ? a.startSelection.map(a.changes.invertedDesc, 1) : e.selection);
    if (i && a.selectionsAfter.length)
      return e.update({
        selection: a.selectionsAfter[a.selectionsAfter.length - 1],
        annotations: om.of({ side: t, rest: pE(s), selection: u }),
        userEvent: t == 0 ? "select.undo" : "select.redo",
        scrollIntoView: !0
      });
    if (a.changes) {
      let c = s.length == 1 ? gi : s.slice(0, s.length - 1);
      return a.mapped && (c = ud(c, a.mapped)), e.update({
        changes: a.changes,
        selection: a.startSelection,
        effects: a.effects,
        annotations: om.of({ side: t, rest: c, selection: u }),
        filter: !1,
        userEvent: t == 0 ? "undo" : "redo",
        scrollIntoView: !0
      });
    } else
      return null;
  }
}
Wi.empty = /* @__PURE__ */ new Wi(gi, gi);
const bE = [
  { key: "Mod-z", run: QS, preventDefault: !0 },
  { key: "Mod-y", mac: "Mod-Shift-z", run: um, preventDefault: !0 },
  { linux: "Ctrl-Shift-z", run: um, preventDefault: !0 },
  { key: "Mod-u", run: cE, preventDefault: !0 },
  { key: "Alt-u", mac: "Mod-Shift-u", run: fE, preventDefault: !0 }
];
function js(l, t) {
  return G.create(l.ranges.map(t), l.mainIndex);
}
function Ti(l, t) {
  return l.update({ selection: t, scrollIntoView: !0, userEvent: "select" });
}
function Ei({ state: l, dispatch: t }, e) {
  let i = js(l.selection, e);
  return i.eq(l.selection, !0) ? !1 : (t(Ti(l, i)), !0);
}
function fc(l, t) {
  return G.cursor(t ? l.to : l.from);
}
function PS(l, t) {
  return Ei(l, (e) => e.empty ? l.moveByChar(e, t) : fc(e, t));
}
function Oe(l) {
  return l.textDirectionAt(l.state.selection.main.head) == Yt.LTR;
}
const FS = (l) => PS(l, !Oe(l)), $S = (l) => PS(l, Oe(l));
function JS(l, t) {
  return Ei(l, (e) => e.empty ? l.moveByGroup(e, t) : fc(e, t));
}
const vE = (l) => JS(l, !Oe(l)), SE = (l) => JS(l, Oe(l));
function xE(l, t, e) {
  if (t.type.prop(e))
    return !0;
  let i = t.to - t.from;
  return i && (i > 2 || /[^\s,.;:]/.test(l.sliceDoc(t.from, t.to))) || t.firstChild;
}
function hc(l, t, e) {
  let i = Ee(l).resolveInner(t.head), s = e ? Dt.closedBy : Dt.openedBy;
  for (let h = t.head; ; ) {
    let d = e ? i.childAfter(h) : i.childBefore(h);
    if (!d)
      break;
    xE(l, d, s) ? i = d : h = e ? d.to : d.from;
  }
  let a = i.type.prop(s), u, c;
  return a && (u = e ? Xi(l, i.from, 1) : Xi(l, i.to, -1)) && u.matched ? c = e ? u.end.to : u.end.from : c = e ? i.to : i.from, G.cursor(c, e ? -1 : 1);
}
const wE = (l) => Ei(l, (t) => hc(l.state, t, !Oe(l))), AE = (l) => Ei(l, (t) => hc(l.state, t, Oe(l)));
function tx(l, t) {
  return Ei(l, (e) => {
    if (!e.empty)
      return fc(e, t);
    let i = l.moveVertically(e, t);
    return i.head != e.head ? i : l.moveToLineBoundary(e, t);
  });
}
const ex = (l) => tx(l, !1), ix = (l) => tx(l, !0);
function nx(l) {
  let t = l.scrollDOM.clientHeight < l.scrollDOM.scrollHeight - 2, e = 0, i = 0, s;
  if (t) {
    for (let a of l.state.facet(tt.scrollMargins)) {
      let u = a(l);
      u?.top && (e = Math.max(u?.top, e)), u?.bottom && (i = Math.max(u?.bottom, i));
    }
    s = l.scrollDOM.clientHeight - e - i;
  } else
    s = (l.dom.ownerDocument.defaultView || window).innerHeight;
  return {
    marginTop: e,
    marginBottom: i,
    selfScroll: t,
    height: Math.max(l.defaultLineHeight, s - 5)
  };
}
function lx(l, t) {
  let e = nx(l), { state: i } = l, s = js(i.selection, (u) => u.empty ? l.moveVertically(u, t, e.height) : fc(u, t));
  if (s.eq(i.selection))
    return !1;
  let a;
  if (e.selfScroll) {
    let u = l.coordsAtPos(i.selection.main.head), c = l.scrollDOM.getBoundingClientRect(), h = c.top + e.marginTop, d = c.bottom - e.marginBottom;
    u && u.top > h && u.bottom < d && (a = tt.scrollIntoView(s.main.head, { y: "start", yMargin: u.top - h }));
  }
  return l.dispatch(Ti(i, s), { effects: a }), !0;
}
const yb = (l) => lx(l, !1), cm = (l) => lx(l, !0);
function nl(l, t, e) {
  let i = l.lineBlockAt(t.head), s = l.moveToLineBoundary(t, e);
  if (s.head == t.head && s.head != (e ? i.to : i.from) && (s = l.moveToLineBoundary(t, e, !1)), !e && s.head == i.from && i.length) {
    let a = /^\s*/.exec(l.state.sliceDoc(i.from, Math.min(i.from + 100, i.to)))[0].length;
    a && t.head != i.from + a && (s = G.cursor(i.from + a));
  }
  return s;
}
const CE = (l) => Ei(l, (t) => nl(l, t, !0)), kE = (l) => Ei(l, (t) => nl(l, t, !1)), ME = (l) => Ei(l, (t) => nl(l, t, !Oe(l))), TE = (l) => Ei(l, (t) => nl(l, t, Oe(l))), EE = (l) => Ei(l, (t) => G.cursor(l.lineBlockAt(t.head).from, 1)), DE = (l) => Ei(l, (t) => G.cursor(l.lineBlockAt(t.head).to, -1));
function OE(l, t, e) {
  let i = !1, s = js(l.selection, (a) => {
    let u = Xi(l, a.head, -1) || Xi(l, a.head, 1) || a.head > 0 && Xi(l, a.head - 1, 1) || a.head < l.doc.length && Xi(l, a.head + 1, -1);
    if (!u || !u.end)
      return a;
    i = !0;
    let c = u.start.from == a.head ? u.end.to : u.end.from;
    return G.cursor(c);
  });
  return i ? (t(Ti(l, s)), !0) : !1;
}
const RE = ({ state: l, dispatch: t }) => OE(l, t);
function Si(l, t) {
  let e = js(l.state.selection, (i) => {
    let s = t(i);
    return G.range(i.anchor, s.head, s.goalColumn, s.bidiLevel || void 0, s.assoc);
  });
  return e.eq(l.state.selection) ? !1 : (l.dispatch(Ti(l.state, e)), !0);
}
function sx(l, t) {
  return Si(l, (e) => l.moveByChar(e, t));
}
const rx = (l) => sx(l, !Oe(l)), ax = (l) => sx(l, Oe(l));
function ox(l, t) {
  return Si(l, (e) => l.moveByGroup(e, t));
}
const BE = (l) => ox(l, !Oe(l)), NE = (l) => ox(l, Oe(l)), LE = (l) => Si(l, (t) => hc(l.state, t, !Oe(l))), zE = (l) => Si(l, (t) => hc(l.state, t, Oe(l)));
function ux(l, t) {
  return Si(l, (e) => l.moveVertically(e, t));
}
const cx = (l) => ux(l, !1), fx = (l) => ux(l, !0);
function hx(l, t) {
  return Si(l, (e) => l.moveVertically(e, t, nx(l).height));
}
const bb = (l) => hx(l, !1), vb = (l) => hx(l, !0), HE = (l) => Si(l, (t) => nl(l, t, !0)), _E = (l) => Si(l, (t) => nl(l, t, !1)), UE = (l) => Si(l, (t) => nl(l, t, !Oe(l))), VE = (l) => Si(l, (t) => nl(l, t, Oe(l))), qE = (l) => Si(l, (t) => G.cursor(l.lineBlockAt(t.head).from)), jE = (l) => Si(l, (t) => G.cursor(l.lineBlockAt(t.head).to)), Sb = ({ state: l, dispatch: t }) => (t(Ti(l, { anchor: 0 })), !0), xb = ({ state: l, dispatch: t }) => (t(Ti(l, { anchor: l.doc.length })), !0), wb = ({ state: l, dispatch: t }) => (t(Ti(l, { anchor: l.selection.main.anchor, head: 0 })), !0), Ab = ({ state: l, dispatch: t }) => (t(Ti(l, { anchor: l.selection.main.anchor, head: l.doc.length })), !0), YE = ({ state: l, dispatch: t }) => (t(l.update({ selection: { anchor: 0, head: l.doc.length }, userEvent: "select" })), !0), GE = ({ state: l, dispatch: t }) => {
  let e = dc(l).map(({ from: i, to: s }) => G.range(i, Math.min(s + 1, l.doc.length)));
  return t(l.update({ selection: G.create(e), userEvent: "select" })), !0;
}, XE = ({ state: l, dispatch: t }) => {
  let e = js(l.selection, (i) => {
    let s = Ee(l), a = s.resolveStack(i.from, 1);
    if (i.empty) {
      let u = s.resolveStack(i.from, -1);
      u.node.from >= a.node.from && u.node.to <= a.node.to && (a = u);
    }
    for (let u = a; u; u = u.next) {
      let { node: c } = u;
      if ((c.from < i.from && c.to >= i.to || c.to > i.to && c.from <= i.from) && u.next)
        return G.range(c.to, c.from);
    }
    return i;
  });
  return e.eq(l.selection) ? !1 : (t(Ti(l, e)), !0);
};
function dx(l, t) {
  let { state: e } = l, i = e.selection, s = e.selection.ranges.slice();
  for (let a of e.selection.ranges) {
    let u = e.doc.lineAt(a.head);
    if (t ? u.to < l.state.doc.length : u.from > 0)
      for (let c = a; ; ) {
        let h = l.moveVertically(c, t);
        if (h.head < u.from || h.head > u.to) {
          s.some((d) => d.head == h.head) || s.push(h);
          break;
        } else {
          if (h.head == c.head)
            break;
          c = h;
        }
      }
  }
  return s.length == i.ranges.length ? !1 : (l.dispatch(Ti(e, G.create(s, s.length - 1))), !0);
}
const WE = (l) => dx(l, !1), KE = (l) => dx(l, !0), QE = ({ state: l, dispatch: t }) => {
  let e = l.selection, i = null;
  return e.ranges.length > 1 ? i = G.create([e.main]) : e.main.empty || (i = G.create([G.cursor(e.main.head)])), i ? (t(Ti(l, i)), !0) : !1;
};
function Da(l, t) {
  if (l.state.readOnly)
    return !1;
  let e = "delete.selection", { state: i } = l, s = i.changeByRange((a) => {
    let { from: u, to: c } = a;
    if (u == c) {
      let h = t(a);
      h < u ? (e = "delete.backward", h = fu(l, h, !1)) : h > u && (e = "delete.forward", h = fu(l, h, !0)), u = Math.min(u, h), c = Math.max(c, h);
    } else
      u = fu(l, u, !1), c = fu(l, c, !0);
    return u == c ? { range: a } : { changes: { from: u, to: c }, range: G.cursor(u, u < a.head ? -1 : 1) };
  });
  return s.changes.empty ? !1 : (l.dispatch(i.update(s, {
    scrollIntoView: !0,
    userEvent: e,
    effects: e == "delete.selection" ? tt.announce.of(i.phrase("Selection deleted")) : void 0
  })), !0);
}
function fu(l, t, e) {
  if (l instanceof tt)
    for (let i of l.state.facet(tt.atomicRanges).map((s) => s(l)))
      i.between(t, t, (s, a) => {
        s < t && a > t && (t = e ? a : s);
      });
  return t;
}
const mx = (l, t, e) => Da(l, (i) => {
  let s = i.from, { state: a } = l, u = a.doc.lineAt(s), c, h;
  if (e && !t && s > u.from && s < u.from + 200 && !/[^ \t]/.test(c = u.text.slice(0, s - u.from))) {
    if (c[c.length - 1] == "	")
      return s - 1;
    let d = qs(c, a.tabSize), p = d % Vu(a) || Vu(a);
    for (let y = 0; y < p && c[c.length - 1 - y] == " "; y++)
      s--;
    h = s;
  } else
    h = pe(u.text, s - u.from, t, t) + u.from, h == s && u.number != (t ? a.doc.lines : 1) ? h += t ? 1 : -1 : !t && /[\ufe00-\ufe0f]/.test(u.text.slice(h - u.from, s - u.from)) && (h = pe(u.text, h - u.from, !1, !1) + u.from);
  return h;
}), fm = (l) => mx(l, !1, !0), px = (l) => mx(l, !0, !1), gx = (l, t) => Da(l, (e) => {
  let i = e.head, { state: s } = l, a = s.doc.lineAt(i), u = s.charCategorizer(i);
  for (let c = null; ; ) {
    if (i == (t ? a.to : a.from)) {
      i == e.head && a.number != (t ? s.doc.lines : 1) && (i += t ? 1 : -1);
      break;
    }
    let h = pe(a.text, i - a.from, t) + a.from, d = a.text.slice(Math.min(i, h) - a.from, Math.max(i, h) - a.from), p = u(d);
    if (c != null && p != c)
      break;
    (d != " " || i != e.head) && (c = p), i = h;
  }
  return i;
}), yx = (l) => gx(l, !1), ZE = (l) => gx(l, !0), IE = (l) => Da(l, (t) => {
  let e = l.lineBlockAt(t.head).to;
  return t.head < e ? e : Math.min(l.state.doc.length, t.head + 1);
}), PE = (l) => Da(l, (t) => {
  let e = l.moveToLineBoundary(t, !1).head;
  return t.head > e ? e : Math.max(0, t.head - 1);
}), FE = (l) => Da(l, (t) => {
  let e = l.moveToLineBoundary(t, !0).head;
  return t.head < e ? e : Math.min(l.state.doc.length, t.head + 1);
}), $E = ({ state: l, dispatch: t }) => {
  if (l.readOnly)
    return !1;
  let e = l.changeByRange((i) => ({
    changes: { from: i.from, to: i.to, insert: Rt.of(["", ""]) },
    range: G.cursor(i.from)
  }));
  return t(l.update(e, { scrollIntoView: !0, userEvent: "input" })), !0;
}, JE = ({ state: l, dispatch: t }) => {
  if (l.readOnly)
    return !1;
  let e = l.changeByRange((i) => {
    if (!i.empty || i.from == 0 || i.from == l.doc.length)
      return { range: i };
    let s = i.from, a = l.doc.lineAt(s), u = s == a.from ? s - 1 : pe(a.text, s - a.from, !1) + a.from, c = s == a.to ? s + 1 : pe(a.text, s - a.from, !0) + a.from;
    return {
      changes: { from: u, to: c, insert: l.doc.slice(s, c).append(l.doc.slice(u, s)) },
      range: G.cursor(c)
    };
  });
  return e.changes.empty ? !1 : (t(l.update(e, { scrollIntoView: !0, userEvent: "move.character" })), !0);
};
function dc(l) {
  let t = [], e = -1;
  for (let i of l.selection.ranges) {
    let s = l.doc.lineAt(i.from), a = l.doc.lineAt(i.to);
    if (!i.empty && i.to == a.from && (a = l.doc.lineAt(i.to - 1)), e >= s.number) {
      let u = t[t.length - 1];
      u.to = a.to, u.ranges.push(i);
    } else
      t.push({ from: s.from, to: a.to, ranges: [i] });
    e = a.number + 1;
  }
  return t;
}
function bx(l, t, e) {
  if (l.readOnly)
    return !1;
  let i = [], s = [];
  for (let a of dc(l)) {
    if (e ? a.to == l.doc.length : a.from == 0)
      continue;
    let u = l.doc.lineAt(e ? a.to + 1 : a.from - 1), c = u.length + 1;
    if (e) {
      i.push({ from: a.to, to: u.to }, { from: a.from, insert: u.text + l.lineBreak });
      for (let h of a.ranges)
        s.push(G.range(Math.min(l.doc.length, h.anchor + c), Math.min(l.doc.length, h.head + c)));
    } else {
      i.push({ from: u.from, to: a.from }, { from: a.to, insert: l.lineBreak + u.text });
      for (let h of a.ranges)
        s.push(G.range(h.anchor - c, h.head - c));
    }
  }
  return i.length ? (t(l.update({
    changes: i,
    scrollIntoView: !0,
    selection: G.create(s, l.selection.mainIndex),
    userEvent: "move.line"
  })), !0) : !1;
}
const tD = ({ state: l, dispatch: t }) => bx(l, t, !1), eD = ({ state: l, dispatch: t }) => bx(l, t, !0);
function vx(l, t, e) {
  if (l.readOnly)
    return !1;
  let i = [];
  for (let a of dc(l))
    e ? i.push({ from: a.from, insert: l.doc.slice(a.from, a.to) + l.lineBreak }) : i.push({ from: a.to, insert: l.lineBreak + l.doc.slice(a.from, a.to) });
  let s = l.changes(i);
  return t(l.update({
    changes: s,
    selection: l.selection.map(s, e ? 1 : -1),
    scrollIntoView: !0,
    userEvent: "input.copyline"
  })), !0;
}
const iD = ({ state: l, dispatch: t }) => vx(l, t, !1), nD = ({ state: l, dispatch: t }) => vx(l, t, !0), lD = (l) => {
  if (l.state.readOnly)
    return !1;
  let { state: t } = l, e = t.changes(dc(t).map(({ from: s, to: a }) => (s > 0 ? s-- : a < t.doc.length && a++, { from: s, to: a }))), i = js(t.selection, (s) => {
    let a;
    if (l.lineWrapping) {
      let u = l.lineBlockAt(s.head), c = l.coordsAtPos(s.head, s.assoc || 1);
      c && (a = u.bottom + l.documentTop - c.bottom + l.defaultLineHeight / 2);
    }
    return l.moveVertically(s, !0, a);
  }).map(e);
  return l.dispatch({ changes: e, selection: i, scrollIntoView: !0, userEvent: "delete.line" }), !0;
};
function sD(l, t) {
  if (/\(\)|\[\]|\{\}/.test(l.sliceDoc(t - 1, t + 1)))
    return { from: t, to: t };
  let e = Ee(l).resolveInner(t), i = e.childBefore(t), s = e.childAfter(t), a;
  return i && s && i.to <= t && s.from >= t && (a = i.type.prop(Dt.closedBy)) && a.indexOf(s.name) > -1 && l.doc.lineAt(i.to).from == l.doc.lineAt(s.from).from && !/\S/.test(l.sliceDoc(i.to, s.from)) ? { from: i.to, to: s.from } : null;
}
const hm = /* @__PURE__ */ Sx(!1), rD = /* @__PURE__ */ Sx(!0);
function Sx(l) {
  return ({ state: t, dispatch: e }) => {
    if (t.readOnly)
      return !1;
    let i = t.changeByRange((s) => {
      let { from: a, to: u } = s, c = t.doc.lineAt(a), h = !l && a == u && sD(t, a);
      l && (a = u = (u <= c.to ? c : t.doc.lineAt(u)).to);
      let d = new oc(t, { simulateBreak: a, simulateDoubleBreak: !!h }), p = Vm(d, a);
      for (p == null && (p = qs(/^\s*/.exec(t.doc.lineAt(a).text)[0], t.tabSize)); u < c.to && /\s/.test(c.text[u - c.from]); )
        u++;
      h ? { from: a, to: u } = h : a > c.from && a < c.from + 100 && !/\S/.test(c.text.slice(0, a)) && (a = c.from);
      let y = ["", ga(t, p)];
      return h && y.push(ga(t, d.lineIndent(c.from, -1))), {
        changes: { from: a, to: u, insert: Rt.of(y) },
        range: G.cursor(a + 1 + y[1].length)
      };
    });
    return e(t.update(i, { scrollIntoView: !0, userEvent: "input" })), !0;
  };
}
function Gm(l, t) {
  let e = -1;
  return l.changeByRange((i) => {
    let s = [];
    for (let u = i.from; u <= i.to; ) {
      let c = l.doc.lineAt(u);
      c.number > e && (i.empty || i.to > c.from) && (t(c, s, i), e = c.number), u = c.to + 1;
    }
    let a = l.changes(s);
    return {
      changes: s,
      range: G.range(a.mapPos(i.anchor, 1), a.mapPos(i.head, 1))
    };
  });
}
const aD = ({ state: l, dispatch: t }) => {
  if (l.readOnly)
    return !1;
  let e = /* @__PURE__ */ Object.create(null), i = new oc(l, { overrideIndentation: (a) => {
    let u = e[a];
    return u ?? -1;
  } }), s = Gm(l, (a, u, c) => {
    let h = Vm(i, a.from);
    if (h == null)
      return;
    /\S/.test(a.text) || (h = 0);
    let d = /^\s*/.exec(a.text)[0], p = ga(l, h);
    (d != p || c.from < a.from + d.length) && (e[a.from] = h, u.push({ from: a.from, to: a.from + d.length, insert: p }));
  });
  return s.changes.empty || t(l.update(s, { userEvent: "indent" })), !0;
}, xx = ({ state: l, dispatch: t }) => l.readOnly ? !1 : (t(l.update(Gm(l, (e, i) => {
  i.push({ from: e.from, insert: l.facet(ac) });
}), { userEvent: "input.indent" })), !0), wx = ({ state: l, dispatch: t }) => l.readOnly ? !1 : (t(l.update(Gm(l, (e, i) => {
  let s = /^\s*/.exec(e.text)[0];
  if (!s)
    return;
  let a = qs(s, l.tabSize), u = 0, c = ga(l, Math.max(0, a - Vu(l)));
  for (; u < s.length && u < c.length && s.charCodeAt(u) == c.charCodeAt(u); )
    u++;
  i.push({ from: e.from + u, to: e.from + s.length, insert: c.slice(u) });
}), { userEvent: "delete.dedent" })), !0), oD = (l) => (l.setTabFocusMode(), !0), uD = [
  { key: "Ctrl-b", run: FS, shift: rx, preventDefault: !0 },
  { key: "Ctrl-f", run: $S, shift: ax },
  { key: "Ctrl-p", run: ex, shift: cx },
  { key: "Ctrl-n", run: ix, shift: fx },
  { key: "Ctrl-a", run: EE, shift: qE },
  { key: "Ctrl-e", run: DE, shift: jE },
  { key: "Ctrl-d", run: px },
  { key: "Ctrl-h", run: fm },
  { key: "Ctrl-k", run: IE },
  { key: "Ctrl-Alt-h", run: yx },
  { key: "Ctrl-o", run: $E },
  { key: "Ctrl-t", run: JE },
  { key: "Ctrl-v", run: cm }
], cD = /* @__PURE__ */ [
  { key: "ArrowLeft", run: FS, shift: rx, preventDefault: !0 },
  { key: "Mod-ArrowLeft", mac: "Alt-ArrowLeft", run: vE, shift: BE, preventDefault: !0 },
  { mac: "Cmd-ArrowLeft", run: ME, shift: UE, preventDefault: !0 },
  { key: "ArrowRight", run: $S, shift: ax, preventDefault: !0 },
  { key: "Mod-ArrowRight", mac: "Alt-ArrowRight", run: SE, shift: NE, preventDefault: !0 },
  { mac: "Cmd-ArrowRight", run: TE, shift: VE, preventDefault: !0 },
  { key: "ArrowUp", run: ex, shift: cx, preventDefault: !0 },
  { mac: "Cmd-ArrowUp", run: Sb, shift: wb },
  { mac: "Ctrl-ArrowUp", run: yb, shift: bb },
  { key: "ArrowDown", run: ix, shift: fx, preventDefault: !0 },
  { mac: "Cmd-ArrowDown", run: xb, shift: Ab },
  { mac: "Ctrl-ArrowDown", run: cm, shift: vb },
  { key: "PageUp", run: yb, shift: bb },
  { key: "PageDown", run: cm, shift: vb },
  { key: "Home", run: kE, shift: _E, preventDefault: !0 },
  { key: "Mod-Home", run: Sb, shift: wb },
  { key: "End", run: CE, shift: HE, preventDefault: !0 },
  { key: "Mod-End", run: xb, shift: Ab },
  { key: "Enter", run: hm, shift: hm },
  { key: "Mod-a", run: YE },
  { key: "Backspace", run: fm, shift: fm, preventDefault: !0 },
  { key: "Delete", run: px, preventDefault: !0 },
  { key: "Mod-Backspace", mac: "Alt-Backspace", run: yx, preventDefault: !0 },
  { key: "Mod-Delete", mac: "Alt-Delete", run: ZE, preventDefault: !0 },
  { mac: "Mod-Backspace", run: PE, preventDefault: !0 },
  { mac: "Mod-Delete", run: FE, preventDefault: !0 }
].concat(/* @__PURE__ */ uD.map((l) => ({ mac: l.key, run: l.run, shift: l.shift }))), fD = /* @__PURE__ */ [
  { key: "Alt-ArrowLeft", mac: "Ctrl-ArrowLeft", run: wE, shift: LE },
  { key: "Alt-ArrowRight", mac: "Ctrl-ArrowRight", run: AE, shift: zE },
  { key: "Alt-ArrowUp", run: tD },
  { key: "Shift-Alt-ArrowUp", run: iD },
  { key: "Alt-ArrowDown", run: eD },
  { key: "Shift-Alt-ArrowDown", run: nD },
  { key: "Mod-Alt-ArrowUp", run: WE },
  { key: "Mod-Alt-ArrowDown", run: KE },
  { key: "Escape", run: QE },
  { key: "Mod-Enter", run: rD },
  { key: "Alt-l", mac: "Ctrl-l", run: GE },
  { key: "Mod-i", run: XE, preventDefault: !0 },
  { key: "Mod-[", run: wx },
  { key: "Mod-]", run: xx },
  { key: "Mod-Alt-\\", run: aD },
  { key: "Shift-Mod-k", run: lD },
  { key: "Shift-Mod-\\", run: RE },
  { key: "Mod-/", run: tE },
  { key: "Alt-A", run: iE },
  { key: "Ctrl-m", mac: "Shift-Alt-m", run: oD }
].concat(cD), hD = { key: "Tab", run: xx, shift: wx }, Cb = typeof String.prototype.normalize == "function" ? (l) => l.normalize("NFKD") : (l) => l;
class Vs {
  /**
  Create a text cursor. The query is the search string, `from` to
  `to` provides the region to search.
  
  When `normalize` is given, it will be called, on both the query
  string and the content it is matched against, before comparing.
  You can, for example, create a case-insensitive search by
  passing `s => s.toLowerCase()`.
  
  Text is always normalized with
  [`.normalize("NFKD")`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize)
  (when supported).
  */
  constructor(t, e, i = 0, s = t.length, a, u) {
    this.test = u, this.value = { from: 0, to: 0 }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = t.iterRange(i, s), this.bufferStart = i, this.normalize = a ? (c) => a(Cb(c)) : Cb, this.query = this.normalize(e);
  }
  peek() {
    if (this.bufferPos == this.buffer.length) {
      if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done)
        return -1;
      this.bufferPos = 0, this.buffer = this.iter.value;
    }
    return qe(this.buffer, this.bufferPos);
  }
  /**
  Look for the next match. Updates the iterator's
  [`value`](https://codemirror.net/6/docs/ref/#search.SearchCursor.value) and
  [`done`](https://codemirror.net/6/docs/ref/#search.SearchCursor.done) properties. Should be called
  at least once before using the cursor.
  */
  next() {
    for (; this.matches.length; )
      this.matches.pop();
    return this.nextOverlapping();
  }
  /**
  The `next` method will ignore matches that partially overlap a
  previous match. This method behaves like `next`, but includes
  such matches.
  */
  nextOverlapping() {
    for (; ; ) {
      let t = this.peek();
      if (t < 0)
        return this.done = !0, this;
      let e = ym(t), i = this.bufferStart + this.bufferPos;
      this.bufferPos += qi(t);
      let s = this.normalize(e);
      if (s.length)
        for (let a = 0, u = i; ; a++) {
          let c = s.charCodeAt(a), h = this.match(c, u, this.bufferPos + this.bufferStart);
          if (a == s.length - 1) {
            if (h)
              return this.value = h, this;
            break;
          }
          u == i && a < e.length && e.charCodeAt(a) == c && u++;
        }
    }
  }
  match(t, e, i) {
    let s = null;
    for (let a = 0; a < this.matches.length; a += 2) {
      let u = this.matches[a], c = !1;
      this.query.charCodeAt(u) == t && (u == this.query.length - 1 ? s = { from: this.matches[a + 1], to: i } : (this.matches[a]++, c = !0)), c || (this.matches.splice(a, 2), a -= 2);
    }
    return this.query.charCodeAt(0) == t && (this.query.length == 1 ? s = { from: e, to: i } : this.matches.push(1, e)), s && this.test && !this.test(s.from, s.to, this.buffer, this.bufferStart) && (s = null), s;
  }
}
typeof Symbol < "u" && (Vs.prototype[Symbol.iterator] = function() {
  return this;
});
const Ax = { from: -1, to: -1, match: /* @__PURE__ */ /.*/.exec("") }, Xm = "gm" + (/x/.unicode == null ? "" : "u");
class Cx {
  /**
  Create a cursor that will search the given range in the given
  document. `query` should be the raw pattern (as you'd pass it to
  `new RegExp`).
  */
  constructor(t, e, i, s = 0, a = t.length) {
    if (this.text = t, this.to = a, this.curLine = "", this.done = !1, this.value = Ax, /\\[sWDnr]|\n|\r|\[\^/.test(e))
      return new kx(t, e, i, s, a);
    this.re = new RegExp(e, Xm + (i?.ignoreCase ? "i" : "")), this.test = i?.test, this.iter = t.iter();
    let u = t.lineAt(s);
    this.curLineStart = u.from, this.matchPos = Gu(t, s), this.getLine(this.curLineStart);
  }
  getLine(t) {
    this.iter.next(t), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next());
  }
  nextLine() {
    this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0);
  }
  /**
  Move to the next match, if there is one.
  */
  next() {
    for (let t = this.matchPos - this.curLineStart; ; ) {
      this.re.lastIndex = t;
      let e = this.matchPos <= this.to && this.re.exec(this.curLine);
      if (e) {
        let i = this.curLineStart + e.index, s = i + e[0].length;
        if (this.matchPos = Gu(this.text, s + (i == s ? 1 : 0)), i == this.curLineStart + this.curLine.length && this.nextLine(), (i < s || i > this.value.to) && (!this.test || this.test(i, s, e)))
          return this.value = { from: i, to: s, match: e }, this;
        t = this.matchPos - this.curLineStart;
      } else if (this.curLineStart + this.curLine.length < this.to)
        this.nextLine(), t = 0;
      else
        return this.done = !0, this;
    }
  }
}
const cd = /* @__PURE__ */ new WeakMap();
class Rs {
  constructor(t, e) {
    this.from = t, this.text = e;
  }
  get to() {
    return this.from + this.text.length;
  }
  static get(t, e, i) {
    let s = cd.get(t);
    if (!s || s.from >= i || s.to <= e) {
      let c = new Rs(e, t.sliceString(e, i));
      return cd.set(t, c), c;
    }
    if (s.from == e && s.to == i)
      return s;
    let { text: a, from: u } = s;
    return u > e && (a = t.sliceString(e, u) + a, u = e), s.to < i && (a += t.sliceString(s.to, i)), cd.set(t, new Rs(u, a)), new Rs(e, a.slice(e - u, i - u));
  }
}
class kx {
  constructor(t, e, i, s, a) {
    this.text = t, this.to = a, this.done = !1, this.value = Ax, this.matchPos = Gu(t, s), this.re = new RegExp(e, Xm + (i?.ignoreCase ? "i" : "")), this.test = i?.test, this.flat = Rs.get(t, s, this.chunkEnd(
      s + 5e3
      /* Chunk.Base */
    ));
  }
  chunkEnd(t) {
    return t >= this.to ? this.to : this.text.lineAt(t).to;
  }
  next() {
    for (; ; ) {
      let t = this.re.lastIndex = this.matchPos - this.flat.from, e = this.re.exec(this.flat.text);
      if (e && !e[0] && e.index == t && (this.re.lastIndex = t + 1, e = this.re.exec(this.flat.text)), e) {
        let i = this.flat.from + e.index, s = i + e[0].length;
        if ((this.flat.to >= this.to || e.index + e[0].length <= this.flat.text.length - 10) && (!this.test || this.test(i, s, e)))
          return this.value = { from: i, to: s, match: e }, this.matchPos = Gu(this.text, s + (i == s ? 1 : 0)), this;
      }
      if (this.flat.to == this.to)
        return this.done = !0, this;
      this.flat = Rs.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + this.flat.text.length * 2));
    }
  }
}
typeof Symbol < "u" && (Cx.prototype[Symbol.iterator] = kx.prototype[Symbol.iterator] = function() {
  return this;
});
function dD(l) {
  try {
    return new RegExp(l, Xm), !0;
  } catch {
    return !1;
  }
}
function Gu(l, t) {
  if (t >= l.length)
    return t;
  let e = l.lineAt(t), i;
  for (; t < e.to && (i = e.text.charCodeAt(t - e.from)) >= 56320 && i < 57344; )
    t++;
  return t;
}
const mD = (l) => {
  let { state: t } = l, e = String(t.doc.lineAt(l.state.selection.main.head).number), { close: i, result: s } = OM(l, {
    label: t.phrase("Go to line"),
    input: { type: "text", name: "line", value: e },
    focus: !0,
    submitLabel: t.phrase("go")
  });
  return s.then((a) => {
    let u = a && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(a.elements.line.value);
    if (!u) {
      l.dispatch({ effects: i });
      return;
    }
    let c = t.doc.lineAt(t.selection.main.head), [, h, d, p, y] = u, b = p ? +p.slice(1) : 0, S = d ? +d : c.number;
    if (d && y) {
      let k = S / 100;
      h && (k = k * (h == "-" ? -1 : 1) + c.number / t.doc.lines), S = Math.round(t.doc.lines * k);
    } else d && h && (S = S * (h == "-" ? -1 : 1) + c.number);
    let w = t.doc.line(Math.max(1, Math.min(t.doc.lines, S))), A = G.cursor(w.from + Math.max(0, Math.min(b, w.length)));
    l.dispatch({
      effects: [i, tt.scrollIntoView(A.from, { y: "center" })],
      selection: A
    });
  }), !0;
}, pD = {
  highlightWordAroundCursor: !1,
  minSelectionLength: 1,
  maxMatches: 100,
  wholeWords: !1
}, gD = /* @__PURE__ */ nt.define({
  combine(l) {
    return Ii(l, pD, {
      highlightWordAroundCursor: (t, e) => t || e,
      minSelectionLength: Math.min,
      maxMatches: Math.min
    });
  }
});
function yD(l) {
  return [wD, xD];
}
const bD = /* @__PURE__ */ ft.mark({ class: "cm-selectionMatch" }), vD = /* @__PURE__ */ ft.mark({ class: "cm-selectionMatch cm-selectionMatch-main" });
function kb(l, t, e, i) {
  return (e == 0 || l(t.sliceDoc(e - 1, e)) != Zt.Word) && (i == t.doc.length || l(t.sliceDoc(i, i + 1)) != Zt.Word);
}
function SD(l, t, e, i) {
  return l(t.sliceDoc(e, e + 1)) == Zt.Word && l(t.sliceDoc(i - 1, i)) == Zt.Word;
}
const xD = /* @__PURE__ */ Pt.fromClass(class {
  constructor(l) {
    this.decorations = this.getDeco(l);
  }
  update(l) {
    (l.selectionSet || l.docChanged || l.viewportChanged) && (this.decorations = this.getDeco(l.view));
  }
  getDeco(l) {
    let t = l.state.facet(gD), { state: e } = l, i = e.selection;
    if (i.ranges.length > 1)
      return ft.none;
    let s = i.main, a, u = null;
    if (s.empty) {
      if (!t.highlightWordAroundCursor)
        return ft.none;
      let h = e.wordAt(s.head);
      if (!h)
        return ft.none;
      u = e.charCategorizer(s.head), a = e.sliceDoc(h.from, h.to);
    } else {
      let h = s.to - s.from;
      if (h < t.minSelectionLength || h > 200)
        return ft.none;
      if (t.wholeWords) {
        if (a = e.sliceDoc(s.from, s.to), u = e.charCategorizer(s.head), !(kb(u, e, s.from, s.to) && SD(u, e, s.from, s.to)))
          return ft.none;
      } else if (a = e.sliceDoc(s.from, s.to), !a)
        return ft.none;
    }
    let c = [];
    for (let h of l.visibleRanges) {
      let d = new Vs(e.doc, a, h.from, h.to);
      for (; !d.next().done; ) {
        let { from: p, to: y } = d.value;
        if ((!u || kb(u, e, p, y)) && (s.empty && p <= s.from && y >= s.to ? c.push(vD.range(p, y)) : (p >= s.to || y <= s.from) && c.push(bD.range(p, y)), c.length > t.maxMatches))
          return ft.none;
      }
    }
    return ft.set(c);
  }
}, {
  decorations: (l) => l.decorations
}), wD = /* @__PURE__ */ tt.baseTheme({
  ".cm-selectionMatch": { backgroundColor: "#99ff7780" },
  ".cm-searchMatch .cm-selectionMatch": { backgroundColor: "transparent" }
}), AD = ({ state: l, dispatch: t }) => {
  let { selection: e } = l, i = G.create(e.ranges.map((s) => l.wordAt(s.head) || G.cursor(s.head)), e.mainIndex);
  return i.eq(e) ? !1 : (t(l.update({ selection: i })), !0);
};
function CD(l, t) {
  let { main: e, ranges: i } = l.selection, s = l.wordAt(e.head), a = s && s.from == e.from && s.to == e.to;
  for (let u = !1, c = new Vs(l.doc, t, i[i.length - 1].to); ; )
    if (c.next(), c.done) {
      if (u)
        return null;
      c = new Vs(l.doc, t, 0, Math.max(0, i[i.length - 1].from - 1)), u = !0;
    } else {
      if (u && i.some((h) => h.from == c.value.from))
        continue;
      if (a) {
        let h = l.wordAt(c.value.from);
        if (!h || h.from != c.value.from || h.to != c.value.to)
          continue;
      }
      return c.value;
    }
}
const kD = ({ state: l, dispatch: t }) => {
  let { ranges: e } = l.selection;
  if (e.some((a) => a.from === a.to))
    return AD({ state: l, dispatch: t });
  let i = l.sliceDoc(e[0].from, e[0].to);
  if (l.selection.ranges.some((a) => l.sliceDoc(a.from, a.to) != i))
    return !1;
  let s = CD(l, i);
  return s ? (t(l.update({
    selection: l.selection.addRange(G.range(s.from, s.to), !1),
    effects: tt.scrollIntoView(s.to)
  })), !0) : !1;
}, Ys = /* @__PURE__ */ nt.define({
  combine(l) {
    return Ii(l, {
      top: !1,
      caseSensitive: !1,
      literal: !1,
      regexp: !1,
      wholeWord: !1,
      createPanel: (t) => new VD(t),
      scrollToMatch: (t) => tt.scrollIntoView(t)
    });
  }
});
class Mx {
  /**
  Create a query object.
  */
  constructor(t) {
    this.search = t.search, this.caseSensitive = !!t.caseSensitive, this.literal = !!t.literal, this.regexp = !!t.regexp, this.replace = t.replace || "", this.valid = !!this.search && (!this.regexp || dD(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!t.wholeWord, this.test = t.test;
  }
  /**
  @internal
  */
  unquote(t) {
    return this.literal ? t : t.replace(/\\([nrt\\])/g, (e, i) => i == "n" ? `
` : i == "r" ? "\r" : i == "t" ? "	" : "\\");
  }
  /**
  Compare this query to another query.
  */
  eq(t) {
    return this.search == t.search && this.replace == t.replace && this.caseSensitive == t.caseSensitive && this.regexp == t.regexp && this.wholeWord == t.wholeWord && this.test == t.test;
  }
  /**
  @internal
  */
  create() {
    return this.regexp ? new RD(this) : new ED(this);
  }
  /**
  Get a search cursor for this query, searching through the given
  range in the given state.
  */
  getCursor(t, e = 0, i) {
    let s = t.doc ? t : Et.create({ doc: t });
    return i == null && (i = s.doc.length), this.regexp ? As(this, s, e, i) : ws(this, s, e, i);
  }
}
class Tx {
  constructor(t) {
    this.spec = t;
  }
}
function MD(l, t, e) {
  return (i, s, a, u) => {
    if (e && !e(i, s, a, u))
      return !1;
    let c = i >= u && s <= u + a.length ? a.slice(i - u, s - u) : t.doc.sliceString(i, s);
    return l(c, t, i, s);
  };
}
function ws(l, t, e, i) {
  let s;
  return l.wholeWord && (s = TD(t.doc, t.charCategorizer(t.selection.main.head))), l.test && (s = MD(l.test, t, s)), new Vs(t.doc, l.unquoted, e, i, l.caseSensitive ? void 0 : (a) => a.toLowerCase(), s);
}
function TD(l, t) {
  return (e, i, s, a) => ((a > e || a + s.length < i) && (a = Math.max(0, e - 2), s = l.sliceString(a, Math.min(l.length, i + 2))), (t(Xu(s, e - a)) != Zt.Word || t(Wu(s, e - a)) != Zt.Word) && (t(Wu(s, i - a)) != Zt.Word || t(Xu(s, i - a)) != Zt.Word));
}
class ED extends Tx {
  constructor(t) {
    super(t);
  }
  nextMatch(t, e, i) {
    let s = ws(this.spec, t, i, t.doc.length).nextOverlapping();
    if (s.done) {
      let a = Math.min(t.doc.length, e + this.spec.unquoted.length);
      s = ws(this.spec, t, 0, a).nextOverlapping();
    }
    return s.done || s.value.from == e && s.value.to == i ? null : s.value;
  }
  // Searching in reverse is, rather than implementing an inverted search
  // cursor, done by scanning chunk after chunk forward.
  prevMatchInRange(t, e, i) {
    for (let s = i; ; ) {
      let a = Math.max(e, s - 1e4 - this.spec.unquoted.length), u = ws(this.spec, t, a, s), c = null;
      for (; !u.nextOverlapping().done; )
        c = u.value;
      if (c)
        return c;
      if (a == e)
        return null;
      s -= 1e4;
    }
  }
  prevMatch(t, e, i) {
    let s = this.prevMatchInRange(t, 0, e);
    return s || (s = this.prevMatchInRange(t, Math.max(0, i - this.spec.unquoted.length), t.doc.length)), s && (s.from != e || s.to != i) ? s : null;
  }
  getReplacement(t) {
    return this.spec.unquote(this.spec.replace);
  }
  matchAll(t, e) {
    let i = ws(this.spec, t, 0, t.doc.length), s = [];
    for (; !i.next().done; ) {
      if (s.length >= e)
        return null;
      s.push(i.value);
    }
    return s;
  }
  highlight(t, e, i, s) {
    let a = ws(this.spec, t, Math.max(0, e - this.spec.unquoted.length), Math.min(i + this.spec.unquoted.length, t.doc.length));
    for (; !a.next().done; )
      s(a.value.from, a.value.to);
  }
}
function DD(l, t, e) {
  return (i, s, a) => (!e || e(i, s, a)) && l(a[0], t, i, s);
}
function As(l, t, e, i) {
  let s;
  return l.wholeWord && (s = OD(t.charCategorizer(t.selection.main.head))), l.test && (s = DD(l.test, t, s)), new Cx(t.doc, l.search, { ignoreCase: !l.caseSensitive, test: s }, e, i);
}
function Xu(l, t) {
  return l.slice(pe(l, t, !1), t);
}
function Wu(l, t) {
  return l.slice(t, pe(l, t));
}
function OD(l) {
  return (t, e, i) => !i[0].length || (l(Xu(i.input, i.index)) != Zt.Word || l(Wu(i.input, i.index)) != Zt.Word) && (l(Wu(i.input, i.index + i[0].length)) != Zt.Word || l(Xu(i.input, i.index + i[0].length)) != Zt.Word);
}
class RD extends Tx {
  nextMatch(t, e, i) {
    let s = As(this.spec, t, i, t.doc.length).next();
    return s.done && (s = As(this.spec, t, 0, e).next()), s.done ? null : s.value;
  }
  prevMatchInRange(t, e, i) {
    for (let s = 1; ; s++) {
      let a = Math.max(
        e,
        i - s * 1e4
        /* FindPrev.ChunkSize */
      ), u = As(this.spec, t, a, i), c = null;
      for (; !u.next().done; )
        c = u.value;
      if (c && (a == e || c.from > a + 10))
        return c;
      if (a == e)
        return null;
    }
  }
  prevMatch(t, e, i) {
    return this.prevMatchInRange(t, 0, e) || this.prevMatchInRange(t, i, t.doc.length);
  }
  getReplacement(t) {
    return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, (e, i) => {
      if (i == "&")
        return t.match[0];
      if (i == "$")
        return "$";
      for (let s = i.length; s > 0; s--) {
        let a = +i.slice(0, s);
        if (a > 0 && a < t.match.length)
          return t.match[a] + i.slice(s);
      }
      return e;
    });
  }
  matchAll(t, e) {
    let i = As(this.spec, t, 0, t.doc.length), s = [];
    for (; !i.next().done; ) {
      if (s.length >= e)
        return null;
      s.push(i.value);
    }
    return s;
  }
  highlight(t, e, i, s) {
    let a = As(this.spec, t, Math.max(
      0,
      e - 250
      /* RegExp.HighlightMargin */
    ), Math.min(i + 250, t.doc.length));
    for (; !a.next().done; )
      s(a.value.from, a.value.to);
  }
}
const ya = /* @__PURE__ */ vt.define(), Wm = /* @__PURE__ */ vt.define(), Zn = /* @__PURE__ */ De.define({
  create(l) {
    return new fd(dm(l).create(), null);
  },
  update(l, t) {
    for (let e of t.effects)
      e.is(ya) ? l = new fd(e.value.create(), l.panel) : e.is(Wm) && (l = new fd(l.query, e.value ? Km : null));
    return l;
  },
  provide: (l) => da.from(l, (t) => t.panel)
});
class fd {
  constructor(t, e) {
    this.query = t, this.panel = e;
  }
}
const BD = /* @__PURE__ */ ft.mark({ class: "cm-searchMatch" }), ND = /* @__PURE__ */ ft.mark({ class: "cm-searchMatch cm-searchMatch-selected" }), LD = /* @__PURE__ */ Pt.fromClass(class {
  constructor(l) {
    this.view = l, this.decorations = this.highlight(l.state.field(Zn));
  }
  update(l) {
    let t = l.state.field(Zn);
    (t != l.startState.field(Zn) || l.docChanged || l.selectionSet || l.viewportChanged) && (this.decorations = this.highlight(t));
  }
  highlight({ query: l, panel: t }) {
    if (!t || !l.spec.valid)
      return ft.none;
    let { view: e } = this, i = new Qi();
    for (let s = 0, a = e.visibleRanges, u = a.length; s < u; s++) {
      let { from: c, to: h } = a[s];
      for (; s < u - 1 && h > a[s + 1].from - 500; )
        h = a[++s].to;
      l.highlight(e.state, c, h, (d, p) => {
        let y = e.state.selection.ranges.some((b) => b.from == d && b.to == p);
        i.add(d, p, y ? ND : BD);
      });
    }
    return i.finish();
  }
}, {
  decorations: (l) => l.decorations
});
function Oa(l) {
  return (t) => {
    let e = t.state.field(Zn, !1);
    return e && e.query.spec.valid ? l(t, e) : Ox(t);
  };
}
const Ku = /* @__PURE__ */ Oa((l, { query: t }) => {
  let { to: e } = l.state.selection.main, i = t.nextMatch(l.state, e, e);
  if (!i)
    return !1;
  let s = G.single(i.from, i.to), a = l.state.facet(Ys);
  return l.dispatch({
    selection: s,
    effects: [Qm(l, i), a.scrollToMatch(s.main, l)],
    userEvent: "select.search"
  }), Dx(l), !0;
}), Qu = /* @__PURE__ */ Oa((l, { query: t }) => {
  let { state: e } = l, { from: i } = e.selection.main, s = t.prevMatch(e, i, i);
  if (!s)
    return !1;
  let a = G.single(s.from, s.to), u = l.state.facet(Ys);
  return l.dispatch({
    selection: a,
    effects: [Qm(l, s), u.scrollToMatch(a.main, l)],
    userEvent: "select.search"
  }), Dx(l), !0;
}), zD = /* @__PURE__ */ Oa((l, { query: t }) => {
  let e = t.matchAll(l.state, 1e3);
  return !e || !e.length ? !1 : (l.dispatch({
    selection: G.create(e.map((i) => G.range(i.from, i.to))),
    userEvent: "select.search.matches"
  }), !0);
}), HD = ({ state: l, dispatch: t }) => {
  let e = l.selection;
  if (e.ranges.length > 1 || e.main.empty)
    return !1;
  let { from: i, to: s } = e.main, a = [], u = 0;
  for (let c = new Vs(l.doc, l.sliceDoc(i, s)); !c.next().done; ) {
    if (a.length > 1e3)
      return !1;
    c.value.from == i && (u = a.length), a.push(G.range(c.value.from, c.value.to));
  }
  return t(l.update({
    selection: G.create(a, u),
    userEvent: "select.search.matches"
  })), !0;
}, Mb = /* @__PURE__ */ Oa((l, { query: t }) => {
  let { state: e } = l, { from: i, to: s } = e.selection.main;
  if (e.readOnly)
    return !1;
  let a = t.nextMatch(e, i, i);
  if (!a)
    return !1;
  let u = a, c = [], h, d, p = [];
  u.from == i && u.to == s && (d = e.toText(t.getReplacement(u)), c.push({ from: u.from, to: u.to, insert: d }), u = t.nextMatch(e, u.from, u.to), p.push(tt.announce.of(e.phrase("replaced match on line $", e.doc.lineAt(i).number) + ".")));
  let y = l.state.changes(c);
  return u && (h = G.single(u.from, u.to).map(y), p.push(Qm(l, u)), p.push(e.facet(Ys).scrollToMatch(h.main, l))), l.dispatch({
    changes: y,
    selection: h,
    effects: p,
    userEvent: "input.replace"
  }), !0;
}), _D = /* @__PURE__ */ Oa((l, { query: t }) => {
  if (l.state.readOnly)
    return !1;
  let e = t.matchAll(l.state, 1e9).map((s) => {
    let { from: a, to: u } = s;
    return { from: a, to: u, insert: t.getReplacement(s) };
  });
  if (!e.length)
    return !1;
  let i = l.state.phrase("replaced $ matches", e.length) + ".";
  return l.dispatch({
    changes: e,
    effects: tt.announce.of(i),
    userEvent: "input.replace.all"
  }), !0;
});
function Km(l) {
  return l.state.facet(Ys).createPanel(l);
}
function dm(l, t) {
  var e, i, s, a, u;
  let c = l.selection.main, h = c.empty || c.to > c.from + 100 ? "" : l.sliceDoc(c.from, c.to);
  if (t && !h)
    return t;
  let d = l.facet(Ys);
  return new Mx({
    search: ((e = t?.literal) !== null && e !== void 0 ? e : d.literal) ? h : h.replace(/\n/g, "\\n"),
    caseSensitive: (i = t?.caseSensitive) !== null && i !== void 0 ? i : d.caseSensitive,
    literal: (s = t?.literal) !== null && s !== void 0 ? s : d.literal,
    regexp: (a = t?.regexp) !== null && a !== void 0 ? a : d.regexp,
    wholeWord: (u = t?.wholeWord) !== null && u !== void 0 ? u : d.wholeWord
  });
}
function Ex(l) {
  let t = zm(l, Km);
  return t && t.dom.querySelector("[main-field]");
}
function Dx(l) {
  let t = Ex(l);
  t && t == l.root.activeElement && t.select();
}
const Ox = (l) => {
  let t = l.state.field(Zn, !1);
  if (t && t.panel) {
    let e = Ex(l);
    if (e && e != l.root.activeElement) {
      let i = dm(l.state, t.query.spec);
      i.valid && l.dispatch({ effects: ya.of(i) }), e.focus(), e.select();
    }
  } else
    l.dispatch({ effects: [
      Wm.of(!0),
      t ? ya.of(dm(l.state, t.query.spec)) : vt.appendConfig.of(jD)
    ] });
  return !0;
}, Rx = (l) => {
  let t = l.state.field(Zn, !1);
  if (!t || !t.panel)
    return !1;
  let e = zm(l, Km);
  return e && e.dom.contains(l.root.activeElement) && l.focus(), l.dispatch({ effects: Wm.of(!1) }), !0;
}, UD = [
  { key: "Mod-f", run: Ox, scope: "editor search-panel" },
  { key: "F3", run: Ku, shift: Qu, scope: "editor search-panel", preventDefault: !0 },
  { key: "Mod-g", run: Ku, shift: Qu, scope: "editor search-panel", preventDefault: !0 },
  { key: "Escape", run: Rx, scope: "editor search-panel" },
  { key: "Mod-Shift-l", run: HD },
  { key: "Mod-Alt-g", run: mD },
  { key: "Mod-d", run: kD, preventDefault: !0 }
];
class VD {
  constructor(t) {
    this.view = t;
    let e = this.query = t.state.field(Zn).query.spec;
    this.commit = this.commit.bind(this), this.searchField = Vt("input", {
      value: e.search,
      placeholder: ei(t, "Find"),
      "aria-label": ei(t, "Find"),
      class: "cm-textfield",
      name: "search",
      form: "",
      "main-field": "true",
      onchange: this.commit,
      onkeyup: this.commit
    }), this.replaceField = Vt("input", {
      value: e.replace,
      placeholder: ei(t, "Replace"),
      "aria-label": ei(t, "Replace"),
      class: "cm-textfield",
      name: "replace",
      form: "",
      onchange: this.commit,
      onkeyup: this.commit
    }), this.caseField = Vt("input", {
      type: "checkbox",
      name: "case",
      form: "",
      checked: e.caseSensitive,
      onchange: this.commit
    }), this.reField = Vt("input", {
      type: "checkbox",
      name: "re",
      form: "",
      checked: e.regexp,
      onchange: this.commit
    }), this.wordField = Vt("input", {
      type: "checkbox",
      name: "word",
      form: "",
      checked: e.wholeWord,
      onchange: this.commit
    });
    function i(s, a, u) {
      return Vt("button", { class: "cm-button", name: s, onclick: a, type: "button" }, u);
    }
    this.dom = Vt("div", { onkeydown: (s) => this.keydown(s), class: "cm-search" }, [
      this.searchField,
      i("next", () => Ku(t), [ei(t, "next")]),
      i("prev", () => Qu(t), [ei(t, "previous")]),
      i("select", () => zD(t), [ei(t, "all")]),
      Vt("label", null, [this.caseField, ei(t, "match case")]),
      Vt("label", null, [this.reField, ei(t, "regexp")]),
      Vt("label", null, [this.wordField, ei(t, "by word")]),
      ...t.state.readOnly ? [] : [
        Vt("br"),
        this.replaceField,
        i("replace", () => Mb(t), [ei(t, "replace")]),
        i("replaceAll", () => _D(t), [ei(t, "replace all")])
      ],
      Vt("button", {
        name: "close",
        onclick: () => Rx(t),
        "aria-label": ei(t, "close"),
        type: "button"
      }, ["×"])
    ]);
  }
  commit() {
    let t = new Mx({
      search: this.searchField.value,
      caseSensitive: this.caseField.checked,
      regexp: this.reField.checked,
      wholeWord: this.wordField.checked,
      replace: this.replaceField.value
    });
    t.eq(this.query) || (this.query = t, this.view.dispatch({ effects: ya.of(t) }));
  }
  keydown(t) {
    qk(this.view, t, "search-panel") ? t.preventDefault() : t.keyCode == 13 && t.target == this.searchField ? (t.preventDefault(), (t.shiftKey ? Qu : Ku)(this.view)) : t.keyCode == 13 && t.target == this.replaceField && (t.preventDefault(), Mb(this.view));
  }
  update(t) {
    for (let e of t.transactions)
      for (let i of e.effects)
        i.is(ya) && !i.value.eq(this.query) && this.setQuery(i.value);
  }
  setQuery(t) {
    this.query = t, this.searchField.value = t.search, this.replaceField.value = t.replace, this.caseField.checked = t.caseSensitive, this.reField.checked = t.regexp, this.wordField.checked = t.wholeWord;
  }
  mount() {
    this.searchField.select();
  }
  get pos() {
    return 80;
  }
  get top() {
    return this.view.state.facet(Ys).top;
  }
}
function ei(l, t) {
  return l.state.phrase(t);
}
const hu = 30, du = /[\s\.,:;?!]/;
function Qm(l, { from: t, to: e }) {
  let i = l.state.doc.lineAt(t), s = l.state.doc.lineAt(e).to, a = Math.max(i.from, t - hu), u = Math.min(s, e + hu), c = l.state.sliceDoc(a, u);
  if (a != i.from) {
    for (let h = 0; h < hu; h++)
      if (!du.test(c[h + 1]) && du.test(c[h])) {
        c = c.slice(h);
        break;
      }
  }
  if (u != s) {
    for (let h = c.length - 1; h > c.length - hu; h--)
      if (!du.test(c[h - 1]) && du.test(c[h])) {
        c = c.slice(0, h);
        break;
      }
  }
  return tt.announce.of(`${l.state.phrase("current match")}. ${c} ${l.state.phrase("on line")} ${i.number}.`);
}
const qD = /* @__PURE__ */ tt.baseTheme({
  ".cm-panel.cm-search": {
    padding: "2px 6px 4px",
    position: "relative",
    "& [name=close]": {
      position: "absolute",
      top: "0",
      right: "4px",
      backgroundColor: "inherit",
      border: "none",
      font: "inherit",
      padding: 0,
      margin: 0
    },
    "& input, & button, & label": {
      margin: ".2em .6em .2em 0"
    },
    "& input[type=checkbox]": {
      marginRight: ".2em"
    },
    "& label": {
      fontSize: "80%",
      whiteSpace: "pre"
    }
  },
  "&light .cm-searchMatch": { backgroundColor: "#ffff0054" },
  "&dark .cm-searchMatch": { backgroundColor: "#00ffff8a" },
  "&light .cm-searchMatch-selected": { backgroundColor: "#ff6a0054" },
  "&dark .cm-searchMatch-selected": { backgroundColor: "#ff00ff8a" }
}), jD = [
  Zn,
  /* @__PURE__ */ il.low(LD),
  qD
];
class Bx {
  /**
  Create a new completion context. (Mostly useful for testing
  completion sources—in the editor, the extension will create
  these for you.)
  */
  constructor(t, e, i, s) {
    this.state = t, this.pos = e, this.explicit = i, this.view = s, this.abortListeners = [], this.abortOnDocChange = !1;
  }
  /**
  Get the extent, content, and (if there is a token) type of the
  token before `this.pos`.
  */
  tokenBefore(t) {
    let e = Ee(this.state).resolveInner(this.pos, -1);
    for (; e && t.indexOf(e.name) < 0; )
      e = e.parent;
    return e ? {
      from: e.from,
      to: this.pos,
      text: this.state.sliceDoc(e.from, this.pos),
      type: e.type
    } : null;
  }
  /**
  Get the match of the given expression directly before the
  cursor.
  */
  matchBefore(t) {
    let e = this.state.doc.lineAt(this.pos), i = Math.max(e.from, this.pos - 250), s = e.text.slice(i - e.from, this.pos - e.from), a = s.search(Nx(t, !1));
    return a < 0 ? null : { from: i + a, to: this.pos, text: s.slice(a) };
  }
  /**
  Yields true when the query has been aborted. Can be useful in
  asynchronous queries to avoid doing work that will be ignored.
  */
  get aborted() {
    return this.abortListeners == null;
  }
  /**
  Allows you to register abort handlers, which will be called when
  the query is
  [aborted](https://codemirror.net/6/docs/ref/#autocomplete.CompletionContext.aborted).
  
  By default, running queries will not be aborted for regular
  typing or backspacing, on the assumption that they are likely to
  return a result with a
  [`validFor`](https://codemirror.net/6/docs/ref/#autocomplete.CompletionResult.validFor) field that
  allows the result to be used after all. Passing `onDocChange:
  true` will cause this query to be aborted for any document
  change.
  */
  addEventListener(t, e, i) {
    t == "abort" && this.abortListeners && (this.abortListeners.push(e), i && i.onDocChange && (this.abortOnDocChange = !0));
  }
}
function Tb(l) {
  let t = Object.keys(l).join(""), e = /\w/.test(t);
  return e && (t = t.replace(/\w/g, "")), `[${e ? "\\w" : ""}${t.replace(/[^\w\s]/g, "\\$&")}]`;
}
function YD(l) {
  let t = /* @__PURE__ */ Object.create(null), e = /* @__PURE__ */ Object.create(null);
  for (let { label: s } of l) {
    t[s[0]] = !0;
    for (let a = 1; a < s.length; a++)
      e[s[a]] = !0;
  }
  let i = Tb(t) + Tb(e) + "*$";
  return [new RegExp("^" + i), new RegExp(i)];
}
function GD(l) {
  let t = l.map((s) => typeof s == "string" ? { label: s } : s), [e, i] = t.every((s) => /^\w+$/.test(s.label)) ? [/\w*$/, /\w+$/] : YD(t);
  return (s) => {
    let a = s.matchBefore(i);
    return a || s.explicit ? { from: a ? a.from : s.pos, options: t, validFor: e } : null;
  };
}
class Eb {
  constructor(t, e, i, s) {
    this.completion = t, this.source = e, this.match = i, this.score = s;
  }
}
function Rl(l) {
  return l.selection.main.from;
}
function Nx(l, t) {
  var e;
  let { source: i } = l, s = t && i[0] != "^", a = i[i.length - 1] != "$";
  return !s && !a ? l : new RegExp(`${s ? "^" : ""}(?:${i})${a ? "$" : ""}`, (e = l.flags) !== null && e !== void 0 ? e : l.ignoreCase ? "i" : "");
}
const Lx = /* @__PURE__ */ Zi.define();
function XD(l, t, e, i) {
  let { main: s } = l.selection, a = e - s.from, u = i - s.from;
  return {
    ...l.changeByRange((c) => {
      if (c != s && e != i && l.sliceDoc(c.from + a, c.from + u) != l.sliceDoc(e, i))
        return { range: c };
      let h = l.toText(t);
      return {
        changes: { from: c.from + a, to: i == s.from ? c.to : c.from + u, insert: h },
        range: G.cursor(c.from + a + h.length)
      };
    }),
    scrollIntoView: !0,
    userEvent: "input.complete"
  };
}
const Db = /* @__PURE__ */ new WeakMap();
function WD(l) {
  if (!Array.isArray(l))
    return l;
  let t = Db.get(l);
  return t || Db.set(l, t = GD(l)), t;
}
const Zu = /* @__PURE__ */ vt.define(), ba = /* @__PURE__ */ vt.define();
class KD {
  constructor(t) {
    this.pattern = t, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
    for (let e = 0; e < t.length; ) {
      let i = qe(t, e), s = qi(i);
      this.chars.push(i);
      let a = t.slice(e, e + s), u = a.toUpperCase();
      this.folded.push(qe(u == a ? a.toLowerCase() : u, 0)), e += s;
    }
    this.astral = t.length != this.chars.length;
  }
  ret(t, e) {
    return this.score = t, this.matched = e, this;
  }
  // Matches a given word (completion) against the pattern (input).
  // Will return a boolean indicating whether there was a match and,
  // on success, set `this.score` to the score, `this.matched` to an
  // array of `from, to` pairs indicating the matched parts of `word`.
  //
  // The score is a number that is more negative the worse the match
  // is. See `Penalty` above.
  match(t) {
    if (this.pattern.length == 0)
      return this.ret(-100, []);
    if (t.length < this.pattern.length)
      return null;
    let { chars: e, folded: i, any: s, precise: a, byWord: u } = this;
    if (e.length == 1) {
      let U = qe(t, 0), V = qi(U), Z = V == t.length ? 0 : -100;
      if (U != e[0]) if (U == i[0])
        Z += -200;
      else
        return null;
      return this.ret(Z, [0, V]);
    }
    let c = t.indexOf(this.pattern);
    if (c == 0)
      return this.ret(t.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
    let h = e.length, d = 0;
    if (c < 0) {
      for (let U = 0, V = Math.min(t.length, 200); U < V && d < h; ) {
        let Z = qe(t, U);
        (Z == e[d] || Z == i[d]) && (s[d++] = U), U += qi(Z);
      }
      if (d < h)
        return null;
    }
    let p = 0, y = 0, b = !1, S = 0, w = -1, A = -1, k = /[a-z]/.test(t), O = !0;
    for (let U = 0, V = Math.min(t.length, 200), Z = 0; U < V && y < h; ) {
      let T = qe(t, U);
      c < 0 && (p < h && T == e[p] && (a[p++] = U), S < h && (T == e[S] || T == i[S] ? (S == 0 && (w = U), A = U + 1, S++) : S = 0));
      let H, R = T < 255 ? T >= 48 && T <= 57 || T >= 97 && T <= 122 ? 2 : T >= 65 && T <= 90 ? 1 : 0 : (H = ym(T)) != H.toLowerCase() ? 1 : H != H.toUpperCase() ? 2 : 0;
      (!U || R == 1 && k || Z == 0 && R != 0) && (e[y] == T || i[y] == T && (b = !0) ? u[y++] = U : u.length && (O = !1)), Z = R, U += qi(T);
    }
    return y == h && u[0] == 0 && O ? this.result(-100 + (b ? -200 : 0), u, t) : S == h && w == 0 ? this.ret(-200 - t.length + (A == t.length ? 0 : -100), [0, A]) : c > -1 ? this.ret(-700 - t.length, [c, c + this.pattern.length]) : S == h ? this.ret(-900 - t.length, [w, A]) : y == h ? this.result(-100 + (b ? -200 : 0) + -700 + (O ? 0 : -1100), u, t) : e.length == 2 ? null : this.result((s[0] ? -700 : 0) + -200 + -1100, s, t);
  }
  result(t, e, i) {
    let s = [], a = 0;
    for (let u of e) {
      let c = u + (this.astral ? qi(qe(i, u)) : 1);
      a && s[a - 1] == u ? s[a - 1] = c : (s[a++] = u, s[a++] = c);
    }
    return this.ret(t - i.length, s);
  }
}
class QD {
  constructor(t) {
    this.pattern = t, this.matched = [], this.score = 0, this.folded = t.toLowerCase();
  }
  match(t) {
    if (t.length < this.pattern.length)
      return null;
    let e = t.slice(0, this.pattern.length), i = e == this.pattern ? 0 : e.toLowerCase() == this.folded ? -200 : null;
    return i == null ? null : (this.matched = [0, e.length], this.score = i + (t.length == this.pattern.length ? 0 : -100), this);
  }
}
const me = /* @__PURE__ */ nt.define({
  combine(l) {
    return Ii(l, {
      activateOnTyping: !0,
      activateOnCompletion: () => !1,
      activateOnTypingDelay: 100,
      selectOnOpen: !0,
      override: null,
      closeOnBlur: !0,
      maxRenderedOptions: 100,
      defaultKeymap: !0,
      tooltipClass: () => "",
      optionClass: () => "",
      aboveCursor: !1,
      icons: !0,
      addToOptions: [],
      positionInfo: ZD,
      filterStrict: !1,
      compareCompletions: (t, e) => (t.sortText || t.label).localeCompare(e.sortText || e.label),
      interactionDelay: 75,
      updateSyncTime: 100
    }, {
      defaultKeymap: (t, e) => t && e,
      closeOnBlur: (t, e) => t && e,
      icons: (t, e) => t && e,
      tooltipClass: (t, e) => (i) => Ob(t(i), e(i)),
      optionClass: (t, e) => (i) => Ob(t(i), e(i)),
      addToOptions: (t, e) => t.concat(e),
      filterStrict: (t, e) => t || e
    });
  }
});
function Ob(l, t) {
  return l ? t ? l + " " + t : l : t;
}
function ZD(l, t, e, i, s, a) {
  let u = l.textDirection == Yt.RTL, c = u, h = !1, d = "top", p, y, b = t.left - s.left, S = s.right - t.right, w = i.right - i.left, A = i.bottom - i.top;
  if (c && b < Math.min(w, S) ? c = !1 : !c && S < Math.min(w, b) && (c = !0), w <= (c ? b : S))
    p = Math.max(s.top, Math.min(e.top, s.bottom - A)) - t.top, y = Math.min(400, c ? b : S);
  else {
    h = !0, y = Math.min(
      400,
      (u ? t.right : s.right - t.left) - 30
      /* Info.Margin */
    );
    let U = s.bottom - t.bottom;
    U >= A || U > t.top ? p = e.bottom - t.top : (d = "bottom", p = t.bottom - e.top);
  }
  let k = (t.bottom - t.top) / a.offsetHeight, O = (t.right - t.left) / a.offsetWidth;
  return {
    style: `${d}: ${p / k}px; max-width: ${y / O}px`,
    class: "cm-completionInfo-" + (h ? u ? "left-narrow" : "right-narrow" : c ? "left" : "right")
  };
}
const Zm = /* @__PURE__ */ vt.define();
function ID(l) {
  let t = l.addToOptions.slice();
  return l.icons && t.push({
    render(e) {
      let i = document.createElement("div");
      return i.classList.add("cm-completionIcon"), e.type && i.classList.add(...e.type.split(/\s+/g).map((s) => "cm-completionIcon-" + s)), i.setAttribute("aria-hidden", "true"), i;
    },
    position: 20
  }), t.push({
    render(e, i, s, a) {
      let u = document.createElement("span");
      u.className = "cm-completionLabel";
      let c = e.displayLabel || e.label, h = 0;
      for (let d = 0; d < a.length; ) {
        let p = a[d++], y = a[d++];
        p > h && u.appendChild(document.createTextNode(c.slice(h, p)));
        let b = u.appendChild(document.createElement("span"));
        b.appendChild(document.createTextNode(c.slice(p, y))), b.className = "cm-completionMatchedText", h = y;
      }
      return h < c.length && u.appendChild(document.createTextNode(c.slice(h))), u;
    },
    position: 50
  }, {
    render(e) {
      if (!e.detail)
        return null;
      let i = document.createElement("span");
      return i.className = "cm-completionDetail", i.textContent = e.detail, i;
    },
    position: 80
  }), t.sort((e, i) => e.position - i.position).map((e) => e.render);
}
function hd(l, t, e) {
  if (l <= e)
    return { from: 0, to: l };
  if (t < 0 && (t = 0), t <= l >> 1) {
    let s = Math.floor(t / e);
    return { from: s * e, to: (s + 1) * e };
  }
  let i = Math.floor((l - t) / e);
  return { from: l - (i + 1) * e, to: l - i * e };
}
class PD {
  constructor(t, e, i) {
    this.view = t, this.stateField = e, this.applyCompletion = i, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
      read: () => this.measureInfo(),
      write: (h) => this.placeInfo(h),
      key: this
    }, this.space = null, this.currentClass = "";
    let s = t.state.field(e), { options: a, selected: u } = s.open, c = t.state.facet(me);
    this.optionContent = ID(c), this.optionClass = c.optionClass, this.tooltipClass = c.tooltipClass, this.range = hd(a.length, u, c.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(t.state), this.dom.addEventListener("mousedown", (h) => {
      let { options: d } = t.state.field(e).open;
      for (let p = h.target, y; p && p != this.dom; p = p.parentNode)
        if (p.nodeName == "LI" && (y = /-(\d+)$/.exec(p.id)) && +y[1] < d.length) {
          this.applyCompletion(t, d[+y[1]]), h.preventDefault();
          return;
        }
      if (h.target == this.list) {
        let p = this.list.classList.contains("cm-completionListIncompleteTop") && h.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && h.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
        p != null && (t.dispatch({ effects: Zm.of(p) }), h.preventDefault());
      }
    }), this.dom.addEventListener("focusout", (h) => {
      let d = t.state.field(this.stateField, !1);
      d && d.tooltip && t.state.facet(me).closeOnBlur && h.relatedTarget != t.contentDOM && t.dispatch({ effects: ba.of(null) });
    }), this.showOptions(a, s.id);
  }
  mount() {
    this.updateSel();
  }
  showOptions(t, e) {
    this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(t, e, this.range)), this.list.addEventListener("scroll", () => {
      this.info && this.view.requestMeasure(this.placeInfoReq);
    });
  }
  update(t) {
    var e;
    let i = t.state.field(this.stateField), s = t.startState.field(this.stateField);
    if (this.updateTooltipClass(t.state), i != s) {
      let { options: a, selected: u, disabled: c } = i.open;
      (!s.open || s.open.options != a) && (this.range = hd(a.length, u, t.state.facet(me).maxRenderedOptions), this.showOptions(a, i.id)), this.updateSel(), c != ((e = s.open) === null || e === void 0 ? void 0 : e.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!c);
    }
  }
  updateTooltipClass(t) {
    let e = this.tooltipClass(t);
    if (e != this.currentClass) {
      for (let i of this.currentClass.split(" "))
        i && this.dom.classList.remove(i);
      for (let i of e.split(" "))
        i && this.dom.classList.add(i);
      this.currentClass = e;
    }
  }
  positioned(t) {
    this.space = t, this.info && this.view.requestMeasure(this.placeInfoReq);
  }
  updateSel() {
    let t = this.view.state.field(this.stateField), e = t.open;
    (e.selected > -1 && e.selected < this.range.from || e.selected >= this.range.to) && (this.range = hd(e.options.length, e.selected, this.view.state.facet(me).maxRenderedOptions), this.showOptions(e.options, t.id));
    let i = this.updateSelectedOption(e.selected);
    if (i) {
      this.destroyInfo();
      let { completion: s } = e.options[e.selected], { info: a } = s;
      if (!a)
        return;
      let u = typeof a == "string" ? document.createTextNode(a) : a(s);
      if (!u)
        return;
      "then" in u ? u.then((c) => {
        c && this.view.state.field(this.stateField, !1) == t && this.addInfoPane(c, s);
      }).catch((c) => Ge(this.view.state, c, "completion info")) : (this.addInfoPane(u, s), i.setAttribute("aria-describedby", this.info.id));
    }
  }
  addInfoPane(t, e) {
    this.destroyInfo();
    let i = this.info = document.createElement("div");
    if (i.className = "cm-tooltip cm-completionInfo", i.id = "cm-completionInfo-" + Math.floor(Math.random() * 65535).toString(16), t.nodeType != null)
      i.appendChild(t), this.infoDestroy = null;
    else {
      let { dom: s, destroy: a } = t;
      i.appendChild(s), this.infoDestroy = a || null;
    }
    this.dom.appendChild(i), this.view.requestMeasure(this.placeInfoReq);
  }
  updateSelectedOption(t) {
    let e = null;
    for (let i = this.list.firstChild, s = this.range.from; i; i = i.nextSibling, s++)
      i.nodeName != "LI" || !i.id ? s-- : s == t ? i.hasAttribute("aria-selected") || (i.setAttribute("aria-selected", "true"), e = i) : i.hasAttribute("aria-selected") && (i.removeAttribute("aria-selected"), i.removeAttribute("aria-describedby"));
    return e && $D(this.list, e), e;
  }
  measureInfo() {
    let t = this.dom.querySelector("[aria-selected]");
    if (!t || !this.info)
      return null;
    let e = this.dom.getBoundingClientRect(), i = this.info.getBoundingClientRect(), s = t.getBoundingClientRect(), a = this.space;
    if (!a) {
      let u = this.dom.ownerDocument.documentElement;
      a = { left: 0, top: 0, right: u.clientWidth, bottom: u.clientHeight };
    }
    return s.top > Math.min(a.bottom, e.bottom) - 10 || s.bottom < Math.max(a.top, e.top) + 10 ? null : this.view.state.facet(me).positionInfo(this.view, e, s, i, a, this.dom);
  }
  placeInfo(t) {
    this.info && (t ? (t.style && (this.info.style.cssText = t.style), this.info.className = "cm-tooltip cm-completionInfo " + (t.class || "")) : this.info.style.cssText = "top: -1e6px");
  }
  createListBox(t, e, i) {
    const s = document.createElement("ul");
    s.id = e, s.setAttribute("role", "listbox"), s.setAttribute("aria-expanded", "true"), s.setAttribute("aria-label", this.view.state.phrase("Completions")), s.addEventListener("mousedown", (u) => {
      u.target == s && u.preventDefault();
    });
    let a = null;
    for (let u = i.from; u < i.to; u++) {
      let { completion: c, match: h } = t[u], { section: d } = c;
      if (d) {
        let b = typeof d == "string" ? d : d.name;
        if (b != a && (u > i.from || i.from == 0))
          if (a = b, typeof d != "string" && d.header)
            s.appendChild(d.header(d));
          else {
            let S = s.appendChild(document.createElement("completion-section"));
            S.textContent = b;
          }
      }
      const p = s.appendChild(document.createElement("li"));
      p.id = e + "-" + u, p.setAttribute("role", "option");
      let y = this.optionClass(c);
      y && (p.className = y);
      for (let b of this.optionContent) {
        let S = b(c, this.view.state, this.view, h);
        S && p.appendChild(S);
      }
    }
    return i.from && s.classList.add("cm-completionListIncompleteTop"), i.to < t.length && s.classList.add("cm-completionListIncompleteBottom"), s;
  }
  destroyInfo() {
    this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null);
  }
  destroy() {
    this.destroyInfo();
  }
}
function FD(l, t) {
  return (e) => new PD(e, l, t);
}
function $D(l, t) {
  let e = l.getBoundingClientRect(), i = t.getBoundingClientRect(), s = e.height / l.offsetHeight;
  i.top < e.top ? l.scrollTop -= (e.top - i.top) / s : i.bottom > e.bottom && (l.scrollTop += (i.bottom - e.bottom) / s);
}
function Rb(l) {
  return (l.boost || 0) * 100 + (l.apply ? 10 : 0) + (l.info ? 5 : 0) + (l.type ? 1 : 0);
}
function JD(l, t) {
  let e = [], i = null, s = null, a = (p) => {
    e.push(p);
    let { section: y } = p.completion;
    if (y) {
      i || (i = []);
      let b = typeof y == "string" ? y : y.name;
      i.some((S) => S.name == b) || i.push(typeof y == "string" ? { name: b } : y);
    }
  }, u = t.facet(me);
  for (let p of l)
    if (p.hasResult()) {
      let y = p.result.getMatch;
      if (p.result.filter === !1)
        for (let b of p.result.options)
          a(new Eb(b, p.source, y ? y(b) : [], 1e9 - e.length));
      else {
        let b = t.sliceDoc(p.from, p.to), S, w = u.filterStrict ? new QD(b) : new KD(b);
        for (let A of p.result.options)
          if (S = w.match(A.label)) {
            let k = A.displayLabel ? y ? y(A, S.matched) : [] : S.matched, O = S.score + (A.boost || 0);
            if (a(new Eb(A, p.source, k, O)), typeof A.section == "object" && A.section.rank === "dynamic") {
              let { name: U } = A.section;
              s || (s = /* @__PURE__ */ Object.create(null)), s[U] = Math.max(O, s[U] || -1e9);
            }
          }
      }
    }
  if (i) {
    let p = /* @__PURE__ */ Object.create(null), y = 0, b = (S, w) => (S.rank === "dynamic" && w.rank === "dynamic" ? s[w.name] - s[S.name] : 0) || (typeof S.rank == "number" ? S.rank : 1e9) - (typeof w.rank == "number" ? w.rank : 1e9) || (S.name < w.name ? -1 : 1);
    for (let S of i.sort(b))
      y -= 1e5, p[S.name] = y;
    for (let S of e) {
      let { section: w } = S.completion;
      w && (S.score += p[typeof w == "string" ? w : w.name]);
    }
  }
  let c = [], h = null, d = u.compareCompletions;
  for (let p of e.sort((y, b) => b.score - y.score || d(y.completion, b.completion))) {
    let y = p.completion;
    !h || h.label != y.label || h.detail != y.detail || h.type != null && y.type != null && h.type != y.type || h.apply != y.apply || h.boost != y.boost ? c.push(p) : Rb(p.completion) > Rb(h) && (c[c.length - 1] = p), h = p.completion;
  }
  return c;
}
class Ms {
  constructor(t, e, i, s, a, u) {
    this.options = t, this.attrs = e, this.tooltip = i, this.timestamp = s, this.selected = a, this.disabled = u;
  }
  setSelected(t, e) {
    return t == this.selected || t >= this.options.length ? this : new Ms(this.options, Bb(e, t), this.tooltip, this.timestamp, t, this.disabled);
  }
  static build(t, e, i, s, a, u) {
    if (s && !u && t.some((d) => d.isPending))
      return s.setDisabled();
    let c = JD(t, e);
    if (!c.length)
      return s && t.some((d) => d.isPending) ? s.setDisabled() : null;
    let h = e.facet(me).selectOnOpen ? 0 : -1;
    if (s && s.selected != h && s.selected != -1) {
      let d = s.options[s.selected].completion;
      for (let p = 0; p < c.length; p++)
        if (c[p].completion == d) {
          h = p;
          break;
        }
    }
    return new Ms(c, Bb(i, h), {
      pos: t.reduce((d, p) => p.hasResult() ? Math.min(d, p.from) : d, 1e8),
      create: sO,
      above: a.aboveCursor
    }, s ? s.timestamp : Date.now(), h, !1);
  }
  map(t) {
    return new Ms(this.options, this.attrs, { ...this.tooltip, pos: t.mapPos(this.tooltip.pos) }, this.timestamp, this.selected, this.disabled);
  }
  setDisabled() {
    return new Ms(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0);
  }
}
class Iu {
  constructor(t, e, i) {
    this.active = t, this.id = e, this.open = i;
  }
  static start() {
    return new Iu(nO, "cm-ac-" + Math.floor(Math.random() * 2e6).toString(36), null);
  }
  update(t) {
    let { state: e } = t, i = e.facet(me), a = (i.override || e.languageDataAt("autocomplete", Rl(e)).map(WD)).map((h) => (this.active.find((p) => p.source == h) || new yi(
      h,
      this.active.some(
        (p) => p.state != 0
        /* State.Inactive */
      ) ? 1 : 0
      /* State.Inactive */
    )).update(t, i));
    a.length == this.active.length && a.every((h, d) => h == this.active[d]) && (a = this.active);
    let u = this.open, c = t.effects.some((h) => h.is(Im));
    u && t.docChanged && (u = u.map(t.changes)), t.selection || a.some((h) => h.hasResult() && t.changes.touchesRange(h.from, h.to)) || !tO(a, this.active) || c ? u = Ms.build(a, e, this.id, u, i, c) : u && u.disabled && !a.some((h) => h.isPending) && (u = null), !u && a.every((h) => !h.isPending) && a.some((h) => h.hasResult()) && (a = a.map((h) => h.hasResult() ? new yi(
      h.source,
      0
      /* State.Inactive */
    ) : h));
    for (let h of t.effects)
      h.is(Zm) && (u = u && u.setSelected(h.value, this.id));
    return a == this.active && u == this.open ? this : new Iu(a, this.id, u);
  }
  get tooltip() {
    return this.open ? this.open.tooltip : null;
  }
  get attrs() {
    return this.open ? this.open.attrs : this.active.length ? eO : iO;
  }
}
function tO(l, t) {
  if (l == t)
    return !0;
  for (let e = 0, i = 0; ; ) {
    for (; e < l.length && !l[e].hasResult(); )
      e++;
    for (; i < t.length && !t[i].hasResult(); )
      i++;
    let s = e == l.length, a = i == t.length;
    if (s || a)
      return s == a;
    if (l[e++].result != t[i++].result)
      return !1;
  }
}
const eO = {
  "aria-autocomplete": "list"
}, iO = {};
function Bb(l, t) {
  let e = {
    "aria-autocomplete": "list",
    "aria-haspopup": "listbox",
    "aria-controls": l
  };
  return t > -1 && (e["aria-activedescendant"] = l + "-" + t), e;
}
const nO = [];
function zx(l, t) {
  if (l.isUserEvent("input.complete")) {
    let i = l.annotation(Lx);
    if (i && t.activateOnCompletion(i))
      return 12;
  }
  let e = l.isUserEvent("input.type");
  return e && t.activateOnTyping ? 5 : e ? 1 : l.isUserEvent("delete.backward") ? 2 : l.selection ? 8 : l.docChanged ? 16 : 0;
}
class yi {
  constructor(t, e, i = !1) {
    this.source = t, this.state = e, this.explicit = i;
  }
  hasResult() {
    return !1;
  }
  get isPending() {
    return this.state == 1;
  }
  update(t, e) {
    let i = zx(t, e), s = this;
    (i & 8 || i & 16 && this.touches(t)) && (s = new yi(
      s.source,
      0
      /* State.Inactive */
    )), i & 4 && s.state == 0 && (s = new yi(
      this.source,
      1
      /* State.Pending */
    )), s = s.updateFor(t, i);
    for (let a of t.effects)
      if (a.is(Zu))
        s = new yi(s.source, 1, a.value);
      else if (a.is(ba))
        s = new yi(
          s.source,
          0
          /* State.Inactive */
        );
      else if (a.is(Im))
        for (let u of a.value)
          u.source == s.source && (s = u);
    return s;
  }
  updateFor(t, e) {
    return this.map(t.changes);
  }
  map(t) {
    return this;
  }
  touches(t) {
    return t.changes.touchesRange(Rl(t.state));
  }
}
class Bs extends yi {
  constructor(t, e, i, s, a, u) {
    super(t, 3, e), this.limit = i, this.result = s, this.from = a, this.to = u;
  }
  hasResult() {
    return !0;
  }
  updateFor(t, e) {
    var i;
    if (!(e & 3))
      return this.map(t.changes);
    let s = this.result;
    s.map && !t.changes.empty && (s = s.map(s, t.changes));
    let a = t.changes.mapPos(this.from), u = t.changes.mapPos(this.to, 1), c = Rl(t.state);
    if (c > u || !s || e & 2 && (Rl(t.startState) == this.from || c < this.limit))
      return new yi(
        this.source,
        e & 4 ? 1 : 0
        /* State.Inactive */
      );
    let h = t.changes.mapPos(this.limit);
    return lO(s.validFor, t.state, a, u) ? new Bs(this.source, this.explicit, h, s, a, u) : s.update && (s = s.update(s, a, u, new Bx(t.state, c, !1))) ? new Bs(this.source, this.explicit, h, s, s.from, (i = s.to) !== null && i !== void 0 ? i : Rl(t.state)) : new yi(this.source, 1, this.explicit);
  }
  map(t) {
    return t.empty ? this : (this.result.map ? this.result.map(this.result, t) : this.result) ? new Bs(this.source, this.explicit, t.mapPos(this.limit), this.result, t.mapPos(this.from), t.mapPos(this.to, 1)) : new yi(
      this.source,
      0
      /* State.Inactive */
    );
  }
  touches(t) {
    return t.changes.touchesRange(this.from, this.to);
  }
}
function lO(l, t, e, i) {
  if (!l)
    return !1;
  let s = t.sliceDoc(e, i);
  return typeof l == "function" ? l(s, e, i, t) : Nx(l, !0).test(s);
}
const Im = /* @__PURE__ */ vt.define({
  map(l, t) {
    return l.map((e) => e.map(t));
  }
}), je = /* @__PURE__ */ De.define({
  create() {
    return Iu.start();
  },
  update(l, t) {
    return l.update(t);
  },
  provide: (l) => [
    Lm.from(l, (t) => t.tooltip),
    tt.contentAttributes.from(l, (t) => t.attrs)
  ]
});
function Pm(l, t) {
  const e = t.completion.apply || t.completion.label;
  let i = l.state.field(je).active.find((s) => s.source == t.source);
  return i instanceof Bs ? (typeof e == "string" ? l.dispatch({
    ...XD(l.state, e, i.from, i.to),
    annotations: Lx.of(t.completion)
  }) : e(l, t.completion, i.from, i.to), !0) : !1;
}
const sO = /* @__PURE__ */ FD(je, Pm);
function mu(l, t = "option") {
  return (e) => {
    let i = e.state.field(je, !1);
    if (!i || !i.open || i.open.disabled || Date.now() - i.open.timestamp < e.state.facet(me).interactionDelay)
      return !1;
    let s = 1, a;
    t == "page" && (a = vS(e, i.open.tooltip)) && (s = Math.max(2, Math.floor(a.dom.offsetHeight / a.dom.querySelector("li").offsetHeight) - 1));
    let { length: u } = i.open.options, c = i.open.selected > -1 ? i.open.selected + s * (l ? 1 : -1) : l ? 0 : u - 1;
    return c < 0 ? c = t == "page" ? 0 : u - 1 : c >= u && (c = t == "page" ? u - 1 : 0), e.dispatch({ effects: Zm.of(c) }), !0;
  };
}
const Hx = (l) => {
  let t = l.state.field(je, !1);
  return l.state.readOnly || !t || !t.open || t.open.selected < 0 || t.open.disabled || Date.now() - t.open.timestamp < l.state.facet(me).interactionDelay ? !1 : Pm(l, t.open.options[t.open.selected]);
}, dd = (l) => l.state.field(je, !1) ? (l.dispatch({ effects: Zu.of(!0) }), !0) : !1, rO = (l) => {
  let t = l.state.field(je, !1);
  return !t || !t.active.some(
    (e) => e.state != 0
    /* State.Inactive */
  ) ? !1 : (l.dispatch({ effects: ba.of(null) }), !0);
};
class aO {
  constructor(t, e) {
    this.active = t, this.context = e, this.time = Date.now(), this.updates = [], this.done = void 0;
  }
}
const oO = 50, uO = 1e3, cO = /* @__PURE__ */ Pt.fromClass(class {
  constructor(l) {
    this.view = l, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
    for (let t of l.state.field(je).active)
      t.isPending && this.startQuery(t);
  }
  update(l) {
    let t = l.state.field(je), e = l.state.facet(me);
    if (!l.selectionSet && !l.docChanged && l.startState.field(je) == t)
      return;
    let i = l.transactions.some((a) => {
      let u = zx(a, e);
      return u & 8 || (a.selection || a.docChanged) && !(u & 3);
    });
    for (let a = 0; a < this.running.length; a++) {
      let u = this.running[a];
      if (i || u.context.abortOnDocChange && l.docChanged || u.updates.length + l.transactions.length > oO && Date.now() - u.time > uO) {
        for (let c of u.context.abortListeners)
          try {
            c();
          } catch (h) {
            Ge(this.view.state, h);
          }
        u.context.abortListeners = null, this.running.splice(a--, 1);
      } else
        u.updates.push(...l.transactions);
    }
    this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), l.transactions.some((a) => a.effects.some((u) => u.is(Zu))) && (this.pendingStart = !0);
    let s = this.pendingStart ? 50 : e.activateOnTypingDelay;
    if (this.debounceUpdate = t.active.some((a) => a.isPending && !this.running.some((u) => u.active.source == a.source)) ? setTimeout(() => this.startUpdate(), s) : -1, this.composing != 0)
      for (let a of l.transactions)
        a.isUserEvent("input.type") ? this.composing = 2 : this.composing == 2 && a.selection && (this.composing = 3);
  }
  startUpdate() {
    this.debounceUpdate = -1, this.pendingStart = !1;
    let { state: l } = this.view, t = l.field(je);
    for (let e of t.active)
      e.isPending && !this.running.some((i) => i.active.source == e.source) && this.startQuery(e);
    this.running.length && t.open && t.open.disabled && (this.debounceAccept = setTimeout(() => this.accept(), this.view.state.facet(me).updateSyncTime));
  }
  startQuery(l) {
    let { state: t } = this.view, e = Rl(t), i = new Bx(t, e, l.explicit, this.view), s = new aO(l, i);
    this.running.push(s), Promise.resolve(l.source(i)).then((a) => {
      s.context.aborted || (s.done = a || null, this.scheduleAccept());
    }, (a) => {
      this.view.dispatch({ effects: ba.of(null) }), Ge(this.view.state, a);
    });
  }
  scheduleAccept() {
    this.running.every((l) => l.done !== void 0) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout(() => this.accept(), this.view.state.facet(me).updateSyncTime));
  }
  // For each finished query in this.running, try to create a result
  // or, if appropriate, restart the query.
  accept() {
    var l;
    this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
    let t = [], e = this.view.state.facet(me), i = this.view.state.field(je);
    for (let s = 0; s < this.running.length; s++) {
      let a = this.running[s];
      if (a.done === void 0)
        continue;
      if (this.running.splice(s--, 1), a.done) {
        let c = Rl(a.updates.length ? a.updates[0].startState : this.view.state), h = Math.min(c, a.done.from + (a.active.explicit ? 0 : 1)), d = new Bs(a.active.source, a.active.explicit, h, a.done, a.done.from, (l = a.done.to) !== null && l !== void 0 ? l : c);
        for (let p of a.updates)
          d = d.update(p, e);
        if (d.hasResult()) {
          t.push(d);
          continue;
        }
      }
      let u = i.active.find((c) => c.source == a.active.source);
      if (u && u.isPending)
        if (a.done == null) {
          let c = new yi(
            a.active.source,
            0
            /* State.Inactive */
          );
          for (let h of a.updates)
            c = c.update(h, e);
          c.isPending || t.push(c);
        } else
          this.startQuery(u);
    }
    (t.length || i.open && i.open.disabled) && this.view.dispatch({ effects: Im.of(t) });
  }
}, {
  eventHandlers: {
    blur(l) {
      let t = this.view.state.field(je, !1);
      if (t && t.tooltip && this.view.state.facet(me).closeOnBlur) {
        let e = t.open && vS(this.view, t.open.tooltip);
        (!e || !e.dom.contains(l.relatedTarget)) && setTimeout(() => this.view.dispatch({ effects: ba.of(null) }), 10);
      }
    },
    compositionstart() {
      this.composing = 1;
    },
    compositionend() {
      this.composing == 3 && setTimeout(() => this.view.dispatch({ effects: Zu.of(!1) }), 20), this.composing = 0;
    }
  }
}), fO = typeof navigator == "object" && /* @__PURE__ */ /Win/.test(navigator.platform), hO = /* @__PURE__ */ il.highest(/* @__PURE__ */ tt.domEventHandlers({
  keydown(l, t) {
    let e = t.state.field(je, !1);
    if (!e || !e.open || e.open.disabled || e.open.selected < 0 || l.key.length > 1 || l.ctrlKey && !(fO && l.altKey) || l.metaKey)
      return !1;
    let i = e.open.options[e.open.selected], s = e.active.find((u) => u.source == i.source), a = i.completion.commitCharacters || s.result.commitCharacters;
    return a && a.indexOf(l.key) > -1 && Pm(t, i), !1;
  }
})), dO = /* @__PURE__ */ tt.baseTheme({
  ".cm-tooltip.cm-tooltip-autocomplete": {
    "& > ul": {
      fontFamily: "monospace",
      whiteSpace: "nowrap",
      overflow: "hidden auto",
      maxWidth_fallback: "700px",
      maxWidth: "min(700px, 95vw)",
      minWidth: "250px",
      maxHeight: "10em",
      height: "100%",
      listStyle: "none",
      margin: 0,
      padding: 0,
      "& > li, & > completion-section": {
        padding: "1px 3px",
        lineHeight: 1.2
      },
      "& > li": {
        overflowX: "hidden",
        textOverflow: "ellipsis",
        cursor: "pointer"
      },
      "& > completion-section": {
        display: "list-item",
        borderBottom: "1px solid silver",
        paddingLeft: "0.5em",
        opacity: 0.7
      }
    }
  },
  "&light .cm-tooltip-autocomplete ul li[aria-selected]": {
    background: "#17c",
    color: "white"
  },
  "&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
    background: "#777"
  },
  "&dark .cm-tooltip-autocomplete ul li[aria-selected]": {
    background: "#347",
    color: "white"
  },
  "&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
    background: "#444"
  },
  ".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after": {
    content: '"···"',
    opacity: 0.5,
    display: "block",
    textAlign: "center"
  },
  ".cm-tooltip.cm-completionInfo": {
    position: "absolute",
    padding: "3px 9px",
    width: "max-content",
    maxWidth: "400px",
    boxSizing: "border-box",
    whiteSpace: "pre-line"
  },
  ".cm-completionInfo.cm-completionInfo-left": { right: "100%" },
  ".cm-completionInfo.cm-completionInfo-right": { left: "100%" },
  ".cm-completionInfo.cm-completionInfo-left-narrow": { right: "30px" },
  ".cm-completionInfo.cm-completionInfo-right-narrow": { left: "30px" },
  "&light .cm-snippetField": { backgroundColor: "#00000022" },
  "&dark .cm-snippetField": { backgroundColor: "#ffffff22" },
  ".cm-snippetFieldPosition": {
    verticalAlign: "text-top",
    width: 0,
    height: "1.15em",
    display: "inline-block",
    margin: "0 -0.7px -.7em",
    borderLeft: "1.4px dotted #888"
  },
  ".cm-completionMatchedText": {
    textDecoration: "underline"
  },
  ".cm-completionDetail": {
    marginLeft: "0.5em",
    fontStyle: "italic"
  },
  ".cm-completionIcon": {
    fontSize: "90%",
    width: ".8em",
    display: "inline-block",
    textAlign: "center",
    paddingRight: ".6em",
    opacity: "0.6",
    boxSizing: "content-box"
  },
  ".cm-completionIcon-function, .cm-completionIcon-method": {
    "&:after": { content: "'ƒ'" }
  },
  ".cm-completionIcon-class": {
    "&:after": { content: "'○'" }
  },
  ".cm-completionIcon-interface": {
    "&:after": { content: "'◌'" }
  },
  ".cm-completionIcon-variable": {
    "&:after": { content: "'𝑥'" }
  },
  ".cm-completionIcon-constant": {
    "&:after": { content: "'𝐶'" }
  },
  ".cm-completionIcon-type": {
    "&:after": { content: "'𝑡'" }
  },
  ".cm-completionIcon-enum": {
    "&:after": { content: "'∪'" }
  },
  ".cm-completionIcon-property": {
    "&:after": { content: "'□'" }
  },
  ".cm-completionIcon-keyword": {
    "&:after": { content: "'🔑︎'" }
    // Disable emoji rendering
  },
  ".cm-completionIcon-namespace": {
    "&:after": { content: "'▢'" }
  },
  ".cm-completionIcon-text": {
    "&:after": { content: "'abc'", fontSize: "50%", verticalAlign: "middle" }
  }
}), va = {
  brackets: ["(", "[", "{", "'", '"'],
  before: ")]}:;>",
  stringPrefixes: []
}, El = /* @__PURE__ */ vt.define({
  map(l, t) {
    let e = t.mapPos(l, -1, Ne.TrackAfter);
    return e ?? void 0;
  }
}), Fm = /* @__PURE__ */ new class extends In {
}();
Fm.startSide = 1;
Fm.endSide = -1;
const _x = /* @__PURE__ */ De.define({
  create() {
    return Mt.empty;
  },
  update(l, t) {
    if (l = l.map(t.changes), t.selection) {
      let e = t.state.doc.lineAt(t.selection.main.head);
      l = l.update({ filter: (i) => i >= e.from && i <= e.to });
    }
    for (let e of t.effects)
      e.is(El) && (l = l.update({ add: [Fm.range(e.value, e.value + 1)] }));
    return l;
  }
});
function mO() {
  return [gO, _x];
}
const md = "()[]{}<>«»»«［］｛｝";
function Ux(l) {
  for (let t = 0; t < md.length; t += 2)
    if (md.charCodeAt(t) == l)
      return md.charAt(t + 1);
  return ym(l < 128 ? l : l + 1);
}
function Vx(l, t) {
  return l.languageDataAt("closeBrackets", t)[0] || va;
}
const pO = typeof navigator == "object" && /* @__PURE__ */ /Android\b/.test(navigator.userAgent), gO = /* @__PURE__ */ tt.inputHandler.of((l, t, e, i) => {
  if ((pO ? l.composing : l.compositionStarted) || l.state.readOnly)
    return !1;
  let s = l.state.selection.main;
  if (i.length > 2 || i.length == 2 && qi(qe(i, 0)) == 1 || t != s.from || e != s.to)
    return !1;
  let a = vO(l.state, i);
  return a ? (l.dispatch(a), !0) : !1;
}), yO = ({ state: l, dispatch: t }) => {
  if (l.readOnly)
    return !1;
  let i = Vx(l, l.selection.main.head).brackets || va.brackets, s = null, a = l.changeByRange((u) => {
    if (u.empty) {
      let c = SO(l.doc, u.head);
      for (let h of i)
        if (h == c && mc(l.doc, u.head) == Ux(qe(h, 0)))
          return {
            changes: { from: u.head - h.length, to: u.head + h.length },
            range: G.cursor(u.head - h.length)
          };
    }
    return { range: s = u };
  });
  return s || t(l.update(a, { scrollIntoView: !0, userEvent: "delete.backward" })), !s;
}, bO = [
  { key: "Backspace", run: yO }
];
function vO(l, t) {
  let e = Vx(l, l.selection.main.head), i = e.brackets || va.brackets;
  for (let s of i) {
    let a = Ux(qe(s, 0));
    if (t == s)
      return a == s ? AO(l, s, i.indexOf(s + s + s) > -1, e) : xO(l, s, a, e.before || va.before);
    if (t == a && qx(l, l.selection.main.from))
      return wO(l, s, a);
  }
  return null;
}
function qx(l, t) {
  let e = !1;
  return l.field(_x).between(0, l.doc.length, (i) => {
    i == t && (e = !0);
  }), e;
}
function mc(l, t) {
  let e = l.sliceString(t, t + 2);
  return e.slice(0, qi(qe(e, 0)));
}
function SO(l, t) {
  let e = l.sliceString(t - 2, t);
  return qi(qe(e, 0)) == e.length ? e : e.slice(1);
}
function xO(l, t, e, i) {
  let s = null, a = l.changeByRange((u) => {
    if (!u.empty)
      return {
        changes: [{ insert: t, from: u.from }, { insert: e, from: u.to }],
        effects: El.of(u.to + t.length),
        range: G.range(u.anchor + t.length, u.head + t.length)
      };
    let c = mc(l.doc, u.head);
    return !c || /\s/.test(c) || i.indexOf(c) > -1 ? {
      changes: { insert: t + e, from: u.head },
      effects: El.of(u.head + t.length),
      range: G.cursor(u.head + t.length)
    } : { range: s = u };
  });
  return s ? null : l.update(a, {
    scrollIntoView: !0,
    userEvent: "input.type"
  });
}
function wO(l, t, e) {
  let i = null, s = l.changeByRange((a) => a.empty && mc(l.doc, a.head) == e ? {
    changes: { from: a.head, to: a.head + e.length, insert: e },
    range: G.cursor(a.head + e.length)
  } : i = { range: a });
  return i ? null : l.update(s, {
    scrollIntoView: !0,
    userEvent: "input.type"
  });
}
function AO(l, t, e, i) {
  let s = i.stringPrefixes || va.stringPrefixes, a = null, u = l.changeByRange((c) => {
    if (!c.empty)
      return {
        changes: [{ insert: t, from: c.from }, { insert: t, from: c.to }],
        effects: El.of(c.to + t.length),
        range: G.range(c.anchor + t.length, c.head + t.length)
      };
    let h = c.head, d = mc(l.doc, h), p;
    if (d == t) {
      if (Nb(l, h))
        return {
          changes: { insert: t + t, from: h },
          effects: El.of(h + t.length),
          range: G.cursor(h + t.length)
        };
      if (qx(l, h)) {
        let b = e && l.sliceDoc(h, h + t.length * 3) == t + t + t ? t + t + t : t;
        return {
          changes: { from: h, to: h + b.length, insert: b },
          range: G.cursor(h + b.length)
        };
      }
    } else {
      if (e && l.sliceDoc(h - 2 * t.length, h) == t + t && (p = Lb(l, h - 2 * t.length, s)) > -1 && Nb(l, p))
        return {
          changes: { insert: t + t + t + t, from: h },
          effects: El.of(h + t.length),
          range: G.cursor(h + t.length)
        };
      if (l.charCategorizer(h)(d) != Zt.Word && Lb(l, h, s) > -1 && !CO(l, h, t, s))
        return {
          changes: { insert: t + t, from: h },
          effects: El.of(h + t.length),
          range: G.cursor(h + t.length)
        };
    }
    return { range: a = c };
  });
  return a ? null : l.update(u, {
    scrollIntoView: !0,
    userEvent: "input.type"
  });
}
function Nb(l, t) {
  let e = Ee(l).resolveInner(t + 1);
  return e.parent && e.from == t;
}
function CO(l, t, e, i) {
  let s = Ee(l).resolveInner(t, -1), a = i.reduce((u, c) => Math.max(u, c.length), 0);
  for (let u = 0; u < 5; u++) {
    let c = l.sliceDoc(s.from, Math.min(s.to, s.from + e.length + a)), h = c.indexOf(e);
    if (!h || h > -1 && i.indexOf(c.slice(0, h)) > -1) {
      let p = s.firstChild;
      for (; p && p.from == s.from && p.to - p.from > e.length + h; ) {
        if (l.sliceDoc(p.to - e.length, p.to) == e)
          return !1;
        p = p.firstChild;
      }
      return !0;
    }
    let d = s.to == t && s.parent;
    if (!d)
      break;
    s = d;
  }
  return !1;
}
function Lb(l, t, e) {
  let i = l.charCategorizer(t);
  if (i(l.sliceDoc(t - 1, t)) != Zt.Word)
    return t;
  for (let s of e) {
    let a = t - s.length;
    if (l.sliceDoc(a, t) == s && i(l.sliceDoc(a - 1, a)) != Zt.Word)
      return a;
  }
  return -1;
}
function jx(l = {}) {
  return [
    hO,
    je,
    me.of(l),
    cO,
    kO,
    dO
  ];
}
const Yx = [
  { key: "Ctrl-Space", run: dd },
  { mac: "Alt-`", run: dd },
  { mac: "Alt-i", run: dd },
  { key: "Escape", run: rO },
  { key: "ArrowDown", run: /* @__PURE__ */ mu(!0) },
  { key: "ArrowUp", run: /* @__PURE__ */ mu(!1) },
  { key: "PageDown", run: /* @__PURE__ */ mu(!0, "page") },
  { key: "PageUp", run: /* @__PURE__ */ mu(!1, "page") },
  { key: "Enter", run: Hx }
], kO = /* @__PURE__ */ il.highest(/* @__PURE__ */ Ma.computeN([me], (l) => l.facet(me).defaultKeymap ? [Yx] : []));
class zb {
  constructor(t, e, i) {
    this.from = t, this.to = e, this.diagnostic = i;
  }
}
class kl {
  constructor(t, e, i) {
    this.diagnostics = t, this.panel = e, this.selected = i;
  }
  static init(t, e, i) {
    let s = i.facet(Sa).markerFilter;
    s && (t = s(t, i));
    let a = t.slice().sort((S, w) => S.from - w.from || S.to - w.to), u = new Qi(), c = [], h = 0, d = i.doc.iter(), p = 0, y = i.doc.length;
    for (let S = 0; ; ) {
      let w = S == a.length ? null : a[S];
      if (!w && !c.length)
        break;
      let A, k;
      if (c.length)
        A = h, k = c.reduce((V, Z) => Math.min(V, Z.to), w && w.from > A ? w.from : 1e8);
      else {
        if (A = w.from, A > y)
          break;
        k = w.to, c.push(w), S++;
      }
      for (; S < a.length; ) {
        let V = a[S];
        if (V.from == A && (V.to > V.from || V.to == A))
          c.push(V), S++, k = Math.min(V.to, k);
        else {
          k = Math.min(V.from, k);
          break;
        }
      }
      k = Math.min(k, y);
      let O = !1;
      if (c.some((V) => V.from == A && (V.to == k || k == y)) && (O = A == k, !O && k - A < 10)) {
        let V = A - (p + d.value.length);
        V > 0 && (d.next(V), p = A);
        for (let Z = A; ; ) {
          if (Z >= k) {
            O = !0;
            break;
          }
          if (!d.lineBreak && p + d.value.length > Z)
            break;
          Z = p + d.value.length, p += d.value.length, d.next();
        }
      }
      let U = UO(c);
      if (O)
        u.add(A, A, ft.widget({
          widget: new LO(U),
          diagnostics: c.slice()
        }));
      else {
        let V = c.reduce((Z, T) => T.markClass ? Z + " " + T.markClass : Z, "");
        u.add(A, k, ft.mark({
          class: "cm-lintRange cm-lintRange-" + U + V,
          diagnostics: c.slice(),
          inclusiveEnd: c.some((Z) => Z.to > k)
        }));
      }
      if (h = k, h == y)
        break;
      for (let V = 0; V < c.length; V++)
        c[V].to <= h && c.splice(V--, 1);
    }
    let b = u.finish();
    return new kl(b, e, el(b));
  }
}
function el(l, t = null, e = 0) {
  let i = null;
  return l.between(e, 1e9, (s, a, { spec: u }) => {
    if (!(t && u.diagnostics.indexOf(t) < 0))
      if (!i)
        i = new zb(s, a, t || u.diagnostics[0]);
      else {
        if (u.diagnostics.indexOf(i.diagnostic) < 0)
          return !1;
        i = new zb(i.from, a, i.diagnostic);
      }
  }), i;
}
function MO(l, t) {
  let e = t.pos, i = t.end || e, s = l.state.facet(Sa).hideOn(l, e, i);
  if (s != null)
    return s;
  let a = l.startState.doc.lineAt(t.pos);
  return !!(l.effects.some((u) => u.is(Gx)) || l.changes.touchesRange(a.from, Math.max(a.to, i)));
}
function TO(l, t) {
  return l.field(ni, !1) ? t : t.concat(vt.appendConfig.of(VO));
}
const Gx = /* @__PURE__ */ vt.define(), $m = /* @__PURE__ */ vt.define(), Xx = /* @__PURE__ */ vt.define(), ni = /* @__PURE__ */ De.define({
  create() {
    return new kl(ft.none, null, null);
  },
  update(l, t) {
    if (t.docChanged && l.diagnostics.size) {
      let e = l.diagnostics.map(t.changes), i = null, s = l.panel;
      if (l.selected) {
        let a = t.changes.mapPos(l.selected.from, 1);
        i = el(e, l.selected.diagnostic, a) || el(e, null, a);
      }
      !e.size && s && t.state.facet(Sa).autoPanel && (s = null), l = new kl(e, s, i);
    }
    for (let e of t.effects)
      if (e.is(Gx)) {
        let i = t.state.facet(Sa).autoPanel ? e.value.length ? xa.open : null : l.panel;
        l = kl.init(e.value, i, t.state);
      } else e.is($m) ? l = new kl(l.diagnostics, e.value ? xa.open : null, l.selected) : e.is(Xx) && (l = new kl(l.diagnostics, l.panel, e.value));
    return l;
  },
  provide: (l) => [
    da.from(l, (t) => t.panel),
    tt.decorations.from(l, (t) => t.diagnostics)
  ]
}), EO = /* @__PURE__ */ ft.mark({ class: "cm-lintRange cm-lintRange-active" });
function DO(l, t, e) {
  let { diagnostics: i } = l.state.field(ni), s, a = -1, u = -1;
  i.between(t - (e < 0 ? 1 : 0), t + (e > 0 ? 1 : 0), (h, d, { spec: p }) => {
    if (t >= h && t <= d && (h == d || (t > h || e > 0) && (t < d || e < 0)))
      return s = p.diagnostics, a = h, u = d, !1;
  });
  let c = l.state.facet(Sa).tooltipFilter;
  return s && c && (s = c(s, l.state)), s ? {
    pos: a,
    end: u,
    above: l.state.doc.lineAt(a).to < u,
    create() {
      return { dom: OO(l, s) };
    }
  } : null;
}
function OO(l, t) {
  return Vt("ul", { class: "cm-tooltip-lint" }, t.map((e) => Kx(l, e, !1)));
}
const RO = (l) => {
  let t = l.state.field(ni, !1);
  (!t || !t.panel) && l.dispatch({ effects: TO(l.state, [$m.of(!0)]) });
  let e = zm(l, xa.open);
  return e && e.dom.querySelector(".cm-panel-lint ul").focus(), !0;
}, Hb = (l) => {
  let t = l.state.field(ni, !1);
  return !t || !t.panel ? !1 : (l.dispatch({ effects: $m.of(!1) }), !0);
}, BO = (l) => {
  let t = l.state.field(ni, !1);
  if (!t)
    return !1;
  let e = l.state.selection.main, i = el(t.diagnostics, null, e.to + 1);
  return !i && (i = el(t.diagnostics, null, 0), !i || i.from == e.from && i.to == e.to) ? !1 : (l.dispatch({ selection: { anchor: i.from, head: i.to }, scrollIntoView: !0 }), !0);
}, NO = [
  { key: "Mod-Shift-m", run: RO, preventDefault: !0 },
  { key: "F8", run: BO }
], Sa = /* @__PURE__ */ nt.define({
  combine(l) {
    return {
      sources: l.map((t) => t.source).filter((t) => t != null),
      ...Ii(l.map((t) => t.config), {
        delay: 750,
        markerFilter: null,
        tooltipFilter: null,
        needsRefresh: null,
        hideOn: () => null
      }, {
        delay: Math.max,
        markerFilter: _b,
        tooltipFilter: _b,
        needsRefresh: (t, e) => t ? e ? (i) => t(i) || e(i) : t : e,
        hideOn: (t, e) => t ? e ? (i, s, a) => t(i, s, a) || e(i, s, a) : t : e,
        autoPanel: (t, e) => t || e
      })
    };
  }
});
function _b(l, t) {
  return l ? t ? (e, i) => t(l(e, i), i) : l : t;
}
function Wx(l) {
  let t = [];
  if (l)
    t: for (let { name: e } of l) {
      for (let i = 0; i < e.length; i++) {
        let s = e[i];
        if (/[a-zA-Z]/.test(s) && !t.some((a) => a.toLowerCase() == s.toLowerCase())) {
          t.push(s);
          continue t;
        }
      }
      t.push("");
    }
  return t;
}
function Kx(l, t, e) {
  var i;
  let s = e ? Wx(t.actions) : [];
  return Vt("li", { class: "cm-diagnostic cm-diagnostic-" + t.severity }, Vt("span", { class: "cm-diagnosticText" }, t.renderMessage ? t.renderMessage(l) : t.message), (i = t.actions) === null || i === void 0 ? void 0 : i.map((a, u) => {
    let c = !1, h = (S) => {
      if (S.preventDefault(), c)
        return;
      c = !0;
      let w = el(l.state.field(ni).diagnostics, t);
      w && a.apply(l, w.from, w.to);
    }, { name: d } = a, p = s[u] ? d.indexOf(s[u]) : -1, y = p < 0 ? d : [
      d.slice(0, p),
      Vt("u", d.slice(p, p + 1)),
      d.slice(p + 1)
    ], b = a.markClass ? " " + a.markClass : "";
    return Vt("button", {
      type: "button",
      class: "cm-diagnosticAction" + b,
      onclick: h,
      onmousedown: h,
      "aria-label": ` Action: ${d}${p < 0 ? "" : ` (access key "${s[u]})"`}.`
    }, y);
  }), t.source && Vt("div", { class: "cm-diagnosticSource" }, t.source));
}
class LO extends Pi {
  constructor(t) {
    super(), this.sev = t;
  }
  eq(t) {
    return t.sev == this.sev;
  }
  toDOM() {
    return Vt("span", { class: "cm-lintPoint cm-lintPoint-" + this.sev });
  }
}
class Ub {
  constructor(t, e) {
    this.diagnostic = e, this.id = "item_" + Math.floor(Math.random() * 4294967295).toString(16), this.dom = Kx(t, e, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option");
  }
}
class xa {
  constructor(t) {
    this.view = t, this.items = [];
    let e = (s) => {
      if (!(s.ctrlKey || s.altKey || s.metaKey)) {
        if (s.keyCode == 27)
          Hb(this.view), this.view.focus();
        else if (s.keyCode == 38 || s.keyCode == 33)
          this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
        else if (s.keyCode == 40 || s.keyCode == 34)
          this.moveSelection((this.selectedIndex + 1) % this.items.length);
        else if (s.keyCode == 36)
          this.moveSelection(0);
        else if (s.keyCode == 35)
          this.moveSelection(this.items.length - 1);
        else if (s.keyCode == 13)
          this.view.focus();
        else if (s.keyCode >= 65 && s.keyCode <= 90 && this.selectedIndex >= 0) {
          let { diagnostic: a } = this.items[this.selectedIndex], u = Wx(a.actions);
          for (let c = 0; c < u.length; c++)
            if (u[c].toUpperCase().charCodeAt(0) == s.keyCode) {
              let h = el(this.view.state.field(ni).diagnostics, a);
              h && a.actions[c].apply(t, h.from, h.to);
            }
        } else
          return;
        s.preventDefault();
      }
    }, i = (s) => {
      for (let a = 0; a < this.items.length; a++)
        this.items[a].dom.contains(s.target) && this.moveSelection(a);
    };
    this.list = Vt("ul", {
      tabIndex: 0,
      role: "listbox",
      "aria-label": this.view.state.phrase("Diagnostics"),
      onkeydown: e,
      onclick: i
    }), this.dom = Vt("div", { class: "cm-panel-lint" }, this.list, Vt("button", {
      type: "button",
      name: "close",
      "aria-label": this.view.state.phrase("close"),
      onclick: () => Hb(this.view)
    }, "×")), this.update();
  }
  get selectedIndex() {
    let t = this.view.state.field(ni).selected;
    if (!t)
      return -1;
    for (let e = 0; e < this.items.length; e++)
      if (this.items[e].diagnostic == t.diagnostic)
        return e;
    return -1;
  }
  update() {
    let { diagnostics: t, selected: e } = this.view.state.field(ni), i = 0, s = !1, a = null, u = /* @__PURE__ */ new Set();
    for (t.between(0, this.view.state.doc.length, (c, h, { spec: d }) => {
      for (let p of d.diagnostics) {
        if (u.has(p))
          continue;
        u.add(p);
        let y = -1, b;
        for (let S = i; S < this.items.length; S++)
          if (this.items[S].diagnostic == p) {
            y = S;
            break;
          }
        y < 0 ? (b = new Ub(this.view, p), this.items.splice(i, 0, b), s = !0) : (b = this.items[y], y > i && (this.items.splice(i, y - i), s = !0)), e && b.diagnostic == e.diagnostic ? b.dom.hasAttribute("aria-selected") || (b.dom.setAttribute("aria-selected", "true"), a = b) : b.dom.hasAttribute("aria-selected") && b.dom.removeAttribute("aria-selected"), i++;
      }
    }); i < this.items.length && !(this.items.length == 1 && this.items[0].diagnostic.from < 0); )
      s = !0, this.items.pop();
    this.items.length == 0 && (this.items.push(new Ub(this.view, {
      from: -1,
      to: -1,
      severity: "info",
      message: this.view.state.phrase("No diagnostics")
    })), s = !0), a ? (this.list.setAttribute("aria-activedescendant", a.id), this.view.requestMeasure({
      key: this,
      read: () => ({ sel: a.dom.getBoundingClientRect(), panel: this.list.getBoundingClientRect() }),
      write: ({ sel: c, panel: h }) => {
        let d = h.height / this.list.offsetHeight;
        c.top < h.top ? this.list.scrollTop -= (h.top - c.top) / d : c.bottom > h.bottom && (this.list.scrollTop += (c.bottom - h.bottom) / d);
      }
    })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), s && this.sync();
  }
  sync() {
    let t = this.list.firstChild;
    function e() {
      let i = t;
      t = i.nextSibling, i.remove();
    }
    for (let i of this.items)
      if (i.dom.parentNode == this.list) {
        for (; t != i.dom; )
          e();
        t = i.dom.nextSibling;
      } else
        this.list.insertBefore(i.dom, t);
    for (; t; )
      e();
  }
  moveSelection(t) {
    if (this.selectedIndex < 0)
      return;
    let e = this.view.state.field(ni), i = el(e.diagnostics, this.items[t].diagnostic);
    i && this.view.dispatch({
      selection: { anchor: i.from, head: i.to },
      scrollIntoView: !0,
      effects: Xx.of(i)
    });
  }
  static open(t) {
    return new xa(t);
  }
}
function zO(l, t = 'viewBox="0 0 40 40"') {
  return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${t}>${encodeURIComponent(l)}</svg>')`;
}
function pu(l) {
  return zO(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${l}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"');
}
const HO = /* @__PURE__ */ tt.baseTheme({
  ".cm-diagnostic": {
    padding: "3px 6px 3px 8px",
    marginLeft: "-1px",
    display: "block",
    whiteSpace: "pre-wrap"
  },
  ".cm-diagnostic-error": { borderLeft: "5px solid #d11" },
  ".cm-diagnostic-warning": { borderLeft: "5px solid orange" },
  ".cm-diagnostic-info": { borderLeft: "5px solid #999" },
  ".cm-diagnostic-hint": { borderLeft: "5px solid #66d" },
  ".cm-diagnosticAction": {
    font: "inherit",
    border: "none",
    padding: "2px 4px",
    backgroundColor: "#444",
    color: "white",
    borderRadius: "3px",
    marginLeft: "8px",
    cursor: "pointer"
  },
  ".cm-diagnosticSource": {
    fontSize: "70%",
    opacity: 0.7
  },
  ".cm-lintRange": {
    backgroundPosition: "left bottom",
    backgroundRepeat: "repeat-x",
    paddingBottom: "0.7px"
  },
  ".cm-lintRange-error": { backgroundImage: /* @__PURE__ */ pu("#d11") },
  ".cm-lintRange-warning": { backgroundImage: /* @__PURE__ */ pu("orange") },
  ".cm-lintRange-info": { backgroundImage: /* @__PURE__ */ pu("#999") },
  ".cm-lintRange-hint": { backgroundImage: /* @__PURE__ */ pu("#66d") },
  ".cm-lintRange-active": { backgroundColor: "#ffdd9980" },
  ".cm-tooltip-lint": {
    padding: 0,
    margin: 0
  },
  ".cm-lintPoint": {
    position: "relative",
    "&:after": {
      content: '""',
      position: "absolute",
      bottom: 0,
      left: "-2px",
      borderLeft: "3px solid transparent",
      borderRight: "3px solid transparent",
      borderBottom: "4px solid #d11"
    }
  },
  ".cm-lintPoint-warning": {
    "&:after": { borderBottomColor: "orange" }
  },
  ".cm-lintPoint-info": {
    "&:after": { borderBottomColor: "#999" }
  },
  ".cm-lintPoint-hint": {
    "&:after": { borderBottomColor: "#66d" }
  },
  ".cm-panel.cm-panel-lint": {
    position: "relative",
    "& ul": {
      maxHeight: "100px",
      overflowY: "auto",
      "& [aria-selected]": {
        backgroundColor: "#ddd",
        "& u": { textDecoration: "underline" }
      },
      "&:focus [aria-selected]": {
        background_fallback: "#bdf",
        backgroundColor: "Highlight",
        color_fallback: "white",
        color: "HighlightText"
      },
      "& u": { textDecoration: "none" },
      padding: 0,
      margin: 0
    },
    "& [name=close]": {
      position: "absolute",
      top: "0",
      right: "2px",
      background: "inherit",
      border: "none",
      font: "inherit",
      padding: 0,
      margin: 0
    }
  },
  "&dark .cm-lintRange-active": { backgroundColor: "#86714a80" },
  "&dark .cm-panel.cm-panel-lint ul": {
    "& [aria-selected]": {
      backgroundColor: "#2e343e"
    }
  }
});
function _O(l) {
  return l == "error" ? 4 : l == "warning" ? 3 : l == "info" ? 2 : 1;
}
function UO(l) {
  let t = "hint", e = 1;
  for (let i of l) {
    let s = _O(i.severity);
    s > e && (e = s, t = i.severity);
  }
  return t;
}
const VO = [
  ni,
  /* @__PURE__ */ tt.decorations.compute([ni], (l) => {
    let { selected: t, panel: e } = l.field(ni);
    return !t || !e || t.from == t.to ? ft.none : ft.set([
      EO.range(t.from, t.to)
    ]);
  }),
  /* @__PURE__ */ EM(DO, { hideOn: MO }),
  HO
];
var Vb = function(t) {
  t === void 0 && (t = {});
  var {
    crosshairCursor: e = !1
  } = t, i = [];
  t.closeBracketsKeymap !== !1 && (i = i.concat(bO)), t.defaultKeymap !== !1 && (i = i.concat(fD)), t.searchKeymap !== !1 && (i = i.concat(UD)), t.historyKeymap !== !1 && (i = i.concat(bE)), t.foldKeymap !== !1 && (i = i.concat(BT)), t.completionKeymap !== !1 && (i = i.concat(Yx)), t.lintKeymap !== !1 && (i = i.concat(NO));
  var s = [];
  return t.lineNumbers !== !1 && s.push(jM()), t.highlightActiveLineGutter !== !1 && s.push(XM()), t.highlightSpecialChars !== !1 && s.push(nM()), t.history !== !1 && s.push(uE()), t.foldGutter !== !1 && s.push(HT()), t.drawSelection !== !1 && s.push(Kk()), t.dropCursor !== !1 && s.push(Fk()), t.allowMultipleSelections !== !1 && s.push(Et.allowMultipleSelections.of(!0)), t.indentOnInput !== !1 && s.push(wT()), t.syntaxHighlighting !== !1 && s.push(qS(qT, {
    fallback: !0
  })), t.bracketMatching !== !1 && s.push(QT()), t.closeBrackets !== !1 && s.push(mO()), t.autocompletion !== !1 && s.push(jx()), t.rectangularSelection !== !1 && s.push(yM()), e !== !1 && s.push(SM()), t.highlightActiveLine !== !1 && s.push(uM()), t.highlightSelectionMatches !== !1 && s.push(yD()), t.tabSize && typeof t.tabSize == "number" && s.push(ac.of(" ".repeat(t.tabSize))), s.concat([Ma.of(i.flat())]).filter(Boolean);
};
const qO = "#e5c07b", qb = "#e06c75", jO = "#56b6c2", YO = "#ffffff", ku = "#abb2bf", mm = "#7d8799", GO = "#61afef", XO = "#98c379", jb = "#d19a66", WO = "#c678dd", KO = "#21252b", Yb = "#2c313a", Gb = "#282c34", pd = "#353a42", QO = "#3E4451", Xb = "#528bff", ZO = /* @__PURE__ */ tt.theme({
  "&": {
    color: ku,
    backgroundColor: Gb
  },
  ".cm-content": {
    caretColor: Xb
  },
  ".cm-cursor, .cm-dropCursor": { borderLeftColor: Xb },
  "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": { backgroundColor: QO },
  ".cm-panels": { backgroundColor: KO, color: ku },
  ".cm-panels.cm-panels-top": { borderBottom: "2px solid black" },
  ".cm-panels.cm-panels-bottom": { borderTop: "2px solid black" },
  ".cm-searchMatch": {
    backgroundColor: "#72a1ff59",
    outline: "1px solid #457dff"
  },
  ".cm-searchMatch.cm-searchMatch-selected": {
    backgroundColor: "#6199ff2f"
  },
  ".cm-activeLine": { backgroundColor: "#6699ff0b" },
  ".cm-selectionMatch": { backgroundColor: "#aafe661a" },
  "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
    backgroundColor: "#bad0f847"
  },
  ".cm-gutters": {
    backgroundColor: Gb,
    color: mm,
    border: "none"
  },
  ".cm-activeLineGutter": {
    backgroundColor: Yb
  },
  ".cm-foldPlaceholder": {
    backgroundColor: "transparent",
    border: "none",
    color: "#ddd"
  },
  ".cm-tooltip": {
    border: "none",
    backgroundColor: pd
  },
  ".cm-tooltip .cm-tooltip-arrow:before": {
    borderTopColor: "transparent",
    borderBottomColor: "transparent"
  },
  ".cm-tooltip .cm-tooltip-arrow:after": {
    borderTopColor: pd,
    borderBottomColor: pd
  },
  ".cm-tooltip-autocomplete": {
    "& > ul > li[aria-selected]": {
      backgroundColor: Yb,
      color: ku
    }
  }
}, { dark: !0 }), IO = /* @__PURE__ */ Ea.define([
  {
    tag: j.keyword,
    color: WO
  },
  {
    tag: [j.name, j.deleted, j.character, j.propertyName, j.macroName],
    color: qb
  },
  {
    tag: [/* @__PURE__ */ j.function(j.variableName), j.labelName],
    color: GO
  },
  {
    tag: [j.color, /* @__PURE__ */ j.constant(j.name), /* @__PURE__ */ j.standard(j.name)],
    color: jb
  },
  {
    tag: [/* @__PURE__ */ j.definition(j.name), j.separator],
    color: ku
  },
  {
    tag: [j.typeName, j.className, j.number, j.changed, j.annotation, j.modifier, j.self, j.namespace],
    color: qO
  },
  {
    tag: [j.operator, j.operatorKeyword, j.url, j.escape, j.regexp, j.link, /* @__PURE__ */ j.special(j.string)],
    color: jO
  },
  {
    tag: [j.meta, j.comment],
    color: mm
  },
  {
    tag: j.strong,
    fontWeight: "bold"
  },
  {
    tag: j.emphasis,
    fontStyle: "italic"
  },
  {
    tag: j.strikethrough,
    textDecoration: "line-through"
  },
  {
    tag: j.link,
    color: mm,
    textDecoration: "underline"
  },
  {
    tag: j.heading,
    fontWeight: "bold",
    color: qb
  },
  {
    tag: [j.atom, j.bool, /* @__PURE__ */ j.special(j.variableName)],
    color: jb
  },
  {
    tag: [j.processingInstruction, j.string, j.inserted],
    color: XO
  },
  {
    tag: j.invalid,
    color: YO
  }
]), PO = [ZO, /* @__PURE__ */ qS(IO)];
var FO = tt.theme({
  "&": {
    backgroundColor: "#fff"
  }
}, {
  dark: !1
}), $O = function(t) {
  t === void 0 && (t = {});
  var {
    indentWithTab: e = !0,
    editable: i = !0,
    readOnly: s = !1,
    theme: a = "light",
    placeholder: u = "",
    basicSetup: c = !0
  } = t, h = [];
  switch (e && h.unshift(Ma.of([hD])), c && (typeof c == "boolean" ? h.unshift(Vb()) : h.unshift(Vb(c))), u && h.unshift(dM(u)), a) {
    case "light":
      h.push(FO);
      break;
    case "dark":
      h.push(PO);
      break;
    case "none":
      break;
    default:
      h.push(a);
      break;
  }
  return i === !1 && h.push(tt.editable.of(!1)), s && h.push(Et.readOnly.of(!0)), [...h];
}, JO = (l) => ({
  line: l.state.doc.lineAt(l.state.selection.main.from),
  lineCount: l.state.doc.lines,
  lineBreak: l.state.lineBreak,
  length: l.state.doc.length,
  readOnly: l.state.readOnly,
  tabSize: l.state.tabSize,
  selection: l.state.selection,
  selectionAsSingle: l.state.selection.asSingle().main,
  ranges: l.state.selection.ranges,
  selectionCode: l.state.sliceDoc(l.state.selection.main.from, l.state.selection.main.to),
  selections: l.state.selection.ranges.map((t) => l.state.sliceDoc(t.from, t.to)),
  selectedText: l.state.selection.ranges.some((t) => !t.empty)
});
class tR {
  constructor(t, e) {
    this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = e, this.timeoutMS = e, this.callbacks.push(t);
  }
  tick() {
    if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
      this.isTimeExhausted = !0;
      var t = this.callbacks.slice();
      this.callbacks.length = 0, t.forEach((e) => {
        try {
          e();
        } catch (i) {
          console.error("TimeoutLatch callback error:", i);
        }
      });
    }
  }
  cancel() {
    this.isCancelled = !0, this.callbacks.length = 0;
  }
  reset() {
    this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1;
  }
  get isDone() {
    return this.isCancelled || this.isTimeExhausted;
  }
}
class Wb {
  constructor() {
    this.interval = null, this.latches = /* @__PURE__ */ new Set();
  }
  add(t) {
    this.latches.add(t), this.start();
  }
  remove(t) {
    this.latches.delete(t), this.latches.size === 0 && this.stop();
  }
  start() {
    this.interval === null && (this.interval = setInterval(() => {
      this.latches.forEach((t) => {
        t.tick(), t.isDone && this.remove(t);
      });
    }, 1));
  }
  stop() {
    this.interval !== null && (clearInterval(this.interval), this.interval = null);
  }
}
var gd = null, eR = () => typeof window > "u" ? new Wb() : (gd || (gd = new Wb()), gd), Kb = Zi.define(), iR = 200, nR = [];
function lR(l) {
  var {
    value: t,
    selection: e,
    onChange: i,
    onStatistics: s,
    onCreateEditor: a,
    onUpdate: u,
    extensions: c = nR,
    autoFocus: h,
    theme: d = "light",
    height: p = null,
    minHeight: y = null,
    maxHeight: b = null,
    width: S = null,
    minWidth: w = null,
    maxWidth: A = null,
    placeholder: k = "",
    editable: O = !0,
    readOnly: U = !1,
    indentWithTab: V = !0,
    basicSetup: Z = !0,
    root: T,
    initialState: H
  } = l, [R, P] = Tt.useState(), [K, rt] = Tt.useState(), [ot, et] = Tt.useState(), ht = Tt.useState(() => ({
    current: null
  }))[0], yt = Tt.useState(() => ({
    current: null
  }))[0], bt = tt.theme({
    "&": {
      height: p,
      minHeight: y,
      maxHeight: b,
      width: S,
      minWidth: w,
      maxWidth: A
    },
    "& .cm-scroller": {
      height: "100% !important"
    }
  }), _ = tt.updateListener.of((ct) => {
    if (ct.docChanged && typeof i == "function" && // Fix echoing of the remote changes:
    // If transaction is market as remote we don't have to call `onChange` handler again
    !ct.transactions.some((F) => F.annotation(Kb))) {
      ht.current ? ht.current.reset() : (ht.current = new tR(() => {
        if (yt.current) {
          var F = yt.current;
          yt.current = null, F();
        }
        ht.current = null;
      }, iR), eR().add(ht.current));
      var M = ct.state.doc, Y = M.toString();
      i(Y, ct);
    }
    s && s(JO(ct));
  }), I = $O({
    theme: d,
    editable: O,
    readOnly: U,
    placeholder: k,
    indentWithTab: V,
    basicSetup: Z
  }), lt = [_, bt, ...I];
  return u && typeof u == "function" && lt.push(tt.updateListener.of(u)), lt = lt.concat(c), Tt.useLayoutEffect(() => {
    if (R && !ot) {
      var ct = {
        doc: t,
        selection: e,
        extensions: lt
      }, M = H ? Et.fromJSON(H.json, ct, H.fields) : Et.create(ct);
      if (et(M), !K) {
        var Y = new tt({
          state: M,
          parent: R,
          root: T
        });
        rt(Y), a && a(Y, M);
      }
    }
    return () => {
      K && (et(void 0), rt(void 0));
    };
  }, [R, ot]), Tt.useEffect(() => {
    l.container && P(l.container);
  }, [l.container]), Tt.useEffect(() => () => {
    K && (K.destroy(), rt(void 0)), ht.current && (ht.current.cancel(), ht.current = null);
  }, [K]), Tt.useEffect(() => {
    h && K && K.focus();
  }, [h, K]), Tt.useEffect(() => {
    K && K.dispatch({
      effects: vt.reconfigure.of(lt)
    });
  }, [d, c, p, y, b, S, w, A, k, O, U, V, Z, i, u]), Tt.useEffect(() => {
    if (t !== void 0) {
      var ct = K ? K.state.doc.toString() : "";
      if (K && t !== ct) {
        var M = ht.current && !ht.current.isDone, Y = () => {
          K && t !== K.state.doc.toString() && K.dispatch({
            changes: {
              from: 0,
              to: K.state.doc.toString().length,
              insert: t || ""
            },
            annotations: [Kb.of(!0)]
          });
        };
        M ? yt.current = Y : Y();
      }
    }
  }, [t, K]), {
    state: ot,
    setState: et,
    view: K,
    setView: rt,
    container: R,
    setContainer: P
  };
}
var sR = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"], Qx = /* @__PURE__ */ Tt.forwardRef((l, t) => {
  var {
    className: e,
    value: i = "",
    selection: s,
    extensions: a = [],
    onChange: u,
    onStatistics: c,
    onCreateEditor: h,
    onUpdate: d,
    autoFocus: p,
    theme: y = "light",
    height: b,
    minHeight: S,
    maxHeight: w,
    width: A,
    minWidth: k,
    maxWidth: O,
    basicSetup: U,
    placeholder: V,
    indentWithTab: Z,
    editable: T,
    readOnly: H,
    root: R,
    initialState: P
  } = l, K = LA(l, sR), rt = Tt.useRef(null), {
    state: ot,
    view: et,
    container: ht,
    setContainer: yt
  } = lR({
    root: R,
    value: i,
    autoFocus: p,
    theme: y,
    height: b,
    minHeight: S,
    maxHeight: w,
    width: A,
    minWidth: k,
    maxWidth: O,
    basicSetup: U,
    placeholder: V,
    indentWithTab: Z,
    editable: T,
    readOnly: H,
    selection: s,
    onChange: u,
    onStatistics: c,
    onCreateEditor: h,
    onUpdate: d,
    extensions: a,
    initialState: P
  });
  Tt.useImperativeHandle(t, () => ({
    editor: rt.current,
    state: ot,
    view: et
  }), [rt, ht, ot, et]);
  var bt = Tt.useCallback((I) => {
    rt.current = I, yt(I);
  }, [yt]);
  if (typeof i != "string")
    throw new Error("value must be typeof string but got " + typeof i);
  var _ = typeof y == "string" ? "cm-theme-" + y : "cm-theme";
  return /* @__PURE__ */ Q.jsx("div", Sd({
    ref: bt,
    className: "" + _ + (e ? " " + e : "")
  }, K));
});
Qx.displayName = "CodeMirror";
const Pu = 1e5, Jm = { zero: [0, 1], one: [0, 1], wire: [1, 1], not: [1, 1], and: [2, 1], or: [2, 1] }, pc = Object.freeze([...Object.keys(Jm), "&", "|"]);
class rR extends Error {
  constructor(t) {
    super(t.message), this.diagnostic = t;
  }
}
function li(l, t, e = "PARSE") {
  throw new rR({ severity: "error", category: e, message: l, line: t.line, column: t.column, from: t.from, to: t.to });
}
function Xt(l, t, e) {
  return { severity: "error", category: e, message: l, line: t.line, column: t.column, from: t.from, to: t.to };
}
function aR(l) {
  return ["scheme", "local", "end", "each"].includes(l);
}
function oR(l) {
  const t = [];
  let e = 0, i = 1, s = 1, a = !0;
  for (; e < l.length; ) {
    const u = l[e], c = { line: i, column: s, from: e };
    if (u === "\r" || u === `
`) {
      u === "\r" && l[e + 1] === `
` && (e += 1), e += 1, i += 1, s = 1, a = !0;
      continue;
    }
    if (u === " " || u === "	") {
      e += 1, s += 1, a = !0;
      continue;
    }
    if (u === "#") {
      for (a = !0; e < l.length && l[e] !== "\r" && l[e] !== `
`; )
        e += 1, s += 1;
      continue;
    }
    const h = { "(": "lparen", ")": "rparen", ":": "colon", "[": "lbracket", "]": "rbracket", "&": "amp", "|": "pipe" };
    if (h[u]) {
      t.push({ type: h[u], value: u, ...c, to: e + 1, gap: a }), e += 1, s += 1, a = !1;
      continue;
    }
    if (/[A-Za-z0-9_]/.test(u)) {
      const d = e;
      for (; e < l.length && /[A-Za-z0-9_]/.test(l[e]); )
        e += 1, s += 1;
      t.push({ type: "word", value: l.slice(d, e), ...c, to: e, gap: a }), a = !1;
      continue;
    }
    li(`Unexpected character "${u}".`, { ...c, to: e + 1 }, "LEX");
  }
  return t;
}
class uR {
  constructor(t) {
    this.tokens = t;
  }
  index = 0;
  peek(t = 0) {
    return this.tokens[this.index + t] ?? null;
  }
  next() {
    const t = this.peek();
    return t && (this.index += 1), t;
  }
  expect(t, e) {
    const i = this.next();
    i || li("Unexpected end of file.", this.tokens.at(-1) ?? { line: 1, column: 1, from: 0, to: 0 });
    const s = e ? `"${e}"` : { lparen: '"("', rparen: '")"', colon: '":"', lbracket: '"["', rbracket: '"]"', amp: '"&"', pipe: '"|"', word: "an identifier" }[t];
    return (i.type !== t || e !== void 0 && i.value !== e) && li(`Expected ${s}, found "${i.value}".`, i), i;
  }
  needGap() {
    const t = this.peek();
    (!t || !t.gap) && li("Items in a list need whitespace or a comment between them.", t ?? this.tokens.at(-1) ?? { line: 1, column: 1, from: 0, to: 0 });
  }
}
function gc(l) {
  const t = l.expect("word");
  return aR(t.value) && li(`"${t.value}" is a reserved keyword.`, t), { name: t.value, line: t.line, column: t.column, from: t.from, to: t.to };
}
function Fu(l) {
  const t = l.expect("word");
  /^\d+$/.test(t.value) || li("An index must be a decimal integer literal.", t, "INDEX_LITERAL");
  const e = Number(t.value);
  return (!Number.isSafeInteger(e) || e > 2147483647) && li("An index must be between 0 and 2147483647.", t, "INDEX_RANGE"), e;
}
function cR(l) {
  const t = l.expect("lbracket"), e = Fu(l);
  l.expect("colon");
  const i = Fu(l);
  return l.expect("rbracket"), e < i && li("A range must be descending (high:low).", t, "RANGE_ORDER"), { high: e, low: i };
}
function fR(l) {
  const t = l.expect("lbracket"), e = Fu(l), i = l.peek()?.type === "colon" ? (l.next(), Fu(l)) : void 0, s = l.expect("rbracket");
  return i !== void 0 && e < i && li("A slice must be descending (high:low).", t, "RANGE_ORDER"), { high: e, low: i, from: t.from, to: s.to };
}
function yd(l) {
  const t = l.peek()?.type === "lbracket" ? cR(l) : void 0;
  return { ...gc(l), range: t };
}
function Qb(l) {
  const t = gc(l);
  return l.peek()?.type === "lbracket" ? { ...t, select: fR(l) } : t;
}
function $u(l, t) {
  const e = l.expect("lparen"), i = [];
  for (; l.peek()?.type !== "rparen"; )
    i.length && l.needGap(), i.push(t(l));
  const s = l.expect("rparen");
  return { items: i, line: e.line, column: e.column, from: e.from, to: s.to };
}
function hR(l) {
  const t = l.peek()?.type === "word" && l.peek()?.value === "each" ? (l.next(), !0) : !1, e = $u(l, Qb), i = l.peek(), s = i?.type === "amp" || i?.type === "pipe" ? (() => {
    const a = l.next();
    return { name: a.value, line: a.line, column: a.column, from: a.from, to: a.to };
  })() : gc(l);
  return { each: t, inputs: e, callee: s, outputs: $u(l, Qb) };
}
function dR(l) {
  const t = l.expect("word", "scheme"), e = $u(l, yd), i = gc(l), s = $u(l, yd);
  l.expect("colon");
  const a = [];
  if (l.peek()?.type === "word" && l.peek()?.value === "local") {
    for (l.next(), l.needGap(); l.peek()?.type !== "lparen" && !(l.peek()?.type === "word" && ["each", "end"].includes(l.peek().value)); )
      a.length && l.needGap(), a.push(yd(l));
    a.length || li('"local" needs at least one declaration.', t);
  }
  const u = [];
  for (; !(l.peek()?.type === "word" && l.peek()?.value === "end"); )
    l.peek() || li(`Missing "end" for scheme "${i.name}".`, i), u.push(hR(l));
  const c = l.expect("word", "end");
  return { name: i, inputs: e, outputs: s, locals: a, statements: u, start: t.from, end: c.to };
}
function Zx(l) {
  const t = new uR(oR(l)), e = [];
  for (; t.peek(); ) {
    const i = t.peek();
    (i.type !== "word" || i.value !== "scheme") && li(`Expected "scheme", found "${i.value}".`, i), e.push(dR(t));
  }
  return e.length || li('File must contain at least one "scheme" definition.', { line: 1, column: 1, from: 0, to: 0 }), { schemes: e };
}
function pn(l) {
  return l.range ? Array.from({ length: l.range.high - l.range.low + 1 }, (t, e) => `${l.name}[${l.range.high - e}]`) : [l.name];
}
function Zb(l) {
  return l.map((t) => ({
    name: t.name,
    kind: t.range ? "vector" : "scalar",
    high: t.range?.high ?? null,
    low: t.range?.low ?? null,
    width: t.range ? t.range.high - t.range.low + 1 : 1,
    bits: pn(t)
  }));
}
function Ib(l, t) {
  return Array.from({ length: l }, (e, i) => ({ name: `${t}${i}`, line: 1, column: 1, from: 0, to: 0 }));
}
class Pb {
  constructor(t, e) {
    this.parsed = t, this.byName = e;
  }
  nets = [];
  operations = [];
  diagnostics = [];
  serial = 0;
  addNet(t, e) {
    return this.nets.length >= Pu ? (this.diagnostics.push(Xt(`Circuit exceeds the ${Pu} net resource limit.`, { line: 1, column: 1, from: 0, to: 0 }, "LIMIT")), 0) : (this.nets.push({ label: t, role: e, read: !1 }), this.nets.length - 1);
  }
  internal() {
    return this.serial += 1, this.addNet(`$generated${this.serial}`, "internal");
  }
  startScope(t, e, i, s) {
    const a = /* @__PURE__ */ new Map();
    for (const u of [...t.inputs.items, ...t.outputs.items, ...t.locals]) {
      const h = e.get(u.name) ?? i.get(u.name) ?? pn(u).map(
        (d) => this.addNet(
          `${s ? t.name.name : `${t.name.name}#${this.serial}`}.${d}`,
          t.inputs.items.some((p) => p.name === u.name) ? "input" : t.outputs.items.some((p) => p.name === u.name) ? "output" : "local"
        )
      );
      a.set(u.name, { range: u.range, bits: h });
    }
    return a;
  }
  resolve(t, e, i) {
    const s = t.get(e.name);
    if (!s)
      return this.diagnostics.push(Xt(`Signal "${e.name}" is not declared.`, e, "UNDECLARED_SIGNAL")), null;
    let a, u;
    if (!s.range && !e.select)
      a = s.bits, u = "Scalar";
    else if (s.range)
      if (!e.select)
        a = s.bits, u = "Vector";
      else {
        const { high: c, low: h } = e.select, d = s.range;
        if (c > d.high || c < d.low || h !== void 0 && (h > c || h < d.low))
          return this.diagnostics.push(Xt(`Select on "${e.name}" is outside its declared range [${d.high}:${d.low}].`, e, "BOUNDS")), null;
        const p = d.high - c, y = h === void 0 ? p : d.high - h;
        a = s.bits.slice(p, y + 1), u = h === void 0 ? "Scalar" : "Vector";
      }
    else return this.diagnostics.push(Xt(`Scalar signal "${e.name}" cannot be indexed or sliced.`, e, "SCALAR_SELECT")), null;
    return i && a.forEach((c) => {
      this.nets[c].read = !0;
    }), { kind: u, bits: a, reference: e };
  }
  instantiate(t, e = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), s = !1) {
    const a = this.parsed.schemes[t];
    this.serial += 1;
    const u = this.startScope(a, e, i, s);
    return a.statements.forEach((c) => this.lower(u, c)), u;
  }
  arity(t, e, i, s, a) {
    let u = !0;
    return e.length !== s && (this.diagnostics.push(Xt(`Scheme "${t.callee.name}" expects ${s} input(s), got ${e.length}.`, t.callee, "ARITY")), u = !1), i.length !== a && (this.diagnostics.push(
      Xt(`Scheme "${t.callee.name}" expects ${a} output(s), got ${i.length}.`, t.callee, "ARITY")
    ), u = !1), u;
  }
  lower(t, e) {
    const i = e.callee.name === "&" || e.callee.name === "|", s = Jm[e.callee.name], a = this.byName.get(e.callee.name);
    !i && !s && a === void 0 && this.diagnostics.push(Xt(`Unknown scheme "${e.callee.name}".`, e.callee, "UNKNOWN_BLOCK"));
    const u = e.inputs.items.map((y) => this.resolve(t, y, !0)), c = e.outputs.items.map((y) => this.resolve(t, y, !1));
    if (u.some((y) => !y) || c.some((y) => !y) || !i && !s && a === void 0) return;
    const h = u, d = c;
    if (i) {
      this.reduction(e, h, d);
      return;
    }
    const p = s ? [Ib(s[0], "in"), Ib(s[1], "out")] : [this.parsed.schemes[a].inputs.items, this.parsed.schemes[a].outputs.items];
    e.each ? this.each(e, s ? { builtIn: s } : { index: a }, h, d, p[0], p[1]) : this.normal(e, s ? { builtIn: s } : { index: a }, h, d, p[0], p[1]);
  }
  ports(t, e) {
    let i = !0;
    return t.forEach((s, a) => {
      const u = e[a], c = u.range ? "Vector" : "Scalar", h = u.range ? u.range.high - u.range.low + 1 : 1;
      s.kind !== c ? (this.diagnostics.push(Xt(`Port "${u.name}" expects ${c}, got ${s.kind}.`, s.reference, "PORT_KIND")), i = !1) : s.bits.length !== h && (this.diagnostics.push(Xt(`Port "${u.name}" expects width ${h}, got width ${s.bits.length}.`, s.reference, "PORT_WIDTH")), i = !1);
    }), i;
  }
  normal(t, e, i, s, a, u) {
    !this.arity(t, i, s, a.length, u.length) || !this.ports(i, a) || !this.ports(s, u) || (e.builtIn ? this.pushBuiltin(t.callee, i, s) : this.instantiate(
      e.index,
      new Map(a.map((c, h) => [c.name, i[h].bits])),
      new Map(u.map((c, h) => [c.name, s[h].bits]))
    ));
  }
  each(t, e, i, s, a, u) {
    if (!this.arity(t, i, s, a.length, u.length)) return;
    if ([...a, ...u].some((d) => d.range)) {
      this.diagnostics.push(Xt("Each can only call a block with scalar formal ports.", t.callee, "EACH_BLOCK"));
      return;
    }
    const c = [...i, ...s].filter((d) => d.kind === "Vector");
    if (!c.length) {
      this.diagnostics.push(Xt("Each needs at least one vector argument.", t.callee, "EACH_WIDTH"));
      return;
    }
    const h = c[0].bits.length;
    if (c.some((d) => d.bits.length !== h)) {
      this.diagnostics.push(Xt("Each vector arguments must have the same width.", t.callee, "EACH_WIDTH"));
      return;
    }
    if (s.some((d) => d.kind !== "Vector")) {
      this.diagnostics.push(Xt("Every each output must be a vector or slice, including width one.", t.callee, "EACH_OUTPUT"));
      return;
    }
    for (let d = 0; d < h; d += 1) {
      const p = i.map((b) => ({ ...b, kind: "Scalar", bits: [b.kind === "Vector" ? b.bits[d] : b.bits[0]] })), y = s.map((b) => ({ ...b, kind: "Scalar", bits: [b.bits[d]] }));
      e.builtIn ? this.pushBuiltin(t.callee, p, y) : this.instantiate(
        e.index,
        new Map(a.map((b, S) => [b.name, p[S].bits])),
        new Map(u.map((b, S) => [b.name, y[S].bits]))
      );
    }
  }
  reduction(t, e, i) {
    if (t.each) {
      this.diagnostics.push(Xt("Each cannot target a reduction.", t.callee, "EACH_BLOCK"));
      return;
    }
    if (this.arity(t, e, i, 1, 1)) {
      if (e[0].kind !== "Vector" || i[0].kind !== "Scalar") {
        this.diagnostics.push(Xt("A reduction takes one Vector input and one Scalar output.", t.callee, "PORT_KIND"));
        return;
      }
      this.reduce(t.callee.name === "&" ? "and" : "or", e[0].bits, i[0].bits[0], t.callee);
    }
  }
  reduce(t, e, i, s) {
    if (e.length === 1) {
      this.push("wire", [e[0]], i, s);
      return;
    }
    const a = Math.floor(e.length / 2), u = a === 1 ? e[0] : (() => {
      const h = this.internal();
      return this.reduce(t, e.slice(0, a), h, s), h;
    })(), c = e.length - a === 1 ? e[a] : (() => {
      const h = this.internal();
      return this.reduce(t, e.slice(a), h, s), h;
    })();
    this.push(t, [u, c], i, s);
  }
  pushBuiltin(t, e, i) {
    this.push(
      t.name,
      e.map((s) => s.bits[0]),
      i[0].bits[0],
      t
    );
  }
  push(t, e, i, s) {
    if (this.nets[i].role === "input") {
      this.diagnostics.push(Xt(`Input bit "${this.nets[i].label}" is read-only.`, s, "WRITE_INPUT"));
      return;
    }
    if (this.nets[i].driver !== void 0) {
      this.diagnostics.push(Xt(`Signal bit "${this.nets[i].label}" can only be written once.`, s, "MULTIPLE_DRIVER"));
      return;
    }
    this.nets[i].driver = this.operations.length, this.operations.push({ kind: t, inputs: e, output: i });
  }
  finish() {
    this.nets.forEach((s) => {
      s.role === "output" && s.driver === void 0 && this.diagnostics.push(Xt(`Output bit "${s.label}" has no driver.`, { line: 1, column: 1, from: 0, to: 0 }, "UNDRIVEN")), s.role === "local" && s.read && s.driver === void 0 && this.diagnostics.push(Xt(`Local bit "${s.label}" is read but has no driver.`, { line: 1, column: 1, from: 0, to: 0 }, "UNDRIVEN"));
    });
    const t = new Array(this.nets.length).fill(0), e = [], i = (s) => {
      if (t[s] === 2) return;
      if (t[s] === 1) {
        const u = [...e.slice(e.indexOf(s)), s].map((c) => this.nets[c].label).join(" -> ");
        this.diagnostics.push(Xt(`Signal graph must be acyclic. Cycle: ${u}.`, { line: 1, column: 1, from: 0, to: 0 }, "COMBINATIONAL_CYCLE"));
        return;
      }
      t[s] = 1, e.push(s);
      const a = this.nets[s].driver;
      a !== void 0 && this.operations[a].inputs.forEach(i), e.pop(), t[s] = 2;
    };
    this.nets.forEach((s, a) => i(a));
  }
}
function mR(l) {
  const t = /* @__PURE__ */ new Map(), e = [];
  l.schemes.forEach((a, u) => {
    Jm[a.name.name] && e.push(Xt(`Scheme name "${a.name.name}" is reserved.`, a.name, "DUPLICATE_SCHEME")), t.has(a.name.name) ? e.push(Xt(`Duplicate scheme name "${a.name.name}".`, a.name, "DUPLICATE_SCHEME")) : t.set(a.name.name, u);
    const c = /* @__PURE__ */ new Set();
    [...a.inputs.items, ...a.outputs.items, ...a.locals].forEach((h) => {
      c.has(h.name) && e.push(Xt(`Signal "${h.name}" is declared more than once in scheme "${a.name.name}".`, h, "DUPLICATE_SIGNAL")), c.add(h.name), h.range && h.range.high - h.range.low + 1 > Pu && e.push(Xt(`Signal "${h.name}" is wider than the ${Pu} bit resource limit.`, h, "LIMIT"));
    });
  });
  const i = new Array(l.schemes.length).fill(0), s = (a) => {
    if (i[a] !== 2) {
      if (i[a] === 1) {
        e.push(Xt("Recursive scheme usage is not allowed.", l.schemes[a].name, "RECURSION"));
        return;
      }
      i[a] = 1, l.schemes[a].statements.forEach((u) => {
        const c = t.get(u.callee.name);
        c !== void 0 && s(c);
      }), i[a] = 2;
    }
  };
  return l.schemes.forEach((a, u) => s(u)), { names: t, diagnostics: e };
}
function pR(l) {
  const { names: t, diagnostics: e } = mR(l);
  if (e.length) return { circuit: null, diagnostics: e };
  for (let p = 0; p < l.schemes.length; p += 1) {
    const y = new Pb(l, t);
    y.instantiate(p, /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), !0), y.finish(), e.push(...y.diagnostics);
  }
  if (e.length) return { circuit: null, diagnostics: e };
  const i = new Pb(l, t), s = i.instantiate(0, /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), !0);
  if (i.finish(), i.diagnostics.length) return { circuit: null, diagnostics: i.diagnostics };
  const a = l.schemes[0], u = a.inputs.items.flatMap((p) => s.get(p.name).bits), c = a.outputs.items.flatMap((p) => s.get(p.name).bits), h = new Array(i.nets.length), d = (p) => {
    if (h[p] !== void 0) return h[p];
    const y = i.nets[p].driver, b = y === void 0 ? 0 : Math.max(0, ...i.operations[y].inputs.map(d)) + (/[not]|and|or/.test(i.operations[y].kind) && i.operations[y].kind !== "wire" ? 1 : 0);
    return h[p] = b, b;
  };
  return {
    circuit: {
      nets: i.nets,
      operations: i.operations,
      inputNets: u,
      outputNets: c,
      inputLabels: a.inputs.items.flatMap(pn),
      outputLabels: a.outputs.items.flatMap(pn),
      primitiveGateCount: i.operations.filter((p) => ["not", "and", "or"].includes(p.kind)).length,
      outputDepth: Math.max(0, ...c.map(d))
    },
    diagnostics: []
  };
}
function wa(l) {
  if (!l.trim())
    return {
      mainSchemeName: null,
      inputs: [],
      outputs: [],
      inputPorts: [],
      outputPorts: [],
      diagnostics: [Xt("File is empty. Add at least one scheme definition.", { line: 1, column: 1, from: 0, to: 0 }, "PARSE")],
      isValid: !1,
      parsed: null,
      circuit: null
    };
  try {
    const t = Zx(l), e = pR(t), i = t.schemes[0];
    return {
      mainSchemeName: i.name.name,
      inputs: i.inputs.items.flatMap(pn),
      outputs: i.outputs.items.flatMap(pn),
      inputPorts: Zb(i.inputs.items),
      outputPorts: Zb(i.outputs.items),
      diagnostics: e.diagnostics,
      isValid: e.diagnostics.length === 0,
      parsed: t,
      circuit: e.circuit
    };
  } catch (t) {
    return {
      mainSchemeName: null,
      inputs: [],
      outputs: [],
      inputPorts: [],
      outputPorts: [],
      diagnostics: [t.diagnostic],
      isValid: !1,
      parsed: null,
      circuit: null
    };
  }
}
function gR(l) {
  const t = wa(l);
  return t.isValid ? t.parsed : null;
}
function yR(l) {
  const t = wa(l);
  return t.isValid ? t.circuit : null;
}
function bR(l, t) {
  const e = wa(l), i = e.circuit;
  if (!e.isValid || !i) return null;
  const s = new Array(i.nets.length);
  i.inputNets.forEach((c, h) => {
    s[c] = t[i.inputLabels[h]] ?? 0;
  });
  const a = /* @__PURE__ */ new Set(), u = (c) => {
    if (s[c] !== void 0) return s[c];
    if (a.has(c)) return 0;
    a.add(c);
    const h = i.nets[c].driver, d = h === void 0 ? void 0 : i.operations[h], p = d?.inputs.map(u) ?? [], y = d ? d.kind === "one" ? 1 : d.kind === "zero" ? 0 : d.kind === "wire" ? p[0] : d.kind === "not" ? p[0] === 1 ? 0 : 1 : d.kind === "and" ? p[0] === 1 && p[1] === 1 ? 1 : 0 : p[0] === 1 || p[1] === 1 ? 1 : 0 : 0;
    return a.delete(c), s[c] = y, y;
  };
  return { outputs: Object.fromEntries(i.outputLabels.map((c, h) => [c, u(i.outputNets[h])])) };
}
function vR(l) {
  return l.schemes.map((t) => ({
    name: t.name.name,
    start: t.start,
    end: t.end,
    inputs: t.inputs.items.flatMap(pn),
    outputs: t.outputs.items.flatMap(pn),
    locals: t.locals.flatMap(pn),
    schemeNameRefs: [t.name, ...t.statements.map((e) => e.callee)].map((e) => ({
      name: e.name,
      from: e.from,
      to: e.to
    })),
    signalRefs: [
      ...t.inputs.items,
      ...t.outputs.items,
      ...t.locals,
      ...t.statements.flatMap((e) => [...e.inputs.items, ...e.outputs.items])
    ].map((e) => ({ name: e.name, from: e.from, to: e.to }))
  }));
}
function yc(l, t) {
  let e = [];
  try {
    e = vR(Zx(l));
  } catch {
    const a = /\bscheme\s*\(([^)]*)\)\s*([A-Za-z0-9_]+)\s*\(([^)]*)\)\s*:/g;
    let u;
    for (; u = a.exec(l); ) {
      const c = u.index, h = c + u[0].lastIndexOf(u[2]), d = (b) => Array.from(b.matchAll(/[A-Za-z0-9_]+(?:\s*\[[^\]]*\])?/g)).map((S) => S[0].replace(/\s*\[[^\]]*\]$/, "")), y = l.slice(
        a.lastIndex,
        l.indexOf(`
(`, a.lastIndex) === -1 ? l.length : l.indexOf(`
(`, a.lastIndex)
      ).match(/\blocal\s+([^\n(]+)/);
      e.push({
        name: u[2],
        start: c,
        end: l.length,
        inputs: d(u[1]),
        outputs: d(u[3]),
        locals: y ? d(y[1]) : [],
        schemeNameRefs: [{ name: u[2], from: h, to: h + u[2].length }],
        signalRefs: []
      });
    }
  }
  const i = e.slice(1).map((a) => a.name).filter((a, u, c) => !pc.includes(a) && c.indexOf(a) === u), s = [...e].reverse().find((a) => t >= a.start && t <= a.end) ?? null;
  return {
    helperSchemeNames: i,
    schemes: e,
    activeScheme: s,
    visibleSignals: s ? [.../* @__PURE__ */ new Set([...s.inputs, ...s.outputs, ...s.locals])] : []
  };
}
const SR = ["scheme", "local", "end", "each"], xR = {
  keyword: "cm-scheme-keyword",
  builtin: "cm-scheme-builtin",
  helper: "cm-scheme-helper",
  signal: "cm-scheme-signal",
  punctuation: "cm-scheme-punctuation",
  identifier: "cm-scheme-identifier",
  comment: "cm-scheme-comment"
};
function tp(l) {
  const t = [];
  let e = 0;
  for (; e < l.length; ) {
    const i = l[e];
    if (/\s/.test(i)) {
      e += 1;
      continue;
    }
    if (i === "#") {
      const s = e;
      for (; e < l.length && l[e] !== `
`; )
        e += 1;
      t.push({ type: "comment", value: l.slice(s, e), from: s, to: e });
      continue;
    }
    if (i === "(") {
      t.push({ type: "lparen", value: i, from: e, to: e + 1 }), e += 1;
      continue;
    }
    if (i === ")") {
      t.push({ type: "rparen", value: i, from: e, to: e + 1 }), e += 1;
      continue;
    }
    if (i === ":") {
      t.push({ type: "colon", value: i, from: e, to: e + 1 }), e += 1;
      continue;
    }
    if (i === "[") {
      t.push({ type: "lbracket", value: i, from: e, to: e + 1 }), e += 1;
      continue;
    }
    if (i === "]") {
      t.push({ type: "rbracket", value: i, from: e, to: e + 1 }), e += 1;
      continue;
    }
    if (i === "&" || i === "|") {
      t.push({ type: i === "&" ? "amp" : "pipe", value: i, from: e, to: e + 1 }), e += 1;
      continue;
    }
    if (/[A-Za-z0-9_]/.test(i)) {
      const s = e;
      for (; e < l.length && /[A-Za-z0-9_]/.test(l[e]); )
        e += 1;
      t.push({ type: "word", value: l.slice(s, e), from: s, to: e });
      continue;
    }
    e += 1;
  }
  return t;
}
function Ix(l, t) {
  const e = l.lastIndexOf(`
`, Math.max(t - 1, 0)) + 1, i = l.indexOf("#", e);
  return i >= e && i < t;
}
function wR(l) {
  const t = yc(l, 0), e = new Set(t.helperSchemeNames), i = /* @__PURE__ */ new Map();
  for (const s of t.schemes) {
    for (const a of s.schemeNameRefs)
      e.has(a.name) && i.set(`${a.from}:${a.to}`, "helper");
    for (const a of s.signalRefs)
      i.set(`${a.from}:${a.to}`, "signal");
  }
  return i;
}
function AR(l) {
  const t = wR(l);
  return tp(l).map((e) => {
    const i = `${e.from}:${e.to}`;
    let s = "identifier";
    return e.type === "comment" ? s = "comment" : e.type !== "word" ? s = "punctuation" : SR.includes(e.value) ? s = "keyword" : pc.includes(e.value) ? s = "builtin" : t.get(i) && (s = t.get(i)), {
      text: e.value,
      from: e.from,
      to: e.to,
      kind: s
    };
  });
}
function Fb(l) {
  const t = new Qi();
  for (const e of AR(l)) {
    const i = xR[e.kind];
    i && t.add(e.from, e.to, ft.mark({ class: i }));
  }
  return t.finish();
}
const CR = Pt.fromClass(
  class {
    decorations;
    constructor(l) {
      this.decorations = Fb(l.state.doc.toString());
    }
    update(l) {
      l.docChanged && (this.decorations = Fb(l.state.doc.toString()));
    }
  },
  {
    decorations: (l) => l.decorations
  }
);
function Px(l) {
  const t = /* @__PURE__ */ new Set();
  return l.filter((e) => {
    const i = `${e.type}:${e.label}`;
    return t.has(i) ? !1 : (t.add(i), !0);
  });
}
function ep(l, t) {
  let e = t;
  for (; e > 0 && /[A-Za-z0-9_]/.test(l[e - 1]); )
    e -= 1;
  return { from: e, text: l.slice(e, t) };
}
function kR(l, t) {
  for (let e = l.length - 1; e >= 0; e -= 1)
    if (l[e].to <= t)
      return l[e];
  return null;
}
function MR(l, t) {
  const e = l.lastIndexOf(`
`, Math.max(t - 1, 0)) + 1;
  return l.slice(e, t).trim() === "";
}
function gu(l, t) {
  if (l[t]?.type !== "lparen")
    return null;
  let e = t + 1;
  for (; e < l.length && l[e].type !== "rparen"; ) {
    if (l[e].type !== "word")
      return null;
    e += 1;
  }
  return l[e]?.type === "rparen" ? e + 1 : null;
}
function TR(l, t) {
  const e = tp(l).filter((h) => h.type !== "comment" && h.to <= t), i = MR(l, t);
  let s = 0, a = "top-level", u = !1, c = !1;
  for (; ; ) {
    if (s >= e.length)
      return a === "local-name" && i && c ? { kind: "body-start", canDeclareLocal: !1 } : a === "body-start" ? { kind: "body-start", canDeclareLocal: u } : a === "top-level" ? { kind: "top-level" } : a === "scheme-input-list" ? { kind: "scheme-input-list" } : a === "scheme-name" ? { kind: "scheme-name" } : a === "scheme-output-list" ? { kind: "scheme-output-list" } : a === "scheme-colon" ? { kind: "scheme-colon" } : a === "local-name" ? { kind: "local-name" } : a === "statement-input-list" ? { kind: "statement-input-list" } : a === "statement-callee" ? { kind: "statement-callee" } : { kind: "statement-output-list" };
    if (a === "top-level") {
      const d = e[s];
      if (d.type !== "word" || d.value !== "scheme")
        return null;
      a = "scheme-input-list", s += 1;
      continue;
    }
    if (a === "scheme-input-list") {
      const d = gu(e, s);
      if (d === null)
        return { kind: "scheme-input-list" };
      a = "scheme-name", s = d;
      continue;
    }
    if (a === "scheme-name") {
      if (e[s]?.type !== "word")
        return { kind: "scheme-name" };
      a = "scheme-output-list", s += 1;
      continue;
    }
    if (a === "scheme-output-list") {
      const d = gu(e, s);
      if (d === null)
        return { kind: "scheme-output-list" };
      a = "scheme-colon", s = d;
      continue;
    }
    if (a === "scheme-colon") {
      if (e[s]?.type !== "colon")
        return { kind: "scheme-colon" };
      a = "body-start", u = !0, s += 1;
      continue;
    }
    if (a === "body-start") {
      const d = e[s];
      if (d.type === "word" && d.value === "end") {
        a = "top-level", u = !1, c = !1, s += 1;
        continue;
      }
      if (u && d.type === "word" && d.value === "local") {
        a = "local-name", u = !1, c = !1, s += 1;
        continue;
      }
      a = "statement-input-list";
      continue;
    }
    if (a === "local-name") {
      const d = e[s];
      if (d.type === "word" && d.value !== "end") {
        c = !0, s += 1;
        continue;
      }
      if (d.type === "lparen") {
        a = "statement-input-list";
        continue;
      }
      if (d.type === "word" && d.value === "end") {
        a = "top-level", c = !1, s += 1;
        continue;
      }
      return { kind: "local-name" };
    }
    if (a === "statement-input-list") {
      const d = gu(e, s);
      if (d === null)
        return { kind: "statement-input-list" };
      a = "statement-callee", s = d;
      continue;
    }
    if (a === "statement-callee") {
      if (e[s]?.type !== "word")
        return { kind: "statement-callee" };
      a = "statement-output-list", s += 1;
      continue;
    }
    const h = gu(e, s);
    if (h === null)
      return { kind: "statement-output-list" };
    a = "body-start", u = !1, s = h;
  }
}
function ER(l, t, e) {
  if (!e)
    return null;
  const i = ep(l, t), s = kR(tp(l), i.from), a = yc(l, t), u = a.activeScheme?.start !== void 0 ? l.indexOf(":", a.activeScheme.start) : -1;
  return s?.type === "colon" && e.kind === "statement-input-list" ? { kind: "body-start", canDeclareLocal: !0 } : u !== -1 && i.from > u && e.kind === "scheme-input-list" ? { kind: "statement-input-list" } : e;
}
function DR(l, t) {
  const e = yc(l, t), i = [{ label: "scheme", type: "keyword", detail: "Start a new scheme definition" }];
  e.activeScheme && (i.push({ label: "(", type: "text", detail: "Start a signal list" }), i.push({ label: "end", type: "keyword", detail: "Finish the current scheme" }), i.push({ label: "local", type: "keyword", detail: "Declare local signals in this scheme" }));
  for (const s of pc)
    i.push({ label: s, type: "function", detail: "Built-in scheme" });
  for (const s of e.helperSchemeNames)
    i.push({ label: s, type: "function", detail: "Helper scheme from this file" });
  for (const s of e.visibleSignals)
    i.push({ label: s, type: "variable", detail: "Signal in the current scheme" });
  return Px(i);
}
function OR(l, t) {
  if (Ix(l, t))
    return [];
  const e = yc(l, t), i = ep(l, t), s = ER(l, t, TR(l, i.from)), a = [], u = (p, y) => {
    a.push({ label: p, type: "keyword", detail: y });
  }, c = (p, y) => {
    a.push({ label: p, type: "function", detail: y });
  }, h = (p, y) => {
    a.push({ label: p, type: "variable", detail: y });
  }, d = (p, y) => {
    a.push({ label: p, type: "text", detail: y });
  };
  if (!s)
    return [];
  if (s.kind === "top-level" && u("scheme", "Start a new scheme definition"), s.kind === "scheme-input-list" && d("(", "Start the input signal list"), s.kind === "scheme-output-list" && d("(", "Start the output signal list"), s.kind === "scheme-colon" && d(":", "Finish the scheme header"), s.kind === "body-start" && (d("(", "Start a statement"), u("end", "Finish the current scheme"), s.canDeclareLocal && u("local", "Declare local signals in this scheme")), s.kind === "statement-input-list") {
    d("(", "Start the input signal list");
    for (const p of e.visibleSignals)
      h(p, "Signal in the current scheme");
  }
  if (s.kind === "statement-callee") {
    for (const p of pc)
      c(p, "Built-in scheme");
    for (const p of e.helperSchemeNames)
      c(p, "Helper scheme from this file");
  }
  if (s.kind === "statement-output-list") {
    d("(", "Start the output signal list");
    const p = e.activeScheme ? [...e.activeScheme.outputs, ...e.activeScheme.locals] : [];
    for (const y of Array.from(new Set(p)))
      h(y, "Writable signal in the current scheme");
  }
  return Px(a);
}
function $b(l) {
  return {
    label: l.label,
    type: l.type,
    detail: l.detail
  };
}
function RR(l) {
  if (Ix(l.state.doc.toString(), l.pos))
    return null;
  const t = l.state.doc.toString(), e = ep(t, l.pos);
  let i = OR(t, l.pos).filter((s) => s.label.startsWith(e.text)).map($b);
  return i.length === 0 && l.explicit && (i = DR(t, l.pos).filter((s) => s.label.startsWith(e.text)).map($b)), i.length === 0 && !l.explicit ? null : {
    from: e.from,
    options: i,
    validFor: /^\w*$/
  };
}
function BR() {
  return [
    tt.baseTheme({
      ".cm-scheme-keyword": { color: "#0f766e", fontWeight: "700" },
      ".cm-scheme-builtin": { color: "#1d4ed8", fontWeight: "600" },
      ".cm-scheme-helper": { color: "#7c3aed", fontWeight: "600" },
      ".cm-scheme-signal": { color: "#b45309" },
      ".cm-scheme-punctuation": { color: "#475569" },
      ".cm-scheme-identifier": { color: "#111827" },
      ".cm-scheme-comment": { color: "#64748b", fontStyle: "italic" }
    }),
    CR,
    il.highest(
      Ma.of([
        { key: "Tab", run: Hx },
        { key: "Enter", run: hm }
      ])
    ),
    jx({ interactionDelay: 0, override: [RR] })
  ];
}
const Fx = 92, $x = 56, NR = 164, LR = 88, yu = 30, zR = {
  wire: 0,
  not: 1,
  and: 2,
  or: 2
};
function bd(l, t) {
  const e = l.schemes.find((i) => i.name.name === t);
  if (!e)
    throw new Error(`Scheme ${t} was not found.`);
  return e;
}
function HR(l) {
  return l === "and" || l === "or" || l === "not" || l === "wire";
}
function _R(l) {
  const t = yR(l);
  if (t && /[\[\]&|]|\beach\b/.test(l))
    return UR(t);
  const e = gR(l);
  if (!e?.schemes[0])
    return null;
  const i = [], s = [], a = [];
  let u = 1;
  const c = (k) => `${k}-${u++}`, h = (k) => {
    const O = c("node");
    return i.push({ ...k, id: O, x: 0, y: 0 }), O;
  }, d = (k, O) => {
    s.push({ id: c("wire"), from: k, to: O });
  }, p = (k, O) => {
    const U = i.length, V = Object.fromEntries(
      k.inputs.items.map((R) => [
        R.name,
        h({
          kind: "input",
          label: R.name,
          inputCount: O ? 0 : 1,
          isSource: O,
          inputName: O ? R.name : void 0
        })
      ])
    ), Z = Object.fromEntries(
      k.outputs.items.map((R) => [
        R.name,
        h({ kind: "output", label: R.name, inputCount: 1, isSource: !1 })
      ])
    ), T = new Map(Object.entries(V)), H = [];
    for (const R of k.statements) {
      if (HR(R.callee.name)) {
        const K = h({
          kind: "gate",
          label: R.callee.name.toUpperCase(),
          gate: R.callee.name,
          inputCount: R.inputs.items.length,
          isSource: !1
        });
        R.outputs.items.forEach((rt) => T.set(rt.name, K)), H.push({ inputIds: R.inputs.items.map(() => K), outputIds: R.outputs.items.map(() => K) });
        continue;
      }
      if (R.callee.name === "zero" || R.callee.name === "one") {
        const K = R.callee.name === "one" ? 1 : 0, rt = h({ kind: "constant", label: String(K), value: K, inputCount: 0, isSource: !0 });
        R.outputs.items.forEach((ot) => T.set(ot.name, rt)), H.push({ inputIds: [], outputIds: R.outputs.items.map(() => rt) });
        continue;
      }
      const P = p(bd(e, R.callee.name), !1);
      R.outputs.items.forEach((K, rt) => T.set(K.name, P.outputIds[bd(e, R.callee.name).outputs.items[rt].name])), H.push({
        inputIds: bd(e, R.callee.name).inputs.items.map((K) => P.inputIds[K.name]),
        outputIds: R.outputs.items.map((K) => T.get(K.name))
      });
    }
    for (const R of [...k.locals, ...k.outputs.items]) {
      if (T.has(R.name))
        continue;
      const P = h({ kind: "constant", label: "0", value: 0, inputCount: 0, isSource: !0 });
      T.set(R.name, P);
    }
    if (k.statements.forEach((R, P) => {
      const K = H[P];
      R.inputs.items.forEach((rt, ot) => {
        const et = T.get(rt.name), ht = K.inputIds[ot];
        et && ht && d(et, ht);
      });
    }), k.outputs.items.forEach((R) => {
      const P = T.get(R.name);
      P && d(P, Z[R.name]);
    }), !O) {
      const R = i.slice(U).map((P) => P.id);
      a.push({ id: c("frame"), label: k.name.name, nodeIds: R, x: 0, y: 0, width: 0, height: 0 });
    }
    return { inputIds: V, outputIds: Z };
  }, y = e.schemes[0], b = p(y, !0), S = Jx(i, s), w = VR(a, S), A = tw(S, w);
  return { nodes: S, wires: s, frames: w, inputNodeIds: b.inputIds, bounds: A };
}
function UR(l) {
  const t = [], e = [], i = {}, s = /* @__PURE__ */ new Map();
  let a = 1;
  const u = (p) => `${p}-${a++}`, c = (p) => {
    const y = u("node");
    return t.push({ ...p, id: y, x: 0, y: 0 }), y;
  }, h = (p, y) => e.push({ id: u("wire"), from: p, to: y });
  l.inputNets.forEach((p, y) => {
    const b = c({ kind: "input", label: l.inputLabels[y], inputCount: 0, isSource: !0, inputName: l.inputLabels[y] });
    s.set(p, b), i[l.inputLabels[y]] = b;
  }), l.operations.forEach((p) => {
    const y = p.kind === "zero" || p.kind === "one" ? c({ kind: "constant", label: p.kind === "one" ? "1" : "0", value: p.kind === "one" ? 1 : 0, inputCount: 0, isSource: !0 }) : c({ kind: "gate", label: p.kind.toUpperCase(), gate: p.kind, inputCount: p.inputs.length, isSource: !1 });
    s.set(p.output, y);
  }), l.operations.forEach((p) => {
    const y = s.get(p.output);
    p.inputs.forEach((b) => h(s.get(b), y));
  }), l.outputNets.forEach((p, y) => {
    const b = c({ kind: "output", label: l.outputLabels[y], inputCount: 1, isSource: !1 }), S = s.get(p);
    S && h(S, b);
  });
  const d = Jx(t, e);
  return { nodes: d, wires: e, frames: [], inputNodeIds: i, bounds: tw(d, []) };
}
function Jx(l, t) {
  const e = /* @__PURE__ */ new Map();
  for (const c of l)
    e.set(c.id, []);
  for (const c of t)
    e.get(c.to)?.push(c.from);
  new Map(l.map((c) => [c.id, c]));
  const i = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), a = (c) => {
    if (i.has(c))
      return i.get(c);
    if (s.has(c))
      return 0;
    s.add(c);
    const h = Math.max(0, ...(e.get(c) ?? []).map((d) => a(d) + 1));
    return s.delete(c), i.set(c, h), h;
  }, u = /* @__PURE__ */ new Map();
  for (const c of l) {
    const h = a(c.id), d = u.get(h) ?? [];
    d.push(c), u.set(h, d);
  }
  return l.map((c) => {
    const d = u.get(i.get(c.id) ?? 0).findIndex((p) => p.id === c.id);
    return { ...c, x: 60 + (i.get(c.id) ?? 0) * NR, y: 60 + d * LR };
  });
}
function VR(l, t) {
  const e = new Map(t.map((i) => [i.id, i]));
  return l.map((i) => {
    const s = i.nodeIds.map((d) => e.get(d)).filter((d) => !!d), a = Math.min(...s.map((d) => d.x)), u = Math.min(...s.map((d) => d.y)), c = Math.max(...s.map((d) => d.x + Fx)), h = Math.max(...s.map((d) => d.y + $x));
    return {
      ...i,
      x: a - yu,
      y: u - yu - 18,
      width: c - a + yu * 2,
      height: h - u + yu * 2 + 18
    };
  }).sort((i, s) => s.nodeIds.length - i.nodeIds.length);
}
function tw(l, t) {
  const e = Math.max(...l.map((s) => s.x + Fx), ...t.map((s) => s.x + s.width), 600), i = Math.max(...l.map((s) => s.y + $x), ...t.map((s) => s.y + s.height), 360);
  return { x: 0, y: 0, width: e + 60, height: i + 60 };
}
function qR(l, t) {
  const e = new Map(l.nodes.map((y) => [y.id, y])), i = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  for (const y of l.wires)
    i.set(y.from, [...i.get(y.from) ?? [], y]), s.set(y.to, [...s.get(y.to) ?? [], y]);
  const a = [], u = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Set();
  let h = 0;
  const d = (y) => a.push({ ...y, order: h++ }), p = (y, b, S) => {
    for (const w of i.get(y) ?? [])
      d({ time: S, target: "wire", id: w.id, value: b });
  };
  for (const y of l.nodes) {
    if (!y.isSource)
      continue;
    const b = y.kind === "constant" ? y.value ?? 0 : t[y.inputName ?? ""] ?? 0;
    d({ time: 0, target: "node", id: y.id, value: b });
  }
  for (let y = 0; y < a.length; y += 1) {
    a.sort((U, V) => U.time - V.time || U.order - V.order);
    const b = a[y];
    if (b.target === "node") {
      p(b.id, b.value, b.time);
      continue;
    }
    const S = l.wires.find((U) => U.id === b.id), w = e.get(S.to);
    if (w.kind !== "gate") {
      d({ time: b.time, target: "node", id: w.id, value: b.value });
      continue;
    }
    const A = u.get(w.id) ?? /* @__PURE__ */ new Map();
    if (A.set(S.id, b.value), u.set(w.id, A), A.size < w.inputCount || c.has(w.id))
      continue;
    c.add(w.id);
    const k = (s.get(w.id) ?? []).map((U) => A.get(U.id) ?? 0), O = w.gate === "wire" ? k[0] ?? 0 : w.gate === "not" ? k[0] === 1 ? 0 : 1 : w.gate === "and" ? k.every((U) => U === 1) ? 1 : 0 : k.some((U) => U === 1) ? 1 : 0;
    d({ time: b.time + zR[w.gate], target: "node", id: w.id, value: O });
  }
  return a.sort((y, b) => y.time - b.time || y.order - b.order).map(({ order: y, ...b }) => b);
}
const ew = { 0: "#f87171", 1: "#4ade80" }, sa = 1200, Ju = 700;
function Jb(l) {
  const t = Math.max(0.12, Math.min(1.1, (sa - 96) / l.bounds.width, (Ju - 96) / l.bounds.height));
  return {
    scale: t,
    x: (sa - l.bounds.width * t) / 2 - l.bounds.x * t,
    y: (Ju - l.bounds.height * t) / 2 - l.bounds.y * t
  };
}
function pm(l) {
  return l === void 0 ? "#101827" : ew[l];
}
function jR(l, t) {
  const e = l.x + 92, i = l.y + 28, s = t.x, a = t.y + 28, u = Math.max(36, Math.abs(s - e) * 0.45);
  return `M ${e} ${i} C ${e + u} ${i}, ${s - u} ${a}, ${s} ${a}`;
}
function YR({ node: l, value: t }) {
  const e = pm(t), i = { fill: e, stroke: "#cbd5e1", strokeWidth: 2 };
  return l.gate === "wire" ? /* @__PURE__ */ Q.jsxs(Q.Fragment, { children: [
    /* @__PURE__ */ Q.jsx("rect", { ...i, height: "28", rx: "6", width: "68", x: l.x + 8, y: l.y + 14 }),
    /* @__PURE__ */ Q.jsx("text", { className: "schemio-visualizer__gate-text", x: l.x + 42, y: l.y + 32, children: "WIRE" })
  ] }) : l.gate === "not" ? /* @__PURE__ */ Q.jsxs(Q.Fragment, { children: [
    /* @__PURE__ */ Q.jsx("polygon", { ...i, points: `${l.x + 10},${l.y + 5} ${l.x + 10},${l.y + 51} ${l.x + 56},${l.y + 28}` }),
    /* @__PURE__ */ Q.jsx("circle", { cx: l.x + 63, cy: l.y + 28, fill: e, r: "6", stroke: "#cbd5e1", strokeWidth: "2" }),
    /* @__PURE__ */ Q.jsx("text", { className: "schemio-visualizer__gate-text", x: l.x + 29, y: l.y + 32, children: "NOT" })
  ] }) : l.gate === "and" ? /* @__PURE__ */ Q.jsxs(Q.Fragment, { children: [
    /* @__PURE__ */ Q.jsx("path", { ...i, d: `M ${l.x + 7} ${l.y + 4} H ${l.x + 46} A 24 24 0 0 1 ${l.x + 46} ${l.y + 52} H ${l.x + 7} Z` }),
    /* @__PURE__ */ Q.jsx("text", { className: "schemio-visualizer__gate-text", x: l.x + 31, y: l.y + 32, children: "AND" })
  ] }) : /* @__PURE__ */ Q.jsxs(Q.Fragment, { children: [
    /* @__PURE__ */ Q.jsx("path", { ...i, d: `M ${l.x + 7} ${l.y + 4} Q ${l.x + 28} ${l.y + 28} ${l.x + 7} ${l.y + 52} Q ${l.x + 46} ${l.y + 52} ${l.x + 76} ${l.y + 28} Q ${l.x + 46} ${l.y + 4} ${l.x + 7} ${l.y + 4} Z` }),
    /* @__PURE__ */ Q.jsx("path", { d: `M ${l.x + 7} ${l.y + 4} Q ${l.x + 24} ${l.y + 28} ${l.x + 7} ${l.y + 52}`, fill: "none", stroke: "#cbd5e1", strokeWidth: "2" }),
    /* @__PURE__ */ Q.jsx("text", { className: "schemio-visualizer__gate-text", x: l.x + 36, y: l.y + 32, children: "OR" })
  ] });
}
function GR({ node: l, value: t }) {
  let e;
  return l.kind === "gate" ? e = /* @__PURE__ */ Q.jsx(YR, { node: l, value: t }) : l.kind === "constant" ? e = /* @__PURE__ */ Q.jsxs(Q.Fragment, { children: [
    /* @__PURE__ */ Q.jsx("circle", { cx: l.x + 28, cy: l.y + 28, fill: pm(t), r: "24", stroke: "#cbd5e1", strokeWidth: "2" }),
    /* @__PURE__ */ Q.jsx("text", { className: "schemio-visualizer__constant-text", x: l.x + 28, y: l.y + 34, children: l.label })
  ] }) : e = /* @__PURE__ */ Q.jsxs(Q.Fragment, { children: [
    /* @__PURE__ */ Q.jsx("rect", { className: "schemio-visualizer__port", fill: pm(t), height: "42", rx: "8", width: "82", x: l.x + 5, y: l.y + 7 }),
    /* @__PURE__ */ Q.jsx("text", { className: "schemio-visualizer__port-text", x: l.x + 46, y: l.y + 33, children: l.label })
  ] }), /* @__PURE__ */ Q.jsx("g", { "data-node-id": l.id, "data-node-kind": l.kind, children: e });
}
function XR({ model: l, inputs: t, testName: e, onClose: i }) {
  const [s, a] = Tt.useState(120), [u, c] = Tt.useState({}), [h, d] = Tt.useState({}), [p, y] = Tt.useState(() => Jb(l)), [b, S] = Tt.useState(!1), w = Tt.useRef([]), A = Tt.useRef(null), k = Tt.useCallback(() => {
    w.current.forEach((T) => window.clearTimeout(T)), w.current = [];
  }, []), O = Tt.useCallback(() => {
    k(), c({}), d({}), S(!1);
  }, [k]), U = Tt.useCallback(() => y(Jb(l)), [l]);
  Tt.useEffect(() => {
    O(), U();
  }, [U, O]), Tt.useEffect(() => {
    const T = (H) => {
      H.key === "Escape" && i();
    };
    return window.addEventListener("keydown", T), () => {
      window.removeEventListener("keydown", T), k();
    };
  }, [k, i]);
  const V = () => {
    O(), S(!0);
    const T = qR(l, t), H = T.at(-1)?.time ?? 0;
    for (const R of T)
      w.current.push(
        window.setTimeout(() => {
          R.target === "node" ? c((P) => ({ ...P, [R.id]: R.value })) : d((P) => ({ ...P, [R.id]: R.value }));
        }, R.time * s)
      );
    w.current.push(window.setTimeout(() => S(!1), H * s + 180));
  }, Z = new Map(l.nodes.map((T) => [T.id, T]));
  return /* @__PURE__ */ Q.jsx("div", { className: "schemio-visualizer", role: "dialog", "aria-label": `Signal visualizer for ${e}`, "aria-modal": "true", children: /* @__PURE__ */ Q.jsxs("div", { className: "schemio-visualizer__panel", children: [
    /* @__PURE__ */ Q.jsxs("header", { className: "schemio-visualizer__header", children: [
      /* @__PURE__ */ Q.jsxs("div", { children: [
        /* @__PURE__ */ Q.jsx("h3", { children: "Signal visualizer" }),
        /* @__PURE__ */ Q.jsxs("p", { children: [
          e,
          ". Black means the signal has not reached that part of the scheme yet."
        ] })
      ] }),
      /* @__PURE__ */ Q.jsx("button", { className: "schemio-visualizer__close", onClick: i, type: "button", children: "Close" })
    ] }),
    /* @__PURE__ */ Q.jsxs("div", { className: "schemio-visualizer__controls", children: [
      /* @__PURE__ */ Q.jsx("button", { className: "schemio-visualizer__primary", disabled: b, onClick: V, type: "button", children: "Simulate" }),
      /* @__PURE__ */ Q.jsx("button", { onClick: O, type: "button", children: "Reset" }),
      /* @__PURE__ */ Q.jsx("button", { onClick: U, type: "button", children: "Fit diagram" }),
      /* @__PURE__ */ Q.jsxs("label", { children: [
        "Transistor delay: ",
        /* @__PURE__ */ Q.jsxs("strong", { children: [
          s,
          " ms"
        ] }),
        /* @__PURE__ */ Q.jsx("input", { "aria-label": "Transistor delay", max: "400", min: "40", onChange: (T) => a(Number(T.target.value)), step: "10", type: "range", value: s })
      ] })
    ] }),
    /* @__PURE__ */ Q.jsx(
      "svg",
      {
        className: "schemio-visualizer__canvas",
        onPointerDown: (T) => {
          A.current = { pointerId: T.pointerId, x: T.clientX, y: T.clientY }, T.currentTarget.setPointerCapture(T.pointerId);
        },
        onPointerMove: (T) => {
          if (!A.current || A.current.pointerId !== T.pointerId)
            return;
          const H = T.currentTarget.getBoundingClientRect(), R = sa / H.width, P = (T.clientX - A.current.x) * R, K = (T.clientY - A.current.y) * R;
          A.current = { ...A.current, x: T.clientX, y: T.clientY }, y((rt) => ({ ...rt, x: rt.x + P, y: rt.y + K }));
        },
        onPointerUp: () => {
          A.current = null;
        },
        onWheel: (T) => {
          const H = T.currentTarget.getBoundingClientRect(), R = (T.clientX - H.left) / H.width * sa, P = (T.clientY - H.top) / H.height * Ju;
          y((K) => {
            const rt = Math.max(0.08, Math.min(3, K.scale * (T.deltaY < 0 ? 1.12 : 0.88)));
            return {
              scale: rt,
              x: R - (R - K.x) * rt / K.scale,
              y: P - (P - K.y) * rt / K.scale
            };
          });
        },
        viewBox: `0 0 ${sa} ${Ju}`,
        children: /* @__PURE__ */ Q.jsxs("g", { transform: `translate(${p.x} ${p.y}) scale(${p.scale})`, children: [
          l.frames.map((T) => /* @__PURE__ */ Q.jsxs("g", { children: [
            /* @__PURE__ */ Q.jsx("rect", { className: "schemio-visualizer__frame", height: T.height, rx: "14", width: T.width, x: T.x, y: T.y }),
            /* @__PURE__ */ Q.jsx("text", { className: "schemio-visualizer__frame-label", x: T.x + 12, y: T.y + 20, children: T.label })
          ] }, T.id)),
          l.wires.map((T) => {
            const H = h[T.id];
            return /* @__PURE__ */ Q.jsx("path", { className: H === void 0 ? "schemio-visualizer__wire" : "schemio-visualizer__wire schemio-visualizer__wire--active", d: jR(Z.get(T.from), Z.get(T.to)), stroke: H === void 0 ? "#334155" : ew[H] }, T.id);
          }),
          l.nodes.map((T) => /* @__PURE__ */ Q.jsx(GR, { node: T, value: u[T.id] }, T.id))
        ] })
      }
    ),
    /* @__PURE__ */ Q.jsx("p", { className: "schemio-visualizer__hint", children: "Scroll to zoom. Drag the diagram to move around." })
  ] }) });
}
function tv(l, t, e) {
  if (!e)
    return t;
  try {
    return window.localStorage.getItem(l) ?? t;
  } catch {
    return t;
  }
}
function WR(l, t, e) {
  if (e)
    try {
      window.localStorage.setItem(l, t);
    } catch {
    }
}
function KR(l, t) {
  if (t)
    try {
      window.localStorage.removeItem(l);
    } catch {
    }
}
function QR(l, t, e) {
  return `Line ${l}, column ${t}: ${e}`;
}
function vd(l, t) {
  return Object.fromEntries(l.map((e) => [e, t[e] ?? 0]));
}
function ZR({ initialSource: l, storageKey: t, persist: e, readOnly: i, onSourceChange: s, languageVersion: a = "scalar-v1" }) {
  const [u, c] = Tt.useState(() => tv(t, l, e)), [h, d] = Tt.useState([{}]), [p, y] = Tt.useState(null), b = Tt.useMemo(() => wa(u), [u]), S = Tt.useMemo(() => b.isValid ? _R(u) : null, [b.isValid, u]), w = Tt.useMemo(
    () => b.isValid ? h.map((T) => bR(u, T)) : [],
    [b.isValid, u, h]
  ), A = Tt.useMemo(() => [...BR(), tt.lineWrapping], []);
  Tt.useEffect(() => {
    c(tv(t, l, e));
  }, [l, e, t]), Tt.useEffect(() => {
    d((T) => T.map((H) => vd(b.inputs, H)));
  }, [b.inputs]);
  const k = (T) => {
    c(T), WR(t, T, e), s(T, wa(T).isValid);
  }, O = () => {
    KR(t, e), k(l);
  }, U = () => {
    d((T) => [...T, vd(b.inputs, {})]);
  }, V = (T) => {
    d((H) => H.filter((R, P) => P !== T));
  }, Z = (T, H) => {
    d(
      (R) => R.map(
        (P, K) => K === T ? { ...P, [H]: P[H] === 1 ? 0 : 1 } : P
      )
    );
  };
  return /* @__PURE__ */ Q.jsxs("section", { className: "schemio-playground", "aria-label": "Schemio playground", children: [
    /* @__PURE__ */ Q.jsxs("header", { className: "schemio-playground__header", children: [
      /* @__PURE__ */ Q.jsxs("div", { children: [
        /* @__PURE__ */ Q.jsx("h2", { children: "Schemio playground" }),
        /* @__PURE__ */ Q.jsx("p", { children: a === "vectors-v1" ? "Vectors-v1: bundles are shown as high-to-low bit controls." : "The first scheme is the main scheme. Change inputs to see outputs immediately." })
      ] }),
      i ? null : /* @__PURE__ */ Q.jsx("button", { className: "schemio-playground__reset", onClick: O, type: "button", children: "Reset saved code" })
    ] }),
    /* @__PURE__ */ Q.jsx("div", { className: "schemio-playground__editor", children: /* @__PURE__ */ Q.jsx(
      Qx,
      {
        "aria-label": "Schemio code editor",
        basicSetup: { foldGutter: !1, highlightActiveLine: !0 },
        editable: !i,
        extensions: A,
        minHeight: "4.8rem",
        onChange: k,
        value: u
      }
    ) }),
    b.diagnostics.length > 0 ? /* @__PURE__ */ Q.jsxs("section", { className: "schemio-playground__diagnostics", "aria-live": "polite", children: [
      /* @__PURE__ */ Q.jsx("h3", { children: "Diagnostics" }),
      /* @__PURE__ */ Q.jsx("ul", { children: b.diagnostics.map((T, H) => /* @__PURE__ */ Q.jsx("li", { children: QR(T.line, T.column, T.message) }, `${T.line}:${T.column}:${H}`)) })
    ] }) : null,
    /* @__PURE__ */ Q.jsxs("section", { className: "schemio-playground__debugger", children: [
      /* @__PURE__ */ Q.jsxs("div", { className: "schemio-playground__debugger-title", children: [
        /* @__PURE__ */ Q.jsx("h3", { children: "Live debugger" }),
        /* @__PURE__ */ Q.jsx("p", { children: b.mainSchemeName ? `Main scheme: ${b.mainSchemeName}` : "Main scheme is not available yet." })
      ] }),
      b.isValid ? /* @__PURE__ */ Q.jsxs(Q.Fragment, { children: [
        /* @__PURE__ */ Q.jsxs("div", { className: "schemio-playground__test-actions", children: [
          /* @__PURE__ */ Q.jsx("h4", { children: "Test cases" }),
          /* @__PURE__ */ Q.jsx("button", { className: "schemio-playground__add-test", onClick: U, type: "button", children: "Add test" })
        ] }),
        /* @__PURE__ */ Q.jsxs("div", { className: "schemio-playground__test-header", "aria-hidden": "true", children: [
          /* @__PURE__ */ Q.jsx("span", { children: "Test" }),
          /* @__PURE__ */ Q.jsx("span", { children: "Inputs" }),
          /* @__PURE__ */ Q.jsx("span", { children: "Outputs" })
        ] }),
        /* @__PURE__ */ Q.jsx("div", { className: "schemio-playground__test-list", children: h.map((T, H) => /* @__PURE__ */ Q.jsxs("div", { className: "schemio-playground__test-case", children: [
          /* @__PURE__ */ Q.jsxs("span", { className: "schemio-playground__test-number", children: [
            "Test ",
            H + 1
          ] }),
          /* @__PURE__ */ Q.jsx("div", { className: "schemio-playground__signal-list", "aria-label": `Test ${H + 1} inputs`, children: b.inputs.map((R) => /* @__PURE__ */ Q.jsxs(
            "button",
            {
              "aria-label": `Test ${H + 1}: ${R} ${T[R] ?? 0}`,
              className: T[R] === 1 ? "schemio-playground__bit schemio-playground__bit--on" : "schemio-playground__bit",
              onClick: () => Z(H, R),
              type: "button",
              children: [
                /* @__PURE__ */ Q.jsx("span", { children: R }),
                /* @__PURE__ */ Q.jsx("strong", { children: T[R] ?? 0 })
              ]
            },
            R
          )) }),
          /* @__PURE__ */ Q.jsx("div", { className: "schemio-playground__signal-list", "aria-label": `Test ${H + 1} outputs`, children: b.outputs.map((R) => /* @__PURE__ */ Q.jsxs(
            "div",
            {
              "aria-label": `Test ${H + 1}: ${R} ${w[H]?.outputs[R] ?? 0}`,
              className: "schemio-playground__bit schemio-playground__output",
              children: [
                /* @__PURE__ */ Q.jsx("span", { children: R }),
                /* @__PURE__ */ Q.jsx("strong", { children: w[H]?.outputs[R] ?? 0 })
              ]
            },
            R
          )) }),
          h.length > 1 ? /* @__PURE__ */ Q.jsx("button", { "aria-label": `Remove test ${H + 1}`, className: "schemio-playground__remove-test", onClick: () => V(H), type: "button", children: "Remove" }) : null,
          S ? /* @__PURE__ */ Q.jsx(
            "button",
            {
              "aria-label": `Visualize test ${H + 1}`,
              className: "schemio-playground__visualize-test",
              onClick: () => y({ inputs: vd(b.inputs, T), name: `Test ${H + 1}` }),
              type: "button",
              children: "Visualize"
            }
          ) : null
        ] }, H)) })
      ] }) : /* @__PURE__ */ Q.jsx("p", { className: "schemio-playground__blocked", children: "Fix the errors before the debugger can run." })
    ] }),
    p && S ? /* @__PURE__ */ Q.jsx(XR, { inputs: p.inputs, model: S, onClose: () => y(null), testName: p.name }) : null
  ] });
}
function FR(l, t) {
  const e = NA.createRoot(l);
  return e.render(/* @__PURE__ */ Q.jsx(ZR, { ...t })), { unmount: () => e.unmount() };
}
export {
  FR as mountSchemioPlayground
};
