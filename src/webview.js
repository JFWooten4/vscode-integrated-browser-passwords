var Ex = Object.create;
var ip = Object.defineProperty;
var wx = Object.getOwnPropertyDescriptor;
var Tx = Object.getOwnPropertyNames;
var Ox = Object.getPrototypeOf,
  Ax = Object.prototype.hasOwnProperty;
var Vo = (t, e) => () => {
  try {
    return (e || t((e = { exports: {} }).exports, e), e.exports);
  } catch (o) {
    throw ((e = 0), o);
  }
};
var Rx = (t, e, o, i) => {
  if ((e && typeof e == "object") || typeof e == "function")
    for (let n of Tx(e))
      !Ax.call(t, n) &&
        n !== o &&
        ip(t, n, {
          get: () => e[n],
          enumerable: !(i = wx(e, n)) || i.enumerable,
        });
  return t;
};
var M = (t, e, o) => (
  (o = t != null ? Ex(Ox(t)) : {}),
  Rx(
    e || !t || !t.__esModule
      ? ip(o, "default", { value: t, enumerable: !0 })
      : o,
    t,
  )
);
var vp = Vo((F) => {
  "use strict";
  var Eu = Symbol.for("react.transitional.element"),
    zx = Symbol.for("react.portal"),
    Vx = Symbol.for("react.fragment"),
    Nx = Symbol.for("react.strict_mode"),
    Dx = Symbol.for("react.profiler"),
    Mx = Symbol.for("react.consumer"),
    Bx = Symbol.for("react.context"),
    kx = Symbol.for("react.forward_ref"),
    Hx = Symbol.for("react.suspense"),
    Ux = Symbol.for("react.memo"),
    rp = Symbol.for("react.lazy"),
    Lx = Symbol.for("react.activity"),
    qx = Symbol.for("react.view_transition"),
    np = Symbol.iterator;
  function $x(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (np && t[np]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var cp = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    up = Object.assign,
    dp = {};
  function tl(t, e, o) {
    ((this.props = t),
      (this.context = e),
      (this.refs = dp),
      (this.updater = o || cp));
  }
  tl.prototype.isReactComponent = {};
  tl.prototype.setState = function (t, e) {
    if (typeof t != "object" && typeof t != "function" && t != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables.",
      );
    this.updater.enqueueSetState(this, t, e, "setState");
  };
  tl.prototype.forceUpdate = function (t) {
    this.updater.enqueueForceUpdate(this, t, "forceUpdate");
  };
  function hp() {}
  hp.prototype = tl.prototype;
  function wu(t, e, o) {
    ((this.props = t),
      (this.context = e),
      (this.refs = dp),
      (this.updater = o || cp));
  }
  var Tu = (wu.prototype = new hp());
  Tu.constructor = wu;
  up(Tu, tl.prototype);
  Tu.isPureReactComponent = !0;
  var lp = Array.isArray;
  function Cu() {}
  var be = { H: null, A: null, T: null, S: null },
    fp = Object.prototype.hasOwnProperty;
  function Ou(t, e, o) {
    var i = o.ref;
    return {
      $$typeof: Eu,
      type: t,
      key: e,
      ref: i !== void 0 ? i : null,
      props: o,
    };
  }
  function Ix(t, e) {
    return Ou(t.type, e, t.props);
  }
  function Au(t) {
    return typeof t == "object" && t !== null && t.$$typeof === Eu;
  }
  function jx(t) {
    var e = { "=": "=0", ":": "=2" };
    return (
      "$" +
      t.replace(/[=:]/g, function (o) {
        return e[o];
      })
    );
  }
  var ap = /\/+/g;
  function Su(t, e) {
    return typeof t == "object" && t !== null && t.key != null
      ? jx("" + t.key)
      : e.toString(36);
  }
  function Gx(t) {
    switch (t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw t.reason;
      default:
        switch (
          (typeof t.status == "string"
            ? t.then(Cu, Cu)
            : ((t.status = "pending"),
              t.then(
                function (e) {
                  t.status === "pending" &&
                    ((t.status = "fulfilled"), (t.value = e));
                },
                function (e) {
                  t.status === "pending" &&
                    ((t.status = "rejected"), (t.reason = e));
                },
              )),
          t.status)
        ) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw t.reason;
        }
    }
    throw t;
  }
  function el(t, e, o, i, n) {
    var l = typeof t;
    (l === "undefined" || l === "boolean") && (t = null);
    var a = !1;
    if (t === null) a = !0;
    else
      switch (l) {
        case "bigint":
        case "string":
        case "number":
          a = !0;
          break;
        case "object":
          switch (t.$$typeof) {
            case Eu:
            case zx:
              a = !0;
              break;
            case rp:
              return ((a = t._init), el(a(t._payload), e, o, i, n));
          }
      }
    if (a)
      return (
        (n = n(t)),
        (a = i === "" ? "." + Su(t, 0) : i),
        lp(n)
          ? ((o = ""),
            a != null && (o = a.replace(ap, "$&/") + "/"),
            el(n, e, o, "", function (c) {
              return c;
            }))
          : n != null &&
            (Au(n) &&
              (n = Ix(
                n,
                o +
                  (n.key == null || (t && t.key === n.key)
                    ? ""
                    : ("" + n.key).replace(ap, "$&/") + "/") +
                  a,
              )),
            e.push(n)),
        1
      );
    a = 0;
    var s = i === "" ? "." : i + ":";
    if (lp(t))
      for (var r = 0; r < t.length; r++)
        ((i = t[r]), (l = s + Su(i, r)), (a += el(i, e, o, l, n)));
    else if (((r = $x(t)), typeof r == "function"))
      for (t = r.call(t), r = 0; !(i = t.next()).done;)
        ((i = i.value), (l = s + Su(i, r++)), (a += el(i, e, o, l, n)));
    else if (l === "object") {
      if (typeof t.then == "function") return el(Gx(t), e, o, i, n);
      throw (
        (e = String(t)),
        Error(
          "Objects are not valid as a React child (found: " +
            (e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return a;
  }
  function Fs(t, e, o) {
    if (t == null) return t;
    var i = [],
      n = 0;
    return (
      el(t, i, "", "", function (l) {
        return e.call(o, l, n++);
      }),
      i
    );
  }
  function Yx(t) {
    if (t._status === -1) {
      var e = t._result,
        o = e();
      (o.then(
        function (i) {
          (t._status === 0 || t._status === -1) &&
            ((t._status = 1),
            (t._result = i),
            o.status === void 0 && ((o.status = "fulfilled"), (o.value = i)));
        },
        function (i) {
          (t._status === 0 || t._status === -1) &&
            ((t._status = 2),
            (t._result = i),
            o.status === void 0 && ((o.status = "rejected"), (o.reason = i)));
        },
      ),
        t._status === -1 && ((t._status = 0), (t._result = o)));
    }
    if (t._status === 1) return t._result.default;
    throw t._result;
  }
  var sp =
    typeof reportError == "function"
      ? reportError
      : function (t) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var e = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof t == "object" &&
                t !== null &&
                typeof t.message == "string"
                  ? String(t.message)
                  : String(t),
              error: t,
            });
            if (!window.dispatchEvent(e)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", t);
            return;
          }
          console.error(t);
        };
  function pp(t) {
    var e = be.T,
      o = {};
    ((o.types = e !== null ? e.types : null), (be.T = o));
    try {
      var i = t(),
        n = be.S;
      (n !== null && n(o, i),
        typeof i == "object" &&
          i !== null &&
          typeof i.then == "function" &&
          i.then(Cu, sp));
    } catch (l) {
      sp(l);
    } finally {
      (e !== null && o.types !== null && (e.types = o.types), (be.T = e));
    }
  }
  function mp(t) {
    var e = be.T;
    if (e !== null) {
      var o = e.types;
      o === null ? (e.types = [t]) : o.indexOf(t) === -1 && o.push(t);
    } else pp(mp.bind(null, t));
  }
  var Fx = {
    map: Fs,
    forEach: function (t, e, o) {
      Fs(
        t,
        function () {
          e.apply(this, arguments);
        },
        o,
      );
    },
    count: function (t) {
      var e = 0;
      return (
        Fs(t, function () {
          e++;
        }),
        e
      );
    },
    toArray: function (t) {
      return (
        Fs(t, function (e) {
          return e;
        }) || []
      );
    },
    only: function (t) {
      if (!Au(t))
        throw Error(
          "React.Children.only expected to receive a single React element child.",
        );
      return t;
    },
  };
  F.Activity = Lx;
  F.Children = Fx;
  F.Component = tl;
  F.Fragment = Vx;
  F.Profiler = Dx;
  F.PureComponent = wu;
  F.StrictMode = Nx;
  F.Suspense = Hx;
  F.ViewTransition = qx;
  F.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = be;
  F.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function (t) {
      return be.H.useMemoCache(t);
    },
  };
  F.addTransitionType = mp;
  F.cache = function (t) {
    return function () {
      return t.apply(null, arguments);
    };
  };
  F.cacheSignal = function () {
    return null;
  };
  F.cloneElement = function (t, e, o) {
    if (t == null)
      throw Error(
        "The argument must be a React element, but you passed " + t + ".",
      );
    var i = up({}, t.props),
      n = t.key;
    if (e != null)
      for (l in (e.key !== void 0 && (n = "" + e.key), e))
        !fp.call(e, l) ||
          l === "key" ||
          l === "__self" ||
          l === "__source" ||
          (l === "ref" && e.ref === void 0) ||
          (i[l] = e[l]);
    var l = arguments.length - 2;
    if (l === 1) i.children = o;
    else if (1 < l) {
      for (var a = Array(l), s = 0; s < l; s++) a[s] = arguments[s + 2];
      i.children = a;
    }
    return Ou(t.type, n, i);
  };
  F.createContext = function (t) {
    return (
      (t = {
        $$typeof: Bx,
        _currentValue: t,
        _currentValue2: t,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
      }),
      (t.Provider = t),
      (t.Consumer = { $$typeof: Mx, _context: t }),
      t
    );
  };
  F.createElement = function (t, e, o) {
    var i,
      n = {},
      l = null;
    if (e != null)
      for (i in (e.key !== void 0 && (l = "" + e.key), e))
        fp.call(e, i) &&
          i !== "key" &&
          i !== "__self" &&
          i !== "__source" &&
          (n[i] = e[i]);
    var a = arguments.length - 2;
    if (a === 1) n.children = o;
    else if (1 < a) {
      for (var s = Array(a), r = 0; r < a; r++) s[r] = arguments[r + 2];
      n.children = s;
    }
    if (t && t.defaultProps)
      for (i in ((a = t.defaultProps), a)) n[i] === void 0 && (n[i] = a[i]);
    return Ou(t, l, n);
  };
  F.createRef = function () {
    return { current: null };
  };
  F.forwardRef = function (t) {
    return { $$typeof: kx, render: t };
  };
  F.isValidElement = Au;
  F.lazy = function (t) {
    return { $$typeof: rp, _payload: { _status: -1, _result: t }, _init: Yx };
  };
  F.memo = function (t, e) {
    return { $$typeof: Ux, type: t, compare: e === void 0 ? null : e };
  };
  F.startTransition = pp;
  F.unstable_useCacheRefresh = function () {
    return be.H.useCacheRefresh();
  };
  F.use = function (t) {
    return be.H.use(t);
  };
  F.useActionState = function (t, e, o) {
    return be.H.useActionState(t, e, o);
  };
  F.useCallback = function (t, e) {
    return be.H.useCallback(t, e);
  };
  F.useContext = function (t) {
    return be.H.useContext(t);
  };
  F.useDebugValue = function () {};
  F.useDeferredValue = function (t, e) {
    return be.H.useDeferredValue(t, e);
  };
  F.useEffect = function (t, e) {
    return be.H.useEffect(t, e);
  };
  F.useEffectEvent = function (t) {
    return be.H.useEffectEvent(t);
  };
  F.useId = function () {
    return be.H.useId();
  };
  F.useImperativeHandle = function (t, e, o) {
    return be.H.useImperativeHandle(t, e, o);
  };
  F.useInsertionEffect = function (t, e) {
    return be.H.useInsertionEffect(t, e);
  };
  F.useLayoutEffect = function (t, e) {
    return be.H.useLayoutEffect(t, e);
  };
  F.useMemo = function (t, e) {
    return be.H.useMemo(t, e);
  };
  F.useOptimistic = function (t, e) {
    return be.H.useOptimistic(t, e);
  };
  F.useReducer = function (t, e, o) {
    return be.H.useReducer(t, e, o);
  };
  F.useRef = function (t) {
    return be.H.useRef(t);
  };
  F.useState = function (t) {
    return be.H.useState(t);
  };
  F.useSyncExternalStore = function (t, e, o) {
    return be.H.useSyncExternalStore(t, e, o);
  };
  F.useTransition = function () {
    return be.H.useTransition();
  };
  F.version = "19.3.1";
});
var I = Vo((Pw, gp) => {
  "use strict";
  gp.exports = vp();
});
var Op = Vo((Te) => {
  "use strict";
  function Nu(t, e) {
    var o = t.length;
    t.push(e);
    e: for (; 0 < o;) {
      var i = (o - 1) >>> 1,
        n = t[i];
      if (0 < Xs(n, e)) ((t[i] = e), (t[o] = n), (o = i));
      else break e;
    }
  }
  function No(t) {
    return t.length === 0 ? null : t[0];
  }
  function Qs(t) {
    if (t.length === 0) return null;
    var e = t[0],
      o = t.pop();
    if (o !== e) {
      t[0] = o;
      e: for (var i = 0, n = t.length, l = n >>> 1; i < l;) {
        var a = 2 * (i + 1) - 1,
          s = t[a],
          r = a + 1,
          c = t[r];
        if (0 > Xs(s, o))
          r < n && 0 > Xs(c, s)
            ? ((t[i] = c), (t[r] = o), (i = r))
            : ((t[i] = s), (t[a] = o), (i = a));
        else if (r < n && 0 > Xs(c, o)) ((t[i] = c), (t[r] = o), (i = r));
        else break e;
      }
    }
    return e;
  }
  function Xs(t, e) {
    var o = t.sortIndex - e.sortIndex;
    return o !== 0 ? o : t.id - e.id;
  }
  Te.unstable_now = void 0;
  typeof performance == "object" && typeof performance.now == "function"
    ? ((bp = performance),
      (Te.unstable_now = function () {
        return bp.now();
      }))
    : ((Ru = Date),
      (yp = Ru.now()),
      (Te.unstable_now = function () {
        return Ru.now() - yp;
      }));
  var bp,
    Ru,
    yp,
    Ko = [],
    xi = [],
    Xx = 1,
    ro = null,
    bt = 3,
    Du = !1,
    _a = !1,
    xa = !1,
    Mu = !1,
    Sp = typeof setTimeout == "function" ? setTimeout : null,
    Cp = typeof clearTimeout == "function" ? clearTimeout : null,
    _p = typeof setImmediate < "u" ? setImmediate : null;
  function Ps(t) {
    for (var e = No(xi); e !== null;) {
      if (e.callback === null) Qs(xi);
      else if (e.startTime <= t)
        (Qs(xi), (e.sortIndex = e.expirationTime), Nu(Ko, e));
      else break;
      e = No(xi);
    }
  }
  function Bu(t) {
    if (((xa = !1), Ps(t), !_a))
      if (No(Ko) !== null) ((_a = !0), il || ((il = !0), ol()));
      else {
        var e = No(xi);
        e !== null && ku(Bu, e.startTime - t);
      }
  }
  var il = !1,
    Sa = -1,
    Ep = 5,
    wp = -1;
  function Tp() {
    return Mu ? !0 : !(Te.unstable_now() - wp < Ep);
  }
  function zu() {
    if (((Mu = !1), il)) {
      var t = Te.unstable_now();
      wp = t;
      var e = !0;
      try {
        e: {
          ((_a = !1), xa && ((xa = !1), Cp(Sa), (Sa = -1)), (Du = !0));
          var o = bt;
          try {
            t: {
              for (
                Ps(t), ro = No(Ko);
                ro !== null && !(ro.expirationTime > t && Tp());
              ) {
                var i = ro.callback;
                if (typeof i == "function") {
                  ((ro.callback = null), (bt = ro.priorityLevel));
                  var n = i(ro.expirationTime <= t);
                  if (((t = Te.unstable_now()), typeof n == "function")) {
                    ((ro.callback = n), Ps(t), (e = !0));
                    break t;
                  }
                  (ro === No(Ko) && Qs(Ko), Ps(t));
                } else Qs(Ko);
                ro = No(Ko);
              }
              if (ro !== null) e = !0;
              else {
                var l = No(xi);
                (l !== null && ku(Bu, l.startTime - t), (e = !1));
              }
            }
            break e;
          } finally {
            ((ro = null), (bt = o), (Du = !1));
          }
          e = void 0;
        }
      } finally {
        e ? ol() : (il = !1);
      }
    }
  }
  var ol;
  typeof _p == "function"
    ? (ol = function () {
        _p(zu);
      })
    : typeof MessageChannel < "u"
      ? ((Vu = new MessageChannel()),
        (xp = Vu.port2),
        (Vu.port1.onmessage = zu),
        (ol = function () {
          xp.postMessage(null);
        }))
      : (ol = function () {
          Sp(zu, 0);
        });
  var Vu, xp;
  function ku(t, e) {
    Sa = Sp(function () {
      t(Te.unstable_now());
    }, e);
  }
  Te.unstable_IdlePriority = 5;
  Te.unstable_ImmediatePriority = 1;
  Te.unstable_LowPriority = 4;
  Te.unstable_NormalPriority = 3;
  Te.unstable_Profiling = null;
  Te.unstable_UserBlockingPriority = 2;
  Te.unstable_cancelCallback = function (t) {
    t.callback = null;
  };
  Te.unstable_forceFrameRate = function (t) {
    0 > t || 125 < t
      ? console.error(
          "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
        )
      : (Ep = 0 < t ? Math.floor(1e3 / t) : 5);
  };
  Te.unstable_getCurrentPriorityLevel = function () {
    return bt;
  };
  Te.unstable_next = function (t) {
    switch (bt) {
      case 1:
      case 2:
      case 3:
        var e = 3;
        break;
      default:
        e = bt;
    }
    var o = bt;
    bt = e;
    try {
      return t();
    } finally {
      bt = o;
    }
  };
  Te.unstable_requestPaint = function () {
    Mu = !0;
  };
  Te.unstable_runWithPriority = function (t, e) {
    switch (t) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        t = 3;
    }
    var o = bt;
    bt = t;
    try {
      return e();
    } finally {
      bt = o;
    }
  };
  Te.unstable_scheduleCallback = function (t, e, o) {
    var i = Te.unstable_now();
    switch (
      (typeof o == "object" && o !== null
        ? ((o = o.delay), (o = typeof o == "number" && 0 < o ? i + o : i))
        : (o = i),
      t)
    ) {
      case 1:
        var n = -1;
        break;
      case 2:
        n = 250;
        break;
      case 5:
        n = 1073741823;
        break;
      case 4:
        n = 1e4;
        break;
      default:
        n = 5e3;
    }
    return (
      (n = o + n),
      (t = {
        id: Xx++,
        callback: e,
        priorityLevel: t,
        startTime: o,
        expirationTime: n,
        sortIndex: -1,
      }),
      o > i
        ? ((t.sortIndex = o),
          Nu(xi, t),
          No(Ko) === null &&
            t === No(xi) &&
            (xa ? (Cp(Sa), (Sa = -1)) : (xa = !0), ku(Bu, o - i)))
        : ((t.sortIndex = n),
          Nu(Ko, t),
          _a || Du || ((_a = !0), il || ((il = !0), ol()))),
      t
    );
  };
  Te.unstable_shouldYield = Tp;
  Te.unstable_wrapCallback = function (t) {
    var e = bt;
    return function () {
      var o = bt;
      bt = e;
      try {
        return t.apply(this, arguments);
      } finally {
        bt = o;
      }
    };
  };
});
var Rp = Vo((Zw, Ap) => {
  "use strict";
  Ap.exports = Op();
});
var Np = Vo((yt) => {
  "use strict";
  var Px = I();
  function Vp(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var o = 2; o < arguments.length; o++)
        e += "&args[]=" + encodeURIComponent(arguments[o]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function Si() {}
  var Ct = {
      d: {
        f: Si,
        r: function () {
          throw Error(Vp(522));
        },
        D: Si,
        C: Si,
        L: Si,
        m: Si,
        X: Si,
        S: Si,
        M: Si,
      },
      p: 0,
      findDOMNode: null,
    },
    Qx = Symbol.for("react.portal"),
    Zx = Symbol.for("react.recoverable"),
    zp = Symbol.for("react.optimistic_key");
  function Kx(t, e, o) {
    var i =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: Qx,
      key: i == null ? null : i === zp ? zp : "" + i,
      children: t,
      containerInfo: e,
      implementation: o,
    };
  }
  var Ca = Px.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Zs(t, e) {
    if (t === "font") return "";
    if (typeof e == "string") return e === "use-credentials" ? e : "";
  }
  yt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Ct;
  yt.browser = function (t) {
    return { $$typeof: Zx, _reason: t };
  };
  yt.createPortal = function (t, e) {
    var o =
      2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11))
      throw Error(Vp(299));
    return Kx(t, e, null, o);
  };
  yt.flushSync = function (t) {
    var e = Ca.T,
      o = Ct.p;
    try {
      if (((Ca.T = null), (Ct.p = 2), t)) return t();
    } finally {
      ((Ca.T = e), (Ct.p = o), Ct.d.f());
    }
  };
  yt.preconnect = function (t, e) {
    typeof t == "string" &&
      (e
        ? ((e = e.crossOrigin),
          (e =
            typeof e == "string" ? (e === "use-credentials" ? e : "") : void 0))
        : (e = null),
      Ct.d.C(t, e));
  };
  yt.prefetchDNS = function (t) {
    typeof t == "string" && Ct.d.D(t);
  };
  yt.preinit = function (t, e) {
    if (typeof t == "string" && e && typeof e.as == "string") {
      var o = e.as,
        i = Zs(o, e.crossOrigin),
        n = typeof e.integrity == "string" ? e.integrity : void 0,
        l = typeof e.fetchPriority == "string" ? e.fetchPriority : void 0;
      o === "style"
        ? Ct.d.S(t, typeof e.precedence == "string" ? e.precedence : void 0, {
            crossOrigin: i,
            integrity: n,
            fetchPriority: l,
          })
        : o === "script" &&
          Ct.d.X(t, {
            crossOrigin: i,
            integrity: n,
            fetchPriority: l,
            nonce: typeof e.nonce == "string" ? e.nonce : void 0,
          });
    }
  };
  yt.preinitModule = function (t, e) {
    if (typeof t == "string")
      if (typeof e == "object" && e !== null) {
        if (e.as == null || e.as === "script") {
          var o = Zs(e.as, e.crossOrigin);
          Ct.d.M(t, {
            crossOrigin: o,
            integrity: typeof e.integrity == "string" ? e.integrity : void 0,
            nonce: typeof e.nonce == "string" ? e.nonce : void 0,
            fetchPriority:
              typeof e.fetchPriority == "string" ? e.fetchPriority : void 0,
          });
        }
      } else e == null && Ct.d.M(t);
  };
  yt.preload = function (t, e) {
    if (
      typeof t == "string" &&
      typeof e == "object" &&
      e !== null &&
      typeof e.as == "string"
    ) {
      var o = e.as,
        i = Zs(o, e.crossOrigin);
      Ct.d.L(t, o, {
        crossOrigin: i,
        integrity: typeof e.integrity == "string" ? e.integrity : void 0,
        nonce: typeof e.nonce == "string" ? e.nonce : void 0,
        type: typeof e.type == "string" ? e.type : void 0,
        fetchPriority:
          typeof e.fetchPriority == "string" ? e.fetchPriority : void 0,
        referrerPolicy:
          typeof e.referrerPolicy == "string" ? e.referrerPolicy : void 0,
        imageSrcSet: typeof e.imageSrcSet == "string" ? e.imageSrcSet : void 0,
        imageSizes: typeof e.imageSizes == "string" ? e.imageSizes : void 0,
        media: typeof e.media == "string" ? e.media : void 0,
      });
    }
  };
  yt.preloadModule = function (t, e) {
    if (typeof t == "string")
      if (e) {
        var o = Zs(e.as, e.crossOrigin);
        Ct.d.m(t, {
          as: typeof e.as == "string" && e.as !== "script" ? e.as : void 0,
          crossOrigin: o,
          integrity: typeof e.integrity == "string" ? e.integrity : void 0,
          nonce: typeof e.nonce == "string" ? e.nonce : void 0,
          fetchPriority:
            typeof e.fetchPriority == "string" ? e.fetchPriority : void 0,
        });
      } else Ct.d.m(t);
  };
  yt.requestFormReset = function (t) {
    Ct.d.r(t);
  };
  yt.unstable_batchedUpdates = function (t, e) {
    return t(e);
  };
  yt.useFormState = function (t, e, o) {
    return Ca.H.useFormState(t, e, o);
  };
  yt.useFormStatus = function () {
    return Ca.H.useHostTransitionStatus();
  };
  yt.version = "19.3.1";
});
var Bp = Vo((Jw, Mp) => {
  "use strict";
  function Dp() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Dp);
      } catch (t) {
        console.error(t);
      }
  }
  (Dp(), (Mp.exports = Np()));
});
var xy = Vo((Vc) => {
  "use strict";
  var Ze = Rp(),
    _v = I(),
    Jx = Bp();
  function x(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var o = 2; o < arguments.length; o++)
        e += "&args[]=" + encodeURIComponent(arguments[o]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function xv(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function us(t) {
    for (var e = t, o = e; o && !o.alternate;)
      ((e = o), (e.flags & 4098) !== 0 && (t = e.return), (o = e.return));
    for (; e.return;) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function Sv(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function Cv(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function kp(t) {
    if (us(t) !== t) throw Error(x(188));
  }
  function Wx(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = us(t)), e === null)) throw Error(x(188));
      return e !== t ? null : t;
    }
    for (var o = t, i = e; ;) {
      var n = o.return;
      if (n === null) break;
      var l = n.alternate;
      if (l === null) {
        if (((i = n.return), i !== null)) {
          o = i;
          continue;
        }
        break;
      }
      if (n.child === l.child) {
        for (l = n.child; l;) {
          if (l === o) return (kp(n), t);
          if (l === i) return (kp(n), e);
          l = l.sibling;
        }
        throw Error(x(188));
      }
      if (o.return !== i.return) ((o = n), (i = l));
      else {
        for (var a = !1, s = n.child; s;) {
          if (s === o) {
            ((a = !0), (o = n), (i = l));
            break;
          }
          if (s === i) {
            ((a = !0), (i = n), (o = l));
            break;
          }
          s = s.sibling;
        }
        if (!a) {
          for (s = l.child; s;) {
            if (s === o) {
              ((a = !0), (o = l), (i = n));
              break;
            }
            if (s === i) {
              ((a = !0), (i = l), (o = n));
              break;
            }
            s = s.sibling;
          }
          if (!a) throw Error(x(189));
        }
      }
      if (o.alternate !== i) throw Error(x(190));
    }
    if (o.tag !== 3) throw Error(x(188));
    return o.stateNode.current === o ? t : e;
  }
  function Ev(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null;) {
      if (((e = Ev(t)), e !== null)) return e;
      t = t.sibling;
    }
    return null;
  }
  function kt(t, e, o, i, n, l) {
    for (; t !== null;) {
      if (
        ((t.tag === 5 || t.tag === 27 || t.tag === 6) && o(t, i, n, l)) ||
        ((t.tag !== 22 || t.memoizedState === null) &&
          (e || (t.tag !== 5 && t.tag !== 27)) &&
          kt(t.child, e, o, i, n, l))
      )
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function Nn(t) {
    for (t = t.return; t !== null;) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function Hp(t) {
    var e = !1;
    for (
      t = t.return;
      t !== null &&
      (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27));
    )
      t = t.return;
    return e;
  }
  function wv(t) {
    var e = [null, null],
      o = Nn(t);
    return (o === null || Tv(e, t, o.child, { foundSelf: !1 }), e);
  }
  function Tv(t, e, o, i) {
    for (; o !== null;) {
      if (o === e) i.foundSelf = !0;
      else if (o.tag === 5 || o.tag === 27 || o.tag === 6) {
        if (i.foundSelf) return ((t[1] = o), !0);
        t[0] = o;
      } else if (
        (o.tag !== 22 || o.memoizedState === null) &&
        Tv(t, e, o.child, i)
      )
        return !0;
      o = o.sibling;
    }
    return !1;
  }
  function Qe(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(x(559));
    }
  }
  var ul = null,
    pd = null;
  function e1(t, e, o) {
    return t === o ? !0 : t === e ? ((ul = t), !0) : !1;
  }
  function t1(t, e, o) {
    return t === o
      ? ((pd = t), !1)
      : t === e
        ? (pd !== null && (ul = t), !0)
        : !1;
  }
  function Up(t) {
    if (t === null) return null;
    do t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function md(t, e, o) {
    for (var i = 0, n = t; n; n = o(n)) i++;
    n = 0;
    for (var l = e; l; l = o(l)) n++;
    for (; 0 < i - n;) ((t = o(t)), i--);
    for (; 0 < n - i;) ((e = o(e)), n--);
    for (; i--;) {
      if (t === e || (e !== null && t === e.alternate)) return t;
      ((t = o(t)), (e = o(e)));
    }
    return null;
  }
  var ve = Object.assign,
    o1 = Symbol.for("react.element"),
    Ks = Symbol.for("react.transitional.element"),
    za = Symbol.for("react.portal"),
    dl = Symbol.for("react.fragment"),
    Ov = Symbol.for("react.strict_mode"),
    vd = Symbol.for("react.profiler"),
    Av = Symbol.for("react.consumer"),
    Uo = Symbol.for("react.context"),
    wh = Symbol.for("react.forward_ref"),
    gd = Symbol.for("react.suspense"),
    bd = Symbol.for("react.suspense_list"),
    Th = Symbol.for("react.memo"),
    Ti = Symbol.for("react.lazy"),
    yd = Symbol.for("react.activity"),
    i1 = Symbol.for("react.legacy_hidden"),
    n1 = Symbol.for("react.memo_cache_sentinel"),
    _d = Symbol.for("react.view_transition"),
    l1 = Symbol.for("react.recoverable"),
    Lp = Symbol.iterator;
  function Ea(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (Lp && t[Lp]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var a1 = Symbol.for("react.client.reference");
  function xd(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === a1 ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case dl:
        return "Fragment";
      case vd:
        return "Profiler";
      case Ov:
        return "StrictMode";
      case gd:
        return "Suspense";
      case bd:
        return "SuspenseList";
      case yd:
        return "Activity";
      case _d:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case za:
          return "Portal";
        case Uo:
          return t.displayName || "Context";
        case Av:
          return (t._context.displayName || "Context") + ".Consumer";
        case wh:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case Th:
          return (
            (e = t.displayName || null),
            e !== null ? e : xd(t.type) || "Memo"
          );
        case Ti:
          ((e = t._payload), (t = t._init));
          try {
            return xd(t(e));
          } catch {}
      }
    return null;
  }
  var Va = Array.isArray,
    Y = _v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    ne = Jx.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    yn = { pending: !1, data: null, method: null, action: null },
    Sd = [],
    hl = -1;
  function Yo(t) {
    return { current: t };
  }
  function ht(t) {
    0 > hl || ((t.current = Sd[hl]), (Sd[hl] = null), hl--);
  }
  function xe(t, e) {
    (hl++, (Sd[hl] = t.current), (t.current = e));
  }
  var Io = Yo(null),
    Pa = Yo(null),
    Bi = Yo(null),
    Hr = Yo(null);
  function Ur(t, e) {
    switch ((xe(Bi, e), xe(Pa, t), xe(Io, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Wm(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          ((e = Wm(e)), (t = Zb(e, t)));
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    (ht(Io), xe(Io, t));
  }
  function Nl() {
    (ht(Io), ht(Pa), ht(Bi));
  }
  function Cd(t) {
    var e = t.memoizedState;
    (e !== null && ((Il._currentValue = e.memoizedState), xe(Hr, t)),
      (e = Io.current));
    var o = Zb(e, t.type);
    e !== o && (xe(Pa, t), xe(Io, o));
  }
  function Lr(t) {
    (Pa.current === t && (ht(Io), ht(Pa)),
      Hr.current === t && (ht(Hr), (Il._currentValue = yn)));
  }
  var Hu, qp;
  function Ei(t) {
    if (Hu === void 0)
      try {
        throw Error();
      } catch (o) {
        var e = o.stack.trim().match(/\n( *(at )?)/);
        ((Hu = (e && e[1]) || ""),
          (qp =
            -1 <
            o.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < o.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      Hu +
      t +
      qp
    );
  }
  var Uu = !1;
  function Lu(t, e) {
    if (!t || Uu) return "";
    Uu = !0;
    var o = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var i = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var v = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(v.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(v, []);
                } catch (_) {
                  var h = _;
                }
                Reflect.construct(t, [], v);
              } else {
                try {
                  v.call();
                } catch (_) {
                  h = _;
                }
                v = !1;
                try {
                  var d = Object.getOwnPropertyDescriptor(t.prototype, "props");
                  (Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function () {
                      throw Error();
                    },
                  }),
                    (v = !0),
                    new t());
                } finally {
                  v &&
                    (d !== void 0
                      ? Object.defineProperty(t.prototype, "props", d)
                      : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (_) {
                h = _;
              }
              (v = t()) &&
                typeof v.catch == "function" &&
                v.catch(function () {});
            }
          } catch (_) {
            if (_ && h && typeof _.stack == "string") return [_.stack, h.stack];
          }
          return [null, null];
        },
      };
      i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        i.DetermineComponentFrameRoot,
        "name",
      );
      n &&
        n.configurable &&
        Object.defineProperty(i.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var l = i.DetermineComponentFrameRoot(),
        a = l[0],
        s = l[1];
      if (a && s) {
        var r = a.split(`
`),
          c = s.split(`
`);
        for (
          n = i = 0;
          i < r.length && !r[i].includes("DetermineComponentFrameRoot");
        )
          i++;
        for (; n < c.length && !c[n].includes("DetermineComponentFrameRoot");)
          n++;
        if (i === r.length || n === c.length)
          for (
            i = r.length - 1, n = c.length - 1;
            1 <= i && 0 <= n && r[i] !== c[n];
          )
            n--;
        for (; 1 <= i && 0 <= n; i--, n--)
          if (r[i] !== c[n]) {
            if (i !== 1 || n !== 1)
              do
                if ((i--, n--, 0 > n || r[i] !== c[n])) {
                  var m =
                    `
` + r[i].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      m.includes("<anonymous>") &&
                      (m = m.replace("<anonymous>", t.displayName)),
                    m
                  );
                }
              while (1 <= i && 0 <= n);
            break;
          }
      }
    } finally {
      ((Uu = !1), (Error.prepareStackTrace = o));
    }
    return (o = t ? t.displayName || t.name : "") ? Ei(o) : "";
  }
  function s1(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Ei(t.type);
      case 16:
        return Ei("Lazy");
      case 13:
        return t.child !== e && e !== null
          ? Ei("Suspense Fallback")
          : Ei("Suspense");
      case 19:
        return Ei("SuspenseList");
      case 0:
      case 15:
        return Lu(t.type, !1);
      case 11:
        return Lu(t.type.render, !1);
      case 1:
        return Lu(t.type, !0);
      case 31:
        return Ei("Activity");
      case 30:
        return Ei("ViewTransition");
      default:
        return "";
    }
  }
  function $p(t) {
    try {
      var e = "",
        o = null;
      do ((e += s1(t, o)), (o = t), (t = t.return));
      while (t);
      return e;
    } catch (i) {
      return (
        `
Error generating stack: ` +
        i.message +
        `
` +
        i.stack
      );
    }
  }
  var Ed = Object.prototype.hasOwnProperty,
    Oh = Ze.unstable_scheduleCallback,
    qu = Ze.unstable_cancelCallback,
    r1 = Ze.unstable_shouldYield,
    c1 = Ze.unstable_requestPaint,
    Pt = Ze.unstable_now,
    u1 = Ze.unstable_getCurrentPriorityLevel,
    Rv = Ze.unstable_ImmediatePriority,
    zv = Ze.unstable_UserBlockingPriority,
    qr = Ze.unstable_NormalPriority,
    d1 = Ze.unstable_LowPriority,
    Vv = Ze.unstable_IdlePriority,
    h1 = Ze.log,
    f1 = Ze.unstable_setDisableYieldValue,
    ds = null,
    Qt = null;
  function Ri(t) {
    if (
      (typeof h1 == "function" && f1(t),
      Qt && typeof Qt.setStrictMode == "function")
    )
      try {
        Qt.setStrictMode(ds, t);
      } catch {}
  }
  var Zt = Math.clz32 ? Math.clz32 : v1,
    p1 = Math.log,
    m1 = Math.LN2;
  function v1(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((p1(t) / m1) | 0)) | 0);
  }
  var Js = 256,
    Ws = 262144,
    er = 4194304;
  function pn(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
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
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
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
        return t;
    }
  }
  function hc(t, e, o) {
    var i = t.pendingLanes;
    if (i === 0) return 0;
    var n = 0,
      l = t.suspendedLanes,
      a = t.pingedLanes;
    t = t.warmLanes;
    var s = i & 134217727;
    return (
      s !== 0
        ? ((i = s & ~l),
          i !== 0
            ? (n = pn(i))
            : ((a &= s),
              a !== 0
                ? (n = pn(a))
                : o || ((o = s & ~t), o !== 0 && (n = pn(o)))))
        : ((s = i & ~l),
          s !== 0
            ? (n = pn(s))
            : a !== 0
              ? (n = pn(a))
              : o || ((o = i & ~t), o !== 0 && (n = pn(o)))),
      n === 0
        ? 0
        : e !== 0 &&
            e !== n &&
            (e & l) === 0 &&
            ((l = n & -n),
            (o = e & -e),
            l >= o || (l === 32 && (o & 4194048) !== 0))
          ? e
          : n
    );
  }
  function hs(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Nv(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var o = t.entangledLanes;
    if (o !== 0)
      for (t = t.entanglements, o &= e; 0 < o;) {
        var i = 31 - Zt(o),
          n = 1 << i;
        ((e |= t[i]), (o &= ~n));
      }
    return e;
  }
  function g1(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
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
        return e + 5e3;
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
  function Dv() {
    var t = er;
    return ((er <<= 1), (er & 62914560) === 0 && (er = 4194304), t);
  }
  function $u(t) {
    for (var e = [], o = 0; 31 > o; o++) e.push(t);
    return e;
  }
  function fs(t, e) {
    ((t.pendingLanes |= e),
      e !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
  }
  function b1(t, e, o, i, n, l) {
    var a = t.pendingLanes;
    ((t.pendingLanes = o),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= o),
      (t.entangledLanes &= o),
      (t.errorRecoveryDisabledLanes &= o),
      (t.shellSuspendCounter = 0));
    var s = t.entanglements,
      r = t.expirationTimes,
      c = t.hiddenUpdates;
    for (o = a & ~o; 0 < o;) {
      var m = 31 - Zt(o),
        v = 1 << m;
      ((s[m] = 0), (r[m] = -1));
      var h = c[m];
      if (h !== null)
        for (c[m] = null, m = 0; m < h.length; m++) {
          var d = h[m];
          d !== null && (d.lane &= -536870913);
        }
      o &= ~v;
    }
    (i !== 0 && Mv(t, i, 0),
      l !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= l & ~(a & ~e)));
  }
  function Mv(t, e, o) {
    ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
    var i = 31 - Zt(e);
    ((t.entangledLanes |= e),
      (t.entanglements[i] = t.entanglements[i] | 1073741824 | (o & 261930)));
  }
  function Bv(t, e) {
    var o = (t.entangledLanes |= e);
    for (t = t.entanglements; o;) {
      var i = 31 - Zt(o),
        n = 1 << i;
      ((n & e) | (t[i] & e) && (t[i] |= e), (o &= ~n));
    }
  }
  function kv(t, e) {
    var o = e & -e;
    return (
      (o = (o & 42) !== 0 ? 1 : Ah(o)),
      (o & (t.suspendedLanes | e)) !== 0 ? 0 : o
    );
  }
  function Ah(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Rh(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function Hv() {
    var t = ne.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : by(t.type));
  }
  function Ip(t, e) {
    var o = ne.p;
    try {
      return ((ne.p = t), e());
    } finally {
      ne.p = o;
    }
  }
  var ui = Math.random().toString(36).slice(2),
    ut = "__reactFiber$" + ui,
    Ht = "__reactProps$" + ui,
    Yl = "__reactContainer$" + ui,
    jp = "__reactEvents$" + ui,
    y1 = "__reactListeners$" + ui,
    _1 = "__reactHandles$" + ui,
    Gp = "__reactResources$" + ui,
    ps = "__reactMarker$" + ui,
    $r = "__reactLoad$" + ui;
  function fc(t) {
    (delete t[ut], delete t[Ht], delete t[y1], delete t[_1]);
  }
  function gn(t) {
    var e;
    if ((e = t[ut])) return e;
    for (var o = t.parentNode; o;) {
      if ((e = o[Yl] || o[ut])) {
        if (
          ((o = e.alternate),
          e.child !== null || (o !== null && o.child !== null))
        )
          for (t = sv(t); t !== null;) {
            if ((o = t[ut])) return o;
            t = sv(t);
          }
        return e;
      }
      ((t = o), (o = t.parentNode));
    }
    return null;
  }
  function Fl(t) {
    if ((t = t[ut] || t[Yl])) {
      var e = t.tag;
      if (
        e === 5 ||
        e === 6 ||
        e === 13 ||
        e === 31 ||
        e === 26 ||
        e === 27 ||
        e === 3
      )
        return t;
    }
    return null;
  }
  function Na(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(x(33));
  }
  function Sl(t) {
    var e = t[Gp];
    return (
      e ||
        (e = t[Gp] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function it(t) {
    t[ps] = !0;
  }
  function Uv(t) {
    t[$r] = void 0;
  }
  var Lv = new Set(),
    qv = {};
  function Dn(t, e) {
    (Dl(t, e), Dl(t + "Capture", e));
  }
  function Dl(t, e) {
    for (qv[t] = e, t = 0; t < e.length; t++) Lv.add(e[t]);
  }
  var x1 = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    Yp = {},
    Fp = {};
  function S1(t) {
    return Ed.call(Fp, t)
      ? !0
      : Ed.call(Yp, t)
        ? !1
        : x1.test(t)
          ? (Fp[t] = !0)
          : ((Yp[t] = !0), !1);
  }
  var oe = !1;
  function Xp() {
    var t = oe;
    return ((oe = !1), t);
  }
  function br(t, e, o) {
    if (S1(e))
      if (o === null) t.removeAttribute(e);
      else {
        switch (typeof o) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var i = e.toLowerCase().slice(0, 5);
            if (i !== "data-" && i !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, o);
      }
  }
  function tr(t, e, o) {
    if (o === null) t.removeAttribute(e);
    else {
      switch (typeof o) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, o);
    }
  }
  function Jo(t, e, o, i) {
    if (i === null) t.removeAttribute(o);
    else {
      switch (typeof i) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(o);
          return;
      }
      t.setAttributeNS(e, o, i);
    }
  }
  function Gt(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function $v(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function C1(t, e, o) {
    var i = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
    if (
      !t.hasOwnProperty(e) &&
      typeof i < "u" &&
      typeof i.get == "function" &&
      typeof i.set == "function"
    ) {
      var n = i.get,
        l = i.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return n.call(this);
          },
          set: function (a) {
            ((o = "" + a), l.call(this, a));
          },
        }),
        Object.defineProperty(t, e, { enumerable: i.enumerable }),
        {
          getValue: function () {
            return o;
          },
          setValue: function (a) {
            o = "" + a;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[e]);
          },
        }
      );
    }
  }
  function wd(t) {
    if (!t._valueTracker) {
      var e = $v(t) ? "checked" : "value";
      t._valueTracker = C1(t, e, "" + t[e]);
    }
  }
  function Iv(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var o = e.getValue(),
      i = "";
    return (
      t && (i = $v(t) ? (t.checked ? "true" : "false") : t.value),
      (t = i),
      t !== o ? (e.setValue(t), !0) : !1
    );
  }
  var E1 = /[\n"\\]/g;
  function po(t) {
    return t.replace(E1, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function Td(t, e, o, i, n, l, a, s) {
    ((t.name = ""),
      a != null &&
      typeof a != "function" &&
      typeof a != "symbol" &&
      typeof a != "boolean"
        ? (t.type = a)
        : t.removeAttribute("type"),
      e != null
        ? a === "number"
          ? ((e === 0 && t.value === "") || t.value != e) &&
            (t.value = "" + Gt(e))
          : t.value !== "" + Gt(e) && (t.value = "" + Gt(e))
        : (a !== "submit" && a !== "reset") || t.removeAttribute("value"),
      e != null
        ? a === "number" && t.value == e
          ? Iu(t, Gt(t.value))
          : Iu(t, Gt(e))
        : o != null
          ? Iu(t, Gt(o))
          : i != null && t.removeAttribute("value"),
      n == null && l != null && (t.defaultChecked = !!l),
      n != null &&
        (t.checked = n && typeof n != "function" && typeof n != "symbol"),
      s != null &&
      typeof s != "function" &&
      typeof s != "symbol" &&
      typeof s != "boolean"
        ? (t.name = "" + Gt(s))
        : t.removeAttribute("name"));
  }
  function jv(t, e, o, i, n, l, a, s) {
    if (
      (l != null &&
        typeof l != "function" &&
        typeof l != "symbol" &&
        typeof l != "boolean" &&
        (t.type = l),
      e != null || o != null)
    ) {
      if (!((l !== "submit" && l !== "reset") || e != null)) {
        wd(t);
        return;
      }
      ((o = o != null ? "" + Gt(o) : ""),
        (e = e != null ? "" + Gt(e) : o),
        s || e === t.value || (t.value = e),
        (t.defaultValue = e));
    }
    ((i = i ?? n),
      (i = typeof i != "function" && typeof i != "symbol" && !!i),
      (t.checked = s ? t.checked : !!i),
      (t.defaultChecked = !!i),
      a != null &&
        typeof a != "function" &&
        typeof a != "symbol" &&
        typeof a != "boolean" &&
        (t.name = a),
      wd(t));
  }
  function Iu(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Cl(t, e, o, i) {
    if (((t = t.options), e)) {
      e = {};
      for (var n = 0; n < o.length; n++) e["$" + o[n]] = !0;
      for (o = 0; o < t.length; o++)
        ((n = e.hasOwnProperty("$" + t[o].value)),
          t[o].selected !== n && (t[o].selected = n),
          n && i && (t[o].defaultSelected = !0));
    } else {
      for (o = "" + Gt(o), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === o) {
          ((t[n].selected = !0), i && (t[n].defaultSelected = !0));
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Gv(t, e, o) {
    if (
      e != null &&
      ((e = "" + Gt(e)), e !== t.value && (t.value = e), o == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = o != null ? "" + Gt(o) : "";
  }
  function Yv(t, e, o, i) {
    if (e == null) {
      if (i != null) {
        if (o != null) throw Error(x(92));
        if (Va(i)) {
          if (1 < i.length) throw Error(x(93));
          i = i[0];
        }
        o = i;
      }
      (o == null && (o = ""), (e = o));
    }
    ((o = Gt(e)),
      (t.defaultValue = o),
      (i = t.textContent),
      i === o && i !== "" && i !== null && (t.value = i),
      wd(t));
  }
  function Ml(t, e) {
    if (e) {
      var o = t.firstChild;
      if (o && o === t.lastChild && o.nodeType === 3) {
        o.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var w1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Pp(t, e, o) {
    var i = e.indexOf("--") === 0;
    o == null || typeof o == "boolean" || o === ""
      ? i
        ? t.setProperty(e, "")
        : e === "float"
          ? (t.cssFloat = "")
          : (t[e] = "")
      : i
        ? t.setProperty(e, o)
        : typeof o != "number" || o === 0 || w1.has(e)
          ? e === "float"
            ? (t.cssFloat = o)
            : (t[e] = ("" + o).trim())
          : (t[e] = o + "px");
  }
  function Fv(t, e, o) {
    if (e != null && typeof e != "object") throw Error(x(62));
    if (((t = t.style), o != null)) {
      for (var i in o)
        !o.hasOwnProperty(i) ||
          (e != null && e.hasOwnProperty(i)) ||
          (i.indexOf("--") === 0
            ? t.setProperty(i, "")
            : i === "float"
              ? (t.cssFloat = "")
              : (t[i] = ""),
          (oe = !0));
      for (var n in e)
        ((i = e[n]),
          e.hasOwnProperty(n) && o[n] !== i && (Pp(t, n, i), (oe = !0)));
    } else for (var l in e) e.hasOwnProperty(l) && Pp(t, l, e[l]);
  }
  function zh(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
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
  var T1 = new Map([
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
      ["maskType", "mask-type"],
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
      ["xHeight", "x-height"],
    ]),
    O1 =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function yr(t) {
    return O1.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  function Lo() {}
  var Od = null;
  function Vh(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var fl = null,
    El = null;
  function Qp(t) {
    var e = Fl(t);
    if (e && (t = e.stateNode)) {
      var o = t[Ht] || null;
      e: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (Td(
              t,
              o.value,
              o.defaultValue,
              o.defaultValue,
              o.checked,
              o.defaultChecked,
              o.type,
              o.name,
            ),
            (e = o.name),
            o.type === "radio" && e != null)
          ) {
            for (o = t; o.parentNode;) o = o.parentNode;
            for (
              o = o.querySelectorAll(
                'input[name="' + po("" + e) + '"][type="radio"]',
              ),
                e = 0;
              e < o.length;
              e++
            ) {
              var i = o[e];
              if (i !== t && i.form === t.form) {
                var n = i[Ht] || null;
                if (!n) throw Error(x(90));
                Td(
                  i,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name,
                );
              }
            }
            for (e = 0; e < o.length; e++)
              ((i = o[e]), i.form === t.form && Iv(i));
          }
          break e;
        case "textarea":
          Gv(t, o.value, o.defaultValue);
          break e;
        case "select":
          ((e = o.value), e != null && Cl(t, !!o.multiple, e, !1));
      }
    }
  }
  var ju = !1;
  function Xv(t, e, o) {
    if (ju) return t(e, o);
    ju = !0;
    try {
      var i = t(e);
      return i;
    } finally {
      if (
        ((ju = !1),
        (fl !== null || El !== null) &&
          (Oc(), fl && ((e = fl), (t = El), (El = fl = null), Qp(e), t)))
      )
        for (e = 0; e < t.length; e++) Qp(t[e]);
    }
  }
  function Qa(t, e) {
    var o = t.stateNode;
    if (o === null) return null;
    var i = o[Ht] || null;
    if (i === null) return null;
    o = i[e];
    e: switch (e) {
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
        ((i = !i.disabled) ||
          ((t = t.type),
          (i = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !i));
        break e;
      default:
        t = !1;
    }
    if (t) return null;
    if (o && typeof o != "function") throw Error(x(231, e, typeof o));
    return o;
  }
  var ni = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Ad = !1;
  if (ni)
    try {
      ((nl = {}),
        Object.defineProperty(nl, "passive", {
          get: function () {
            Ad = !0;
          },
        }),
        window.addEventListener("test", nl, nl),
        window.removeEventListener("test", nl, nl));
    } catch {
      Ad = !1;
    }
  var nl,
    zi = null,
    Nh = null,
    _r = null;
  function Pv() {
    if (_r) return _r;
    var t,
      e = Nh,
      o = e.length,
      i,
      n = "value" in zi ? zi.value : zi.textContent,
      l = n.length;
    for (t = 0; t < o && e[t] === n[t]; t++);
    var a = o - t;
    for (i = 1; i <= a && e[o - i] === n[l - i]; i++);
    return (_r = n.slice(t, 1 < i ? 1 - i : void 0));
  }
  function xr(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function or() {
    return !0;
  }
  function Zp() {
    return !1;
  }
  function Ot(t) {
    function e(o, i, n, l, a) {
      ((this._reactName = o),
        (this._targetInst = n),
        (this.type = i),
        (this.nativeEvent = l),
        (this.target = a),
        (this.currentTarget = null));
      for (var s in t)
        t.hasOwnProperty(s) && ((o = t[s]), (this[s] = o ? o(l) : l[s]));
      return (
        (this.isDefaultPrevented = (
          l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1
        )
          ? or
          : Zp),
        (this.isPropagationStopped = Zp),
        this
      );
    }
    return (
      ve(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var o = this.nativeEvent;
          o &&
            (o.preventDefault
              ? o.preventDefault()
              : typeof o.returnValue != "unknown" && (o.returnValue = !1),
            (this.isDefaultPrevented = or));
        },
        stopPropagation: function () {
          var o = this.nativeEvent;
          o &&
            (o.stopPropagation
              ? o.stopPropagation()
              : typeof o.cancelBubble != "unknown" && (o.cancelBubble = !0),
            (this.isPropagationStopped = or));
        },
        persist: function () {},
        isPersistent: or,
      }),
      e
    );
  }
  var Zi = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    pc = Ot(Zi),
    ms = ve({}, Zi, { view: 0, detail: 0 }),
    A1 = Ot(ms),
    Gu,
    Yu,
    wa,
    mc = ve({}, ms, {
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
      getModifierState: Dh,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== wa &&
              (wa && t.type === "mousemove"
                ? ((Gu = t.screenX - wa.screenX), (Yu = t.screenY - wa.screenY))
                : (Yu = Gu = 0),
              (wa = t)),
            Gu);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : Yu;
      },
    }),
    Kp = Ot(mc),
    R1 = ve({}, mc, { dataTransfer: 0 }),
    z1 = Ot(R1),
    V1 = ve({}, ms, { relatedTarget: 0 }),
    Fu = Ot(V1),
    N1 = ve({}, Zi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    D1 = Ot(N1),
    M1 = ve({}, Zi, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    B1 = Ot(M1),
    k1 = ve({}, Zi, { data: 0 }),
    Jp = Ot(k1),
    H1 = {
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
      MozPrintableKey: "Unidentified",
    },
    U1 = {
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
      224: "Meta",
    },
    L1 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function q1(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = L1[t])
        ? !!e[t]
        : !1;
  }
  function Dh() {
    return q1;
  }
  var $1 = ve({}, ms, {
      key: function (t) {
        if (t.key) {
          var e = H1[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = xr(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? U1[t.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Dh,
      charCode: function (t) {
        return t.type === "keypress" ? xr(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? xr(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    I1 = Ot($1),
    j1 = ve({}, mc, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Wp = Ot(j1),
    G1 = ve({}, Zi, { submitter: 0 }),
    Y1 = Ot(G1),
    F1 = ve({}, ms, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Dh,
    }),
    X1 = Ot(F1),
    P1 = ve({}, Zi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Q1 = Ot(P1),
    Z1 = ve({}, mc, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
            ? -t.wheelDeltaX
            : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
            ? -t.wheelDeltaY
            : "wheelDelta" in t
              ? -t.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    K1 = Ot(Z1),
    J1 = ve({}, Zi, { newState: 0, oldState: 0, source: 0 }),
    W1 = Ot(J1),
    eS = [9, 13, 27, 32],
    Mh = ni && "CompositionEvent" in window,
    Ba = null;
  ni && "documentMode" in document && (Ba = document.documentMode);
  var tS = ni && "TextEvent" in window && !Ba,
    Qv = ni && (!Mh || (Ba && 8 < Ba && 11 >= Ba)),
    em = " ",
    tm = !1;
  function Zv(t, e) {
    switch (t) {
      case "keyup":
        return eS.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Kv(t) {
    return (
      (t = t.detail),
      typeof t == "object" && "data" in t ? t.data : null
    );
  }
  var pl = !1;
  function oS(t, e) {
    switch (t) {
      case "compositionend":
        return Kv(e);
      case "keypress":
        return e.which !== 32 ? null : ((tm = !0), em);
      case "textInput":
        return ((t = e.data), t === em && tm ? null : t);
      default:
        return null;
    }
  }
  function iS(t, e) {
    if (pl)
      return t === "compositionend" || (!Mh && Zv(t, e))
        ? ((t = Pv()), (_r = Nh = zi = null), (pl = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
          if (e.char && 1 < e.char.length) return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Qv && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var nS = {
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
    week: !0,
  };
  function om(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!nS[t.type] : e === "textarea";
  }
  function Jv(t, e, o, i) {
    (fl ? (El ? El.push(i) : (El = [i])) : (fl = i),
      (e = cc(e, "onChange")),
      0 < e.length &&
        ((o = new pc("onChange", "change", null, o, i)),
        t.push({ event: o, listeners: e })));
  }
  var ka = null,
    Za = null;
  function lS(t) {
    Xb(t, 0);
  }
  function vc(t) {
    var e = Na(t);
    if (Iv(e)) return t;
  }
  function im(t, e) {
    if (t === "change") return e;
  }
  var Wv = !1;
  ni &&
    (ni
      ? ((nr = "oninput" in document),
        nr ||
          ((Xu = document.createElement("div")),
          Xu.setAttribute("oninput", "return;"),
          (nr = typeof Xu.oninput == "function")),
        (ir = nr))
      : (ir = !1),
    (Wv = ir && (!document.documentMode || 9 < document.documentMode)));
  var ir, nr, Xu;
  function nm() {
    ka && (ka.detachEvent("onpropertychange", eg), (Za = ka = null));
  }
  function eg(t) {
    if (t.propertyName === "value" && vc(Za)) {
      var e = [];
      (Jv(e, Za, t, Vh(t)), Xv(lS, e));
    }
  }
  function aS(t, e, o) {
    t === "focusin"
      ? (nm(), (ka = e), (Za = o), ka.attachEvent("onpropertychange", eg))
      : t === "focusout" && nm();
  }
  function sS(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return vc(Za);
  }
  function rS(t, e) {
    if (t === "click") return vc(e);
  }
  function cS(t, e) {
    if (t === "input" || t === "change") return vc(e);
  }
  function uS(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var Jt = typeof Object.is == "function" ? Object.is : uS;
  function Ka(t, e) {
    if (Jt(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var o = Object.keys(t),
      i = Object.keys(e);
    if (o.length !== i.length) return !1;
    for (i = 0; i < o.length; i++) {
      var n = o[i];
      if (!Ed.call(e, n) || !Jt(t[n], e[n])) return !1;
    }
    return !0;
  }
  function Rd(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function lm(t) {
    for (; t && t.firstChild;) t = t.firstChild;
    return t;
  }
  function am(t, e) {
    var o = lm(t);
    t = 0;
    for (var i; o;) {
      if (o.nodeType === 3) {
        if (((i = t + o.textContent.length), t <= e && i >= e))
          return { node: o, offset: e - t };
        t = i;
      }
      e: {
        for (; o;) {
          if (o.nextSibling) {
            o = o.nextSibling;
            break e;
          }
          o = o.parentNode;
        }
        o = void 0;
      }
      o = lm(o);
    }
  }
  function tg(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
            ? tg(t, e.parentNode)
            : "contains" in t
              ? t.contains(e)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(e) & 16)
                : !1
      : !1;
  }
  function og(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var e = Rd(t.document); e instanceof t.HTMLIFrameElement;) {
      try {
        var o = typeof e.contentWindow.location.href == "string";
      } catch {
        o = !1;
      }
      if (o) t = e.contentWindow;
      else break;
      e = Rd(t.document);
    }
    return e;
  }
  function Bh(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      e &&
      ((e === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        e === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var dS = ni && "documentMode" in document && 11 >= document.documentMode,
    ml = null,
    zd = null,
    Ha = null,
    Vd = !1;
  function sm(t, e, o) {
    var i =
      o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
    Vd ||
      ml == null ||
      ml !== Rd(i) ||
      ((i = ml),
      "selectionStart" in i && Bh(i)
        ? (i = { start: i.selectionStart, end: i.selectionEnd })
        : ((i = (
            (i.ownerDocument && i.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (i = {
            anchorNode: i.anchorNode,
            anchorOffset: i.anchorOffset,
            focusNode: i.focusNode,
            focusOffset: i.focusOffset,
          })),
      (Ha && Ka(Ha, i)) ||
        ((Ha = i),
        (i = cc(zd, "onSelect")),
        0 < i.length &&
          ((e = new pc("onSelect", "select", null, e, o)),
          t.push({ event: e, listeners: i }),
          (e.target = ml))));
  }
  function hn(t, e) {
    var o = {};
    return (
      (o[t.toLowerCase()] = e.toLowerCase()),
      (o["Webkit" + t] = "webkit" + e),
      (o["Moz" + t] = "moz" + e),
      o
    );
  }
  var vl = {
      animationend: hn("Animation", "AnimationEnd"),
      animationiteration: hn("Animation", "AnimationIteration"),
      animationstart: hn("Animation", "AnimationStart"),
      transitionrun: hn("Transition", "TransitionRun"),
      transitionstart: hn("Transition", "TransitionStart"),
      transitioncancel: hn("Transition", "TransitionCancel"),
      transitionend: hn("Transition", "TransitionEnd"),
    },
    Pu = {},
    ig = {};
  ni &&
    ((ig = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete vl.animationend.animation,
      delete vl.animationiteration.animation,
      delete vl.animationstart.animation),
    "TransitionEvent" in window || delete vl.transitionend.transition);
  function Mn(t) {
    if (Pu[t]) return Pu[t];
    if (!vl[t]) return t;
    var e = vl[t],
      o;
    for (o in e) if (e.hasOwnProperty(o) && o in ig) return (Pu[t] = e[o]);
    return t;
  }
  var ng = Mn("animationend"),
    lg = Mn("animationiteration"),
    ag = Mn("animationstart"),
    hS = Mn("transitionrun"),
    fS = Mn("transitionstart"),
    pS = Mn("transitioncancel"),
    sg = Mn("transitionend"),
    rg = new Map(),
    Nd =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  Nd.push("scrollEnd");
  function To(t, e) {
    (rg.set(t, e), Dn(e, [t]));
  }
  var mS = 0;
  function li(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = wo.identifierPrefix;
    var o = mS++;
    return ((t = "_" + t + "t_" + o.toString(32) + "_"), (e.autoName = t));
  }
  function rm(t) {
    if (t == null || typeof t == "string") return t;
    var e = null,
      o = Vl;
    if (o !== null)
      for (var i = 0; i < o.length; i++) {
        var n = t[o[i]];
        if (n != null) {
          if (n === "none") return "none";
          e = e == null ? n : e + (" " + n);
        }
      }
    return e ?? t.default;
  }
  function di(t, e) {
    return (
      (t = rm(t)),
      (e = rm(e)),
      e == null ? (t === "auto" ? null : t) : e === "auto" ? null : e
    );
  }
  var Ir =
      typeof reportError == "function"
        ? reportError
        : function (t) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var e = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof t == "object" &&
                  t !== null &&
                  typeof t.message == "string"
                    ? String(t.message)
                    : String(t),
                error: t,
              });
              if (!window.dispatchEvent(e)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", t);
              return;
            }
            console.error(t);
          },
    uo = [],
    gl = 0,
    kh = 0;
  function gc() {
    for (var t = gl, e = (kh = gl = 0); e < t;) {
      var o = uo[e];
      uo[e++] = null;
      var i = uo[e];
      uo[e++] = null;
      var n = uo[e];
      uo[e++] = null;
      var l = uo[e];
      if (((uo[e++] = null), i !== null && n !== null)) {
        var a = i.pending;
        (a === null ? (n.next = n) : ((n.next = a.next), (a.next = n)),
          (i.pending = n));
      }
      l !== 0 && cg(o, n, l);
    }
  }
  function bc(t, e, o, i) {
    ((uo[gl++] = t),
      (uo[gl++] = e),
      (uo[gl++] = o),
      (uo[gl++] = i),
      (kh |= i),
      (t.lanes |= i),
      (t = t.alternate),
      t !== null && (t.lanes |= i));
  }
  function Hh(t, e, o, i) {
    return (bc(t, e, o, i), jr(t));
  }
  function Bn(t, e) {
    return (bc(t, null, null, e), jr(t));
  }
  function cg(t, e, o) {
    t.lanes |= o;
    var i = t.alternate;
    i !== null && (i.lanes |= o);
    for (var n = !1, l = t.return; l !== null;)
      ((l.childLanes |= o),
        (i = l.alternate),
        i !== null && (i.childLanes |= o),
        l.tag === 22 &&
          ((t = l.stateNode), t === null || t._visibility & 1 || (n = !0)),
        (t = l),
        (l = l.return));
    return t.tag === 3
      ? ((l = t.stateNode),
        n &&
          e !== null &&
          ((n = 31 - Zt(o)),
          (t = l.hiddenUpdates),
          (i = t[n]),
          i === null ? (t[n] = [e]) : i.push(e),
          (e.lane = o | 536870912)),
        l)
      : null;
  }
  function jr(t) {
    if (50 < Xa) throw ((Xa = 0), (Vr = null), Error(x(185)));
    for (var e = t.return; e !== null;) ((t = e), (e = t.return));
    return t.tag === 3 ? t.stateNode : null;
  }
  var bl = {};
  function vS(t, e, o, i) {
    ((this.tag = t),
      (this.key = o),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = e),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = i),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function Mt(t, e, o, i) {
    return new vS(t, e, o, i);
  }
  function Uh(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function oi(t, e) {
    var o = t.alternate;
    return (
      o === null
        ? ((o = Mt(t.tag, e, t.key, t.mode)),
          (o.elementType = t.elementType),
          (o.type = t.type),
          (o.stateNode = t.stateNode),
          (o.alternate = t),
          (t.alternate = o))
        : ((o.pendingProps = e),
          (o.type = t.type),
          (o.flags = 0),
          (o.subtreeFlags = 0),
          (o.deletions = null)),
      (o.flags = t.flags & 1206910976),
      (o.childLanes = t.childLanes),
      (o.lanes = t.lanes),
      (o.child = t.child),
      (o.memoizedProps = t.memoizedProps),
      (o.memoizedState = t.memoizedState),
      (o.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (o.dependencies =
        e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (o.sibling = t.sibling),
      (o.index = t.index),
      (o.ref = t.ref),
      (o.refCleanup = t.refCleanup),
      o
    );
  }
  function ug(t, e) {
    t.flags &= 1206910978;
    var o = t.alternate;
    return (
      o === null
        ? ((t.childLanes = 0),
          (t.lanes = e),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = o.childLanes),
          (t.lanes = o.lanes),
          (t.child = o.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = o.memoizedProps),
          (t.memoizedState = o.memoizedState),
          (t.updateQueue = o.updateQueue),
          (t.type = o.type),
          (e = o.dependencies),
          (t.dependencies =
            e === null
              ? null
              : { lanes: e.lanes, firstContext: e.firstContext })),
      t
    );
  }
  function Sr(t, e, o, i, n, l) {
    var a = 0;
    if (((i = t), typeof i == "function")) Uh(i) && (a = 1);
    else if (typeof i == "string")
      a = IC(t, o, Io.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
          ? 27
          : 5;
    else
      e: switch (i) {
        case yd:
          return (
            (t = Mt(31, o, e, n)),
            (t.elementType = yd),
            (t.lanes = l),
            t
          );
        case dl:
          return _n(o.children, n, l, e);
        case Ov:
          ((a = 8), (n |= 24));
          break;
        case vd:
          return (
            (t = Mt(12, o, e, n | 2)),
            (t.elementType = vd),
            (t.lanes = l),
            t
          );
        case gd:
          return (
            (t = Mt(13, o, e, n)),
            (t.elementType = gd),
            (t.lanes = l),
            t
          );
        case bd:
          return (
            (t = Mt(19, o, e, n)),
            (t.elementType = bd),
            (t.lanes = l),
            t
          );
        case i1:
        case _d:
          return (
            (t = n | 32),
            (t = Mt(30, o, e, t)),
            (t.elementType = _d),
            (t.lanes = l),
            (t.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null,
            }),
            t
          );
        default:
          if (typeof i == "object" && i !== null)
            switch (i.$$typeof) {
              case Uo:
                a = 10;
                break e;
              case Av:
                a = 9;
                break e;
              case wh:
                a = 11;
                break e;
              case Th:
                a = 14;
                break e;
              case Ti:
                ((a = 16), (i = null));
                break e;
            }
          ((a = 29),
            (o = Error(x(130, t === null ? "null" : typeof t, ""))),
            (i = null));
      }
    return (
      (e = Mt(a, o, e, n)),
      (e.elementType = t),
      (e.type = i),
      (e.lanes = l),
      e
    );
  }
  function _n(t, e, o, i) {
    return ((t = Mt(7, t, i, e)), (t.lanes = o), t);
  }
  function Qu(t, e, o) {
    return ((t = Mt(6, t, null, e)), (t.lanes = o), t);
  }
  function dg(t) {
    var e = Mt(18, null, null, 0);
    return ((e.stateNode = t), e);
  }
  function Zu(t, e, o) {
    return (
      (e = Mt(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = o),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  var cm = new WeakMap();
  function mo(t, e) {
    if (typeof t == "object" && t !== null) {
      var o = cm.get(t);
      return o !== void 0
        ? o
        : ((e = { value: t, source: e, stack: $p(e) }), cm.set(t, e), e);
    }
    return { value: t, source: e, stack: $p(e) };
  }
  var yl = [],
    _l = 0,
    Gr = null,
    Ja = 0,
    ho = [],
    fo = 0,
    Yi = null,
    qo = 1,
    $o = "";
  function ei(t, e) {
    ((yl[_l++] = Ja), (yl[_l++] = Gr), (Gr = t), (Ja = e));
  }
  function hg(t, e, o) {
    ((ho[fo++] = qo), (ho[fo++] = $o), (ho[fo++] = Yi), (Yi = t));
    var i = qo;
    t = $o;
    var n = 32 - Zt(i) - 1;
    ((i &= ~(1 << n)), (o += 1));
    var l = 32 - Zt(e) + n;
    if (30 < l) {
      var a = n - (n % 5);
      ((l = (i & ((1 << a) - 1)).toString(32)),
        (i >>= a),
        (n -= a),
        (qo = (1 << (32 - Zt(e) + n)) | (o << n) | i),
        ($o = l + t));
    } else ((qo = (1 << l) | (o << n) | i), ($o = t));
  }
  function yc(t) {
    t.return !== null && (ei(t, 1), hg(t, 1, 0));
  }
  function Lh(t) {
    for (; t === Gr;)
      ((Gr = yl[--_l]), (yl[_l] = null), (Ja = yl[--_l]), (yl[_l] = null));
    for (; t === Yi;)
      ((Yi = ho[--fo]),
        (ho[fo] = null),
        ($o = ho[--fo]),
        (ho[fo] = null),
        (qo = ho[--fo]),
        (ho[fo] = null));
  }
  function fg(t, e) {
    ((ho[fo++] = qo),
      (ho[fo++] = $o),
      (ho[fo++] = Yi),
      (qo = e.id),
      ($o = e.overflow),
      (Yi = t));
  }
  var nt = null,
    _e = null,
    Q = !1,
    ki = null,
    vo = !1,
    Dd = Error(x(519));
  function Fi(t) {
    var e = Error(
      x(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (Wa(mo(e, t)), Dd);
  }
  function um(t) {
    var e = t.stateNode,
      o = t.type,
      i = t.memoizedProps;
    switch (((e[ut] = t), (e[Ht] = i), o)) {
      case "dialog":
        (Z("cancel", e), Z("close", e));
        break;
      case "iframe":
      case "object":
      case "embed":
        Z("load", e);
        break;
      case "video":
      case "audio":
        for (o = 0; o < is.length; o++) Z(is[o], e);
        break;
      case "source":
        Z("error", e);
        break;
      case "img":
      case "image":
      case "link":
        (Z("error", e), Z("load", e));
        break;
      case "details":
        Z("toggle", e);
        break;
      case "input":
        (Z("invalid", e),
          jv(
            e,
            i.value,
            i.defaultValue,
            i.checked,
            i.defaultChecked,
            i.type,
            i.name,
            !0,
          ));
        break;
      case "select":
        Z("invalid", e);
        break;
      case "textarea":
        (Z("invalid", e), Yv(e, i.value, i.defaultValue, i.children));
    }
    ((o = i.children),
      (typeof o != "string" && typeof o != "number" && typeof o != "bigint") ||
      e.textContent === "" + o ||
      i.suppressHydrationWarning === !0 ||
      Qb(e.textContent, o)
        ? (i.popover != null && (Z("beforetoggle", e), Z("toggle", e)),
          i.onScroll != null && Z("scroll", e),
          i.onScrollEnd != null && Z("scrollend", e),
          i.onClick != null && (e.onclick = Lo),
          (e = !0))
        : (e = !1),
      e || Fi(t, !0));
  }
  function Yr(t) {
    for (nt = t.return; nt;)
      switch (nt.tag) {
        case 5:
        case 31:
        case 13:
          vo = !1;
          return;
        case 27:
        case 3:
          vo = !0;
          return;
        default:
          nt = nt.return;
      }
  }
  function ll(t) {
    if (t !== nt) return !1;
    if (!Q) return (Yr(t), (Q = !0), !1);
    var e = t.tag,
      o;
    if (
      ((o = e !== 3 && e !== 27) &&
        ((o = e === 5) &&
          ((o = t.type),
          (o =
            !(o !== "form" && o !== "button") || gh(t.type, t.memoizedProps))),
        (o = !o)),
      o && _e && Fi(t),
      Yr(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(x(317));
      _e = av(t);
    } else if (e === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(x(317));
      _e = av(t);
    } else
      e === 27
        ? ((e = _e), Ki(t.type) ? ((t = xh), (xh = null), (_e = t)) : (_e = e))
        : (_e = nt ? go(t.stateNode.nextSibling) : null);
    return !0;
  }
  function En() {
    ((_e = nt = null), (Q = !1));
  }
  function Ku() {
    var t = ki;
    return (
      t !== null &&
        (Nt === null ? (Nt = t) : Nt.push.apply(Nt, t), (ki = null)),
      t
    );
  }
  function Wa(t) {
    ki === null ? (ki = [t]) : ki.push(t);
  }
  var Md = Yo(null),
    kn = null,
    ti = null;
  function Vi(t, e, o) {
    (xe(Md, e._currentValue), (e._currentValue = o));
  }
  function ii(t) {
    ((t._currentValue = Md.current), ht(Md));
  }
  function Cr(t, e, o) {
    for (; t !== null;) {
      var i = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), i !== null && (i.childLanes |= e))
          : i !== null && (i.childLanes & e) !== e && (i.childLanes |= e),
        t === o)
      )
        break;
      t = t.return;
    }
  }
  function Bd(t, e, o, i) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null;) {
      var l = n.dependencies;
      if (l !== null) {
        var a = n.child;
        l = l.firstContext;
        e: for (; l !== null;) {
          var s = l;
          l = n;
          for (var r = 0; r < e.length; r++)
            if (s.context === e[r]) {
              ((l.lanes |= o),
                (s = l.alternate),
                s !== null && (s.lanes |= o),
                Cr(l.return, o, t),
                i || (a = null));
              break e;
            }
          l = s.next;
        }
      } else if (n.tag === 18) {
        if (((a = n.return), a === null)) throw Error(x(341));
        ((a.lanes |= o),
          (l = a.alternate),
          l !== null && (l.lanes |= o),
          Cr(a, o, t),
          (a = null));
      } else
        n.tag === 13 &&
        n.memoizedState !== null &&
        n.memoizedState.dehydrated === null
          ? ((n.lanes |= o),
            (a = n.alternate),
            a !== null && (a.lanes |= o),
            Cr(n.return, o, t),
            (a = n.child),
            (a = a !== null ? a.sibling : null))
          : (a = n.child);
      if (a !== null) a.return = n;
      else
        for (a = n; a !== null;) {
          if (a === t) {
            a = null;
            break;
          }
          if (((n = a.sibling), n !== null)) {
            ((n.return = a.return), (a = n));
            break;
          }
          a = a.return;
        }
      n = a;
    }
  }
  function wn(t, e, o, i) {
    t = null;
    for (var n = e, l = !1; n !== null;) {
      if (!l) {
        if ((n.flags & 524288) !== 0) l = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var a = n.alternate;
        if (a === null) throw Error(x(387));
        if (((a = a.memoizedProps), a !== null)) {
          var s = n.type;
          Jt(n.pendingProps.value, a.value) ||
            (t !== null ? t.push(s) : (t = [s]));
        }
      } else if (n === Hr.current) {
        if (((a = n.alternate), a === null)) throw Error(x(387));
        a.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
          (t !== null ? t.push(Il) : (t = [Il]));
      }
      n = n.return;
    }
    return (t !== null && Bd(e, t, o, i), (e.flags |= 262144), t !== null);
  }
  function Fr(t) {
    for (t = t.firstContext; t !== null;) {
      if (!Jt(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function Tn(t) {
    ((kn = t),
      (ti = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null));
  }
  function dt(t) {
    return pg(kn, t);
  }
  function lr(t, e) {
    return (kn === null && Tn(t), pg(t, e));
  }
  function pg(t, e) {
    var o = e._currentValue;
    if (((e = { context: e, memoizedValue: o, next: null }), ti === null)) {
      if (t === null) throw Error(x(308));
      ((ti = e),
        (t.dependencies = { lanes: 0, firstContext: e }),
        (t.flags |= 524288));
    } else ti = ti.next = e;
    return o;
  }
  var gS =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              e = (this.signal = {
                aborted: !1,
                addEventListener: function (o, i) {
                  t.push(i);
                },
              });
            this.abort = function () {
              ((e.aborted = !0),
                t.forEach(function (o) {
                  return o();
                }));
            };
          },
    bS = Ze.unstable_scheduleCallback,
    yS = Ze.unstable_NormalPriority,
    Ie = {
      $$typeof: Uo,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function qh() {
    return { controller: new gS(), data: new Map(), refCount: 0 };
  }
  function vs(t) {
    (t.refCount--,
      t.refCount === 0 &&
        bS(yS, function () {
          t.controller.abort();
        }));
  }
  function dm(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var o = t.transitionTypes;
      for (
        o === null && (o = t.transitionTypes = []), t = 0;
        t < e.length;
        t++
      ) {
        var i = e[t];
        o.indexOf(i) === -1 && o.push(i);
      }
    }
  }
  var Da = null;
  function _S(t) {
    var e = t.transitionTypes;
    return ((t.transitionTypes = null), e);
  }
  var Ua = null,
    kd = 0,
    On = 0,
    wl = null;
  function xS(t, e) {
    if (Ua === null) {
      var o = (Ua = []);
      ((kd = 0),
        (On = mf()),
        (wl = {
          status: "pending",
          value: void 0,
          then: function (i) {
            o.push(i);
          },
        }));
    }
    return (kd++, e.then(hm, hm), e);
  }
  function hm() {
    if (--kd === 0 && ((Da = null), Ua !== null)) {
      wl !== null && (wl.status = "fulfilled");
      var t = Ua;
      ((Ua = null), (On = 0), (wl = null));
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function SS(t, e) {
    var o = [],
      i = {
        status: "pending",
        value: null,
        reason: null,
        then: function (n) {
          o.push(n);
        },
      };
    return (
      t.then(
        function () {
          ((i.status = "fulfilled"), (i.value = e));
          for (var n = 0; n < o.length; n++) (0, o[n])(e);
        },
        function (n) {
          for (i.status = "rejected", i.reason = n, n = 0; n < o.length; n++)
            (0, o[n])(void 0);
        },
      ),
      i
    );
  }
  var fm = Y.S;
  Y.S = function (t, e) {
    if (
      ((Nb = Pt()),
      typeof e == "object" &&
        e !== null &&
        typeof e.then == "function" &&
        xS(t, e),
      Da !== null)
    )
      for (var o = Ll; o !== null;) (dm(o, Da), (o = o.next));
    if (((o = t.types), o !== null)) {
      for (var i = Ll; i !== null;) (dm(i, o), (i = i.next));
      if (On !== 0) {
        ((i = Da), i === null && (i = Da = []));
        for (var n = 0; n < o.length; n++) {
          var l = o[n];
          i.indexOf(l) === -1 && i.push(l);
        }
      }
    }
    fm !== null && fm(t, e);
  };
  var xn = Yo(null);
  function $h() {
    var t = xn.current;
    return t !== null ? t : me.pooledCache;
  }
  function Er(t, e) {
    e === null ? xe(xn, xn.current) : xe(xn, e.pool);
  }
  function mg() {
    var t = $h();
    return t === null ? null : { parent: Ie._currentValue, pool: t };
  }
  var Xl = Error(x(460)),
    Ih = Error(x(474)),
    _c = Error(x(542)),
    Xr = { then: function () {} };
  function pm(t) {
    return ((t = t.status), t === "fulfilled" || t === "rejected");
  }
  function vg(t, e, o) {
    switch (
      ((o = t[o]),
      o === void 0 ? t.push(e) : o !== e && (e.then(Lo, Lo), (e = o)),
      e.status)
    ) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw (
          (t = e.reason),
          vm(t),
          t === void 0 && !("reason" in e) ? Error(x(600)) : t
        );
      default:
        if (typeof e.status == "string") e.then(Lo, Lo);
        else {
          if (((t = me), t !== null && 100 < t.shellSuspendCounter))
            throw Error(x(482));
          ((t = e),
            (t.status = "pending"),
            t.then(
              function (i) {
                if (e.status === "pending") {
                  var n = e;
                  ((n.status = "fulfilled"), (n.value = i));
                }
              },
              function (i) {
                if (e.status === "pending") {
                  var n = e;
                  ((n.status = "rejected"), (n.reason = i));
                }
              },
            ));
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw ((t = e.reason), vm(t), t);
        }
        throw ((Sn = e), Xl);
    }
  }
  function mn(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (o) {
      throw o !== null && typeof o == "object" && typeof o.then == "function"
        ? ((Sn = o), Xl)
        : o;
    }
  }
  var Sn = null;
  function mm() {
    if (Sn === null) throw Error(x(459));
    var t = Sn;
    return ((Sn = null), t);
  }
  function vm(t) {
    if (t === Xl || t === _c) throw Error(x(483));
  }
  var Tl = null,
    es = 0;
  function ar(t) {
    var e = es;
    return ((es += 1), Tl === null && (Tl = []), vg(Tl, t, e));
  }
  function Ci(t, e) {
    ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
  }
  function sr(t, e) {
    throw e.$$typeof === o1
      ? Error(x(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          x(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t,
          ),
        ));
  }
  function gg(t) {
    function e(f, p) {
      if (t) {
        var g = f.deletions;
        g === null ? ((f.deletions = [p]), (f.flags |= 16)) : g.push(p);
      }
    }
    function o(f, p) {
      if (!t) return null;
      for (; p !== null;) (e(f, p), (p = p.sibling));
      return null;
    }
    function i(f) {
      for (var p = new Map(); f !== null;)
        (f.key === null ? p.set(f.index, f) : p.set(f.key, f), (f = f.sibling));
      return p;
    }
    function n(f, p) {
      return ((f = oi(f, p)), (f.index = 0), (f.sibling = null), f);
    }
    function l(f, p, g) {
      return (
        (f.index = g),
        t
          ? ((g = f.alternate),
            g !== null
              ? ((g = g.index), g < p ? ((f.flags |= 2), p) : g)
              : ((f.flags |= 134217730), p))
          : ((f.flags |= 1048576), p)
      );
    }
    function a(f) {
      return (t && f.alternate === null && (f.flags |= 134217730), f);
    }
    function s(f, p, g, b) {
      return p === null || p.tag !== 6
        ? ((p = Qu(g, f.mode, b)), (p.return = f), p)
        : ((p = n(p, g)), (p.return = f), p);
    }
    function r(f, p, g, b) {
      var E = g.type;
      return E === dl
        ? ((f = m(f, p, g.props.children, b, g.key)), Ci(f, g), f)
        : p !== null &&
            (p.elementType === E ||
              (typeof E == "object" &&
                E !== null &&
                E.$$typeof === Ti &&
                mn(E) === p.type))
          ? ((p = n(p, g.props)), Ci(p, g), (p.return = f), p)
          : ((p = Sr(g.type, g.key, g.props, null, f.mode, b)),
            Ci(p, g),
            (p.return = f),
            p);
    }
    function c(f, p, g, b) {
      return p === null ||
        p.tag !== 4 ||
        p.stateNode.containerInfo !== g.containerInfo ||
        p.stateNode.implementation !== g.implementation
        ? ((p = Zu(g, f.mode, b)), (p.return = f), p)
        : ((p = n(p, g.children || [])), (p.return = f), p);
    }
    function m(f, p, g, b, E) {
      return p === null || p.tag !== 7
        ? ((p = _n(g, f.mode, b, E)), (p.return = f), p)
        : ((p = n(p, g)), (p.return = f), p);
    }
    function v(f, p, g) {
      if (
        (typeof p == "string" && p !== "") ||
        typeof p == "number" ||
        typeof p == "bigint"
      )
        return ((p = Qu("" + p, f.mode, g)), (p.return = f), p);
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case Ks:
            return (
              (g = Sr(p.type, p.key, p.props, null, f.mode, g)),
              Ci(g, p),
              (g.return = f),
              g
            );
          case za:
            return ((p = Zu(p, f.mode, g)), (p.return = f), p);
          case Ti:
            return ((p = mn(p)), v(f, p, g));
        }
        if (Va(p) || Ea(p))
          return ((p = _n(p, f.mode, g, null)), (p.return = f), p);
        if (typeof p.then == "function") return v(f, ar(p), g);
        if (p.$$typeof === Uo) return v(f, lr(f, p), g);
        sr(f, p);
      }
      return null;
    }
    function h(f, p, g, b) {
      var E = p !== null ? p.key : null;
      if (
        (typeof g == "string" && g !== "") ||
        typeof g == "number" ||
        typeof g == "bigint"
      )
        return E !== null ? null : s(f, p, "" + g, b);
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case Ks:
            return g.key === E ? r(f, p, g, b) : null;
          case za:
            return g.key === E ? c(f, p, g, b) : null;
          case Ti:
            return ((g = mn(g)), h(f, p, g, b));
        }
        if (Va(g) || Ea(g)) return E !== null ? null : m(f, p, g, b, null);
        if (typeof g.then == "function") return h(f, p, ar(g), b);
        if (g.$$typeof === Uo) return h(f, p, lr(f, g), b);
        sr(f, g);
      }
      return null;
    }
    function d(f, p, g, b, E) {
      if (
        (typeof b == "string" && b !== "") ||
        typeof b == "number" ||
        typeof b == "bigint"
      )
        return ((f = f.get(g) || null), s(p, f, "" + b, E));
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case Ks:
            return (
              (f = f.get(b.key === null ? g : b.key) || null),
              r(p, f, b, E)
            );
          case za:
            return (
              (f = f.get(b.key === null ? g : b.key) || null),
              c(p, f, b, E)
            );
          case Ti:
            return ((b = mn(b)), d(f, p, g, b, E));
        }
        if (Va(b) || Ea(b))
          return ((f = f.get(g) || null), m(p, f, b, E, null));
        if (typeof b.then == "function") return d(f, p, g, ar(b), E);
        if (b.$$typeof === Uo) return d(f, p, g, lr(p, b), E);
        sr(p, b);
      }
      return null;
    }
    function _(f, p, g, b) {
      for (
        var E = null, L = null, w = p, B = (p = 0), se = null;
        w !== null && B < g.length;
        B++
      ) {
        w.index > B ? ((se = w), (w = null)) : (se = w.sibling);
        var j = h(f, w, g[B], b);
        if (j === null) {
          w === null && (w = se);
          break;
        }
        (t && w && j.alternate === null && e(f, w),
          (p = l(j, p, B)),
          L === null ? (E = j) : (L.sibling = j),
          (L = j),
          (w = se));
      }
      if (B === g.length) return (o(f, w), Q && ei(f, B), E);
      if (w === null) {
        for (; B < g.length; B++)
          ((w = v(f, g[B], b)),
            w !== null &&
              ((p = l(w, p, B)),
              L === null ? (E = w) : (L.sibling = w),
              (L = w)));
        return (Q && ei(f, B), E);
      }
      for (w = i(w); B < g.length; B++)
        ((se = d(w, f, B, g[B], b)),
          se !== null &&
            (t &&
              ((j = se.alternate),
              j !== null && w.delete(j.key === null ? B : j.key)),
            (p = l(se, p, B)),
            L === null ? (E = se) : (L.sibling = se),
            (L = se)));
      return (
        t &&
          w.forEach(function (st) {
            return e(f, st);
          }),
        Q && ei(f, B),
        E
      );
    }
    function S(f, p, g, b) {
      if (g == null) throw Error(x(151));
      for (
        var E = null, L = null, w = p, B = (p = 0), se = null, j = g.next();
        w !== null && !j.done;
        B++, j = g.next()
      ) {
        w.index > B ? ((se = w), (w = null)) : (se = w.sibling);
        var st = h(f, w, j.value, b);
        if (st === null) {
          w === null && (w = se);
          break;
        }
        (t && w && st.alternate === null && e(f, w),
          (p = l(st, p, B)),
          L === null ? (E = st) : (L.sibling = st),
          (L = st),
          (w = se));
      }
      if (j.done) return (o(f, w), Q && ei(f, B), E);
      if (w === null) {
        for (; !j.done; B++, j = g.next())
          ((j = v(f, j.value, b)),
            j !== null &&
              ((p = l(j, p, B)),
              L === null ? (E = j) : (L.sibling = j),
              (L = j)));
        return (Q && ei(f, B), E);
      }
      for (w = i(w); !j.done; B++, j = g.next())
        ((j = d(w, f, B, j.value, b)),
          j !== null &&
            (t &&
              ((se = j.alternate),
              se !== null && w.delete(se.key === null ? B : se.key)),
            (p = l(j, p, B)),
            L === null ? (E = j) : (L.sibling = j),
            (L = j)));
      return (
        t &&
          w.forEach(function (St) {
            return e(f, St);
          }),
        Q && ei(f, B),
        E
      );
    }
    function H(f, p, g, b) {
      if (
        (typeof g == "object" &&
          g !== null &&
          g.type === dl &&
          g.key === null &&
          g.props.ref === void 0 &&
          (g = g.props.children),
        typeof g == "object" && g !== null)
      ) {
        switch (g.$$typeof) {
          case Ks:
            e: {
              for (var E = g.key; p !== null;) {
                if (p.key === E) {
                  if (((E = g.type), E === dl)) {
                    if (p.tag === 7) {
                      (o(f, p.sibling),
                        (b = n(p, g.props.children)),
                        Ci(b, g),
                        (b.return = f),
                        (f = b));
                      break e;
                    }
                  } else if (
                    p.elementType === E ||
                    (typeof E == "object" &&
                      E !== null &&
                      E.$$typeof === Ti &&
                      mn(E) === p.type)
                  ) {
                    (o(f, p.sibling),
                      (b = n(p, g.props)),
                      Ci(b, g),
                      (b.return = f),
                      (f = b));
                    break e;
                  }
                  o(f, p);
                  break;
                } else e(f, p);
                p = p.sibling;
              }
              g.type === dl
                ? ((b = _n(g.props.children, f.mode, b, g.key)),
                  Ci(b, g),
                  (b.return = f),
                  (f = b))
                : ((b = Sr(g.type, g.key, g.props, null, f.mode, b)),
                  Ci(b, g),
                  (b.return = f),
                  (f = b));
            }
            return a(f);
          case za:
            e: {
              for (E = g.key; p !== null;) {
                if (p.key === E)
                  if (
                    p.tag === 4 &&
                    p.stateNode.containerInfo === g.containerInfo &&
                    p.stateNode.implementation === g.implementation
                  ) {
                    (o(f, p.sibling),
                      (b = n(p, g.children || [])),
                      (b.return = f),
                      (f = b));
                    break e;
                  } else {
                    o(f, p);
                    break;
                  }
                else e(f, p);
                p = p.sibling;
              }
              ((b = Zu(g, f.mode, b)), (b.return = f), (f = b));
            }
            return a(f);
          case Ti:
            return ((g = mn(g)), H(f, p, g, b));
        }
        if (Va(g)) return _(f, p, g, b);
        if (Ea(g)) {
          if (((E = Ea(g)), typeof E != "function")) throw Error(x(150));
          return ((g = E.call(g)), S(f, p, g, b));
        }
        if (typeof g.then == "function") return H(f, p, ar(g), b);
        if (g.$$typeof === Uo) return H(f, p, lr(f, g), b);
        sr(f, g);
      }
      return (typeof g == "string" && g !== "") ||
        typeof g == "number" ||
        typeof g == "bigint"
        ? ((g = "" + g),
          p !== null && p.tag === 6
            ? (o(f, p.sibling), (b = n(p, g)), (b.return = f), (f = b))
            : (o(f, p), (b = Qu(g, f.mode, b)), (b.return = f), (f = b)),
          a(f))
        : o(f, p);
    }
    return function (f, p, g, b) {
      try {
        es = 0;
        var E = H(f, p, g, b);
        return ((Tl = null), E);
      } catch (w) {
        if (w === Xl || w === _c) throw w;
        var L = Mt(29, w, null, f.mode);
        return ((L.lanes = b), (L.return = f), L);
      }
    };
  }
  var An = gg(!0),
    bg = gg(!1),
    Oi = !1;
  function jh(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function Hd(t, e) {
    ((t = t.updateQueue),
      e.updateQueue === t &&
        (e.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null,
        }));
  }
  function Hi(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ui(t, e, o) {
    var i = t.updateQueue;
    if (i === null) return null;
    if (((i = i.shared), (ie & 2) !== 0)) {
      var n = i.pending;
      return (
        n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)),
        (i.pending = e),
        (e = jr(t)),
        cg(t, null, o),
        e
      );
    }
    return (bc(t, i, e, o), jr(t));
  }
  function La(t, e, o) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (o & 4194048) !== 0))
    ) {
      var i = e.lanes;
      ((i &= t.pendingLanes), (o |= i), (e.lanes = o), Bv(t, o));
    }
  }
  function Ju(t, e) {
    var o = t.updateQueue,
      i = t.alternate;
    if (i !== null && ((i = i.updateQueue), o === i)) {
      var n = null,
        l = null;
      if (((o = o.firstBaseUpdate), o !== null)) {
        do {
          var a = {
            lane: o.lane,
            tag: o.tag,
            payload: o.payload,
            callback: null,
            next: null,
          };
          (l === null ? (n = l = a) : (l = l.next = a), (o = o.next));
        } while (o !== null);
        l === null ? (n = l = e) : (l = l.next = e);
      } else n = l = e;
      ((o = {
        baseState: i.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: l,
        shared: i.shared,
        callbacks: i.callbacks,
      }),
        (t.updateQueue = o));
      return;
    }
    ((t = o.lastBaseUpdate),
      t === null ? (o.firstBaseUpdate = e) : (t.next = e),
      (o.lastBaseUpdate = e));
  }
  var Ud = !1;
  function qa() {
    if (Ud) {
      var t = wl;
      if (t !== null) throw t;
    }
  }
  function $a(t, e, o, i) {
    Ud = !1;
    var n = t.updateQueue;
    Oi = !1;
    var l = n.firstBaseUpdate,
      a = n.lastBaseUpdate,
      s = n.shared.pending;
    if (s !== null) {
      n.shared.pending = null;
      var r = s,
        c = r.next;
      ((r.next = null), a === null ? (l = c) : (a.next = c), (a = r));
      var m = t.alternate;
      m !== null &&
        ((m = m.updateQueue),
        (s = m.lastBaseUpdate),
        s !== a &&
          (s === null ? (m.firstBaseUpdate = c) : (s.next = c),
          (m.lastBaseUpdate = r)));
    }
    if (l !== null) {
      var v = n.baseState;
      ((a = 0), (m = c = r = null), (s = l));
      do {
        var h = s.lane & -536870913,
          d = h !== s.lane;
        if (d ? (W & h) === h : (i & h) === h) {
          (h !== 0 && h === On && (Ud = !0),
            m !== null &&
              (m = m.next =
                {
                  lane: 0,
                  tag: s.tag,
                  payload: s.payload,
                  callback: null,
                  next: null,
                }));
          e: {
            var _ = t,
              S = s;
            h = e;
            var H = o;
            switch (S.tag) {
              case 1:
                if (((_ = S.payload), typeof _ == "function")) {
                  v = _.call(H, v, h);
                  break e;
                }
                v = _;
                break e;
              case 3:
                _.flags = (_.flags & -65537) | 128;
              case 0:
                if (
                  ((_ = S.payload),
                  (h = typeof _ == "function" ? _.call(H, v, h) : _),
                  h == null)
                )
                  break e;
                v = ve({}, v, h);
                break e;
              case 2:
                Oi = !0;
            }
          }
          ((h = s.callback),
            h !== null &&
              ((t.flags |= 64),
              d && (t.flags |= 8192),
              (d = n.callbacks),
              d === null ? (n.callbacks = [h]) : d.push(h)));
        } else
          ((d = {
            lane: h,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null,
          }),
            m === null ? ((c = m = d), (r = v)) : (m = m.next = d),
            (a |= h));
        if (((s = s.next), s === null)) {
          if (((s = n.shared.pending), s === null)) break;
          ((d = s),
            (s = d.next),
            (d.next = null),
            (n.lastBaseUpdate = d),
            (n.shared.pending = null));
        }
      } while (!0);
      (m === null && (r = v),
        (n.baseState = r),
        (n.firstBaseUpdate = c),
        (n.lastBaseUpdate = m),
        l === null && (n.shared.lanes = 0),
        (Qi |= a),
        (t.lanes = a),
        (t.memoizedState = v));
    }
  }
  function yg(t, e) {
    if (typeof t != "function") throw Error(x(191, t));
    t.call(e);
  }
  function _g(t, e) {
    var o = t.callbacks;
    if (o !== null)
      for (t.callbacks = null, t = 0; t < o.length; t++) yg(o[t], e);
  }
  var Xi = Yo(null),
    Pr = Yo(0);
  function gm(t, e) {
    ((t = ci), xe(Pr, t), xe(Xi, e), (ci = t | e.baseLanes));
  }
  function Ld() {
    (xe(Pr, ci), xe(Xi, Xi.current));
  }
  function Gh() {
    ((ci = Pr.current), ht(Xi), ht(Pr));
  }
  var mt = Yo(null),
    _t = null;
  function Li(t) {
    var e = t.alternate;
    (xe(ft, ft.current & 1),
      xe(mt, t),
      _t === null &&
        (e === null || Xi.current !== null || e.memoizedState !== null) &&
        (_t = t));
  }
  function qd(t) {
    (xe(ft, ft.current), xe(mt, t), _t === null && (_t = t));
  }
  function xg(t) {
    t.tag === 22
      ? (xe(ft, ft.current), xe(mt, t), _t === null && (_t = t))
      : qi();
  }
  function qi() {
    (xe(ft, ft.current), xe(mt, mt.current));
  }
  function Yt(t) {
    (ht(mt), _t === t && (_t = null), ht(ft));
  }
  var ft = Yo(0);
  function ts(t, e) {
    (xe(mt, mt.current), xe(ft, e));
  }
  function Yh(t) {
    (ht(ft), ht(mt), _t === t && (_t = null));
  }
  function Qr(t) {
    for (var e = t; e !== null;) {
      if (e.tag === 13) {
        var o = e.memoizedState;
        if (o !== null && ((o = o.dehydrated), o === null || _h(o) || yf(o)))
          return e;
      } else if (
        e.tag === 19 &&
        e.memoizedProps.revealOrder !== "independent"
      ) {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        ((e.child.return = e), (e = e.child));
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null;) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      ((e.sibling.return = e.return), (e = e.sibling));
    }
    return null;
  }
  var ai = 0,
    P = null,
    he = null,
    $e = null,
    Zr = !1,
    Ol = !1,
    Rn = !1,
    Kr = 0,
    os = 0,
    Al = null,
    CS = 0;
  function De() {
    throw Error(x(321));
  }
  function Fh(t, e) {
    if (e === null) return !1;
    for (var o = 0; o < e.length && o < t.length; o++)
      if (!Jt(t[o], e[o])) return !1;
    return !0;
  }
  function Xh(t, e, o, i, n, l) {
    return (
      (ai = l),
      (P = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (Y.H = t === null || t.memoizedState === null ? Jg : Wg),
      (Rn = !1),
      (l = o(i, n)),
      (Rn = !1),
      Ol && (l = Cg(e, o, i, n)),
      Sg(t),
      l
    );
  }
  function Sg(t) {
    Y.H = Jr;
    var e = he !== null && he.next !== null;
    if (((ai = 0), ($e = he = P = null), (Zr = !1), (os = 0), (Al = null), e))
      throw Error(x(300));
    t === null ||
      je ||
      ((t = t.dependencies), t !== null && Fr(t) && (je = !0));
  }
  function Cg(t, e, o, i) {
    P = t;
    var n = 0;
    do {
      if ((Ol && (Al = null), (os = 0), (Ol = !1), 25 <= n))
        throw Error(x(301));
      if (((n += 1), ($e = he = null), t.updateQueue != null)) {
        var l = t.updateQueue;
        ((l.lastEffect = null),
          (l.events = null),
          (l.stores = null),
          l.memoCache != null && (l.memoCache.index = 0));
      }
      ((Y.H = VS), (l = e(o, i)));
    } while (Ol);
    return l;
  }
  function ES() {
    var t = Y.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? gs(e) : e),
      (t = t.useState()[0]),
      (he !== null ? he.memoizedState : null) !== t && (P.flags |= 1024),
      e
    );
  }
  function Ph() {
    var t = Kr !== 0;
    return ((Kr = 0), t);
  }
  function Qh(t, e, o) {
    ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~o));
  }
  function Zh(t) {
    if (Zr) {
      for (t = t.memoizedState; t !== null;) {
        var e = t.queue;
        (e !== null && (e.pending = null), (t = t.next));
      }
      Zr = !1;
    }
    ((ai = 0), ($e = he = P = null), (Ol = !1), (os = Kr = 0), (Al = null));
  }
  function Tt() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return ($e === null ? (P.memoizedState = $e = t) : ($e = $e.next = t), $e);
  }
  function Le() {
    if (he === null) {
      var t = P.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = he.next;
    var e = $e === null ? P.memoizedState : $e.next;
    if (e !== null) (($e = e), (he = t));
    else {
      if (t === null)
        throw P.alternate === null ? Error(x(467)) : Error(x(310));
      ((he = t),
        (t = {
          memoizedState: he.memoizedState,
          baseState: he.baseState,
          baseQueue: he.baseQueue,
          queue: he.queue,
          next: null,
        }),
        $e === null ? (P.memoizedState = $e = t) : ($e = $e.next = t));
    }
    return $e;
  }
  function xc() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function gs(t) {
    var e = os;
    return (
      (os += 1),
      Al === null && (Al = []),
      (t = vg(Al, t, e)),
      (e = P),
      ($e === null ? e.memoizedState : $e.next) === null &&
        ((e = e.alternate),
        (Y.H = e === null || e.memoizedState === null ? Jg : Wg)),
      t
    );
  }
  function Sc(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return gs(t);
      if (t.$$typeof === l1) return;
      if (t.$$typeof === Uo) return dt(t);
    }
    throw Error(x(438, String(t)));
  }
  function Kh(t) {
    var e = null,
      o = P.updateQueue;
    if ((o !== null && (e = o.memoCache), e == null)) {
      var i = P.alternate;
      i !== null &&
        ((i = i.updateQueue),
        i !== null &&
          ((i = i.memoCache),
          i != null &&
            (e = {
              data: i.data.map(function (n) {
                return n.slice();
              }),
              index: 0,
            })));
    }
    if (
      (e == null && (e = { data: [], index: 0 }),
      o === null && ((o = xc()), (P.updateQueue = o)),
      (o.memoCache = e),
      (o = e.data[e.index]),
      o === void 0)
    )
      for (o = e.data[e.index] = Array(t), i = 0; i < t; i++) o[i] = n1;
    return (e.index++, o);
  }
  function si(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function wr(t) {
    var e = Le();
    return Jh(e, he, t);
  }
  function Jh(t, e, o) {
    var i = t.queue;
    if (i === null) throw Error(x(311));
    i.lastRenderedReducer = o;
    var n = t.baseQueue,
      l = i.pending;
    if (l !== null) {
      if (n !== null) {
        var a = n.next;
        ((n.next = l.next), (l.next = a));
      }
      ((e.baseQueue = n = l), (i.pending = null));
    }
    if (((l = t.baseState), n === null)) t.memoizedState = l;
    else {
      e = n.next;
      var s = (a = null),
        r = null,
        c = e,
        m = !1;
      do {
        var v = c.lane & -536870913;
        if (v !== c.lane ? (W & v) === v : (ai & v) === v) {
          var h = c.revertLane;
          if (h === 0)
            (r !== null &&
              (r = r.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: c.action,
                  hasEagerState: c.hasEagerState,
                  eagerState: c.eagerState,
                  next: null,
                }),
              v === On && (m = !0));
          else if ((ai & h) === h) {
            ((c = c.next), h === On && (m = !0));
            continue;
          } else
            ((v = {
              lane: 0,
              revertLane: c.revertLane,
              gesture: null,
              action: c.action,
              hasEagerState: c.hasEagerState,
              eagerState: c.eagerState,
              next: null,
            }),
              r === null ? ((s = r = v), (a = l)) : (r = r.next = v),
              (P.lanes |= h),
              (Qi |= h));
          ((v = c.action),
            Rn && o(l, v),
            (l = c.hasEagerState ? c.eagerState : o(l, v)));
        } else
          ((h = {
            lane: v,
            revertLane: c.revertLane,
            gesture: c.gesture,
            action: c.action,
            hasEagerState: c.hasEagerState,
            eagerState: c.eagerState,
            next: null,
          }),
            r === null ? ((s = r = h), (a = l)) : (r = r.next = h),
            (P.lanes |= v),
            (Qi |= v));
        c = c.next;
      } while (c !== null && c !== e);
      if (
        (r === null ? (a = l) : (r.next = s),
        !Jt(l, t.memoizedState) && ((je = !0), m && ((o = wl), o !== null)))
      )
        throw o;
      ((t.memoizedState = l),
        (t.baseState = a),
        (t.baseQueue = r),
        (i.lastRenderedState = l));
    }
    return (n === null && (i.lanes = 0), [t.memoizedState, i.dispatch]);
  }
  function Wu(t) {
    var e = Le(),
      o = e.queue;
    if (o === null) throw Error(x(311));
    o.lastRenderedReducer = t;
    var i = o.dispatch,
      n = o.pending,
      l = e.memoizedState;
    if (n !== null) {
      o.pending = null;
      var a = (n = n.next);
      do ((l = t(l, a.action)), (a = a.next));
      while (a !== n);
      (Jt(l, e.memoizedState) || (je = !0),
        (e.memoizedState = l),
        e.baseQueue === null && (e.baseState = l),
        (o.lastRenderedState = l));
    }
    return [l, i];
  }
  function Eg(t, e, o) {
    var i = P,
      n = Le(),
      l = Q;
    if (l) {
      if (o === void 0) throw Error(x(407));
      o = o();
    } else o = e();
    var a = !Jt((he || n).memoizedState, o);
    if (
      (a && ((n.memoizedState = o), (je = !0)),
      (n = n.queue),
      Wh(Og.bind(null, i, n, t), [t]),
      (t =
        n.getSnapshot !== e ||
        a ||
        ($e !== null && ($e.memoizedState.tag & 1) !== 0)),
      Bl(t ? 9 : 8, { destroy: void 0 }, Tg.bind(null, i, n, o, e), null),
      t)
    ) {
      if (((i.flags |= 2048), me === null)) throw Error(x(349));
      l || (ai & 127) !== 0 || wg(i, e, o);
    }
    return o;
  }
  function wg(t, e, o) {
    ((t.flags |= 16384),
      (t = { getSnapshot: e, value: o }),
      (e = P.updateQueue),
      e === null
        ? ((e = xc()), (P.updateQueue = e), (e.stores = [t]))
        : ((o = e.stores), o === null ? (e.stores = [t]) : o.push(t)));
  }
  function Tg(t, e, o, i) {
    ((e.value = o), (e.getSnapshot = i), Ag(e) && Rg(t));
  }
  function Og(t, e, o) {
    return o(function () {
      Ag(e) && Rg(t);
    });
  }
  function Ag(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var o = e();
      return !Jt(t, o);
    } catch {
      return !0;
    }
  }
  function Rg(t) {
    var e = Bn(t, 2);
    e !== null && Bt(e, t, 2);
  }
  function $d(t) {
    var e = Tt();
    if (typeof t == "function") {
      var o = t;
      if (((t = o()), Rn)) {
        Ri(!0);
        try {
          o();
        } finally {
          Ri(!1);
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: si,
        lastRenderedState: t,
      }),
      e
    );
  }
  function zg(t, e, o, i) {
    return ((t.baseState = o), Jh(t, he, typeof i == "function" ? i : si));
  }
  function wS(t, e, o, i, n) {
    if (Ec(t)) throw Error(x(485));
    if (((t = e.action), t !== null)) {
      var l = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (a) {
          l.listeners.push(a);
        },
      };
      (Y.T !== null ? o(!0) : (l.isTransition = !1),
        i(l),
        (o = e.pending),
        o === null
          ? ((l.next = e.pending = l), Vg(e, l))
          : ((l.next = o.next), (e.pending = o.next = l)));
    }
  }
  function Vg(t, e) {
    var o = e.action,
      i = e.payload,
      n = t.state;
    if (e.isTransition) {
      var l = Y.T,
        a = {};
      ((a.types = l !== null ? l.types : null), (Y.T = a));
      try {
        var s = o(n, i),
          r = Y.S;
        (r !== null && r(a, s), bm(t, e, s));
      } catch (c) {
        Id(t, e, c);
      } finally {
        (l !== null && a.types !== null && (l.types = a.types), (Y.T = l));
      }
    } else
      try {
        ((l = o(n, i)), bm(t, e, l));
      } catch (c) {
        Id(t, e, c);
      }
  }
  function bm(t, e, o) {
    o !== null && typeof o == "object" && typeof o.then == "function"
      ? o.then(
          function (i) {
            ym(t, e, i);
          },
          function (i) {
            return Id(t, e, i);
          },
        )
      : ym(t, e, o);
  }
  function ym(t, e, o) {
    ((e.status = "fulfilled"),
      (e.value = o),
      Ng(e),
      (t.state = o),
      (e = t.pending),
      e !== null &&
        ((o = e.next),
        o === e ? (t.pending = null) : ((o = o.next), (e.next = o), Vg(t, o))));
  }
  function Id(t, e, o) {
    var i = t.pending;
    if (((t.pending = null), i !== null)) {
      i = i.next;
      do ((e.status = "rejected"), (e.reason = o), Ng(e), (e = e.next));
      while (e !== i);
    }
    t.action = null;
  }
  function Ng(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Dg(t, e) {
    return e;
  }
  function _m(t, e) {
    if (Q) {
      var o = me.formState;
      if (o !== null) {
        e: {
          var i = P;
          if (Q) {
            if (_e) {
              t: {
                for (var n = _e, l = vo; n.nodeType !== 8;) {
                  if (!l) {
                    n = null;
                    break t;
                  }
                  if (((n = go(n.nextSibling)), n === null)) {
                    n = null;
                    break t;
                  }
                }
                ((l = n.data), (n = l === "F!" || l === "F" ? n : null));
              }
              if (n) {
                ((_e = go(n.nextSibling)), (i = n.data === "F!"));
                break e;
              }
            }
            Fi(i);
          }
          i = !1;
        }
        i && (e = o[0]);
      }
    }
    return (
      (o = Tt()),
      (o.memoizedState = o.baseState = e),
      (i = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Dg,
        lastRenderedState: e,
      }),
      (o.queue = i),
      (o = Qg.bind(null, P, i)),
      (i.dispatch = o),
      (i = $d(!1)),
      (l = nf.bind(null, P, !1, i.queue)),
      (i = Tt()),
      (n = { state: e, dispatch: null, action: t, pending: null }),
      (i.queue = n),
      (o = wS.bind(null, P, n, l, o)),
      (n.dispatch = o),
      (i.memoizedState = t),
      [e, o, !1]
    );
  }
  function xm(t) {
    var e = Le();
    return Mg(e, he, t);
  }
  function Mg(t, e, o) {
    if (
      ((e = Jh(t, e, Dg)[0]),
      (t = wr(si)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var i = gs(e);
      } catch (a) {
        throw a === Xl ? _c : a;
      }
    else i = e;
    e = Le();
    var n = e.queue,
      l = n.dispatch;
    return (
      o !== e.memoizedState &&
        ((P.flags |= 2048),
        Bl(9, { destroy: void 0 }, TS.bind(null, n, o), null)),
      [i, l, t]
    );
  }
  function TS(t, e) {
    t.action = e;
  }
  function Sm(t) {
    var e = Le(),
      o = he;
    if (o !== null) return Mg(e, o, t);
    (Le(), (e = e.memoizedState), (o = Le()));
    var i = o.queue.dispatch;
    return ((o.memoizedState = t), [e, i, !1]);
  }
  function Bl(t, e, o, i) {
    return (
      (t = { tag: t, create: o, deps: i, inst: e, next: null }),
      (e = P.updateQueue),
      e === null && ((e = xc()), (P.updateQueue = e)),
      (o = e.lastEffect),
      o === null
        ? (e.lastEffect = t.next = t)
        : ((i = o.next), (o.next = t), (t.next = i), (e.lastEffect = t)),
      t
    );
  }
  function Bg() {
    return Le().memoizedState;
  }
  function Tr(t, e, o, i) {
    var n = Tt();
    ((P.flags |= t),
      (n.memoizedState = Bl(
        1 | e,
        { destroy: void 0 },
        o,
        i === void 0 ? null : i,
      )));
  }
  function Cc(t, e, o, i) {
    var n = Le();
    i = i === void 0 ? null : i;
    var l = n.memoizedState.inst;
    he !== null && i !== null && Fh(i, he.memoizedState.deps)
      ? (n.memoizedState = Bl(e, l, o, i))
      : ((P.flags |= t), (n.memoizedState = Bl(1 | e, l, o, i)));
  }
  function Cm(t, e) {
    Tr(8390656, 8, t, e);
  }
  function Wh(t, e) {
    Cc(2048, 8, t, e);
  }
  function OS(t) {
    P.flags |= 4;
    var e = P.updateQueue;
    if (e === null) ((e = xc()), (P.updateQueue = e), (e.events = [t]));
    else {
      var o = e.events;
      o === null ? (e.events = [t]) : o.push(t);
    }
  }
  function kg(t) {
    var e = Le().memoizedState;
    return (
      OS({ ref: e, nextImpl: t }),
      function () {
        if ((ie & 2) !== 0) throw Error(x(440));
        return e.impl.apply(void 0, arguments);
      }
    );
  }
  function Hg(t, e) {
    return Cc(4, 2, t, e);
  }
  function Ug(t, e) {
    return Cc(4, 4, t, e);
  }
  function Lg(t, e) {
    if (typeof e == "function") {
      t = t();
      var o = e(t);
      return function () {
        typeof o == "function" ? o() : e(null);
      };
    }
    if (e != null)
      return (
        (t = t()),
        (e.current = t),
        function () {
          e.current = null;
        }
      );
  }
  function qg(t, e, o) {
    ((o = o != null ? o.concat([t]) : null), Cc(4, 4, Lg.bind(null, e, t), o));
  }
  function ef() {}
  function $g(t, e) {
    var o = Le();
    e = e === void 0 ? null : e;
    var i = o.memoizedState;
    return e !== null && Fh(e, i[1]) ? i[0] : ((o.memoizedState = [t, e]), t);
  }
  function Ig(t, e) {
    var o = Le();
    e = e === void 0 ? null : e;
    var i = o.memoizedState;
    if (e !== null && Fh(e, i[1])) return i[0];
    if (((i = t()), Rn)) {
      Ri(!0);
      try {
        t();
      } finally {
        Ri(!1);
      }
    }
    return ((o.memoizedState = [i, e]), i);
  }
  function tf(t, e, o) {
    return o === void 0 || ((ai & 1073741824) !== 0 && (W & 261930) === 0)
      ? (t.memoizedState = e)
      : ((t.memoizedState = o), (t = Mb()), (P.lanes |= t), (Qi |= t), o);
  }
  function jg(t, e, o, i) {
    return Jt(o, e)
      ? o
      : Xi.current !== null
        ? ((t = tf(t, o, i)), Jt(t, e) || (je = !0), t)
        : (ai & 106) === 0 || ((ai & 1073741824) !== 0 && (W & 261930) === 0)
          ? ((je = !0), (t.memoizedState = o))
          : ((t = Mb()), (P.lanes |= t), (Qi |= t), e);
  }
  function Gg(t, e, o, i, n) {
    var l = ne.p;
    ne.p = l !== 0 && 8 > l ? l : 8;
    var a = Y.T,
      s = {};
    ((s.types = a !== null ? a.types : null), (Y.T = s), nf(t, !1, e, o));
    try {
      var r = n(),
        c = Y.S;
      if (
        (c !== null && c(s, r),
        r !== null && typeof r == "object" && typeof r.then == "function")
      ) {
        var m = SS(r, i);
        Ia(t, e, m, Kt(t));
      } else Ia(t, e, i, Kt(t));
    } catch (v) {
      Ia(t, e, { then: function () {}, status: "rejected", reason: v }, Kt());
    } finally {
      ((ne.p = l),
        a !== null && s.types !== null && (a.types = s.types),
        (Y.T = a));
    }
  }
  function AS() {}
  function jd(t, e, o, i) {
    if (t.tag !== 5) throw Error(x(476));
    var n = Yg(t).queue;
    Gg(
      t,
      n,
      e,
      yn,
      o === null
        ? AS
        : function () {
            return (Fg(t), o(i));
          },
    );
  }
  function Yg(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: yn,
      baseState: yn,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: si,
        lastRenderedState: yn,
      },
      next: null,
    };
    var o = {};
    return (
      (e.next = {
        memoizedState: o,
        baseState: o,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: si,
          lastRenderedState: o,
        },
        next: null,
      }),
      (t.memoizedState = e),
      (t = t.alternate),
      t !== null && (t.memoizedState = e),
      e
    );
  }
  function Fg(t) {
    var e = Yg(t);
    (e.next === null && (e = t.alternate.memoizedState),
      Ia(t, e.next.queue, {}, Kt()));
  }
  function of() {
    return dt(Il);
  }
  function Xg() {
    return Le().memoizedState;
  }
  function Pg() {
    return Le().memoizedState;
  }
  function RS(t) {
    for (var e = t.return; e !== null;) {
      switch (e.tag) {
        case 24:
        case 3:
          var o = Kt();
          t = Hi(o);
          var i = Ui(e, t, o);
          (i !== null && (Bt(i, e, o), La(i, e, o)),
            (e = { cache: qh() }),
            (t.payload = e));
          return;
      }
      e = e.return;
    }
  }
  function zS(t, e, o) {
    var i = Kt();
    ((o = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: o,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Ec(t)
        ? Zg(e, o)
        : ((o = Hh(t, e, o, i)), o !== null && (Bt(o, t, i), Kg(o, e, i))));
  }
  function Qg(t, e, o) {
    var i = Kt();
    Ia(t, e, o, i);
  }
  function Ia(t, e, o, i) {
    var n = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: o,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Ec(t)) Zg(e, n);
    else {
      var l = t.alternate;
      if (
        t.lanes === 0 &&
        (l === null || l.lanes === 0) &&
        ((l = e.lastRenderedReducer), l !== null)
      )
        try {
          var a = e.lastRenderedState,
            s = l(a, o);
          if (((n.hasEagerState = !0), (n.eagerState = s), Jt(s, a)))
            return (bc(t, e, n, 0), me === null && gc(), !1);
        } catch {}
      if (((o = Hh(t, e, n, i)), o !== null))
        return (Bt(o, t, i), Kg(o, e, i), !0);
    }
    return !1;
  }
  function nf(t, e, o, i) {
    if (
      ((i = {
        lane: 2,
        revertLane: mf(),
        gesture: null,
        action: i,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Ec(t))
    ) {
      if (e) throw Error(x(479));
    } else ((e = Hh(t, o, i, 2)), e !== null && Bt(e, t, 2));
  }
  function Ec(t) {
    var e = t.alternate;
    return t === P || (e !== null && e === P);
  }
  function Zg(t, e) {
    Ol = Zr = !0;
    var o = t.pending;
    (o === null ? (e.next = e) : ((e.next = o.next), (o.next = e)),
      (t.pending = e));
  }
  function Kg(t, e, o) {
    if ((o & 4194048) !== 0) {
      var i = e.lanes;
      ((i &= t.pendingLanes), (o |= i), (e.lanes = o), Bv(t, o));
    }
  }
  var Jr = {
      readContext: dt,
      use: Sc,
      useCallback: De,
      useContext: De,
      useEffect: De,
      useImperativeHandle: De,
      useLayoutEffect: De,
      useInsertionEffect: De,
      useMemo: De,
      useReducer: De,
      useRef: De,
      useState: De,
      useDebugValue: De,
      useDeferredValue: De,
      useTransition: De,
      useSyncExternalStore: De,
      useId: De,
      useHostTransitionStatus: De,
      useFormState: De,
      useActionState: De,
      useOptimistic: De,
      useMemoCache: De,
      useCacheRefresh: De,
      useEffectEvent: De,
    },
    Jg = {
      readContext: dt,
      use: Sc,
      useCallback: function (t, e) {
        return ((Tt().memoizedState = [t, e === void 0 ? null : e]), t);
      },
      useContext: dt,
      useEffect: Cm,
      useImperativeHandle: function (t, e, o) {
        ((o = o != null ? o.concat([t]) : null),
          Tr(4194308, 4, Lg.bind(null, e, t), o));
      },
      useLayoutEffect: function (t, e) {
        return Tr(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        Tr(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var o = Tt();
        e = e === void 0 ? null : e;
        var i = t();
        if (Rn) {
          Ri(!0);
          try {
            t();
          } finally {
            Ri(!1);
          }
        }
        return ((o.memoizedState = [i, e]), i);
      },
      useReducer: function (t, e, o) {
        var i = Tt();
        if (o !== void 0) {
          var n = o(e);
          if (Rn) {
            Ri(!0);
            try {
              o(e);
            } finally {
              Ri(!1);
            }
          }
        } else n = e;
        return (
          (i.memoizedState = i.baseState = n),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: n,
          }),
          (i.queue = t),
          (t = t.dispatch = zS.bind(null, P, t)),
          [i.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = Tt();
        return ((t = { current: t }), (e.memoizedState = t));
      },
      useState: function (t) {
        t = $d(t);
        var e = t.queue,
          o = Qg.bind(null, P, e);
        return ((e.dispatch = o), [t.memoizedState, o]);
      },
      useDebugValue: ef,
      useDeferredValue: function (t, e) {
        var o = Tt();
        return tf(o, t, e);
      },
      useTransition: function () {
        var t = $d(!1);
        return (
          (t = Gg.bind(null, P, t.queue, !0, !1)),
          (Tt().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, e, o) {
        var i = P,
          n = Tt();
        if (Q) {
          if (o === void 0) throw Error(x(407));
          o = o();
        } else {
          if (((o = e()), me === null)) throw Error(x(349));
          (W & 127) !== 0 || wg(i, e, o);
        }
        n.memoizedState = o;
        var l = { value: o, getSnapshot: e };
        return (
          (n.queue = l),
          Cm(Og.bind(null, i, l, t), [t]),
          (i.flags |= 2048),
          Bl(9, { destroy: void 0 }, Tg.bind(null, i, l, o, e), null),
          o
        );
      },
      useId: function () {
        var t = Tt(),
          e = me.identifierPrefix;
        if (Q) {
          var o = $o,
            i = qo;
          ((o = (i & ~(1 << (32 - Zt(i) - 1))).toString(32) + o),
            (e = "_" + e + "R_" + o),
            (o = Kr++),
            0 < o && (e += "H" + o.toString(32)),
            (e += "_"));
        } else ((o = CS++), (e = "_" + e + "r_" + o.toString(32) + "_"));
        return (t.memoizedState = e);
      },
      useHostTransitionStatus: of,
      useFormState: _m,
      useActionState: _m,
      useOptimistic: function (t) {
        var e = Tt();
        e.memoizedState = e.baseState = t;
        var o = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (e.queue = o),
          (e = nf.bind(null, P, !0, o)),
          (o.dispatch = e),
          [t, e]
        );
      },
      useMemoCache: Kh,
      useCacheRefresh: function () {
        return (Tt().memoizedState = RS.bind(null, P));
      },
      useEffectEvent: function (t) {
        var e = Tt(),
          o = { impl: t };
        return (
          (e.memoizedState = o),
          function () {
            if ((ie & 2) !== 0) throw Error(x(440));
            return o.impl.apply(void 0, arguments);
          }
        );
      },
    },
    Wg = {
      readContext: dt,
      use: Sc,
      useCallback: $g,
      useContext: dt,
      useEffect: Wh,
      useImperativeHandle: qg,
      useInsertionEffect: Hg,
      useLayoutEffect: Ug,
      useMemo: Ig,
      useReducer: wr,
      useRef: Bg,
      useState: function () {
        return wr(si);
      },
      useDebugValue: ef,
      useDeferredValue: function (t, e) {
        var o = Le();
        return jg(o, he.memoizedState, t, e);
      },
      useTransition: function () {
        var t = wr(si)[0],
          e = Le().memoizedState;
        return [typeof t == "boolean" ? t : gs(t), e];
      },
      useSyncExternalStore: Eg,
      useId: Xg,
      useHostTransitionStatus: of,
      useFormState: xm,
      useActionState: xm,
      useOptimistic: function (t, e) {
        var o = Le();
        return zg(o, he, t, e);
      },
      useMemoCache: Kh,
      useCacheRefresh: Pg,
      useEffectEvent: kg,
    },
    VS = {
      readContext: dt,
      use: Sc,
      useCallback: $g,
      useContext: dt,
      useEffect: Wh,
      useImperativeHandle: qg,
      useInsertionEffect: Hg,
      useLayoutEffect: Ug,
      useMemo: Ig,
      useReducer: Wu,
      useRef: Bg,
      useState: function () {
        return Wu(si);
      },
      useDebugValue: ef,
      useDeferredValue: function (t, e) {
        var o = Le();
        return he === null ? tf(o, t, e) : jg(o, he.memoizedState, t, e);
      },
      useTransition: function () {
        var t = Wu(si)[0],
          e = Le().memoizedState;
        return [typeof t == "boolean" ? t : gs(t), e];
      },
      useSyncExternalStore: Eg,
      useId: Xg,
      useHostTransitionStatus: of,
      useFormState: Sm,
      useActionState: Sm,
      useOptimistic: function (t, e) {
        var o = Le();
        return he !== null
          ? zg(o, he, t, e)
          : ((o.baseState = t), [t, o.queue.dispatch]);
      },
      useMemoCache: Kh,
      useCacheRefresh: Pg,
      useEffectEvent: kg,
    };
  function ed(t, e, o, i) {
    ((e = t.memoizedState),
      (o = o(i, e)),
      (o = o == null ? e : ve({}, e, o)),
      (t.memoizedState = o),
      t.lanes === 0 && (t.updateQueue.baseState = o));
  }
  var Gd = {
    enqueueSetState: function (t, e, o) {
      t = t._reactInternals;
      var i = Kt(),
        n = Hi(i);
      ((n.payload = e),
        o != null && (n.callback = o),
        (e = Ui(t, n, i)),
        e !== null && (Bt(e, t, i), La(e, t, i)));
    },
    enqueueReplaceState: function (t, e, o) {
      t = t._reactInternals;
      var i = Kt(),
        n = Hi(i);
      ((n.tag = 1),
        (n.payload = e),
        o != null && (n.callback = o),
        (e = Ui(t, n, i)),
        e !== null && (Bt(e, t, i), La(e, t, i)));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var o = Kt(),
        i = Hi(o);
      ((i.tag = 2),
        e != null && (i.callback = e),
        (e = Ui(t, i, o)),
        e !== null && (Bt(e, t, o), La(e, t, o)));
    },
  };
  function Em(t, e, o, i, n, l, a) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(i, l, a)
        : e.prototype && e.prototype.isPureReactComponent
          ? !Ka(o, i) || !Ka(n, l)
          : !0
    );
  }
  function wm(t, e, o, i) {
    ((t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(o, i),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(o, i),
      e.state !== t && Gd.enqueueReplaceState(e, e.state, null));
  }
  function zn(t, e) {
    var o = e;
    if ("ref" in e) {
      o = {};
      for (var i in e) i !== "ref" && (o[i] = e[i]);
    }
    if ((t = t.defaultProps)) {
      o === e && (o = ve({}, o));
      for (var n in t) o[n] === void 0 && (o[n] = t[n]);
    }
    return o;
  }
  function eb(t) {
    Ir(t);
  }
  function tb(t) {
    console.error(t);
  }
  function ob(t) {
    Ir(t);
  }
  function Wr(t, e) {
    try {
      var o = t.onUncaughtError;
      o(e.value, { componentStack: e.stack });
    } catch (i) {
      setTimeout(function () {
        throw i;
      });
    }
  }
  function Tm(t, e, o) {
    try {
      var i = t.onCaughtError;
      i(o.value, {
        componentStack: o.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null,
      });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function Yd(t, e, o) {
    return (
      (o = Hi(o)),
      (o.tag = 3),
      (o.payload = { element: null }),
      (o.callback = function () {
        Wr(t, e);
      }),
      o
    );
  }
  function ib(t) {
    return ((t = Hi(t)), (t.tag = 3), t);
  }
  function nb(t, e, o, i) {
    var n = o.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var l = i.value;
      ((t.payload = function () {
        return n(l);
      }),
        (t.callback = function () {
          Tm(e, o, i);
        }));
    }
    var a = o.stateNode;
    a !== null &&
      typeof a.componentDidCatch == "function" &&
      (t.callback = function () {
        (Tm(e, o, i),
          typeof n != "function" &&
            ($i === null ? ($i = new Set([this])) : $i.add(this)));
        var s = i.stack;
        this.componentDidCatch(i.value, {
          componentStack: s !== null ? s : "",
        });
      });
  }
  function NS(t, e, o, i, n) {
    if (
      ((o.flags |= 32768),
      i !== null && typeof i == "object" && typeof i.then == "function")
    ) {
      if (
        ((e = o.alternate),
        e !== null && wn(e, o, n, !0),
        (o = mt.current),
        o !== null)
      ) {
        switch (o.tag) {
          case 31:
          case 13:
          case 19:
            return (
              _t === null ? sc() : o.alternate === null && Me === 0 && (Me = 3),
              (o.flags &= -257),
              (o.flags |= 65536),
              (o.lanes = n),
              i === Xr
                ? (o.flags |= 16384)
                : ((e = o.updateQueue),
                  e === null ? (o.updateQueue = new Set([i])) : e.add(i),
                  sd(t, i, n)),
              !1
            );
          case 22:
            return (
              (o.flags |= 65536),
              i === Xr
                ? (o.flags |= 16384)
                : ((e = o.updateQueue),
                  e === null
                    ? ((e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([i]),
                      }),
                      (o.updateQueue = e))
                    : ((o = e.retryQueue),
                      o === null ? (e.retryQueue = new Set([i])) : o.add(i)),
                  sd(t, i, n)),
              !1
            );
        }
        throw Error(x(435, o.tag));
      }
      return (sd(t, i, n), sc(), !1);
    }
    if (Q)
      return (
        (e = mt.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = n),
            i !== Dd && ((t = Error(x(422), { cause: i })), Wa(mo(t, o))))
          : (i !== Dd && ((e = Error(x(423), { cause: i })), Wa(mo(e, o))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (n &= -n),
            (t.lanes |= n),
            (i = mo(i, o)),
            (n = Yd(t.stateNode, i, n)),
            Ju(t, n),
            Me !== 4 && (Me = 2)),
        !1
      );
    var l = Error(x(520), { cause: i });
    if (
      ((l = mo(l, o)),
      Fa === null ? (Fa = [l]) : Fa.push(l),
      Me !== 4 && (Me = 2),
      e === null)
    )
      return !0;
    ((i = mo(i, o)), (o = e));
    do {
      switch (o.tag) {
        case 3:
          return (
            (o.flags |= 65536),
            (t = n & -n),
            (o.lanes |= t),
            (t = Yd(o.stateNode, i, t)),
            Ju(o, t),
            !1
          );
        case 1:
          if (
            ((e = o.type),
            (l = o.stateNode),
            (o.flags & 128) === 0 &&
              (typeof e.getDerivedStateFromError == "function" ||
                (l !== null &&
                  typeof l.componentDidCatch == "function" &&
                  ($i === null || !$i.has(l)))))
          )
            return (
              (o.flags |= 65536),
              (n &= -n),
              (o.lanes |= n),
              (n = ib(n)),
              nb(n, t, o, i),
              Ju(o, n),
              !1
            );
          break;
        case 22:
          if (o.memoizedState !== null) return ((o.flags |= 65536), !1);
      }
      o = o.return;
    } while (o !== null);
    return !1;
  }
  var lf = Error(x(461)),
    je = !1;
  function Pe(t, e, o, i) {
    e.child = t === null ? bg(e, null, o, i) : An(e, t.child, o, i);
  }
  function Om(t, e, o, i, n) {
    o = o.render;
    var l = e.ref;
    if ("ref" in i) {
      var a = {};
      for (var s in i) s !== "ref" && (a[s] = i[s]);
    } else a = i;
    return (
      Tn(e),
      (i = Xh(t, e, o, a, l, n)),
      (s = Ph()),
      t !== null && !je
        ? (Qh(t, e, n), ri(t, e, n))
        : (Q && s && yc(e), (e.flags |= 1), Pe(t, e, i, n), e.child)
    );
  }
  function Am(t, e, o, i, n) {
    if (t === null) {
      var l = o.type;
      return typeof l == "function" &&
        !Uh(l) &&
        l.defaultProps === void 0 &&
        o.compare === null
        ? ((e.tag = 15), (e.type = l), lb(t, e, l, i, n))
        : ((t = Sr(o.type, null, i, e, e.mode, n)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((l = t.child), !sf(t, n))) {
      var a = l.memoizedProps;
      if (
        ((o = o.compare), (o = o !== null ? o : Ka), o(a, i) && t.ref === e.ref)
      )
        return ri(t, e, n);
    }
    return (
      (e.flags |= 1),
      (t = oi(l, i)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function lb(t, e, o, i, n) {
    if (t !== null) {
      var l = t.memoizedProps;
      if (Ka(l, i) && t.ref === e.ref)
        if (((je = !1), (e.pendingProps = i = l), sf(t, n)))
          (t.flags & 131072) !== 0 && (je = !0);
        else return ((e.lanes = t.lanes), ri(t, e, n));
    }
    return Fd(t, e, o, i, n);
  }
  function ab(t, e, o, i) {
    var n = i.children,
      l = t !== null ? t.memoizedState : null;
    if (
      (t === null &&
        e.stateNode === null &&
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      i.mode === "hidden")
    ) {
      if ((e.flags & 128) !== 0) {
        if (((l = l !== null ? l.baseLanes | o : o), t !== null)) {
          for (i = e.child = t.child, n = 0; i !== null;)
            ((n = n | i.lanes | i.childLanes), (i = i.sibling));
          i = n & ~l;
        } else ((i = 0), (e.child = null));
        return Rm(t, e, l, o, i);
      }
      if ((o & 536870912) !== 0)
        ((e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && Er(e, l !== null ? l.cachePool : null),
          l !== null ? gm(e, l) : Ld(),
          xg(e));
      else
        return (
          (i = e.lanes = 536870912),
          Rm(t, e, l !== null ? l.baseLanes | o : o, o, i)
        );
    } else
      l !== null
        ? (Er(e, l.cachePool), gm(e, l), qi(), (e.memoizedState = null))
        : (t !== null && Er(e, null), Ld(), qi());
    return (Pe(t, e, n, o), e.child);
  }
  function ja(t, e) {
    return (
      (t !== null && t.tag === 22) ||
        e.stateNode !== null ||
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      e.sibling
    );
  }
  function Rm(t, e, o, i, n) {
    var l = $h();
    return (
      (l = l === null ? null : { parent: Ie._currentValue, pool: l }),
      (e.memoizedState = { baseLanes: o, cachePool: l }),
      t !== null && Er(e, null),
      Ld(),
      xg(e),
      t !== null && wn(t, e, i, !0),
      (e.childLanes = n),
      null
    );
  }
  function Or(t, e) {
    return (
      (e = wc({ mode: e.mode, children: e.children }, t.mode)),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function zm(t, e, o) {
    return (
      An(e, t.child, null, o),
      (t = Or(e, e.pendingProps)),
      (t.flags |= 2),
      Yt(e),
      (e.memoizedState = null),
      t
    );
  }
  function DS(t, e, o) {
    var i = e.pendingProps,
      n = (e.flags & 128) !== 0;
    if (((e.flags &= -129), t === null)) {
      if (Q) {
        if (i.mode === "hidden")
          return (
            (t = Or(e, i)),
            (e.lanes = 536870912),
            (t.memoizedState = { baseLanes: 0, cachePool: null }),
            ja(null, t)
          );
        if (
          (qd(e),
          (t = _e)
            ? ((t = ay(t, vo)),
              (t = t !== null && t.data === "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: Yi !== null ? { id: qo, overflow: $o } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (o = dg(t)),
                (o.return = e),
                (e.child = o),
                (nt = e),
                (_e = null)))
            : (t = null),
          t === null)
        )
          throw Fi(e);
        return ((e.lanes = 536870912), null);
      }
      return Or(e, i);
    }
    var l = t.memoizedState;
    if (l !== null) {
      var a = l.dehydrated;
      if ((qd(e), n))
        if (e.flags & 256) ((e.flags &= -257), (e = zm(t, e, o)));
        else if (e.memoizedState !== null)
          ((e.child = t.child), (e.flags |= 128), (e = null));
        else throw Error(x(558));
      else if (
        (je || wn(t, e, o, !1), (n = (o & t.childLanes) !== 0), je || n)
      ) {
        if (Xi.current === null) {
          if (
            ((i = me),
            i !== null && ((a = kv(i, o)), a !== 0 && a !== l.retryLane))
          )
            throw ((l.retryLane = a), Bn(t, a), Bt(i, t, a), lf);
          sc();
        }
        e = zm(t, e, o);
      } else
        ((t = l.treeContext),
          (_e = go(a.nextSibling)),
          (nt = e),
          (Q = !0),
          (ki = null),
          (vo = !1),
          t !== null && fg(e, t),
          (e = Or(e, i)),
          (e.flags |= 134221824));
      return e;
    }
    return (
      (t = oi(t.child, { mode: i.mode, children: i.children })),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function sl(t, e) {
    var o = e.ref;
    if (o === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof o != "function" && typeof o != "object") throw Error(x(284));
      (t === null || t.ref !== o) && (e.flags |= 4194816);
    }
  }
  function Fd(t, e, o, i, n) {
    return (
      Tn(e),
      (o = Xh(t, e, o, i, void 0, n)),
      (i = Ph()),
      t !== null && !je
        ? (Qh(t, e, n), ri(t, e, n))
        : (Q && i && yc(e), (e.flags |= 1), Pe(t, e, o, n), e.child)
    );
  }
  function Vm(t, e, o, i, n, l) {
    return (
      Tn(e),
      (e.updateQueue = null),
      (o = Cg(e, i, o, n)),
      Sg(t),
      (i = Ph()),
      t !== null && !je
        ? (Qh(t, e, l), ri(t, e, l))
        : (Q && i && yc(e), (e.flags |= 1), Pe(t, e, o, l), e.child)
    );
  }
  function Nm(t, e, o, i, n) {
    if ((Tn(e), e.stateNode === null)) {
      var l = bl,
        a = o.contextType;
      (typeof a == "object" && a !== null && (l = dt(a)),
        (l = new o(i, l)),
        (e.memoizedState =
          l.state !== null && l.state !== void 0 ? l.state : null),
        (l.updater = Gd),
        (e.stateNode = l),
        (l._reactInternals = e),
        (l = e.stateNode),
        (l.props = i),
        (l.state = e.memoizedState),
        (l.refs = {}),
        jh(e),
        (a = o.contextType),
        (l.context = typeof a == "object" && a !== null ? dt(a) : bl),
        (l.state = e.memoizedState),
        (a = o.getDerivedStateFromProps),
        typeof a == "function" && (ed(e, o, a, i), (l.state = e.memoizedState)),
        typeof o.getDerivedStateFromProps == "function" ||
          typeof l.getSnapshotBeforeUpdate == "function" ||
          (typeof l.UNSAFE_componentWillMount != "function" &&
            typeof l.componentWillMount != "function") ||
          ((a = l.state),
          typeof l.componentWillMount == "function" && l.componentWillMount(),
          typeof l.UNSAFE_componentWillMount == "function" &&
            l.UNSAFE_componentWillMount(),
          a !== l.state && Gd.enqueueReplaceState(l, l.state, null),
          $a(e, i, l, n),
          qa(),
          (l.state = e.memoizedState)),
        typeof l.componentDidMount == "function" && (e.flags |= 4194308),
        (i = !0));
    } else if (t === null) {
      l = e.stateNode;
      var s = e.memoizedProps,
        r = zn(o, s);
      l.props = r;
      var c = l.context,
        m = o.contextType;
      ((a = bl), typeof m == "object" && m !== null && (a = dt(m)));
      var v = o.getDerivedStateFromProps;
      ((m =
        typeof v == "function" ||
        typeof l.getSnapshotBeforeUpdate == "function"),
        (s = e.pendingProps !== s),
        m ||
          (typeof l.UNSAFE_componentWillReceiveProps != "function" &&
            typeof l.componentWillReceiveProps != "function") ||
          ((s || c !== a) && wm(e, l, i, a)),
        (Oi = !1));
      var h = e.memoizedState;
      ((l.state = h),
        $a(e, i, l, n),
        qa(),
        (c = e.memoizedState),
        s || h !== c || Oi
          ? (typeof v == "function" && (ed(e, o, v, i), (c = e.memoizedState)),
            (r = Oi || Em(e, o, r, i, h, c, a))
              ? (m ||
                  (typeof l.UNSAFE_componentWillMount != "function" &&
                    typeof l.componentWillMount != "function") ||
                  (typeof l.componentWillMount == "function" &&
                    l.componentWillMount(),
                  typeof l.UNSAFE_componentWillMount == "function" &&
                    l.UNSAFE_componentWillMount()),
                typeof l.componentDidMount == "function" &&
                  (e.flags |= 4194308))
              : (typeof l.componentDidMount == "function" &&
                  (e.flags |= 4194308),
                (e.memoizedProps = i),
                (e.memoizedState = c)),
            (l.props = i),
            (l.state = c),
            (l.context = a),
            (i = r))
          : (typeof l.componentDidMount == "function" && (e.flags |= 4194308),
            (i = !1)));
    } else {
      ((l = e.stateNode),
        Hd(t, e),
        (a = e.memoizedProps),
        (m = zn(o, a)),
        (l.props = m),
        (v = e.pendingProps),
        (h = l.context),
        (c = o.contextType),
        (r = bl),
        typeof c == "object" && c !== null && (r = dt(c)),
        (s = o.getDerivedStateFromProps),
        (c =
          typeof s == "function" ||
          typeof l.getSnapshotBeforeUpdate == "function") ||
          (typeof l.UNSAFE_componentWillReceiveProps != "function" &&
            typeof l.componentWillReceiveProps != "function") ||
          ((a !== v || h !== r) && wm(e, l, i, r)),
        (Oi = !1),
        (h = e.memoizedState),
        (l.state = h),
        $a(e, i, l, n),
        qa());
      var d = e.memoizedState;
      a !== v ||
      h !== d ||
      Oi ||
      (t !== null && t.dependencies !== null && Fr(t.dependencies))
        ? (typeof s == "function" && (ed(e, o, s, i), (d = e.memoizedState)),
          (m =
            Oi ||
            Em(e, o, m, i, h, d, r) ||
            (t !== null && t.dependencies !== null && Fr(t.dependencies)))
            ? (c ||
                (typeof l.UNSAFE_componentWillUpdate != "function" &&
                  typeof l.componentWillUpdate != "function") ||
                (typeof l.componentWillUpdate == "function" &&
                  l.componentWillUpdate(i, d, r),
                typeof l.UNSAFE_componentWillUpdate == "function" &&
                  l.UNSAFE_componentWillUpdate(i, d, r)),
              typeof l.componentDidUpdate == "function" && (e.flags |= 4),
              typeof l.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof l.componentDidUpdate != "function" ||
                (a === t.memoizedProps && h === t.memoizedState) ||
                (e.flags |= 4),
              typeof l.getSnapshotBeforeUpdate != "function" ||
                (a === t.memoizedProps && h === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = i),
              (e.memoizedState = d)),
          (l.props = i),
          (l.state = d),
          (l.context = r),
          (i = m))
        : (typeof l.componentDidUpdate != "function" ||
            (a === t.memoizedProps && h === t.memoizedState) ||
            (e.flags |= 4),
          typeof l.getSnapshotBeforeUpdate != "function" ||
            (a === t.memoizedProps && h === t.memoizedState) ||
            (e.flags |= 1024),
          (i = !1));
    }
    return (
      (l = i),
      sl(t, e),
      (i = (e.flags & 128) !== 0),
      l || i
        ? ((l = e.stateNode),
          (o =
            i && typeof o.getDerivedStateFromError != "function"
              ? null
              : l.render()),
          (e.flags |= 1),
          t !== null && i
            ? ((e.child = An(e, t.child, null, n)),
              (e.child = An(e, null, o, n)))
            : Pe(t, e, o, n),
          (e.memoizedState = l.state),
          (t = e.child))
        : (t = ri(t, e, n)),
      t
    );
  }
  function Dm(t, e, o, i) {
    return (En(), (e.flags |= 256), Pe(t, e, o, i), e.child);
  }
  var Xd = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Pd(t) {
    return { baseLanes: t, cachePool: mg() };
  }
  function Qd(t, e, o) {
    return ((t = t !== null ? t.childLanes & ~o : 0), e && (t |= Xt), t);
  }
  function sb(t, e, o) {
    var i = e.pendingProps,
      n = !1,
      l = (e.flags & 128) !== 0,
      a;
    if (
      ((a = l) ||
        (a =
          t !== null && t.memoizedState === null ? !1 : (ft.current & 2) !== 0),
      a && ((n = !0), (e.flags &= -129)),
      (a = (e.flags & 32) !== 0),
      (e.flags &= -33),
      t === null)
    ) {
      if (Q) {
        if (
          (n ? Li(e) : qi(),
          (t = _e)
            ? ((t = ay(t, vo)),
              (t = t !== null && t.data !== "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: Yi !== null ? { id: qo, overflow: $o } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (o = dg(t)),
                (o.return = e),
                (e.child = o),
                (nt = e),
                (_e = null)))
            : (t = null),
          t === null)
        )
          throw Fi(e);
        return (yf(t) ? (e.lanes = 32) : (e.lanes = 536870912), null);
      }
      return (
        (l = i.children),
        (i = i.fallback),
        n
          ? (qi(),
            (n = e.mode),
            (l = wc({ mode: "hidden", children: l }, n)),
            (i = _n(i, n, o, null)),
            (l.return = e),
            (i.return = e),
            (l.sibling = i),
            (e.child = l),
            (i = e.child),
            (i.memoizedState = Pd(o)),
            (i.childLanes = Qd(t, a, o)),
            (e.memoizedState = Xd),
            ja(null, i))
          : (Li(e), af(e, l))
      );
    }
    var s = t.memoizedState;
    if (s !== null) {
      var r = s.dehydrated;
      if (r !== null) return MS(t, e, l, a, i, r, s, o);
    }
    return n
      ? (qi(),
        (n = i.fallback),
        (l = e.mode),
        (s = t.child),
        (r = s.sibling),
        (i = oi(s, { mode: "hidden", children: i.children })),
        (i.subtreeFlags = s.subtreeFlags & 1206910976),
        r !== null ? (n = oi(r, n)) : ((n = _n(n, l, o, null)), (n.flags |= 2)),
        (n.return = e),
        (i.return = e),
        (i.sibling = n),
        (e.child = i),
        ja(null, i),
        (i = e.child),
        (n = t.child.memoizedState),
        n === null
          ? (n = Pd(o))
          : ((l = n.cachePool),
            l !== null
              ? ((s = Ie._currentValue),
                (l = l.parent !== s ? { parent: s, pool: s } : l))
              : (l = mg()),
            (n = { baseLanes: n.baseLanes | o, cachePool: l })),
        (i.memoizedState = n),
        (i.childLanes = Qd(t, a, o)),
        (e.memoizedState = Xd),
        ja(t.child, i))
      : (Li(e),
        (o = t.child),
        (t = o.sibling),
        (o = oi(o, { mode: "visible", children: i.children })),
        (o.return = e),
        (o.sibling = null),
        t !== null &&
          ((a = e.deletions),
          a === null ? ((e.deletions = [t]), (e.flags |= 16)) : a.push(t)),
        (e.child = o),
        (e.memoizedState = null),
        o);
  }
  function af(t, e) {
    return (
      (e = wc({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function wc(t, e) {
    return ((t = Mt(22, t, null, e)), (t.lanes = 0), t);
  }
  function rr(t, e, o) {
    return (
      An(e, t.child, null, o),
      (t = af(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function MS(t, e, o, i, n, l, a, s) {
    if (o)
      return e.flags & 256
        ? (Li(e), (e.flags &= -257), rr(t, e, s))
        : e.memoizedState !== null
          ? (qi(), (e.child = t.child), (e.flags |= 128), null)
          : (qi(),
            (l = n.fallback),
            (a = e.mode),
            (n = wc({ mode: "visible", children: n.children }, a)),
            (l = _n(l, a, s, null)),
            (l.flags |= 2),
            (n.return = e),
            (l.return = e),
            (n.sibling = l),
            (e.child = n),
            An(e, t.child, null, s),
            (n = e.child),
            (n.memoizedState = Pd(s)),
            (n.childLanes = Qd(t, i, s)),
            (e.memoizedState = Xd),
            ja(null, n));
    if ((Li(e), yf(l))) {
      if (((i = l.nextSibling && l.nextSibling.dataset), i)) var r = i.dgst;
      return (
        (i = r),
        i !== "" &&
          ((n = Error(x(419))),
          (n.stack = ""),
          (n.digest = i),
          Wa({ value: n, source: null, stack: null })),
        rr(t, e, s)
      );
    }
    if ((je || wn(t, e, s, !1), (i = (s & t.childLanes) !== 0), je || i)) {
      if (Xi.current !== null) return rr(t, e, s);
      if (
        ((i = me), i !== null && ((n = kv(i, s)), n !== 0 && n !== a.retryLane))
      )
        throw ((a.retryLane = n), Bn(t, n), Bt(i, t, n), lf);
      return (_h(l) || sc(), rr(t, e, s));
    }
    return _h(l)
      ? ((e.flags |= 192), (e.child = t.child), null)
      : ((t = a.treeContext),
        (_e = go(l.nextSibling)),
        (nt = e),
        (Q = !0),
        (ki = null),
        (vo = !1),
        t !== null && fg(e, t),
        (e = af(e, n.children)),
        (e.flags |= 134221824),
        e);
  }
  function Mm(t, e, o) {
    t.lanes |= e;
    var i = t.alternate;
    (i !== null && (i.lanes |= e), Cr(t.return, e, o));
  }
  function Bm(t) {
    for (var e = null; t !== null;) {
      var o = t.alternate;
      (o !== null && Qr(o) === null && (e = t), (t = t.sibling));
    }
    return e;
  }
  function cr(t, e, o, i, n, l) {
    var a = t.memoizedState;
    a === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: i,
          tail: o,
          tailMode: n,
          treeForkCount: l,
        })
      : ((a.isBackwards = e),
        (a.rendering = null),
        (a.renderingStartTime = 0),
        (a.last = i),
        (a.tail = o),
        (a.tailMode = n),
        (a.treeForkCount = l));
  }
  function td(t) {
    var e = t.child;
    for (t.child = null; e !== null;) {
      var o = e.sibling;
      ((e.sibling = t.child), (t.child = e), (e = o));
    }
  }
  function Zd(t, e, o) {
    var i = e.pendingProps,
      n = i.revealOrder,
      l = i.tail;
    i = i.children;
    var a = ft.current;
    if (e.flags & 128) return (ts(e, a), null);
    var s = (a & 2) !== 0;
    if (
      (s ? ((a = (a & 1) | 2), (e.flags |= 128)) : (a &= 1),
      ts(e, a),
      n === "backwards" && t !== null
        ? (td(t), Pe(t, e, i, o), td(t))
        : Pe(t, e, i, o),
      (i = Q ? Ja : 0),
      !s && t !== null && (t.flags & 128) !== 0)
    )
      e: for (t = e.child; t !== null;) {
        if (t.tag === 13) t.memoizedState !== null && Mm(t, o, e);
        else if (t.tag === 19) Mm(t, o, e);
        else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break e;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) break e;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    switch (n) {
      case "backwards":
        ((o = Bm(e.child)),
          o === null
            ? ((n = e.child), (e.child = null))
            : ((n = o.sibling), (o.sibling = null), td(e)),
          cr(e, !0, n, null, l, i));
        break;
      case "unstable_legacy-backwards":
        for (o = null, n = e.child, e.child = null; n !== null;) {
          if (((t = n.alternate), t !== null && Qr(t) === null)) {
            e.child = n;
            break;
          }
          ((t = n.sibling), (n.sibling = o), (o = n), (n = t));
        }
        cr(e, !0, o, null, l, i);
        break;
      case "together":
        cr(e, !1, null, null, void 0, i);
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        ((o = Bm(e.child)),
          o === null
            ? ((n = e.child), (e.child = null))
            : ((n = o.sibling), (o.sibling = null)),
          cr(e, !1, n, o, l, i));
    }
    return e.child;
  }
  function km(t, e, o) {
    var i = e.pendingProps;
    return (Vi(e, e.type, i.value), Pe(t, e, i.children, o), e.child);
  }
  function ri(t, e, o) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      (Qi |= e.lanes),
      (o & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((wn(t, e, o, !1), (o & e.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(x(153));
    if (e.child !== null) {
      for (
        t = e.child, o = oi(t, t.pendingProps), e.child = o, o.return = e;
        t.sibling !== null;
      )
        ((t = t.sibling),
          (o = o.sibling = oi(t, t.pendingProps)),
          (o.return = e));
      o.sibling = null;
    }
    return e.child;
  }
  function sf(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && Fr(t)));
  }
  function BS(t, e, o) {
    switch (e.tag) {
      case 3:
        (Ur(e, e.stateNode.containerInfo),
          Vi(e, Ie, t.memoizedState.cache),
          En());
        break;
      case 27:
      case 5:
        Cd(e);
        break;
      case 4:
        Ur(e, e.stateNode.containerInfo);
        break;
      case 10:
        Vi(e, e.type, e.memoizedProps.value);
        break;
      case 31:
        if (e.memoizedState !== null) return ((e.flags |= 128), qd(e), null);
        break;
      case 13:
        var i = e.memoizedState;
        if (i !== null) {
          if (i.dehydrated !== null) return (Li(e), (e.flags |= 128), null);
          i = wn(t, e, o, !1);
          var n = e.child.childLanes;
          return i || (o & n) !== 0
            ? sb(t, e, o)
            : (Li(e), (t = ri(t, e, o)), t !== null ? t.sibling : null);
        }
        Li(e);
        break;
      case 19:
        if (e.flags & 128) return Zd(t, e, o);
        if (
          ((n = (t.flags & 128) !== 0),
          (i = (o & e.childLanes) !== 0),
          i || (wn(t, e, o, !1), (i = (o & e.childLanes) !== 0)),
          n)
        ) {
          if (i) return Zd(t, e, o);
          e.flags |= 128;
        }
        if (
          ((n = e.memoizedState),
          n !== null &&
            ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
          ts(e, ft.current),
          i)
        )
          break;
        return null;
      case 22:
        return ((e.lanes = 0), ab(t, e, o, e.pendingProps));
      case 24:
        Vi(e, Ie, t.memoizedState.cache);
    }
    return ri(t, e, o);
  }
  function rb(t, e, o) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) je = !0;
      else {
        if (!sf(t, o) && (e.flags & 128) === 0) return ((je = !1), BS(t, e, o));
        je = (t.flags & 131072) !== 0;
      }
    else ((je = !1), Q && (e.flags & 1048576) !== 0 && hg(e, Ja, e.index));
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        e: {
          var i = e.pendingProps;
          if (((t = mn(e.elementType)), (e.type = t), typeof t == "function"))
            Uh(t)
              ? ((i = zn(t, i)), (e.tag = 1), (e = Nm(null, e, t, i, o)))
              : ((e.tag = 0), (e = Fd(null, e, t, i, o)));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === wh) {
                ((e.tag = 11), (e = Om(null, e, t, i, o)));
                break e;
              } else if (n === Th) {
                ((e.tag = 14), (e = Am(null, e, t, i, o)));
                break e;
              } else if (n === Uo) {
                ((e.tag = 10), (e.type = t), (e = km(null, e, o)));
                break e;
              }
            }
            throw ((e = xd(t) || t), Error(x(306, e, "")));
          }
        }
        return e;
      case 0:
        return Fd(t, e, e.type, e.pendingProps, o);
      case 1:
        return ((i = e.type), (n = zn(i, e.pendingProps)), Nm(t, e, i, n, o));
      case 3:
        e: {
          if ((Ur(e, e.stateNode.containerInfo), t === null))
            throw Error(x(387));
          i = e.pendingProps;
          var l = e.memoizedState;
          ((n = l.element), Hd(t, e), $a(e, i, null, o));
          var a = e.memoizedState;
          if (
            ((i = a.cache),
            Vi(e, Ie, i),
            i !== l.cache && Bd(e, [Ie], o, !0),
            qa(),
            (i = a.element),
            l.isDehydrated)
          )
            if (
              ((l = { element: i, isDehydrated: !1, cache: a.cache }),
              (e.updateQueue.baseState = l),
              (e.memoizedState = l),
              e.flags & 256)
            ) {
              e = Dm(t, e, i, o);
              break e;
            } else if (i !== n) {
              ((n = mo(Error(x(424)), e)), Wa(n), (e = Dm(t, e, i, o)));
              break e;
            } else
              for (
                t = e.stateNode.containerInfo,
                  t.nodeType === 9
                    ? (t = t.body)
                    : (t = t.nodeName === "HTML" ? t.ownerDocument.body : t),
                  _e = go(t.firstChild),
                  nt = e,
                  Q = !0,
                  ki = null,
                  vo = !0,
                  o = bg(e, null, i, o),
                  e.child = o;
                o;
              )
                ((o.flags = (o.flags & -3) | 134221824), (o = o.sibling));
          else {
            if ((En(), i === n)) {
              e = ri(t, e, o);
              break e;
            }
            Pe(t, e, i, o);
          }
          e = e.child;
        }
        return e;
      case 26:
        return (
          sl(t, e),
          t === null
            ? (o = cv(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = o)
              : Q || (e.stateNode = Kb(e.type, e.pendingProps, Bi.current, e))
            : (e.memoizedState = cv(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState,
              )),
          null
        );
      case 27:
        return (
          Cd(e),
          t === null &&
            Q &&
            ((i = e.stateNode = sy(e.type, e.pendingProps, Bi.current)),
            (nt = e),
            (vo = !0),
            (n = _e),
            Ki(e.type) ? ((xh = n), (_e = go(i.firstChild))) : (_e = n)),
          Pe(t, e, e.pendingProps.children, o),
          sl(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
            Q &&
            ((n = i = _e) &&
              ((i = OC(i, e.type, e.pendingProps, vo)),
              i !== null
                ? ((e.stateNode = i),
                  (nt = e),
                  (_e = go(i.firstChild)),
                  (vo = !1),
                  (n = !0))
                : (n = !1)),
            n || Fi(e)),
          Cd(e),
          (n = e.type),
          (l = e.pendingProps),
          (a = t !== null ? t.memoizedProps : null),
          (i = l.children),
          gh(n, l) ? (i = null) : a !== null && gh(n, a) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((n = Xh(t, e, ES, null, null, o)), (Il._currentValue = n)),
          sl(t, e),
          Pe(t, e, i, o),
          e.child
        );
      case 6:
        return (
          t === null &&
            Q &&
            ((t = o = _e) &&
              ((o = AC(o, e.pendingProps, vo)),
              o !== null
                ? ((e.stateNode = o), (nt = e), (_e = null), (t = !0))
                : (t = !1)),
            t || Fi(e)),
          null
        );
      case 13:
        return sb(t, e, o);
      case 4:
        return (
          Ur(e, e.stateNode.containerInfo),
          (i = e.pendingProps),
          t === null ? (e.child = An(e, null, i, o)) : Pe(t, e, i, o),
          e.child
        );
      case 11:
        return Om(t, e, e.type, e.pendingProps, o);
      case 7:
        return ((i = e.pendingProps), sl(t, e), Pe(t, e, i, o), e.child);
      case 8:
        return (Pe(t, e, e.pendingProps.children, o), e.child);
      case 12:
        return (Pe(t, e, e.pendingProps.children, o), e.child);
      case 10:
        return km(t, e, o);
      case 9:
        return (
          (n = e.type._context),
          (i = e.pendingProps.children),
          Tn(e),
          (n = dt(n)),
          (i = i(n)),
          (e.flags |= 1),
          Pe(t, e, i, o),
          e.child
        );
      case 14:
        return Am(t, e, e.type, e.pendingProps, o);
      case 15:
        return lb(t, e, e.type, e.pendingProps, o);
      case 19:
        return Zd(t, e, o);
      case 31:
        return DS(t, e, o);
      case 22:
        return ab(t, e, o, e.pendingProps);
      case 24:
        return (
          Tn(e),
          (i = dt(Ie)),
          t === null
            ? ((n = $h()),
              n === null &&
                ((n = me),
                (l = qh()),
                (n.pooledCache = l),
                l.refCount++,
                l !== null && (n.pooledCacheLanes |= o),
                (n = l)),
              (e.memoizedState = { parent: i, cache: n }),
              jh(e),
              Vi(e, Ie, n))
            : ((t.lanes & o) !== 0 && (Hd(t, e), $a(e, null, null, o), qa()),
              (n = t.memoizedState),
              (l = e.memoizedState),
              n.parent !== i
                ? ((n = { parent: i, cache: i }),
                  (e.memoizedState = n),
                  e.lanes === 0 &&
                    (e.memoizedState = e.updateQueue.baseState = n),
                  Vi(e, Ie, i))
                : ((i = l.cache),
                  Vi(e, Ie, i),
                  i !== n.cache && Bd(e, [Ie], o, !0))),
          Pe(t, e, e.pendingProps.children, o),
          e.child
        );
      case 30:
        return (
          e.stateNode === null &&
            (e.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null,
            }),
          (i = e.pendingProps),
          i.name != null && i.name !== "auto"
            ? (e.flags |= t === null ? 18882560 : 18874368)
            : Q && yc(e),
          t !== null && t.memoizedProps.name !== i.name
            ? (e.flags |= 4194816)
            : sl(t, e),
          Pe(t, e, i.children, o),
          e.child
        );
      case 29:
        throw e.pendingProps;
    }
    throw Error(x(156, e.tag));
  }
  function Wo(t) {
    t.flags |= 4;
  }
  function od(t, e, o, i, n) {
    var l;
    if (
      ((l = (t.mode & 32) !== 0) &&
        (l =
          o === null
            ? hv(e, i)
            : hv(e, i) && (i.src !== o.src || i.srcSet !== o.srcSet)),
      l)
    ) {
      if (((t.flags |= 16777216), (n & 335544128) === n))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Hb()) t.flags |= 8192;
        else throw ((Sn = Xr), Ih);
    } else t.flags &= -16777217;
  }
  function Hm(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !dy(e)))
      if (Hb()) t.flags |= 8192;
      else throw ((Sn = Xr), Ih);
  }
  function ur(t, e) {
    (e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? Dv() : 536870912), (t.lanes |= e), (kl |= e)));
  }
  function Ta(t, e) {
    if (!Q)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var o = t.tail, i = null; o !== null;)
            (o.alternate !== null && (i = o), (o = o.sibling));
          i === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (i.sibling = null);
          break;
        default:
          for (e = t.tail, o = null; e !== null;)
            (e.alternate !== null && (o = e), (e = e.sibling));
          o === null ? (t.tail = null) : (o.sibling = null);
      }
  }
  function ye(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      o = 0,
      i = 0;
    if (e)
      for (var n = t.child; n !== null;)
        ((o |= n.lanes | n.childLanes),
          (i |= n.subtreeFlags & 1206910976),
          (i |= n.flags & 1206910976),
          (n.return = t),
          (n = n.sibling));
    else
      for (n = t.child; n !== null;)
        ((o |= n.lanes | n.childLanes),
          (i |= n.subtreeFlags),
          (i |= n.flags),
          (n.return = t),
          (n = n.sibling));
    return ((t.subtreeFlags |= i), (t.childLanes = o), e);
  }
  function kS(t, e, o) {
    var i = e.pendingProps;
    switch ((Lh(e), e.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (ye(e), null);
      case 1:
        return (ye(e), null);
      case 3:
        return (
          (o = e.stateNode),
          (i = null),
          t !== null && (i = t.memoizedState.cache),
          e.memoizedState.cache !== i && (e.flags |= 2048),
          ii(Ie),
          Nl(),
          o.pendingContext &&
            ((o.context = o.pendingContext), (o.pendingContext = null)),
          (t === null || t.child === null) &&
            (ll(e)
              ? Wo(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), Ku())),
          ye(e),
          null
        );
      case 26:
        var n = e.type,
          l = e.memoizedState;
        return (
          t === null
            ? (Wo(e),
              l !== null ? (ye(e), Hm(e, l)) : (ye(e), od(e, n, null, i, o)))
            : l
              ? l !== t.memoizedState
                ? (Wo(e), ye(e), Hm(e, l))
                : (ye(e), (e.flags &= -16777217))
              : ((t = t.memoizedProps),
                t !== i && Wo(e),
                ye(e),
                od(e, n, t, i, o)),
          null
        );
      case 27:
        if (
          (Lr(e),
          (o = Bi.current),
          (n = e.type),
          t !== null && e.stateNode != null)
        )
          t.memoizedProps !== i && Wo(e);
        else {
          if (!i) {
            if (e.stateNode === null) throw Error(x(166));
            return (ye(e), (e.subtreeFlags &= -33554433), null);
          }
          ((t = Io.current),
            ll(e) ? um(e, t) : ((t = sy(n, i, o)), (e.stateNode = t), Wo(e)));
        }
        return (ye(e), (e.subtreeFlags &= -33554433), null);
      case 5:
        if ((Lr(e), (n = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== i && Wo(e);
        else {
          if (!i) {
            if (e.stateNode === null) throw Error(x(166));
            return (ye(e), (e.subtreeFlags &= -33554433), null);
          }
          if (((l = Io.current), ll(e))) um(e, l);
          else {
            var a = ls(Bi.current);
            switch (l) {
              case 1:
                l = a.createElementNS("http://www.w3.org/2000/svg", n);
                break;
              case 2:
                l = a.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                break;
              default:
                switch (n) {
                  case "svg":
                    l = a.createElementNS("http://www.w3.org/2000/svg", n);
                    break;
                  case "math":
                    l = a.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n,
                    );
                    break;
                  case "script":
                    ((l = a.createElement("div")),
                      (l.innerHTML = "<script><\/script>"),
                      (l = l.removeChild(l.firstChild)));
                    break;
                  case "select":
                    ((l =
                      typeof i.is == "string"
                        ? a.createElement("select", { is: i.is })
                        : a.createElement("select")),
                      i.multiple
                        ? (l.multiple = !0)
                        : i.size && (l.size = i.size));
                    break;
                  default:
                    l =
                      typeof i.is == "string"
                        ? a.createElement(n, { is: i.is })
                        : a.createElement(n);
                }
            }
            ((l[ut] = e), (l[Ht] = i));
            e: for (a = e.child; a !== null;) {
              if (a.tag === 5 || a.tag === 6) l.appendChild(a.stateNode);
              else if (a.tag !== 4 && a.tag !== 27 && a.child !== null) {
                ((a.child.return = a), (a = a.child));
                continue;
              }
              if (a === e) break e;
              for (; a.sibling === null;) {
                if (a.return === null || a.return === e) break e;
                a = a.return;
              }
              ((a.sibling.return = a.return), (a = a.sibling));
            }
            e.stateNode = l;
            e: switch ((pt(l, n, i), n)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                i = !!i.autoFocus;
                break e;
              case "img":
                i = !0;
                break e;
              default:
                i = !1;
            }
            i && Wo(e);
          }
        }
        return (
          ye(e),
          (e.subtreeFlags &= -33554433),
          od(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, o),
          null
        );
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== i && Wo(e);
        else {
          if (typeof i != "string" && e.stateNode === null) throw Error(x(166));
          if (((t = Bi.current), ll(e))) {
            if (
              ((t = e.stateNode),
              (o = e.memoizedProps),
              (i = null),
              (n = nt),
              n !== null)
            )
              switch (n.tag) {
                case 27:
                case 5:
                  i = n.memoizedProps;
              }
            ((t[ut] = e),
              (t = !!(
                t.nodeValue === o ||
                (i !== null && i.suppressHydrationWarning === !0) ||
                Qb(t.nodeValue, o)
              )),
              t || Fi(e, !0));
          } else
            ((t = ls(t).createTextNode(i)), (t[ut] = e), (e.stateNode = t));
        }
        return (ye(e), null);
      case 31:
        if (((o = e.memoizedState), t === null || t.memoizedState !== null)) {
          if (((i = ll(e)), o !== null)) {
            if (t === null) {
              if (!i) throw Error(x(318));
              if (
                ((t = e.memoizedState),
                (t = t !== null ? t.dehydrated : null),
                !t)
              )
                throw Error(x(557));
              t[ut] = e;
            } else
              (En(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (ye(e), (t = !1));
          } else
            ((o = Ku()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = o),
              (t = !0));
          if (!t) return e.flags & 256 ? (Yt(e), e) : (Yt(e), null);
          if ((e.flags & 128) !== 0) throw Error(x(558));
        }
        return (ye(e), null);
      case 13:
        if (
          ((i = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((n = ll(e)), i !== null && i.dehydrated !== null)) {
            if (t === null) {
              if (!n) throw Error(x(318));
              if (
                ((n = e.memoizedState),
                (n = n !== null ? n.dehydrated : null),
                !n)
              )
                throw Error(x(317));
              n[ut] = e;
            } else
              (En(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (ye(e), (n = !1));
          } else
            ((n = Ku()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = n),
              (n = !0));
          if (!n) return e.flags & 256 ? (Yt(e), e) : (Yt(e), null);
        }
        return (
          Yt(e),
          (e.flags & 128) !== 0
            ? ((e.lanes = o), e)
            : ((o = i !== null),
              (t = t !== null && t.memoizedState !== null),
              o &&
                ((i = e.child),
                (n = null),
                i.alternate !== null &&
                  i.alternate.memoizedState !== null &&
                  i.alternate.memoizedState.cachePool !== null &&
                  (n = i.alternate.memoizedState.cachePool.pool),
                (l = null),
                i.memoizedState !== null &&
                  i.memoizedState.cachePool !== null &&
                  (l = i.memoizedState.cachePool.pool),
                l !== n && (i.flags |= 2048)),
              o !== t && o && (e.child.flags |= 8192),
              ur(e, e.updateQueue),
              ye(e),
              null)
        );
      case 4:
        return (
          Nl(),
          t === null && vf(e.stateNode.containerInfo),
          (e.flags |= 67108864),
          ye(e),
          null
        );
      case 10:
        return (ii(e.type), ye(e), null);
      case 19:
        if ((Yh(e), (i = e.memoizedState), i === null)) return (ye(e), null);
        if (((n = (e.flags & 128) !== 0), (l = i.rendering), l === null))
          if (n) Ta(i, !1);
          else {
            if (Me !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null;) {
                if (((l = Qr(t)), l !== null)) {
                  for (
                    e.flags |= 128,
                      Ta(i, !1),
                      t = l.updateQueue,
                      e.updateQueue = t,
                      ur(e, t),
                      e.subtreeFlags = 0,
                      t = o,
                      o = e.child;
                    o !== null;
                  )
                    (ug(o, t), (o = o.sibling));
                  return (
                    ts(e, (ft.current & 1) | 2),
                    Q && ei(e, i.treeForkCount),
                    e.child
                  );
                }
                t = t.sibling;
              }
            i.tail !== null &&
              Pt() > lc &&
              ((e.flags |= 128), (n = !0), Ta(i, !1), (e.lanes = 4194304));
          }
        else {
          if (!n)
            if (((t = Qr(l)), t !== null)) {
              if (
                ((e.flags |= 128),
                (n = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                ur(e, t),
                Ta(i, !0),
                i.tail === null &&
                  i.tailMode !== "collapsed" &&
                  i.tailMode !== "visible" &&
                  !l.alternate &&
                  !Q)
              )
                return (ye(e), null);
            } else
              2 * Pt() - i.renderingStartTime > lc &&
                o !== 536870912 &&
                ((e.flags |= 128), (n = !0), Ta(i, !1), (e.lanes = 4194304));
          i.isBackwards
            ? ((l.sibling = e.child), (e.child = l))
            : ((t = i.last),
              t !== null ? (t.sibling = l) : (e.child = l),
              (i.last = l));
        }
        if (i.tail !== null) {
          t = i.tail;
          e: {
            for (o = t; o !== null;) {
              if (o.alternate !== null) {
                o = !1;
                break e;
              }
              o = o.sibling;
            }
            o = !0;
          }
          return (
            (i.rendering = t),
            (i.tail = t.sibling),
            (i.renderingStartTime = Pt()),
            (t.sibling = null),
            (l = ft.current),
            (l = n ? (l & 1) | 2 : l & 1),
            i.tailMode === "visible" || i.tailMode === "collapsed" || !o || Q
              ? ts(e, l)
              : ((o = l), xe(mt, e), xe(ft, o), _t === null && (_t = e)),
            Q && ei(e, i.treeForkCount),
            t
          );
        }
        return (ye(e), null);
      case 22:
      case 23:
        return (
          Yt(e),
          Gh(),
          (i = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== i && (e.flags |= 8192)
            : i && (e.flags |= 8192),
          i
            ? (o & 536870912) !== 0 &&
              (e.flags & 128) === 0 &&
              (ye(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : ye(e),
          (o = e.updateQueue),
          o !== null && ur(e, o.retryQueue),
          (o = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (o = t.memoizedState.cachePool.pool),
          (i = null),
          e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (i = e.memoizedState.cachePool.pool),
          i !== o && (e.flags |= 2048),
          t !== null && ht(xn),
          null
        );
      case 24:
        return (
          (o = null),
          t !== null && (o = t.memoizedState.cache),
          e.memoizedState.cache !== o && (e.flags |= 2048),
          ii(Ie),
          ye(e),
          null
        );
      case 25:
        return null;
      case 30:
        return ((e.flags |= 33554432), ye(e), null);
    }
    throw Error(x(156, e.tag));
  }
  function HS(t, e) {
    switch ((Lh(e), e.tag)) {
      case 1:
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          ii(Ie),
          Nl(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (Lr(e), null);
      case 31:
        if (e.memoizedState !== null) {
          if ((Yt(e), e.alternate === null)) throw Error(x(340));
          En();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 13:
        if (
          (Yt(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(x(340));
          En();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return (
          Yh(e),
          (t = e.flags),
          t & 65536
            ? ((e.flags = (t & -65537) | 128),
              (t = e.memoizedState),
              t !== null && ((t.rendering = null), (t.tail = null)),
              (e.flags |= 4),
              e)
            : null
        );
      case 4:
        return (Nl(), null);
      case 10:
        return (ii(e.type), null);
      case 22:
      case 23:
        return (
          Yt(e),
          Gh(),
          t !== null && ht(xn),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 24:
        return (ii(Ie), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function cb(t, e) {
    switch ((Lh(e), e.tag)) {
      case 3:
        (ii(Ie), Nl());
        break;
      case 26:
      case 27:
      case 5:
        Lr(e);
        break;
      case 4:
        Nl();
        break;
      case 31:
        e.memoizedState !== null && Yt(e);
        break;
      case 13:
        Yt(e);
        break;
      case 19:
        Yh(e);
        break;
      case 10:
        ii(e.type);
        break;
      case 22:
      case 23:
        (Yt(e), Gh(), t !== null && ht(xn));
        break;
      case 24:
        ii(Ie);
    }
  }
  function bs(t, e) {
    try {
      var o = e.updateQueue,
        i = o !== null ? o.lastEffect : null;
      if (i !== null) {
        var n = i.next;
        o = n;
        do {
          if ((o.tag & t) === t) {
            i = void 0;
            var l = o.create,
              a = o.inst;
            ((i = l()), (a.destroy = i));
          }
          o = o.next;
        } while (o !== n);
      }
    } catch (s) {
      ue(e, e.return, s);
    }
  }
  function Pi(t, e, o) {
    try {
      var i = e.updateQueue,
        n = i !== null ? i.lastEffect : null;
      if (n !== null) {
        var l = n.next;
        i = l;
        do {
          if ((i.tag & t) === t) {
            var a = i.inst,
              s = a.destroy;
            if (s !== void 0) {
              ((a.destroy = void 0), (n = e));
              var r = o,
                c = s;
              try {
                c();
              } catch (m) {
                ue(n, r, m);
              }
            }
          }
          i = i.next;
        } while (i !== l);
      }
    } catch (m) {
      ue(e, e.return, m);
    }
  }
  function ub(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var o = t.stateNode;
      try {
        _g(e, o);
      } catch (i) {
        ue(t, t.return, i);
      }
    }
  }
  function db(t, e, o) {
    ((o.props = zn(t.type, t.memoizedProps)), (o.state = t.memoizedState));
    try {
      o.componentWillUnmount();
    } catch (i) {
      ue(t, e, i);
    }
  }
  function ko(t, e) {
    try {
      var o = t.ref;
      if (o !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var i = t.stateNode;
            break;
          case 30:
            var n = t.stateNode,
              l = li(t.memoizedProps, n);
            ((n.ref === null || n.ref.name !== l) && (n.ref = ty(l)),
              (i = n.ref));
            break;
          case 7:
            if (t.stateNode === null) {
              var a = new Wt(t);
              (kt(t.child, !1, wC, a, void 0, void 0), (t.stateNode = a));
            }
            i = t.stateNode;
            break;
          default:
            i = t.stateNode;
        }
        typeof o == "function" ? (t.refCleanup = o(i)) : (o.current = i);
      }
    } catch (s) {
      ue(t, e, s);
    }
  }
  function ct(t, e) {
    var o = t.ref,
      i = t.refCleanup;
    if (o !== null)
      if (typeof i == "function")
        try {
          i();
        } catch (n) {
          ue(t, e, n);
        } finally {
          ((t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null));
        }
      else if (typeof o == "function")
        try {
          o(null);
        } catch (n) {
          ue(t, e, n);
        }
      else o.current = null;
  }
  function ec(t, e) {
    if (
      (t.tag === 5 || t.tag === 27 || t.tag === 6) &&
      t.alternate === null &&
      e !== null
    )
      for (var o = 0; o < e.length; o++) ly(t.stateNode, e[o]);
  }
  function Um(t) {
    for (
      var e = t.return;
      e !== null && (cf(e) && ly(t.stateNode, e.stateNode), !rf(e));
    )
      e = e.return;
  }
  function Ga(t) {
    for (
      var e = t.return;
      e !== null && (cf(e) && TC(t.stateNode, e.stateNode), !rf(e));
    )
      e = e.return;
  }
  function rf(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function cf(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Kd(t) {
    var e = t.type,
      o = t.memoizedProps,
      i = t.stateNode;
    try {
      e: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          o.autoFocus && i.focus();
          break e;
        case "img":
          o.src ? (i.src = o.src) : o.srcSet && (i.srcset = o.srcSet);
      }
    } catch (n) {
      ue(t, t.return, n);
    }
  }
  function id(t, e, o) {
    try {
      var i = t.stateNode;
      (sC(i, t.type, o, e), (i[Ht] = e));
    } catch (n) {
      ue(t, t.return, n);
    }
  }
  function hb(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && Ki(t.type)) ||
      t.tag === 4
    );
  }
  function nd(t) {
    e: for (;;) {
      for (; t.sibling === null;) {
        if (t.return === null || hb(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
      ) {
        if (
          (t.tag === 27 && Ki(t.type)) ||
          t.flags & 2 ||
          t.child === null ||
          t.tag === 4
        )
          continue e;
        ((t.child.return = t), (t = t.child));
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Jd(t, e, o, i) {
    var n = t.tag;
    if (n === 5 || n === 6)
      ((n = t.stateNode),
        e
          ? (o.nodeType === 9
              ? o.body
              : o.nodeName === "HTML"
                ? o.ownerDocument.body
                : o
            ).insertBefore(n, e)
          : ((e =
              o.nodeType === 9
                ? o.body
                : o.nodeName === "HTML"
                  ? o.ownerDocument.body
                  : o),
            e.appendChild(n),
            (o = o._reactRootContainer),
            o != null || e.onclick !== null || (e.onclick = Lo)),
        ec(t, i),
        (oe = !0));
    else if (
      n !== 4 &&
      (n === 27 &&
        (ec(t, i), (i = null), Ki(t.type) && ((o = t.stateNode), (e = null))),
      (t = t.child),
      t !== null)
    )
      for (Jd(t, e, o, i), t = t.sibling; t !== null;)
        (Jd(t, e, o, i), (t = t.sibling));
  }
  function tc(t, e, o, i) {
    var n = t.tag;
    if (n === 5 || n === 6)
      ((n = t.stateNode),
        e ? o.insertBefore(n, e) : o.appendChild(n),
        ec(t, i),
        (oe = !0));
    else if (
      n !== 4 &&
      (n === 27 && (ec(t, i), (i = null), Ki(t.type) && (o = t.stateNode)),
      (t = t.child),
      t !== null)
    )
      for (tc(t, e, o, i), t = t.sibling; t !== null;)
        (tc(t, e, o, i), (t = t.sibling));
  }
  function fb(t) {
    var e = t.stateNode,
      o = t.memoizedProps;
    try {
      for (var i = t.type, n = e.attributes; n.length;)
        e.removeAttributeNode(n[0]);
      (pt(e, i, o), (e[ut] = t), (e[Ht] = o));
    } catch (l) {
      ue(t, t.return, l);
    }
  }
  var oc = !1,
    Ft = null;
  function Lm(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (oc = !0);
  }
  var Ho = null;
  function qm() {
    var t = Ho;
    return ((Ho = null), t);
  }
  var Dt = 0;
  function Pl(t, e, o, i, n) {
    return ((Dt = 0), pb(t.child, e, o, i, n));
  }
  function pb(t, e, o, i, n) {
    for (var l = !1; t !== null;) {
      if (t.tag === 5) {
        var a = t.stateNode;
        if (i !== null) {
          var s = bh(a);
          (i.push(s), s.view && (l = !0));
        } else l || (bh(a).view && (l = !0));
        ((oc = !0), Jb(a, Dt === 0 ? e : e + "_" + Dt, o), Dt++);
      } else
        (t.tag !== 22 || t.memoizedState === null) &&
          ((t.tag === 30 && n) || (pb(t.child, e, o, i, n) && (l = !0)));
      t = t.sibling;
    }
    return l;
  }
  function Go(t, e) {
    for (; t !== null;)
      (t.tag === 5
        ? Wb(t.stateNode, t.memoizedProps)
        : (t.tag !== 22 || t.memoizedState === null) &&
          ((t.tag === 30 && e) || Go(t.child, e)),
        (t = t.sibling));
  }
  function Ar(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null;) {
        if (
          (t.tag !== 22 || t.memoizedState === null) &&
          (Ar(t),
          t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)
        ) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto") throw Error(x(544));
          var o = e.name;
          ((e = di(e.default, e.share)),
            e !== "none" && (Pl(t, o, e, null, !1) || Go(t.child, !1)));
        }
        t = t.sibling;
      }
  }
  function Wd(t, e) {
    if (t.tag === 30) {
      var o = t.stateNode,
        i = t.memoizedProps,
        n = li(i, o),
        l = di(i.default, o.paired ? i.share : i.enter);
      l !== "none"
        ? Pl(t, n, l, null, !1)
          ? (Ar(t), o.paired || e || Hl(t, i.onEnter))
          : Go(t.child, !1)
        : Ar(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (Wd(t, e), (t = t.sibling));
    else Ar(t);
  }
  function eh(t) {
    if (Ft !== null && Ft.size !== 0) {
      var e = Ft;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null;) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var o = t.memoizedProps,
                i = o.name;
              if (i != null && i !== "auto") {
                var n = e.get(i);
                if (n !== void 0) {
                  var l = di(o.default, o.share);
                  if (
                    (l !== "none" &&
                      (Pl(t, i, l, null, !1)
                        ? ((l = t.stateNode),
                          (n.paired = l),
                          (l.paired = n),
                          Hl(t, o.onShare))
                        : Go(t.child, !1)),
                    e.delete(i),
                    e.size === 0)
                  )
                    break;
                }
              }
            }
            eh(t);
          }
          t = t.sibling;
        }
    }
  }
  function th(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps,
        o = li(e, t.stateNode),
        i = Ft !== null ? Ft.get(o) : void 0,
        n = di(e.default, i !== void 0 ? e.share : e.exit);
      (n !== "none" &&
        (Pl(t, o, n, null, !1)
          ? i !== void 0
            ? ((n = t.stateNode),
              (i.paired = n),
              (n.paired = i),
              Ft.delete(o),
              Hl(t, e.onShare))
            : Hl(t, e.onExit)
          : Go(t.child, !1)),
        Ft !== null && eh(t));
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (th(t), (t = t.sibling));
    else Ft !== null && eh(t);
  }
  function mb(t) {
    for (t = t.child; t !== null;) {
      if (t.tag === 30) {
        var e = t.memoizedProps,
          o = li(e, t.stateNode);
        ((e = di(e.default, e.update)),
          (t.flags &= -5),
          e !== "none" && Pl(t, o, e, (t.memoizedState = []), !1));
      } else (t.subtreeFlags & 33554432) !== 0 && mb(t);
      t = t.sibling;
    }
  }
  function oh(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null;) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && ((e.paired = null), Go(t.child, !1));
          }
          oh(t);
        }
        t = t.sibling;
      }
  }
  function Rr(t) {
    if (t.tag === 30) ((t.stateNode.paired = null), Go(t.child, !1), oh(t));
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (Rr(t), (t = t.sibling));
    else oh(t);
  }
  function vb(t) {
    for (t = t.child; t !== null;)
      (t.tag === 30
        ? Go(t.child, !1)
        : (t.subtreeFlags & 33554432) !== 0 && vb(t),
        (t = t.sibling));
  }
  function uf(t, e, o, i, n, l, a) {
    for (var s = !1; e !== null;) {
      if (e.tag === 5) {
        var r = e.stateNode;
        if (l !== null && Dt < l.length) {
          var c = l[Dt],
            m = bh(r);
          (c.view || m.view) && (s = !0);
          var v;
          if ((v = (t.flags & 4) === 0))
            if (m.clip) v = !0;
            else {
              v = c.rect;
              var h = m.rect;
              v =
                v.y !== h.y ||
                v.x !== h.x ||
                v.height !== h.height ||
                v.width !== h.width;
            }
          (v && (t.flags |= 4),
            m.abs
              ? (m = !c.abs)
              : ((c = c.rect),
                (m = m.rect),
                (m = c.height !== m.height || c.width !== m.width)),
            m && (t.flags |= 32));
        } else t.flags |= 32;
        ((t.flags & 4) !== 0 && Jb(r, Dt === 0 ? o : o + "_" + Dt, n),
          (s && (t.flags & 4) !== 0) ||
            (Ho === null && (Ho = []),
            Ho.push(r, Dt === 0 ? i : i + "_" + Dt, e.memoizedProps)),
          Dt++);
      } else
        (e.tag !== 22 || e.memoizedState === null) &&
          (e.tag === 30 && a
            ? (t.flags |= e.flags & 32)
            : uf(t, e.child, o, i, n, l, a) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function gb(t, e) {
    for (t = t.child; t !== null;) {
      if (t.tag === 30) {
        var o = t.memoizedProps,
          i = t.stateNode,
          n = li(o, i),
          l = di(o.default, o.update);
        if (e) {
          i = i.clones;
          var a = i === null ? null : i.map(fC);
        } else ((a = t.memoizedState), (t.memoizedState = null));
        i = t;
        var s = t.child;
        ((Dt = 0),
          (n = uf(i, s, n, n, l, a, !1)),
          (t.flags & 4) !== 0 && n && (e || Hl(t, o.onUpdate)));
      } else (t.subtreeFlags & 33554432) !== 0 && gb(t, e);
      t = t.sibling;
    }
  }
  var tt = !1,
    le = !1,
    Do = !1,
    ld = !1,
    $m = typeof WeakSet == "function" ? WeakSet : Set,
    ot = null,
    Mo = !1,
    Ma = !1,
    ic = !1,
    ih = !1;
  function US(t, e, o) {
    if (((t = t.containerInfo), (mh = jl), (t = og(t)), Bh(t))) {
      if ("selectionStart" in t)
        var i = { start: t.selectionStart, end: t.selectionEnd };
      else
        e: {
          i = ((i = t.ownerDocument) && i.defaultView) || window;
          var n = i.getSelection && i.getSelection();
          if (n && n.rangeCount !== 0) {
            i = n.anchorNode;
            var l = n.anchorOffset,
              a = n.focusNode;
            n = n.focusOffset;
            try {
              (i.nodeType, a.nodeType);
            } catch {
              i = null;
              break e;
            }
            var s = 0,
              r = -1,
              c = -1,
              m = 0,
              v = 0,
              h = t,
              d = null;
            t: for (;;) {
              for (
                var _;
                h !== i || (l !== 0 && h.nodeType !== 3) || (r = s + l),
                  h !== a || (n !== 0 && h.nodeType !== 3) || (c = s + n),
                  h.nodeType === 3 && (s += h.nodeValue.length),
                  (_ = h.firstChild) !== null;
              )
                ((d = h), (h = _));
              for (;;) {
                if (h === t) break t;
                if (
                  (d === i && ++m === l && (r = s),
                  d === a && ++v === n && (c = s),
                  (_ = h.nextSibling) !== null)
                )
                  break;
                ((h = d), (d = h.parentNode));
              }
              h = _;
            }
            i = r === -1 || c === -1 ? null : { start: r, end: c };
          } else i = null;
        }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (
      vh = { focusedElem: t, selectionRange: i },
        jl = !1,
        o = (o & 335544064) === o,
        ot = e,
        e = o ? 9270 : 1024;
      ot !== null;
    ) {
      if (((t = ot), o && ((i = t.deletions), i !== null)))
        for (l = 0; l < i.length; l++) o && th(i[l]);
      if (t.alternate === null && (t.flags & 2) !== 0) (o && Lm(t), dr(o));
      else {
        if (t.tag === 22) {
          if (((i = t.alternate), t.memoizedState !== null)) {
            (i !== null && i.memoizedState === null && o && th(i), dr(o));
            continue;
          } else if (i !== null && i.memoizedState !== null) {
            (o && Lm(t), dr(o));
            continue;
          }
        }
        ((i = t.child),
          (t.subtreeFlags & e) !== 0 && i !== null
            ? ((i.return = t), (ot = i))
            : (o && mb(t), dr(o)));
      }
    }
    Ft = null;
  }
  function dr(t) {
    for (; ot !== null;) {
      var e = ot,
        o = t,
        i = e.alternate,
        n = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && i !== null) {
            ((o = void 0), (n = i.memoizedProps), (i = i.memoizedState));
            var l = e.stateNode;
            try {
              var a = zn(e.type, n);
              ((o = l.getSnapshotBeforeUpdate(a, i)),
                (l.__reactInternalSnapshotBeforeUpdate = o));
            } catch (s) {
              ue(e, e.return, s);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (((i = e.stateNode.containerInfo), (o = i.nodeType), o === 9))
              yh(i);
            else if (o === 1)
              switch (i.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  yh(i);
                  break;
                default:
                  i.textContent = "";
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
        case 30:
          o &&
            i !== null &&
            ((o = li(i.memoizedProps, i.stateNode)),
            (n = e.memoizedProps),
            (n = di(n.default, n.update)),
            n !== "none" && Pl(i, o, n, (i.memoizedState = []), !0));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(x(163));
      }
      if (((i = e.sibling), i !== null)) {
        ((i.return = e.return), (ot = i));
        break;
      }
      ot = e.return;
    }
  }
  function bb(t, e, o) {
    var i = o.flags;
    switch (o.tag) {
      case 0:
      case 11:
      case 15:
        (Bo(t, o), i & 4 && bs(5, o));
        break;
      case 1:
        if ((Bo(t, o), i & 4))
          if (((t = o.stateNode), e === null))
            try {
              t.componentDidMount();
            } catch (a) {
              ue(o, o.return, a);
            }
          else {
            var n = zn(o.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(n, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (a) {
              ue(o, o.return, a);
            }
          }
        (i & 64 && ub(o), i & 512 && ko(o, o.return));
        break;
      case 3:
        if ((Bo(t, o), i & 64 && ((t = o.updateQueue), t !== null))) {
          if (((e = null), o.child !== null))
            switch (o.child.tag) {
              case 27:
              case 5:
                e = o.child.stateNode;
                break;
              case 1:
                e = o.child.stateNode;
            }
          try {
            _g(t, e);
          } catch (a) {
            ue(o, o.return, a);
          }
        }
        break;
      case 27:
        e === null && i & 4 && fb(o);
      case 26:
      case 5:
        (Bo(t, o), e === null && i & 4 && Kd(o), i & 512 && ko(o, o.return));
        break;
      case 12:
        Bo(t, o);
        break;
      case 31:
        (Bo(t, o), i & 4 && Sb(t, o));
        break;
      case 13:
        (Bo(t, o),
          i & 4 && Cb(t, o),
          i & 64 &&
            ((t = o.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((o = ZS.bind(null, o)), RC(t, o)))));
        break;
      case 22:
        if (((i = o.memoizedState !== null || tt), !i)) {
          var l = (e !== null && e.memoizedState !== null) || le;
          ((e = tt),
            (n = le),
            (tt = i),
            (le = l) && !n
              ? ((i = 2),
                (o.subtreeFlags & 8772) !== 0 && (i |= 1),
                So(t, o, i))
              : Bo(t, o),
            (tt = e),
            (le = n));
        }
        break;
      case 30:
        (Bo(t, o), i & 512 && ko(o, o.return));
        break;
      case 7:
        i & 512 && ko(o, o.return);
      default:
        Bo(t, o);
    }
  }
  function nh(t, e) {
    for (t = t.child; t !== null;) (yb(t, e), (t = t.sibling));
  }
  function yb(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var o = t.stateNode;
          if (e) {
            var i = o.style;
            typeof i.setProperty == "function"
              ? i.setProperty("display", "none", "important")
              : (i.display = "none");
          } else {
            var n = t.stateNode,
              l = t.memoizedProps.style,
              a = l != null && l.hasOwnProperty("display") ? l.display : null;
            n.style.display =
              a == null || typeof a == "boolean" ? "" : ("" + a).trim();
          }
        } catch (r) {
          ue(t, t.return, r);
        }
        lh(t, e);
        break;
      case 6:
        try {
          ((t.stateNode.nodeValue = e ? "" : t.memoizedProps), (oe = !0));
        } catch (r) {
          ue(t, t.return, r);
        }
        break;
      case 18:
        try {
          var s = t.stateNode;
          e ? iv(s, !0) : iv(t.stateNode, !1);
        } catch (r) {
          ue(t, t.return, r);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && nh(t, e);
        break;
      default:
        nh(t, e);
    }
  }
  function lh(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null;) {
        e: {
          var o = t,
            i = e;
          switch (o.tag) {
            case 4:
              yb(o, i);
              break e;
            case 22:
              o.memoizedState === null && lh(o, i);
              break e;
            default:
              lh(o, i);
          }
        }
        t = t.sibling;
      }
  }
  function _b(t) {
    var e = t.alternate;
    (e !== null && ((t.alternate = null), _b(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && fc(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  var Oe = null,
    Vt = !1;
  function xo(t, e, o) {
    for (o = o.child; o !== null;) (xb(t, e, o), (o = o.sibling));
  }
  function xb(t, e, o) {
    if (Qt && typeof Qt.onCommitFiberUnmount == "function")
      try {
        Qt.onCommitFiberUnmount(ds, o);
      } catch {}
    switch (o.tag) {
      case 26:
        (le || ct(o, e),
          xo(t, e, o),
          o.memoizedState
            ? o.memoizedState.count--
            : o.stateNode &&
              !le &&
              ((o = o.stateNode), o.parentNode.removeChild(o)));
        break;
      case 27:
        (le || ct(o, e), Ga(o));
        var i = Oe,
          n = Vt;
        (Ki(o.type) && ((Oe = o.stateNode), (Vt = !1)),
          xo(t, e, o),
          ry(o.stateNode, o.type, o.memoizedProps),
          (Oe = i),
          (Vt = n));
        break;
      case 5:
        (le || ct(o, e), Ga(o));
      case 6:
        if (
          (o.tag === 6 && Ga(o),
          (i = Oe),
          (n = Vt),
          (Oe = null),
          xo(t, e, o),
          (Oe = i),
          (Vt = n),
          Oe !== null)
        )
          if (Vt)
            try {
              ((Oe.nodeType === 9
                ? Oe.body
                : Oe.nodeName === "HTML"
                  ? Oe.ownerDocument.body
                  : Oe
              ).removeChild(o.stateNode),
                (oe = !0));
            } catch (l) {
              ue(o, e, l);
            }
          else
            try {
              (Oe.removeChild(o.stateNode), (oe = !0));
            } catch (l) {
              ue(o, e, l);
            }
        break;
      case 18:
        Oe !== null &&
          (Vt
            ? ((t = Oe),
              ov(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t,
                o.stateNode,
              ),
              Gl(t))
            : ov(Oe, o.stateNode));
        break;
      case 4:
        ((i = Oe),
          (n = Vt),
          (Oe = o.stateNode.containerInfo),
          (Vt = !0),
          xo(t, e, o),
          (Oe = i),
          (Vt = n));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (Pi(2, o, e), le || Pi(4, o, e), xo(t, e, o));
        break;
      case 1:
        (le ||
          (ct(o, e),
          (i = o.stateNode),
          typeof i.componentWillUnmount == "function" && db(o, e, i)),
          xo(t, e, o));
        break;
      case 21:
        xo(t, e, o);
        break;
      case 22:
        ((le = (i = le) || o.memoizedState !== null), xo(t, e, o), (le = i));
        break;
      case 30:
        (ct(o, e), xo(t, e, o));
        break;
      case 7:
        (le || ct(o, e), xo(t, e, o));
        break;
      default:
        xo(t, e, o);
    }
  }
  function Sb(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
    ) {
      t = t.dehydrated;
      try {
        Gl(t);
      } catch (o) {
        ue(e, e.return, o);
      }
    }
  }
  function Cb(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        Gl(t);
      } catch (o) {
        ue(e, e.return, o);
      }
  }
  function LS(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return (e === null && (e = t.stateNode = new $m()), e);
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new $m()),
          e
        );
      default:
        throw Error(x(435, t.tag));
    }
  }
  function hr(t, e) {
    var o = LS(t);
    e.forEach(function (i) {
      if (!o.has(i)) {
        o.add(i);
        var n = KS.bind(null, t, i);
        i.then(n, n);
      }
    });
  }
  function Et(t, e, o) {
    var i = e.deletions;
    if (i !== null)
      for (var n = 0; n < i.length; n++) {
        var l = i[n],
          a = t,
          s = e,
          r = s;
        e: for (; r !== null;) {
          switch (r.tag) {
            case 27:
              if (Ki(r.type)) {
                ((Oe = r.stateNode), (Vt = !1));
                break e;
              }
              break;
            case 5:
              ((Oe = r.stateNode), (Vt = !1));
              break e;
            case 3:
            case 4:
              ((Oe = r.stateNode.containerInfo), (Vt = !0));
              break e;
          }
          r = r.return;
        }
        if (Oe === null) throw Error(x(160));
        (xb(a, s, l),
          (Oe = null),
          (Vt = !1),
          (a = l.alternate),
          a !== null && (a.return = null),
          (l.return = null));
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null;) (Eb(e, t, o), (e = e.sibling));
  }
  var Co = null;
  function Eb(t, e, o) {
    var i = t.alternate,
      n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          n & 4 &&
          ((i = t.updateQueue), (i = i !== null ? i.events : null), i !== null)
        )
          for (var l = 0; l < i.length; l++) {
            var a = i[l];
            a.ref.impl = a.nextImpl;
          }
        (Et(e, t, o),
          wt(t),
          n & 4 && (Pi(3, t, t.return), bs(3, t), Pi(5, t, t.return)));
        break;
      case 1:
        (Et(e, t, o),
          wt(t),
          n & 512 && (le || i === null || ct(i, i.return)),
          n & 64 &&
            tt &&
            ((t = t.updateQueue),
            t !== null &&
              ((e = t.callbacks),
              e !== null &&
                ((o = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = o === null ? e : o.concat(e))))));
        break;
      case 26:
        if (
          ((l = Co),
          Et(e, t, o),
          wt(t),
          n & 512 && (le || i === null || ct(i, i.return)),
          n & 4)
        )
          if (
            ((n = i !== null ? i.memoizedState : null),
            (o = t.memoizedState),
            i === null)
          )
            if (o === null)
              if (t.stateNode === null)
                if (tt)
                  t.stateNode = Kb(t.type, t.memoizedProps, e.containerInfo, t);
                else {
                  e: {
                    ((e = t.type),
                      (o = t.memoizedProps),
                      (n = l.ownerDocument || l));
                    t: switch (e) {
                      case "title":
                        ((i = n.getElementsByTagName("title")[0]),
                          (!i ||
                            i[ps] ||
                            i[ut] ||
                            i.namespaceURI === "http://www.w3.org/2000/svg" ||
                            i.hasAttribute("itemprop")) &&
                            ((i = n.createElement(e)),
                            n.head.insertBefore(
                              i,
                              n.querySelector("head > title"),
                            )),
                          pt(i, e, o),
                          (i[ut] = t),
                          it(i),
                          (e = i));
                        break e;
                      case "link":
                        if (
                          (l = dv("link", "href", n).get(e + (o.href || "")))
                        ) {
                          for (a = 0; a < l.length; a++)
                            if (
                              ((i = l[a]),
                              i.getAttribute("href") ===
                                (o.href == null || o.href === ""
                                  ? null
                                  : o.href) &&
                                i.getAttribute("rel") ===
                                  (o.rel == null ? null : o.rel) &&
                                i.getAttribute("title") ===
                                  (o.title == null ? null : o.title) &&
                                i.getAttribute("crossorigin") ===
                                  (o.crossOrigin == null
                                    ? null
                                    : o.crossOrigin))
                            ) {
                              l.splice(a, 1);
                              break t;
                            }
                        }
                        ((i = n.createElement(e)),
                          pt(i, e, o),
                          n.head.appendChild(i));
                        break;
                      case "meta":
                        if (
                          (l = dv("meta", "content", n).get(
                            e + (o.content || ""),
                          ))
                        ) {
                          for (a = 0; a < l.length; a++)
                            if (
                              ((i = l[a]),
                              i.getAttribute("content") ===
                                (o.content == null ? null : "" + o.content) &&
                                i.getAttribute("name") ===
                                  (o.name == null ? null : o.name) &&
                                i.getAttribute("property") ===
                                  (o.property == null ? null : o.property) &&
                                i.getAttribute("http-equiv") ===
                                  (o.httpEquiv == null ? null : o.httpEquiv) &&
                                i.getAttribute("charset") ===
                                  (o.charSet == null ? null : o.charSet))
                            ) {
                              l.splice(a, 1);
                              break t;
                            }
                        }
                        ((i = n.createElement(e)),
                          pt(i, e, o),
                          n.head.appendChild(i));
                        break;
                      default:
                        throw Error(x(468, e));
                    }
                    ((i[ut] = t), it(i), (e = i));
                  }
                  t.stateNode = e;
                }
              else tt || Sh(l, t.type, t.stateNode);
            else t.stateNode = uv(l, o, t.memoizedProps);
          else
            n !== o
              ? (n === null
                  ? ((e = i.stateNode),
                    e === null || le || e.parentNode.removeChild(e))
                  : n.count--,
                o === null
                  ? tt || Sh(l, t.type, t.stateNode)
                  : uv(l, o, t.memoizedProps))
              : o === null &&
                t.stateNode !== null &&
                id(t, t.memoizedProps, i.memoizedProps);
        break;
      case 27:
        (Et(e, t, o),
          wt(t),
          n & 512 && (le || i === null || ct(i, i.return)),
          i !== null && n & 4 && id(t, t.memoizedProps, i.memoizedProps));
        break;
      case 5:
        if (
          ((l = Do),
          (Do = !1),
          Et(e, t, o),
          (Do = l),
          wt(t),
          n & 512 && (le || i === null || ct(i, i.return)),
          t.flags & 32)
        ) {
          e = t.stateNode;
          try {
            (Ml(e, ""), (oe = !0));
          } catch (m) {
            ue(t, t.return, m);
          }
        }
        (n & 4 &&
          t.stateNode != null &&
          ((e = t.memoizedProps), id(t, e, i !== null ? i.memoizedProps : e)),
          n & 1024 && (ld = !0));
        break;
      case 6:
        if ((Et(e, t, o), wt(t), n & 4)) {
          if (t.stateNode === null) throw Error(x(162));
          ((e = t.memoizedProps), (o = t.stateNode));
          try {
            ((o.nodeValue = e), (oe = !0));
          } catch (m) {
            ue(t, t.return, m);
          }
        }
        break;
      case 3:
        if (
          ((oe = !1),
          (Dr = null),
          (l = Co),
          (Co = as(e.containerInfo)),
          Et(e, t, o),
          (Co = l),
          wt(t),
          n & 4 && i !== null && i.memoizedState.isDehydrated)
        )
          try {
            Gl(e.containerInfo);
          } catch (m) {
            ue(t, t.return, m);
          }
        (ld && ((ld = !1), wb(t)), (oe = !1));
        break;
      case 4:
        ((n = Do),
          (Do = tt),
          (i = Xp()),
          (l = Co),
          (Co = as(t.stateNode.containerInfo)),
          Et(e, t, o),
          wt(t),
          (Co = l),
          oe && Ma && (ic = !0),
          (oe = i),
          (Do = n));
        break;
      case 12:
        (Et(e, t, o), wt(t));
        break;
      case 31:
        (Et(e, t, o),
          wt(t),
          n & 4 &&
            ((e = t.updateQueue),
            e !== null && ((t.updateQueue = null), hr(t, e))));
        break;
      case 13:
        (Et(e, t, o),
          wt(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (i !== null && i.memoizedState !== null) &&
            (Tc = Pt()),
          n & 4 &&
            ((e = t.updateQueue),
            e !== null && ((t.updateQueue = null), hr(t, e))));
        break;
      case 22:
        ((l = t.memoizedState !== null),
          (a = i !== null && i.memoizedState !== null));
        var s = tt,
          r = le,
          c = Do;
        ((tt = s || l),
          (Do = c || l),
          (le = r || a),
          Et(e, t, o),
          (le = r),
          (Do = c),
          (tt = s),
          wt(t),
          n & 8192 &&
            ((e = t.stateNode),
            (e._visibility = l ? e._visibility & -2 : e._visibility | 1),
            !l ||
              i === null ||
              a ||
              tt ||
              le ||
              ((e = a || le),
              (o = tt),
              (i = le),
              (tt = l || tt),
              (le = e),
              wi(t, 2),
              (tt = o),
              (le = i)),
            (!l && Do) || nh(t, l)),
          n & 4 &&
            ((e = t.updateQueue),
            e !== null &&
              ((o = e.retryQueue),
              o !== null && ((e.retryQueue = null), hr(t, o)))));
        break;
      case 19:
        (Et(e, t, o),
          wt(t),
          n & 4 &&
            ((e = t.updateQueue),
            e !== null && ((t.updateQueue = null), hr(t, e))));
        break;
      case 30:
        (n & 512 && (le || i === null || ct(i, i.return)),
          (n = Xp()),
          (l = Ma),
          (a = (o & 335544064) === o),
          (s = t.memoizedProps),
          (Ma = a && di(s.default, s.update) !== "none"),
          Et(e, t, o),
          wt(t),
          a && i !== null && oe && (t.flags |= 4),
          (Ma = l),
          (oe = n));
        break;
      case 21:
        break;
      case 7:
        (n & 512 && (le || i === null || ct(i, i.return)),
          i && i.stateNode !== null && (i.stateNode._fragmentFiber = t));
      default:
        (Et(e, t, o), wt(t));
    }
  }
  function wt(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var o, i = t.return; i !== null;) {
          if (hb(i)) {
            o = i;
            break;
          }
          i = i.return;
        }
        i = null;
        for (var n = t.return; n !== null;) {
          if (cf(n)) {
            var l = n.stateNode;
            i === null ? (i = [l]) : i.push(l);
          }
          if (rf(n)) break;
          n = n.return;
        }
        var a = i;
        if (o == null) throw Error(x(160));
        switch (o.tag) {
          case 27:
            var s = o.stateNode,
              r = nd(t);
            tc(t, r, s, a);
            break;
          case 5:
            var c = o.stateNode;
            o.flags & 32 && (Ml(c, ""), (o.flags &= -33));
            var m = nd(t);
            tc(t, m, c, a);
            break;
          case 3:
          case 4:
            var v = o.stateNode.containerInfo,
              h = nd(t);
            Jd(t, h, v, a);
            break;
          default:
            throw Error(x(161));
        }
      } catch (d) {
        ue(t, t.return, d);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function wb(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null;) {
        var e = t;
        (wb(e),
          e.tag === 5 &&
            e.flags & 1024 &&
            ((e = e.stateNode), (jl = !0), e.reset(), (jl = !1)),
          (t = t.sibling));
      }
  }
  function al(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null;) (Tb(e, t), (e = e.sibling));
    else gb(e, !1);
  }
  function Tb(t, e) {
    var o = t.alternate;
    if (o === null) Wd(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (((ih = Mo = !1), qm(), al(e, t), !Mo && !ic)) {
            if (((t = Ho), t !== null))
              for (var i = 0; i < t.length; i += 3) {
                o = t[i];
                var n = t[i + 1];
                (Wb(o, t[i + 2]),
                  (o = o.ownerDocument.documentElement),
                  o !== null &&
                    o.animate(
                      { opacity: [0, 0], pointerEvents: ["none", "none"] },
                      {
                        duration: 0,
                        fill: "forwards",
                        pseudoElement: "::view-transition-group(" + n + ")",
                      },
                    ));
              }
            ((t = e.containerInfo),
              (t =
                t.nodeType === 9
                  ? t.documentElement
                  : t.ownerDocument.documentElement),
              t !== null &&
                t.style.viewTransitionName === "" &&
                ((t.style.viewTransitionName = "none"),
                t.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(root)",
                  },
                ),
                t.animate(
                  { width: [0, 0], height: [0, 0] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition",
                  },
                )),
              (ih = !0));
          }
          Ho = null;
          break;
        case 5:
          al(e, t);
          break;
        case 4:
          ((i = Mo), (Mo = !1), al(e, t), Mo && (ic = !0), (Mo = i));
          break;
        case 22:
          t.memoizedState === null &&
            (o.memoizedState !== null ? Wd(t, !1) : al(e, t));
          break;
        case 30:
          ((i = Mo), (n = qm()), (Mo = !1), al(e, t), Mo && (t.flags |= 4));
          var l = t.memoizedProps,
            a = t.stateNode;
          ((e = li(l, a)), (a = li(o.memoizedProps, a)));
          var s = di(l.default, l.update);
          (s === "none"
            ? (e = !1)
            : ((l = o.memoizedState),
              (o.memoizedState = null),
              (o = t.child),
              (Dt = 0),
              (e = uf(t, o, e, a, s, l, !0)),
              Dt !== (l === null ? 0 : l.length) && (t.flags |= 32)),
            (t.flags & 4) !== 0 && e
              ? (Hl(t, t.memoizedProps.onUpdate), (Ho = n))
              : n !== null && (n.push.apply(n, Ho), (Ho = n)),
            (Mo = (t.flags & 32) !== 0 ? !0 : i));
          break;
        default:
          al(e, t);
      }
  }
  function Bo(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null;) (bb(t, e.alternate, e), (e = e.sibling));
  }
  function wi(t, e) {
    for (t = t.child; t !== null;) {
      var o = t,
        i = e;
      switch (o.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (Pi(4, o, o.return), wi(o, i));
          break;
        case 1:
          ct(o, o.return);
          var n = o.stateNode;
          (typeof n.componentWillUnmount == "function" && db(o, o.return, n),
            wi(o, i));
          break;
        case 27:
          (i & 2) !== 0 && ry(o.stateNode, o.type, o.memoizedProps);
        case 5:
          (ct(o, o.return), (o.tag !== 5 && o.tag !== 27) || Ga(o), wi(o, i));
          break;
        case 6:
          Ga(o);
          break;
        case 26:
          (ct(o, o.return),
            (n = o.stateNode),
            o.memoizedState !== null ||
              n === null ||
              le ||
              n.parentNode.removeChild(n),
            wi(o, i));
          break;
        case 22:
          o.memoizedState === null && wi(o, i);
          break;
        case 30:
          (ct(o, o.return), wi(o, i));
          break;
        case 7:
          ct(o, o.return);
        default:
          wi(o, i);
      }
      t = t.sibling;
    }
  }
  function So(t, e, o) {
    for (
      o = (e.subtreeFlags & 8772) !== 0 ? o : o & -2, e = e.child;
      e !== null;
    ) {
      var i = e.alternate,
        n = t,
        l = e,
        a = l.flags,
        s = (o & 1) !== 0;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          (So(n, l, o), bs(4, l));
          break;
        case 1:
          if (
            (So(n, l, o),
            (i = l),
            (n = i.stateNode),
            typeof n.componentDidMount == "function")
          )
            try {
              n.componentDidMount();
            } catch (m) {
              ue(i, i.return, m);
            }
          if (((i = l), (n = i.updateQueue), n !== null)) {
            var r = i.stateNode;
            try {
              var c = n.shared.hiddenCallbacks;
              if (c !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < c.length; n++)
                  yg(c[n], r);
            } catch (m) {
              ue(i, i.return, m);
            }
          }
          (s && a & 64 && ub(l), ko(l, l.return));
          break;
        case 27:
          (o & 2) !== 0 && fb(l);
        case 5:
          ((l.tag !== 5 && l.tag !== 27) || Um(l),
            So(n, l, o),
            s && i === null && a & 4 && Kd(l),
            ko(l, l.return));
          break;
        case 6:
          Um(l);
          break;
        case 26:
          ((r = l.stateNode),
            l.memoizedState !== null ||
              r === null ||
              tt ||
              Sh(as(r.ownerDocument), l.type, r),
            So(n, l, o),
            s && i === null && a & 4 && Kd(l),
            ko(l, l.return));
          break;
        case 12:
          So(n, l, o);
          break;
        case 31:
          (So(n, l, o), s && a & 4 && Sb(n, l));
          break;
        case 13:
          (So(n, l, o), s && a & 4 && Cb(n, l));
          break;
        case 22:
          (l.memoizedState === null && So(n, l, o), ko(l, l.return));
          break;
        case 30:
          (So(n, l, o), ko(l, l.return));
          break;
        case 7:
          ko(l, l.return);
        default:
          So(n, l, o);
      }
      e = e.sibling;
    }
  }
  function df(t, e) {
    var o = null;
    (t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (o = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (t = e.memoizedState.cachePool.pool),
      t !== o && (t != null && t.refCount++, o != null && vs(o)));
  }
  function hf(t, e) {
    ((t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && vs(t)));
  }
  function co(t, e, o, i) {
    var n = (o & 335544064) === o;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null;) (Ob(t, e, o, i), (e = e.sibling));
    else n && vb(e);
  }
  function Ob(t, e, o, i) {
    var n = (o & 335544064) === o;
    n &&
      e.alternate === null &&
      e.return !== null &&
      e.return.alternate !== null &&
      Rr(e);
    var l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (co(t, e, o, i), l & 2048 && bs(9, e));
        break;
      case 1:
        co(t, e, o, i);
        break;
      case 3:
        (co(t, e, o, i),
          n &&
            ih &&
            ((t = t.containerInfo),
            (t =
              t.nodeType === 9
                ? t.body
                : t.nodeName === "HTML"
                  ? t.ownerDocument.body
                  : t),
            t.style.viewTransitionName === "root" &&
              (t.style.viewTransitionName = ""),
            (t = t.ownerDocument.documentElement),
            t !== null &&
              t.style.viewTransitionName === "none" &&
              (t.style.viewTransitionName = "")),
          l & 2048 &&
            ((l = null),
            e.alternate !== null && (l = e.alternate.memoizedState.cache),
            (e = e.memoizedState.cache),
            e !== l && (e.refCount++, l != null && vs(l))));
        break;
      case 12:
        if (l & 2048) {
          (co(t, e, o, i), (l = e.stateNode));
          try {
            var a = e.memoizedProps,
              s = a.id,
              r = a.onPostCommit;
            typeof r == "function" &&
              r(
                s,
                e.alternate === null ? "mount" : "update",
                l.passiveEffectDuration,
                -0,
              );
          } catch (c) {
            ue(e, e.return, c);
          }
        } else co(t, e, o, i);
        break;
      case 31:
        co(t, e, o, i);
        break;
      case 13:
        co(t, e, o, i);
        break;
      case 23:
        break;
      case 22:
        ((a = e.stateNode),
          (s = e.alternate),
          e.memoizedState !== null
            ? (n && s !== null && s.memoizedState === null && Rr(s),
              a._visibility & 2 ? co(t, e, o, i) : Ya(t, e))
            : (n && s !== null && s.memoizedState !== null && Rr(e),
              a._visibility & 2
                ? co(t, e, o, i)
                : ((a._visibility |= 2),
                  rl(t, e, o, i, (e.subtreeFlags & 10256) !== 0 || !1))),
          l & 2048 && df(s, e));
        break;
      case 24:
        (co(t, e, o, i), l & 2048 && hf(e.alternate, e));
        break;
      case 30:
        (n &&
          ((l = e.alternate), l !== null && (Go(l.child, !0), Go(e.child, !0))),
          co(t, e, o, i));
        break;
      default:
        co(t, e, o, i);
    }
  }
  function rl(t, e, o, i, n) {
    for (
      n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
      e !== null;
    ) {
      var l = t,
        a = e,
        s = o,
        r = i,
        c = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          (rl(l, a, s, r, n), bs(8, a));
          break;
        case 23:
          break;
        case 22:
          var m = a.stateNode;
          (a.memoizedState !== null
            ? m._visibility & 2
              ? rl(l, a, s, r, n)
              : Ya(l, a)
            : ((m._visibility |= 2), rl(l, a, s, r, n)),
            n && c & 2048 && df(a.alternate, a));
          break;
        case 24:
          (rl(l, a, s, r, n), n && c & 2048 && hf(a.alternate, a));
          break;
        default:
          rl(l, a, s, r, n);
      }
      e = e.sibling;
    }
  }
  function Ya(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) {
        var o = t,
          i = e,
          n = i.flags;
        switch (i.tag) {
          case 22:
            (Ya(o, i), n & 2048 && df(i.alternate, i));
            break;
          case 24:
            (Ya(o, i), n & 2048 && hf(i.alternate, i));
            break;
          default:
            Ya(o, i);
        }
        e = e.sibling;
      }
  }
  var vn = 8192;
  function fn(t, e, o) {
    if (t.subtreeFlags & vn)
      for (t = t.child; t !== null;) (Ab(t, e, o), (t = t.sibling));
  }
  function Ab(t, e, o) {
    switch (t.tag) {
      case 26:
        (fn(t, e, o),
          t.flags & vn &&
            (t.memoizedState !== null
              ? jC(o, Co, t.memoizedState, t.memoizedProps)
              : ((t = t.stateNode), (e & 335544128) === e && fv(o, t))));
        break;
      case 5:
        (fn(t, e, o),
          t.flags & vn &&
            ((t = t.stateNode), (e & 335544128) === e && fv(o, t)));
        break;
      case 3:
      case 4:
        var i = Co;
        ((Co = as(t.stateNode.containerInfo)), fn(t, e, o), (Co = i));
        break;
      case 22:
        t.memoizedState === null &&
          ((i = t.alternate),
          i !== null && i.memoizedState !== null
            ? ((i = vn), (vn = 16777216), fn(t, e, o), (vn = i))
            : fn(t, e, o));
        break;
      case 30:
        if (
          (t.flags & vn) !== 0 &&
          ((i = t.memoizedProps.name), i != null && i !== "auto")
        ) {
          var n = t.stateNode;
          ((n.paired = null), Ft === null && (Ft = new Map()), Ft.set(i, n));
        }
        fn(t, e, o);
        break;
      default:
        fn(t, e, o);
    }
  }
  function Rb(t) {
    var e = t.alternate;
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null;
      do ((e = t.sibling), (t.sibling = null), (t = e));
      while (t !== null);
    }
  }
  function Oa(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var o = 0; o < e.length; o++) {
          var i = e[o];
          ((ot = i), Vb(i, t));
        }
      Rb(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) (zb(t), (t = t.sibling));
  }
  function zb(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (Oa(t), t.flags & 2048 && Pi(9, t, t.return));
        break;
      case 3:
        Oa(t);
        break;
      case 12:
        Oa(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null &&
        e._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), zr(t))
          : Oa(t);
        break;
      default:
        Oa(t);
    }
  }
  function zr(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var o = 0; o < e.length; o++) {
          var i = e[o];
          ((ot = i), Vb(i, t));
        }
      Rb(t);
    }
    for (t = t.child; t !== null;) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          (Pi(8, e, e.return), zr(e));
          break;
        case 22:
          ((o = e.stateNode),
            o._visibility & 2 && ((o._visibility &= -3), zr(e)));
          break;
        default:
          zr(e);
      }
      t = t.sibling;
    }
  }
  function Vb(t, e) {
    for (; ot !== null;) {
      var o = ot;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Pi(8, o, e);
          break;
        case 23:
        case 22:
          if (o.memoizedState !== null && o.memoizedState.cachePool !== null) {
            var i = o.memoizedState.cachePool.pool;
            i != null && i.refCount++;
          }
          break;
        case 24:
          vs(o.memoizedState.cache);
      }
      if (((i = o.child), i !== null)) ((i.return = o), (ot = i));
      else
        e: for (o = t; ot !== null;) {
          i = ot;
          var n = i.sibling,
            l = i.return;
          if ((_b(i), i === o)) {
            ot = null;
            break e;
          }
          if (n !== null) {
            ((n.return = l), (ot = n));
            break e;
          }
          ot = l;
        }
    }
  }
  var qS = {
      getCacheForType: function (t) {
        var e = dt(Ie),
          o = e.data.get(t);
        return (o === void 0 && ((o = t()), e.data.set(t, o)), o);
      },
      cacheSignal: function () {
        return dt(Ie).controller.signal;
      },
    },
    $S = typeof WeakMap == "function" ? WeakMap : Map,
    ie = 0,
    me = null,
    K = null,
    W = 0,
    re = 0,
    jt = null,
    Ni = !1,
    Ql = !1,
    ff = !1,
    ci = 0,
    Me = 0,
    Qi = 0,
    Cn = 0,
    nc = 0,
    Xt = 0,
    kl = 0,
    Fa = null,
    Nt = null,
    ah = !1,
    Tc = 0,
    Nb = 0,
    lc = 1 / 0,
    ac = null,
    $i = null,
    Re = 0,
    wo = null,
    Vn = null,
    jo = 0,
    sh = 0,
    rh = null,
    Db = null,
    Rl = null,
    zl = null,
    Vl = null,
    Xa = 0,
    Vr = null;
  function Kt() {
    return (ie & 2) !== 0 && W !== 0 ? W & -W : Y.T !== null ? mf() : Hv();
  }
  function Mb() {
    if (Xt === 0)
      if ((W & 536870912) === 0 || Q) {
        var t = Ws;
        ((Ws <<= 1), (Ws & 3932160) === 0 && (Ws = 262144), (Xt = t));
      } else Xt = 536870912;
    return ((t = mt.current), t !== null && (t.flags |= 32), Xt);
  }
  function Hl(t, e) {
    if (e != null) {
      var o = t.stateNode,
        i = o.ref;
      (i === null && (i = o.ref = ty(li(t.memoizedProps, o))),
        zl === null && (zl = []),
        zl.push(e.bind(null, i)));
    }
  }
  function Bt(t, e, o) {
    (((t === me && (re === 2 || re === 9)) || t.cancelPendingCommit !== null) &&
      (Ul(t, 0), Di(t, W, Xt, !1)),
      fs(t, o),
      ((ie & 2) === 0 || t !== me) &&
        (t === me &&
          ((ie & 2) === 0 && (Cn |= o), Me === 4 && Di(t, W, Xt, !1)),
        Fo(t)));
  }
  function Bb(t, e, o) {
    if ((ie & 6) !== 0) throw Error(x(327));
    var i = (!o && (e & 127) === 0 && (e & t.expiredLanes) === 0) || hs(t, e),
      n = i ? GS(t, e) : ad(t, e, !0),
      l = i;
    do {
      if (n === 0) {
        Ql && !i && Di(t, e, 0, !1);
        break;
      } else {
        if (((o = t.current.alternate), l && !IS(o))) {
          ((n = ad(t, e, !1)), (l = !1));
          continue;
        }
        if (n === 2) {
          if (((l = e), t.errorRecoveryDisabledLanes & l)) var a = 0;
          else
            ((a = t.pendingLanes & -536870913),
              (a = a !== 0 ? a : a & 536870912 ? 536870912 : 0));
          if (a !== 0) {
            e = a;
            e: {
              var s = t;
              n = Fa;
              var r = s.current.memoizedState.isDehydrated;
              if (
                (r && (Ul(s, a).flags |= 256),
                (a = ad(s, a, !1)),
                a !== 2 && a !== 6)
              ) {
                if (ff && !r) {
                  ((s.errorRecoveryDisabledLanes |= l), (Cn |= l), (n = 4));
                  break e;
                }
                ((l = Nt),
                  (Nt = n),
                  l !== null &&
                    (Nt === null ? (Nt = l) : Nt.push.apply(Nt, l)));
              }
              n = a;
            }
            if (((l = !1), n !== 2)) continue;
          }
        }
        if (n === 1) {
          (Ul(t, 0), Di(t, e, 0, !0));
          break;
        }
        e: {
          switch (((i = t), (l = n), l)) {
            case 0:
            case 1:
              throw Error(x(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e) break;
            case 6:
              Di(i, e, Xt, !Ni);
              break e;
            case 2:
              Nt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(x(329));
          }
          if ((e & 62914560) === e && ((n = Tc + 300 - Pt()), 10 < n)) {
            if ((Di(i, e, Xt, !Ni), hc(i, 0, !0) !== 0)) break e;
            ((jo = e),
              (i.timeoutHandle = gf(
                Im.bind(
                  null,
                  i,
                  o,
                  Nt,
                  ac,
                  ah,
                  e,
                  Xt,
                  Cn,
                  kl,
                  Ni,
                  l,
                  "Throttled",
                  -0,
                  0,
                ),
                n,
              )));
            break e;
          }
          Im(i, o, Nt, ac, ah, e, Xt, Cn, kl, Ni, l, null, -0, 0);
        }
      }
      break;
    } while (!0);
    Fo(t);
  }
  function Im(t, e, o, i, n, l, a, s, r, c, m, v, h, d) {
    t.timeoutHandle = -1;
    var _ = e.subtreeFlags,
      S = (l & 335544064) === l;
    if (
      ((v = null),
      (S || _ & 8192 || (_ & 16785408) === 16785408) &&
        ((v = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: Lo,
        }),
        (Ft = null),
        Ab(e, l, v),
        S &&
          ((_ = v),
          (S = t.containerInfo),
          (S = (S.nodeType === 9 ? S : S.ownerDocument).__reactViewTransition),
          S != null &&
            (_.count++,
            (_.waitingForViewTransition = !0),
            (_ = ss.bind(_)),
            S.finished.then(_, _))),
        (_ =
          (l & 62914560) === l
            ? Tc - Pt()
            : (l & 4194048) === l
              ? Nb - Pt()
              : 0),
        (_ = GC(v, _)),
        _ !== null))
    ) {
      ((jo = l),
        (t.cancelPendingCommit = _(
          Gm.bind(null, t, e, l, o, i, n, a, s, r, c, m, v, null, h, d),
        )),
        Di(t, l, a, !c));
      return;
    }
    Gm(t, e, l, o, i, n, a, s, r, c, m, v);
  }
  function IS(t) {
    for (var e = t; ;) {
      var o = e.tag;
      if (
        (o === 0 || o === 11 || o === 15) &&
        e.flags & 16384 &&
        ((o = e.updateQueue), o !== null && ((o = o.stores), o !== null))
      )
        for (var i = 0; i < o.length; i++) {
          var n = o[i],
            l = n.getSnapshot;
          n = n.value;
          try {
            if (!Jt(l(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (((o = e.child), e.subtreeFlags & 16384 && o !== null))
        ((o.return = e), (e = o));
      else {
        if (e === t) break;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    }
    return !0;
  }
  function Di(t, e, o, i) {
    ((e = Nv(t, e)),
      (e &= ~nc),
      (e &= ~Cn),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      i && (t.warmLanes |= e),
      (i = t.expirationTimes));
    for (var n = e; 0 < n;) {
      var l = 31 - Zt(n),
        a = 1 << l;
      ((i[l] = -1), (n &= ~a));
    }
    o !== 0 && Mv(t, o, e);
  }
  function Oc() {
    return (ie & 6) === 0 ? (ys(0, !1), !1) : !0;
  }
  function pf() {
    if (K !== null) {
      if (re === 0) var t = K.return;
      else ((t = K), (ti = kn = null), Zh(t), (Tl = null), (es = 0), (t = K));
      for (; t !== null;) (cb(t.alternate, t), (t = t.return));
      K = null;
    }
  }
  function Ul(t, e) {
    var o = t.timeoutHandle;
    return (
      o !== -1 && ((t.timeoutHandle = -1), uC(o)),
      (o = t.cancelPendingCommit),
      o !== null && ((t.cancelPendingCommit = null), o()),
      (jo = 0),
      pf(),
      (me = t),
      (K = o = oi(t.current, null)),
      (W = e),
      (re = 0),
      (jt = null),
      (Ni = !1),
      (Ql = hs(t, e)),
      (ff = !1),
      (kl = Xt = nc = Cn = Qi = Me = 0),
      (Nt = Fa = null),
      (ah = !1),
      (ci = Nv(t, e)),
      gc(),
      o
    );
  }
  function kb(t, e) {
    ((P = null),
      (Y.H = Jr),
      e === Xl || e === _c
        ? ((e = mm()), (re = 3))
        : e === Ih
          ? ((e = mm()), (re = 4))
          : (re =
              e === lf
                ? 8
                : e !== null &&
                    typeof e == "object" &&
                    typeof e.then == "function"
                  ? 6
                  : 1),
      (jt = e),
      K === null && ((Me = 1), Wr(t, mo(e, t.current))));
  }
  function Hb() {
    var t = mt.current;
    return t === null
      ? !0
      : (W & 4194048) === W
        ? _t === null
        : (W & 62914560) === W || (W & 536870912) !== 0
          ? t === _t
          : !1;
  }
  function Ub() {
    var t = Y.H;
    return ((Y.H = Jr), t === null ? Jr : t);
  }
  function Lb() {
    var t = Y.A;
    return ((Y.A = qS), t);
  }
  function sc() {
    ((Me = 4),
      Ni || ((W & 4194048) !== W && mt.current !== null) || (Ql = !0),
      ((Qi & 134217727) === 0 && (Cn & 134217727) === 0) ||
        me === null ||
        Di(me, W, Xt, !1));
  }
  function ad(t, e, o) {
    var i = ie;
    ie |= 2;
    var n = Ub(),
      l = Lb();
    ((me !== t || W !== e) && ((ac = null), Ul(t, e)), (e = !1));
    var a = Me;
    e: do
      try {
        if (re !== 0 && K !== null) {
          var s = K,
            r = jt;
          switch (re) {
            case 8:
              (pf(), (a = 6));
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              mt.current === null && (e = !0);
              var c = re;
              if (((re = 0), (jt = null), xl(t, s, r, c), o && Ql)) {
                a = 0;
                break e;
              }
              break;
            default:
              ((c = re), (re = 0), (jt = null), xl(t, s, r, c));
          }
        }
        (jS(), (a = Me));
        break;
      } catch (m) {
        kb(t, m);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (ti = kn = null),
      (ie = i),
      (Y.H = n),
      (Y.A = l),
      K === null && ((me = null), (W = 0), gc()),
      a
    );
  }
  function jS() {
    for (; K !== null;) qb(K);
  }
  function GS(t, e) {
    var o = ie;
    ie |= 2;
    var i = Ub(),
      n = Lb();
    me !== t || W !== e
      ? ((ac = null), (lc = Pt() + 500), Ul(t, e))
      : (Ql = hs(t, e));
    e: do
      try {
        if (re !== 0 && K !== null) {
          e = K;
          var l = jt;
          t: switch (re) {
            case 1:
              ((re = 0), (jt = null), xl(t, e, l, 1));
              break;
            case 2:
            case 9:
              if (pm(l)) {
                ((re = 0), (jt = null), jm(e));
                break;
              }
              ((e = function () {
                ((re !== 2 && re !== 9) || me !== t || (re = 7), Fo(t));
              }),
                l.then(e, e));
              break e;
            case 3:
              re = 7;
              break e;
            case 4:
              re = 5;
              break e;
            case 7:
              pm(l)
                ? ((re = 0), (jt = null), jm(e))
                : ((re = 0), (jt = null), xl(t, e, l, 7));
              break;
            case 5:
              var a = null;
              switch (K.tag) {
                case 26:
                  a = K.memoizedState;
                case 5:
                case 27:
                  var s = K;
                  if (a ? dy(a) : s.stateNode.complete) {
                    ((re = 0), (jt = null));
                    var r = s.sibling;
                    if (r !== null) K = r;
                    else {
                      var c = s.return;
                      c !== null ? ((K = c), Ac(c)) : (K = null);
                    }
                    break t;
                  }
              }
              ((re = 0), (jt = null), xl(t, e, l, 5));
              break;
            case 6:
              ((re = 0), (jt = null), xl(t, e, l, 6));
              break;
            case 8:
              (pf(), (Me = 6));
              break e;
            default:
              throw Error(x(462));
          }
        }
        YS();
        break;
      } catch (m) {
        kb(t, m);
      }
    while (!0);
    return (
      (ti = kn = null),
      (Y.H = i),
      (Y.A = n),
      (ie = o),
      K !== null ? 0 : ((me = null), (W = 0), gc(), Me)
    );
  }
  function YS() {
    for (; K !== null && !r1();) qb(K);
  }
  function qb(t) {
    var e = rb(t.alternate, t, ci);
    ((t.memoizedProps = t.pendingProps), e === null ? Ac(t) : (K = e));
  }
  function jm(t) {
    var e = t,
      o = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Vm(o, e, e.pendingProps, e.type, void 0, W);
        break;
      case 11:
        e = Vm(o, e, e.pendingProps, e.type.render, e.ref, W);
        break;
      case 5:
        Zh(e);
        var i = e;
        i === nt &&
          (Q
            ? (Yr(i), i.tag === 5 && i.stateNode != null && (_e = i.stateNode))
            : (Yr(i), (Q = !0)));
      default:
        (cb(o, e), (e = K = ug(e, ci)), (e = rb(o, e, ci)));
    }
    ((t.memoizedProps = t.pendingProps), e === null ? Ac(t) : (K = e));
  }
  function xl(t, e, o, i) {
    ((ti = kn = null), Zh(e), (Tl = null), (es = 0));
    var n = e.return;
    try {
      if (NS(t, n, e, o, W)) {
        ((Me = 1), Wr(t, mo(o, t.current)), (K = null));
        return;
      }
    } catch (l) {
      if (n !== null) throw ((K = n), l);
      ((Me = 1), Wr(t, mo(o, t.current)), (K = null));
      return;
    }
    e.flags & 32768
      ? (Q || i === 1
          ? (t = !0)
          : Ql || (W & 536870912) !== 0
            ? (t = !1)
            : ((Ni = t = !0),
              (i === 2 || i === 9 || i === 3 || i === 6) &&
                ((i = mt.current),
                i !== null && i.tag === 13 && (i.flags |= 16384))),
        $b(e, t))
      : Ac(e);
  }
  function Ac(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        $b(e, Ni);
        return;
      }
      t = e.return;
      var o = kS(e.alternate, e, ci);
      if (o !== null) {
        K = o;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        K = e;
        return;
      }
      K = e = t;
    } while (e !== null);
    Me === 0 && (Me = 5);
  }
  function $b(t, e) {
    do {
      var o = HS(t.alternate, t);
      if (o !== null) {
        ((o.flags &= 32767), (K = o));
        return;
      }
      if (
        ((o = t.return),
        o !== null &&
          ((o.flags |= 32768), (o.subtreeFlags = 0), (o.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        K = t;
        return;
      }
      K = t = o;
    } while (t !== null);
    ((Me = 6), (K = null));
  }
  function Gm(t, e, o, i, n, l, a, s, r, c, m, v) {
    t.cancelPendingCommit = null;
    do Rc();
    while (Re !== 0);
    if ((ie & 6) !== 0) throw Error(x(327));
    if (e !== null) {
      if (e === t.current) throw Error(x(177));
      (t === me && ((K = me = null), (W = 0)),
        (Vn = e),
        (wo = t),
        (jo = o),
        (rh = n),
        (Db = i),
        FS(t, e, o, a, s, r, v));
    }
  }
  function FS(t, e, o, i, n, l, a) {
    var s = e.lanes | e.childLanes;
    if (
      ((sh = s),
      (s |= kh),
      b1(t, o, s, i, n, l),
      (zl = null),
      (o & 335544064) === o
        ? ((Vl = _S(t)), (i = 10262))
        : ((Vl = null), (i = 10256)),
      (e.subtreeFlags & i) !== 0 || (e.flags & i) !== 0
        ? ((t.callbackNode = null),
          (t.callbackPriority = 0),
          JS(qr, function () {
            return (hh(), null);
          }))
        : ((t.callbackNode = null), (t.callbackPriority = 0)),
      (oc = !1),
      (i = (e.flags & 13878) !== 0),
      (e.subtreeFlags & 13878) !== 0 || i)
    ) {
      ((i = Y.T), (Y.T = null), (n = ne.p), (ne.p = 2), (l = ie), (ie |= 4));
      try {
        US(t, e, o);
      } finally {
        ((ie = l), (ne.p = n), (Y.T = i));
      }
    }
    ((Re = 1),
      oc
        ? (Rl = vC(a, t.containerInfo, Vl, ch, uh, PS, dh, hh, XS, null, null))
        : (ch(), uh(), dh()));
  }
  function XS(t) {
    if (Re !== 0) {
      var e = wo.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function PS() {
    Re === 3 && ((Re = 0), Tb(Vn, wo), (Re = 4));
  }
  function ch() {
    if (Re === 1) {
      Re = 0;
      var t = wo,
        e = Vn,
        o = jo,
        i = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || i) {
        ((i = Y.T), (Y.T = null));
        var n = ne.p;
        ne.p = 2;
        var l = ie;
        ie |= 4;
        try {
          ((Ma = ic = !1), Eb(e, t, o), (o = vh));
          var a = og(t.containerInfo),
            s = o.focusedElem,
            r = o.selectionRange;
          if (
            a !== s &&
            s &&
            s.ownerDocument &&
            tg(s.ownerDocument.documentElement, s)
          ) {
            if (r !== null && Bh(s)) {
              var c = r.start,
                m = r.end;
              if ((m === void 0 && (m = c), "selectionStart" in s))
                ((s.selectionStart = c),
                  (s.selectionEnd = Math.min(m, s.value.length)));
              else {
                var v = s.ownerDocument || document,
                  h = (v && v.defaultView) || window;
                if (h.getSelection) {
                  var d = h.getSelection(),
                    _ = s.textContent.length,
                    S = Math.min(r.start, _),
                    H = r.end === void 0 ? S : Math.min(r.end, _);
                  !d.extend && S > H && ((a = H), (H = S), (S = a));
                  var f = am(s, S),
                    p = am(s, H);
                  if (
                    f &&
                    p &&
                    (d.rangeCount !== 1 ||
                      d.anchorNode !== f.node ||
                      d.anchorOffset !== f.offset ||
                      d.focusNode !== p.node ||
                      d.focusOffset !== p.offset)
                  ) {
                    var g = v.createRange();
                    (g.setStart(f.node, f.offset),
                      d.removeAllRanges(),
                      S > H
                        ? (d.addRange(g), d.extend(p.node, p.offset))
                        : (g.setEnd(p.node, p.offset), d.addRange(g)));
                  }
                }
              }
            }
            for (v = [], d = s; (d = d.parentNode);)
              d.nodeType === 1 &&
                v.push({ element: d, left: d.scrollLeft, top: d.scrollTop });
            for (
              typeof s.focus == "function" && s.focus(), s = 0;
              s < v.length;
              s++
            ) {
              var b = v[s];
              ((b.element.scrollLeft = b.left), (b.element.scrollTop = b.top));
            }
          }
          ((jl = !!mh), (vh = mh = null));
        } finally {
          ((ie = l), (ne.p = n), (Y.T = i));
        }
      }
      ((t.current = e), (Re = 2));
    }
  }
  function uh() {
    if (Re === 2) {
      Re = 0;
      var t = wo,
        e = Vn,
        o = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || o) {
        ((o = Y.T), (Y.T = null));
        var i = ne.p;
        ne.p = 2;
        var n = ie;
        ie |= 4;
        try {
          bb(t, e.alternate, e);
        } finally {
          ((ie = n), (ne.p = i), (Y.T = o));
        }
      }
      Re = 3;
    }
  }
  function dh() {
    if (Re === 4 || Re === 3) {
      Re = 0;
      var t = Rl;
      ((Rl = null), c1());
      var e = wo,
        o = Vn,
        i = jo,
        n = Db,
        l = (i & 335544064) === i ? 10262 : 10256;
      if (
        ((o.subtreeFlags & l) !== 0 || (o.flags & l) !== 0
          ? (Re = 5)
          : ((Re = 0), (Vn = wo = null), Ib(e, e.pendingLanes)),
        (l = e.pendingLanes),
        l === 0 && ($i = null),
        Rh(i),
        (o = o.stateNode),
        Qt && typeof Qt.onCommitFiberRoot == "function")
      )
        try {
          Qt.onCommitFiberRoot(ds, o, void 0, (o.current.flags & 128) === 128);
        } catch {}
      if (n !== null) {
        ((o = Y.T), (l = ne.p), (ne.p = 2), (Y.T = null));
        try {
          for (var a = e.onRecoverableError, s = 0; s < n.length; s++) {
            var r = n[s];
            a(r.value, { componentStack: r.stack });
          }
        } finally {
          ((Y.T = o), (ne.p = l));
        }
      }
      if (
        ((n = zl),
        (a = Vl),
        (Vl = null),
        n !== null && ((zl = null), a === null && (a = []), t !== null))
      )
        for (r = 0; r < n.length; r++)
          ((o = (0, n[r])(a)), o !== void 0 && t.finished.finally(o));
      ((jo & 3) !== 0 && Rc(),
        Fo(e),
        (l = e.pendingLanes),
        (i & 261930) !== 0 && (l & 42) !== 0
          ? e === Vr
            ? Xa++
            : ((Xa = 0), (Vr = e))
          : ((Xa = 0), (Vr = null)),
        ys(0, !1));
    }
  }
  function Ib(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), vs(e)));
  }
  function Rc() {
    return (
      Rl !== null && (Rl.skipTransition(), (Rl = null)),
      ch(),
      uh(),
      dh(),
      hh()
    );
  }
  function hh() {
    if (Re !== 5) return !1;
    var t = wo,
      e = sh;
    sh = 0;
    var o = Rh(jo),
      i = Y.T,
      n = ne.p;
    try {
      ((ne.p = 32 > o ? 32 : o), (Y.T = null), (o = rh), (rh = null));
      var l = wo,
        a = jo;
      if (((Re = 0), (Vn = wo = null), (jo = 0), (ie & 6) !== 0))
        throw Error(x(331));
      var s = ie;
      if (
        ((ie |= 4),
        zb(l.current),
        Ob(l, l.current, a, o),
        (ie = s),
        ys(0, !1),
        Qt && typeof Qt.onPostCommitFiberRoot == "function")
      )
        try {
          Qt.onPostCommitFiberRoot(ds, l);
        } catch {}
      return !0;
    } finally {
      ((ne.p = n), (Y.T = i), Ib(t, e));
    }
  }
  function Ym(t, e, o) {
    ((e = mo(o, e)),
      (e = Yd(t.stateNode, e, 2)),
      (t = Ui(t, e, 2)),
      t !== null && (fs(t, 2), Fo(t)));
  }
  function ue(t, e, o) {
    if (t.tag === 3) Ym(t, t, o);
    else
      for (; e !== null;) {
        if (e.tag === 3) {
          Ym(e, t, o);
          break;
        } else if (e.tag === 1) {
          var i = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof i.componentDidCatch == "function" &&
              ($i === null || !$i.has(i)))
          ) {
            ((t = mo(o, t)),
              (o = ib(2)),
              (i = Ui(e, o, 2)),
              i !== null && (nb(o, i, e, t), fs(i, 2), Fo(i)));
            break;
          }
        }
        e = e.return;
      }
  }
  function sd(t, e, o) {
    var i = t.pingCache;
    if (i === null) {
      i = t.pingCache = new $S();
      var n = new Set();
      i.set(e, n);
    } else ((n = i.get(e)), n === void 0 && ((n = new Set()), i.set(e, n)));
    n.has(o) ||
      ((ff = !0), n.add(o), (t = QS.bind(null, t, e, o)), e.then(t, t));
  }
  function QS(t, e, o) {
    var i = t.pingCache;
    (i !== null && i.delete(e),
      (t.pingedLanes |= t.suspendedLanes & o),
      (t.warmLanes &= ~o),
      me === t &&
        (W & o) === o &&
        ((Me === 4 || (Me === 3 && (W & 62914560) === W && 300 > Pt() - Tc)) &&
        (ie & 2) === 0
          ? Ul(t, 0)
          : (nc |= o),
        kl === W && (kl = 0)),
      Fo(t));
  }
  function jb(t, e) {
    (e === 0 && (e = Dv()), (t = Bn(t, e)), t !== null && (fs(t, e), Fo(t)));
  }
  function ZS(t) {
    var e = t.memoizedState,
      o = 0;
    (e !== null && (o = e.retryLane), jb(t, o));
  }
  function KS(t, e) {
    var o = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var i = t.stateNode,
          n = t.memoizedState;
        n !== null && (o = n.retryLane);
        break;
      case 19:
        i = t.stateNode;
        break;
      case 22:
        i = t.stateNode._retryCache;
        break;
      default:
        throw Error(x(314));
    }
    (i !== null && i.delete(e), jb(t, o));
  }
  function JS(t, e) {
    return Oh(t, e);
  }
  var Ll = null,
    cl = null,
    fh = !1,
    rc = !1,
    rd = !1,
    Mi = 0;
  function Fo(t) {
    (t !== cl &&
      t.next === null &&
      (cl === null ? (Ll = cl = t) : (cl = cl.next = t)),
      (rc = !0),
      fh || ((fh = !0), eC()));
  }
  function ys(t, e) {
    if (!rd && rc) {
      rd = !0;
      do
        for (var o = !1, i = Ll; i !== null;) {
          if (!e)
            if (t !== 0) {
              var n = i.pendingLanes;
              if (n === 0) var l = 0;
              else {
                var a = i.suspendedLanes,
                  s = i.pingedLanes;
                ((l = (1 << (31 - Zt(42 | t) + 1)) - 1),
                  (l &= n & ~(a & ~s)),
                  (l = l & 201326741 ? (l & 201326741) | 1 : l ? l | 2 : 0));
              }
              l !== 0 && ((o = !0), Fm(i, l));
            } else
              ((l = W),
                (l = hc(
                  i,
                  i === me ? l : 0,
                  i.cancelPendingCommit !== null || i.timeoutHandle !== -1,
                )),
                (l & 3) === 0 || hs(i, l) || ((o = !0), Fm(i, l)));
          i = i.next;
        }
      while (o);
      rd = !1;
    }
  }
  function WS() {
    Gb();
  }
  function Gb() {
    rc = fh = !1;
    var t = 0;
    Mi !== 0 && cC() && (t = Mi);
    for (var e = Pt(), o = null, i = Ll; i !== null;) {
      var n = i.next,
        l = Yb(i, e);
      (l === 0
        ? ((i.next = null),
          o === null ? (Ll = n) : (o.next = n),
          n === null && (cl = o))
        : ((o = i), (t !== 0 || (l & 3) !== 0) && (rc = !0)),
        (i = n));
    }
    ((Re !== 0 && Re !== 5) || ys(t, !1), Mi !== 0 && (Mi = 0));
  }
  function Yb(t, e) {
    for (
      var o = t.suspendedLanes,
        i = t.pingedLanes,
        n = t.expirationTimes,
        l = t.pendingLanes & -62914561;
      0 < l;
    ) {
      var a = 31 - Zt(l),
        s = 1 << a,
        r = n[a];
      (r === -1
        ? ((s & o) === 0 || (s & i) !== 0) && (n[a] = g1(s, e))
        : r <= e && (t.expiredLanes |= s),
        (l &= ~s));
    }
    if (
      ((e = me),
      (o = W),
      (o = hc(
        t,
        t === e ? o : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      (i = t.callbackNode),
      o === 0 ||
        (t === e && (re === 2 || re === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        i !== null && i !== null && qu(i),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((o & 3) === 0 || hs(t, o)) {
      if (((e = o & -o), e === t.callbackPriority)) return e;
      switch ((i !== null && qu(i), Rh(o))) {
        case 2:
        case 8:
          o = zv;
          break;
        case 32:
          o = qr;
          break;
        case 268435456:
          o = Vv;
          break;
        default:
          o = qr;
      }
      return (
        (i = Fb.bind(null, t)),
        (o = Oh(o, i)),
        (t.callbackPriority = e),
        (t.callbackNode = o),
        e
      );
    }
    return (
      i !== null && i !== null && qu(i),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function Fb(t, e) {
    if (Re !== 0 && Re !== 5)
      return ((t.callbackNode = null), (t.callbackPriority = 0), null);
    var o = t.callbackNode;
    if (Rc() && t.callbackNode !== o) return null;
    var i = W;
    return (
      (i = hc(
        t,
        t === me ? i : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      i === 0
        ? null
        : (Bb(t, i, e),
          Yb(t, Pt()),
          t.callbackNode != null && t.callbackNode === o
            ? Fb.bind(null, t)
            : null)
    );
  }
  function Fm(t, e) {
    if (Rc()) return null;
    Bb(t, e, !0);
  }
  function eC() {
    dC(function () {
      (ie & 6) !== 0 ? Oh(Rv, WS) : Gb();
    });
  }
  function mf() {
    if (Mi === 0) {
      var t = On;
      (t === 0 && ((t = Js), (Js <<= 1), (Js & 261888) === 0 && (Js = 256)),
        (Mi = t));
    }
    return Mi;
  }
  function Xm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : yr(t);
  }
  function tC(t, e, o, i, n) {
    if (e === "submit" && o && o.stateNode === n) {
      var l = Xm((n[Ht] || null).action),
        a = i.submitter;
      a &&
        ((e = (e = a[Ht] || null)
          ? Xm(e.formAction)
          : a.getAttribute("formAction")),
        e !== null && ((l = e), (a = null)));
      var s = new pc("action", "action", null, i, n);
      t.push({
        event: s,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (i.defaultPrevented) {
                if (Mi !== 0) {
                  var r = new FormData(n, a);
                  jd(
                    o,
                    { pending: !0, data: r, method: n.method, action: l },
                    null,
                    r,
                  );
                }
              } else
                typeof l == "function" &&
                  (s.preventDefault(),
                  (r = new FormData(n, a)),
                  jd(
                    o,
                    { pending: !0, data: r, method: n.method, action: l },
                    l,
                    r,
                  ));
            },
            currentTarget: n,
          },
        ],
      });
    }
  }
  for (fr = 0; fr < Nd.length; fr++)
    ((pr = Nd[fr]),
      (Pm = pr.toLowerCase()),
      (Qm = pr[0].toUpperCase() + pr.slice(1)),
      To(Pm, "on" + Qm));
  var pr, Pm, Qm, fr;
  To(ng, "onAnimationEnd");
  To(lg, "onAnimationIteration");
  To(ag, "onAnimationStart");
  To("dblclick", "onDoubleClick");
  To("focusin", "onFocus");
  To("focusout", "onBlur");
  To(hS, "onTransitionRun");
  To(fS, "onTransitionStart");
  To(pS, "onTransitionCancel");
  To(sg, "onTransitionEnd");
  Dl("onMouseEnter", ["mouseout", "mouseover"]);
  Dl("onMouseLeave", ["mouseout", "mouseover"]);
  Dl("onPointerEnter", ["pointerout", "pointerover"]);
  Dl("onPointerLeave", ["pointerout", "pointerover"]);
  Dn(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(
      " ",
    ),
  );
  Dn(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " ",
    ),
  );
  Dn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
  Dn(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" "),
  );
  Dn(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" "),
  );
  Dn(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
  );
  var is =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    oC = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(is),
    );
  function Xb(t, e) {
    e = (e & 4) !== 0;
    for (var o = 0; o < t.length; o++) {
      var i = t[o],
        n = i.event;
      i = i.listeners;
      e: {
        var l = void 0;
        if (e)
          for (var a = i.length - 1; 0 <= a; a--) {
            var s = i[a],
              r = s.instance,
              c = s.currentTarget;
            if (((s = s.listener), r !== l && n.isPropagationStopped()))
              break e;
            ((l = s), (n.currentTarget = c));
            try {
              l(n);
            } catch (m) {
              Ir(m);
            }
            ((n.currentTarget = null), (l = r));
          }
        else
          for (a = 0; a < i.length; a++) {
            if (
              ((s = i[a]),
              (r = s.instance),
              (c = s.currentTarget),
              (s = s.listener),
              r !== l && n.isPropagationStopped())
            )
              break e;
            ((l = s), (n.currentTarget = c));
            try {
              l(n);
            } catch (m) {
              Ir(m);
            }
            ((n.currentTarget = null), (l = r));
          }
      }
    }
  }
  function Z(t, e) {
    var o = e[jp];
    o === void 0 && (o = e[jp] = new Set());
    var i = t + "__bubble";
    o.has(i) || (Pb(e, t, 2, !1), o.add(i));
  }
  function cd(t, e, o) {
    var i = 0;
    (e && (i |= 4), Pb(o, t, i, e));
  }
  var mr = "_reactListening" + Math.random().toString(36).slice(2);
  function vf(t) {
    if (!t[mr]) {
      ((t[mr] = !0),
        Lv.forEach(function (o) {
          o !== "selectionchange" && (oC.has(o) || cd(o, !1, t), cd(o, !0, t));
        }));
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[mr] || ((e[mr] = !0), cd("selectionchange", !1, e));
    }
  }
  function Pb(t, e, o, i) {
    switch (by(e)) {
      case 2:
        var n = PC;
        break;
      case 8:
        n = QC;
        break;
      default:
        n = Cf;
    }
    ((o = n.bind(null, e, o, t)),
      (n = void 0),
      !Ad ||
        (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
        (n = !0),
      i
        ? n !== void 0
          ? t.addEventListener(e, o, { capture: !0, passive: n })
          : t.addEventListener(e, o, !0)
        : n !== void 0
          ? t.addEventListener(e, o, { passive: n })
          : t.addEventListener(e, o, !1));
  }
  function ud(t, e, o, i, n) {
    var l = i;
    if ((e & 1) === 0 && (e & 2) === 0 && i !== null)
      e: for (;;) {
        if (i === null) return;
        var a = i.tag;
        if (a === 3 || a === 4) {
          var s = i.stateNode.containerInfo;
          if (s === n) break;
          if (a === 4)
            for (a = i.return; a !== null;) {
              var r = a.tag;
              if ((r === 3 || r === 4) && a.stateNode.containerInfo === n)
                return;
              a = a.return;
            }
          for (; s !== null;) {
            if (((a = gn(s)), a === null)) return;
            if (((r = a.tag), r === 5 || r === 6 || r === 26 || r === 27)) {
              i = l = a;
              continue e;
            }
            s = s.parentNode;
          }
        }
        i = i.return;
      }
    Xv(function () {
      var c = l,
        m = Vh(o),
        v = [];
      e: {
        var h = rg.get(t);
        if (h !== void 0) {
          var d = pc,
            _ = t;
          switch (t) {
            case "keypress":
              if (xr(o) === 0) break e;
            case "keydown":
            case "keyup":
              d = I1;
              break;
            case "focusin":
              ((_ = "focus"), (d = Fu));
              break;
            case "focusout":
              ((_ = "blur"), (d = Fu));
              break;
            case "beforeblur":
            case "afterblur":
              d = Fu;
              break;
            case "click":
              if (o.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              d = Kp;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              d = z1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              d = X1;
              break;
            case ng:
            case lg:
            case ag:
              d = D1;
              break;
            case sg:
              d = Q1;
              break;
            case "scroll":
            case "scrollend":
              d = A1;
              break;
            case "wheel":
              d = K1;
              break;
            case "copy":
            case "cut":
            case "paste":
              d = B1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              d = Wp;
              break;
            case "submit":
              d = Y1;
              break;
            case "toggle":
            case "beforetoggle":
              d = W1;
          }
          var S = (e & 4) !== 0,
            H = !S && (t === "scroll" || t === "scrollend"),
            f = S ? (h !== null ? h + "Capture" : null) : h;
          S = [];
          for (var p = c, g; p !== null;) {
            var b = p;
            if (
              ((g = b.stateNode),
              (b = b.tag),
              (b !== 5 && b !== 26 && b !== 27) ||
                g === null ||
                f === null ||
                ((b = Qa(p, f)), b != null && S.push(ns(p, b, g))),
              H)
            )
              break;
            p = p.return;
          }
          0 < S.length &&
            ((h = new d(h, _, null, o, m)), v.push({ event: h, listeners: S }));
        }
      }
      if ((e & 7) === 0) {
        e: {
          if (
            ((d = t === "mouseover" || t === "pointerover"),
            (h = t === "mouseout" || t === "pointerout"),
            d &&
              o !== Od &&
              (_ = o.relatedTarget || o.fromElement) &&
              (gn(_) || _[Yl]))
          )
            break e;
          (h || d) &&
            ((_ =
              m.window === m
                ? m
                : (d = m.ownerDocument)
                  ? d.defaultView || d.parentWindow
                  : window),
            h
              ? ((d = o.relatedTarget || o.toElement),
                (h = c),
                (d = d ? gn(d) : null),
                d !== null &&
                  ((H = us(d)),
                  (S = d.tag),
                  d !== H || (S !== 5 && S !== 27 && S !== 6)) &&
                  (d = null))
              : ((h = null), (d = c)),
            h !== d &&
              ((S = Kp),
              (b = "onMouseLeave"),
              (f = "onMouseEnter"),
              (p = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((S = Wp),
                (b = "onPointerLeave"),
                (f = "onPointerEnter"),
                (p = "pointer")),
              (H = h == null ? _ : Na(h)),
              (g = d == null ? _ : Na(d)),
              (_ = new S(b, p + "leave", h, o, m)),
              (_.target = H),
              (_.relatedTarget = g),
              (b = null),
              gn(m) === c &&
                ((S = new S(f, p + "enter", d, o, m)),
                (S.target = g),
                (S.relatedTarget = H),
                (b = S)),
              (H = b),
              (S = h && d ? md(h, d, iC) : null),
              h !== null && Zm(v, _, h, S, !1),
              d !== null && H !== null && Zm(v, H, d, S, !0)));
        }
        e: {
          if (
            ((h = c ? Na(c) : window),
            (d = h.nodeName && h.nodeName.toLowerCase()),
            d === "select" || (d === "input" && h.type === "file"))
          )
            var E = im;
          else if (om(h))
            if (Wv) E = cS;
            else {
              E = sS;
              var L = aS;
            }
          else
            ((d = h.nodeName),
              !d ||
              d.toLowerCase() !== "input" ||
              (h.type !== "checkbox" && h.type !== "radio")
                ? c && zh(c.elementType) && (E = im)
                : (E = rS));
          if (E && (E = E(t, c))) {
            Jv(v, E, o, m);
            break e;
          }
          L && L(t, h, c);
        }
        switch (((L = c ? Na(c) : window), t)) {
          case "focusin":
            (om(L) || L.contentEditable === "true") &&
              ((ml = L), (zd = c), (Ha = null));
            break;
          case "focusout":
            Ha = zd = ml = null;
            break;
          case "mousedown":
            Vd = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Vd = !1), sm(v, o, m));
            break;
          case "selectionchange":
            if (dS) break;
          case "keydown":
          case "keyup":
            sm(v, o, m);
        }
        var w;
        if (Mh)
          e: {
            switch (t) {
              case "compositionstart":
                var B = "onCompositionStart";
                break e;
              case "compositionend":
                B = "onCompositionEnd";
                break e;
              case "compositionupdate":
                B = "onCompositionUpdate";
                break e;
            }
            B = void 0;
          }
        else
          pl
            ? Zv(t, o) && (B = "onCompositionEnd")
            : t === "keydown" &&
              o.keyCode === 229 &&
              (B = "onCompositionStart");
        (B &&
          (Qv &&
            o.locale !== "ko" &&
            (pl || B !== "onCompositionStart"
              ? B === "onCompositionEnd" && pl && (w = Pv())
              : ((zi = m),
                (Nh = "value" in zi ? zi.value : zi.textContent),
                (pl = !0))),
          (L = cc(c, B)),
          0 < L.length &&
            ((B = new Jp(B, t, null, o, m)),
            v.push({ event: B, listeners: L }),
            w ? (B.data = w) : ((w = Kv(o)), w !== null && (B.data = w)))),
          (w = tS ? oS(t, o) : iS(t, o)) &&
            ((B = cc(c, "onBeforeInput")),
            0 < B.length &&
              ((L = new Jp("onBeforeInput", "beforeinput", null, o, m)),
              v.push({ event: L, listeners: B }),
              (L.data = w))),
          tC(v, t, c, o, m));
      }
      Xb(v, e);
    });
  }
  function ns(t, e, o) {
    return { instance: t, listener: e, currentTarget: o };
  }
  function cc(t, e) {
    for (var o = e + "Capture", i = []; t !== null;) {
      var n = t,
        l = n.stateNode;
      if (
        ((n = n.tag),
        (n !== 5 && n !== 26 && n !== 27) ||
          l === null ||
          ((n = Qa(t, o)),
          n != null && i.unshift(ns(t, n, l)),
          (n = Qa(t, e)),
          n != null && i.push(ns(t, n, l))),
        t.tag === 3)
      )
        return i;
      t = t.return;
    }
    return [];
  }
  function iC(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Zm(t, e, o, i, n) {
    for (var l = e._reactName, a = []; o !== null && o !== i;) {
      var s = o,
        r = s.alternate,
        c = s.stateNode;
      if (((s = s.tag), r !== null && r === i)) break;
      ((s !== 5 && s !== 26 && s !== 27) ||
        c === null ||
        ((r = c),
        n
          ? ((c = Qa(o, l)), c != null && a.unshift(ns(o, c, r)))
          : n || ((c = Qa(o, l)), c != null && a.push(ns(o, c, r)))),
        (o = o.return));
    }
    a.length !== 0 && t.push({ event: e, listeners: a });
  }
  var nC = /\r\n?/g,
    lC = /\u0000|\uFFFD/g;
  function Km(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        nC,
        `
`,
      )
      .replace(lC, "");
  }
  function Qb(t, e) {
    return ((e = Km(e)), Km(t) === e);
  }
  function ce(t, e, o, i, n, l) {
    switch (o) {
      case "children":
        if (typeof i == "string")
          e === "body" || (e === "textarea" && i === "") || Ml(t, i);
        else if (typeof i == "number" || typeof i == "bigint")
          e !== "body" && Ml(t, "" + i);
        else return;
        break;
      case "className":
        tr(t, "class", i);
        break;
      case "tabIndex":
        tr(t, "tabindex", i);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        tr(t, o, i);
        break;
      case "style":
        Fv(t, i, l);
        return;
      case "data":
        if (e !== "object") {
          tr(t, "data", i);
          break;
        }
      case "src":
      case "href":
        if (i === "" && (e !== "a" || o !== "href")) {
          t.removeAttribute(o);
          break;
        }
        if (
          i == null ||
          typeof i == "function" ||
          typeof i == "symbol" ||
          typeof i == "boolean"
        ) {
          t.removeAttribute(o);
          break;
        }
        ((i = yr(i)), t.setAttribute(o, i));
        break;
      case "action":
      case "formAction":
        if (typeof i == "function") {
          t.setAttribute(
            o,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof l == "function" &&
            (o === "formAction"
              ? (e !== "input" && ce(t, e, "name", n.name, n, null),
                ce(t, e, "formEncType", n.formEncType, n, null),
                ce(t, e, "formMethod", n.formMethod, n, null),
                ce(t, e, "formTarget", n.formTarget, n, null))
              : (ce(t, e, "encType", n.encType, n, null),
                ce(t, e, "method", n.method, n, null),
                ce(t, e, "target", n.target, n, null)));
        if (i == null || typeof i == "symbol" || typeof i == "boolean") {
          t.removeAttribute(o);
          break;
        }
        ((i = yr(i)), t.setAttribute(o, i));
        break;
      case "onClick":
        i != null && (t.onclick = Lo);
        return;
      case "onScroll":
        i != null && Z("scroll", t);
        return;
      case "onScrollEnd":
        i != null && Z("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i)) throw Error(x(61));
          if (((o = i.__html), o != null)) {
            if (n.children != null) throw Error(x(60));
            l?.__html !== o && (t.innerHTML = o);
          }
        }
        break;
      case "multiple":
        t.multiple = i && typeof i != "function" && typeof i != "symbol";
        break;
      case "muted":
        t.muted = i && typeof i != "function" && typeof i != "symbol";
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
        if (
          i == null ||
          typeof i == "function" ||
          typeof i == "boolean" ||
          typeof i == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        ((o = yr(i)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", o));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        i != null && typeof i != "function" && typeof i != "symbol"
          ? t.setAttribute(o, i)
          : t.removeAttribute(o);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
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
        i && typeof i != "function" && typeof i != "symbol"
          ? t.setAttribute(o, "")
          : t.removeAttribute(o);
        break;
      case "capture":
      case "download":
        i === !0
          ? t.setAttribute(o, "")
          : i !== !1 &&
              i != null &&
              typeof i != "function" &&
              typeof i != "symbol"
            ? t.setAttribute(o, i)
            : t.removeAttribute(o);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        !isNaN(i) &&
        1 <= i
          ? t.setAttribute(o, i)
          : t.removeAttribute(o);
        break;
      case "rowSpan":
      case "start":
        i == null || typeof i == "function" || typeof i == "symbol" || isNaN(i)
          ? t.removeAttribute(o)
          : t.setAttribute(o, i);
        break;
      case "popover":
        (Z("beforetoggle", t), Z("toggle", t), br(t, "popover", i));
        break;
      case "xlinkActuate":
        Jo(t, "http://www.w3.org/1999/xlink", "xlink:actuate", i);
        break;
      case "xlinkArcrole":
        Jo(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", i);
        break;
      case "xlinkRole":
        Jo(t, "http://www.w3.org/1999/xlink", "xlink:role", i);
        break;
      case "xlinkShow":
        Jo(t, "http://www.w3.org/1999/xlink", "xlink:show", i);
        break;
      case "xlinkTitle":
        Jo(t, "http://www.w3.org/1999/xlink", "xlink:title", i);
        break;
      case "xlinkType":
        Jo(t, "http://www.w3.org/1999/xlink", "xlink:type", i);
        break;
      case "xmlBase":
        Jo(t, "http://www.w3.org/XML/1998/namespace", "xml:base", i);
        break;
      case "xmlLang":
        Jo(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", i);
        break;
      case "xmlSpace":
        Jo(t, "http://www.w3.org/XML/1998/namespace", "xml:space", i);
        break;
      case "is":
        br(t, "is", i);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (
          !(2 < o.length) ||
          (o[0] !== "o" && o[0] !== "O") ||
          (o[1] !== "n" && o[1] !== "N")
        )
          ((o = T1.get(o) || o), br(t, o, i));
        else return;
    }
    oe = !0;
  }
  function ph(t, e, o, i, n, l) {
    switch (o) {
      case "style":
        Fv(t, i, l);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i)) throw Error(x(61));
          if (((o = i.__html), o != null)) {
            if (n.children != null) throw Error(x(60));
            l?.__html !== o && (t.innerHTML = o);
          }
        }
        break;
      case "children":
        if (typeof i == "string") Ml(t, i);
        else if (typeof i == "number" || typeof i == "bigint") Ml(t, "" + i);
        else return;
        break;
      case "onScroll":
        i != null && Z("scroll", t);
        return;
      case "onScrollEnd":
        i != null && Z("scrollend", t);
        return;
      case "onClick":
        i != null && (t.onclick = Lo);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!qv.hasOwnProperty(o))
          e: {
            if (
              o[0] === "o" &&
              o[1] === "n" &&
              ((n = o.endsWith("Capture")),
              (l = o.slice(2, n ? o.length - 7 : void 0)),
              (e = t[Ht] || null),
              (e = e != null ? e[o] : null),
              typeof e == "function" && t.removeEventListener(l, e, n),
              typeof i == "function")
            ) {
              (typeof e != "function" &&
                e !== null &&
                (o in t
                  ? (t[o] = null)
                  : t.hasAttribute(o) && t.removeAttribute(o)),
                t.addEventListener(l, i, n));
              break e;
            }
            ((oe = !0),
              o in t
                ? (t[o] = i)
                : i === !0
                  ? t.setAttribute(o, "")
                  : br(t, o, i));
          }
        return;
    }
    oe = !0;
  }
  function pt(t, e, o) {
    switch (e) {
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
        (Z("error", t), Z("load", t));
        var i = !1,
          n = !1,
          l;
        for (l in o)
          if (o.hasOwnProperty(l)) {
            var a = o[l];
            if (a != null)
              switch (l) {
                case "src":
                  i = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(x(137, e));
                default:
                  ce(t, e, l, a, o, null);
              }
          }
        (n && ce(t, e, "srcSet", o.srcSet, o, null),
          i && ce(t, e, "src", o.src, o, null));
        return;
      case "input":
        Z("invalid", t);
        var s = (l = a = n = null),
          r = null,
          c = null;
        for (i in o)
          if (o.hasOwnProperty(i)) {
            var m = o[i];
            if (m != null)
              switch (i) {
                case "name":
                  n = m;
                  break;
                case "type":
                  a = m;
                  break;
                case "checked":
                  r = m;
                  break;
                case "defaultChecked":
                  c = m;
                  break;
                case "value":
                  l = m;
                  break;
                case "defaultValue":
                  s = m;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (m != null) throw Error(x(137, e));
                  break;
                default:
                  ce(t, e, i, m, o, null);
              }
          }
        jv(t, l, s, r, c, a, n, !1);
        return;
      case "select":
        (Z("invalid", t), (i = a = l = null));
        for (n in o)
          if (o.hasOwnProperty(n) && ((s = o[n]), s != null))
            switch (n) {
              case "value":
                l = s;
                break;
              case "defaultValue":
                a = s;
                break;
              case "multiple":
                i = s;
              default:
                ce(t, e, n, s, o, null);
            }
        ((e = l),
          (o = a),
          (t.multiple = !!i),
          e != null ? Cl(t, !!i, e, !1) : o != null && Cl(t, !!i, o, !0));
        return;
      case "textarea":
        (Z("invalid", t), (l = n = i = null));
        for (a in o)
          if (o.hasOwnProperty(a) && ((s = o[a]), s != null))
            switch (a) {
              case "value":
                i = s;
                break;
              case "defaultValue":
                n = s;
                break;
              case "children":
                l = s;
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(x(91));
                break;
              default:
                ce(t, e, a, s, o, null);
            }
        Yv(t, i, n, l);
        return;
      case "option":
        for (r in o)
          o.hasOwnProperty(r) &&
            ((i = o[r]), i != null) &&
            (r === "selected"
              ? (t.selected =
                  i && typeof i != "function" && typeof i != "symbol")
              : ce(t, e, r, i, o, null));
        return;
      case "dialog":
        (Z("beforetoggle", t), Z("toggle", t), Z("cancel", t), Z("close", t));
        break;
      case "iframe":
      case "object":
        Z("load", t);
        break;
      case "video":
      case "audio":
        for (i = 0; i < is.length; i++) Z(is[i], t);
        break;
      case "image":
        (Z("error", t), Z("load", t));
        break;
      case "details":
        Z("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        (Z("error", t), Z("load", t));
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
        for (c in o)
          if (o.hasOwnProperty(c) && ((i = o[c]), i != null))
            switch (c) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(x(137, e));
              default:
                ce(t, e, c, i, o, null);
            }
        return;
      default:
        if (zh(e)) {
          for (m in o)
            o.hasOwnProperty(m) &&
              ((i = o[m]), i !== void 0 && ph(t, e, m, i, o, void 0));
          return;
        }
    }
    for (s in o)
      o.hasOwnProperty(s) && ((i = o[s]), i != null && ce(t, e, s, i, o, null));
  }
  var aC = {};
  function sC(t, e, o, i) {
    switch (e) {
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
        var n = null,
          l = null,
          a = null,
          s = null,
          r = null,
          c = null,
          m = null;
        for (d in o) {
          var v = o[d];
          if (o.hasOwnProperty(d) && v != null)
            switch (d) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                r = v;
              default:
                i.hasOwnProperty(d) || ce(t, e, d, null, i, v);
            }
        }
        for (var h in i) {
          var d = i[h];
          if (((v = o[h]), i.hasOwnProperty(h) && (d != null || v != null)))
            switch (h) {
              case "type":
                (d !== v && (oe = !0), (l = d));
                break;
              case "name":
                (d !== v && (oe = !0), (n = d));
                break;
              case "checked":
                (d !== v && (oe = !0), (c = d));
                break;
              case "defaultChecked":
                (d !== v && (oe = !0), (m = d));
                break;
              case "value":
                (d !== v && (oe = !0), (a = d));
                break;
              case "defaultValue":
                (d !== v && (oe = !0), (s = d));
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (d != null) throw Error(x(137, e));
                break;
              default:
                d !== v && ce(t, e, h, d, i, v);
            }
        }
        Td(t, a, s, r, c, m, l, n);
        return;
      case "select":
        d = a = s = h = null;
        for (l in o)
          if (((r = o[l]), o.hasOwnProperty(l) && r != null))
            switch (l) {
              case "value":
                break;
              case "multiple":
                d = r;
              default:
                i.hasOwnProperty(l) || ce(t, e, l, null, i, r);
            }
        for (n in i)
          if (
            ((l = i[n]),
            (r = o[n]),
            i.hasOwnProperty(n) && (l != null || r != null))
          )
            switch (n) {
              case "value":
                (l !== r && (oe = !0), (h = l));
                break;
              case "defaultValue":
                (l !== r && (oe = !0), (s = l));
                break;
              case "multiple":
                (l !== r && (oe = !0), (a = l));
              default:
                l !== r && ce(t, e, n, l, i, r);
            }
        ((e = s),
          (o = a),
          (i = d),
          h != null
            ? Cl(t, !!o, h, !1)
            : !!i != !!o &&
              (e != null ? Cl(t, !!o, e, !0) : Cl(t, !!o, o ? [] : "", !1)));
        return;
      case "textarea":
        d = h = null;
        for (s in o)
          if (
            ((n = o[s]),
            o.hasOwnProperty(s) && n != null && !i.hasOwnProperty(s))
          )
            switch (s) {
              case "value":
                break;
              case "children":
                break;
              default:
                ce(t, e, s, null, i, n);
            }
        for (a in i)
          if (
            ((n = i[a]),
            (l = o[a]),
            i.hasOwnProperty(a) && (n != null || l != null))
          )
            switch (a) {
              case "value":
                (n !== l && (oe = !0), (h = n));
                break;
              case "defaultValue":
                (n !== l && (oe = !0), (d = n));
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(x(91));
                break;
              default:
                n !== l && ce(t, e, a, n, i, l);
            }
        Gv(t, h, d);
        return;
      case "option":
        for (var _ in o)
          ((h = o[_]),
            o.hasOwnProperty(_) &&
              h != null &&
              !i.hasOwnProperty(_) &&
              (_ === "selected" ? (t.selected = !1) : ce(t, e, _, null, i, h)));
        for (r in i)
          ((h = i[r]),
            (d = o[r]),
            i.hasOwnProperty(r) &&
              h !== d &&
              (h != null || d != null) &&
              (r === "selected"
                ? (h !== d && (oe = !0),
                  (t.selected =
                    h && typeof h != "function" && typeof h != "symbol"))
                : ce(t, e, r, h, i, d)));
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
        for (var S in o)
          ((h = o[S]),
            o.hasOwnProperty(S) &&
              h != null &&
              !i.hasOwnProperty(S) &&
              ce(t, e, S, null, i, h));
        for (c in i)
          if (
            ((h = i[c]),
            (d = o[c]),
            i.hasOwnProperty(c) && h !== d && (h != null || d != null))
          )
            switch (c) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(x(137, e));
                break;
              default:
                ce(t, e, c, h, i, d);
            }
        return;
      default:
        if (zh(e)) {
          for (var H in o)
            ((h = o[H]),
              o.hasOwnProperty(H) &&
                h !== void 0 &&
                !i.hasOwnProperty(H) &&
                ph(t, e, H, void 0, i, h));
          for (m in i)
            ((h = i[m]),
              (d = o[m]),
              !i.hasOwnProperty(m) ||
                h === d ||
                (h === void 0 && d === void 0) ||
                ph(t, e, m, h, i, d));
          return;
        }
    }
    for (var f in o)
      ((h = o[f]),
        o.hasOwnProperty(f) &&
          h != null &&
          !i.hasOwnProperty(f) &&
          ce(t, e, f, null, i, h));
    for (v in i)
      ((h = i[v]),
        (d = o[v]),
        !i.hasOwnProperty(v) ||
          h === d ||
          (h == null && d == null) ||
          ce(t, e, v, h, i, d));
  }
  function Jm(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function rC() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var t = 0, e = 0, o = performance.getEntriesByType("resource"), i = 0;
        i < o.length;
        i++
      ) {
        var n = o[i],
          l = n.transferSize,
          a = n.initiatorType,
          s = n.duration;
        if (l && s && Jm(a)) {
          for (a = 0, s = n.responseEnd, i += 1; i < o.length; i++) {
            var r = o[i],
              c = r.startTime;
            if (c > s) break;
            var m = r.transferSize,
              v = r.initiatorType;
            m &&
              Jm(v) &&
              ((r = r.responseEnd), (a += m * (r < s ? 1 : (s - c) / (r - c))));
          }
          if ((--i, (e += (8 * (l + a)) / (n.duration / 1e3)), t++, 10 < t))
            break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection &&
      ((t = navigator.connection.downlink), typeof t == "number")
      ? t
      : 5;
  }
  var mh = null,
    vh = null;
  function ls(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Wm(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Zb(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function Kb(t, e, o, i) {
    return (
      (o = ls(o).createElement(t)),
      (o[ut] = i),
      (o[Ht] = e),
      pt(o, t, e),
      it(o),
      o
    );
  }
  function gh(t, e) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof e.children == "string" ||
      typeof e.children == "number" ||
      typeof e.children == "bigint" ||
      (typeof e.dangerouslySetInnerHTML == "object" &&
        e.dangerouslySetInnerHTML !== null &&
        e.dangerouslySetInnerHTML.__html != null)
    );
  }
  var dd = null;
  function cC() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === dd
        ? !1
        : ((dd = t), !0)
      : ((dd = null), !1);
  }
  var gf = typeof setTimeout == "function" ? setTimeout : void 0,
    uC = typeof clearTimeout == "function" ? clearTimeout : void 0,
    ev = typeof Promise == "function" ? Promise : void 0,
    tv =
      typeof requestAnimationFrame == "function" ? requestAnimationFrame : gf,
    dC =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof ev < "u"
          ? function (t) {
              return ev.resolve(null).then(t).catch(hC);
            }
          : gf;
  function hC(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function Ki(t) {
    return t === "head";
  }
  function ov(t, e) {
    var o = e,
      i = 0;
    do {
      var n = o.nextSibling;
      if ((t.removeChild(o), n && n.nodeType === 8))
        if (((o = n.data), o === "/$" || o === "/&")) {
          if (i === 0) {
            (t.removeChild(n), Gl(e));
            return;
          }
          i--;
        } else if (
          o === "$" ||
          o === "$?" ||
          o === "$~" ||
          o === "$!" ||
          o === "&"
        )
          i++;
        else if (o === "html") fd(t.ownerDocument.documentElement);
        else if (o === "head") {
          ((o = t.ownerDocument.head), fd(o));
          for (var l = o.firstChild; l;) {
            var a = l.nextSibling,
              s = l.nodeName;
            (l[ps] ||
              s === "SCRIPT" ||
              s === "STYLE" ||
              (s === "LINK" && l.rel.toLowerCase() === "stylesheet") ||
              o.removeChild(l),
              (l = a));
          }
        } else o === "body" && fd(t.ownerDocument.body);
      o = n;
    } while (o);
    Gl(e);
  }
  function iv(t, e) {
    var o = t;
    t = 0;
    do {
      var i = o.nextSibling;
      if (
        (o.nodeType === 1
          ? e
            ? ((o._stashedDisplay = o.style.display),
              (o.style.display = "none"))
            : ((o.style.display = o._stashedDisplay || ""),
              o.getAttribute("style") === "" && o.removeAttribute("style"))
          : o.nodeType === 3 &&
            (e
              ? ((o._stashedText = o.nodeValue), (o.nodeValue = ""))
              : (o.nodeValue = o._stashedText || "")),
        i && i.nodeType === 8)
      )
        if (((o = i.data), o === "/$")) {
          if (t === 0) break;
          t--;
        } else (o !== "$" && o !== "$?" && o !== "$~" && o !== "$!") || t++;
      o = i;
    } while (o);
  }
  function Jb(t, e, o) {
    if (
      ((e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e),
      (t.style.viewTransitionName = e),
      o != null && (t.style.viewTransitionClass = o),
      (o = getComputedStyle(t)),
      o.display === "inline")
    ) {
      if (((e = t.getClientRects()), e.length === 1)) var i = 1;
      else
        for (var n = (i = 0); n < e.length; n++) {
          var l = e[n];
          0 < l.width && 0 < l.height && i++;
        }
      i === 1 &&
        ((t = t.style),
        (t.display = e.length === 1 ? "inline-block" : "block"),
        (t.marginTop = "-" + o.paddingTop),
        (t.marginBottom = "-" + o.paddingBottom));
    }
  }
  function Wb(t, e) {
    ((t = t.style), (e = e.style));
    var o =
      e != null
        ? e.hasOwnProperty("viewTransitionName")
          ? e.viewTransitionName
          : e.hasOwnProperty("view-transition-name")
            ? e["view-transition-name"]
            : null
        : null;
    ((t.viewTransitionName =
      o == null || typeof o == "boolean" ? "" : ("" + o).trim()),
      (o =
        e != null
          ? e.hasOwnProperty("viewTransitionClass")
            ? e.viewTransitionClass
            : e.hasOwnProperty("view-transition-class")
              ? e["view-transition-class"]
              : null
          : null),
      (t.viewTransitionClass =
        o == null || typeof o == "boolean" ? "" : ("" + o).trim()),
      t.display === "inline-block" &&
        (e == null
          ? (t.display = t.margin = "")
          : ((o = e.display),
            (t.display = o == null || typeof o == "boolean" ? "" : o),
            (o = e.margin),
            o != null
              ? (t.margin = o)
              : ((o = e.hasOwnProperty("marginTop")
                  ? e.marginTop
                  : e["margin-top"]),
                (t.marginTop = o == null || typeof o == "boolean" ? "" : o),
                (e = e.hasOwnProperty("marginBottom")
                  ? e.marginBottom
                  : e["margin-bottom"]),
                (t.marginBottom =
                  e == null || typeof e == "boolean" ? "" : e)))));
  }
  function ey(t, e, o) {
    return (
      (o = o.ownerDocument.defaultView),
      {
        rect: t,
        abs: e.position === "absolute" || e.position === "fixed",
        clip:
          e.clipPath !== "none" ||
          e.overflow !== "visible" ||
          e.filter !== "none" ||
          e.mask !== "none" ||
          e.mask !== "none" ||
          e.borderRadius !== "0px",
        view:
          0 <= t.bottom &&
          0 <= t.right &&
          t.top <= o.innerHeight &&
          t.left <= o.innerWidth,
      }
    );
  }
  function bh(t) {
    var e = t.getBoundingClientRect(),
      o = getComputedStyle(t);
    return ey(e, o, t);
  }
  function fC(t) {
    var e = t.getBoundingClientRect();
    e = new DOMRect(e.x + 2e4, e.y + 2e4, e.width, e.height);
    var o = getComputedStyle(t);
    return ey(e, o, t);
  }
  function pC(t) {
    return t.documentElement.clientHeight;
  }
  function mC(t) {
    (this.addEventListener("load", t), this.addEventListener("error", t));
  }
  function vC(t, e, o, i, n, l, a, s, r) {
    var c = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var m = c.startViewTransition({
        update: function () {
          var h = c.defaultView,
            d = h.navigation && h.navigation.transition,
            _ = c.fonts.status;
          i();
          var S = [];
          if (
            (_ === "loaded" &&
              (pC(c), c.fonts.status === "loading" && S.push(c.fonts.ready)),
            (_ = S.length),
            t !== null)
          )
            for (var H = t.suspenseyImages, f = 0, p = 0; p < H.length; p++) {
              var g = H[p];
              if (!g.complete) {
                var b = g.getBoundingClientRect();
                if (
                  0 < b.bottom &&
                  0 < b.right &&
                  b.top < h.innerHeight &&
                  b.left < h.innerWidth
                ) {
                  if (((f += hy(g)), f > Mr)) {
                    S.length = _;
                    break;
                  }
                  ((g = new Promise(mC.bind(g))), S.push(g));
                }
              }
            }
          if (0 < S.length)
            return (
              (h = Promise.race([
                Promise.all(S),
                new Promise(function (E) {
                  return setTimeout(E, 500);
                }),
              ]).then(n, n)),
              (d ? Promise.allSettled([d.finished, h]) : h).then(l, l)
            );
          if ((n(), d)) return d.finished.then(l, l);
          l();
        },
        types: o,
      });
      c.__reactViewTransition = m;
      var v = [];
      return (
        m.ready.then(
          function () {
            for (
              var h = c.documentElement.getAnimations({ subtree: !0 }), d = 0;
              d < h.length;
              d++
            ) {
              var _ = h[d],
                S = _.effect,
                H = S.pseudoElement;
              if (H != null && H.startsWith("::view-transition")) {
                (v.push(_), (_ = S.getKeyframes()));
                for (var f = (H = void 0), p = !0, g = 0; g < _.length; g++) {
                  var b = _[g],
                    E = b.width;
                  if (H === void 0) H = E;
                  else if (H !== E) {
                    p = !1;
                    break;
                  }
                  if (((E = b.height), f === void 0)) f = E;
                  else if (f !== E) {
                    p = !1;
                    break;
                  }
                  (delete b.width,
                    delete b.height,
                    b.transform === "none" && delete b.transform);
                }
                p &&
                  H !== void 0 &&
                  f !== void 0 &&
                  (S.setKeyframes(_),
                  (p = getComputedStyle(S.target, S.pseudoElement)),
                  p.width !== H || p.height !== f) &&
                  ((p = _[0]),
                  (p.width = H),
                  (p.height = f),
                  (p = _[_.length - 1]),
                  (p.width = H),
                  (p.height = f),
                  S.setKeyframes(_));
              }
            }
            a();
          },
          function (h) {
            c.__reactViewTransition === m && (c.__reactViewTransition = null);
            try {
              (typeof h == "object" &&
                h !== null &&
                h.name === "InvalidStateError" &&
                (h.message ===
                  "View transition was skipped because document visibility state is hidden." ||
                  h.message ===
                    "Skipping view transition because document visibility state has become hidden." ||
                  h.message ===
                    "Skipping view transition because viewport size changed." ||
                  h.message ===
                    "Transition was aborted because of invalid state") &&
                (h = null),
                h !== null && r(h));
            } finally {
              (i(), n(), a());
            }
          },
        ),
        m.finished.finally(function () {
          for (var h = 0; h < v.length; h++) v[h].cancel();
          (c.__reactViewTransition === m && (c.__reactViewTransition = null),
            s());
        }),
        m
      );
    } catch {
      return (i(), n(), a(), null);
    }
  }
  function bn(t, e) {
    ((this._scope = document.documentElement),
      (this._selector = "::view-transition-" + t + "(" + e + ")"));
  }
  bn.prototype.animate = function (t, e) {
    return (
      (e = typeof e == "number" ? { duration: e } : ve({}, e)),
      (e.pseudoElement = this._selector),
      this._scope.animate(t, e)
    );
  };
  bn.prototype.getAnimations = function () {
    for (
      var t = this._scope,
        e = this._selector,
        o = t.getAnimations({ subtree: !0 }),
        i = [],
        n = 0;
      n < o.length;
      n++
    ) {
      var l = o[n].effect;
      l !== null && l.target === t && l.pseudoElement === e && i.push(o[n]);
    }
    return i;
  };
  bn.prototype.getComputedStyle = function () {
    return getComputedStyle(this._scope, this._selector);
  };
  function ty(t) {
    return {
      name: t,
      group: new bn("group", t),
      imagePair: new bn("image-pair", t),
      old: new bn("old", t),
      new: new bn("new", t),
    };
  }
  function Wt(t) {
    ((this._fragmentFiber = t),
      (this._observers = this._eventListeners = null));
  }
  Wt.prototype.addEventListener = function (t, e, o) {
    var i = null,
      n = null;
    if (!(
      o != null &&
      typeof o != "boolean" &&
      ((i = o.signal || null), i !== null && i.aborted)
    )) {
      this._eventListeners === null && (this._eventListeners = []);
      var l = this._eventListeners;
      if (oy(l, t, e, o) === -1) {
        var a = this,
          s = e;
        (o != null &&
          typeof o != "boolean" &&
          o.once === !0 &&
          (s = function (r) {
            (a.removeEventListener(t, e, o),
              typeof e == "function" ? e.call(this, r) : e.handleEvent(r));
          }),
          i !== null &&
            ((n = a.removeEventListener.bind(a, t, e, o)),
            i.addEventListener("abort", n, { once: !0 }),
            (n = i.removeEventListener.bind(i, "abort", n))),
          (i = ql(o)),
          l.push({
            type: t,
            listener: e,
            optionsOrUseCapture: o,
            attachedListener: s,
            cleanup: n,
          }),
          kt(this._fragmentFiber.child, !1, gC, t, s, i));
      }
      this._eventListeners = l;
    }
  };
  function gC(t, e, o, i) {
    return (Qe(t).addEventListener(e, o, i), !1);
  }
  Wt.prototype.removeEventListener = function (t, e, o) {
    var i = this._eventListeners;
    if (i !== null && ((e = oy(i, t, e, o)), e !== -1)) {
      var n = i[e];
      o = n.attachedListener;
      var l = n.cleanup;
      ((n = ql(n.optionsOrUseCapture)),
        kt(this._fragmentFiber.child, !1, bC, t, o, n),
        i.splice(e, 1),
        l !== null && l());
    }
  };
  function bC(t, e, o, i) {
    return (Qe(t).removeEventListener(e, o, i), !1);
  }
  function ql(t) {
    return t != null &&
      typeof t != "boolean" &&
      (t.once === !0 || t.signal instanceof AbortSignal)
      ? { capture: t.capture, passive: t.passive }
      : t;
  }
  function nv(t) {
    return t == null
      ? "c=0"
      : typeof t == "boolean"
        ? "c=" + (t ? "1" : "0")
        : "c=" + (t.capture ? "1" : "0");
  }
  function oy(t, e, o, i) {
    if (t.length === 0) return -1;
    i = nv(i);
    for (var n = 0; n < t.length; n++) {
      var l = t[n];
      if (l.type === e && l.listener === o && nv(l.optionsOrUseCapture) === i)
        return n;
    }
    return -1;
  }
  Wt.prototype.dispatchEvent = function (t) {
    var e = Nn(this._fragmentFiber);
    if (e === null) return !0;
    e = Qe(e);
    var o = this._eventListeners;
    if ((o !== null && 0 < o.length) || !t.bubbles) {
      var i =
        e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (o)
        for (var n = 0; n < o.length; n++) {
          var l = o[n];
          i.addEventListener(
            l.type,
            l.attachedListener,
            ql(l.optionsOrUseCapture),
          );
        }
      if ((e.appendChild(i), (t = i.dispatchEvent(t)), o))
        for (n = 0; n < o.length; n++)
          ((l = o[n]),
            i.removeEventListener(
              l.type,
              l.attachedListener,
              ql(l.optionsOrUseCapture),
            ));
      return (e.removeChild(i), t);
    }
    return e.dispatchEvent(t);
  };
  Wt.prototype.focus = function (t) {
    kt(this._fragmentFiber.child, !0, iy, t, void 0, void 0);
  };
  function iy(t, e) {
    return t.tag === 6 ? !1 : ((t = Qe(t)), zC(t, e));
  }
  Wt.prototype.focusLast = function (t) {
    var e = [];
    kt(this._fragmentFiber.child, !0, bf, e, void 0, void 0);
    for (var o = e.length - 1; 0 <= o && !iy(e[o], t); o--);
  };
  function bf(t, e) {
    return (e.push(t), !1);
  }
  Wt.prototype.blur = function () {
    var t = Nn(this._fragmentFiber);
    t !== null &&
      ((t = Qe(t)),
      (t = ls(t).activeElement),
      t !== null && kt(this._fragmentFiber.child, !1, yC, t, void 0, void 0));
  };
  function yC(t, e) {
    return t.tag === 6
      ? !1
      : ((t = Qe(t)), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Wt.prototype.observeUsing = function (t) {
    (this._observers === null && (this._observers = new Set()),
      this._observers.add(t),
      kt(this._fragmentFiber.child, !1, _C, t, void 0, void 0));
  };
  function _C(t, e) {
    return (t.tag === 6 || ((t = Qe(t)), e.observe(t)), !1);
  }
  Wt.prototype.unobserveUsing = function (t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      (e.delete(t), kt(this._fragmentFiber.child, !1, xC, t, void 0, void 0));
      for (var o = (e = 0); o < Eo.length; o++) {
        var i = Eo[o];
        i.fragmentInstance === this && i.observer === t
          ? t.unobserve(i.instance)
          : (Eo[e++] = i);
      }
      Eo.length = e;
    }
  };
  function xC(t, e) {
    return (t.tag === 6 || ((t = Qe(t)), e.unobserve(t)), !1);
  }
  var Eo = [],
    hd = !1;
  function SC(t, e, o) {
    (Eo.push({ fragmentInstance: t, observer: e, instance: o }),
      hd ||
        ((hd = !0),
        VC(function () {
          hd = !1;
          var i = Eo;
          Eo = [];
          for (var n = 0; n < i.length; n++) {
            var l = i[n];
            l.observer.unobserve(l.instance);
          }
        })));
  }
  Wt.prototype.getClientRects = function () {
    var t = [];
    return (kt(this._fragmentFiber.child, !1, CC, t, void 0, void 0), t);
  };
  function CC(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var o = t.ownerDocument.createRange();
      (o.selectNodeContents(t), e.push.apply(e, o.getClientRects()));
    } else ((t = Qe(t)), e.push.apply(e, t.getClientRects()));
    return !1;
  }
  Wt.prototype.getRootNode = function (t) {
    var e = Nn(this._fragmentFiber);
    return e === null ? this : Qe(e).getRootNode(t);
  };
  Wt.prototype.compareDocumentPosition = function (t) {
    var e = Nn(this._fragmentFiber);
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var o = [];
    kt(this._fragmentFiber.child, !1, bf, o, void 0, void 0);
    var i = Qe(e);
    if (o.length === 0) {
      if (((o = i), Hp(this._fragmentFiber))) {
        e: {
          for (e = this._fragmentFiber.return; e !== null;) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break e;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27) break;
            e = e.return;
          }
          e = null;
        }
        e != null && (o = e);
      }
      e = this._fragmentFiber;
      var n = (i = o.compareDocumentPosition(t));
      return (
        o === t
          ? (n = Node.DOCUMENT_POSITION_CONTAINS)
          : i & Node.DOCUMENT_POSITION_CONTAINED_BY &&
            ((o = wv(e)[1]),
            o === null
              ? (n = Node.DOCUMENT_POSITION_PRECEDING)
              : ((t = Qe(o).compareDocumentPosition(t)),
                (n =
                  t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING
                    ? Node.DOCUMENT_POSITION_FOLLOWING
                    : Node.DOCUMENT_POSITION_PRECEDING))),
        (n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
      );
    }
    ((e = Qe(o[0])), (n = Qe(o[o.length - 1])));
    var l = Hp(this._fragmentFiber) ? e.parentElement : i;
    if (l == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    ((i = l.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY),
      (l = l.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY));
    var a = e.compareDocumentPosition(t),
      s = n.compareDocumentPosition(t),
      r =
        a & Node.DOCUMENT_POSITION_CONTAINED_BY ||
        s & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return (
      (s =
        i &&
        l &&
        a & Node.DOCUMENT_POSITION_FOLLOWING &&
        s & Node.DOCUMENT_POSITION_PRECEDING),
      (e =
        (i && e === t) || (l && n === t) || r || s
          ? Node.DOCUMENT_POSITION_CONTAINED_BY
          : (!i && e === t) || (!l && n === t)
            ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
            : a),
      e & Node.DOCUMENT_POSITION_DISCONNECTED ||
      e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
      EC(e, this._fragmentFiber, o[0], o[o.length - 1], t)
        ? e
        : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
    );
  };
  function EC(t, e, o, i, n) {
    var l = gn(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if ((o = !!l))
        e: {
          for (; l !== null;) {
            if (l.tag === 7 && (l === e || l.alternate === e)) {
              o = !0;
              break e;
            }
            l = l.return;
          }
          o = !1;
        }
      return o;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (l === null)
        return (
          (l = n.ownerDocument),
          n === l || n === l.documentElement || n === l.body
        );
      e: {
        for (l = e, e = Nn(e); l !== null;) {
          if (!(
            (l.tag !== 5 && l.tag !== 3 && l.tag !== 27) ||
            (l !== e && l.alternate !== e)
          )) {
            l = !0;
            break e;
          }
          l = l.return;
        }
        l = !1;
      }
      return l;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING
      ? ((e = !!l) &&
          !(e = l === o) &&
          ((e = md(o, l, Up)),
          e === null
            ? (e = !1)
            : (kt(e, !0, e1, l, o), (l = ul), (ul = null), (e = l !== null))),
        e)
      : t & Node.DOCUMENT_POSITION_FOLLOWING
        ? ((e = !!l) &&
            !(e = l === i) &&
            ((e = md(i, l, Up)),
            e === null
              ? (e = !1)
              : (kt(e, !0, t1, l, i),
                (l = ul),
                (pd = ul = null),
                (e = l !== null))),
          e)
        : !1;
  }
  function lv(t, e) {
    var o = t.ownerDocument.createRange();
    (o.selectNodeContents(t),
      (t = o.getBoundingClientRect()),
      window.scrollTo(
        window.scrollX + t.left,
        e
          ? window.scrollY + t.top
          : window.scrollY + t.bottom - window.innerHeight,
      ));
  }
  Wt.prototype.scrollIntoView = function (t) {
    if (typeof t == "object") throw Error(x(566));
    var e = [];
    kt(this._fragmentFiber.child, !1, bf, e, void 0, void 0);
    var o = t !== !1;
    if (e.length === 0) {
      var i = wv(this._fragmentFiber);
      if (
        ((i = o ? i[1] || i[0] || Nn(this._fragmentFiber) : i[0] || i[1]),
        i === null)
      )
        return;
      if (i.tag === 6) {
        ((t = Qe(i)), lv(t, o));
        return;
      }
      if (((i = Qe(i)), i.nodeType !== 9)) {
        if (i.nodeType === 11) {
          ((o = "host" in i ? i.host : null),
            o !== null && o.scrollIntoView(t));
          return;
        }
        i.scrollIntoView(t);
      }
    }
    for (i = o ? e.length - 1 : 0; i !== (o ? -1 : e.length);) {
      var n = e[i];
      (n.tag === 6 ? ((n = Qe(n)), lv(n, o)) : Qe(n).scrollIntoView(t),
        (i += o ? -1 : 1));
    }
  };
  function wC(t, e) {
    return ((t = Qe(t)), ny(t, e), !1);
  }
  function ny(t, e) {
    (t.reactFragments == null && (t.reactFragments = new Set()),
      t.reactFragments.add(e));
  }
  function ly(t, e) {
    var o = e._eventListeners;
    if (o !== null)
      for (var i = 0; i < o.length; i++) {
        var n = o[i];
        t.addEventListener(
          n.type,
          n.attachedListener,
          ql(n.optionsOrUseCapture),
        );
      }
    t.nodeType !== 3 &&
      ((o = e._observers),
      o !== null &&
        o.forEach(function (l) {
          for (var a = 0, s = 0; s < Eo.length; s++) {
            var r = Eo[s];
            (r.fragmentInstance !== e ||
              r.observer !== l ||
              r.instance !== t) &&
              (Eo[a++] = r);
          }
          ((Eo.length = a), l.observe(t));
        }),
      ny(t, e));
  }
  function TC(t, e) {
    var o = e._eventListeners;
    if (o !== null)
      for (var i = 0; i < o.length; i++) {
        var n = o[i];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          ql(n.optionsOrUseCapture),
        );
      }
    t.nodeType !== 3 &&
      ((o = e._observers),
      o !== null &&
        o.forEach(function (l) {
          typeof l.rootMargin == "string" ? SC(e, l, t) : l.unobserve(t);
        }),
      t.reactFragments != null && t.reactFragments.delete(e));
  }
  function yh(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
      var o = e;
      switch (((e = e.nextSibling), o.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (yh(o), fc(o));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (o.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(o);
    }
  }
  function OC(t, e, o, i) {
    for (; t.nodeType === 1;) {
      var n = o;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!i && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (i) {
        if (!t[ps])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((l = t.getAttribute("rel")),
                l === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                l !== n.rel ||
                t.getAttribute("href") !==
                  (n.href == null || n.href === "" ? null : n.href) ||
                t.getAttribute("crossorigin") !==
                  (n.crossOrigin == null ? null : n.crossOrigin) ||
                t.getAttribute("title") !== (n.title == null ? null : n.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((l = t.getAttribute("src")),
                (l !== (n.src == null ? null : n.src) ||
                  t.getAttribute("type") !== (n.type == null ? null : n.type) ||
                  t.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin)) &&
                  l &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var l = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === l) return t;
      } else return t;
      if (((t = go(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function AC(t, e, o) {
    if (e === "") return null;
    for (; t.nodeType !== 3;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !o) ||
        ((t = go(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function ay(t, e) {
    for (; t.nodeType !== 8;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !e) ||
        ((t = go(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function _h(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function yf(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState !== "loading")
    );
  }
  function RC(t, e) {
    var o = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || o.readyState !== "loading") e();
    else {
      var i = function () {
        (e(), o.removeEventListener("DOMContentLoaded", i));
      };
      (o.addEventListener("DOMContentLoaded", i), (t._reactRetry = i));
    }
  }
  function go(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (
          ((e = t.data),
          e === "$" ||
            e === "$!" ||
            e === "$?" ||
            e === "$~" ||
            e === "&" ||
            e === "F!" ||
            e === "F")
        )
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var xh = null;
  function av(t) {
    t = t.nextSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var o = t.data;
        if (o === "/$" || o === "/&") {
          if (e === 0) return go(t.nextSibling);
          e--;
        } else
          (o !== "$" && o !== "$!" && o !== "$?" && o !== "$~" && o !== "&") ||
            e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function sv(t) {
    t = t.previousSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var o = t.data;
        if (o === "$" || o === "$!" || o === "$?" || o === "$~" || o === "&") {
          if (e === 0) return t;
          e--;
        } else (o !== "/$" && o !== "/&") || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function zC(t, e) {
    function o() {
      i = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var i = !1;
    try {
      (t.ownerDocument.addEventListener("focus", o, !0),
        (t.focus || HTMLElement.prototype.focus).call(t, e));
    } finally {
      t.ownerDocument.removeEventListener("focus", o, !0);
    }
    return i;
  }
  function VC(t) {
    tv(function () {
      tv(function (e) {
        return t(e);
      });
    });
  }
  function sy(t, e, o) {
    switch (((e = ls(o)), t)) {
      case "html":
        if (((t = e.documentElement), !t)) throw Error(x(452));
        return t;
      case "head":
        if (((t = e.head), !t)) throw Error(x(453));
        return t;
      case "body":
        if (((t = e.body), !t)) throw Error(x(454));
        return t;
      default:
        throw Error(x(451));
    }
  }
  function ry(t, e, o) {
    for (var i in o) {
      var n = o[i];
      o.hasOwnProperty(i) && n != null && ce(t, e, i, null, aC, n);
    }
    (o.dangerouslySetInnerHTML != null && (t.textContent = ""),
      t.onclick === Lo && (t.onclick = null),
      fc(t));
  }
  function fd(t) {
    for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
    fc(t);
  }
  var bo = new Map(),
    rv = new Set();
  function as(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var hi = ne.d;
  ne.d = { f: NC, r: DC, D: MC, C: BC, L: kC, m: HC, X: LC, S: UC, M: qC };
  function NC() {
    var t = hi.f(),
      e = Oc();
    return t || e;
  }
  function DC(t) {
    var e = Fl(t);
    e !== null && e.tag === 5 && e.type === "form" ? Fg(e) : hi.r(t);
  }
  var Zl = typeof document > "u" ? null : document;
  function cy(t, e, o) {
    var i = Zl;
    if (i && typeof e == "string" && e) {
      var n = po(e);
      ((n = 'link[rel="' + t + '"][href="' + n + '"]'),
        typeof o == "string" && (n += '[crossorigin="' + o + '"]'),
        rv.has(n) ||
          (rv.add(n),
          (t = { rel: t, crossOrigin: o, href: e }),
          i.querySelector(n) === null &&
            ((e = i.createElement("link")),
            pt(e, "link", t),
            it(e),
            i.head.appendChild(e))));
    }
  }
  function MC(t) {
    (hi.D(t), cy("dns-prefetch", t, null));
  }
  function BC(t, e) {
    (hi.C(t, e), cy("preconnect", t, e));
  }
  function kC(t, e, o) {
    hi.L(t, e, o);
    var i = Zl;
    if (i && t && e) {
      var n = 'link[rel="preload"][as="' + po(e) + '"]';
      e === "image" && o && o.imageSrcSet
        ? ((n += '[imagesrcset="' + po(o.imageSrcSet) + '"]'),
          typeof o.imageSizes == "string" &&
            (n += '[imagesizes="' + po(o.imageSizes) + '"]'))
        : (n += '[href="' + po(t) + '"]');
      var l = n;
      switch (e) {
        case "style":
          l = $l(t);
          break;
        case "script":
          l = Kl(t);
      }
      if (!(
        bo.has(l) ||
        ((t = ve(
          {
            rel: "preload",
            href: e === "image" && o && o.imageSrcSet ? void 0 : t,
            as: e,
          },
          o,
        )),
        bo.set(l, t),
        i.querySelector(n) !== null ||
          (e === "style" && i.querySelector(_s(l))) ||
          (e === "script" && i.querySelector(xs(l))))
      )) {
        var a = i.createElement("link");
        (pt(a, "link", t),
          e === "style" &&
            ((a[$r] = !0),
            (a.onload = a.onerror =
              function () {
                Uv(a);
              })),
          it(a),
          i.head.appendChild(a));
      }
    }
  }
  function HC(t, e) {
    hi.m(t, e);
    var o = Zl;
    if (o && t) {
      var i = e && typeof e.as == "string" ? e.as : "script",
        n =
          'link[rel="modulepreload"][as="' + po(i) + '"][href="' + po(t) + '"]',
        l = n;
      switch (i) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          l = Kl(t);
      }
      if (
        !bo.has(l) &&
        ((t = ve({ rel: "modulepreload", href: t }, e)),
        bo.set(l, t),
        o.querySelector(n) === null)
      ) {
        switch (i) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (o.querySelector(xs(l))) return;
        }
        ((i = o.createElement("link")),
          pt(i, "link", t),
          it(i),
          o.head.appendChild(i));
      }
    }
  }
  function UC(t, e, o) {
    hi.S(t, e, o);
    var i = Zl;
    if (i && t) {
      var n = Sl(i).hoistableStyles,
        l = $l(t);
      e = e || "default";
      var a = n.get(l);
      if (!a) {
        var s = { loading: 0, preload: null };
        if ((a = i.querySelector(_s(l)))) s.loading = 5;
        else {
          ((t = ve({ rel: "stylesheet", href: t, "data-precedence": e }, o)),
            (o = bo.get(l)) && _f(t, o));
          var r = (a = i.createElement("link"));
          (it(r),
            pt(r, "link", t),
            (r._p = new Promise(function (c, m) {
              ((r.onload = c), (r.onerror = m));
            })),
            r.addEventListener("load", function () {
              s.loading |= 1;
            }),
            r.addEventListener("error", function () {
              s.loading |= 2;
            }),
            (s.loading |= 4),
            Nr(a, e, i));
        }
        ((a = { type: "stylesheet", instance: a, count: 1, state: s }),
          n.set(l, a));
      }
    }
  }
  function LC(t, e) {
    hi.X(t, e);
    var o = Zl;
    if (o && t) {
      var i = Sl(o).hoistableScripts,
        n = Kl(t),
        l = i.get(n);
      l ||
        ((l = o.querySelector(xs(n))),
        l ||
          ((t = ve({ src: t, async: !0 }, e)),
          (e = bo.get(n)) && xf(t, e),
          (l = o.createElement("script")),
          it(l),
          pt(l, "link", t),
          o.head.appendChild(l)),
        (l = { type: "script", instance: l, count: 1, state: null }),
        i.set(n, l));
    }
  }
  function qC(t, e) {
    hi.M(t, e);
    var o = Zl;
    if (o && t) {
      var i = Sl(o).hoistableScripts,
        n = Kl(t),
        l = i.get(n);
      l ||
        ((l = o.querySelector(xs(n))),
        l ||
          ((t = ve({ src: t, async: !0, type: "module" }, e)),
          (e = bo.get(n)) && xf(t, e),
          (l = o.createElement("script")),
          it(l),
          pt(l, "link", t),
          o.head.appendChild(l)),
        (l = { type: "script", instance: l, count: 1, state: null }),
        i.set(n, l));
    }
  }
  function cv(t, e, o, i) {
    var n = (n = Bi.current) ? as(n) : null;
    if (!n) throw Error(x(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof o.precedence == "string" && typeof o.href == "string"
          ? ((o = $l(o.href)),
            (e = Sl(n).hoistableStyles),
            (i = e.get(o)),
            i ||
              ((i = { type: "style", instance: null, count: 0, state: null }),
              e.set(o, i)),
            i)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          o.rel === "stylesheet" &&
          typeof o.href == "string" &&
          typeof o.precedence == "string"
        ) {
          t = $l(o.href);
          var l = Sl(n).hoistableStyles,
            a = l.get(t);
          if (
            (a ||
              ((n = n.ownerDocument || n),
              (a = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              l.set(t, a),
              (l = n.querySelector(_s(t)))
                ? l._p || ((a.instance = l), (a.state.loading = 5))
                : ((l = bo.get(t)),
                  l ||
                    ((l = {
                      rel: "preload",
                      as: "style",
                      href: o.href,
                      crossOrigin: o.crossOrigin,
                      integrity: o.integrity,
                      media: o.media,
                      hrefLang: o.hrefLang,
                      referrerPolicy: o.referrerPolicy,
                    }),
                    bo.set(t, l)),
                  $C(n, t, l, a.state))),
            e && i === null)
          )
            throw Error(x(528, ""));
          return a;
        }
        if (e && i !== null) throw Error(x(529, ""));
        return null;
      case "script":
        return (
          (e = o.async),
          (o = o.src),
          typeof o == "string" &&
          e &&
          typeof e != "function" &&
          typeof e != "symbol"
            ? ((o = Kl(o)),
              (e = Sl(n).hoistableScripts),
              (i = e.get(o)),
              i ||
                ((i = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                e.set(o, i)),
              i)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(x(444, t));
    }
  }
  function $l(t) {
    return 'href="' + po(t) + '"';
  }
  function _s(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function uy(t) {
    return ve({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function $C(t, e, o, i) {
    if ((e = t.querySelector('link[rel="preload"][as="style"][' + e + "]"))) {
      if (e[$r] !== !0) {
        i.loading = 1;
        return;
      }
    } else
      ((e = t.createElement("link")),
        (e[$r] = !0),
        (e.onload = e.onerror = Uv.bind(null, e)),
        pt(e, "link", o),
        it(e),
        t.head.appendChild(e));
    ((i.preload = e),
      e.addEventListener("load", function () {
        return (i.loading |= 1);
      }),
      e.addEventListener("error", function () {
        return (i.loading |= 2);
      }));
  }
  function Kl(t) {
    return '[src="' + po(t) + '"]';
  }
  function xs(t) {
    return "script[async]" + t;
  }
  function uv(t, e, o) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var i = t.querySelector('style[data-href~="' + po(o.href) + '"]');
          if (i) return ((e.instance = i), it(i), i);
          var n = ve({}, o, {
            "data-href": o.href,
            "data-precedence": o.precedence,
            href: null,
            precedence: null,
          });
          return (
            (i = (t.ownerDocument || t).createElement("style")),
            it(i),
            pt(i, "style", n),
            Nr(i, o.precedence, t),
            (e.instance = i)
          );
        case "stylesheet":
          n = $l(o.href);
          var l = t.querySelector(_s(n));
          if (l) return ((e.state.loading |= 4), (e.instance = l), it(l), l);
          ((i = uy(o)),
            (n = bo.get(n)) && _f(i, n),
            (l = (t.ownerDocument || t).createElement("link")),
            it(l));
          var a = l;
          return (
            (a._p = new Promise(function (s, r) {
              ((a.onload = s), (a.onerror = r));
            })),
            pt(l, "link", i),
            (e.state.loading |= 4),
            Nr(l, o.precedence, t),
            (e.instance = l)
          );
        case "script":
          return (
            (l = Kl(o.src)),
            (n = t.querySelector(xs(l)))
              ? ((e.instance = n), it(n), n)
              : ((i = o),
                (n = bo.get(l)) && ((i = ve({}, o)), xf(i, n)),
                (t = t.ownerDocument || t),
                (n = t.createElement("script")),
                it(n),
                pt(n, "link", i),
                t.head.appendChild(n),
                (e.instance = n))
          );
        case "void":
          return null;
        default:
          throw Error(x(443, e.type));
      }
    else
      e.type === "stylesheet" &&
        (e.state.loading & 4) === 0 &&
        ((i = e.instance), (e.state.loading |= 4), Nr(i, o.precedence, t));
    return e.instance;
  }
  function Nr(t, e, o) {
    for (
      var i = o.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        n = i.length ? i[i.length - 1] : null,
        l = n,
        a = 0;
      a < i.length;
      a++
    ) {
      var s = i[a];
      if (s.dataset.precedence === e) l = s;
      else if (l !== n) break;
    }
    l
      ? l.parentNode.insertBefore(t, l.nextSibling)
      : ((e = o.nodeType === 9 ? o.head : o), e.insertBefore(t, e.firstChild));
  }
  function _f(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title));
  }
  function xf(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity));
  }
  var Dr = null;
  function dv(t, e, o) {
    if (Dr === null) {
      var i = new Map(),
        n = (Dr = new Map());
      n.set(o, i);
    } else ((n = Dr), (i = n.get(o)), i || ((i = new Map()), n.set(o, i)));
    if (i.has(t)) return i;
    for (
      i.set(t, null), o = o.getElementsByTagName(t), n = 0;
      n < o.length;
      n++
    ) {
      var l = o[n];
      if (
        !(
          l[ps] ||
          l[ut] ||
          (t === "link" && l.getAttribute("rel") === "stylesheet")
        ) &&
        l.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var a = l.getAttribute(e) || "";
        a = t + a;
        var s = i.get(a);
        s ? s.push(l) : i.set(a, [l]);
      }
    }
    return i;
  }
  function Sh(t, e, o) {
    ((t = t.ownerDocument || t),
      t.head.insertBefore(
        o,
        e === "title" ? t.querySelector("head > title") : null,
      ));
  }
  function IC(t, e, o) {
    if (o === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof e.precedence != "string" ||
          typeof e.href != "string" ||
          e.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof e.rel != "string" ||
          typeof e.href != "string" ||
          e.href === "" ||
          e.onLoad ||
          e.onError
        )
          break;
        return e.rel === "stylesheet"
          ? ((t = e.disabled), typeof e.precedence == "string" && t == null)
          : !0;
      case "script":
        if (
          e.async &&
          typeof e.async != "function" &&
          typeof e.async != "symbol" &&
          !e.onLoad &&
          !e.onError &&
          e.src &&
          typeof e.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function hv(t, e) {
    return (
      t === "img" &&
      e.src != null &&
      e.src !== "" &&
      e.onLoad == null &&
      e.loading !== "lazy"
    );
  }
  function dy(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function hy(t) {
    return (
      (t.width || 100) *
      (t.height || 100) *
      (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
      0.25
    );
  }
  function fv(t, e) {
    typeof e.decode == "function" &&
      (t.imgCount++,
      e.complete || ((t.imgBytes += hy(e)), t.suspenseyImages.push(e)),
      (t = YC.bind(t)),
      e.decode().then(t, t));
  }
  function jC(t, e, o, i) {
    if (
      o.type === "stylesheet" &&
      (typeof i.media != "string" || matchMedia(i.media).matches !== !1) &&
      (o.state.loading & 4) === 0
    ) {
      if (o.instance === null) {
        var n = $l(i.href),
          l = e.querySelector(_s(n));
        if (l) {
          ((e = l._p),
            e !== null &&
              typeof e == "object" &&
              typeof e.then == "function" &&
              (t.count++, (t = ss.bind(t)), e.then(t, t)),
            (o.state.loading |= 4),
            (o.instance = l),
            it(l));
          return;
        }
        ((l = e.ownerDocument || e),
          (i = uy(i)),
          (n = bo.get(n)) && _f(i, n),
          (l = l.createElement("link")),
          it(l));
        var a = l;
        ((a._p = new Promise(function (s, r) {
          ((a.onload = s), (a.onerror = r));
        })),
          pt(l, "link", i),
          (o.instance = l));
      }
      (t.stylesheets === null && (t.stylesheets = new Map()),
        t.stylesheets.set(o, e),
        (e = o.state.preload) &&
          (o.state.loading & 3) === 0 &&
          (t.count++,
          (o = ss.bind(t)),
          e.addEventListener("load", o),
          e.addEventListener("error", o)));
    }
  }
  var Mr = 0;
  function GC(t, e) {
    return (
      t.stylesheets && t.count === 0 && Br(t, t.stylesheets),
      0 < t.count || 0 < t.imgCount
        ? function (o) {
            var i = setTimeout(function () {
              if ((t.stylesheets && Br(t, t.stylesheets), t.unsuspend)) {
                var l = t.unsuspend;
                ((t.unsuspend = null), l());
              }
            }, 6e4 + e);
            0 < t.imgBytes && Mr === 0 && (Mr = 62500 * rC());
            var n = setTimeout(
              function () {
                if (
                  ((t.waitingForImages = !1),
                  t.count === 0 &&
                    (t.stylesheets && Br(t, t.stylesheets), t.unsuspend))
                ) {
                  var l = t.unsuspend;
                  ((t.unsuspend = null), l());
                }
              },
              (t.imgBytes > Mr ? 50 : 800) + e,
            );
            return (
              (t.unsuspend = o),
              function () {
                ((t.unsuspend = null), clearTimeout(i), clearTimeout(n));
              }
            );
          }
        : null
    );
  }
  function fy(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Br(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        ((t.unsuspend = null), e());
      }
    }
  }
  function ss() {
    (this.count--, fy(this));
  }
  function YC() {
    (this.imgCount--, fy(this));
  }
  var uc = null;
  function Br(t, e) {
    ((t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (uc = new Map()),
        e.forEach(FC, t),
        (uc = null),
        ss.call(t)));
  }
  function FC(t, e) {
    if (!(e.state.loading & 4)) {
      var o = uc.get(t);
      if (o) var i = o.get(null);
      else {
        ((o = new Map()), uc.set(t, o));
        for (
          var n = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            l = 0;
          l < n.length;
          l++
        ) {
          var a = n[l];
          (a.nodeName === "LINK" || a.getAttribute("media") !== "not all") &&
            (o.set(a.dataset.precedence, a), (i = a));
        }
        i && o.set(null, i);
      }
      ((n = e.instance),
        (a = n.getAttribute("data-precedence")),
        (l = o.get(a) || i),
        l === i && o.set(null, n),
        o.set(a, n),
        this.count++,
        (i = ss.bind(this)),
        n.addEventListener("load", i),
        n.addEventListener("error", i),
        l
          ? l.parentNode.insertBefore(n, l.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(n, t.firstChild)),
        (e.state.loading |= 4));
    }
  }
  var Il = {
    $$typeof: Uo,
    Provider: null,
    Consumer: null,
    _currentValue: yn,
    _currentValue2: yn,
    _threadCount: 0,
  };
  function XC(t, e, o, i, n, l, a, s, r) {
    ((this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = $u(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = $u(0)),
      (this.hiddenUpdates = $u(null)),
      (this.identifierPrefix = i),
      (this.onUncaughtError = n),
      (this.onCaughtError = l),
      (this.onRecoverableError = a),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = r),
      (this.transitionTypes = null),
      (this.incompleteTransitions = new Map()));
  }
  function py(t, e, o, i, n, l, a, s, r, c, m, v) {
    return (
      (t = new XC(t, e, o, a, r, c, m, v, s)),
      (e = 1),
      l === !0 && (e |= 24),
      (l = Mt(3, null, null, e)),
      (t.current = l),
      (l.stateNode = t),
      (e = qh()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (l.memoizedState = { element: i, isDehydrated: o, cache: e }),
      jh(l),
      t
    );
  }
  function my(t) {
    return t ? ((t = bl), t) : bl;
  }
  function vy(t, e, o, i, n, l) {
    ((n = my(n)),
      i.context === null ? (i.context = n) : (i.pendingContext = n),
      (i = Hi(e)),
      (i.payload = { element: o }),
      (l = l === void 0 ? null : l),
      l !== null && (i.callback = l),
      (o = Ui(t, i, e)),
      o !== null && (Bt(o, t, e), La(o, t, e)));
  }
  function pv(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var o = t.retryLane;
      t.retryLane = o !== 0 && o < e ? o : e;
    }
  }
  function Sf(t, e) {
    (pv(t, e), (t = t.alternate) && pv(t, e));
  }
  function gy(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Bn(t, 67108864);
      (e !== null && Bt(e, t, 67108864), Sf(t, 67108864));
    }
  }
  function mv(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Kt();
      e = Ah(e);
      var o = Bn(t, e);
      (o !== null && Bt(o, t, e), Sf(t, e));
    }
  }
  var jl = !0;
  function PC(t, e, o, i) {
    var n = Y.T;
    Y.T = null;
    var l = ne.p;
    try {
      ((ne.p = 2), Cf(t, e, o, i));
    } finally {
      ((ne.p = l), (Y.T = n));
    }
  }
  function QC(t, e, o, i) {
    var n = Y.T;
    Y.T = null;
    var l = ne.p;
    try {
      ((ne.p = 8), Cf(t, e, o, i));
    } finally {
      ((ne.p = l), (Y.T = n));
    }
  }
  function Cf(t, e, o, i) {
    if (jl) {
      var n = Ch(i);
      if (n === null) (ud(t, e, i, dc, o), vv(t, i));
      else if (KC(n, t, e, o, i)) i.stopPropagation();
      else if ((vv(t, i), e & 4 && -1 < ZC.indexOf(t))) {
        for (; n !== null;) {
          var l = Fl(n);
          if (l !== null)
            switch (l.tag) {
              case 3:
                if (((l = l.stateNode), l.current.memoizedState.isDehydrated)) {
                  var a = pn(l.pendingLanes);
                  if (a !== 0) {
                    var s = l;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; a;) {
                      var r = 1 << (31 - Zt(a));
                      ((s.entanglements[1] |= r), (a &= ~r));
                    }
                    (Fo(l), (ie & 6) === 0 && ((lc = Pt() + 500), ys(0, !1)));
                  }
                }
                break;
              case 31:
              case 13:
                ((s = Bn(l, 2)), s !== null && Bt(s, l, 2), Oc(), Sf(l, 2));
            }
          if (((l = Ch(i)), l === null && ud(t, e, i, dc, o), l === n)) break;
          n = l;
        }
        n !== null && i.stopPropagation();
      } else ud(t, e, i, null, o);
    }
  }
  function Ch(t) {
    return ((t = Vh(t)), Ef(t));
  }
  var dc = null;
  function Ef(t) {
    if (((dc = null), (t = gn(t)), t !== null)) {
      var e = us(t);
      if (e === null) t = null;
      else {
        var o = e.tag;
        if (o === 13) {
          if (((t = Sv(e)), t !== null)) return t;
          t = null;
        } else if (o === 31) {
          if (((t = Cv(e)), t !== null)) return t;
          t = null;
        } else if (o === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return ((dc = t), null);
  }
  function by(t) {
    switch (t) {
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
      case "fullscreenerror":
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
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (u1()) {
          case Rv:
            return 2;
          case zv:
            return 8;
          case qr:
          case d1:
            return 32;
          case Vv:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Eh = !1,
    Ii = null,
    ji = null,
    Gi = null,
    rs = new Map(),
    cs = new Map(),
    Ai = [],
    ZC =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function vv(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Ii = null;
        break;
      case "dragenter":
      case "dragleave":
        ji = null;
        break;
      case "mouseover":
      case "mouseout":
        Gi = null;
        break;
      case "pointerover":
      case "pointerout":
        rs.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        cs.delete(e.pointerId);
    }
  }
  function Aa(t, e, o, i, n, l) {
    return t === null || t.nativeEvent !== l
      ? ((t = {
          blockedOn: e,
          domEventName: o,
          eventSystemFlags: i,
          nativeEvent: l,
          targetContainers: [n],
        }),
        e !== null && ((e = Fl(e)), e !== null && gy(e)),
        t)
      : ((t.eventSystemFlags |= i),
        (e = t.targetContainers),
        n !== null && e.indexOf(n) === -1 && e.push(n),
        t);
  }
  function KC(t, e, o, i, n) {
    switch (e) {
      case "focusin":
        return ((Ii = Aa(Ii, t, e, o, i, n)), !0);
      case "dragenter":
        return ((ji = Aa(ji, t, e, o, i, n)), !0);
      case "mouseover":
        return ((Gi = Aa(Gi, t, e, o, i, n)), !0);
      case "pointerover":
        var l = n.pointerId;
        return (rs.set(l, Aa(rs.get(l) || null, t, e, o, i, n)), !0);
      case "gotpointercapture":
        return (
          (l = n.pointerId),
          cs.set(l, Aa(cs.get(l) || null, t, e, o, i, n)),
          !0
        );
    }
    return !1;
  }
  function yy(t) {
    var e = gn(t.target);
    if (e !== null) {
      var o = us(e);
      if (o !== null) {
        if (((e = o.tag), e === 13)) {
          if (((e = Sv(o)), e !== null)) {
            ((t.blockedOn = e),
              Ip(t.priority, function () {
                mv(o);
              }));
            return;
          }
        } else if (e === 31) {
          if (((e = Cv(o)), e !== null)) {
            ((t.blockedOn = e),
              Ip(t.priority, function () {
                mv(o);
              }));
            return;
          }
        } else if (e === 3 && o.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = o.tag === 3 ? o.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function kr(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length;) {
      var o = Ch(t.nativeEvent);
      if (o === null) {
        o = t.nativeEvent;
        var i = new o.constructor(o.type, o);
        ((Od = i), o.target.dispatchEvent(i), (Od = null));
      } else return ((e = Fl(o)), e !== null && gy(e), (t.blockedOn = o), !1);
      e.shift();
    }
    return !0;
  }
  function gv(t, e, o) {
    kr(t) && o.delete(e);
  }
  function JC() {
    ((Eh = !1),
      Ii !== null && kr(Ii) && (Ii = null),
      ji !== null && kr(ji) && (ji = null),
      Gi !== null && kr(Gi) && (Gi = null),
      rs.forEach(gv),
      cs.forEach(gv));
  }
  function vr(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      Eh ||
        ((Eh = !0),
        Ze.unstable_scheduleCallback(Ze.unstable_NormalPriority, JC)));
  }
  var gr = null;
  function bv(t) {
    gr !== t &&
      ((gr = t),
      Ze.unstable_scheduleCallback(Ze.unstable_NormalPriority, function () {
        gr === t && (gr = null);
        for (var e = 0; e < t.length; e += 3) {
          var o = t[e],
            i = t[e + 1],
            n = t[e + 2];
          if (typeof i != "function") {
            if (Ef(i || o) === null) continue;
            break;
          }
          var l = Fl(o);
          l !== null &&
            (t.splice(e, 3),
            (e -= 3),
            jd(l, { pending: !0, data: n, method: o.method, action: i }, i, n));
        }
      }));
  }
  function Gl(t) {
    function e(r) {
      return vr(r, t);
    }
    (Ii !== null && vr(Ii, t),
      ji !== null && vr(ji, t),
      Gi !== null && vr(Gi, t),
      rs.forEach(e),
      cs.forEach(e));
    for (var o = 0; o < Ai.length; o++) {
      var i = Ai[o];
      i.blockedOn === t && (i.blockedOn = null);
    }
    for (; 0 < Ai.length && ((o = Ai[0]), o.blockedOn === null);)
      (yy(o), o.blockedOn === null && Ai.shift());
    if (((o = (t.ownerDocument || t).$$reactFormReplay), o != null))
      for (i = 0; i < o.length; i += 3) {
        var n = o[i],
          l = o[i + 1],
          a = n[Ht] || null;
        if (typeof l == "function") a || bv(o);
        else if (a) {
          var s = null;
          if (l && l.hasAttribute("formAction")) {
            if (((n = l), (a = l[Ht] || null))) s = a.formAction;
            else if (Ef(n) !== null) continue;
          } else s = a.action;
          (typeof s == "function" ? (o[i + 1] = s) : (o.splice(i, 3), (i -= 3)),
            bv(o));
        }
      }
  }
  function _y() {
    function t(l) {
      l.canIntercept &&
        l.info === "react-transition" &&
        l.intercept({
          handler: function () {
            return new Promise(function (a) {
              return (n = a);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function e() {
      (n !== null && (n(), (n = null)), i || setTimeout(o, 20));
    }
    function o() {
      if (!i && !navigation.transition) {
        var l = navigation.currentEntry;
        l &&
          l.url != null &&
          navigation.navigate(l.url, {
            state: l.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var i = !1,
        n = null;
      return (
        navigation.addEventListener("navigate", t),
        navigation.addEventListener("navigatesuccess", e),
        navigation.addEventListener("navigateerror", e),
        setTimeout(o, 100),
        function () {
          ((i = !0),
            navigation.removeEventListener("navigate", t),
            navigation.removeEventListener("navigatesuccess", e),
            navigation.removeEventListener("navigateerror", e),
            n !== null && (n(), (n = null)));
        }
      );
    }
  }
  function wf(t) {
    this._internalRoot = t;
  }
  zc.prototype.render = wf.prototype.render = function (t) {
    var e = this._internalRoot;
    if (e === null) throw Error(x(409));
    var o = e.current,
      i = Kt();
    vy(o, i, t, e, null, null);
  };
  zc.prototype.unmount = wf.prototype.unmount = function () {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      (vy(t.current, 2, null, t, null, null), Oc(), (e[Yl] = null));
    }
  };
  function zc(t) {
    this._internalRoot = t;
  }
  zc.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = Hv();
      t = { blockedOn: null, target: t, priority: e };
      for (var o = 0; o < Ai.length && e !== 0 && e < Ai[o].priority; o++);
      (Ai.splice(o, 0, t), o === 0 && yy(t));
    }
  };
  var yv = _v.version;
  if (yv !== "19.3.1") throw Error(x(527, yv, "19.3.1"));
  ne.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(x(188))
        : ((t = Object.keys(t).join(",")), Error(x(268, t)));
    return (
      (t = Wx(e)),
      (t = t !== null ? Ev(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var WC = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Y,
    reconcilerVersion: "19.3.1",
  };
  if (
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
    ((Ra = __REACT_DEVTOOLS_GLOBAL_HOOK__), !Ra.isDisabled && Ra.supportsFiber)
  )
    try {
      ((ds = Ra.inject(WC)), (Qt = Ra));
    } catch {}
  var Ra;
  Vc.createRoot = function (t, e) {
    if (!xv(t)) throw Error(x(299));
    var o = !1,
      i = "",
      n = eb,
      l = tb,
      a = ob;
    return (
      e != null &&
        (e.unstable_strictMode === !0 && (o = !0),
        e.identifierPrefix !== void 0 && (i = e.identifierPrefix),
        e.onUncaughtError !== void 0 && (n = e.onUncaughtError),
        e.onCaughtError !== void 0 && (l = e.onCaughtError),
        e.onRecoverableError !== void 0 && (a = e.onRecoverableError)),
      (e = py(t, 1, !1, null, null, o, i, null, n, l, a, _y)),
      (t[Yl] = e.current),
      vf(t),
      new wf(e)
    );
  };
  Vc.hydrateRoot = function (t, e, o) {
    if (!xv(t)) throw Error(x(299));
    var i = !1,
      n = "",
      l = eb,
      a = tb,
      s = ob,
      r = null;
    return (
      o != null &&
        (o.unstable_strictMode === !0 && (i = !0),
        o.identifierPrefix !== void 0 && (n = o.identifierPrefix),
        o.onUncaughtError !== void 0 && (l = o.onUncaughtError),
        o.onCaughtError !== void 0 && (a = o.onCaughtError),
        o.onRecoverableError !== void 0 && (s = o.onRecoverableError),
        o.formState !== void 0 && (r = o.formState)),
      (e = py(t, 1, !0, e, o ?? null, i, n, r, l, a, s, _y)),
      (e.context = my(null)),
      (o = e.current),
      (i = Kt()),
      (i = Ah(i)),
      (n = Hi(i)),
      (n.callback = null),
      Ui(o, n, i),
      (o = i),
      (e.current.lanes = o),
      fs(e, o),
      Fo(e),
      (t[Yl] = e.current),
      vf(t),
      new zc(e)
    );
  };
  Vc.version = "19.3.1";
});
var Ey = Vo((eT, Cy) => {
  "use strict";
  function Sy() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Sy);
      } catch (t) {
        console.error(t);
      }
  }
  (Sy(), (Cy.exports = xy()));
});
var ix = Vo((hu) => {
  "use strict";
  var Rw = Symbol.for("react.transitional.element"),
    zw = Symbol.for("react.fragment");
  function ox(t, e, o) {
    var i = null;
    if (
      (o !== void 0 && (i = "" + o),
      e.key !== void 0 && (i = "" + e.key),
      "key" in e)
    ) {
      o = {};
      for (var n in e) n !== "key" && (o[n] = e[n]);
    } else o = e;
    return (
      (e = o.ref),
      { $$typeof: Rw, type: t, key: i, ref: e !== void 0 ? e : null, props: o }
    );
  }
  hu.Fragment = zw;
  hu.jsx = ox;
  hu.jsxs = ox;
});
var We = Vo((C8, nx) => {
  "use strict";
  nx.exports = ix();
});
var gx = M(I()),
  bx = M(Ey());
var Ue = M(I());
var et = M(I());
var Ky = M(I(), 1);
var eE = new Set(["children", "localName", "ref", "style", "className"]),
  wy = new WeakMap(),
  Ty = (t, e, o, i, n) => {
    let l = n?.[e];
    l === void 0
      ? ((t[e] = o),
        o == null && e in HTMLElement.prototype && t.removeAttribute(e))
      : o !== i &&
        ((a, s, r) => {
          let c = wy.get(a);
          c === void 0 && wy.set(a, (c = new Map()));
          let m = c.get(s);
          r !== void 0
            ? m === void 0
              ? (c.set(s, (m = { handleEvent: r })), a.addEventListener(s, m))
              : (m.handleEvent = r)
            : m !== void 0 && (c.delete(s), a.removeEventListener(s, m));
        })(t, l, o);
  },
  T = ({
    react: t,
    tagName: e,
    elementClass: o,
    events: i,
    displayName: n,
  }) => {
    let l = new Set(Object.keys(i ?? {})),
      a = t.forwardRef((s, r) => {
        let c = t.useRef(new Map()),
          m = t.useRef(null),
          v = {},
          h = {};
        for (let [d, _] of Object.entries(s))
          eE.has(d)
            ? (v[d === "className" ? "class" : d] = _)
            : l.has(d) || d in o.prototype
              ? (h[d] = _)
              : (v[d] = _);
        return (
          t.useLayoutEffect(() => {
            if (m.current === null) return;
            let d = new Map();
            for (let _ in h)
              (Ty(m.current, _, s[_], c.current.get(_), i),
                c.current.delete(_),
                d.set(_, s[_]));
            for (let [_, S] of c.current) Ty(m.current, _, void 0, S, i);
            c.current = d;
          }),
          t.useLayoutEffect(() => {
            m.current?.removeAttribute("defer-hydration");
          }, []),
          (v.suppressHydrationWarning = !0),
          t.createElement(e, {
            ...v,
            ref: t.useCallback(
              (d) => {
                ((m.current = d),
                  typeof r == "function"
                    ? r(d)
                    : r !== null && (r.current = d));
              },
              [r],
            ),
          })
        );
      });
    return ((a.displayName = n ?? o.name), a);
  };
var Nc = globalThis,
  Dc =
    Nc.ShadowRoot &&
    (Nc.ShadyCSS === void 0 || Nc.ShadyCSS.nativeShadow) &&
    "adoptedStyleSheets" in Document.prototype &&
    "replace" in CSSStyleSheet.prototype,
  Tf = Symbol(),
  Oy = new WeakMap(),
  Ss = class {
    constructor(e, o, i) {
      if (((this._$cssResult$ = !0), i !== Tf))
        throw Error(
          "CSSResult is not constructable. Use `unsafeCSS` or `css` instead.",
        );
      ((this.cssText = e), (this.t = o));
    }
    get styleSheet() {
      let e = this.o,
        o = this.t;
      if (Dc && e === void 0) {
        let i = o !== void 0 && o.length === 1;
        (i && (e = Oy.get(o)),
          e === void 0 &&
            ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText),
            i && Oy.set(o, e)));
      }
      return e;
    }
    toString() {
      return this.cssText;
    }
  },
  Ji = (t) => new Ss(typeof t == "string" ? t : t + "", void 0, Tf),
  O = (t, ...e) => {
    let o =
      t.length === 1
        ? t[0]
        : e.reduce(
            (i, n, l) =>
              i +
              ((a) => {
                if (a._$cssResult$ === !0) return a.cssText;
                if (typeof a == "number") return a;
                throw Error(
                  "Value passed to 'css' function must be a 'css' function result: " +
                    a +
                    ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.",
                );
              })(n) +
              t[l + 1],
            t[0],
          );
    return new Ss(o, t, Tf);
  },
  Ay = (t, e) => {
    if (Dc)
      t.adoptedStyleSheets = e.map((o) =>
        o instanceof CSSStyleSheet ? o : o.styleSheet,
      );
    else
      for (let o of e) {
        let i = document.createElement("style"),
          n = Nc.litNonce;
        (n !== void 0 && i.setAttribute("nonce", n),
          (i.textContent = o.cssText),
          t.appendChild(i));
      }
  },
  Of = Dc
    ? (t) => t
    : (t) =>
        t instanceof CSSStyleSheet
          ? ((e) => {
              let o = "";
              for (let i of e.cssRules) o += i.cssText;
              return Ji(o);
            })(t)
          : t;
var {
    is: tE,
    defineProperty: oE,
    getOwnPropertyDescriptor: iE,
    getOwnPropertyNames: nE,
    getOwnPropertySymbols: lE,
    getPrototypeOf: aE,
  } = Object,
  Mc = globalThis,
  Ry = Mc.trustedTypes,
  sE = Ry ? Ry.emptyScript : "",
  rE = Mc.reactiveElementPolyfillSupport,
  Cs = (t, e) => t,
  Es = {
    toAttribute(t, e) {
      switch (e) {
        case Boolean:
          t = t ? sE : null;
          break;
        case Object:
        case Array:
          t = t == null ? t : JSON.stringify(t);
      }
      return t;
    },
    fromAttribute(t, e) {
      let o = t;
      switch (e) {
        case Boolean:
          o = t !== null;
          break;
        case Number:
          o = t === null ? null : Number(t);
          break;
        case Object:
        case Array:
          try {
            o = JSON.parse(t);
          } catch {
            o = null;
          }
      }
      return o;
    },
  },
  Bc = (t, e) => !tE(t, e),
  zy = {
    attribute: !0,
    type: String,
    converter: Es,
    reflect: !1,
    useDefault: !1,
    hasChanged: Bc,
  };
((Symbol.metadata ??= Symbol("metadata")),
  (Mc.litPropertyMetadata ??= new WeakMap()));
var fi = class extends HTMLElement {
  static addInitializer(e) {
    (this._$Ei(), (this.l ??= []).push(e));
  }
  static get observedAttributes() {
    return (this.finalize(), this._$Eh && [...this._$Eh.keys()]);
  }
  static createProperty(e, o = zy) {
    if (
      (o.state && (o.attribute = !1),
      this._$Ei(),
      this.prototype.hasOwnProperty(e) && ((o = Object.create(o)).wrapped = !0),
      this.elementProperties.set(e, o),
      !o.noAccessor)
    ) {
      let i = Symbol(),
        n = this.getPropertyDescriptor(e, i, o);
      n !== void 0 && oE(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, o, i) {
    let { get: n, set: l } = iE(this.prototype, e) ?? {
      get() {
        return this[o];
      },
      set(a) {
        this[o] = a;
      },
    };
    return {
      get: n,
      set(a) {
        let s = n?.call(this);
        (l?.call(this, a), this.requestUpdate(e, s, i));
      },
      configurable: !0,
      enumerable: !0,
    };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? zy;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Cs("elementProperties"))) return;
    let e = aE(this);
    (e.finalize(),
      e.l !== void 0 && (this.l = [...e.l]),
      (this.elementProperties = new Map(e.elementProperties)));
  }
  static finalize() {
    if (this.hasOwnProperty(Cs("finalized"))) return;
    if (
      ((this.finalized = !0),
      this._$Ei(),
      this.hasOwnProperty(Cs("properties")))
    ) {
      let o = this.properties,
        i = [...nE(o), ...lE(o)];
      for (let n of i) this.createProperty(n, o[n]);
    }
    let e = this[Symbol.metadata];
    if (e !== null) {
      let o = litPropertyMetadata.get(e);
      if (o !== void 0) for (let [i, n] of o) this.elementProperties.set(i, n);
    }
    this._$Eh = new Map();
    for (let [o, i] of this.elementProperties) {
      let n = this._$Eu(o, i);
      n !== void 0 && this._$Eh.set(n, o);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    let o = [];
    if (Array.isArray(e)) {
      let i = new Set(e.flat(1 / 0).reverse());
      for (let n of i) o.unshift(Of(n));
    } else e !== void 0 && o.push(Of(e));
    return o;
  }
  static _$Eu(e, o) {
    let i = o.attribute;
    return i === !1
      ? void 0
      : typeof i == "string"
        ? i
        : typeof e == "string"
          ? e.toLowerCase()
          : void 0;
  }
  constructor() {
    (super(),
      (this._$Ep = void 0),
      (this.isUpdatePending = !1),
      (this.hasUpdated = !1),
      (this._$Em = null),
      this._$Ev());
  }
  _$Ev() {
    ((this._$ES = new Promise((e) => (this.enableUpdating = e))),
      (this._$AL = new Map()),
      this._$E_(),
      this.requestUpdate(),
      this.constructor.l?.forEach((e) => e(this)));
  }
  addController(e) {
    ((this._$EO ??= new Set()).add(e),
      this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.());
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    let e = new Map(),
      o = this.constructor.elementProperties;
    for (let i of o.keys())
      this.hasOwnProperty(i) && (e.set(i, this[i]), delete this[i]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    let e =
      this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return (Ay(e, this.constructor.elementStyles), e);
  }
  connectedCallback() {
    ((this.renderRoot ??= this.createRenderRoot()),
      this.enableUpdating(!0),
      this._$EO?.forEach((e) => e.hostConnected?.()));
  }
  enableUpdating(e) {}
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, o, i) {
    this._$AK(e, i);
  }
  _$ET(e, o) {
    let i = this.constructor.elementProperties.get(e),
      n = this.constructor._$Eu(e, i);
    if (n !== void 0 && i.reflect === !0) {
      let l = (
        i.converter?.toAttribute !== void 0 ? i.converter : Es
      ).toAttribute(o, i.type);
      ((this._$Em = e),
        l == null ? this.removeAttribute(n) : this.setAttribute(n, l),
        (this._$Em = null));
    }
  }
  _$AK(e, o) {
    let i = this.constructor,
      n = i._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      let l = i.getPropertyOptions(n),
        a =
          typeof l.converter == "function"
            ? { fromAttribute: l.converter }
            : l.converter?.fromAttribute !== void 0
              ? l.converter
              : Es;
      this._$Em = n;
      let s = a.fromAttribute(o, l.type);
      ((this[n] = s ?? this._$Ej?.get(n) ?? s), (this._$Em = null));
    }
  }
  requestUpdate(e, o, i, n = !1, l) {
    if (e !== void 0) {
      let a = this.constructor;
      if (
        (n === !1 && (l = this[e]),
        (i ??= a.getPropertyOptions(e)),
        !(
          (i.hasChanged ?? Bc)(l, o) ||
          (i.useDefault &&
            i.reflect &&
            l === this._$Ej?.get(e) &&
            !this.hasAttribute(a._$Eu(e, i)))
        ))
      )
        return;
      this.C(e, o, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, o, { useDefault: i, reflect: n, wrapped: l }, a) {
    (i &&
      !(this._$Ej ??= new Map()).has(e) &&
      (this._$Ej.set(e, a ?? o ?? this[e]), l !== !0 || a !== void 0)) ||
      (this._$AL.has(e) ||
        (this.hasUpdated || i || (o = void 0), this._$AL.set(e, o)),
      n === !0 && this._$Em !== e && (this._$Eq ??= new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (o) {
      Promise.reject(o);
    }
    let e = this.scheduleUpdate();
    return (e != null && (await e), !this.isUpdatePending);
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (((this.renderRoot ??= this.createRenderRoot()), this._$Ep)) {
        for (let [n, l] of this._$Ep) this[n] = l;
        this._$Ep = void 0;
      }
      let i = this.constructor.elementProperties;
      if (i.size > 0)
        for (let [n, l] of i) {
          let { wrapped: a } = l,
            s = this[n];
          a !== !0 ||
            this._$AL.has(n) ||
            s === void 0 ||
            this.C(n, void 0, l, s);
        }
    }
    let e = !1,
      o = this._$AL;
    try {
      ((e = this.shouldUpdate(o)),
        e
          ? (this.willUpdate(o),
            this._$EO?.forEach((i) => i.hostUpdate?.()),
            this.update(o))
          : this._$EM());
    } catch (i) {
      throw ((e = !1), this._$EM(), i);
    }
    e && this._$AE(o);
  }
  willUpdate(e) {}
  _$AE(e) {
    (this._$EO?.forEach((o) => o.hostUpdated?.()),
      this.hasUpdated || ((this.hasUpdated = !0), this.firstUpdated(e)),
      this.updated(e));
  }
  _$EM() {
    ((this._$AL = new Map()), (this.isUpdatePending = !1));
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    ((this._$Eq &&= this._$Eq.forEach((o) => this._$ET(o, this[o]))),
      this._$EM());
  }
  updated(e) {}
  firstUpdated(e) {}
};
((fi.elementStyles = []),
  (fi.shadowRootOptions = { mode: "open" }),
  (fi[Cs("elementProperties")] = new Map()),
  (fi[Cs("finalized")] = new Map()),
  rE?.({ ReactiveElement: fi }),
  (Mc.reactiveElementVersions ??= []).push("2.1.2"));
var Rf = globalThis,
  Vy = (t) => t,
  kc = Rf.trustedTypes,
  Ny = kc ? kc.createPolicy("lit-html", { createHTML: (t) => t }) : void 0,
  zf = "$lit$",
  pi = `lit$${Math.random().toFixed(9).slice(2)}$`,
  Vf = "?" + pi,
  cE = `<${Vf}>`,
  Ln = document,
  Ts = () => Ln.createComment(""),
  Os = (t) => t === null || (typeof t != "object" && typeof t != "function"),
  Nf = Array.isArray,
  Uy = (t) => Nf(t) || typeof t?.[Symbol.iterator] == "function",
  // Escape significant whitespace so formatting cannot change Lit’s attribute parser.
  Af = "[ \t\n\f\r]",
  ws = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,
  Dy = /-->/g,
  My = />/g,
  Hn = RegExp(
    `>|${Af}(?:([^\\s"'>=/]+)(${Af}*=${Af}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,
    "g",
  ),
  By = /'/g,
  ky = /"/g,
  Ly = /^(?:script|style|textarea|title)$/i,
  Df =
    (t) =>
    (e, ...o) => ({ _$litType$: t, strings: e, values: o }),
  y = Df(1),
  qy = Df(2),
  rT = Df(3),
  Ut = Symbol.for("lit-noChange"),
  k = Symbol.for("lit-nothing"),
  Hy = new WeakMap(),
  Un = Ln.createTreeWalker(Ln, 129);
function $y(t, e) {
  if (!Nf(t) || !t.hasOwnProperty("raw"))
    throw Error("invalid template strings array");
  return Ny !== void 0 ? Ny.createHTML(e) : e;
}
var Iy = (t, e) => {
    let o = t.length - 1,
      i = [],
      n,
      l = e === 2 ? "<svg>" : e === 3 ? "<math>" : "",
      a = ws;
    for (let s = 0; s < o; s++) {
      let r = t[s],
        c,
        m,
        v = -1,
        h = 0;
      for (; h < r.length && ((a.lastIndex = h), (m = a.exec(r)), m !== null);)
        ((h = a.lastIndex),
          a === ws
            ? m[1] === "!--"
              ? (a = Dy)
              : m[1] !== void 0
                ? (a = My)
                : m[2] !== void 0
                  ? (Ly.test(m[2]) && (n = RegExp("</" + m[2], "g")), (a = Hn))
                  : m[3] !== void 0 && (a = Hn)
            : a === Hn
              ? m[0] === ">"
                ? ((a = n ?? ws), (v = -1))
                : m[1] === void 0
                  ? (v = -2)
                  : ((v = a.lastIndex - m[2].length),
                    (c = m[1]),
                    (a = m[3] === void 0 ? Hn : m[3] === '"' ? ky : By))
              : a === ky || a === By
                ? (a = Hn)
                : a === Dy || a === My
                  ? (a = ws)
                  : ((a = Hn), (n = void 0)));
      let d = a === Hn && t[s + 1].startsWith("/>") ? " " : "";
      l +=
        a === ws
          ? r + cE
          : v >= 0
            ? (i.push(c), r.slice(0, v) + zf + r.slice(v) + pi + d)
            : r + pi + (v === -2 ? s : d);
    }
    return [
      $y(
        t,
        l + (t[o] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : ""),
      ),
      i,
    ];
  },
  As = class t {
    constructor({ strings: e, _$litType$: o }, i) {
      let n;
      this.parts = [];
      let l = 0,
        a = 0,
        s = e.length - 1,
        r = this.parts,
        [c, m] = Iy(e, o);
      if (
        ((this.el = t.createElement(c, i)),
        (Un.currentNode = this.el.content),
        o === 2 || o === 3)
      ) {
        let v = this.el.content.firstChild;
        v.replaceWith(...v.childNodes);
      }
      for (; (n = Un.nextNode()) !== null && r.length < s;) {
        if (n.nodeType === 1) {
          if (n.hasAttributes())
            for (let v of n.getAttributeNames())
              if (v.endsWith(zf)) {
                let h = m[a++],
                  d = n.getAttribute(v).split(pi),
                  _ = /([.?@])?(.*)/.exec(h);
                (r.push({
                  type: 1,
                  index: l,
                  name: _[2],
                  strings: d,
                  ctor:
                    _[1] === "."
                      ? Uc
                      : _[1] === "?"
                        ? Lc
                        : _[1] === "@"
                          ? qc
                          : $n,
                }),
                  n.removeAttribute(v));
              } else
                v.startsWith(pi) &&
                  (r.push({ type: 6, index: l }), n.removeAttribute(v));
          if (Ly.test(n.tagName)) {
            let v = n.textContent.split(pi),
              h = v.length - 1;
            if (h > 0) {
              n.textContent = kc ? kc.emptyScript : "";
              for (let d = 0; d < h; d++)
                (n.append(v[d], Ts()),
                  Un.nextNode(),
                  r.push({ type: 2, index: ++l }));
              n.append(v[h], Ts());
            }
          }
        } else if (n.nodeType === 8)
          if (n.data === Vf) r.push({ type: 2, index: l });
          else {
            let v = -1;
            for (; (v = n.data.indexOf(pi, v + 1)) !== -1;)
              (r.push({ type: 7, index: l }), (v += pi.length - 1));
          }
        l++;
      }
    }
    static createElement(e, o) {
      let i = Ln.createElement("template");
      return ((i.innerHTML = e), i);
    }
  };
function qn(t, e, o = t, i) {
  if (e === Ut) return e;
  let n = i !== void 0 ? o._$Co?.[i] : o._$Cl,
    l = Os(e) ? void 0 : e._$litDirective$;
  return (
    n?.constructor !== l &&
      (n?._$AO?.(!1),
      l === void 0 ? (n = void 0) : ((n = new l(t)), n._$AT(t, o, i)),
      i !== void 0 ? ((o._$Co ??= [])[i] = n) : (o._$Cl = n)),
    n !== void 0 && (e = qn(t, n._$AS(t, e.values), n, i)),
    e
  );
}
var Hc = class {
    constructor(e, o) {
      ((this._$AV = []),
        (this._$AN = void 0),
        (this._$AD = e),
        (this._$AM = o));
    }
    get parentNode() {
      return this._$AM.parentNode;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    u(e) {
      let {
          el: { content: o },
          parts: i,
        } = this._$AD,
        n = (e?.creationScope ?? Ln).importNode(o, !0);
      Un.currentNode = n;
      let l = Un.nextNode(),
        a = 0,
        s = 0,
        r = i[0];
      for (; r !== void 0;) {
        if (a === r.index) {
          let c;
          (r.type === 2
            ? (c = new Jl(l, l.nextSibling, this, e))
            : r.type === 1
              ? (c = new r.ctor(l, r.name, r.strings, this, e))
              : r.type === 6 && (c = new $c(l, this, e)),
            this._$AV.push(c),
            (r = i[++s]));
        }
        a !== r?.index && ((l = Un.nextNode()), a++);
      }
      return ((Un.currentNode = Ln), n);
    }
    p(e) {
      let o = 0;
      for (let i of this._$AV)
        (i !== void 0 &&
          (i.strings !== void 0
            ? (i._$AI(e, i, o), (o += i.strings.length - 2))
            : i._$AI(e[o])),
          o++);
    }
  },
  Jl = class t {
    get _$AU() {
      return this._$AM?._$AU ?? this._$Cv;
    }
    constructor(e, o, i, n) {
      ((this.type = 2),
        (this._$AH = k),
        (this._$AN = void 0),
        (this._$AA = e),
        (this._$AB = o),
        (this._$AM = i),
        (this.options = n),
        (this._$Cv = n?.isConnected ?? !0));
    }
    get parentNode() {
      let e = this._$AA.parentNode,
        o = this._$AM;
      return (o !== void 0 && e?.nodeType === 11 && (e = o.parentNode), e);
    }
    get startNode() {
      return this._$AA;
    }
    get endNode() {
      return this._$AB;
    }
    _$AI(e, o = this) {
      ((e = qn(this, e, o)),
        Os(e)
          ? e === k || e == null || e === ""
            ? (this._$AH !== k && this._$AR(), (this._$AH = k))
            : e !== this._$AH && e !== Ut && this._(e)
          : e._$litType$ !== void 0
            ? this.$(e)
            : e.nodeType !== void 0
              ? this.T(e)
              : Uy(e)
                ? this.k(e)
                : this._(e));
    }
    O(e) {
      return this._$AA.parentNode.insertBefore(e, this._$AB);
    }
    T(e) {
      this._$AH !== e && (this._$AR(), (this._$AH = this.O(e)));
    }
    _(e) {
      (this._$AH !== k && Os(this._$AH)
        ? (this._$AA.nextSibling.data = e)
        : this.T(Ln.createTextNode(e)),
        (this._$AH = e));
    }
    $(e) {
      let { values: o, _$litType$: i } = e,
        n =
          typeof i == "number"
            ? this._$AC(e)
            : (i.el === void 0 &&
                (i.el = As.createElement($y(i.h, i.h[0]), this.options)),
              i);
      if (this._$AH?._$AD === n) this._$AH.p(o);
      else {
        let l = new Hc(n, this),
          a = l.u(this.options);
        (l.p(o), this.T(a), (this._$AH = l));
      }
    }
    _$AC(e) {
      let o = Hy.get(e.strings);
      return (o === void 0 && Hy.set(e.strings, (o = new As(e))), o);
    }
    k(e) {
      Nf(this._$AH) || ((this._$AH = []), this._$AR());
      let o = this._$AH,
        i,
        n = 0;
      for (let l of e)
        (n === o.length
          ? o.push((i = new t(this.O(Ts()), this.O(Ts()), this, this.options)))
          : (i = o[n]),
          i._$AI(l),
          n++);
      n < o.length && (this._$AR(i && i._$AB.nextSibling, n), (o.length = n));
    }
    _$AR(e = this._$AA.nextSibling, o) {
      for (this._$AP?.(!1, !0, o); e !== this._$AB;) {
        let i = Vy(e).nextSibling;
        (Vy(e).remove(), (e = i));
      }
    }
    setConnected(e) {
      this._$AM === void 0 && ((this._$Cv = e), this._$AP?.(e));
    }
  },
  $n = class {
    get tagName() {
      return this.element.tagName;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    constructor(e, o, i, n, l) {
      ((this.type = 1),
        (this._$AH = k),
        (this._$AN = void 0),
        (this.element = e),
        (this.name = o),
        (this._$AM = n),
        (this.options = l),
        i.length > 2 || i[0] !== "" || i[1] !== ""
          ? ((this._$AH = Array(i.length - 1).fill(new String())),
            (this.strings = i))
          : (this._$AH = k));
    }
    _$AI(e, o = this, i, n) {
      let l = this.strings,
        a = !1;
      if (l === void 0)
        ((e = qn(this, e, o, 0)),
          (a = !Os(e) || (e !== this._$AH && e !== Ut)),
          a && (this._$AH = e));
      else {
        let s = e,
          r,
          c;
        for (e = l[0], r = 0; r < l.length - 1; r++)
          ((c = qn(this, s[i + r], o, r)),
            c === Ut && (c = this._$AH[r]),
            (a ||= !Os(c) || c !== this._$AH[r]),
            c === k ? (e = k) : e !== k && (e += (c ?? "") + l[r + 1]),
            (this._$AH[r] = c));
      }
      a && !n && this.j(e);
    }
    j(e) {
      e === k
        ? this.element.removeAttribute(this.name)
        : this.element.setAttribute(this.name, e ?? "");
    }
  },
  Uc = class extends $n {
    constructor() {
      (super(...arguments), (this.type = 3));
    }
    j(e) {
      this.element[this.name] = e === k ? void 0 : e;
    }
  },
  Lc = class extends $n {
    constructor() {
      (super(...arguments), (this.type = 4));
    }
    j(e) {
      this.element.toggleAttribute(this.name, !!e && e !== k);
    }
  },
  qc = class extends $n {
    constructor(e, o, i, n, l) {
      (super(e, o, i, n, l), (this.type = 5));
    }
    _$AI(e, o = this) {
      if ((e = qn(this, e, o, 0) ?? k) === Ut) return;
      let i = this._$AH,
        n =
          (e === k && i !== k) ||
          e.capture !== i.capture ||
          e.once !== i.once ||
          e.passive !== i.passive,
        l = e !== k && (i === k || n);
      (n && this.element.removeEventListener(this.name, this, i),
        l && this.element.addEventListener(this.name, this, e),
        (this._$AH = e));
    }
    handleEvent(e) {
      typeof this._$AH == "function"
        ? this._$AH.call(this.options?.host ?? this.element, e)
        : this._$AH.handleEvent(e);
    }
  },
  $c = class {
    constructor(e, o, i) {
      ((this.element = e),
        (this.type = 6),
        (this._$AN = void 0),
        (this._$AM = o),
        (this.options = i));
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    _$AI(e) {
      qn(this, e);
    }
  },
  jy = {
    M: zf,
    P: pi,
    A: Vf,
    C: 1,
    L: Iy,
    R: Hc,
    D: Uy,
    V: qn,
    I: Jl,
    H: $n,
    N: Lc,
    U: qc,
    B: Uc,
    F: $c,
  },
  uE = Rf.litHtmlPolyfillSupport;
(uE?.(As, Jl), (Rf.litHtmlVersions ??= []).push("3.3.2"));
var Ic = (t, e, o) => {
  let i = o?.renderBefore ?? e,
    n = i._$litPart$;
  if (n === void 0) {
    let l = o?.renderBefore ?? null;
    i._$litPart$ = n = new Jl(e.insertBefore(Ts(), l), l, void 0, o ?? {});
  }
  return (n._$AI(t), n);
};
var Mf = globalThis,
  Ge = class extends fi {
    constructor() {
      (super(...arguments),
        (this.renderOptions = { host: this }),
        (this._$Do = void 0));
    }
    createRenderRoot() {
      let e = super.createRenderRoot();
      return ((this.renderOptions.renderBefore ??= e.firstChild), e);
    }
    update(e) {
      let o = this.render();
      (this.hasUpdated || (this.renderOptions.isConnected = this.isConnected),
        super.update(e),
        (this._$Do = Ic(o, this.renderRoot, this.renderOptions)));
    }
    connectedCallback() {
      (super.connectedCallback(), this._$Do?.setConnected(!0));
    }
    disconnectedCallback() {
      (super.disconnectedCallback(), this._$Do?.setConnected(!1));
    }
    render() {
      return Ut;
    }
  };
((Ge._$litElement$ = !0),
  (Ge.finalized = !0),
  Mf.litElementHydrateSupport?.({ LitElement: Ge }));
var dE = Mf.litElementPolyfillSupport;
dE?.({ LitElement: Ge });
(Mf.litElementVersions ??= []).push("4.2.2");
var hE = {
    attribute: !0,
    type: String,
    converter: Es,
    reflect: !1,
    hasChanged: Bc,
  },
  fE = (t = hE, e, o) => {
    let { kind: i, metadata: n } = o,
      l = globalThis.litPropertyMetadata.get(n);
    if (
      (l === void 0 && globalThis.litPropertyMetadata.set(n, (l = new Map())),
      i === "setter" && ((t = Object.create(t)).wrapped = !0),
      l.set(o.name, t),
      i === "accessor")
    ) {
      let { name: a } = o;
      return {
        set(s) {
          let r = e.get.call(this);
          (e.set.call(this, s), this.requestUpdate(a, r, t, !0, s));
        },
        init(s) {
          return (s !== void 0 && this.C(a, void 0, t, s), s);
        },
      };
    }
    if (i === "setter") {
      let { name: a } = o;
      return function (s) {
        let r = this[a];
        (e.call(this, s), this.requestUpdate(a, r, t, !0, s));
      };
    }
    throw Error("Unsupported decorator location: " + i);
  };
function u(t) {
  return (e, o) =>
    typeof o == "object"
      ? fE(t, e, o)
      : ((i, n, l) => {
          let a = n.hasOwnProperty(l);
          return (
            n.constructor.createProperty(l, i),
            a ? Object.getOwnPropertyDescriptor(n, l) : void 0
          );
        })(t, e, o);
}
function U(t) {
  return u({ ...t, state: !0, attribute: !1 });
}
var Xo = (t, e, o) => (
  (o.configurable = !0),
  (o.enumerable = !0),
  Reflect.decorate && typeof e != "object" && Object.defineProperty(t, e, o),
  o
);
function fe(t, e) {
  return (o, i, n) => {
    let l = (a) => a.renderRoot?.querySelector(t) ?? null;
    if (e) {
      let { get: a, set: s } =
        typeof i == "object"
          ? o
          : (n ??
            (() => {
              let r = Symbol();
              return {
                get() {
                  return this[r];
                },
                set(c) {
                  this[r] = c;
                },
              };
            })());
      return Xo(o, i, {
        get() {
          let r = a.call(this);
          return (
            r === void 0 &&
              ((r = l(this)),
              (r !== null || this.hasUpdated) && s.call(this, r)),
            r
          );
        },
      });
    }
    return Xo(o, i, {
      get() {
        return l(this);
      },
    });
  };
}
var pE;
function Gy(t) {
  return (e, o) =>
    Xo(e, o, {
      get() {
        return (
          this.renderRoot ?? (pE ??= document.createDocumentFragment())
        ).querySelectorAll(t);
      },
    });
}
function Se(t) {
  return (e, o) => {
    let { slot: i, selector: n } = t ?? {},
      l = "slot" + (i ? `[name=${i}]` : ":not([name])");
    return Xo(e, o, {
      get() {
        let a = this.renderRoot?.querySelector(l),
          s = a?.assignedElements(t) ?? [];
        return n === void 0 ? s : s.filter((r) => r.matches(n));
      },
    });
  };
}
function Yy(t) {
  return (e, o) => {
    let { slot: i } = t ?? {},
      n = "slot" + (i ? `[name=${i}]` : ":not([name])");
    return Xo(e, o, {
      get() {
        return this.renderRoot?.querySelector(n)?.assignedNodes(t) ?? [];
      },
    });
  };
}
var jc = "2.5.1",
  Fy = "__vscodeElements_disableRegistryWarning__",
  Xy = (t, e) => {
    console.warn(
      e
        ? `[VSCode Elements] ${t}
%o`
        : `${t}
%o`,
      e,
    );
  },
  R = class extends Ge {
    get version() {
      return jc;
    }
    warn(e) {
      Xy(e, this);
    }
  },
  A = (t) => (e) => {
    if (!customElements.get(t)) {
      customElements.define(t, e);
      return;
    }
    if (Fy in window) return;
    let n = document.createElement(t)?.version,
      l = "";
    (n
      ? n !== jc
        ? ((l +=
            "is already registered by a different version of VSCode Elements. "),
          (l += `This version is "${jc}", while the other one is "${n}".`))
        : (l += `is already registered by the same version of VSCode Elements (${jc}).`)
      : (l +=
          "is already registered by an unknown custom element handler class."),
      Xy(`The custom element "${t}" ${l}
To suppress this warning, set window.${Fy} to true`));
  };
var z = O`
  :host([hidden]) {
    display: none;
  }

  :host([disabled]),
  :host(:disabled) {
    cursor: not-allowed;
    opacity: 0.4;
    pointer-events: none;
  }
`;
var Py = 1.2307692307692308;
function Wl() {
  return navigator.userAgent.indexOf("Linux") > -1
    ? 'system-ui, "Ubuntu", "Droid Sans", sans-serif'
    : navigator.userAgent.indexOf("Mac") > -1
      ? "-apple-system, BlinkMacSystemFont, sans-serif"
      : navigator.userAgent.indexOf("Windows") > -1
        ? '"Segoe WPC", "Segoe UI", sans-serif'
        : "sans-serif";
}
var mE = Ji(Wl()),
  vE = [
    z,
    O`
    :host {
      display: inline-block;
    }

    .root {
      background-color: var(--vscode-badge-background, #616161);
      border: 1px solid var(--vscode-contrastBorder, transparent);
      border-radius: 2px;
      box-sizing: border-box;
      color: var(--vscode-badge-foreground, #f8f8f8);
      display: block;
      font-family: var(--vscode-font-family, ${mE});
      font-size: 11px;
      font-weight: 400;
      line-height: 14px;
      min-width: 18px;
      padding: 2px 3px;
      text-align: center;
      white-space: nowrap;
    }

    :host([variant='counter']) .root {
      border-radius: 11px;
      line-height: 11px;
      min-height: 18px;
      min-width: 18px;
      padding: 3px 6px;
    }

    :host([variant='activity-bar-counter']) .root {
      background-color: var(--vscode-activityBarBadge-background, #0078d4);
      border-radius: 20px;
      color: var(--vscode-activityBarBadge-foreground, #ffffff);
      font-size: 9px;
      font-weight: 600;
      line-height: 16px;
      padding: 0 4px;
    }

    :host([variant='tab-header-counter']) .root {
      background-color: var(--vscode-activityBarBadge-background, #0078d4);
      border-radius: 10px;
      color: var(--vscode-activityBarBadge-foreground, #ffffff);
      line-height: 10px;
      min-height: 16px;
      min-width: 16px;
      padding: 3px 5px;
    }
  `,
  ],
  Qy = vE;
var Zy = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  ea = class extends R {
    constructor() {
      (super(...arguments), (this.variant = "default"));
    }
    render() {
      return y`<div class="root"><slot></slot></div>`;
    }
  };
ea.styles = Qy;
Zy([u({ reflect: !0 })], ea.prototype, "variant", void 0);
ea = Zy([A("vscode-badge")], ea);
var dO = T({
  tagName: "vscode-badge",
  elementClass: ea,
  react: Ky.default,
  displayName: "VscodeBadge",
});
var e0 = M(I(), 1);
var ta = {
    ATTRIBUTE: 1,
    CHILD: 2,
    PROPERTY: 3,
    BOOLEAN_ATTRIBUTE: 4,
    EVENT: 5,
    ELEMENT: 6,
  },
  oa =
    (t) =>
    (...e) => ({ _$litDirective$: t, values: e }),
  Wi = class {
    constructor(e) {}
    get _$AU() {
      return this._$AM._$AU;
    }
    _$AT(e, o, i) {
      ((this._$Ct = e), (this._$AM = o), (this._$Ci = i));
    }
    _$AS(e, o) {
      return this.update(e, o);
    }
    update(e, o) {
      return this.render(...o);
    }
  };
var $ = oa(
  class extends Wi {
    constructor(t) {
      if (
        (super(t),
        t.type !== ta.ATTRIBUTE || t.name !== "class" || t.strings?.length > 2)
      )
        throw Error(
          "`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.",
        );
    }
    render(t) {
      return (
        " " +
        Object.keys(t)
          .filter((e) => t[e])
          .join(" ") +
        " "
      );
    }
    update(t, [e]) {
      if (this.st === void 0) {
        ((this.st = new Set()),
          t.strings !== void 0 &&
            (this.nt = new Set(
              t.strings
                .join(" ")
                .split(/\s/)
                .filter((i) => i !== ""),
            )));
        for (let i in e) e[i] && !this.nt?.has(i) && this.st.add(i);
        return this.render(e);
      }
      let o = t.element.classList;
      for (let i of this.st) i in e || (o.remove(i), this.st.delete(i));
      for (let i in e) {
        let n = !!e[i];
        n === this.st.has(i) ||
          this.nt?.has(i) ||
          (n ? (o.add(i), this.st.add(i)) : (o.remove(i), this.st.delete(i)));
      }
      return Ut;
    }
  },
);
var X = (t) => t ?? k;
var Bf = class extends Wi {
    constructor(e) {
      if (
        (super(e),
        (this._prevProperties = {}),
        e.type !== ta.PROPERTY || e.name !== "style")
      )
        throw new Error(
          "The `stylePropertyMap` directive must be used in the `style` property",
        );
    }
    update(e, [o]) {
      return (
        Object.entries(o).forEach(([i, n]) => {
          this._prevProperties[i] !== n &&
            (i.startsWith("--")
              ? e.element.style.setProperty(i, n)
              : (e.element.style[i] = n),
            (this._prevProperties[i] = n));
        }),
        Ut
      );
    }
    render(e) {
      return Ut;
    }
  },
  ze = oa(Bf);
var gE = [
    z,
    O`
    :host {
      color: var(--vscode-icon-foreground, #cccccc);
      display: inline-block;
    }

    .codicon[class*='codicon-'] {
      display: block;
    }

    .icon,
    .button {
      background-color: transparent;
      display: block;
      padding: 0;
    }

    .button {
      border-color: transparent;
      border-style: solid;
      border-width: 1px;
      border-radius: 5px;
      color: currentColor;
      cursor: pointer;
      padding: 2px;
    }

    .button:hover {
      background-color: var(
        --vscode-toolbar-hoverBackground,
        rgba(90, 93, 94, 0.31)
      );
    }

    .button:active {
      background-color: var(
        --vscode-toolbar-activeBackground,
        rgba(99, 102, 103, 0.31)
      );
    }

    .button:focus {
      outline: none;
    }

    .button:focus-visible {
      border-color: var(--vscode-focusBorder, #0078d4);
    }

    @keyframes icon-spin {
      100% {
        transform: rotate(360deg);
      }
    }

    .spin {
      animation-name: icon-spin;
      animation-timing-function: linear;
      animation-iteration-count: infinite;
    }
  `,
  ],
  Jy = gE;
var In = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Rs,
  Lt = (Rs = class extends R {
    constructor() {
      (super(...arguments),
        (this.label = ""),
        (this.name = ""),
        (this.size = 16),
        (this.spin = !1),
        (this.spinDuration = 1.5),
        (this.actionIcon = !1),
        (this._onButtonClick = (e) => {
          this.dispatchEvent(
            new CustomEvent("vsc-click", { detail: { originalEvent: e } }),
          );
        }));
    }
    connectedCallback() {
      super.connectedCallback();
      let { href: e, nonce: o } = this._getStylesheetConfig();
      ((Rs.stylesheetHref = e), (Rs.nonce = o));
    }
    _getStylesheetConfig() {
      if (typeof document > "u") return { nonce: void 0, href: void 0 };
      let e = document.getElementById("vscode-codicon-stylesheet"),
        o = e?.getAttribute("href") || void 0,
        i = e?.nonce || void 0;
      if (!e) {
        let n =
          'To use the Icon component, the codicons.css file must be included in the page with the id "vscode-codicon-stylesheet"! ';
        ((n +=
          "See https://vscode-elements.github.io/components/icon/ for more details."),
          this.warn(n));
      }
      return { nonce: i, href: o };
    }
    render() {
      let { stylesheetHref: e, nonce: o } = Rs,
        i = y`<span
      class=${$({ codicon: !0, ["codicon-" + this.name]: !0, spin: this.spin })}
      .style=${ze({ animationDuration: String(this.spinDuration) + "s", fontSize: this.size + "px", height: this.size + "px", width: this.size + "px" })}
    ></span>`,
        n = this.actionIcon
          ? y` <button
          class="button"
          @click=${this._onButtonClick}
          aria-label=${this.label}
        >
          ${i}
        </button>`
          : y` <span class="icon" aria-hidden="true" role="presentation"
          >${i}</span
        >`;
      return y`
      <link
        rel="stylesheet"
        href=${X(e)}
        nonce=${X(o)}
      />
      ${n}
    `;
    }
  });
Lt.styles = Jy;
Lt.stylesheetHref = "";
Lt.nonce = "";
In([u()], Lt.prototype, "label", void 0);
In([u({ type: String })], Lt.prototype, "name", void 0);
In([u({ type: Number })], Lt.prototype, "size", void 0);
In([u({ type: Boolean, reflect: !0 })], Lt.prototype, "spin", void 0);
In(
  [u({ type: Number, attribute: "spin-duration" })],
  Lt.prototype,
  "spinDuration",
  void 0,
);
In(
  [u({ type: Boolean, reflect: !0, attribute: "action-icon" })],
  Lt.prototype,
  "actionIcon",
  void 0,
);
Lt = Rs = In([A("vscode-icon")], Lt);
var bE = Ji(Wl()),
  yE = [
    z,
    O`
    :host {
      cursor: pointer;
      display: inline-block;
      width: auto;
    }

    :host([block]) {
      display: block;
      width: 100%;
    }

    .base {
      align-items: center;
      background-color: var(--vscode-button-background, #0078d4);
      border-bottom-left-radius: var(--vsc-border-left-radius, 4px);
      border-bottom-right-radius: var(--vsc-border-right-radius, 4px);
      border-bottom-width: 1px;
      border-color: var(--vscode-button-border, transparent);
      border-left-width: var(--vsc-border-left-width, 1px);
      border-right-width: var(--vsc-border-right-width, 1px);
      border-style: solid;
      border-top-left-radius: var(--vsc-border-left-radius, 4px);
      border-top-right-radius: var(--vsc-border-right-radius, 4px);
      border-top-width: 1px;
      box-sizing: border-box;
      color: var(--vscode-button-foreground, #ffffff);
      display: flex;
      font-family: var(--vscode-font-family, ${bE});
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      height: 100%;
      justify-content: center;
      line-height: 22px;
      overflow: hidden;
      padding: 1px calc(13px + var(--vsc-base-additional-right-padding, 0px))
        1px 13px;
      position: relative;
      user-select: none;
      white-space: nowrap;
      width: 100%;
    }

    :host([block]) .base {
      min-height: 28px;
      text-align: center;
      width: 100%;
    }

    .base:after {
      background-color: var(
        --vscode-button-separator,
        rgba(255, 255, 255, 0.4)
      );
      content: var(--vsc-base-after-content);
      display: var(--vsc-divider-display, none);
      position: absolute;
      right: 0;
      top: 4px;
      bottom: 4px;
      width: 1px;
    }

    :host([secondary]) .base:after {
      background-color: var(--vscode-button-secondaryForeground, #cccccc);
      opacity: 0.4;
    }

    :host([secondary]) .base {
      color: var(--vscode-button-secondaryForeground, #cccccc);
      background-color: var(--vscode-button-secondaryBackground, #313131);
      border-color: var(
        --vscode-button-border,
        var(--vscode-button-secondaryBackground, rgba(255, 255, 255, 0.07))
      );
    }

    :host([disabled]) {
      cursor: default;
      opacity: 0.4;
      pointer-events: none;
    }

    :host(:hover) .base {
      background-color: var(--vscode-button-hoverBackground, #026ec1);
    }

    :host([disabled]:hover) .base {
      background-color: var(--vscode-button-background, #0078d4);
    }

    :host([secondary]:hover) .base {
      background-color: var(--vscode-button-secondaryHoverBackground, #3c3c3c);
    }

    :host([secondary][disabled]:hover) .base {
      background-color: var(--vscode-button-secondaryBackground, #313131);
    }

    :host(:focus),
    :host(:active) {
      outline: none;
    }

    :host(:focus) .base {
      background-color: var(--vscode-button-hoverBackground, #026ec1);
      outline: 1px solid var(--vscode-focusBorder, #0078d4);
      outline-offset: 2px;
    }

    :host([disabled]:focus) .base {
      background-color: var(--vscode-button-background, #0078d4);
      outline: 0;
    }

    :host([secondary]:focus) .base {
      background-color: var(--vscode-button-secondaryHoverBackground, #3c3c3c);
    }

    :host([secondary][disabled]:focus) .base {
      background-color: var(--vscode-button-secondaryBackground, #313131);
    }

    ::slotted(*) {
      display: inline-block;
      margin-left: 4px;
      margin-right: 4px;
    }

    ::slotted(*:first-child) {
      margin-left: 0;
    }

    ::slotted(*:last-child) {
      margin-right: 0;
    }

    ::slotted(vscode-icon) {
      color: inherit;
    }

    .content {
      display: flex;
      position: relative;
      width: 100%;
      height: 100%;
      padding: 1px 13px;
    }

    :host(:empty) .base,
    .base.icon-only {
      min-height: 24px;
      min-width: 26px;
      padding: 1px 4px;
    }

    slot {
      align-items: center;
      display: flex;
      height: 100%;
    }

    .has-content-before slot[name='content-before'] {
      margin-right: 4px;
    }

    .has-content-after slot[name='content-after'] {
      margin-left: 4px;
    }

    .icon,
    .icon-after {
      color: inherit;
      display: block;
    }

    :host(:not(:empty)) .icon {
      margin-right: 3px;
    }

    :host(:not(:empty)) .icon-after,
    :host([icon]) .icon-after {
      margin-left: 3px;
    }
  `,
  ],
  Wy = yE;
var Ye = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Ce = class extends R {
    get form() {
      return this._internals.form;
    }
    constructor() {
      (super(),
        (this.autofocus = !1),
        (this.tabIndex = 0),
        (this.secondary = !1),
        (this.block = !1),
        (this.role = "button"),
        (this.disabled = !1),
        (this.icon = ""),
        (this.iconSpin = !1),
        (this.iconAfter = ""),
        (this.iconAfterSpin = !1),
        (this.focused = !1),
        (this.name = void 0),
        (this.iconOnly = !1),
        (this.type = "button"),
        (this.value = ""),
        (this._prevTabindex = 0),
        (this._hasContentBefore = !1),
        (this._hasContentAfter = !1),
        (this._handleFocus = () => {
          this.focused = !0;
        }),
        (this._handleBlur = () => {
          this.focused = !1;
        }),
        this.addEventListener("keydown", this._handleKeyDown.bind(this)),
        this.addEventListener("click", this._handleClick.bind(this)),
        (this._internals = this.attachInternals()));
    }
    connectedCallback() {
      (super.connectedCallback(),
        this.autofocus &&
          (this.tabIndex < 0 && (this.tabIndex = 0),
          this.updateComplete.then(() => {
            (this.focus(), this.requestUpdate());
          })),
        this.addEventListener("focus", this._handleFocus),
        this.addEventListener("blur", this._handleBlur));
    }
    disconnectedCallback() {
      (super.disconnectedCallback(),
        this.removeEventListener("focus", this._handleFocus),
        this.removeEventListener("blur", this._handleBlur));
    }
    update(e) {
      (super.update(e),
        e.has("value") && this._internals.setFormValue(this.value),
        e.has("disabled") &&
          (this.disabled
            ? ((this._prevTabindex = this.tabIndex), (this.tabIndex = -1))
            : (this.tabIndex = this._prevTabindex)));
    }
    _executeAction() {
      (this.type === "submit" &&
        this._internals.form &&
        this._internals.form.requestSubmit(),
        this.type === "reset" &&
          this._internals.form &&
          this._internals.form.reset());
    }
    _handleKeyDown(e) {
      if (
        (e.key === "Enter" || e.key === " ") &&
        !this.hasAttribute("disabled")
      ) {
        let o = new MouseEvent("click", { bubbles: !0, cancelable: !0 });
        ((o.synthetic = !0), this.dispatchEvent(o), this._executeAction());
      }
    }
    _handleClick(e) {
      e.synthetic || this.hasAttribute("disabled") || this._executeAction();
    }
    _handleSlotChange(e) {
      let o = e.target;
      (o.name === "content-before" &&
        (this._hasContentBefore = o.assignedElements().length > 0),
        o.name === "content-after" &&
          (this._hasContentAfter = o.assignedElements().length > 0));
    }
    render() {
      let e = this.icon !== "",
        o = this.iconAfter !== "",
        i = {
          base: !0,
          "icon-only": this.iconOnly,
          "has-content-before": this._hasContentBefore,
          "has-content-after": this._hasContentAfter,
        },
        n = e
          ? y`<vscode-icon
          name=${this.icon}
          ?spin=${this.iconSpin}
          spin-duration=${X(this.iconSpinDuration)}
          class="icon"
        ></vscode-icon>`
          : k,
        l = o
          ? y`<vscode-icon
          name=${this.iconAfter}
          ?spin=${this.iconAfterSpin}
          spin-duration=${X(this.iconAfterSpinDuration)}
          class="icon-after"
        ></vscode-icon>`
          : k;
      return y`
      <div
        class=${$(i)}
        part="base"
        @slotchange=${this._handleSlotChange}
      >
        <slot name="content-before"></slot>
        ${n}
        <slot></slot>
        ${l}
        <slot name="content-after"></slot>
      </div>
    `;
    }
  };
Ce.styles = Wy;
Ce.formAssociated = !0;
Ye([u({ type: Boolean, reflect: !0 })], Ce.prototype, "autofocus", void 0);
Ye([u({ type: Number, reflect: !0 })], Ce.prototype, "tabIndex", void 0);
Ye([u({ type: Boolean, reflect: !0 })], Ce.prototype, "secondary", void 0);
Ye([u({ type: Boolean, reflect: !0 })], Ce.prototype, "block", void 0);
Ye([u({ reflect: !0 })], Ce.prototype, "role", void 0);
Ye([u({ type: Boolean, reflect: !0 })], Ce.prototype, "disabled", void 0);
Ye([u()], Ce.prototype, "icon", void 0);
Ye(
  [u({ type: Boolean, reflect: !0, attribute: "icon-spin" })],
  Ce.prototype,
  "iconSpin",
  void 0,
);
Ye(
  [u({ type: Number, reflect: !0, attribute: "icon-spin-duration" })],
  Ce.prototype,
  "iconSpinDuration",
  void 0,
);
Ye([u({ attribute: "icon-after" })], Ce.prototype, "iconAfter", void 0);
Ye(
  [u({ type: Boolean, reflect: !0, attribute: "icon-after-spin" })],
  Ce.prototype,
  "iconAfterSpin",
  void 0,
);
Ye(
  [u({ type: Number, reflect: !0, attribute: "icon-after-spin-duration" })],
  Ce.prototype,
  "iconAfterSpinDuration",
  void 0,
);
Ye([u({ type: Boolean, reflect: !0 })], Ce.prototype, "focused", void 0);
Ye([u({ type: String, reflect: !0 })], Ce.prototype, "name", void 0);
Ye(
  [u({ type: Boolean, reflect: !0, attribute: "icon-only" })],
  Ce.prototype,
  "iconOnly",
  void 0,
);
Ye([u({ reflect: !0 })], Ce.prototype, "type", void 0);
Ye([u()], Ce.prototype, "value", void 0);
Ye([U()], Ce.prototype, "_hasContentBefore", void 0);
Ye([U()], Ce.prototype, "_hasContentAfter", void 0);
Ce = Ye([A("vscode-button")], Ce);
var _E = T({
    tagName: "vscode-button",
    elementClass: Ce,
    react: e0.default,
    displayName: "VscodeButton",
  }),
  qt = _E;
var o0 = M(I(), 1);
var xE = [
    z,
    O`
    :host {
      display: inline-block;
    }

    .root {
      align-items: stretch;
      display: flex;
      width: 100%;
    }

    ::slotted(vscode-button:not(:first-child)) {
      --vsc-border-left-width: 0;
      --vsc-border-left-radius: 0;
      --vsc-border-left-width: 0;
    }

    ::slotted(vscode-button:not(:last-child)) {
      --vsc-divider-display: block;
      --vsc-base-additional-right-padding: 1px;
      --vsc-base-after-content: '';
      --vsc-border-right-width: 0;
      --vsc-border-right-radius: 0;
      --vsc-border-right-width: 0;
    }

    ::slotted(vscode-button:focus) {
      z-index: 1;
    }

    ::slotted(vscode-button:not(:empty)) {
      width: 100%;
    }
  `,
  ],
  t0 = xE;
var SE = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  zs = class extends R {
    render() {
      return y`<div class="root"><slot></slot></div>`;
    }
  };
zs.styles = t0;
zs = SE([A("vscode-button-group")], zs);
var m3 = T({
  tagName: "vscode-button-group",
  elementClass: zs,
  react: o0.default,
  displayName: "VscodeButtonGroup",
});
var n0 = M(I(), 1);
var CE = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  jn = class extends R {
    constructor() {
      (super(),
        (this.focused = !1),
        (this._prevTabindex = 0),
        (this._handleFocus = () => {
          this.focused = !0;
        }),
        (this._handleBlur = () => {
          this.focused = !1;
        }));
    }
    connectedCallback() {
      (super.connectedCallback(),
        this.addEventListener("focus", this._handleFocus),
        this.addEventListener("blur", this._handleBlur));
    }
    disconnectedCallback() {
      (super.disconnectedCallback(),
        this.removeEventListener("focus", this._handleFocus),
        this.removeEventListener("blur", this._handleBlur));
    }
    attributeChangedCallback(e, o, i) {
      (super.attributeChangedCallback(e, o, i),
        e === "disabled" && this.hasAttribute("disabled")
          ? ((this._prevTabindex = this.tabIndex), (this.tabIndex = -1))
          : e === "disabled" &&
            !this.hasAttribute("disabled") &&
            (this.tabIndex = this._prevTabindex));
    }
  };
CE([u({ type: Boolean, reflect: !0 })], jn.prototype, "focused", void 0);
var EE = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Gc = (t) => {
    class e extends t {
      constructor() {
        (super(...arguments), (this._label = ""), (this._slottedText = ""));
      }
      set label(i) {
        ((this._label = i),
          this._slottedText === "" && this.setAttribute("aria-label", i));
      }
      get label() {
        return this._label;
      }
      _handleSlotChange() {
        ((this._slottedText = this.textContent ? this.textContent.trim() : ""),
          this._slottedText !== "" &&
            this.setAttribute("aria-label", this._slottedText));
      }
      _renderLabelAttribute() {
        return this._slottedText === ""
          ? y`<span class="label-attr">${this._label}</span>`
          : y`${k}`;
      }
    }
    return (EE([u()], e.prototype, "label", null), e);
  };
var Yc = [
  O`
    :host {
      display: inline-block;
    }

    :host(:focus) {
      outline: none;
    }

    :host([disabled]) {
      opacity: 0.4;
    }

    .wrapper {
      color: var(--vscode-foreground, #cccccc);
      cursor: pointer;
      display: block;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      line-height: 18px;
      margin-bottom: 4px;
      margin-top: 4px;
      min-height: 18px;
      position: relative;
      user-select: none;
    }

    :host([disabled]) .wrapper {
      cursor: default;
    }

    input {
      clip: rect(1px, 1px, 1px, 1px);
      height: 1px;
      left: 9px;
      margin: 0;
      overflow: hidden;
      position: absolute;
      top: 17px;
      white-space: nowrap;
      width: 1px;
    }

    .icon {
      align-items: center;
      background-color: var(--vscode-settings-checkboxBackground, #313131);
      background-size: 16px;
      border: 1px solid var(--vscode-settings-checkboxBorder, #3c3c3c);
      box-sizing: border-box;
      color: var(--vscode-settings-checkboxForeground, #cccccc);
      display: flex;
      height: 18px;
      justify-content: center;
      left: 0;
      margin-left: 0;
      margin-right: 9px;
      padding: 0;
      pointer-events: none;
      position: absolute;
      top: 0;
      width: 18px;
    }

    .icon.before-empty-label {
      margin-right: 0;
    }

    .label {
      cursor: pointer;
      display: block;
      min-height: 18px;
      min-width: 18px;
    }

    .label-inner {
      display: block;
      opacity: 0.9;
      padding-left: 27px;
    }

    .label-inner.empty {
      padding-left: 0;
    }

    :host([disabled]) .label {
      cursor: default;
    }
  `,
];
var wE = [
    z,
    Yc,
    O`
    :host(:invalid) .icon,
    :host([invalid]) .icon {
      background-color: var(--vscode-inputValidation-errorBackground, #5a1d1d);
      border-color: var(--vscode-inputValidation-errorBorder, #be1100);
    }

    .icon {
      border-radius: 3px;
    }

    .indeterminate-icon {
      background-color: currentColor;
      position: absolute;
      height: 1px;
      width: 12px;
    }

    :host(:focus):host(:not([disabled])) .icon {
      outline: 1px solid var(--vscode-focusBorder, #0078d4);
      outline-offset: -1px;
    }

    /* Toggle appearance */
    :host([toggle]) .icon {
      /* Track */
      width: 36px;
      height: 20px;
      border-radius: 999px;
      background-color: var(--vscode-button-secondaryBackground, #313131);
      border-color: var(--vscode-button-border, transparent);
      justify-content: flex-start;
      position: absolute;
    }

    :host(:focus):host([toggle]):host(:not([disabled])) .icon {
      outline-offset: 2px;
    }

    /* Reserve space for the wider toggle track so text doesn't overlap */
    :host([toggle]) .label-inner {
      padding-left: 45px; /* 36px track + 9px spacing */
    }

    :host([toggle]) .label {
      min-height: 20px;
    }

    :host([toggle]) .wrapper {
      min-height: 20px;
      line-height: 20px;
    }

    :host([toggle]) .thumb {
      /* Thumb */
      box-sizing: border-box;
      display: block;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background-color: var(--vscode-button-secondaryForeground, #cccccc);
      margin-left: 1px;
      transition: transform 120ms ease-in-out;
    }

    :host([toggle][checked]) .icon {
      background-color: var(--vscode-button-background, #04395e);
      border-color: var(--vscode-button-border, transparent);
    }

    :host([toggle][checked]) .thumb {
      transform: translateX(16px);
      background-color: var(--vscode-button-foreground, #ffffff);
    }

    :host([toggle]):host(:invalid) .icon {
      background-color: var(--vscode-inputValidation-errorBackground, #5a1d1d);
      border-color: var(--vscode-inputValidation-errorBorder, #be1100);
    }

    :host([toggle]):host(:invalid) .thumb {
      background-color: var(--vscode-inputValidation-errorBorder, #be1100);
    }

    :host([toggle]) .check-icon,
    :host([toggle]) .indeterminate-icon {
      display: none;
    }

    :host([toggle]:focus):host(:not([disabled])) .icon {
      outline: 1px solid var(--vscode-focusBorder, #0078d4);
      outline-offset: -1px;
    }
  `,
  ],
  i0 = wE;
var eo = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Ke = class extends Gc(jn) {
    set checked(e) {
      ((this._checked = e), this._manageRequired(), this.requestUpdate());
    }
    get checked() {
      return this._checked;
    }
    set required(e) {
      ((this._required = e), this._manageRequired(), this.requestUpdate());
    }
    get required() {
      return this._required;
    }
    get form() {
      return this._internals.form;
    }
    get validity() {
      return this._internals.validity;
    }
    get validationMessage() {
      return this._internals.validationMessage;
    }
    get willValidate() {
      return this._internals.willValidate;
    }
    checkValidity() {
      return this._internals.checkValidity();
    }
    reportValidity() {
      return this._internals.reportValidity();
    }
    constructor() {
      (super(),
        (this.autofocus = !1),
        (this._checked = !1),
        (this.defaultChecked = !1),
        (this.invalid = !1),
        (this.name = void 0),
        (this.toggle = !1),
        (this.value = ""),
        (this.disabled = !1),
        (this.indeterminate = !1),
        (this._required = !1),
        (this.type = "checkbox"),
        (this._handleClick = (e) => {
          (e.preventDefault(), !this.disabled && this._toggleState());
        }),
        (this._handleKeyDown = (e) => {
          !this.disabled &&
            (e.key === "Enter" || e.key === " ") &&
            (e.preventDefault(),
            e.key === " " && this._toggleState(),
            e.key === "Enter" && this._internals.form?.requestSubmit());
        }),
        (this._internals = this.attachInternals()));
    }
    connectedCallback() {
      (super.connectedCallback(),
        this.addEventListener("keydown", this._handleKeyDown),
        this.updateComplete.then(() => {
          (this._manageRequired(), this._setActualFormValue());
        }));
    }
    disconnectedCallback() {
      this.removeEventListener("keydown", this._handleKeyDown);
    }
    formResetCallback() {
      this.checked = this.defaultChecked;
    }
    formStateRestoreCallback(e, o) {
      e && (this.checked = !0);
    }
    _setActualFormValue() {
      let e = "";
      (this.checked ? (e = this.value ? this.value : "on") : (e = null),
        this._internals.setFormValue(e));
    }
    _toggleState() {
      ((this.checked = !this.checked),
        (this.indeterminate = !1),
        this._setActualFormValue(),
        this._manageRequired(),
        this.dispatchEvent(new Event("change", { bubbles: !0 })));
    }
    _manageRequired() {
      !this.checked && this.required
        ? this._internals.setValidity(
            { valueMissing: !0 },
            "Please check this box if you want to proceed.",
            this._inputEl ?? void 0,
          )
        : this._internals.setValidity({});
    }
    render() {
      let e = $({
          icon: !0,
          checked: this.checked,
          indeterminate: this.indeterminate,
        }),
        o = $({ "label-inner": !0 }),
        i = y`<svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      class="check-icon"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M14.431 3.323l-8.47 10-.79-.036-3.35-4.77.818-.574 2.978 4.24 8.051-9.506.764.646z"
      />
    </svg>`,
        n = this.checked && !this.indeterminate ? i : k,
        l = this.indeterminate
          ? y`<span class="indeterminate-icon"></span>`
          : k,
        a = this.toggle ? y`<span class="thumb"></span>` : y`${l}${n}`;
      return y`
      <div class="wrapper">
        <input
          ?autofocus=${this.autofocus}
          id="input"
          class="checkbox"
          type="checkbox"
          ?checked=${this.checked}
          role=${X(this.toggle ? "switch" : void 0)}
          aria-checked=${X(this.toggle ? (this.checked ? "true" : "false") : void 0)}
          value=${this.value}
        />
        <div class=${e}>${a}</div>
        <label for="input" class="label" @click=${this._handleClick}>
          <span class=${o}>
            ${this._renderLabelAttribute()}
            <slot @slotchange=${this._handleSlotChange}></slot>
          </span>
        </label>
      </div>
    `;
    }
  };
Ke.styles = i0;
Ke.formAssociated = !0;
Ke.shadowRootOptions = { ...Ge.shadowRootOptions, delegatesFocus: !0 };
eo([u({ type: Boolean, reflect: !0 })], Ke.prototype, "autofocus", void 0);
eo([u({ type: Boolean, reflect: !0 })], Ke.prototype, "checked", null);
eo(
  [u({ type: Boolean, reflect: !0, attribute: "default-checked" })],
  Ke.prototype,
  "defaultChecked",
  void 0,
);
eo([u({ type: Boolean, reflect: !0 })], Ke.prototype, "invalid", void 0);
eo([u({ reflect: !0 })], Ke.prototype, "name", void 0);
eo([u({ type: Boolean, reflect: !0 })], Ke.prototype, "toggle", void 0);
eo([u()], Ke.prototype, "value", void 0);
eo([u({ type: Boolean, reflect: !0 })], Ke.prototype, "disabled", void 0);
eo([u({ type: Boolean, reflect: !0 })], Ke.prototype, "indeterminate", void 0);
eo([u({ type: Boolean, reflect: !0 })], Ke.prototype, "required", null);
eo([u()], Ke.prototype, "type", void 0);
eo([fe("#input")], Ke.prototype, "_inputEl", void 0);
Ke = eo([A("vscode-checkbox")], Ke);
var TE = T({
    tagName: "vscode-checkbox",
    elementClass: Ke,
    react: n0.default,
    displayName: "VscodeCheckbox",
    events: { onChange: "change" },
  }),
  Vs = TE;
var a0 = M(I(), 1);
var OE = [
    z,
    O`
    :host {
      display: block;
    }

    .wrapper {
      display: flex;
      flex-wrap: wrap;
    }

    :host([variant='vertical']) .wrapper {
      display: block;
    }

    ::slotted(vscode-checkbox) {
      margin-right: 20px;
    }

    ::slotted(vscode-checkbox:last-child) {
      margin-right: 0;
    }

    :host([variant='vertical']) ::slotted(vscode-checkbox) {
      display: block;
      margin-bottom: 15px;
    }

    :host([variant='vertical']) ::slotted(vscode-checkbox:last-child) {
      margin-bottom: 0;
    }
  `,
  ],
  l0 = OE;
var kf = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Gn = class extends R {
    constructor() {
      (super(...arguments),
        (this.role = "group"),
        (this.variant = "horizontal"));
    }
    render() {
      return y`
      <div class="wrapper">
        <slot></slot>
      </div>
    `;
    }
  };
Gn.styles = l0;
kf([u({ reflect: !0 })], Gn.prototype, "role", void 0);
kf([u({ reflect: !0 })], Gn.prototype, "variant", void 0);
Gn = kf([A("vscode-checkbox-group")], Gn);
var W3 = T({
  tagName: "vscode-checkbox-group",
  elementClass: Gn,
  react: a0.default,
  displayName: "VscodeCheckboxGroup",
});
var r0 = M(I(), 1);
var AE = [
    z,
    O`
    :host {
      display: block;
    }

    .collapsible {
      background-color: var(--vscode-sideBar-background, #181818);
    }

    .collapsible-header {
      align-items: center;
      background-color: var(--vscode-sideBarSectionHeader-background, #181818);
      cursor: pointer;
      display: flex;
      height: 22px;
      line-height: 22px;
      user-select: none;
    }

    .collapsible-header:focus {
      opacity: 1;
      outline-offset: -1px;
      outline-style: solid;
      outline-width: 1px;
      outline-color: var(--vscode-focusBorder, #0078d4);
    }

    .title {
      color: var(--vscode-sideBarTitle-foreground, #cccccc);
      display: block;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: 11px;
      font-weight: 700;
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      text-transform: uppercase;
      white-space: nowrap;
    }

    .title .description {
      font-weight: 400;
      margin-left: 10px;
      text-transform: none;
      opacity: 0.6;
    }

    .header-icon {
      color: var(--vscode-icon-foreground, #cccccc);
      display: block;
      flex-shrink: 0;
      margin: 0 3px;
    }

    .collapsible.open .header-icon {
      transform: rotate(90deg);
    }

    .header-slots {
      align-items: center;
      display: flex;
      height: 22px;
      margin-left: auto;
      margin-right: 4px;
    }

    .actions {
      display: none;
    }

    .collapsible.open .actions.always-visible,
    .collapsible.open:hover .actions {
      display: block;
    }

    .header-slots slot {
      display: flex;
      max-height: 22px;
      overflow: hidden;
    }

    .header-slots slot::slotted(div) {
      align-items: center;
      display: flex;
    }

    .collapsible-body {
      display: none;
      overflow: hidden;
    }

    .collapsible.open .collapsible-body {
      display: block;
    }
  `,
  ],
  s0 = AE;
var ia = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Po = class extends R {
    constructor() {
      (super(...arguments),
        (this.alwaysShowHeaderActions = !1),
        (this.title = ""),
        (this.heading = ""),
        (this.description = ""),
        (this.open = !1));
    }
    _emitToggleEvent() {
      this.dispatchEvent(
        new CustomEvent("vsc-collapsible-toggle", {
          detail: { open: this.open },
        }),
      );
    }
    _onHeaderClick() {
      ((this.open = !this.open), this._emitToggleEvent());
    }
    _onHeaderKeyDown(e) {
      e.key === "Enter" && ((this.open = !this.open), this._emitToggleEvent());
    }
    _onHeaderSlotClick(e) {
      e.stopPropagation();
    }
    render() {
      let e = { collapsible: !0, open: this.open },
        o = { actions: !0, "always-visible": this.alwaysShowHeaderActions },
        i = this.heading ? this.heading : this.title,
        n = y`<svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      class="header-icon"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M10.072 8.024L5.715 3.667l.618-.62L11 7.716v.618L6.333 13l-.618-.619 4.357-4.357z"
      />
    </svg>`,
        l = this.description
          ? y`<span class="description">${this.description}</span>`
          : k;
      return y`
      <div class=${$(e)}>
        <div
          class="collapsible-header"
          tabindex="0"
          @click=${this._onHeaderClick}
          @keydown=${this._onHeaderKeyDown}
        >
          ${n}
          <h3 class="title">${i}${l}</h3>
          <div class="header-slots">
            <div class=${$(o)}>
              <slot name="actions" @click=${this._onHeaderSlotClick}></slot>
            </div>
            <div class="decorations">
              <slot name="decorations" @click=${this._onHeaderSlotClick}></slot>
            </div>
          </div>
        </div>
        <div class="collapsible-body" part="body">
          <slot></slot>
        </div>
      </div>
    `;
    }
  };
Po.styles = s0;
ia(
  [u({ type: Boolean, reflect: !0, attribute: "always-show-header-actions" })],
  Po.prototype,
  "alwaysShowHeaderActions",
  void 0,
);
ia([u({ type: String })], Po.prototype, "title", void 0);
ia([u()], Po.prototype, "heading", void 0);
ia([u()], Po.prototype, "description", void 0);
ia([u({ type: Boolean, reflect: !0 })], Po.prototype, "open", void 0);
Po = ia([A("vscode-collapsible")], Po);
var fA = T({
  tagName: "vscode-collapsible",
  elementClass: Po,
  react: r0.default,
  displayName: "VscodeCollapsible",
});
var d0 = M(I(), 1);
var RE = [
    z,
    O`
    :host {
      display: block;
      outline: none;
      position: relative;
    }

    .context-menu-item {
      background-color: var(--vscode-menu-background, #1f1f1f);
      color: var(--vscode-menu-foreground, #cccccc);
      display: flex;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      line-height: 1.4em;
      user-select: none;
      white-space: nowrap;
    }

    .ruler {
      border-bottom: 1px solid var(--vscode-menu-separatorBackground, #454545);
      display: block;
      margin: 0 0 4px;
      padding-top: 4px;
      width: 100%;
    }

    .context-menu-item a {
      align-items: center;
      border-color: transparent;
      border-radius: 3px;
      border-style: solid;
      border-width: 1px;
      box-sizing: border-box;
      color: var(--vscode-menu-foreground, #cccccc);
      cursor: pointer;
      display: flex;
      flex: 1 1 auto;
      height: 2em;
      margin-left: 4px;
      margin-right: 4px;
      outline: none;
      position: relative;
      text-decoration: inherit;
    }

    :host([selected]) .context-menu-item a {
      background-color: var(--vscode-menu-selectionBackground, #0078d4);
      border-color: var(--vscode-menu-selectionBorder, transparent);
      color: var(--vscode-menu-selectionForeground, #ffffff);
    }

    .label {
      background: none;
      display: flex;
      flex: 1 1 auto;
      font-size: 12px;
      line-height: 1;
      padding: 0 22px;
      text-decoration: none;
    }

    .keybinding {
      display: block;
      flex: 2 1 auto;
      line-height: 1;
      padding: 0 22px;
      text-align: right;
    }
  `,
  ],
  c0 = RE;
var na = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Oo = class extends R {
    constructor() {
      (super(...arguments),
        (this.label = ""),
        (this.keybinding = ""),
        (this.value = ""),
        (this.separator = !1),
        (this.tabindex = 0));
    }
    onItemClick() {
      this.dispatchEvent(
        new CustomEvent("vsc-click", {
          detail: {
            label: this.label,
            keybinding: this.keybinding,
            value: this.value || this.label,
            separator: this.separator,
            tabindex: this.tabindex,
          },
          bubbles: !0,
          composed: !0,
        }),
      );
    }
    render() {
      return y`
      ${
        this.separator
          ? y`
            <div class="context-menu-item separator">
              <span class="ruler"></span>
            </div>
          `
          : y`
            <div class="context-menu-item">
              <a @click=${this.onItemClick}>
                ${this.label ? y`<span class="label">${this.label}</span>` : k}
                ${this.keybinding ? y`<span class="keybinding">${this.keybinding}</span>` : k}
              </a>
            </div>
          `
      }
    `;
    }
  };
Oo.styles = c0;
na([u({ type: String })], Oo.prototype, "label", void 0);
na([u({ type: String })], Oo.prototype, "keybinding", void 0);
na([u({ type: String })], Oo.prototype, "value", void 0);
na([u({ type: Boolean, reflect: !0 })], Oo.prototype, "separator", void 0);
na([u({ type: Number })], Oo.prototype, "tabindex", void 0);
Oo = na([A("vscode-context-menu-item")], Oo);
var zE = [
    z,
    O`
    :host {
      display: block;
      position: relative;
    }

    .context-menu {
      background-color: var(--vscode-menu-background, #1f1f1f);
      border-color: var(--vscode-menu-border, #454545);
      border-radius: 5px;
      border-style: solid;
      border-width: 1px;
      box-shadow: 0 2px 8px var(--vscode-widget-shadow, rgba(0, 0, 0, 0.36));
      color: var(--vscode-menu-foreground, #cccccc);
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      line-height: 1.4em;
      padding: 4px 0;
      white-space: nowrap;
    }

    .context-menu:focus {
      outline: 0;
    }
  `,
  ],
  u0 = zE;
var en = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  yo = class extends R {
    set data(e) {
      this._data = e;
      let o = [];
      (e.forEach((i, n) => {
        i.separator || o.push(n);
      }),
        (this._clickableItemIndexes = o));
    }
    get data() {
      return this._data;
    }
    set show(e) {
      ((this._show = e),
        (this._selectedClickableItemIndex = -1),
        e &&
          this.updateComplete.then(() => {
            (this._wrapperEl && this._wrapperEl.focus(),
              requestAnimationFrame(() => {
                document.addEventListener("click", this._onClickOutsideBound, {
                  once: !0,
                });
              }));
          }));
    }
    get show() {
      return this._show;
    }
    constructor() {
      (super(),
        (this.preventClose = !1),
        (this.tabIndex = 0),
        (this._selectedClickableItemIndex = -1),
        (this._show = !1),
        (this._data = []),
        (this._clickableItemIndexes = []),
        (this._onClickOutsideBound = this._onClickOutside.bind(this)),
        this.addEventListener("keydown", this._onKeyDown));
    }
    _onClickOutside(e) {
      e.composedPath().includes(this) || (this.show = !1);
    }
    _onKeyDown(e) {
      let { key: o } = e;
      switch (
        ((o === "ArrowUp" ||
          o === "ArrowDown" ||
          o === "Escape" ||
          o === "Enter") &&
          e.preventDefault(),
        o)
      ) {
        case "ArrowUp":
          this._handleArrowUp();
          break;
        case "ArrowDown":
          this._handleArrowDown();
          break;
        case "Escape":
          this._handleEscape();
          break;
        case "Enter":
          this._handleEnter();
          break;
        default:
      }
    }
    _handleArrowUp() {
      this._selectedClickableItemIndex === 0
        ? (this._selectedClickableItemIndex =
            this._clickableItemIndexes.length - 1)
        : (this._selectedClickableItemIndex -= 1);
    }
    _handleArrowDown() {
      this._selectedClickableItemIndex + 1 < this._clickableItemIndexes.length
        ? (this._selectedClickableItemIndex += 1)
        : (this._selectedClickableItemIndex = 0);
    }
    _handleEscape() {
      ((this.show = !1),
        document.removeEventListener("click", this._onClickOutsideBound));
    }
    _dispatchSelectEvent(e) {
      let { keybinding: o, label: i, value: n, separator: l, tabindex: a } = e;
      this.dispatchEvent(
        new CustomEvent("vsc-context-menu-select", {
          detail: {
            keybinding: o,
            label: i,
            separator: l,
            tabindex: a,
            value: n,
          },
        }),
      );
    }
    _handleEnter() {
      if (this._selectedClickableItemIndex === -1) return;
      let e = this._clickableItemIndexes[this._selectedClickableItemIndex],
        i = this._wrapperEl.querySelectorAll("vscode-context-menu-item")[e];
      (this._dispatchSelectEvent(i),
        this.preventClose ||
          ((this.show = !1),
          document.removeEventListener("click", this._onClickOutsideBound)));
    }
    _onItemClick(e) {
      let o = e.currentTarget;
      (this._dispatchSelectEvent(o), this.preventClose || (this.show = !1));
    }
    _onItemMouseOver(e) {
      let o = e.target,
        i = o.dataset.index ? +o.dataset.index : -1,
        n = this._clickableItemIndexes.findIndex((l) => l === i);
      n !== -1 && (this._selectedClickableItemIndex = n);
    }
    _onItemMouseOut() {
      this._selectedClickableItemIndex = -1;
    }
    render() {
      if (!this._show) return y`${k}`;
      let e = this._clickableItemIndexes[this._selectedClickableItemIndex];
      return y`
      <div class="context-menu" tabindex="0">
        ${
          this.data
            ? this.data.map(
                (
                  {
                    label: o = "",
                    keybinding: i = "",
                    value: n = "",
                    separator: l = !1,
                    tabindex: a = 0,
                  },
                  s,
                ) => y`
                <vscode-context-menu-item
                  label=${o}
                  keybinding=${i}
                  value=${n}
                  ?separator=${l}
                  ?selected=${s === e}
                  tabindex=${a}
                  @vsc-click=${this._onItemClick}
                  @mouseover=${this._onItemMouseOver}
                  @mouseout=${this._onItemMouseOut}
                  data-index=${s}
                ></vscode-context-menu-item>
              `,
              )
            : y`<slot></slot>`
        }
      </div>
    `;
    }
  };
yo.styles = u0;
en([u({ type: Array, attribute: !1 })], yo.prototype, "data", null);
en(
  [u({ type: Boolean, reflect: !0, attribute: "prevent-close" })],
  yo.prototype,
  "preventClose",
  void 0,
);
en([u({ type: Boolean, reflect: !0 })], yo.prototype, "show", null);
en([u({ type: Number, reflect: !0 })], yo.prototype, "tabIndex", void 0);
en([U()], yo.prototype, "_selectedClickableItemIndex", void 0);
en([U()], yo.prototype, "_show", void 0);
en([fe(".context-menu")], yo.prototype, "_wrapperEl", void 0);
yo = en([A("vscode-context-menu")], yo);
var UA = T({
  tagName: "vscode-context-menu",
  elementClass: yo,
  react: d0.default,
  displayName: "VscodeContextMenu",
  events: { onVscContextMenuSelect: "vsc-context-menu-select" },
});
var h0 = M(I(), 1);
var IA = T({
  tagName: "vscode-context-menu-item",
  elementClass: Oo,
  react: h0.default,
  displayName: "VscodeContextMenuItem",
});
var m0 = M(I(), 1);
var VE = [
    z,
    O`
    :host {
      display: block;
      margin-bottom: 10px;
      margin-top: 10px;
    }

    div {
      background-color: var(--vscode-foreground, #cccccc);
      height: 1px;
      opacity: 0.4;
    }
  `,
  ],
  f0 = VE;
var p0 = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  la = class extends R {
    constructor() {
      (super(...arguments), (this.role = "separator"));
    }
    render() {
      return y`<div></div>`;
    }
  };
la.styles = f0;
p0([u({ reflect: !0 })], la.prototype, "role", void 0);
la = p0([A("vscode-divider")], la);
var t2 = T({
  tagName: "vscode-divider",
  elementClass: la,
  react: m0.default,
  displayName: "VscodeDivider",
});
var g0 = M(I(), 1);
var NE = [
    z,
    O`
    :host {
      display: block;
      max-width: 727px;
    }
  `,
  ],
  v0 = NE;
var Ns = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Yn;
(function (t) {
  ((t.HORIZONTAL = "horizontal"), (t.VERTICAL = "vertical"));
})(Yn || (Yn = {}));
var mi = class extends R {
  constructor() {
    (super(...arguments),
      (this.breakpoint = 490),
      (this._responsive = !1),
      (this._firstUpdateComplete = !1),
      (this._resizeObserverCallbackBound =
        this._resizeObserverCallback.bind(this)));
  }
  set responsive(e) {
    ((this._responsive = e),
      this._firstUpdateComplete &&
        (e
          ? this._activateResponsiveLayout()
          : this._deactivateResizeObserver()));
  }
  get responsive() {
    return this._responsive;
  }
  _toggleCompactLayout(e) {
    this._assignedFormGroups.forEach((o) => {
      o.dataset.originalVariant || (o.dataset.originalVariant = o.variant);
      let i = o.dataset.originalVariant;
      (e === Yn.VERTICAL && i === "horizontal"
        ? (o.variant = "vertical")
        : (o.variant = i),
        o
          .querySelectorAll("vscode-checkbox-group, vscode-radio-group")
          .forEach((l) => {
            l.dataset.originalVariant ||
              (l.dataset.originalVariant = l.variant);
            let a = l.dataset.originalVariant;
            e === Yn.HORIZONTAL && a === Yn.HORIZONTAL
              ? (l.variant = "horizontal")
              : (l.variant = "vertical");
          }));
    });
  }
  _resizeObserverCallback(e) {
    let o = 0;
    for (let n of e) o = n.contentRect.width;
    let i = o < this.breakpoint ? Yn.VERTICAL : Yn.HORIZONTAL;
    i !== this._currentFormGroupLayout &&
      (this._toggleCompactLayout(i), (this._currentFormGroupLayout = i));
  }
  _activateResponsiveLayout() {
    ((this._resizeObserver = new ResizeObserver(
      this._resizeObserverCallbackBound,
    )),
      this._resizeObserver.observe(this._wrapperElement));
  }
  _deactivateResizeObserver() {
    (this._resizeObserver?.disconnect(), (this._resizeObserver = null));
  }
  firstUpdated() {
    ((this._firstUpdateComplete = !0),
      this._responsive && this._activateResponsiveLayout());
  }
  render() {
    return y`
      <div class="wrapper">
        <slot></slot>
      </div>
    `;
  }
};
mi.styles = v0;
Ns([u({ type: Boolean, reflect: !0 })], mi.prototype, "responsive", null);
Ns([u({ type: Number })], mi.prototype, "breakpoint", void 0);
Ns([fe(".wrapper")], mi.prototype, "_wrapperElement", void 0);
Ns(
  [Se({ selector: "vscode-form-group" })],
  mi.prototype,
  "_assignedFormGroups",
  void 0,
);
mi = Ns([A("vscode-form-container")], mi);
var p2 = T({
  tagName: "vscode-form-container",
  elementClass: mi,
  react: g0.default,
  displayName: "VscodeFormContainer",
});
var _0 = M(I(), 1);
var DE = [
    z,
    O`
    :host {
      --label-right-margin: 14px;
      --label-width: 150px;

      display: block;
      margin: 15px 0;
    }

    :host([variant='settings-group']) {
      margin: 0;
      padding: 12px 14px 18px;
      max-width: 727px;
    }

    .wrapper {
      display: flex;
      flex-wrap: wrap;
    }

    :host([variant='vertical']) .wrapper,
    :host([variant='settings-group']) .wrapper {
      display: block;
    }

    :host([variant='horizontal']) ::slotted(vscode-checkbox-group),
    :host([variant='horizontal']) ::slotted(vscode-radio-group) {
      width: calc(100% - calc(var(--label-width) + var(--label-right-margin)));
    }

    :host([variant='horizontal']) ::slotted(vscode-label) {
      margin-right: var(--label-right-margin);
      text-align: right;
      width: var(--label-width);
    }

    :host([variant='settings-group']) ::slotted(vscode-label) {
      height: 18px;
      line-height: 18px;
      margin-bottom: 4px;
      margin-right: 0;
      padding: 0;
    }

    ::slotted(vscode-form-helper) {
      margin-left: calc(var(--label-width) + var(--label-right-margin));
    }

    :host([variant='vertical']) ::slotted(vscode-form-helper),
    :host([variant='settings-group']) ::slotted(vscode-form-helper) {
      display: block;
      margin-left: 0;
    }

    :host([variant='settings-group']) ::slotted(vscode-form-helper) {
      margin-bottom: 0;
      margin-top: 0;
    }

    :host([variant='vertical']) ::slotted(vscode-label),
    :host([variant='settings-group']) ::slotted(vscode-label) {
      display: block;
      margin-left: 0;
      text-align: left;
    }

    :host([variant='settings-group']) ::slotted(vscode-inputbox),
    :host([variant='settings-group']) ::slotted(vscode-textfield),
    :host([variant='settings-group']) ::slotted(vscode-textarea),
    :host([variant='settings-group']) ::slotted(vscode-single-select),
    :host([variant='settings-group']) ::slotted(vscode-multi-select) {
      margin-top: 9px;
    }

    ::slotted(vscode-button:first-child) {
      margin-left: calc(var(--label-width) + var(--label-right-margin));
    }

    :host([variant='vertical']) ::slotted(vscode-button) {
      margin-left: 0;
    }

    ::slotted(vscode-button) {
      margin-right: 4px;
    }
  `,
  ],
  b0 = DE;
var y0 = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  aa = class extends R {
    constructor() {
      (super(...arguments), (this.variant = "horizontal"));
    }
    render() {
      return y`
      <div class="wrapper">
        <slot></slot>
      </div>
    `;
    }
  };
aa.styles = b0;
y0([u({ reflect: !0 })], aa.prototype, "variant", void 0);
aa = y0([A("vscode-form-group")], aa);
var ME = T({
    tagName: "vscode-form-group",
    elementClass: aa,
    react: _0.default,
    displayName: "VscodeFormGroup",
  }),
  to = ME;
var S0 = M(I(), 1);
var BE = [
    z,
    O`
    :host {
      display: block;
      line-height: 1.4em;
      margin-bottom: 4px;
      margin-top: 4px;
      max-width: 720px;
      opacity: 0.9;
    }

    :host([vertical]) {
      margin-left: 0;
    }
  `,
  ],
  x0 = BE;
var kE = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Ds;
typeof CSSStyleSheet < "u" &&
  ((Ds = new CSSStyleSheet()),
  Ds.replaceSync(`
    vscode-form-helper * {
      margin: 0;
    }

    vscode-form-helper *:not(:last-child) {
      margin-bottom: 8px;
    }
  `));
var Ms = class extends R {
  constructor() {
    (super(), this._injectLightDOMStyles());
  }
  _injectLightDOMStyles() {
    if (typeof document > "u" || !Ds) return;
    document.adoptedStyleSheets.find((o) => o === Ds) ||
      document.adoptedStyleSheets.push(Ds);
  }
  render() {
    return y`<slot></slot>`;
  }
};
Ms.styles = x0;
Ms = kE([A("vscode-form-helper")], Ms);
var U2 = T({
  tagName: "vscode-form-helper",
  elementClass: Ms,
  react: S0.default,
  displayName: "VscodeFormHelper",
});
var C0 = M(I(), 1);
var I2 = T({
  tagName: "vscode-icon",
  elementClass: Lt,
  react: C0.default,
  displayName: "VscodeIcon",
});
var T0 = M(I(), 1);
var E0 = 0,
  HE = (t = "") => (E0++, `${t}${E0}`),
  Fc = HE;
var UE = [
    z,
    O`
    :host {
      display: block;
    }

    .wrapper {
      color: var(--vscode-foreground, #cccccc);
      cursor: default;
      display: block;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: 600;
      line-height: ${Py};
      padding: 5px 0;
    }

    .wrapper.required:after {
      content: ' *';
    }

    ::slotted(.normal) {
      font-weight: normal;
    }

    ::slotted(.lightened) {
      color: var(--vscode-foreground, #cccccc);
      opacity: 0.9;
    }
  `,
  ],
  w0 = UE;
var Xc = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  tn = class extends R {
    constructor() {
      (super(...arguments),
        (this.required = !1),
        (this._id = ""),
        (this._htmlFor = ""),
        (this._connected = !1));
    }
    set htmlFor(e) {
      ((this._htmlFor = e),
        this.setAttribute("for", e),
        this._connected && this._connectWithTarget());
    }
    get htmlFor() {
      return this._htmlFor;
    }
    set id(e) {
      this._id = e;
    }
    get id() {
      return this._id;
    }
    attributeChangedCallback(e, o, i) {
      super.attributeChangedCallback(e, o, i);
    }
    connectedCallback() {
      (super.connectedCallback(),
        (this._connected = !0),
        this._id === "" &&
          ((this._id = Fc("vscode-label-")), this.setAttribute("id", this._id)),
        this._connectWithTarget());
    }
    _getTarget() {
      let e = null;
      if (this._htmlFor) {
        let o = this.getRootNode({ composed: !1 });
        o && (e = o.querySelector(`#${this._htmlFor}`));
      }
      return e;
    }
    async _connectWithTarget() {
      await this.updateComplete;
      let e = this._getTarget();
      ["vscode-radio-group", "vscode-checkbox-group"].includes(
        e?.tagName.toLowerCase() ?? "",
      ) && e.setAttribute("aria-labelledby", this._id);
      let o = "";
      (this.textContent && (o = this.textContent.trim()),
        e &&
          "label" in e &&
          [
            "vscode-textfield",
            "vscode-textarea",
            "vscode-single-select",
            "vscode-multi-select",
          ].includes(e?.tagName.toLowerCase() ?? "") &&
          (e.label = o));
    }
    _handleClick() {
      let e = this._getTarget();
      e && "focus" in e && e.focus();
    }
    render() {
      return y`
      <label
        class=${$({ wrapper: !0, required: this.required })}
        @click=${this._handleClick}
        ><slot></slot
      ></label>
    `;
    }
  };
tn.styles = w0;
Xc([u({ reflect: !0, attribute: "for" })], tn.prototype, "htmlFor", null);
Xc([u()], tn.prototype, "id", null);
Xc([u({ type: Boolean, reflect: !0 })], tn.prototype, "required", void 0);
tn = Xc([A("vscode-label")], tn);
var LE = T({
    tagName: "vscode-label",
    elementClass: tn,
    react: T0.default,
    displayName: "VscodeLabel",
  }),
  oo = LE;
var q0 = M(I(), 1);
var sa = y`
  <span class="icon">
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M7.976 10.072l4.357-4.357.62.618L8.284 11h-.618L3 6.333l.619-.618 4.357 4.357z"
      />
    </svg>
  </span>
`,
  O0 = qy`<svg
  width="16"
  height="16"
  viewBox="0 0 16 16"
  xmlns="http://www.w3.org/2000/svg"
  fill="currentColor"
>
  <path
    fill-rule="evenodd"
    clip-rule="evenodd"
    d="M14.431 3.323l-8.47 10-.79-.036-3.35-4.77.818-.574 2.978 4.24 8.051-9.506.764.646z"
  />
</svg>`;
var { I: qE } = jy,
  A0 = (t) => t;
var R0 = () => document.createComment(""),
  ra = (t, e, o) => {
    let i = t._$AA.parentNode,
      n = e === void 0 ? t._$AB : e._$AA;
    if (o === void 0) {
      let l = i.insertBefore(R0(), n),
        a = i.insertBefore(R0(), n);
      o = new qE(l, a, t, t.options);
    } else {
      let l = o._$AB.nextSibling,
        a = o._$AM,
        s = a !== t;
      if (s) {
        let r;
        (o._$AQ?.(t),
          (o._$AM = t),
          o._$AP !== void 0 && (r = t._$AU) !== a._$AU && o._$AP(r));
      }
      if (l !== n || s) {
        let r = o._$AA;
        for (; r !== l;) {
          let c = A0(r).nextSibling;
          (A0(i).insertBefore(r, n), (r = c));
        }
      }
    }
    return o;
  },
  on = (t, e, o = t) => (t._$AI(e, o), t),
  $E = {},
  z0 = (t, e = $E) => (t._$AH = e),
  V0 = (t) => t._$AH,
  Pc = (t) => {
    (t._$AR(), t._$AA.remove());
  };
var N0 = (t, e, o) => {
    let i = new Map();
    for (let n = e; n <= o; n++) i.set(t[n], n);
    return i;
  },
  D0 = oa(
    class extends Wi {
      constructor(t) {
        if ((super(t), t.type !== ta.CHILD))
          throw Error("repeat() can only be used in text expressions");
      }
      dt(t, e, o) {
        let i;
        o === void 0 ? (o = e) : e !== void 0 && (i = e);
        let n = [],
          l = [],
          a = 0;
        for (let s of t) ((n[a] = i ? i(s, a) : a), (l[a] = o(s, a)), a++);
        return { values: l, keys: n };
      }
      render(t, e, o) {
        return this.dt(t, e, o).values;
      }
      update(t, [e, o, i]) {
        let n = V0(t),
          { values: l, keys: a } = this.dt(e, o, i);
        if (!Array.isArray(n)) return ((this.ut = a), l);
        let s = (this.ut ??= []),
          r = [],
          c,
          m,
          v = 0,
          h = n.length - 1,
          d = 0,
          _ = l.length - 1;
        for (; v <= h && d <= _;)
          if (n[v] === null) v++;
          else if (n[h] === null) h--;
          else if (s[v] === a[d]) ((r[d] = on(n[v], l[d])), v++, d++);
          else if (s[h] === a[_]) ((r[_] = on(n[h], l[_])), h--, _--);
          else if (s[v] === a[_])
            ((r[_] = on(n[v], l[_])), ra(t, r[_ + 1], n[v]), v++, _--);
          else if (s[h] === a[d])
            ((r[d] = on(n[h], l[d])), ra(t, n[v], n[h]), h--, d++);
          else if (
            (c === void 0 && ((c = N0(a, d, _)), (m = N0(s, v, h))),
            c.has(s[v]))
          )
            if (c.has(s[h])) {
              let S = m.get(a[d]),
                H = S !== void 0 ? n[S] : null;
              if (H === null) {
                let f = ra(t, n[v]);
                (on(f, l[d]), (r[d] = f));
              } else ((r[d] = on(H, l[d])), ra(t, n[v], H), (n[S] = null));
              d++;
            } else (Pc(n[h]), h--);
          else (Pc(n[v]), v++);
        for (; d <= _;) {
          let S = ra(t, r[_ + 1]);
          (on(S, l[d]), (r[d++] = S));
        }
        for (; v <= h;) {
          let S = n[v++];
          S !== null && Pc(S);
        }
        return ((this.ut = a), z0(t, r), Ut);
      }
    },
  );
function M0(t, e, o) {
  return t ? e(t) : o?.(t);
}
var B0 = z;
var Bs = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Qo = class extends R {
    constructor() {
      (super(...arguments),
        (this.description = ""),
        (this.selected = !1),
        (this.disabled = !1),
        (this._initialized = !1),
        (this._handleSlotChange = () => {
          this._initialized &&
            this.dispatchEvent(
              new Event("vsc-option-state-change", { bubbles: !0 }),
            );
        }));
    }
    connectedCallback() {
      (super.connectedCallback(),
        this.updateComplete.then(() => {
          this._initialized = !0;
        }));
    }
    willUpdate(e) {
      this._initialized &&
        (e.has("description") ||
          e.has("value") ||
          e.has("selected") ||
          e.has("disabled")) &&
        this.dispatchEvent(
          new Event("vsc-option-state-change", { bubbles: !0 }),
        );
    }
    render() {
      return y`<slot @slotchange=${this._handleSlotChange}></slot>`;
    }
  };
Qo.styles = B0;
Bs([u({ type: String })], Qo.prototype, "value", void 0);
Bs([u({ type: String })], Qo.prototype, "description", void 0);
Bs([u({ type: Boolean, reflect: !0 })], Qo.prototype, "selected", void 0);
Bs([u({ type: Boolean, reflect: !0 })], Qo.prototype, "disabled", void 0);
Qo = Bs([A("vscode-option")], Qo);
var Hf = (t, e) => {
    let o = { match: !1, ranges: [] },
      i = t.toLowerCase(),
      n = e.toLowerCase(),
      l = i.split(" "),
      a = 0;
    return (
      l.forEach((s, r) => {
        if ((r > 0 && (a += l[r - 1].length + 1), o.match)) return;
        let c = s.indexOf(n),
          m = n.length;
        c === 0 &&
          ((o.match = !0),
          o.ranges.push([a + c, Math.min(a + c + m, t.length)]));
      }),
      o
    );
  },
  Uf = (t, e) => {
    let o = { match: !1, ranges: [] };
    return (
      t.toLowerCase().indexOf(e.toLowerCase()) === 0 &&
        ((o.match = !0), (o.ranges = [[0, e.length]])),
      o
    );
  },
  Lf = (t, e) => {
    let o = { match: !1, ranges: [] },
      i = t.toLowerCase().indexOf(e.toLowerCase());
    return (i > -1 && ((o.match = !0), (o.ranges = [[i, i + e.length]])), o);
  },
  qf = (t, e) => {
    let o = { match: !1, ranges: [] },
      i = 0,
      n = 0,
      l = e.length - 1,
      a = t.toLowerCase(),
      s = e.toLowerCase();
    for (let r = 0; r <= l; r++) {
      if (((n = a.indexOf(s[r], i)), n === -1))
        return { match: !1, ranges: [] };
      ((o.match = !0), o.ranges.push([n, n + 1]), (i = n + 1));
    }
    return o;
  },
  k0 = (t, e, o) => {
    let i = [];
    return (
      t.forEach((n) => {
        let l;
        switch (o) {
          case "startsWithPerTerm":
            l = Hf(n.label, e);
            break;
          case "startsWith":
            l = Uf(n.label, e);
            break;
          case "contains":
            l = Lf(n.label, e);
            break;
          default:
            l = qf(n.label, e);
        }
        l.match && i.push({ ...n, ranges: l.ranges });
      }),
      i
    );
  },
  Qc = (t) => {
    let e = [];
    return t === " "
      ? (e.push(y`&nbsp;`), e)
      : (t.indexOf(" ") === 0 && e.push(y`&nbsp;`),
        e.push(y`${t.trimStart().trimEnd()}`),
        t.lastIndexOf(" ") === t.length - 1 && e.push(y`&nbsp;`),
        e);
  },
  H0 = (t, e) => {
    let o = [],
      i = e.length;
    return i < 1
      ? y`${t}`
      : (e.forEach((n, l) => {
          let a = t.substring(n[0], n[1]);
          (l === 0 && n[0] !== 0 && o.push(...Qc(t.substring(0, e[0][0]))),
            l > 0 &&
              l < i &&
              n[0] - e[l - 1][1] !== 0 &&
              o.push(...Qc(t.substring(e[l - 1][1], n[0]))),
            o.push(y`<b>${Qc(a)}</b>`),
            l === i - 1 &&
              n[1] < t.length &&
              o.push(...Qc(t.substring(n[1], t.length))));
        }),
        o);
  };
var Zc = class {
  constructor(e) {
    ((this._activeIndex = -1),
      (this._options = []),
      (this._filterPattern = ""),
      (this._filterMethod = "fuzzy"),
      (this._combobox = !1),
      (this._indexByValue = new Map()),
      (this._indexByLabel = new Map()),
      (this._selectedIndex = -1),
      (this._selectedIndexes = new Set()),
      (this._multiSelect = !1),
      (this._numOfVisibleOptions = 0),
      (this._host = e).addController(this));
  }
  hostConnected() {}
  get activeIndex() {
    return this._activeIndex;
  }
  set activeIndex(e) {
    ((this._activeIndex = e), this._host.requestUpdate());
  }
  get relativeActiveIndex() {
    return this._options[this._activeIndex]?.filteredIndex ?? -1;
  }
  set comboboxMode(e) {
    ((this._combobox = e), this._host.requestUpdate());
  }
  get comboboxMode() {
    return this._combobox;
  }
  get multiSelect() {
    return this._multiSelect;
  }
  set multiSelect(e) {
    ((this._selectedIndex = -1),
      this._selectedIndexes.clear(),
      (this._multiSelect = e),
      this._host.requestUpdate());
  }
  get selectedIndex() {
    return this._selectedIndex;
  }
  set selectedIndex(e) {
    this._selectedIndex !== -1 &&
      this._options[this._selectedIndex] &&
      (this._options[this._selectedIndex].selected ??= !1);
    let o = this.getOptionByIndex(e);
    ((this._selectedIndex = o ? e : -1), this._host.requestUpdate());
  }
  get selectedIndexes() {
    return Array.from(this._selectedIndexes);
  }
  set selectedIndexes(e) {
    (this._selectedIndexes.forEach((o) => {
      this._options[o].selected = !1;
    }),
      (this._selectedIndexes = new Set(e)),
      e.forEach((o) => {
        this._options[o] !== void 0 && (this._options[o].selected = !0);
      }),
      this._host.requestUpdate());
  }
  set value(e) {
    if (this._multiSelect) {
      let o = e
        .map((i) => this._indexByValue.get(i))
        .filter((i) => i !== void 0);
      this._selectedIndexes = new Set(o);
    } else this._selectedIndex = this._indexByValue.get(e) ?? -1;
    this._host.requestUpdate();
  }
  get value() {
    return this._multiSelect
      ? this._selectedIndexes.size > 0
        ? Array.from(this._selectedIndexes)
            .filter((e) => e >= 0 && e < this._options.length)
            .map((e) => this._options[e].value)
        : []
      : this._selectedIndex > -1 && this._selectedIndex < this._options.length
        ? this._options[this._selectedIndex].value
        : "";
  }
  set multiSelectValue(e) {
    let o = e.map((i) => this._indexByValue.get(i)).filter((i) => i !== void 0);
    this._selectedIndexes = new Set(o);
  }
  get multiSelectValue() {
    return this._selectedIndexes.size > 0
      ? Array.from(this._selectedIndexes).map((e) => this._options[e].value)
      : [];
  }
  get filterPattern() {
    return this._filterPattern;
  }
  set filterPattern(e) {
    e !== this._filterPattern &&
      ((this._filterPattern = e), this._updateState());
  }
  get filterMethod() {
    return this._filterMethod;
  }
  set filterMethod(e) {
    e !== this._filterMethod && ((this._filterMethod = e), this._updateState());
  }
  get options() {
    return this._options;
  }
  get numOfVisibleOptions() {
    return this._numOfVisibleOptions;
  }
  get numOptions() {
    return this._options.length;
  }
  populate(e) {
    (this._indexByValue.clear(),
      this._indexByLabel.clear(),
      (this._options = e.map(
        (o, i) => (
          this._indexByValue.set(o.value ?? "", i),
          this._indexByLabel.set(o.label ?? "", i),
          {
            description: o.description ?? "",
            disabled: o.disabled ?? !1,
            label: o.label ?? "",
            selected: o.selected ?? !1,
            value: o.value ?? "",
            index: i,
            filteredIndex: i,
            ranges: [],
            visible: !0,
          }
        ),
      )),
      (this._numOfVisibleOptions = this._options.length));
  }
  add(e) {
    let o = this._options.length,
      { description: i, disabled: n, label: l, selected: a, value: s } = e,
      r = !0,
      c = [];
    if (this._combobox && this._filterPattern !== "") {
      let m = this._searchByPattern(l ?? "");
      ((r = m.match), (c = m.ranges));
    }
    (this._indexByValue.set(s ?? "", o),
      this._indexByLabel.set(l ?? "", o),
      a &&
        ((this._selectedIndex = o),
        this._selectedIndexes.add(o),
        (this._activeIndex = o)),
      this._options.push({
        index: o,
        filteredIndex: o,
        description: i ?? "",
        disabled: n ?? !1,
        label: l ?? "",
        selected: a ?? !1,
        value: s ?? "",
        visible: r,
        ranges: c,
      }),
      r && (this._numOfVisibleOptions += 1));
  }
  clear() {
    ((this._options = []),
      this._indexByValue.clear(),
      this._indexByLabel.clear(),
      (this._numOfVisibleOptions = 0),
      (this._selectedIndex = -1),
      this._selectedIndexes.clear(),
      (this._activeIndex = -1));
  }
  getIsIndexSelected(e) {
    return this._multiSelect
      ? this._selectedIndexes.has(e)
      : this._selectedIndex === e;
  }
  expandMultiSelection(e) {
    (e.forEach((o) => {
      let i = this._indexByValue.get(o) ?? -1;
      i !== -1 && this._selectedIndexes.add(i);
    }),
      this._host.requestUpdate());
  }
  toggleActiveMultiselectOption() {
    let e = this._options[this._activeIndex] ?? null;
    if (!e) return;
    (this._selectedIndexes.has(e.index)
      ? this._selectedIndexes.delete(e.index)
      : this._selectedIndexes.add(e.index),
      this._host.requestUpdate());
  }
  toggleOptionSelected(e) {
    let o = this._selectedIndexes.has(e);
    ((this._options[e].selected = !this._options[e].selected),
      o ? this._selectedIndexes.delete(e) : this._selectedIndexes.add(e),
      this._host.requestUpdate());
  }
  getActiveOption() {
    return this._options[this._activeIndex] ?? null;
  }
  getSelectedOption() {
    return this._options[this._selectedIndex] ?? null;
  }
  getOptionByIndex(e) {
    return this._options[e] ?? null;
  }
  findOptionIndex(e) {
    return this._indexByValue.get(e) ?? -1;
  }
  getOptionByValue(e, o = !1) {
    let i = this._indexByValue.get(e) ?? -1;
    return i === -1
      ? null
      : o
        ? this._options[i]
        : this._options[i].visible
          ? this._options[i]
          : null;
  }
  getOptionByLabel(e) {
    let o = this._indexByLabel.get(e) ?? -1;
    return o === -1 ? null : this._options[o];
  }
  next(e) {
    let o = e ?? this._activeIndex,
      i = -1;
    for (let n = o + 1; n < this._options.length; n++)
      if (
        this._options[n] &&
        !this._options[n].disabled &&
        this._options[n].visible
      ) {
        i = n;
        break;
      }
    return i > -1 ? this._options[i] : null;
  }
  prev(e) {
    let o = e ?? this._activeIndex,
      i = -1;
    for (let n = o - 1; n >= 0; n--)
      if (
        this._options[n] &&
        !this._options[n].disabled &&
        this._options[n].visible
      ) {
        i = n;
        break;
      }
    return i > -1 ? this._options[i] : null;
  }
  activateDefault() {
    if (this._multiSelect) {
      if (this._selectedIndexes.size > 0) {
        let o = this._selectedIndexes.values().next();
        this._activeIndex = o.value ? o.value : 0;
      }
    } else
      this._selectedIndex > -1
        ? (this._activeIndex = this._selectedIndex)
        : (this._activeIndex = 0);
    this._host.requestUpdate();
  }
  selectAll() {
    this._multiSelect &&
      (this._options.forEach((e, o) => {
        ((this._options[o].selected = !0), this._selectedIndexes.add(o));
      }),
      this._host.requestUpdate());
  }
  selectNone() {
    this._multiSelect &&
      (this._options.forEach((e, o) => {
        this._options[o].selected = !1;
      }),
      this._selectedIndexes.clear(),
      this._host.requestUpdate());
  }
  _searchByPattern(e) {
    let o;
    switch (this._filterMethod) {
      case "startsWithPerTerm":
        o = Hf(e, this._filterPattern);
        break;
      case "startsWith":
        o = Uf(e, this._filterPattern);
        break;
      case "contains":
        o = Lf(e, this._filterPattern);
        break;
      default:
        o = qf(e, this._filterPattern);
    }
    return o;
  }
  _updateState() {
    if (!this._combobox || this._filterPattern === "")
      (this._options.forEach((e, o) => {
        ((this._options[o].visible = !0), (this._options[o].ranges = []));
      }),
        (this._numOfVisibleOptions = this._options.length));
    else {
      let e = -1;
      ((this._numOfVisibleOptions = 0),
        this._options.forEach(({ label: o }, i) => {
          let n = this._searchByPattern(o);
          ((this._options[i].visible = n.match),
            (this._options[i].ranges = n.ranges),
            (this._options[i].filteredIndex = n.match ? ++e : -1),
            n.match && (this._numOfVisibleOptions += 1));
        }));
    }
    this._host.requestUpdate();
  }
};
var IE = [
    z,
    O`
    :host {
      display: block;
      position: relative;
    }

    .scrollable-container {
      height: 100%;
      overflow: auto;
    }

    .scrollable-container::-webkit-scrollbar {
      cursor: default;
      width: 0;
    }

    .scrollable-container {
      scrollbar-width: none;
    }

    .shadow {
      box-shadow: var(--vscode-scrollbar-shadow, #000000) 0 6px 6px -6px inset;
      display: none;
      height: 3px;
      left: 0;
      pointer-events: none;
      position: absolute;
      top: 0;
      z-index: 1;
      width: 100%;
    }

    .shadow.visible {
      display: block;
    }

    .scrollbar-track {
      height: 100%;
      position: absolute;
      right: 0;
      top: 0;
      width: 10px;
      z-index: 100;
    }

    .scrollbar-track.hidden {
      display: none;
    }

    .scrollbar-thumb {
      background-color: transparent;
      min-height: var(--min-thumb-height, 20px);
      opacity: 0;
      position: absolute;
      right: 0;
      width: 10px;
    }

    .scrollbar-thumb.visible {
      background-color: var(
        --vscode-scrollbarSlider-background,
        rgba(121, 121, 121, 0.4)
      );
      opacity: 1;
      transition: opacity 100ms;
    }

    .scrollbar-thumb.fade {
      background-color: var(
        --vscode-scrollbarSlider-background,
        rgba(121, 121, 121, 0.4)
      );
      opacity: 0;
      transition: opacity 800ms;
    }

    .scrollbar-thumb.visible:hover {
      background-color: var(
        --vscode-scrollbarSlider-hoverBackground,
        rgba(100, 100, 100, 0.7)
      );
    }

    .scrollbar-thumb.visible.active,
    .scrollbar-thumb.visible.active:hover {
      background-color: var(
        --vscode-scrollbarSlider-activeBackground,
        rgba(191, 191, 191, 0.4)
      );
    }

    .prevent-interaction {
      bottom: 0;
      left: 0;
      right: 0;
      top: 0;
      position: absolute;
      z-index: 99;
    }

    .content {
      overflow: hidden;
    }
  `,
  ],
  U0 = IE;
var lt = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Ve = class extends R {
    set scrollPos(e) {
      ((this._scrollPos = this._limitScrollPos(e)),
        this._updateScrollbar(),
        this._updateThumbPosition(),
        this.requestUpdate());
    }
    get scrollPos() {
      return this._scrollPos;
    }
    get scrollMax() {
      return this._scrollableContainer
        ? this._scrollableContainer.scrollHeight -
            this._scrollableContainer.clientHeight
        : 0;
    }
    constructor() {
      (super(),
        (this.alwaysVisible = !1),
        (this.fastScrollSensitivity = 5),
        (this.minThumbSize = 20),
        (this.mouseWheelScrollSensitivity = 1),
        (this.shadow = !0),
        (this.scrolled = !1),
        (this._scrollPos = 0),
        (this._isDragging = !1),
        (this._thumbHeight = 0),
        (this._thumbY = 0),
        (this._thumbVisible = !1),
        (this._thumbFade = !1),
        (this._thumbActive = !1),
        (this._componentHeight = 0),
        (this._contentHeight = 0),
        (this._scrollThumbStartY = 0),
        (this._mouseStartY = 0),
        (this._scrollbarVisible = !0),
        (this._scrollbarTrackZ = 0),
        (this._resizeObserverCallback = () => {
          ((this._componentHeight = this.offsetHeight),
            (this._contentHeight = this._contentElement.offsetHeight),
            this._updateScrollbar(),
            this._updateThumbPosition());
        }),
        (this._handleSlotChange = () => {
          (this._updateScrollbar(),
            this._updateThumbPosition(),
            this._zIndexFix());
        }),
        (this._handleScrollThumbMouseMove = (e) => {
          let o = this._scrollThumbStartY + (e.screenY - this._mouseStartY);
          ((this._thumbY = this._limitThumbPos(o)),
            (this.scrollPos = this._calculateScrollPosFromThumbPos(
              this._thumbY,
            )),
            this.dispatchEvent(
              new CustomEvent("vsc-scrollable-scroll", {
                detail: this.scrollPos,
              }),
            ));
        }),
        (this._handleScrollThumbMouseUp = (e) => {
          ((this._isDragging = !1), (this._thumbActive = !1));
          let o = this.getBoundingClientRect(),
            { x: i, y: n, width: l, height: a } = o,
            { pageX: s, pageY: r } = e;
          ((s > i + l || s < i || r > n + a || r < n) &&
            ((this._thumbFade = !0), (this._thumbVisible = !1)),
            document.removeEventListener(
              "mousemove",
              this._handleScrollThumbMouseMove,
            ),
            document.removeEventListener(
              "mouseup",
              this._handleScrollThumbMouseUp,
            ));
        }),
        (this._handleComponentMouseOver = () => {
          ((this._thumbVisible = !0), (this._thumbFade = !1));
        }),
        (this._handleComponentMouseOut = () => {
          this._thumbActive ||
            ((this._thumbVisible = !1), (this._thumbFade = !0));
        }),
        (this._handleComponentWheel = (e) => {
          if (this._contentHeight <= this._componentHeight) return;
          e.preventDefault();
          let o = e.altKey
            ? this.mouseWheelScrollSensitivity * this.fastScrollSensitivity
            : this.mouseWheelScrollSensitivity;
          ((this.scrollPos = this._limitScrollPos(
            this.scrollPos + e.deltaY * o,
          )),
            this.dispatchEvent(
              new CustomEvent("vsc-scrollable-scroll", {
                detail: this.scrollPos,
              }),
            ));
        }),
        (this._handleScrollableContainerScroll = (e) => {
          e.currentTarget && (this.scrollPos = e.currentTarget.scrollTop);
        }),
        this.addEventListener("mouseover", this._handleComponentMouseOver),
        this.addEventListener("mouseout", this._handleComponentMouseOut),
        this.addEventListener("wheel", this._handleComponentWheel));
    }
    connectedCallback() {
      (super.connectedCallback(),
        (this._hostResizeObserver = new ResizeObserver(
          this._resizeObserverCallback,
        )),
        (this._contentResizeObserver = new ResizeObserver(
          this._resizeObserverCallback,
        )),
        this.requestUpdate(),
        this.updateComplete.then(() => {
          (this._hostResizeObserver.observe(this),
            this._contentResizeObserver.observe(this._contentElement),
            this._updateThumbPosition());
        }));
    }
    disconnectedCallback() {
      (super.disconnectedCallback(),
        this._hostResizeObserver.unobserve(this),
        this._hostResizeObserver.disconnect(),
        this._contentResizeObserver.unobserve(this._contentElement),
        this._contentResizeObserver.disconnect());
    }
    firstUpdated(e) {
      this._updateThumbPosition();
    }
    _calcThumbHeight() {
      let e = this.offsetHeight,
        o = this._contentElement?.offsetHeight ?? 0,
        i = e * (e / o);
      return Math.max(this.minThumbSize, i);
    }
    _updateScrollbar() {
      let e = this._contentElement?.offsetHeight ?? 0;
      (this.offsetHeight >= e
        ? (this._scrollbarVisible = !1)
        : ((this._scrollbarVisible = !0),
          (this._thumbHeight = this._calcThumbHeight())),
        this.requestUpdate());
    }
    _zIndexFix() {
      let e = 0;
      (this._assignedElements.forEach((o) => {
        if ("style" in o) {
          let i = window.getComputedStyle(o).zIndex;
          /([0-9-])+/g.test(i) && (e = Number(i) > e ? Number(i) : e);
        }
      }),
        (this._scrollbarTrackZ = e + 1),
        this.requestUpdate());
    }
    _updateThumbPosition() {
      if (!this._scrollableContainer) return;
      this.scrolled = this.scrollPos > 0;
      let e = this.offsetHeight,
        o = this._thumbHeight,
        n = this._contentElement.offsetHeight - e,
        l = this.scrollPos / n,
        a = e - o;
      this._thumbY = Math.min(l * (e - o), a);
    }
    _calculateScrollPosFromThumbPos(e) {
      let o = this.getBoundingClientRect().height,
        i = this._scrollThumbElement.getBoundingClientRect().height,
        n = this._contentElement.getBoundingClientRect().height,
        l = (e / (o - i)) * (n - o);
      return this._limitScrollPos(l);
    }
    _limitScrollPos(e) {
      return e < 0 ? 0 : e > this.scrollMax ? this.scrollMax : e;
    }
    _limitThumbPos(e) {
      let o = this.getBoundingClientRect().height,
        i = this._scrollThumbElement.getBoundingClientRect().height;
      return e < 0 ? 0 : e > o - i ? o - i : e;
    }
    _handleScrollThumbMouseDown(e) {
      let o = this.getBoundingClientRect(),
        i = this._scrollThumbElement.getBoundingClientRect();
      ((this._mouseStartY = e.screenY),
        (this._scrollThumbStartY = i.top - o.top),
        (this._isDragging = !0),
        (this._thumbActive = !0),
        document.addEventListener(
          "mousemove",
          this._handleScrollThumbMouseMove,
        ),
        document.addEventListener("mouseup", this._handleScrollThumbMouseUp));
    }
    _handleScrollbarTrackPress(e) {
      e.target === e.currentTarget &&
        ((this._thumbY = e.offsetY - this._thumbHeight / 2),
        (this.scrollPos = this._calculateScrollPosFromThumbPos(this._thumbY)));
    }
    render() {
      return y`
      <div
        class="scrollable-container"
        .style=${ze({ userSelect: this._isDragging ? "none" : "auto" })}
        .scrollTop=${this.scrollPos}
        @scroll=${this._handleScrollableContainerScroll}
      >
        <div
          class=${$({ shadow: !0, visible: this.scrolled })}
          .style=${ze({ zIndex: String(this._scrollbarTrackZ) })}
        ></div>
        ${this._isDragging ? y`<div class="prevent-interaction"></div>` : k}
        <div
          class=${$({ "scrollbar-track": !0, hidden: !this._scrollbarVisible })}
          @mousedown=${this._handleScrollbarTrackPress}
        >
          <div
            class=${$({ "scrollbar-thumb": !0, visible: this.alwaysVisible ? !0 : this._thumbVisible, fade: this.alwaysVisible ? !1 : this._thumbFade, active: this._thumbActive })}
            .style=${ze({ height: `${this._thumbHeight}px`, top: `${this._thumbY}px` })}
            @mousedown=${this._handleScrollThumbMouseDown}
          ></div>
        </div>
        <div class="content">
          <slot @slotchange=${this._handleSlotChange}></slot>
        </div>
      </div>
    `;
    }
  };
Ve.styles = U0;
lt(
  [u({ type: Boolean, reflect: !0, attribute: "always-visible" })],
  Ve.prototype,
  "alwaysVisible",
  void 0,
);
lt(
  [u({ type: Number, attribute: "fast-scroll-sensitivity" })],
  Ve.prototype,
  "fastScrollSensitivity",
  void 0,
);
lt(
  [u({ type: Number, attribute: "min-thumb-size" })],
  Ve.prototype,
  "minThumbSize",
  void 0,
);
lt(
  [u({ type: Number, attribute: "mouse-wheel-scroll-sensitivity" })],
  Ve.prototype,
  "mouseWheelScrollSensitivity",
  void 0,
);
lt([u({ type: Boolean, reflect: !0 })], Ve.prototype, "shadow", void 0);
lt([u({ type: Boolean, reflect: !0 })], Ve.prototype, "scrolled", void 0);
lt(
  [u({ type: Number, attribute: "scroll-pos" })],
  Ve.prototype,
  "scrollPos",
  null,
);
lt([U()], Ve.prototype, "_isDragging", void 0);
lt([U()], Ve.prototype, "_thumbHeight", void 0);
lt([U()], Ve.prototype, "_thumbY", void 0);
lt([U()], Ve.prototype, "_thumbVisible", void 0);
lt([U()], Ve.prototype, "_thumbFade", void 0);
lt([U()], Ve.prototype, "_thumbActive", void 0);
lt([fe(".content")], Ve.prototype, "_contentElement", void 0);
lt([fe(".scrollbar-thumb", !0)], Ve.prototype, "_scrollThumbElement", void 0);
lt([fe(".scrollable-container")], Ve.prototype, "_scrollableContainer", void 0);
lt([Se()], Ve.prototype, "_assignedElements", void 0);
Ve = lt([A("vscode-scrollable")], Ve);
var Be = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Kc = 10,
  vi = 22,
  pe = class extends R {
    set combobox(e) {
      this._opts.comboboxMode = e;
    }
    get combobox() {
      return this._opts.comboboxMode;
    }
    set disabled(e) {
      ((this._disabled = e),
        (this.ariaDisabled = e ? "true" : "false"),
        e === !0
          ? ((this._originalTabIndex = this.tabIndex), (this.tabIndex = -1))
          : ((this.tabIndex = this._originalTabIndex ?? 0),
            (this._originalTabIndex = void 0)),
        this.requestUpdate());
    }
    get disabled() {
      return this._disabled;
    }
    set filter(e) {
      let o = ["contains", "fuzzy", "startsWith", "startsWithPerTerm"],
        i;
      (o.includes(e)
        ? (i = e)
        : (this.warn(
            `Invalid filter: "${e}", fallback to default. Valid values are: "contains", "fuzzy", "startsWith", "startsWithPerm".`,
          ),
          (i = "fuzzy")),
        (this._opts.filterMethod = i));
    }
    get filter() {
      return this._opts.filterMethod;
    }
    set options(e) {
      this._opts.populate(e);
    }
    get options() {
      return this._opts.options.map(
        ({ label: e, value: o, description: i, selected: n, disabled: l }) => ({
          label: e,
          value: o,
          description: i,
          selected: n,
          disabled: l,
        }),
      );
    }
    constructor() {
      (super(),
        (this.creatable = !1),
        (this.label = ""),
        (this.invalid = !1),
        (this.focused = !1),
        (this.open = !1),
        (this.position = "below"),
        (this._prevXPos = 0),
        (this._prevYPos = 0),
        (this._opts = new Zc(this)),
        (this._firstUpdateCompleted = !1),
        (this._currentDescription = ""),
        (this._filter = "fuzzy"),
        (this._selectedIndexes = []),
        (this._options = []),
        (this._value = ""),
        (this._values = []),
        (this._isPlaceholderOptionActive = !1),
        (this._isBeingFiltered = !1),
        (this._optionListScrollPos = 0),
        (this._isHoverForbidden = !1),
        (this._disabled = !1),
        (this._originalTabIndex = void 0),
        (this._onMouseMove = () => {
          ((this._isHoverForbidden = !1),
            window.removeEventListener("mousemove", this._onMouseMove));
        }),
        (this._onOptionListScroll = (e) => {
          this._optionListScrollPos = e.detail;
        }),
        (this._onComponentKeyDown = (e) => {
          ([" ", "ArrowUp", "ArrowDown", "Escape"].includes(e.key) &&
            (e.stopPropagation(), e.preventDefault()),
            e.key === "Enter" && this._onEnterKeyDown(e),
            e.key === " " && this._onSpaceKeyDown(),
            e.key === "Escape" && this._onEscapeKeyDown(),
            e.key === "ArrowUp" && this._onArrowUpKeyDown(),
            e.key === "ArrowDown" && this._onArrowDownKeyDown());
        }),
        (this._onComponentFocus = () => {
          this.focused = !0;
        }),
        (this._onComponentBlur = () => {
          this.focused = !1;
        }),
        (this._handleWindowScroll = () => {
          let { x: e, y: o } = this.getBoundingClientRect();
          (e !== this._prevXPos || o !== this._prevYPos) && (this.open = !1);
        }),
        this.addEventListener("vsc-option-state-change", (e) => {
          (e.stopPropagation(),
            this._setStateFromSlottedElements(),
            this.requestUpdate());
        }));
    }
    connectedCallback() {
      (super.connectedCallback(),
        this.addEventListener("keydown", this._onComponentKeyDown),
        this.addEventListener("focus", this._onComponentFocus),
        this.addEventListener("blur", this._onComponentBlur),
        this._setAutoFocus());
    }
    disconnectedCallback() {
      (super.disconnectedCallback(),
        this.removeEventListener("keydown", this._onComponentKeyDown),
        this.removeEventListener("focus", this._onComponentFocus),
        this.removeEventListener("blur", this._onComponentBlur));
    }
    firstUpdated(e) {
      this._firstUpdateCompleted = !0;
    }
    willUpdate(e) {
      if (
        (e.has("required") &&
          this._firstUpdateCompleted &&
          this._manageRequired(),
        e.has("open") && this._firstUpdateCompleted)
      )
        if (this.open) {
          this._dropdownEl.showPopover();
          let { x: o, y: i } = this.getBoundingClientRect();
          ((this._prevXPos = o),
            (this._prevYPos = i),
            window.addEventListener("scroll", this._handleWindowScroll, {
              capture: !0,
            }),
            this._opts.activateDefault(),
            this._scrollActiveElementToTop());
        } else
          (this._dropdownEl.hidePopover(),
            window.removeEventListener("scroll", this._handleWindowScroll));
    }
    get _filteredOptions() {
      return !this.combobox || this._opts.filterPattern === ""
        ? this._options
        : k0(this._options, this._opts.filterPattern, this._filter);
    }
    _setAutoFocus() {
      this.hasAttribute("autofocus") &&
        (this.tabIndex < 0 && (this.tabIndex = 0),
        this.combobox
          ? this.updateComplete.then(() => {
              this.shadowRoot?.querySelector(".combobox-input").focus();
            })
          : this.updateComplete.then(() => {
              this.shadowRoot?.querySelector(".select-face").focus();
            }));
    }
    get _isSuggestedOptionVisible() {
      if (!(this.combobox && this.creatable)) return !1;
      let e = this._opts.getOptionByValue(this._opts.filterPattern) !== null,
        o = this._opts.filterPattern.length > 0;
      return !e && o;
    }
    _manageRequired() {}
    _setStateFromSlottedElements() {
      let e = this._assignedOptions ?? [];
      (this._opts.clear(),
        e.forEach((o) => {
          let { innerText: i, description: n, disabled: l } = o,
            a = typeof o.value == "string" ? o.value : i.trim(),
            s = o.selected ?? !1,
            r = {
              label: i.trim(),
              value: a,
              description: n,
              selected: s,
              disabled: l,
            };
          this._opts.add(r);
        }));
    }
    _createSuggestedOption() {
      let e = this._opts.numOptions,
        o = document.createElement("vscode-option");
      return (
        (o.value = this._opts.filterPattern),
        Ic(this._opts.filterPattern, o),
        this.appendChild(o),
        e
      );
    }
    _dispatchChangeEvent() {
      (this.dispatchEvent(new Event("change")),
        this.dispatchEvent(new Event("input")));
    }
    async _createAndSelectSuggestedOption() {}
    _toggleComboboxDropdown() {
      ((this._opts.filterPattern = ""), (this.open = !this.open));
    }
    _scrollActiveElementToTop() {
      this._optionListScrollPos = Math.floor(
        this._opts.relativeActiveIndex * vi,
      );
    }
    async _adjustOptionListScrollPos(e, o) {
      let i = this._opts.numOfVisibleOptions;
      if ((this._isSuggestedOptionVisible && (i += 1), i <= Kc)) return;
      ((this._isHoverForbidden = !0),
        window.addEventListener("mousemove", this._onMouseMove));
      let l = this._optionListScrollPos,
        a = o * vi,
        s = a >= l && a <= l + Kc * vi - vi;
      (e === "down" &&
        (s || (this._optionListScrollPos = o * vi - (Kc - 1) * vi)),
        e === "up" &&
          (s ||
            (this._optionListScrollPos = Math.floor(
              this._opts.relativeActiveIndex * vi,
            ))));
    }
    _onFaceClick() {
      this.open = !this.open;
    }
    _handleDropdownToggle(e) {
      this.open = e.newState === "open";
    }
    _onComboboxButtonClick() {
      this._toggleComboboxDropdown();
    }
    _onComboboxButtonKeyDown(e) {
      e.key === "Enter" && this._toggleComboboxDropdown();
    }
    _onOptionMouseOver(e) {
      if (this._isHoverForbidden) return;
      let o = e.target;
      o.matches(".option") &&
        (o.matches(".placeholder")
          ? ((this._isPlaceholderOptionActive = !0),
            (this._opts.activeIndex = -1))
          : ((this._isPlaceholderOptionActive = !1),
            (this._opts.activeIndex = +o.dataset.index)));
    }
    _onPlaceholderOptionMouseOut() {
      this._isPlaceholderOptionActive = !1;
    }
    _onNoOptionsClick(e) {
      e.stopPropagation();
    }
    _onEnterKeyDown(e) {
      ((this._isBeingFiltered = !1),
        e?.composedPath &&
          e
            .composedPath()
            .find((i) =>
              i.matches ? i.matches("vscode-button.button-accept") : !1,
            ));
    }
    _onSpaceKeyDown() {
      if (!this.open) {
        this.open = !0;
        return;
      }
    }
    _onArrowUpKeyDown() {
      if (this.open) {
        if (this._opts.activeIndex <= 0 && !(this.combobox && this.creatable))
          return;
        if (this._isPlaceholderOptionActive) {
          let e = this._opts.numOfVisibleOptions - 1;
          ((this._opts.activeIndex = e),
            (this._isPlaceholderOptionActive = !1));
        } else {
          let e = this._opts.prev();
          if (e !== null) {
            this._opts.activeIndex = e?.index ?? -1;
            let o = e?.filteredIndex ?? -1;
            o > -1 && this._adjustOptionListScrollPos("up", o);
          }
        }
      } else ((this.open = !0), this._opts.activateDefault());
    }
    _onArrowDownKeyDown() {
      let e = this._opts.numOfVisibleOptions,
        o = this._isSuggestedOptionVisible;
      if ((o && (e += 1), this.open)) {
        if (this._isPlaceholderOptionActive && this._opts.activeIndex === -1)
          return;
        let i = this._opts.next();
        if (o && i === null)
          ((this._isPlaceholderOptionActive = !0),
            this._adjustOptionListScrollPos("down", e - 1),
            (this._opts.activeIndex = -1));
        else if (i !== null) {
          let n = i?.filteredIndex ?? -1;
          ((this._opts.activeIndex = i?.index ?? -1),
            n > -1 && this._adjustOptionListScrollPos("down", n));
        }
      } else ((this.open = !0), this._opts.activateDefault());
    }
    _onEscapeKeyDown() {
      this.open = !1;
    }
    _onSlotChange() {
      (this._setStateFromSlottedElements(), this.requestUpdate());
    }
    _onComboboxInputFocus(e) {
      (e.target.select(),
        (this._isBeingFiltered = !1),
        (this._opts.filterPattern = ""));
    }
    _onComboboxInputBlur() {
      this._isBeingFiltered = !1;
    }
    _onComboboxInputInput(e) {
      ((this._isBeingFiltered = !0),
        (this._opts.filterPattern = e.target.value),
        (this._opts.activeIndex = -1),
        (this.open = !0));
    }
    _onComboboxInputClick() {
      ((this._isBeingFiltered = this._opts.filterPattern !== ""),
        (this.open = !0));
    }
    _onComboboxInputSpaceKeyDown(e) {
      e.key === " " && e.stopPropagation();
    }
    _onOptionClick(e) {
      this._isBeingFiltered = !1;
    }
    _renderCheckbox(e, o) {
      return y`<span class=${$({ "checkbox-icon": !0, checked: e })}>${O0}</span
      ><span class="option-label">${o}</span>`;
    }
    _renderOptions() {
      let e = this._opts.options;
      return y`
      <ul
        aria-label=${X(this.label ?? void 0)}
        aria-multiselectable=${X(this._opts.multiSelect ? "true" : void 0)}
        class="options"
        id="select-listbox"
        role="listbox"
        tabindex="-1"
        @click=${this._onOptionClick}
        @mouseover=${this._onOptionMouseOver}
      >
        ${D0(
          e,
          (o) => o.index,
          (o, i) => {
            if (!o.visible) return k;
            let n = o.index === this._opts.activeIndex && !o.disabled,
              l = this._opts.getIsIndexSelected(o.index),
              a = {
                active: n,
                disabled: o.disabled,
                option: !0,
                "single-select": !this._opts.multiSelect,
                "multi-select": this._opts.multiSelect,
                selected: l,
              },
              s =
                (o.ranges?.length ?? !1)
                  ? H0(o.label, o.ranges ?? [])
                  : o.label;
            return y`
              <li
                aria-selected=${l ? "true" : "false"}
                class=${$(a)}
                data-index=${o.index}
                data-filtered-index=${i}
                id=${`op-${o.index}`}
                role="option"
                tabindex="-1"
              >
                ${M0(
                  this._opts.multiSelect,
                  () => this._renderCheckbox(l, s),
                  () => s,
                )}
              </li>
            `;
          },
        )}
        ${this._renderPlaceholderOption(this._opts.numOfVisibleOptions < 1)}
      </ul>
    `;
    }
    _renderPlaceholderOption(e) {
      return this.combobox
        ? this._opts.getOptionByLabel(this._opts.filterPattern)
          ? k
          : this.creatable && this._opts.filterPattern.length > 0
            ? y`<li
        class=${$({ option: !0, placeholder: !0, active: this._isPlaceholderOptionActive })}
        @mouseout=${this._onPlaceholderOptionMouseOut}
      >
        Add "${this._opts.filterPattern}"
      </li>`
            : e
              ? y`<li class="no-options" @click=${this._onNoOptionsClick}>
            No options
          </li>`
              : k
        : k;
    }
    _renderDescription() {
      let e = this._opts.getActiveOption();
      if (!e) return k;
      let { description: o } = e;
      return o ? y`<div class="description">${o}</div>` : k;
    }
    _renderSelectFace() {
      return y`${k}`;
    }
    _renderComboboxFace() {
      return y`${k}`;
    }
    _renderDropdownControls() {
      return y`${k}`;
    }
    _renderDropdown() {
      let e = {
          dropdown: !0,
          multiple: this._opts.multiSelect,
          open: this.open,
        },
        o =
          this._isSuggestedOptionVisible || this._opts.numOfVisibleOptions === 0
            ? this._opts.numOfVisibleOptions + 1
            : this._opts.numOfVisibleOptions,
        i = Math.min(o * vi, Kc * vi),
        n = this.getBoundingClientRect(),
        l = {
          width: `${n.width}px`,
          left: `${n.left}px`,
          top: this.position === "below" ? `${n.top + n.height}px` : "unset",
          bottom:
            this.position === "below"
              ? "unset"
              : `${document.documentElement.clientHeight - n.top}px`,
        };
      return y`
      <div
        class=${$(e)}
        popover="auto"
        @toggle=${this._handleDropdownToggle}
        .style=${ze(l)}
      >
        ${this.position === "above" ? this._renderDescription() : k}
        <vscode-scrollable
          always-visible
          class="scrollable"
          min-thumb-size="40"
          tabindex="-1"
          @vsc-scrollable-scroll=${this._onOptionListScroll}
          .scrollPos=${this._optionListScrollPos}
          .style=${ze({ height: `${i}px` })}
        >
          ${this._renderOptions()} ${this._renderDropdownControls()}
        </vscode-scrollable>
        ${this.position === "below" ? this._renderDescription() : k}
      </div>
    `;
    }
  };
Be([u({ type: Boolean, reflect: !0 })], pe.prototype, "creatable", void 0);
Be([u({ type: Boolean, reflect: !0 })], pe.prototype, "combobox", null);
Be([u({ reflect: !0 })], pe.prototype, "label", void 0);
Be([u({ type: Boolean, reflect: !0 })], pe.prototype, "disabled", null);
Be([u({ type: Boolean, reflect: !0 })], pe.prototype, "invalid", void 0);
Be([u()], pe.prototype, "filter", null);
Be([u({ type: Boolean, reflect: !0 })], pe.prototype, "focused", void 0);
Be([u({ type: Boolean, reflect: !0 })], pe.prototype, "open", void 0);
Be([u({ type: Array })], pe.prototype, "options", null);
Be([u({ reflect: !0 })], pe.prototype, "position", void 0);
Be(
  [Se({ flatten: !0, selector: "vscode-option" })],
  pe.prototype,
  "_assignedOptions",
  void 0,
);
Be([fe(".dropdown", !0)], pe.prototype, "_dropdownEl", void 0);
Be([U()], pe.prototype, "_currentDescription", void 0);
Be([U()], pe.prototype, "_filter", void 0);
Be([U()], pe.prototype, "_filteredOptions", null);
Be([U()], pe.prototype, "_selectedIndexes", void 0);
Be([U()], pe.prototype, "_options", void 0);
Be([U()], pe.prototype, "_value", void 0);
Be([U()], pe.prototype, "_values", void 0);
Be([U()], pe.prototype, "_isPlaceholderOptionActive", void 0);
Be([U()], pe.prototype, "_isBeingFiltered", void 0);
Be([U()], pe.prototype, "_optionListScrollPos", void 0);
var Jc = [
  z,
  O`
    :host {
      display: inline-block;
      max-width: 100%;
      outline: none;
      position: relative;
      width: 320px;
    }

    .main-slot {
      display: none;
    }

    .select-face,
    .combobox-face {
      background-color: var(--vscode-settings-dropdownBackground, #313131);
      border-color: var(--vscode-settings-dropdownBorder, #3c3c3c);
      border-radius: 4px;
      border-style: solid;
      border-width: 1px;
      box-sizing: border-box;
      color: var(--vscode-settings-dropdownForeground, #cccccc);
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      line-height: 18px;
      position: relative;
      user-select: none;
      width: 100%;
    }

    :host([invalid]) .select-face,
    :host(:invalid) .select-face,
    :host([invalid]) .combobox-face,
    :host(:invalid) .combobox-face {
      background-color: var(--vscode-inputValidation-errorBackground, #5a1d1d);
      border-color: var(--vscode-inputValidation-errorBorder, #be1100);
    }

    .select-face {
      cursor: pointer;
      display: block;
      padding: 3px 4px;
    }

    .select-face .text {
      display: block;
      height: 18px;
      overflow: hidden;
      padding-right: 20px;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .select-face.multiselect {
      padding: 0;
    }

    .select-face-badge {
      background-color: var(--vscode-badge-background, #616161);
      border-radius: 2px;
      color: var(--vscode-badge-foreground, #f8f8f8);
      display: inline-block;
      flex-shrink: 0;
      font-size: 11px;
      line-height: 16px;
      margin: 2px;
      padding: 2px 3px;
      white-space: nowrap;
    }

    .select-face-badge.no-item {
      background-color: transparent;
      color: inherit;
    }

    .combobox-face {
      display: flex;
    }

    :host(:focus) .select-face,
    :host(:focus) .combobox-face,
    :host([focused]) .select-face,
    :host([focused]) .combobox-face {
      outline: none;
    }

    :host(:focus:not([open])) .select-face,
    :host(:focus:not([open])) .combobox-face,
    :host([focused]:not([open])) .select-face,
    :host([focused]:not([open])) .combobox-face {
      border-color: var(--vscode-focusBorder, #0078d4);
    }

    .combobox-input {
      background-color: transparent;
      box-sizing: border-box;
      border: 0;
      color: var(--vscode-foreground, #cccccc);
      display: block;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      line-height: 16px;
      padding: 4px;
      width: 100%;
    }

    .combobox-input:focus {
      outline: none;
    }

    .combobox-button {
      align-items: center;
      background-color: transparent;
      border: 0;
      border-radius: 2px;
      box-sizing: content-box;
      color: var(--vscode-foreground, #cccccc);
      cursor: pointer;
      display: flex;
      flex-shrink: 0;
      height: 16px;
      justify-content: center;
      margin: 1px 1px 0 0;
      padding: 3px;
      width: 22px;
    }

    .combobox-button:hover,
    .combobox-button:focus-visible {
      background-color: var(
        --vscode-toolbar-hoverBackground,
        rgba(90, 93, 94, 0.31)
      );
      outline-style: dashed;
      outline-color: var(--vscode-toolbar-hoverOutline, transparent);
    }

    .combobox-button:focus-visible {
      outline: none;
    }

    .icon {
      color: var(--vscode-foreground, #cccccc);
      display: block;
      height: 14px;
      pointer-events: none;
      width: 14px;
    }

    .select-face .icon {
      position: absolute;
      right: 6px;
      top: 5px;
    }

    .icon svg {
      color: var(--vscode-foreground, #cccccc);
      height: 100%;
      width: 100%;
    }

    .dropdown {
      background-color: var(--vscode-settings-dropdownBackground, #313131);
      border-color: var(--vscode-settings-dropdownListBorder, #454545);
      border-radius: 4px;
      border-style: solid;
      border-width: 1px;
      bottom: unset;
      box-shadow: 0 2px 8px var(--vscode-widget-shadow, rgba(0, 0, 0, 0.36));
      box-sizing: border-box;
      display: none;
      padding: 0;
      right: unset;
    }

    .dropdown.open {
      display: block;
    }

    :host([position='above']) .dropdown {
      bottom: 26px;
      padding-bottom: 0;
      padding-top: 2px;
      top: unset;
    }

    .scrollable {
      display: block;
      max-height: 222px;
      margin: 0;
      outline: none;
      overflow: hidden;
    }

    .options {
      box-sizing: border-box;
      cursor: pointer;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .option {
      box-sizing: border-box;
      color: var(--vscode-foreground, #cccccc);
      cursor: pointer;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      height: 22px;
      line-height: 20px;
      min-height: calc(var(--vscode-font-size) * 1.3);
      padding: 1px 3px;
      user-select: none;
      outline-color: transparent;
      outline-offset: -1px;
      outline-style: solid;
      outline-width: 1px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    .option.single-select {
      display: block;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    .option.multi-select {
      align-items: center;
      display: flex;
    }

    .option b {
      color: var(--vscode-list-highlightForeground, #2aaaff);
    }

    .option.active b {
      color: var(--vscode-list-focusHighlightForeground, #2aaaff);
    }

    .option:not(.disabled):hover {
      background-color: var(--vscode-list-hoverBackground, #2a2d2e);
      color: var(--vscode-list-hoverForeground, #ffffff);
    }

    :host-context(body[data-vscode-theme-kind='vscode-high-contrast'])
      .option:hover,
    :host-context(body[data-vscode-theme-kind='vscode-high-contrast-light'])
      .option:hover {
      outline-style: dotted;
      outline-color: var(--vscode-list-focusOutline, #0078d4);
      outline-width: 1px;
    }

    .option.disabled {
      cursor: not-allowed;
      opacity: 0.4;
    }

    .option.active,
    .option.active:hover {
      background-color: var(--vscode-list-activeSelectionBackground, #04395e);
      color: var(--vscode-list-activeSelectionForeground, #ffffff);
      outline-color: var(--vscode-list-activeSelectionBackground, #04395e);
      outline-style: solid;
      outline-width: 1px;
    }

    .no-options {
      align-items: center;
      border-color: transparent;
      border-style: solid;
      border-width: 1px;
      color: var(--vscode-foreground, #cccccc);
      cursor: default;
      display: flex;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      line-height: 18px;
      min-height: calc(var(--vscode-font-size) * 1.3);
      opacity: 0.85;
      padding: 1px 3px;
      user-select: none;
    }

    .placeholder {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .placeholder span {
      font-weight: bold;
    }

    .placeholder:not(.disabled):hover {
      color: var(--vscode-list-activeSelectionForeground, #ffffff);
    }

    :host-context(body[data-vscode-theme-kind='vscode-high-contrast'])
      .option.active,
    :host-context(body[data-vscode-theme-kind='vscode-high-contrast-light'])
      .option.active:hover {
      outline-color: var(--vscode-list-focusOutline, #0078d4);
      outline-style: dashed;
    }

    .option-label {
      display: block;
      overflow: hidden;
      pointer-events: none;
      text-overflow: ellipsis;
      white-space: nowrap;
      width: 100%;
    }

    .dropdown.multiple .option.selected {
      background-color: var(--vscode-list-hoverBackground, #2a2d2e);
      outline-color: var(--vscode-list-hoverBackground, #2a2d2e);
    }

    .dropdown.multiple .option.selected.active {
      background-color: var(--vscode-list-activeSelectionBackground, #04395e);
      color: var(--vscode-list-activeSelectionForeground, #ffffff);
      outline-color: var(--vscode-list-activeSelectionBackground, #04395e);
    }

    .checkbox-icon {
      align-items: center;
      background-color: var(--vscode-checkbox-background, #313131);
      border-radius: 2px;
      border: 1px solid var(--vscode-checkbox-border);
      box-sizing: border-box;
      color: var(--vscode-checkbox-foreground);
      display: flex;
      flex-basis: 15px;
      flex-shrink: 0;
      height: 15px;
      justify-content: center;
      margin-right: 5px;
      overflow: hidden;
      position: relative;
      width: 15px;
    }

    .checkbox-icon svg {
      display: none;
      height: 13px;
      width: 13px;
    }

    .checkbox-icon.checked svg {
      display: block;
    }

    .dropdown-controls {
      display: flex;
      justify-content: flex-end;
      padding: 4px;
    }

    .dropdown-controls :not(:last-child) {
      margin-right: 4px;
    }

    .action-icon {
      align-items: center;
      background-color: transparent;
      border: 0;
      color: var(--vscode-foreground, #cccccc);
      cursor: pointer;
      display: flex;
      height: 24px;
      justify-content: center;
      padding: 0;
      width: 24px;
    }

    .action-icon:focus {
      outline: none;
    }

    .action-icon:focus-visible {
      outline: 1px solid var(--vscode-focusBorder, #0078d4);
      outline-offset: -1px;
    }

    .description {
      border-color: var(--vscode-settings-dropdownBorder, #3c3c3c);
      border-style: solid;
      border-width: 1px 0 0;
      color: var(--vscode-foreground, #cccccc);
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      line-height: 1.3;
      padding: 6px 4px;
      word-wrap: break-word;
    }

    :host([position='above']) .description {
      border-width: 0 0 1px;
    }
  `,
];
var L0 = Jc;
var Fn = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  io = class extends pe {
    set selectedIndexes(e) {
      this._opts.selectedIndexes = e;
    }
    get selectedIndexes() {
      return this._opts.selectedIndexes;
    }
    set value(e) {
      ((this._opts.multiSelectValue = e),
        this._opts.selectedIndexes.length > 0
          ? (this._requestedValueToSetLater = [])
          : (this._requestedValueToSetLater = Array.isArray(e) ? e : [e]),
        this._setFormValue(),
        this._manageRequired());
    }
    get value() {
      return this._opts.multiSelectValue;
    }
    get form() {
      return this._internals.form;
    }
    get type() {
      return "select-multiple";
    }
    get validity() {
      return this._internals.validity;
    }
    get validationMessage() {
      return this._internals.validationMessage;
    }
    get willValidate() {
      return this._internals.willValidate;
    }
    checkValidity() {
      return this._internals.checkValidity();
    }
    reportValidity() {
      return this._internals.reportValidity();
    }
    selectAll() {
      this._opts.selectAll();
    }
    selectNone() {
      this._opts.selectNone();
    }
    constructor() {
      (super(),
        (this.defaultValue = []),
        (this.required = !1),
        (this.name = void 0),
        (this._requestedValueToSetLater = []),
        (this._onOptionClick = (e) => {
          let i = e
            .composedPath()
            .find((a) => ("matches" in a ? a.matches("li.option") : !1));
          if (!i) return;
          if (i.classList.contains("placeholder")) {
            this._createAndSelectSuggestedOption();
            return;
          }
          let l = Number(i.dataset.index);
          (this._opts.toggleOptionSelected(l),
            this._setFormValue(),
            this._manageRequired(),
            this._dispatchChangeEvent());
        }),
        (this._opts.multiSelect = !0),
        (this._internals = this.attachInternals()));
    }
    connectedCallback() {
      (super.connectedCallback(),
        this.updateComplete.then(() => {
          (this._setDefaultValue(), this._manageRequired());
        }));
    }
    formResetCallback() {
      this.updateComplete.then(() => {
        this.value = this.defaultValue;
      });
    }
    formStateRestoreCallback(e, o) {
      let i = Array.from(e.entries()).map((n) => String(n[1]));
      this.updateComplete.then(() => {
        this.value = i;
      });
    }
    _setDefaultValue() {
      if (Array.isArray(this.defaultValue) && this.defaultValue.length > 0) {
        let e = this.defaultValue.map((o) => String(o));
        this.value = e;
      }
    }
    _dispatchChangeEvent() {
      super._dispatchChangeEvent();
    }
    _onFaceClick() {
      (super._onFaceClick(), (this._opts.activeIndex = 0));
    }
    _toggleComboboxDropdown() {
      (super._toggleComboboxDropdown(), (this._opts.activeIndex = -1));
    }
    _manageRequired() {
      let { value: e } = this;
      e.length === 0 && this.required
        ? this._internals.setValidity(
            { valueMissing: !0 },
            "Please select an item in the list.",
            this._faceElement,
          )
        : this._internals.setValidity({});
    }
    _setFormValue() {
      let e = new FormData();
      (this._values.forEach((o) => {
        e.append(this.name ?? "", o);
      }),
        this._internals.setFormValue(e));
    }
    async _createAndSelectSuggestedOption() {
      super._createAndSelectSuggestedOption();
      let e = this._createSuggestedOption();
      (await this.updateComplete,
        (this.selectedIndexes = [...this.selectedIndexes, e]),
        this._dispatchChangeEvent());
      let o = new CustomEvent("vsc-multi-select-create-option", {
        detail: { value: this._opts.getOptionByIndex(e)?.value ?? "" },
      });
      (this.dispatchEvent(o),
        (this.open = !1),
        (this._isPlaceholderOptionActive = !1));
    }
    _onSlotChange() {
      (super._onSlotChange(),
        this._requestedValueToSetLater.length > 0 &&
          (this._opts.expandMultiSelection(this._requestedValueToSetLater),
          (this._requestedValueToSetLater =
            this._requestedValueToSetLater.filter(
              (e) => this._opts.findOptionIndex(e) === -1,
            ))));
    }
    _onEnterKeyDown(e) {
      (super._onEnterKeyDown(e),
        this.open
          ? this._isPlaceholderOptionActive
            ? this._createAndSelectSuggestedOption()
            : (this._opts.toggleActiveMultiselectOption(),
              this._setFormValue(),
              this._manageRequired(),
              this._dispatchChangeEvent())
          : ((this._opts.filterPattern = ""), (this.open = !0)));
    }
    _onMultiAcceptClick() {
      this.open = !1;
    }
    _onMultiDeselectAllClick() {
      ((this._opts.selectedIndexes = []),
        (this._values = []),
        (this._options = this._options.map((e) => ({ ...e, selected: !1 }))),
        this._manageRequired(),
        this._dispatchChangeEvent());
    }
    _onMultiSelectAllClick() {
      ((this._opts.selectedIndexes = []),
        (this._values = []),
        (this._options = this._options.map((e) => ({ ...e, selected: !0 }))),
        this._options.forEach((e, o) => {
          (this._selectedIndexes.push(o),
            this._values.push(e.value),
            this._dispatchChangeEvent());
        }),
        this._setFormValue(),
        this._manageRequired());
    }
    _onComboboxInputBlur() {
      (super._onComboboxInputBlur(), (this._opts.filterPattern = ""));
    }
    _renderLabel() {
      return this._opts.selectedIndexes.length === 0
        ? y`<span class="select-face-badge no-item">0 Selected</span>`
        : y`<span class="select-face-badge"
          >${this._opts.selectedIndexes.length} Selected</span
        >`;
    }
    _renderComboboxFace() {
      let e = this._opts.activeIndex > -1 ? `op-${this._opts.activeIndex}` : "",
        o = this.open ? "true" : "false";
      return y`
      <div class="combobox-face face">
        ${this._opts.multiSelect ? this._renderLabel() : k}
        <input
          aria-activedescendant=${e}
          aria-autocomplete="list"
          aria-controls="select-listbox"
          aria-expanded=${o}
          aria-haspopup="listbox"
          aria-label=${X(this.label)}
          class="combobox-input"
          role="combobox"
          spellcheck="false"
          type="text"
          autocomplete="off"
          .value=${this._opts.filterPattern}
          @focus=${this._onComboboxInputFocus}
          @blur=${this._onComboboxInputBlur}
          @input=${this._onComboboxInputInput}
          @click=${this._onComboboxInputClick}
          @keydown=${this._onComboboxInputSpaceKeyDown}
        />
        <button
          aria-label="Open the list of options"
          class="combobox-button"
          type="button"
          @click=${this._onComboboxButtonClick}
          @keydown=${this._onComboboxButtonKeyDown}
          tabindex="-1"
        >
          ${sa}
        </button>
      </div>
    `;
    }
    _renderSelectFace() {
      let e = this._opts.activeIndex > -1 ? `op-${this._opts.activeIndex}` : "",
        o = this.open ? "true" : "false";
      return y`
      <div
        aria-activedescendant=${X(this._opts.multiSelect ? void 0 : e)}
        aria-controls="select-listbox"
        aria-expanded=${X(this._opts.multiSelect ? void 0 : o)}
        aria-haspopup="listbox"
        aria-label=${X(this.label ?? void 0)}
        class="select-face face multiselect"
        @click=${this._onFaceClick}
        .tabIndex=${this.disabled ? -1 : 0}
      >
        ${this._renderLabel()} ${sa}
      </div>
    `;
    }
    _renderDropdownControls() {
      return this._filteredOptions.length > 0
        ? y`
          <div class="dropdown-controls">
            <button
              type="button"
              @click=${this._onMultiSelectAllClick}
              title="Select all"
              class="action-icon"
              id="select-all"
            >
              <vscode-icon name="checklist"></vscode-icon>
            </button>
            <button
              type="button"
              @click=${this._onMultiDeselectAllClick}
              title="Deselect all"
              class="action-icon"
              id="select-none"
            >
              <vscode-icon name="clear-all"></vscode-icon>
            </button>
            <vscode-button
              class="button-accept"
              @click=${this._onMultiAcceptClick}
              >OK</vscode-button
            >
          </div>
        `
        : y`${k}`;
    }
    render() {
      return y`
      <div class="multi-select">
        <slot class="main-slot" @slotchange=${this._onSlotChange}></slot>
        ${this.combobox ? this._renderComboboxFace() : this._renderSelectFace()}
        ${this._renderDropdown()}
      </div>
    `;
    }
  };
io.styles = L0;
io.shadowRootOptions = { ...Ge.shadowRootOptions, delegatesFocus: !0 };
io.formAssociated = !0;
Fn(
  [u({ type: Array, attribute: "default-value" })],
  io.prototype,
  "defaultValue",
  void 0,
);
Fn([u({ type: Boolean, reflect: !0 })], io.prototype, "required", void 0);
Fn([u({ reflect: !0 })], io.prototype, "name", void 0);
Fn([u({ type: Array, attribute: !1 })], io.prototype, "selectedIndexes", null);
Fn([u({ type: Array })], io.prototype, "value", null);
Fn([fe(".face")], io.prototype, "_faceElement", void 0);
io = Fn([A("vscode-multi-select")], io);
var Ez = T({
  tagName: "vscode-multi-select",
  elementClass: io,
  react: q0.default,
  displayName: "VscodeMultiSelect",
  events: {
    onChange: "change",
    onInvalid: "invalid",
    onVscMultiSelectCreateOption: "vsc-multi-select-create-option",
  },
});
var $0 = M(I(), 1);
var jE = T({
    tagName: "vscode-option",
    elementClass: Qo,
    react: $0.default,
    displayName: "VscodeOption",
  }),
  ks = jE;
var j0 = M(I(), 1);
var GE = [
    z,
    O`
    :host {
      display: block;
      height: 2px;
      width: 100%;
      outline: none;
    }

    .container {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }

    .track {
      position: absolute;
      inset: 0;
      background: transparent;
    }

    .indicator {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      height: 100%;
      background: var(--vscode-progressBar-background, #0078d4);
      will-change: transform, width, left;
    }

    /* Determinate mode: width is set inline via style attribute */
    .discrete .indicator {
      transition: width 100ms linear;
    }

    /* Indeterminate mode: VS Code style progress bit */
    .infinite .indicator {
      width: 2%;
      animation-name: progress;
      animation-duration: 4s;
      animation-iteration-count: infinite;
      animation-timing-function: linear;
      transform: translate3d(0px, 0px, 0px);
    }

    /* Long running: reduce GPU pressure using stepped animation */
    .infinite.infinite-long-running .indicator {
      animation-timing-function: steps(100);
    }

    /* Keyframes adapted from VS Code */
    @keyframes progress {
      from {
        transform: translateX(0%) scaleX(1);
      }
      50% {
        transform: translateX(2500%) scaleX(3);
      }
      to {
        transform: translateX(4900%) scaleX(1);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .discrete .indicator {
        transition: none;
      }
      .infinite .indicator,
      .infinite-long-running .indicator {
        animation: none;
        width: 100%;
      }
    }
  `,
  ],
  I0 = GE;
var Xn = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Ao = class extends R {
    constructor() {
      (super(...arguments),
        (this.ariaLabel = "Loading"),
        (this.max = 100),
        (this.indeterminate = !1),
        (this.longRunningThreshold = 15e3),
        (this._longRunning = !1));
    }
    get _isDeterminate() {
      return (
        !this.indeterminate &&
        typeof this.value == "number" &&
        isFinite(this.value)
      );
    }
    connectedCallback() {
      (super.connectedCallback(), this._maybeStartLongRunningTimer());
    }
    disconnectedCallback() {
      (super.disconnectedCallback(), this._clearLongRunningTimer());
    }
    willUpdate() {
      this._maybeStartLongRunningTimer();
    }
    render() {
      let e = this.max > 0 ? this.max : 100,
        o = this._isDeterminate ? Math.min(Math.max(this.value ?? 0, 0), e) : 0,
        i = this._isDeterminate ? (o / e) * 100 : 0,
        n = {
          container: !0,
          discrete: this._isDeterminate,
          infinite: !this._isDeterminate,
          "infinite-long-running": this._longRunning && !this._isDeterminate,
        };
      return y`
      <div
        class=${$(n)}
        part="container"
        role="progressbar"
        aria-label=${this.ariaLabel}
        aria-valuemin="0"
        aria-valuemax=${String(e)}
        aria-valuenow=${X(this._isDeterminate ? String(Math.round(o)) : void 0)}
      >
        <div class="track" part="track"></div>
        <div
          class="indicator"
          part="indicator"
          .style=${ze({ width: this._isDeterminate ? `${i}%` : void 0 })}
        ></div>
      </div>
    `;
    }
    _maybeStartLongRunningTimer() {
      if (!(
        !this._isDeterminate &&
        this.longRunningThreshold > 0 &&
        this.isConnected
      )) {
        (this._clearLongRunningTimer(), (this._longRunning = !1));
        return;
      }
      this._longRunningHandle ||
        (this._longRunningHandle = setTimeout(() => {
          ((this._longRunning = !0),
            (this._longRunningHandle = void 0),
            this.requestUpdate());
        }, this.longRunningThreshold));
    }
    _clearLongRunningTimer() {
      this._longRunningHandle &&
        (clearTimeout(this._longRunningHandle),
        (this._longRunningHandle = void 0));
    }
  };
Ao.styles = I0;
Xn(
  [u({ reflect: !0, attribute: "aria-label" })],
  Ao.prototype,
  "ariaLabel",
  void 0,
);
Xn([u({ type: Number, reflect: !0 })], Ao.prototype, "value", void 0);
Xn([u({ type: Number, reflect: !0 })], Ao.prototype, "max", void 0);
Xn([u({ type: Boolean, reflect: !0 })], Ao.prototype, "indeterminate", void 0);
Xn(
  [u({ type: Number, attribute: "long-running-threshold" })],
  Ao.prototype,
  "longRunningThreshold",
  void 0,
);
Xn([U()], Ao.prototype, "_longRunning", void 0);
Ao = Xn([A("vscode-progress-bar")], Ao);
var jz = T({
  tagName: "vscode-progress-bar",
  elementClass: Ao,
  react: j0.default,
  displayName: "VscodeProgressBar",
});
var Y0 = M(I(), 1);
var YE = [
    z,
    O`
    :host {
      display: block;
      height: 28px;
      margin: 0;
      outline: none;
      width: 28px;
    }

    .progress {
      height: 100%;
      width: 100%;
    }

    .background {
      fill: none;
      stroke: transparent;
      stroke-width: 2px;
    }

    .indeterminate-indicator-1 {
      fill: none;
      stroke: var(--vscode-progressBar-background, #0078d4);
      stroke-width: 2px;
      stroke-linecap: square;
      transform-origin: 50% 50%;
      transform: rotate(-90deg);
      transition: all 0.2s ease-in-out;
      animation: spin-infinite 2s linear infinite;
    }

    @keyframes spin-infinite {
      0% {
        stroke-dasharray: 0.01px 43.97px;
        transform: rotate(0deg);
      }
      50% {
        stroke-dasharray: 21.99px 21.99px;
        transform: rotate(450deg);
      }
      100% {
        stroke-dasharray: 0.01px 43.97px;
        transform: rotate(1080deg);
      }
    }
  `,
  ],
  G0 = YE;
var Wc = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  nn = class extends R {
    constructor() {
      (super(...arguments),
        (this.ariaLabel = "Loading"),
        (this.ariaLive = "assertive"),
        (this.role = "alert"));
    }
    render() {
      return y`<svg class="progress" part="progress" viewBox="0 0 16 16">
      <circle
        class="background"
        part="background"
        cx="8px"
        cy="8px"
        r="7px"
      ></circle>
      <circle
        class="indeterminate-indicator-1"
        part="indeterminate-indicator-1"
        cx="8px"
        cy="8px"
        r="7px"
      ></circle>
    </svg>`;
    }
  };
nn.styles = G0;
Wc(
  [u({ reflect: !0, attribute: "aria-label" })],
  nn.prototype,
  "ariaLabel",
  void 0,
);
Wc(
  [u({ reflect: !0, attribute: "aria-live" })],
  nn.prototype,
  "ariaLive",
  void 0,
);
Wc([u({ reflect: !0 })], nn.prototype, "role", void 0);
nn = Wc([A("vscode-progress-ring")], nn);
var oV = T({
  tagName: "vscode-progress-ring",
  elementClass: nn,
  react: Y0.default,
  displayName: "VscodeProgressRing",
});
var X0 = M(I(), 1);
var FE = [
    z,
    Yc,
    O`
    :host(:invalid) .icon,
    :host([invalid]) .icon {
      background-color: var(--vscode-inputValidation-errorBackground, #5a1d1d);
      border-color: var(--vscode-inputValidation-errorBorder, #be1100);
    }

    .icon {
      border-radius: 9px;
    }

    .icon.checked:before {
      background-color: currentColor;
      border-radius: 4px;
      content: '';
      height: 8px;
      left: 50%;
      margin: -4px 0 0 -4px;
      position: absolute;
      top: 50%;
      width: 8px;
    }

    :host(:focus):host(:not([disabled])) .icon {
      outline: 1px solid var(--vscode-focusBorder, #0078d4);
      outline-offset: -1px;
    }
  `,
  ],
  F0 = FE;
var no = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Je = class extends Gc(jn) {
    get form() {
      return this._internals.form;
    }
    get validity() {
      return this._internals.validity;
    }
    get validationMessage() {
      return this._internals.validationMessage;
    }
    get willValidate() {
      return this._internals.willValidate;
    }
    constructor() {
      (super(),
        (this.autofocus = !1),
        (this.checked = !1),
        (this.defaultChecked = !1),
        (this.invalid = !1),
        (this.name = ""),
        (this.type = "radio"),
        (this.value = ""),
        (this.disabled = !1),
        (this.required = !1),
        (this.tabIndex = 0),
        (this._slottedText = ""),
        (this._handleClick = () => {
          this.disabled ||
            this.checked ||
            (this._checkButton(),
            this._handleValueChange(),
            this.dispatchEvent(new Event("change", { bubbles: !0 })));
        }),
        (this._handleKeyDown = (e) => {
          !this.disabled &&
            (e.key === "Enter" || e.key === " ") &&
            (e.preventDefault(),
            e.key === " " &&
              !this.checked &&
              ((this.checked = !0),
              this._handleValueChange(),
              this.dispatchEvent(new Event("change", { bubbles: !0 }))),
            e.key === "Enter" && this._internals.form?.requestSubmit());
        }),
        (this._internals = this.attachInternals()),
        this.addEventListener("keydown", this._handleKeyDown),
        this.addEventListener("click", this._handleClick));
    }
    connectedCallback() {
      (super.connectedCallback(), this._handleValueChange());
    }
    update(e) {
      (super.update(e),
        e.has("checked") && this._handleValueChange(),
        e.has("required") && this._handleValueChange());
    }
    checkValidity() {
      return this._internals.checkValidity();
    }
    reportValidity() {
      return this._internals.reportValidity();
    }
    formResetCallback() {
      (this._getRadios().forEach((o) => {
        o.checked = o.defaultChecked;
      }),
        this.updateComplete.then(() => {
          this._handleValueChange();
        }));
    }
    formStateRestoreCallback(e, o) {
      this.value === e && e !== "" && (this.checked = !0);
    }
    setComponentValidity(e) {
      e
        ? this._internals.setValidity({})
        : this._internals.setValidity(
            { valueMissing: !0 },
            "Please select one of these options.",
            this._inputEl,
          );
    }
    _getRadios() {
      let e = this.getRootNode({ composed: !1 });
      if (!e) return [];
      let o = e.querySelectorAll(`vscode-radio[name="${this.name}"]`);
      return Array.from(o);
    }
    _uncheckOthers(e) {
      e.forEach((o) => {
        o !== this && (o.checked = !1);
      });
    }
    _checkButton() {
      let e = this._getRadios();
      ((this.checked = !0),
        e.forEach((o) => {
          o !== this && (o.checked = !1);
        }));
    }
    _setGroupValidity(e, o) {
      this.updateComplete.then(() => {
        e.forEach((i) => {
          i.setComponentValidity(o);
        });
      });
    }
    _setActualFormValue() {
      let e = "";
      (this.checked ? (e = this.value ? this.value : "on") : (e = null),
        this._internals.setFormValue(e));
    }
    _handleValueChange() {
      let e = this._getRadios(),
        o = e.some((i) => i.required);
      if ((this._setActualFormValue(), this.checked))
        (this._uncheckOthers(e), this._setGroupValidity(e, !0));
      else {
        let i = !!e.find((l) => l.checked),
          n = o && !i;
        this._setGroupValidity(e, !n);
      }
    }
    render() {
      let e = $({ icon: !0, checked: this.checked }),
        o = $({ "label-inner": !0, "is-slot-empty": this._slottedText === "" });
      return y`
      <div class="wrapper">
        <input
          ?autofocus=${this.autofocus}
          id="input"
          class="radio"
          type="checkbox"
          ?checked=${this.checked}
          value=${this.value}
          tabindex=${this.tabIndex}
        />
        <div class=${e}></div>
        <label for="input" class="label" @click=${this._handleClick}>
          <span class=${o}>
            ${this._renderLabelAttribute()}
            <slot @slotchange=${this._handleSlotChange}></slot>
          </span>
        </label>
      </div>
    `;
    }
  };
Je.styles = F0;
Je.formAssociated = !0;
Je.shadowRootOptions = { ...Ge.shadowRootOptions, delegatesFocus: !0 };
no([u({ type: Boolean, reflect: !0 })], Je.prototype, "autofocus", void 0);
no([u({ type: Boolean, reflect: !0 })], Je.prototype, "checked", void 0);
no(
  [u({ type: Boolean, reflect: !0, attribute: "default-checked" })],
  Je.prototype,
  "defaultChecked",
  void 0,
);
no([u({ type: Boolean, reflect: !0 })], Je.prototype, "invalid", void 0);
no([u({ reflect: !0 })], Je.prototype, "name", void 0);
no([u()], Je.prototype, "type", void 0);
no([u()], Je.prototype, "value", void 0);
no([u({ type: Boolean, reflect: !0 })], Je.prototype, "disabled", void 0);
no([u({ type: Boolean, reflect: !0 })], Je.prototype, "required", void 0);
no([u({ type: Number, reflect: !0 })], Je.prototype, "tabIndex", void 0);
no([U()], Je.prototype, "_slottedText", void 0);
no([fe("#input")], Je.prototype, "_inputEl", void 0);
Je = no([A("vscode-radio")], Je);
var yV = T({
  tagName: "vscode-radio",
  elementClass: Je,
  react: X0.default,
  displayName: "VscodeRadio",
  events: { onChange: "change", onInvalid: "invalid" },
});
var Q0 = M(I(), 1);
var XE = [
    z,
    O`
    :host {
      display: block;
    }

    .wrapper {
      display: flex;
      flex-wrap: wrap;
    }

    :host([variant='vertical']) .wrapper {
      display: block;
    }

    ::slotted(vscode-radio) {
      margin-right: 20px;
    }

    ::slotted(vscode-radio:last-child) {
      margin-right: 0;
    }

    :host([variant='vertical']) ::slotted(vscode-radio) {
      display: block;
      margin-bottom: 15px;
    }

    :host([variant='vertical']) ::slotted(vscode-radio:last-child) {
      margin-bottom: 0;
    }
  `,
  ],
  P0 = XE;
var ca = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Zo = class extends R {
    constructor() {
      (super(),
        (this.variant = "horizontal"),
        (this.role = "radiogroup"),
        (this._focusedRadio = -1),
        (this._checkedRadio = -1),
        (this._firstContentLoaded = !1),
        (this._handleKeyDown = (e) => {
          let { key: o } = e;
          (["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"].includes(o) &&
            e.preventDefault(),
            (o === "ArrowRight" || o === "ArrowDown") && this._checkNext(),
            (o === "ArrowLeft" || o === "ArrowUp") && this._checkPrev());
        }),
        this.addEventListener("keydown", this._handleKeyDown));
    }
    _uncheckPreviousChecked(e, o) {
      (e !== -1 && (this._radios[e].checked = !1),
        o !== -1 && (this._radios[o].tabIndex = -1));
    }
    _afterCheck() {
      ((this._focusedRadio = this._checkedRadio),
        (this._radios[this._checkedRadio].checked = !0),
        (this._radios[this._checkedRadio].tabIndex = 0),
        this._radios[this._checkedRadio].focus());
    }
    _checkPrev() {
      let e = this._radios.findIndex((n) => n.checked),
        o = this._radios.findIndex((n) => n.focused),
        i = o !== -1 ? o : e;
      (this._uncheckPreviousChecked(e, o),
        i === -1
          ? (this._checkedRadio = this._radios.length - 1)
          : i - 1 >= 0
            ? (this._checkedRadio = i - 1)
            : (this._checkedRadio = this._radios.length - 1),
        this._afterCheck());
    }
    _checkNext() {
      let e = this._radios.findIndex((n) => n.checked),
        o = this._radios.findIndex((n) => n.focused),
        i = o !== -1 ? o : e;
      (this._uncheckPreviousChecked(e, o),
        i === -1
          ? (this._checkedRadio = 0)
          : i + 1 < this._radios.length
            ? (this._checkedRadio = i + 1)
            : (this._checkedRadio = 0),
        this._afterCheck());
    }
    _handleChange(e) {
      let o = this._radios.findIndex((i) => i === e.target);
      o !== -1 &&
        (this._focusedRadio !== -1 &&
          (this._radios[this._focusedRadio].tabIndex = -1),
        this._checkedRadio !== -1 &&
          this._checkedRadio !== o &&
          (this._radios[this._checkedRadio].checked = !1),
        (this._focusedRadio = o),
        (this._checkedRadio = o),
        (this._radios[o].tabIndex = 0));
    }
    _handleSlotChange() {
      if (!this._firstContentLoaded) {
        let o = this._radios.findIndex((i) => i.autofocus);
        (o > -1 && (this._focusedRadio = o), (this._firstContentLoaded = !0));
      }
      let e = -1;
      (this._radios.forEach((o, i) => {
        (this._focusedRadio > -1
          ? (o.tabIndex = i === this._focusedRadio ? 0 : -1)
          : (o.tabIndex = i === 0 ? 0 : -1),
          o.defaultChecked &&
            (e > -1 && (this._radios[e].defaultChecked = !1), (e = i)));
      }),
        e > -1 && (this._radios[e].checked = !0));
    }
    render() {
      return y`
      <div class="wrapper">
        <slot
          @slotchange=${this._handleSlotChange}
          @change=${this._handleChange}
        ></slot>
      </div>
    `;
    }
  };
Zo.styles = P0;
ca([u({ reflect: !0 })], Zo.prototype, "variant", void 0);
ca([u({ reflect: !0 })], Zo.prototype, "role", void 0);
ca([Se({ selector: "vscode-radio" })], Zo.prototype, "_radios", void 0);
ca([U()], Zo.prototype, "_focusedRadio", void 0);
ca([U()], Zo.prototype, "_checkedRadio", void 0);
Zo = ca([A("vscode-radio-group")], Zo);
var NV = T({
  tagName: "vscode-radio-group",
  elementClass: Zo,
  react: Q0.default,
  displayName: "VscodeRadioGroup",
  events: { onChange: "change" },
});
var Z0 = M(I(), 1);
var kV = T({
  tagName: "vscode-scrollable",
  elementClass: Ve,
  react: Z0.default,
  displayName: "VscodeScrollable",
});
var J0 = M(I(), 1);
var K0 = Jc;
var Pn = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  lo = class extends pe {
    set selectedIndex(e) {
      this._opts.selectedIndex = e;
      let o = this._opts.getOptionByIndex(e);
      o
        ? ((this._opts.activeIndex = e),
          (this._value = o.value),
          this._internals.setFormValue(this._value),
          this._manageRequired())
        : ((this._value = ""),
          this._internals.setFormValue(""),
          this._manageRequired());
    }
    get selectedIndex() {
      return this._opts.selectedIndex;
    }
    set value(e) {
      ((this._opts.value = e),
        this._opts.selectedIndex > -1
          ? (this._requestedValueToSetLater = "")
          : (this._requestedValueToSetLater = e),
        this._internals.setFormValue(this._value),
        this._manageRequired());
    }
    get value() {
      return this._opts.value;
    }
    get validity() {
      return this._internals.validity;
    }
    get validationMessage() {
      return this._internals.validationMessage;
    }
    get willValidate() {
      return this._internals.willValidate;
    }
    checkValidity() {
      return this._internals.checkValidity();
    }
    reportValidity() {
      return this._internals.reportValidity();
    }
    updateInputValue() {
      if (!this.combobox) return;
      let e = this.renderRoot.querySelector(".combobox-input");
      if (e) {
        let o = this._opts.getSelectedOption();
        e.value = o?.label ?? "";
      }
    }
    constructor() {
      (super(),
        (this.defaultValue = ""),
        (this.name = void 0),
        (this.required = !1),
        (this._requestedValueToSetLater = ""),
        (this._opts.multiSelect = !1),
        (this._internals = this.attachInternals()));
    }
    connectedCallback() {
      (super.connectedCallback(),
        this.updateComplete.then(() => {
          this._manageRequired();
        }));
    }
    formResetCallback() {
      this.value = this.defaultValue;
    }
    formStateRestoreCallback(e, o) {
      this.updateComplete.then(() => {
        this.value = e;
      });
    }
    get type() {
      return "select-one";
    }
    get form() {
      return this._internals.form;
    }
    async _createAndSelectSuggestedOption() {
      let e = this._createSuggestedOption();
      (await this.updateComplete,
        (this._opts.selectedIndex = e),
        this._dispatchChangeEvent());
      let o = new CustomEvent("vsc-single-select-create-option", {
        detail: { value: this._opts.getOptionByIndex(e)?.value ?? "" },
      });
      (this.dispatchEvent(o),
        (this.open = !1),
        (this._isPlaceholderOptionActive = !1));
    }
    _setStateFromSlottedElements() {
      (super._setStateFromSlottedElements(),
        !this.combobox &&
          this._opts.selectedIndexes.length === 0 &&
          (this._opts.selectedIndex = this._opts.options.length > 0 ? 0 : -1));
    }
    _onSlotChange() {
      if ((super._onSlotChange(), this._requestedValueToSetLater)) {
        let e = this._opts.getOptionByValue(this._requestedValueToSetLater);
        e &&
          ((this._opts.selectedIndex = e.index),
          (this._requestedValueToSetLater = ""));
      }
      this._opts.selectedIndex > -1 && this._opts.numOptions > 0
        ? (this._internals.setFormValue(this._opts.value),
          this._manageRequired())
        : (this._internals.setFormValue(null), this._manageRequired());
    }
    _onEnterKeyDown(e) {
      super._onEnterKeyDown(e);
      let o = !1;
      (this.combobox
        ? this.open
          ? this._isPlaceholderOptionActive
            ? this._createAndSelectSuggestedOption()
            : ((o = this._opts.activeIndex !== this._opts.selectedIndex),
              (this._opts.selectedIndex = this._opts.activeIndex),
              (this.open = !1))
          : ((this.open = !0), this._scrollActiveElementToTop())
        : this.open
          ? ((o = this._opts.activeIndex !== this._opts.selectedIndex),
            (this._opts.selectedIndex = this._opts.activeIndex),
            (this.open = !1))
          : ((this.open = !0), this._scrollActiveElementToTop()),
        o &&
          (this._dispatchChangeEvent(),
          this.updateInputValue(),
          this._internals.setFormValue(this._opts.value),
          this._manageRequired()));
    }
    _onOptionClick(e) {
      super._onOptionClick(e);
      let i = e.composedPath().find((l) => {
        let a = l;
        if ("matches" in a) return a.matches("li.option");
      });
      if (!i || i.matches(".disabled")) return;
      i.classList.contains("placeholder")
        ? this.creatable && this._createAndSelectSuggestedOption()
        : ((this._opts.selectedIndex = Number(i.dataset.index)),
          (this.open = !1),
          this._internals.setFormValue(this._opts.value),
          this._manageRequired(),
          this._dispatchChangeEvent());
    }
    _manageRequired() {
      let { value: e } = this;
      e === "" && this.required
        ? this._internals.setValidity(
            { valueMissing: !0 },
            "Please select an item in the list.",
            this._face,
          )
        : this._internals.setValidity({});
    }
    _renderSelectFace() {
      let o = this._opts.getSelectedOption()?.label ?? "",
        i = this._opts.activeIndex > -1 ? `op-${this._opts.activeIndex}` : "";
      return y`
      <div
        aria-activedescendant=${i}
        aria-controls="select-listbox"
        aria-expanded=${this.open ? "true" : "false"}
        aria-haspopup="listbox"
        aria-label=${X(this.label)}
        class="select-face face"
        @click=${this._onFaceClick}
        role="combobox"
        tabindex="0"
      >
        <span class="text">${o}</span> ${sa}
      </div>
    `;
    }
    _renderComboboxFace() {
      let e = "";
      this._isBeingFiltered
        ? (e = this._opts.filterPattern)
        : (e = this._opts.getSelectedOption()?.label ?? "");
      let o = this._opts.activeIndex > -1 ? `op-${this._opts.activeIndex}` : "",
        i = this.open ? "true" : "false";
      return y`
      <div class="combobox-face face">
        <input
          aria-activedescendant=${o}
          aria-autocomplete="list"
          aria-controls="select-listbox"
          aria-expanded=${i}
          aria-haspopup="listbox"
          aria-label=${X(this.label)}
          class="combobox-input"
          role="combobox"
          spellcheck="false"
          type="text"
          autocomplete="off"
          .value=${e}
          @focus=${this._onComboboxInputFocus}
          @blur=${this._onComboboxInputBlur}
          @input=${this._onComboboxInputInput}
          @click=${this._onComboboxInputClick}
          @keydown=${this._onComboboxInputSpaceKeyDown}
        />
        <button
          aria-label="Open the list of options"
          class="combobox-button"
          type="button"
          @click=${this._onComboboxButtonClick}
          @keydown=${this._onComboboxButtonKeyDown}
          tabindex="-1"
        >
          ${sa}
        </button>
      </div>
    `;
    }
    render() {
      return y`
      <div class="single-select">
        <slot class="main-slot" @slotchange=${this._onSlotChange}></slot>
        ${this.combobox ? this._renderComboboxFace() : this._renderSelectFace()}
        ${this._renderDropdown()}
      </div>
    `;
    }
  };
lo.styles = K0;
lo.shadowRootOptions = { ...Ge.shadowRootOptions, delegatesFocus: !0 };
lo.formAssociated = !0;
Pn([u({ attribute: "default-value" })], lo.prototype, "defaultValue", void 0);
Pn([u({ reflect: !0 })], lo.prototype, "name", void 0);
Pn(
  [u({ type: Number, attribute: "selected-index" })],
  lo.prototype,
  "selectedIndex",
  null,
);
Pn([u({ type: String })], lo.prototype, "value", null);
Pn([u({ type: Boolean, reflect: !0 })], lo.prototype, "required", void 0);
Pn([fe(".face")], lo.prototype, "_face", void 0);
lo = Pn([A("vscode-single-select")], lo);
var PE = T({
    tagName: "vscode-single-select",
    elementClass: lo,
    react: J0.default,
    displayName: "VscodeSingleSelect",
    events: {
      onChange: "change",
      onInvalid: "invalid",
      onVscSingleSelectCreateOption: "vsc-single-select-create-option",
    },
  }),
  $f = PE;
var t_ = M(I(), 1);
var QE = [
    z,
    O`
    :host {
      --separator-border: var(--vscode-editorWidget-border, #454545);

      border: 1px solid var(--vscode-editorWidget-border, #454545);
      display: block;
      overflow: hidden;
      position: relative;
    }

    ::slotted(*) {
      height: 100%;
      width: 100%;
    }

    ::slotted(vscode-split-layout) {
      border: 0;
    }

    .wrapper {
      display: flex;
      height: 100%;
      width: 100%;
    }

    .wrapper.horizontal {
      flex-direction: column;
    }

    .start {
      box-sizing: border-box;
      flex: 1;
      min-height: 0;
      min-width: 0;
    }

    :host([split='vertical']) .start {
      border-right: 1px solid var(--separator-border);
    }

    :host([split='horizontal']) .start {
      border-bottom: 1px solid var(--separator-border);
    }

    .end {
      flex: 1;
      min-height: 0;
      min-width: 0;
    }

    :host([split='vertical']) .start,
    :host([split='vertical']) .end {
      height: 100%;
    }

    :host([split='horizontal']) .start,
    :host([split='horizontal']) .end {
      width: 100%;
    }

    .handle-overlay {
      display: none;
      height: 100%;
      left: 0;
      position: absolute;
      top: 0;
      width: 100%;
      z-index: 1;
    }

    .handle-overlay.active {
      display: block;
    }

    .handle-overlay.split-vertical {
      cursor: ew-resize;
    }

    .handle-overlay.split-horizontal {
      cursor: ns-resize;
    }

    .handle {
      background-color: transparent;
      position: absolute;
      z-index: 2;
    }

    .handle.hover {
      transition: background-color 0.1s ease-out 0.3s;
      background-color: var(--vscode-sash-hoverBorder, #0078d4);
    }

    .handle.hide {
      background-color: transparent;
      transition: background-color 0.1s ease-out;
    }

    .handle.split-vertical {
      cursor: ew-resize;
      height: 100%;
    }

    .handle.split-horizontal {
      cursor: ns-resize;
      width: 100%;
    }
  `,
  ],
  W0 = QE;
var vt = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  jf,
  e_ = "50%",
  ZE = 4,
  Hs = (t) => {
    if (!t) return { value: 0, unit: "pixel" };
    let e, o;
    t.endsWith("%")
      ? ((e = "percent"), (o = +t.substring(0, t.length - 1)))
      : t.endsWith("px")
        ? ((e = "pixel"), (o = +t.substring(0, t.length - 2)))
        : ((e = "pixel"), (o = +t));
    let i = isNaN(o) ? 0 : o;
    return { unit: e, value: i };
  },
  eu = (t, e) => (e === 0 ? 0 : Math.min(100, (t / e) * 100)),
  If = (t, e) => e * (t / 100),
  qe = (jf = class extends R {
    set split(e) {
      this._split !== e && ((this._split = e), this.resetHandlePosition());
    }
    get split() {
      return this._split;
    }
    set handlePosition(e) {
      ((this._rawHandlePosition = e), this._handlePositionPropChanged());
    }
    get handlePosition() {
      return this._rawHandlePosition;
    }
    set fixedPane(e) {
      ((this._fixedPane = e), this._fixedPanePropChanged());
    }
    get fixedPane() {
      return this._fixedPane;
    }
    set minStart(e) {
      let o = e ?? void 0;
      this._minStart !== o &&
        ((this._minStart = o), this._applyMinSizeConstraints());
    }
    get minStart() {
      return this._minStart;
    }
    set minEnd(e) {
      let o = e ?? void 0;
      this._minEnd !== o &&
        ((this._minEnd = o), this._applyMinSizeConstraints());
    }
    get minEnd() {
      return this._minEnd;
    }
    constructor() {
      (super(),
        (this._split = "vertical"),
        (this.resetOnDblClick = !1),
        (this.handleSize = 4),
        (this.initialHandlePosition = e_),
        (this._fixedPane = "none"),
        (this._handlePosition = 0),
        (this._isDragActive = !1),
        (this._hover = !1),
        (this._hide = !1),
        (this._boundRect = new DOMRect()),
        (this._handleOffset = 0),
        (this._wrapperObserved = !1),
        (this._fixedPaneSize = 0),
        (this._handleResize = (e) => {
          let o = e[0].contentRect,
            { width: i, height: n } = o;
          this._boundRect = o;
          let l = this.split === "vertical" ? i : n;
          (this.fixedPane === "start" &&
            (this._handlePosition = this._fixedPaneSize),
            this.fixedPane === "end" &&
              (this._handlePosition = l - this._fixedPaneSize),
            (this._handlePosition = this._clampHandlePosition(
              this._handlePosition,
              l,
            )),
            this._updateFixedPaneSize(l));
        }),
        (this._handleMouseUp = (e) => {
          ((this._isDragActive = !1),
            e.target !== this && ((this._hover = !1), (this._hide = !0)),
            window.removeEventListener("mouseup", this._handleMouseUp),
            window.removeEventListener("mousemove", this._handleMouseMove));
          let { width: o, height: i } = this._boundRect,
            n = this.split === "vertical" ? o : i,
            l = eu(this._handlePosition, n);
          this.dispatchEvent(
            new CustomEvent("vsc-split-layout-change", {
              detail: {
                position: this._handlePosition,
                positionInPercentage: l,
              },
              composed: !0,
            }),
          );
        }),
        (this._handleMouseMove = (e) => {
          let { clientX: o, clientY: i } = e,
            { left: n, top: l, height: a, width: s } = this._boundRect,
            r = this.split === "vertical",
            c = r ? s : a,
            v = (r ? o - n : i - l) - this._handleOffset + this.handleSize / 2;
          ((this._handlePosition = this._clampHandlePosition(v, c)),
            this._updateFixedPaneSize(c));
        }),
        (this._resizeObserver = new ResizeObserver(this._handleResize)));
    }
    resetHandlePosition() {
      if (!this._wrapperEl) {
        this._handlePosition = 0;
        return;
      }
      let { width: e, height: o } = this._wrapperEl.getBoundingClientRect(),
        i = this.split === "vertical" ? e : o,
        { value: n, unit: l } = Hs(this.initialHandlePosition ?? e_),
        a = l === "percent" ? If(n, i) : n;
      ((this._handlePosition = this._clampHandlePosition(a, i)),
        this._updateFixedPaneSize(i));
    }
    connectedCallback() {
      super.connectedCallback();
    }
    firstUpdated(e) {
      (this.fixedPane !== "none" &&
        (this._resizeObserver.observe(this._wrapperEl),
        (this._wrapperObserved = !0)),
        (this._boundRect = this._wrapperEl.getBoundingClientRect()));
      let { value: o, unit: i } = this.handlePosition
        ? Hs(this.handlePosition)
        : Hs(this.initialHandlePosition);
      (this._setPosition(o, i), this._initFixedPane());
    }
    _handlePositionPropChanged() {
      if (this.handlePosition && this._wrapperEl) {
        this._boundRect = this._wrapperEl.getBoundingClientRect();
        let { value: e, unit: o } = Hs(this.handlePosition);
        this._setPosition(e, o);
      }
    }
    _fixedPanePropChanged() {
      this._wrapperEl && this._initFixedPane();
    }
    _initFixedPane() {
      if (this.fixedPane === "none")
        this._wrapperObserved &&
          (this._resizeObserver.unobserve(this._wrapperEl),
          (this._wrapperObserved = !1));
      else {
        let { width: e, height: o } = this._boundRect,
          i = this.split === "vertical" ? e : o;
        ((this._fixedPaneSize =
          this.fixedPane === "start"
            ? this._handlePosition
            : i - this._handlePosition),
          this._wrapperObserved ||
            (this._resizeObserver.observe(this._wrapperEl),
            (this._wrapperObserved = !0)));
      }
    }
    _applyMinSizeConstraints() {
      if (!this._wrapperEl) return;
      this._boundRect = this._wrapperEl.getBoundingClientRect();
      let { width: e, height: o } = this._boundRect,
        i = this.split === "vertical" ? e : o;
      ((this._handlePosition = this._clampHandlePosition(
        this._handlePosition,
        i,
      )),
        this._updateFixedPaneSize(i));
    }
    _resolveMinSizePx(e, o) {
      if (!e) return 0;
      let { unit: i, value: n } = Hs(e),
        l = i === "percent" ? If(n, o) : n;
      return isFinite(l) ? Math.max(0, Math.min(l, o)) : 0;
    }
    _clampHandlePosition(e, o) {
      if (!isFinite(o) || o <= 0) return 0;
      let i = this._resolveMinSizePx(this._minStart, o),
        n = this._resolveMinSizePx(this._minEnd, o),
        l = Math.min(i, o),
        a = Math.max(l, o - n),
        s = Math.max(l, Math.min(e, a));
      return Math.max(0, Math.min(s, o));
    }
    _updateFixedPaneSize(e) {
      this.fixedPane === "start"
        ? (this._fixedPaneSize = this._handlePosition)
        : this.fixedPane === "end" &&
          (this._fixedPaneSize = e - this._handlePosition);
    }
    _setPosition(e, o) {
      let { width: i, height: n } = this._boundRect,
        l = this.split === "vertical" ? i : n,
        a = o === "percent" ? If(e, l) : e;
      ((this._handlePosition = this._clampHandlePosition(a, l)),
        this._updateFixedPaneSize(l));
    }
    _handleMouseOver() {
      ((this._hover = !0), (this._hide = !1));
    }
    _handleMouseOut(e) {
      e.buttons !== 1 && ((this._hover = !1), (this._hide = !0));
    }
    _handleMouseDown(e) {
      (e.stopPropagation(),
        e.preventDefault(),
        (this._boundRect = this._wrapperEl.getBoundingClientRect()));
      let { left: o, top: i } = this._boundRect,
        { left: n, top: l } = this._handleEl.getBoundingClientRect(),
        a = e.clientX - o,
        s = e.clientY - i;
      (this.split === "vertical" && (this._handleOffset = a - (n - o)),
        this.split === "horizontal" && (this._handleOffset = s - (l - i)),
        (this._isDragActive = !0),
        window.addEventListener("mouseup", this._handleMouseUp),
        window.addEventListener("mousemove", this._handleMouseMove));
    }
    _handleDblClick() {
      this.resetOnDblClick && this.resetHandlePosition();
    }
    _handleSlotChange() {
      [...this._nestedLayoutsAtStart, ...this._nestedLayoutsAtEnd].forEach(
        (o) => {
          o instanceof jf && o.resetHandlePosition();
        },
      );
    }
    render() {
      let { width: e, height: o } = this._boundRect,
        i = this.split === "vertical" ? e : o,
        n =
          this.fixedPane !== "none"
            ? `${this._handlePosition}px`
            : `${eu(this._handlePosition, i)}%`,
        l = "";
      this.fixedPane === "start"
        ? (l = `0 0 ${this._fixedPaneSize}px`)
        : (l = `1 1 ${eu(this._handlePosition, i)}%`);
      let a = "";
      this.fixedPane === "end"
        ? (a = `0 0 ${this._fixedPaneSize}px`)
        : (a = `1 1 ${eu(i - this._handlePosition, i)}%`);
      let s = {
          left: this.split === "vertical" ? n : "0",
          top: this.split === "vertical" ? "0" : n,
        },
        r = this.handleSize ?? ZE;
      (this.split === "vertical" &&
        ((s.marginLeft = `${0 - r / 2}px`), (s.width = `${r}px`)),
        this.split === "horizontal" &&
          ((s.height = `${r}px`), (s.marginTop = `${0 - r / 2}px`)));
      let c = $({
          "handle-overlay": !0,
          active: this._isDragActive,
          "split-vertical": this.split === "vertical",
          "split-horizontal": this.split === "horizontal",
        }),
        m = $({
          handle: !0,
          hover: this._hover,
          hide: this._hide,
          "split-vertical": this.split === "vertical",
          "split-horizontal": this.split === "horizontal",
        }),
        v = { wrapper: !0, horizontal: this.split === "horizontal" };
      return y`
      <div class=${$(v)}>
        <div class="start" .style=${ze({ flex: l })}>
          <slot name="start" @slotchange=${this._handleSlotChange}></slot>
        </div>
        <div class="end" .style=${ze({ flex: a })}>
          <slot name="end" @slotchange=${this._handleSlotChange}></slot>
        </div>
        <div class=${c}></div>
        <div
          class=${m}
          .style=${ze(s)}
          @mouseover=${this._handleMouseOver}
          @mouseout=${this._handleMouseOut}
          @mousedown=${this._handleMouseDown}
          @dblclick=${this._handleDblClick}
        ></div>
      </div>
    `;
    }
  });
qe.styles = W0;
vt([u({ reflect: !0 })], qe.prototype, "split", null);
vt(
  [u({ type: Boolean, reflect: !0, attribute: "reset-on-dbl-click" })],
  qe.prototype,
  "resetOnDblClick",
  void 0,
);
vt(
  [u({ type: Number, reflect: !0, attribute: "handle-size" })],
  qe.prototype,
  "handleSize",
  void 0,
);
vt(
  [u({ reflect: !0, attribute: "initial-handle-position" })],
  qe.prototype,
  "initialHandlePosition",
  void 0,
);
vt([u({ attribute: "handle-position" })], qe.prototype, "handlePosition", null);
vt([u({ attribute: "fixed-pane" })], qe.prototype, "fixedPane", null);
vt([u({ attribute: "min-start" })], qe.prototype, "minStart", null);
vt([u({ attribute: "min-end" })], qe.prototype, "minEnd", null);
vt([U()], qe.prototype, "_handlePosition", void 0);
vt([U()], qe.prototype, "_isDragActive", void 0);
vt([U()], qe.prototype, "_hover", void 0);
vt([U()], qe.prototype, "_hide", void 0);
vt([fe(".wrapper")], qe.prototype, "_wrapperEl", void 0);
vt([fe(".handle")], qe.prototype, "_handleEl", void 0);
vt(
  [Se({ slot: "start", selector: "vscode-split-layout" })],
  qe.prototype,
  "_nestedLayoutsAtStart",
  void 0,
);
vt(
  [Se({ slot: "end", selector: "vscode-split-layout" })],
  qe.prototype,
  "_nestedLayoutsAtEnd",
  void 0,
);
qe = jf = vt([A("vscode-split-layout")], qe);
var dN = T({
  tagName: "vscode-split-layout",
  elementClass: qe,
  react: t_.default,
  displayName: "VscodeSplitLayout",
  events: { onVscSplitLayoutChange: "vsc-split-layout-change" },
});
var i_ = M(I(), 1);
var KE = [
    z,
    O`
    :host {
      cursor: pointer;
      display: block;
      user-select: none;
    }

    .wrapper {
      align-items: center;
      border-bottom: 1px solid transparent;
      color: var(--vscode-foreground, #cccccc);
      display: flex;
      min-height: 20px;
      overflow: hidden;
      padding: 7px 8px;
      position: relative;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    :host([active]) .wrapper {
      border-bottom-color: var(--vscode-panelTitle-activeForeground, #cccccc);
      color: var(--vscode-panelTitle-activeForeground, #cccccc);
    }

    :host([panel]) .wrapper {
      border-bottom: 0;
      margin-bottom: 0;
      padding: 0;
    }

    :host(:focus-visible) {
      outline: none;
    }

    .wrapper {
      align-items: center;
      color: var(--vscode-foreground, #cccccc);
      display: flex;
      min-height: 20px;
      overflow: inherit;
      text-overflow: inherit;
      position: relative;
    }

    .wrapper.panel {
      color: var(--vscode-panelTitle-inactiveForeground, #9d9d9d);
    }

    .wrapper.panel.active,
    .wrapper.panel:hover {
      color: var(--vscode-panelTitle-activeForeground, #cccccc);
    }

    :host([panel]) .wrapper {
      display: flex;
      font-size: 11px;
      height: 31px;
      padding: 2px 10px;
      text-transform: uppercase;
    }

    .main {
      overflow: inherit;
      text-overflow: inherit;
    }

    .active-indicator {
      display: none;
    }

    .active-indicator.panel.active {
      border-top: 1px solid var(--vscode-panelTitle-activeBorder, #0078d4);
      bottom: 4px;
      display: block;
      left: 8px;
      pointer-events: none;
      position: absolute;
      right: 8px;
    }

    :host(:focus-visible) .wrapper {
      outline-color: var(--vscode-focusBorder, #0078d4);
      outline-offset: 3px;
      outline-style: solid;
      outline-width: 1px;
    }

    :host(:focus-visible) .wrapper.panel {
      outline-offset: -2px;
    }

    slot[name='content-before']::slotted(vscode-badge) {
      margin-right: 8px;
    }

    slot[name='content-after']::slotted(vscode-badge) {
      margin-left: 8px;
    }
  `,
  ],
  o_ = KE;
var ua = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  At = class extends R {
    constructor() {
      (super(...arguments),
        (this.active = !1),
        (this.ariaControls = ""),
        (this.panel = !1),
        (this.role = "tab"),
        (this.tabId = -1));
    }
    attributeChangedCallback(e, o, i) {
      if ((super.attributeChangedCallback(e, o, i), e === "active")) {
        let n = i !== null;
        ((this.ariaSelected = n ? "true" : "false"),
          (this.tabIndex = n ? 0 : -1));
      }
    }
    render() {
      return y`
      <div
        class=${$({ wrapper: !0, active: this.active, panel: this.panel })}
      >
        <div class="before"><slot name="content-before"></slot></div>
        <div class="main"><slot></slot></div>
        <div class="after"><slot name="content-after"></slot></div>
        <span
          class=${$({ "active-indicator": !0, active: this.active, panel: this.panel })}
        ></span>
      </div>
    `;
    }
  };
At.styles = o_;
ua([u({ type: Boolean, reflect: !0 })], At.prototype, "active", void 0);
ua(
  [u({ reflect: !0, attribute: "aria-controls" })],
  At.prototype,
  "ariaControls",
  void 0,
);
ua([u({ type: Boolean, reflect: !0 })], At.prototype, "panel", void 0);
ua([u({ reflect: !0 })], At.prototype, "role", void 0);
ua(
  [u({ type: Number, reflect: !0, attribute: "tab-id" })],
  At.prototype,
  "tabId",
  void 0,
);
At = ua([A("vscode-tab-header")], At);
var wN = T({
  tagName: "vscode-tab-header",
  elementClass: At,
  react: i_.default,
  displayName: "VscTabHeader",
});
var u_ = M(I(), 1);
var _o = (t) => t,
  Fe = (t) => t,
  n_ = (t, e) => Fe((t / e) * 100),
  l_ = (t, e) => _o((t / 100) * e),
  JE = [
    {
      test: (t) => /^-?\d+(\.\d+)?%$/.test(t),
      parse: (t) => Number(t.slice(0, -1)),
    },
    {
      test: (t) => /^-?\d+(\.\d+)?px$/.test(t),
      parse: (t, e) => (Number(t.slice(0, -2)) / e) * 100,
    },
    {
      test: (t) => /^-?\d+(\.\d+)?$/.test(t),
      parse: (t, e) => (Number(t) / e) * 100,
    },
  ],
  Us = (t, e) => {
    if (!Number.isFinite(e) || e === 0) return null;
    if (typeof t == "number")
      return Number.isFinite(t) ? Fe((t / e) * 100) : null;
    let o = t.trim(),
      i = JE.find((n) => n.test(o));
    return i ? Fe(i.parse(o, e)) : null;
  };
var a_ = 5,
  s_ = 1,
  WE = [
    z,
    O`
    :host {
      display: block;
      --vsc-row-even-background: transparent;
      --vsc-row-odd-background: transparent;
      --vsc-row-border-bottom-width: 0;
      --vsc-row-border-top-width: 0;
      --vsc-row-display: table-row;
    }

    :host([bordered]),
    :host([bordered-rows]) {
      --vsc-row-border-bottom-width: 1px;
    }

    :host([compact]) {
      --vsc-row-display: block;
    }

    :host([bordered][compact]),
    :host([bordered-rows][compact]) {
      --vsc-row-border-bottom-width: 0;
      --vsc-row-border-top-width: 1px;
    }

    :host([zebra]) {
      --vsc-row-even-background: var(
        --vscode-keybindingTable-rowsBackground,
        rgba(204, 204, 204, 0.04)
      );
    }

    :host([zebra-odd]) {
      --vsc-row-odd-background: var(
        --vscode-keybindingTable-rowsBackground,
        rgba(204, 204, 204, 0.04)
      );
    }

    ::slotted(vscode-table-row) {
      width: 100%;
    }

    .wrapper {
      height: 100%;
      max-width: 100%;
      overflow: hidden;
      position: relative;
      width: 100%;
    }

    .wrapper.select-disabled {
      user-select: none;
    }

    .wrapper.resize-cursor {
      cursor: ew-resize;
    }

    .wrapper.compact-view .header-slot-wrapper {
      height: 0;
      overflow: hidden;
    }

    .scrollable {
      height: 100%;
    }

    .scrollable:before {
      background-color: transparent;
      content: '';
      display: block;
      height: 1px;
      position: absolute;
      width: 100%;
    }

    .wrapper:not(.compact-view) .scrollable:not([scrolled]):before {
      background-color: var(
        --vscode-editorGroup-border,
        rgba(255, 255, 255, 0.09)
      );
    }

    .sash {
      visibility: hidden;
    }

    :host([bordered-columns]) .sash,
    :host([bordered]) .sash {
      visibility: visible;
    }

    :host([resizable]) .wrapper:hover .sash {
      visibility: visible;
    }

    .sash {
      height: 100%;
      position: absolute;
      top: 0;
      width: 1px;
    }

    .wrapper.compact-view .sash {
      display: none;
    }

    .sash.resizable {
      cursor: ew-resize;
    }

    .sash-visible {
      background-color: var(
        --vscode-editorGroup-border,
        rgba(255, 255, 255, 0.09)
      );
      height: calc(100% - 30px);
      position: absolute;
      top: 30px;
      width: ${s_}px;
    }

    .sash.hover .sash-visible {
      background-color: var(--vscode-sash-hoverBorder, #0078d4);
      transition: background-color 50ms linear 300ms;
    }

    .sash .sash-clickable {
      height: 100%;
      left: ${0 - (a_ - s_) / 2}px;
      position: absolute;
      width: ${a_}px;
    }
  `,
  ],
  r_ = WE;
function c_(t, e, o, i) {
  let n = [...t];
  if (o === 0 || e < 0 || e >= t.length - 1) return n;
  let l = Math.abs(o),
    a = Fe(l),
    s = [],
    r = [];
  for (let d = e; d >= 0; d--) s.push(d);
  for (let d = e + 1; d < t.length; d++) r.push(d);
  let c = o > 0 ? r : s,
    m = o > 0 ? s : r,
    v = Fe(0);
  for (let d of c) {
    let _ = Math.max(0, n[d] - (i.get(d) ?? 0));
    v = Fe(v + _);
  }
  if (v < a) return n;
  for (let d of c) {
    if (a === 0) break;
    let _ = Math.max(0, n[d] - (i.get(d) ?? 0)),
      S = Math.min(_, a);
    ((n[d] = Fe(n[d] - S)), (a = Fe(a - S)));
  }
  let h = Fe(l);
  for (let d of m) {
    if (h === 0) break;
    ((n[d] = Fe(n[d] + h)), (h = Fe(0)));
  }
  return n;
}
var tu = class {
  constructor(e) {
    ((this._hostWidth = _o(0)),
      (this._hostX = _o(0)),
      (this._activeSplitter = null),
      (this._columnMinWidths = new Map()),
      (this._columnWidths = []),
      (this._dragState = null),
      (this._cachedSplitterPositions = null),
      (this._host = e).addController(this));
  }
  hostConnected() {
    this.saveHostDimensions();
  }
  get isDragging() {
    return this._dragState !== null;
  }
  get splitterPositions() {
    if (this._cachedSplitterPositions) return this._cachedSplitterPositions;
    let e = [],
      o = Fe(0);
    for (let i = 0; i < this._columnWidths.length - 1; i++)
      ((o = Fe(o + this._columnWidths[i])), e.push(o));
    return ((this._cachedSplitterPositions = e), e);
  }
  getActiveSplitterCalculatedPosition() {
    let e = this.splitterPositions;
    if (!this._dragState) return _o(0);
    let o = e[this._dragState.splitterIndex];
    return this._toPx(o);
  }
  get columnWidths() {
    return this._columnWidths;
  }
  get columnMinWidths() {
    return new Map(this._columnMinWidths);
  }
  saveHostDimensions() {
    let e = this._host.getBoundingClientRect(),
      { width: o, x: i } = e;
    return ((this._hostWidth = _o(o)), (this._hostX = _o(i)), this);
  }
  setActiveSplitter(e) {
    return ((this._activeSplitter = e), this);
  }
  getActiveSplitter() {
    return this._activeSplitter;
  }
  setColumnMinWidthAt(e, o) {
    return (this._columnMinWidths.set(e, o), this._host.requestUpdate(), this);
  }
  setColumWidths(e) {
    return (
      (this._columnWidths = e),
      (this._cachedSplitterPositions = null),
      this._host.requestUpdate(),
      this
    );
  }
  shouldDrag(e) {
    return +e.currentTarget.dataset.index === this._dragState?.splitterIndex;
  }
  startDrag(e) {
    if ((e.stopPropagation(), this._dragState)) return;
    this._activeSplitter?.setPointerCapture(e.pointerId);
    let o = e.pageX,
      i = e.currentTarget,
      n = i.getBoundingClientRect().x,
      l = _o(o - n);
    ((this._dragState = {
      dragOffset: _o(l),
      pointerId: e.pointerId,
      splitterIndex: +i.dataset.index,
      prevX: _o(o - l),
    }),
      this._host.requestUpdate());
  }
  drag(e) {
    if (
      (e.stopPropagation(),
      !e?.currentTarget?.hasPointerCapture?.(e.pointerId) ||
        !this._dragState ||
        e.pointerId !== this._dragState.pointerId ||
        !this.shouldDrag(e))
    )
      return;
    let o = e.pageX,
      i = _o(o - this._dragState.dragOffset),
      n = _o(i - this._dragState.prevX),
      l = this._toPercent(n);
    this._dragState.prevX = i;
    let a = this.getActiveSplitterCalculatedPosition();
    (n <= 0 && o > a + this._hostX) ||
      (n > 0 && o < a + this._hostX) ||
      ((this._columnWidths = c_(
        this._columnWidths,
        this._dragState.splitterIndex,
        l,
        this._columnMinWidths,
      )),
      (this._cachedSplitterPositions = null),
      this._host.requestUpdate());
  }
  stopDrag(e) {
    if ((e.stopPropagation(), !this._dragState)) return;
    let o = e.currentTarget;
    try {
      o.releasePointerCapture(this._dragState.pointerId);
    } catch {}
    ((this._dragState = null),
      (this._activeSplitter = null),
      this._host.requestUpdate());
  }
  _toPercent(e) {
    return n_(e, this._hostWidth);
  }
  _toPx(e) {
    return l_(e, this._hostWidth);
  }
};
var ke = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Ee = class extends R {
    set columns(e) {
      if (!Array.isArray(e)) {
        (this.warn('Invalid value for "columns": expected an array.'),
          (this._columns = []));
        return;
      }
      ((this._columns = e), this.isConnected && this._initDefaultColumnSizes());
    }
    get columns() {
      return this._columns;
    }
    constructor() {
      (super(),
        (this.role = "table"),
        (this.resizable = !1),
        (this.responsive = !1),
        (this.bordered = !1),
        (this.borderedColumns = !1),
        (this.borderedRows = !1),
        (this.breakpoint = 300),
        (this.minColumnWidth = "50px"),
        (this.delayedResizing = !1),
        (this.compact = !1),
        (this.zebra = !1),
        (this.zebraOdd = !1),
        (this._sashPositions = []),
        (this._isDragging = !1),
        (this._sashHovers = []),
        (this._columns = []),
        (this._activeSashElementIndex = -1),
        (this._componentH = 0),
        (this._componentW = 0),
        (this._headerCells = []),
        (this._cellsOfFirstRow = []),
        (this._prevHeaderHeight = 0),
        (this._prevComponentHeight = 0),
        (this._columnResizeController = new tu(this)),
        (this._componentResizeObserverCallback = () => {
          (this._memoizeComponentDimensions(),
            this._updateResizeHandlersSize(),
            this.responsive && this._toggleCompactView(),
            this._resizeTableBody());
        }),
        (this._headerResizeObserverCallback = () => {
          this._updateResizeHandlersSize();
        }),
        (this._bodyResizeObserverCallback = () => {
          this._resizeTableBody();
        }),
        (this._handleSplitterPointerMove = (e) => {
          this._columnResizeController.shouldDrag(e) &&
            (this._columnResizeController.drag(e),
            this.delayedResizing
              ? this._resizeColumns(!1)
              : this._resizeColumns(!0));
        }),
        (this._handleSplitterPointerUp = (e) => {
          this._stopDrag(e);
        }),
        (this._handleSplitterPointerCancel = (e) => {
          this._stopDrag(e);
        }),
        (this._handleMinColumnWidthChange = (e) => {
          let { columnIndex: o, propertyValue: i } = e.detail,
            n = Us(i, this._componentW);
          n && this._columnResizeController.setColumnMinWidthAt(o, n);
        }),
        this.addEventListener(
          "vsc-table-change-min-column-width",
          this._handleMinColumnWidthChange,
        ));
    }
    connectedCallback() {
      (super.connectedCallback(),
        this._memoizeComponentDimensions(),
        this._initDefaultColumnSizes());
    }
    disconnectedCallback() {
      (super.disconnectedCallback(),
        this._componentResizeObserver?.unobserve(this),
        this._componentResizeObserver?.disconnect(),
        this._bodyResizeObserver?.disconnect());
    }
    willUpdate(e) {
      if (e.has("minColumnWidth")) {
        let o = Fe(Us(this.minColumnWidth, this._componentW) ?? 0),
          i = this._columnResizeController.columnMinWidths,
          n = this._columnResizeController.columnWidths;
        for (let l = 0; l < n.length; l++)
          i.has(l) || this._columnResizeController.setColumnMinWidthAt(l, o);
      }
    }
    _memoizeComponentDimensions() {
      let e = this.getBoundingClientRect();
      ((this._componentH = e.height), (this._componentW = e.width));
    }
    _queryHeaderCells() {
      let e = this._assignedHeaderElements;
      return e && e[0]
        ? Array.from(e[0].querySelectorAll("vscode-table-header-cell"))
        : [];
    }
    _getHeaderCells() {
      return (
        this._headerCells.length ||
          (this._headerCells = this._queryHeaderCells()),
        this._headerCells
      );
    }
    _queryCellsOfFirstRow() {
      let e = this._assignedBodyElements;
      return e && e[0]
        ? Array.from(
            e[0].querySelectorAll(
              "vscode-table-row:first-child vscode-table-cell",
            ),
          )
        : [];
    }
    _getCellsOfFirstRow() {
      return (
        this._cellsOfFirstRow.length ||
          (this._cellsOfFirstRow = this._queryCellsOfFirstRow()),
        this._cellsOfFirstRow
      );
    }
    _resizeTableBody() {
      let e = 0,
        o = 0,
        i = this.getBoundingClientRect().height;
      (this._assignedHeaderElements &&
        this._assignedHeaderElements.length &&
        (e = this._assignedHeaderElements[0].getBoundingClientRect().height),
        this._assignedBodyElements &&
          this._assignedBodyElements.length &&
          (o = this._assignedBodyElements[0].getBoundingClientRect().height));
      let n = o - e - i;
      this._scrollableElement.style.height = n > 0 ? `${i - e}px` : "auto";
    }
    _initResizeObserver() {
      ((this._componentResizeObserver = new ResizeObserver(
        this._componentResizeObserverCallback,
      )),
        this._componentResizeObserver.observe(this),
        (this._headerResizeObserver = new ResizeObserver(
          this._headerResizeObserverCallback,
        )),
        this._headerResizeObserver.observe(this._headerElement));
    }
    _calculateInitialColumnWidths() {
      let e = this._getHeaderCells().length,
        o = this.columns.slice(0, e),
        i = o.filter((l) => l === "auto").length + e - o.length,
        n = 100;
      if (
        ((o = o.map((l) => {
          let a = Us(l, this._componentW);
          return a === null ? "auto" : ((n -= a), a);
        })),
        o.length < e)
      )
        for (let l = o.length; l < e; l++) o.push("auto");
      return ((o = o.map((l) => (l === "auto" ? n / i : l))), o);
    }
    _initHeaderCellSizes(e) {
      this._getHeaderCells().forEach((o, i) => {
        o.style.width = `${e[i]}%`;
      });
    }
    _initBodyColumnSizes(e) {
      this._getCellsOfFirstRow().forEach((o, i) => {
        o.style.width = `${e[i]}%`;
      });
    }
    _initSashes(e) {
      let o = e.length,
        i = 0;
      ((this._sashPositions = []),
        e.forEach((n, l) => {
          if (l < o - 1) {
            let a = i + n;
            (this._sashPositions.push(a), (i = a));
          }
        }));
    }
    _initDefaultColumnSizes() {
      let e = this._calculateInitialColumnWidths();
      (this._columnResizeController.setColumWidths(e.map((o) => Fe(o))),
        this._initHeaderCellSizes(e),
        this._initBodyColumnSizes(e),
        this._initSashes(e));
    }
    _updateResizeHandlersSize() {
      let e = this._headerElement.getBoundingClientRect();
      if (
        e.height === this._prevHeaderHeight &&
        this._componentH === this._prevComponentHeight
      )
        return;
      ((this._prevHeaderHeight = e.height),
        (this._prevComponentHeight = this._componentH));
      let o = this._componentH - e.height;
      this._sashVisibleElements.forEach((i) => {
        ((i.style.height = `${o}px`), (i.style.top = `${e.height}px`));
      });
    }
    _applyCompactViewColumnLabels() {
      let o = this._getHeaderCells().map((n) => n.innerText);
      this.querySelectorAll("vscode-table-row").forEach((n) => {
        n.querySelectorAll("vscode-table-cell").forEach((a, s) => {
          ((a.columnLabel = o[s]), (a.compact = !0));
        });
      });
    }
    _clearCompactViewColumnLabels() {
      this.querySelectorAll("vscode-table-cell").forEach((e) => {
        ((e.columnLabel = ""), (e.compact = !1));
      });
    }
    _toggleCompactView() {
      let o = this.getBoundingClientRect().width < this.breakpoint;
      this.compact !== o &&
        ((this.compact = o),
        o
          ? this._applyCompactViewColumnLabels()
          : this._clearCompactViewColumnLabels());
    }
    _stopDrag(e) {
      let o = this._columnResizeController.getActiveSplitter();
      (o &&
        (o.removeEventListener("pointermove", this._handleSplitterPointerMove),
        o.removeEventListener("pointerup", this._handleSplitterPointerUp),
        o.removeEventListener(
          "pointercancel",
          this._handleSplitterPointerCancel,
        )),
        this._columnResizeController.stopDrag(e),
        this._resizeColumns(!0),
        (this._sashHovers[this._activeSashElementIndex] = !1),
        (this._isDragging = !1),
        (this._activeSashElementIndex = -1));
    }
    _onDefaultSlotChange() {
      this._assignedElements.forEach((e) => {
        if (e.tagName.toLowerCase() === "vscode-table-header") {
          e.slot = "header";
          return;
        }
        if (e.tagName.toLowerCase() === "vscode-table-body") {
          e.slot = "body";
          return;
        }
      });
    }
    _onHeaderSlotChange() {
      ((this._headerCells = this._queryHeaderCells()),
        [].fill(Fe(0), 0, this._headerCells.length - 1),
        this._headerCells.forEach((o, i) => {
          if (((o.index = i), o.minWidth)) {
            let n = Us(o.minWidth, this._componentW) ?? Fe(0);
            this._columnResizeController.setColumnMinWidthAt(i, n);
          }
        }));
    }
    _onBodySlotChange() {
      if (
        (this._initDefaultColumnSizes(),
        this._initResizeObserver(),
        this._updateResizeHandlersSize(),
        !this._bodyResizeObserver)
      ) {
        let e = this._assignedBodyElements[0] ?? null;
        e &&
          ((this._bodyResizeObserver = new ResizeObserver(
            this._bodyResizeObserverCallback,
          )),
          this._bodyResizeObserver.observe(e));
      }
    }
    _onSashMouseOver(e) {
      if (this._isDragging) return;
      let o = e.currentTarget,
        i = Number(o.dataset.index);
      ((this._sashHovers[i] = !0), this.requestUpdate());
    }
    _onSashMouseOut(e) {
      if ((e.stopPropagation(), this._isDragging)) return;
      let o = e.currentTarget,
        i = Number(o.dataset.index);
      ((this._sashHovers[i] = !1), this.requestUpdate());
    }
    _resizeColumns(e = !0) {
      let o = this._columnResizeController.columnWidths;
      (this._getHeaderCells().forEach((n, l) => (n.style.width = `${o[l]}%`)),
        e &&
          this._getCellsOfFirstRow().forEach(
            (l, a) => (l.style.width = `${o[a]}%`),
          ));
    }
    _handleSplitterPointerDown(e) {
      e.stopPropagation();
      let o = e.currentTarget;
      (this._columnResizeController
        .saveHostDimensions()
        .setActiveSplitter(o)
        .startDrag(e),
        o.addEventListener("pointermove", this._handleSplitterPointerMove),
        o.addEventListener("pointerup", this._handleSplitterPointerUp),
        o.addEventListener("pointercancel", this._handleSplitterPointerCancel));
    }
    render() {
      let o = this._columnResizeController.splitterPositions.map((n, l) => {
          let a = $({
              sash: !0,
              hover: this._sashHovers[l],
              resizable: this.resizable,
            }),
            s = `${n}%`;
          return this.resizable
            ? y`
            <div
              class=${a}
              data-index=${l}
              .style=${ze({ left: s })}
              @pointerdown=${this._handleSplitterPointerDown}
              @mouseover=${this._onSashMouseOver}
              @mouseout=${this._onSashMouseOut}
            >
              <div class="sash-visible"></div>
              <div class="sash-clickable"></div>
            </div>
          `
            : y`<div
            class=${a}
            data-index=${l}
            .style=${ze({ left: s })}
          >
            <div class="sash-visible"></div>
          </div>`;
        }),
        i = $({
          wrapper: !0,
          "select-disabled": this._columnResizeController.isDragging,
          "resize-cursor": this._columnResizeController.isDragging,
          "compact-view": this.compact,
        });
      return y`
      <div class=${i}>
        <div class="header">
          <slot name="caption"></slot>
          <div class="header-slot-wrapper">
            <slot name="header" @slotchange=${this._onHeaderSlotChange}></slot>
          </div>
        </div>
        <vscode-scrollable class="scrollable">
          <div>
            <slot name="body" @slotchange=${this._onBodySlotChange}></slot>
          </div>
        </vscode-scrollable>
        ${o}
        <slot @slotchange=${this._onDefaultSlotChange}></slot>
      </div>
    `;
    }
  };
Ee.styles = r_;
ke([u({ reflect: !0 })], Ee.prototype, "role", void 0);
ke([u({ type: Boolean, reflect: !0 })], Ee.prototype, "resizable", void 0);
ke([u({ type: Boolean, reflect: !0 })], Ee.prototype, "responsive", void 0);
ke([u({ type: Boolean, reflect: !0 })], Ee.prototype, "bordered", void 0);
ke(
  [u({ type: Boolean, reflect: !0, attribute: "bordered-columns" })],
  Ee.prototype,
  "borderedColumns",
  void 0,
);
ke(
  [u({ type: Boolean, reflect: !0, attribute: "bordered-rows" })],
  Ee.prototype,
  "borderedRows",
  void 0,
);
ke([u({ type: Number })], Ee.prototype, "breakpoint", void 0);
ke([u({ type: Array })], Ee.prototype, "columns", null);
ke(
  [u({ attribute: "min-column-width" })],
  Ee.prototype,
  "minColumnWidth",
  void 0,
);
ke(
  [u({ type: Boolean, reflect: !0, attribute: "delayed-resizing" })],
  Ee.prototype,
  "delayedResizing",
  void 0,
);
ke([u({ type: Boolean, reflect: !0 })], Ee.prototype, "compact", void 0);
ke([u({ type: Boolean, reflect: !0 })], Ee.prototype, "zebra", void 0);
ke(
  [u({ type: Boolean, reflect: !0, attribute: "zebra-odd" })],
  Ee.prototype,
  "zebraOdd",
  void 0,
);
ke([fe(".header")], Ee.prototype, "_headerElement", void 0);
ke([fe(".scrollable")], Ee.prototype, "_scrollableElement", void 0);
ke([Gy(".sash-visible")], Ee.prototype, "_sashVisibleElements", void 0);
ke(
  [Se({ flatten: !0, selector: "vscode-table-header, vscode-table-body" })],
  Ee.prototype,
  "_assignedElements",
  void 0,
);
ke(
  [Se({ slot: "header", flatten: !0, selector: "vscode-table-header" })],
  Ee.prototype,
  "_assignedHeaderElements",
  void 0,
);
ke(
  [Se({ slot: "body", flatten: !0, selector: "vscode-table-body" })],
  Ee.prototype,
  "_assignedBodyElements",
  void 0,
);
ke([U()], Ee.prototype, "_sashPositions", void 0);
ke([U()], Ee.prototype, "_isDragging", void 0);
Ee = ke([A("vscode-table")], Ee);
var KN = T({
  tagName: "vscode-table",
  elementClass: Ee,
  react: u_.default,
  displayName: "VscodeTable",
});
var f_ = M(I(), 1);
var ew = [
    z,
    O`
    :host {
      display: table;
      table-layout: fixed;
      width: 100%;
    }

    ::slotted(vscode-table-row:nth-child(even)) {
      background-color: var(--vsc-row-even-background);
    }

    ::slotted(vscode-table-row:nth-child(odd)) {
      background-color: var(--vsc-row-odd-background);
    }
  `,
  ],
  d_ = ew;
var h_ = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  da = class extends R {
    constructor() {
      (super(...arguments), (this.role = "rowgroup"));
    }
    render() {
      return y` <slot></slot> `;
    }
  };
da.styles = d_;
h_([u({ reflect: !0 })], da.prototype, "role", void 0);
da = h_([A("vscode-table-body")], da);
var uD = T({
  tagName: "vscode-table-body",
  elementClass: da,
  react: f_.default,
  displayName: "VscodeTableBody",
});
var m_ = M(I(), 1);
var tw = [
    z,
    O`
    :host {
      border-bottom-color: var(
        --vscode-editorGroup-border,
        rgba(255, 255, 255, 0.09)
      );
      border-bottom-style: solid;
      border-bottom-width: var(--vsc-row-border-bottom-width);
      box-sizing: border-box;
      color: var(--vscode-foreground, #cccccc);
      display: table-cell;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      height: 24px;
      overflow: hidden;
      padding-left: 10px;
      text-overflow: ellipsis;
      vertical-align: middle;
      white-space: nowrap;
    }

    :host([compact]) {
      display: block;
      height: auto;
      padding-bottom: 5px;
      width: 100% !important;
    }

    :host([compact]:first-child) {
      padding-top: 10px;
    }

    :host([compact]:last-child) {
      padding-bottom: 10px;
    }

    .wrapper {
      overflow: inherit;
      text-overflow: inherit;
      white-space: inherit;
      width: 100%;
    }

    .column-label {
      font-weight: bold;
    }
  `,
  ],
  p_ = tw;
var ou = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  ln = class extends R {
    constructor() {
      (super(...arguments),
        (this.role = "cell"),
        (this.columnLabel = ""),
        (this.compact = !1));
    }
    render() {
      let e = this.columnLabel
        ? y`<div class="column-label" role="presentation">
          ${this.columnLabel}
        </div>`
        : k;
      return y`
      <div class="wrapper">
        ${e}
        <slot></slot>
      </div>
    `;
    }
  };
ln.styles = p_;
ou([u({ reflect: !0 })], ln.prototype, "role", void 0);
ou([u({ attribute: "column-label" })], ln.prototype, "columnLabel", void 0);
ou([u({ type: Boolean, reflect: !0 })], ln.prototype, "compact", void 0);
ln = ou([A("vscode-table-cell")], ln);
var CD = T({
  tagName: "vscode-table-cell",
  elementClass: ln,
  react: m_.default,
  displayName: "VscodeTableCell",
});
var b_ = M(I(), 1);
var ow = [
    z,
    O`
    :host {
      background-color: var(
        --vscode-keybindingTable-headerBackground,
        rgba(204, 204, 204, 0.04)
      );
      display: table;
      table-layout: fixed;
      width: 100%;
    }
  `,
  ],
  v_ = ow;
var g_ = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  ha = class extends R {
    constructor() {
      (super(...arguments), (this.role = "rowgroup"));
    }
    render() {
      return y` <slot></slot> `;
    }
  };
ha.styles = v_;
g_([u({ reflect: !0 })], ha.prototype, "role", void 0);
ha = g_([A("vscode-table-header")], ha);
var kD = T({
  tagName: "vscode-table-header",
  elementClass: ha,
  react: b_.default,
  displayName: "VscodeTableHeader",
});
var __ = M(I(), 1);
var iw = [
    z,
    O`
    :host {
      box-sizing: border-box;
      color: var(--vscode-foreground, #cccccc);
      display: table-cell;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: bold;
      line-height: 20px;
      overflow: hidden;
      padding-bottom: 5px;
      padding-left: 10px;
      padding-right: 0;
      padding-top: 5px;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .wrapper {
      box-sizing: inherit;
      overflow: inherit;
      text-overflow: inherit;
      white-space: inherit;
      width: 100%;
    }
  `,
  ],
  y_ = iw;
var iu = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  an = class extends R {
    constructor() {
      (super(...arguments),
        (this.minWidth = "0"),
        (this.index = -1),
        (this.role = "columnheader"));
    }
    willUpdate(e) {
      e.has("minWidth") &&
        this.index > -1 &&
        this.dispatchEvent(
          new CustomEvent("vsc-table-change-min-column-width", {
            detail: { columnIndex: this.index, propertyValue: this.minWidth },
            bubbles: !0,
          }),
        );
    }
    render() {
      return y`
      <div class="wrapper">
        <slot></slot>
      </div>
    `;
    }
  };
an.styles = y_;
iu([u({ attribute: "min-width" })], an.prototype, "minWidth", void 0);
iu([u({ type: Number })], an.prototype, "index", void 0);
iu([u({ reflect: !0 })], an.prototype, "role", void 0);
an = iu([A("vscode-table-header-cell")], an);
var QD = T({
  tagName: "vscode-table-header-cell",
  elementClass: an,
  react: __.default,
  displayName: "VscodeTableHeaderCell",
});
var C_ = M(I(), 1);
var nw = [
    z,
    O`
    :host {
      border-top-color: var(
        --vscode-editorGroup-border,
        rgba(255, 255, 255, 0.09)
      );
      border-top-style: solid;
      border-top-width: var(--vsc-row-border-top-width);
      display: var(--vsc-row-display);
      width: 100%;
    }
  `,
  ],
  x_ = nw;
var S_ = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  fa = class extends R {
    constructor() {
      (super(...arguments), (this.role = "row"));
    }
    render() {
      return y` <slot></slot> `;
    }
  };
fa.styles = x_;
S_([u({ reflect: !0 })], fa.prototype, "role", void 0);
fa = S_([A("vscode-table-row")], fa);
var r4 = T({
  tagName: "vscode-table-row",
  elementClass: fa,
  react: C_.default,
  displayName: "VscodeTableRow",
});
var w_ = M(I(), 1);
var lw = [
    z,
    O`
    :host {
      display: block;
      overflow: hidden;
    }

    :host(:focus-visible) {
      outline-color: var(--vscode-focusBorder, #0078d4);
      outline-offset: 3px;
      outline-style: solid;
      outline-width: 1px;
    }

    :host([panel]) {
      background-color: var(--vscode-panel-background, #181818);
    }
  `,
  ],
  E_ = lw;
var pa = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  ao = class extends R {
    constructor() {
      (super(...arguments),
        (this.hidden = !1),
        (this.ariaLabelledby = ""),
        (this.panel = !1),
        (this.role = "tabpanel"),
        (this.tabIndex = 0));
    }
    render() {
      return y` <slot></slot> `;
    }
  };
ao.styles = E_;
pa([u({ type: Boolean, reflect: !0 })], ao.prototype, "hidden", void 0);
pa(
  [u({ reflect: !0, attribute: "aria-labelledby" })],
  ao.prototype,
  "ariaLabelledby",
  void 0,
);
pa([u({ type: Boolean, reflect: !0 })], ao.prototype, "panel", void 0);
pa([u({ reflect: !0 })], ao.prototype, "role", void 0);
pa([u({ type: Number, reflect: !0 })], ao.prototype, "tabIndex", void 0);
ao = pa([A("vscode-tab-panel")], ao);
var x4 = T({
  tagName: "vscode-tab-panel",
  elementClass: ao,
  react: w_.default,
  displayName: "VscodeTabPanel",
});
var O_ = M(I(), 1);
var aw = [
    z,
    O`
    :host {
      display: block;
    }

    .header {
      align-items: center;
      display: flex;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      width: 100%;
    }

    .header {
      border-bottom-color: var(--vscode-settings-headerBorder, #2b2b2b);
      border-bottom-style: solid;
      border-bottom-width: 1px;
    }

    .header.panel {
      background-color: var(--vscode-panel-background, #181818);
      border-bottom-width: 0;
      box-sizing: border-box;
      padding-left: 8px;
      padding-right: 8px;
    }

    .tablist {
      display: flex;
      margin-bottom: -1px;
    }

    slot[name='addons'] {
      display: block;
      margin-left: auto;
    }
  `,
  ],
  T_ = aw;
var Ls = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  gi = class extends R {
    constructor() {
      (super(),
        (this.panel = !1),
        (this.selectedIndex = 0),
        (this._tabHeaders = []),
        (this._tabPanels = []),
        (this._componentId = ""),
        (this._tabFocus = 0),
        (this._componentId = Fc()));
    }
    attributeChangedCallback(e, o, i) {
      (super.attributeChangedCallback(e, o, i),
        e === "selected-index" && this._setActiveTab(),
        e === "panel" &&
          (this._tabHeaders.forEach((n) => (n.panel = i !== null)),
          this._tabPanels.forEach((n) => (n.panel = i !== null))));
    }
    _dispatchSelectEvent() {
      this.dispatchEvent(
        new CustomEvent("vsc-tabs-select", {
          detail: { selectedIndex: this.selectedIndex },
          composed: !0,
        }),
      );
    }
    _setActiveTab() {
      ((this._tabFocus = this.selectedIndex),
        this._tabPanels.forEach((e, o) => {
          e.hidden = o !== this.selectedIndex;
        }),
        this._tabHeaders.forEach((e, o) => {
          e.active = o === this.selectedIndex;
        }));
    }
    _focusPrevTab() {
      this._tabFocus === 0
        ? (this._tabFocus = this._tabHeaders.length - 1)
        : (this._tabFocus -= 1);
    }
    _focusNextTab() {
      this._tabFocus === this._tabHeaders.length - 1
        ? (this._tabFocus = 0)
        : (this._tabFocus += 1);
    }
    _onHeaderKeyDown(e) {
      ((e.key === "ArrowLeft" || e.key === "ArrowRight") &&
        (e.preventDefault(),
        this._tabHeaders[this._tabFocus].setAttribute("tabindex", "-1"),
        e.key === "ArrowLeft"
          ? this._focusPrevTab()
          : e.key === "ArrowRight" && this._focusNextTab(),
        this._tabHeaders[this._tabFocus].setAttribute("tabindex", "0"),
        this._tabHeaders[this._tabFocus].focus()),
        e.key === "Enter" &&
          (e.preventDefault(),
          (this.selectedIndex = this._tabFocus),
          this._dispatchSelectEvent()));
    }
    _moveHeadersToHeaderSlot() {
      let e = this._mainSlotElements.filter((o) => o instanceof At);
      e.length > 0 && e.forEach((o) => o.setAttribute("slot", "header"));
    }
    _onMainSlotChange() {
      (this._moveHeadersToHeaderSlot(),
        (this._tabPanels = this._mainSlotElements.filter(
          (e) => e instanceof ao,
        )),
        this._tabPanels.forEach((e, o) => {
          ((e.ariaLabelledby = `t${this._componentId}-h${o}`),
            (e.id = `t${this._componentId}-p${o}`),
            (e.panel = this.panel));
        }),
        this._setActiveTab());
    }
    _onHeaderSlotChange() {
      ((this._tabHeaders = this._headerSlotElements.filter(
        (e) => e instanceof At,
      )),
        this._tabHeaders.forEach((e, o) => {
          ((e.tabId = o),
            (e.id = `t${this._componentId}-h${o}`),
            (e.ariaControls = `t${this._componentId}-p${o}`),
            (e.panel = this.panel),
            (e.active = o === this.selectedIndex));
        }));
    }
    _onHeaderClick(e) {
      let i = e.composedPath().find((n) => n instanceof At);
      i &&
        ((this.selectedIndex = i.tabId),
        this._setActiveTab(),
        this._dispatchSelectEvent());
    }
    render() {
      return y`
      <div
        class=${$({ header: !0, panel: this.panel })}
        @click=${this._onHeaderClick}
        @keydown=${this._onHeaderKeyDown}
      >
        <div role="tablist" class="tablist">
          <slot
            name="header"
            @slotchange=${this._onHeaderSlotChange}
            role="tablist"
          ></slot>
        </div>
        <slot name="addons"></slot>
      </div>
      <slot @slotchange=${this._onMainSlotChange}></slot>
    `;
    }
  };
gi.styles = T_;
Ls([u({ type: Boolean, reflect: !0 })], gi.prototype, "panel", void 0);
Ls(
  [u({ type: Number, reflect: !0, attribute: "selected-index" })],
  gi.prototype,
  "selectedIndex",
  void 0,
);
Ls([Se({ slot: "header" })], gi.prototype, "_headerSlotElements", void 0);
Ls([Se()], gi.prototype, "_mainSlotElements", void 0);
gi = Ls([A("vscode-tabs")], gi);
var I4 = T({
  tagName: "vscode-tabs",
  elementClass: gi,
  react: O_.default,
  events: { onVscTabsSelect: "vsc-tabs-select" },
  displayName: "VscodeTabs",
});
var R_ = M(I(), 1);
var sw = [
    z,
    O`
    :host {
      display: inline-block;
      height: auto;
      position: relative;
      width: 320px;
    }

    :host([cols]) {
      width: auto;
    }

    :host([rows]) {
      height: auto;
    }

    .shadow {
      box-shadow: var(--vscode-scrollbar-shadow, #000000) 0 6px 6px -6px inset;
      display: none;
      inset: 0 0 auto 0;
      height: 6px;
      pointer-events: none;
      position: absolute;
      width: 100%;
    }

    .shadow.visible {
      display: block;
    }

    textarea {
      background-color: var(--vscode-settings-textInputBackground, #313131);
      border-color: var(--vscode-settings-textInputBorder, transparent);
      border-radius: 4px;
      border-style: solid;
      border-width: 1px;
      box-sizing: border-box;
      color: var(--vscode-settings-textInputForeground, #cccccc);
      display: block;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      height: 100%;
      width: 100%;
    }

    :host([cols]) textarea {
      width: auto;
    }

    :host([rows]) textarea {
      height: auto;
    }

    :host([invalid]) textarea,
    :host(:invalid) textarea {
      background-color: var(--vscode-inputValidation-errorBackground, #5a1d1d);
      border-color: var(--vscode-inputValidation-errorBorder, #be1100);
    }

    textarea.monospace {
      background-color: var(--vscode-editor-background, #1f1f1f);
      color: var(--vscode-editor-foreground, #cccccc);
      font-family: var(--vscode-editor-font-family, monospace);
      font-size: var(--vscode-editor-font-size, 14px);
      font-weight: var(--vscode-editor-font-weight, normal);
    }

    .textarea.monospace::placeholder {
      color: var(
        --vscode-editor-inlineValuesForeground,
        rgba(255, 255, 255, 0.5)
      );
    }

    textarea.cursor-pointer {
      cursor: pointer;
    }

    textarea:focus {
      border-color: var(--vscode-focusBorder, #0078d4);
      outline: none;
    }

    textarea::placeholder {
      color: var(--vscode-input-placeholderForeground, #989898);
      opacity: 1;
    }

    textarea::-webkit-scrollbar-track {
      background-color: transparent;
    }

    textarea::-webkit-scrollbar {
      width: 14px;
    }

    textarea::-webkit-scrollbar-thumb {
      background-color: transparent;
    }

    textarea:hover::-webkit-scrollbar-thumb {
      background-color: var(
        --vscode-scrollbarSlider-background,
        rgba(121, 121, 121, 0.4)
      );
    }

    textarea::-webkit-scrollbar-thumb:hover {
      background-color: var(
        --vscode-scrollbarSlider-hoverBackground,
        rgba(100, 100, 100, 0.7)
      );
    }

    textarea::-webkit-scrollbar-thumb:active {
      background-color: var(
        --vscode-scrollbarSlider-activeBackground,
        rgba(191, 191, 191, 0.4)
      );
    }

    textarea::-webkit-scrollbar-corner {
      background-color: transparent;
    }

    textarea::-webkit-resizer {
      background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAHCAYAAADEUlfTAAAAAXNSR0IB2cksfwAAAAlwSFlzAAALEwAACxMBAJqcGAAAACJJREFUeJxjYMAOZuIQZ5j5//9/rJJESczEKYGsG6cEXgAAsEEefMxkua4AAAAASUVORK5CYII=');
      background-repeat: no-repeat;
      background-position: right bottom;
    }
  `,
  ],
  A_ = sw;
var Ne = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  de = class extends R {
    set value(e) {
      ((this._value = e), this._internals.setFormValue(e));
    }
    get value() {
      return this._value;
    }
    get wrappedElement() {
      return this._textareaEl;
    }
    get form() {
      return this._internals.form;
    }
    get type() {
      return "textarea";
    }
    get validity() {
      return this._internals.validity;
    }
    get validationMessage() {
      return this._internals.validationMessage;
    }
    get willValidate() {
      return this._internals.willValidate;
    }
    set minlength(e) {
      this.minLength = e;
    }
    get minlength() {
      return this.minLength;
    }
    set maxlength(e) {
      this.maxLength = e;
    }
    get maxlength() {
      return this.maxLength;
    }
    constructor() {
      (super(),
        (this.autocomplete = void 0),
        (this.autofocus = !1),
        (this.defaultValue = ""),
        (this.disabled = !1),
        (this.invalid = !1),
        (this.label = ""),
        (this.maxLength = void 0),
        (this.minLength = void 0),
        (this.rows = void 0),
        (this.cols = void 0),
        (this.name = void 0),
        (this.placeholder = void 0),
        (this.readonly = !1),
        (this.resize = "none"),
        (this.required = !1),
        (this.spellcheck = !1),
        (this.monospace = !1),
        (this._value = ""),
        (this._textareaPointerCursor = !1),
        (this._shadow = !1),
        (this._internals = this.attachInternals()));
    }
    connectedCallback() {
      (super.connectedCallback(),
        this.updateComplete.then(() => {
          (this._textareaEl.checkValidity(),
            this._setValidityFromInput(),
            this._internals.setFormValue(this._textareaEl.value));
        }));
    }
    updated(e) {
      let o = ["maxLength", "minLength", "required"];
      for (let i of e.keys())
        if (o.includes(String(i))) {
          this.updateComplete.then(() => {
            this._setValidityFromInput();
          });
          break;
        }
    }
    formResetCallback() {
      this.value = this.defaultValue;
    }
    formStateRestoreCallback(e, o) {
      this.updateComplete.then(() => {
        this._value = e;
      });
    }
    checkValidity() {
      return this._internals.checkValidity();
    }
    reportValidity() {
      return this._internals.reportValidity();
    }
    _setValidityFromInput() {
      this._internals.setValidity(
        this._textareaEl.validity,
        this._textareaEl.validationMessage,
        this._textareaEl,
      );
    }
    _dataChanged() {
      ((this._value = this._textareaEl.value),
        this._internals.setFormValue(this._textareaEl.value));
    }
    _handleChange() {
      (this._dataChanged(),
        this._setValidityFromInput(),
        this.dispatchEvent(new Event("change")));
    }
    _handleInput() {
      (this._dataChanged(), this._setValidityFromInput());
    }
    _handleMouseMove(e) {
      if (this._textareaEl.clientHeight >= this._textareaEl.scrollHeight) {
        this._textareaPointerCursor = !1;
        return;
      }
      let o = 14,
        i = 1,
        n = this._textareaEl.getBoundingClientRect(),
        l = e.clientX;
      this._textareaPointerCursor = l >= n.left + n.width - o - i * 2;
    }
    _handleScroll() {
      this._shadow = this._textareaEl.scrollTop > 0;
    }
    render() {
      return y`
      <div
        class=${$({ shadow: !0, visible: this._shadow })}
      ></div>
      <textarea
        autocomplete=${X(this.autocomplete)}
        ?autofocus=${this.autofocus}
        ?disabled=${this.disabled}
        aria-label=${this.label}
        id="textarea"
        class=${$({ monospace: this.monospace, "cursor-pointer": this._textareaPointerCursor })}
        maxlength=${X(this.maxLength)}
        minlength=${X(this.minLength)}
        rows=${X(this.rows)}
        cols=${X(this.cols)}
        name=${X(this.name)}
        placeholder=${X(this.placeholder)}
        ?readonly=${this.readonly}
        .style=${ze({ resize: this.resize })}
        ?required=${this.required}
        spellcheck=${this.spellcheck}
        @change=${this._handleChange}
        @input=${this._handleInput}
        @mousemove=${this._handleMouseMove}
        @scroll=${this._handleScroll}
        .value=${this._value}
      ></textarea>
    `;
    }
  };
de.styles = A_;
de.formAssociated = !0;
de.shadowRootOptions = { ...Ge.shadowRootOptions, delegatesFocus: !0 };
Ne([u()], de.prototype, "autocomplete", void 0);
Ne([u({ type: Boolean, reflect: !0 })], de.prototype, "autofocus", void 0);
Ne([u({ attribute: "default-value" })], de.prototype, "defaultValue", void 0);
Ne([u({ type: Boolean, reflect: !0 })], de.prototype, "disabled", void 0);
Ne([u({ type: Boolean, reflect: !0 })], de.prototype, "invalid", void 0);
Ne([u({ attribute: !1 })], de.prototype, "label", void 0);
Ne([u({ type: Number })], de.prototype, "maxLength", void 0);
Ne([u({ type: Number })], de.prototype, "minLength", void 0);
Ne([u({ type: Number })], de.prototype, "rows", void 0);
Ne([u({ type: Number })], de.prototype, "cols", void 0);
Ne([u()], de.prototype, "name", void 0);
Ne([u()], de.prototype, "placeholder", void 0);
Ne([u({ type: Boolean, reflect: !0 })], de.prototype, "readonly", void 0);
Ne([u()], de.prototype, "resize", void 0);
Ne([u({ type: Boolean, reflect: !0 })], de.prototype, "required", void 0);
Ne([u({ type: Boolean })], de.prototype, "spellcheck", void 0);
Ne([u({ type: Boolean, reflect: !0 })], de.prototype, "monospace", void 0);
Ne([u()], de.prototype, "value", null);
Ne([fe("#textarea")], de.prototype, "_textareaEl", void 0);
Ne([U()], de.prototype, "_value", void 0);
Ne([U()], de.prototype, "_textareaPointerCursor", void 0);
Ne([U()], de.prototype, "_shadow", void 0);
de = Ne([A("vscode-textarea")], de);
var rw = T({
    tagName: "vscode-textarea",
    elementClass: de,
    react: R_.default,
    displayName: "VscodeTextarea",
    events: { onChange: "change", onInput: "input", onInvalid: "invalid" },
  }),
  Gf = rw;
var N_ = M(I(), 1);
var z_ = Ji(Wl()),
  cw = [
    z,
    O`
    :host {
      display: inline-block;
      width: 320px;
    }

    .root {
      align-items: center;
      background-color: var(--vscode-settings-textInputBackground, #313131);
      border-color: var(
        --vscode-settings-textInputBorder,
        var(--vscode-settings-textInputBackground, #3c3c3c)
      );
      border-radius: 4px;
      border-style: solid;
      border-width: 1px;
      box-sizing: border-box;
      color: var(--vscode-settings-textInputForeground, #cccccc);
      display: flex;
      max-width: 100%;
      position: relative;
      width: 100%;
    }

    :host([focused]) .root {
      border-color: var(--vscode-focusBorder, #0078d4);
    }

    :host([invalid]),
    :host(:invalid) {
      border-color: var(--vscode-inputValidation-errorBorder, #be1100);
    }

    :host([invalid]) input,
    :host(:invalid) input {
      background-color: var(--vscode-inputValidation-errorBackground, #5a1d1d);
    }

    ::slotted([slot='content-before']) {
      display: block;
      margin-left: 2px;
    }

    ::slotted([slot='content-after']) {
      display: block;
      margin-right: 2px;
    }

    slot[name='content-before'],
    slot[name='content-after'] {
      align-items: center;
      display: flex;
    }

    input {
      background-color: var(--vscode-settings-textInputBackground, #313131);
      border: 0;
      box-sizing: border-box;
      color: var(--vscode-settings-textInputForeground, #cccccc);
      display: block;
      font-family: var(--vscode-font-family, ${z_});
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, 'normal');
      line-height: 18px;
      outline: none;
      padding-bottom: 3px;
      padding-left: 4px;
      padding-right: 4px;
      padding-top: 3px;
      width: 100%;
    }

    input:read-only:not([type='file']) {
      cursor: not-allowed;
    }

    input::placeholder {
      color: var(--vscode-input-placeholderForeground, #989898);
      opacity: 1;
    }

    input[type='file'] {
      line-height: 24px;
      padding-bottom: 0;
      padding-left: 2px;
      padding-top: 0;
    }

    input[type='file']::file-selector-button {
      background-color: var(--vscode-button-background, #0078d4);
      border: 0;
      border-radius: 2px;
      color: var(--vscode-button-foreground, #ffffff);
      cursor: pointer;
      font-family: var(--vscode-font-family, ${z_});
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, 'normal');
      line-height: 20px;
      padding: 0 14px;
    }

    input[type='file']::file-selector-button:hover {
      background-color: var(--vscode-button-hoverBackground, #026ec1);
    }
  `,
  ],
  V_ = cw;
var Ae = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  ae = class extends R {
    set type(e) {
      let o = [
        "color",
        "date",
        "datetime-local",
        "email",
        "file",
        "month",
        "number",
        "password",
        "search",
        "tel",
        "text",
        "time",
        "url",
        "week",
      ];
      this._type = o.includes(e) ? e : "text";
    }
    get type() {
      return this._type;
    }
    set value(e) {
      (this.type !== "file" &&
        ((this._value = e), this._internals.setFormValue(e)),
        this.updateComplete.then(() => {
          this._setValidityFromInput();
        }));
    }
    get value() {
      return this._value;
    }
    set minlength(e) {
      this.minLength = e;
    }
    get minlength() {
      return this.minLength;
    }
    set maxlength(e) {
      this.maxLength = e;
    }
    get maxlength() {
      return this.maxLength;
    }
    get form() {
      return this._internals.form;
    }
    get validity() {
      return this._internals.validity;
    }
    get validationMessage() {
      return this._internals.validationMessage;
    }
    get willValidate() {
      return this._internals.willValidate;
    }
    checkValidity() {
      return (this._setValidityFromInput(), this._internals.checkValidity());
    }
    reportValidity() {
      return (this._setValidityFromInput(), this._internals.reportValidity());
    }
    get wrappedElement() {
      return this._inputEl;
    }
    constructor() {
      (super(),
        (this.autocomplete = void 0),
        (this.autofocus = !1),
        (this.defaultValue = ""),
        (this.disabled = !1),
        (this.focused = !1),
        (this.invalid = !1),
        (this.label = ""),
        (this.max = void 0),
        (this.maxLength = void 0),
        (this.min = void 0),
        (this.minLength = void 0),
        (this.multiple = !1),
        (this.name = void 0),
        (this.pattern = void 0),
        (this.placeholder = void 0),
        (this.readonly = !1),
        (this.required = !1),
        (this.step = void 0),
        (this._value = ""),
        (this._type = "text"),
        (this._internals = this.attachInternals()));
    }
    connectedCallback() {
      (super.connectedCallback(),
        this.updateComplete.then(() => {
          (this._inputEl.checkValidity(),
            this._setValidityFromInput(),
            this._internals.setFormValue(this._inputEl.value));
        }));
    }
    attributeChangedCallback(e, o, i) {
      (super.attributeChangedCallback(e, o, i),
        [
          "max",
          "maxlength",
          "min",
          "minlength",
          "pattern",
          "required",
          "step",
        ].includes(e) &&
          this.updateComplete.then(() => {
            this._setValidityFromInput();
          }));
    }
    formResetCallback() {
      ((this.value = this.defaultValue), this.requestUpdate());
    }
    formStateRestoreCallback(e, o) {
      this.value = e;
    }
    _dataChanged() {
      if (
        ((this._value = this._inputEl.value),
        this.type === "file" && this._inputEl.files)
      )
        for (let e of this._inputEl.files) this._internals.setFormValue(e);
      else this._internals.setFormValue(this._inputEl.value);
    }
    _setValidityFromInput() {
      this._inputEl &&
        this._internals.setValidity(
          this._inputEl.validity,
          this._inputEl.validationMessage,
          this._inputEl,
        );
    }
    _onInput() {
      (this._dataChanged(), this._setValidityFromInput());
    }
    _onChange() {
      (this._dataChanged(),
        this._setValidityFromInput(),
        this.dispatchEvent(new Event("change")));
    }
    _onFocus() {
      this.focused = !0;
    }
    _onBlur() {
      this.focused = !1;
    }
    _onKeyDown(e) {
      e.key === "Enter" &&
        this._internals.form &&
        this._internals.form?.requestSubmit();
    }
    render() {
      return y`
      <div class="root">
        <slot name="content-before"></slot>
        <input
          id="input"
          type=${this.type}
          ?autofocus=${this.autofocus}
          autocomplete=${X(this.autocomplete)}
          aria-label=${this.label}
          ?disabled=${this.disabled}
          max=${X(this.max)}
          maxlength=${X(this.maxLength)}
          min=${X(this.min)}
          minlength=${X(this.minLength)}
          ?multiple=${this.multiple}
          name=${X(this.name)}
          pattern=${X(this.pattern)}
          placeholder=${X(this.placeholder)}
          ?readonly=${this.readonly}
          ?required=${this.required}
          step=${X(this.step)}
          .value=${this._value}
          @blur=${this._onBlur}
          @change=${this._onChange}
          @focus=${this._onFocus}
          @input=${this._onInput}
          @keydown=${this._onKeyDown}
        />
        <slot name="content-after"></slot>
      </div>
    `;
    }
  };
ae.styles = V_;
ae.formAssociated = !0;
ae.shadowRootOptions = { ...Ge.shadowRootOptions, delegatesFocus: !0 };
Ae([u()], ae.prototype, "autocomplete", void 0);
Ae([u({ type: Boolean, reflect: !0 })], ae.prototype, "autofocus", void 0);
Ae([u({ attribute: "default-value" })], ae.prototype, "defaultValue", void 0);
Ae([u({ type: Boolean, reflect: !0 })], ae.prototype, "disabled", void 0);
Ae([u({ type: Boolean, reflect: !0 })], ae.prototype, "focused", void 0);
Ae([u({ type: Boolean, reflect: !0 })], ae.prototype, "invalid", void 0);
Ae([u({ attribute: !1 })], ae.prototype, "label", void 0);
Ae([u({ type: Number })], ae.prototype, "max", void 0);
Ae([u({ type: Number })], ae.prototype, "maxLength", void 0);
Ae([u({ type: Number })], ae.prototype, "min", void 0);
Ae([u({ type: Number })], ae.prototype, "minLength", void 0);
Ae([u({ type: Boolean, reflect: !0 })], ae.prototype, "multiple", void 0);
Ae([u({ reflect: !0 })], ae.prototype, "name", void 0);
Ae([u()], ae.prototype, "pattern", void 0);
Ae([u()], ae.prototype, "placeholder", void 0);
Ae([u({ type: Boolean, reflect: !0 })], ae.prototype, "readonly", void 0);
Ae([u({ type: Boolean, reflect: !0 })], ae.prototype, "required", void 0);
Ae([u({ type: Number })], ae.prototype, "step", void 0);
Ae([u({ reflect: !0 })], ae.prototype, "type", null);
Ae([u()], ae.prototype, "value", null);
Ae([fe("#input")], ae.prototype, "_inputEl", void 0);
Ae([U()], ae.prototype, "_value", void 0);
Ae([U()], ae.prototype, "_type", void 0);
ae = Ae([A("vscode-textfield")], ae);
var uw = T({
    tagName: "vscode-textfield",
    elementClass: ae,
    react: N_.default,
    displayName: "VscodeTextfield",
    events: { onChange: "change", onInput: "input", onInvalid: "invalid" },
  }),
  Rt = uw;
var M_ = M(I(), 1);
var dw = [
    z,
    O`
    :host {
      display: inline-flex;
    }

    button {
      align-items: center;
      background-color: transparent;
      border: 0;
      border-radius: 5px;
      color: var(--vscode-foreground, #cccccc);
      cursor: pointer;
      display: flex;
      outline-offset: -1px;
      outline-width: 1px;
      padding: 0;
      user-select: none;
    }

    button:focus-visible {
      outline-color: var(--vscode-focusBorder, #0078d4);
      outline-style: solid;
    }

    button:hover {
      background-color: var(
        --vscode-toolbar-hoverBackground,
        rgba(90, 93, 94, 0.31)
      );
      outline-style: dashed;
      outline-color: var(--vscode-toolbar-hoverOutline, transparent);
    }

    button:active {
      background-color: var(
        --vscode-toolbar-activeBackground,
        rgba(99, 102, 103, 0.31)
      );
    }

    button.checked {
      background-color: var(
        --vscode-inputOption-activeBackground,
        rgba(36, 137, 219, 0.51)
      );
      outline-color: var(--vscode-inputOption-activeBorder, #2488db);
      outline-style: solid;
      color: var(--vscode-inputOption-activeForeground, #ffffff);
    }

    button.checked vscode-icon {
      color: var(--vscode-inputOption-activeForeground, #ffffff);
    }

    vscode-icon {
      display: block;
      padding: 3px;
    }

    slot:not(.empty) {
      align-items: center;
      display: flex;
      height: 22px;
      padding: 0 5px 0 2px;
    }

    slot.textOnly:not(.empty) {
      padding: 0 5px;
    }
  `,
  ],
  D_ = dw;
var Qn = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Ro = class extends R {
    constructor() {
      (super(...arguments),
        (this.icon = ""),
        (this.label = void 0),
        (this.toggleable = !1),
        (this.checked = !1),
        (this._isSlotEmpty = !0));
    }
    _handleSlotChange() {
      this._isSlotEmpty = !((this._assignedNodes?.length ?? 0) > 0);
    }
    _handleButtonClick() {
      this.toggleable &&
        ((this.checked = !this.checked),
        this.dispatchEvent(new Event("change")));
    }
    render() {
      let e = this.checked ? "true" : "false";
      return y`
      <button
        type="button"
        aria-label=${X(this.label)}
        role=${X(this.toggleable ? "switch" : void 0)}
        aria-checked=${X(this.toggleable ? e : void 0)}
        class=${$({ checked: this.toggleable && this.checked })}
        @click=${this._handleButtonClick}
      >
        ${this.icon ? y`<vscode-icon name=${this.icon}></vscode-icon>` : k}
        <slot
          @slotchange=${this._handleSlotChange}
          class=${$({ empty: this._isSlotEmpty, textOnly: !this.icon })}
        ></slot>
      </button>
    `;
    }
  };
Ro.styles = D_;
Qn([u({ reflect: !0 })], Ro.prototype, "icon", void 0);
Qn([u()], Ro.prototype, "label", void 0);
Qn([u({ type: Boolean, reflect: !0 })], Ro.prototype, "toggleable", void 0);
Qn([u({ type: Boolean, reflect: !0 })], Ro.prototype, "checked", void 0);
Qn([U()], Ro.prototype, "_isSlotEmpty", void 0);
Qn([Yy()], Ro.prototype, "_assignedNodes", void 0);
Ro = Qn([A("vscode-toolbar-button")], Ro);
var DM = T({
  tagName: "vscode-toolbar-button",
  elementClass: Ro,
  react: M_.default,
  displayName: "VscodeToolbarButton",
  events: { onChange: "change" },
});
var k_ = M(I(), 1);
var hw = [
    z,
    O`
    :host {
      display: block;
    }

    div {
      gap: 4px;
      display: flex;
      align-items: center;
    }
  `,
  ],
  B_ = hw;
var fw = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  qs = class extends R {
    render() {
      return y`<div><slot></slot></div>`;
    }
  };
qs.styles = B_;
qs = fw([A("vscode-toolbar-container")], qs);
var YM = T({
  tagName: "vscode-toolbar-container",
  elementClass: qs,
  react: k_.default,
  displayName: "VscodeToolbarContainer",
});
var $_ = M(I(), 1);
var sn = class extends Event {
  constructor(e, o, i, n) {
    (super("context-request", { bubbles: !0, composed: !0 }),
      (this.context = e),
      (this.contextTarget = o),
      (this.callback = i),
      (this.subscribe = n ?? !1));
  }
};
var ma = class {
  constructor(e, o, i, n) {
    if (
      ((this.subscribe = !1),
      (this.provided = !1),
      (this.value = void 0),
      (this.t = (l, a) => {
        (this.unsubscribe &&
          (this.unsubscribe !== a && ((this.provided = !1), this.unsubscribe()),
          this.subscribe || this.unsubscribe()),
          (this.value = l),
          this.host.requestUpdate(),
          (this.provided && !this.subscribe) ||
            ((this.provided = !0), this.callback && this.callback(l, a)),
          (this.unsubscribe = a));
      }),
      (this.host = e),
      o.context !== void 0)
    ) {
      let l = o;
      ((this.context = l.context),
        (this.callback = l.callback),
        (this.subscribe = l.subscribe ?? !1));
    } else
      ((this.context = o), (this.callback = i), (this.subscribe = n ?? !1));
    this.host.addController(this);
  }
  hostConnected() {
    this.dispatchRequest();
  }
  hostDisconnected() {
    this.unsubscribe && (this.unsubscribe(), (this.unsubscribe = void 0));
  }
  dispatchRequest() {
    this.host.dispatchEvent(
      new sn(this.context, this.host, this.t, this.subscribe),
    );
  }
};
var nu = class {
  get value() {
    return this.o;
  }
  set value(e) {
    this.setValue(e);
  }
  setValue(e, o = !1) {
    let i = o || !Object.is(e, this.o);
    ((this.o = e), i && this.updateObservers());
  }
  constructor(e) {
    ((this.subscriptions = new Map()),
      (this.updateObservers = () => {
        for (let [o, { disposer: i }] of this.subscriptions) o(this.o, i);
      }),
      e !== void 0 && (this.value = e));
  }
  addCallback(e, o, i) {
    if (!i) return void e(this.value);
    this.subscriptions.has(e) ||
      this.subscriptions.set(e, {
        disposer: () => {
          this.subscriptions.delete(e);
        },
        consumerHost: o,
      });
    let { disposer: n } = this.subscriptions.get(e);
    e(this.value, n);
  }
  clearCallbacks() {
    this.subscriptions.clear();
  }
};
var Yf = class extends Event {
    constructor(e, o) {
      (super("context-provider", { bubbles: !0, composed: !0 }),
        (this.context = e),
        (this.contextTarget = o));
    }
  },
  va = class extends nu {
    constructor(e, o, i) {
      (super(o.context !== void 0 ? o.initialValue : i),
        (this.onContextRequest = (n) => {
          if (n.context !== this.context) return;
          let l = n.contextTarget ?? n.composedPath()[0];
          l !== this.host &&
            (n.stopPropagation(), this.addCallback(n.callback, l, n.subscribe));
        }),
        (this.onProviderRequest = (n) => {
          if (
            n.context !== this.context ||
            (n.contextTarget ?? n.composedPath()[0]) === this.host
          )
            return;
          let l = new Set();
          for (let [a, { consumerHost: s }] of this.subscriptions)
            l.has(a) ||
              (l.add(a), s.dispatchEvent(new sn(this.context, s, a, !0)));
          n.stopPropagation();
        }),
        (this.host = e),
        o.context !== void 0 ? (this.context = o.context) : (this.context = o),
        this.attachListeners(),
        this.host.addController?.(this));
    }
    attachListeners() {
      (this.host.addEventListener("context-request", this.onContextRequest),
        this.host.addEventListener("context-provider", this.onProviderRequest));
    }
    hostConnected() {
      this.host.dispatchEvent(new Yf(this.context, this.host));
    }
  };
function lu({ context: t }) {
  return (e, o) => {
    let i = new WeakMap();
    if (typeof o == "object")
      return {
        get() {
          return e.get.call(this);
        },
        set(n) {
          return (i.get(this).setValue(n), e.set.call(this, n));
        },
        init(n) {
          return (
            i.set(this, new va(this, { context: t, initialValue: n })),
            n
          );
        },
      };
    {
      e.constructor.addInitializer((a) => {
        i.set(a, new va(a, { context: t }));
      });
      let n = Object.getOwnPropertyDescriptor(e, o),
        l;
      if (n === void 0) {
        let a = new WeakMap();
        l = {
          get() {
            return a.get(this);
          },
          set(s) {
            (i.get(this).setValue(s), a.set(this, s));
          },
          configurable: !0,
          enumerable: !0,
        };
      } else {
        let a = n.set;
        l = {
          ...n,
          set(s) {
            (i.get(this).setValue(s), a?.call(this, s));
          },
        };
      }
      return void Object.defineProperty(e, o, l);
    }
  };
}
function au({ context: t, subscribe: e }) {
  return (o, i) => {
    typeof i == "object"
      ? i.addInitializer(function () {
          new ma(this, {
            context: t,
            callback: (n) => {
              o.set.call(this, n);
            },
            subscribe: e,
          });
        })
      : o.constructor.addInitializer((n) => {
          new ma(n, {
            context: t,
            callback: (l) => {
              n[i] = l;
            },
            subscribe: e,
          });
        });
  };
}
var mw = [
    z,
    O`
    :host {
      --vsc-tree-item-arrow-display: flex;
      --internal-selectionBackground: var(
        --vscode-list-inactiveSelectionBackground,
        #37373d
      );
      --internal-selectionForeground: var(--vscode-foreground, #cccccc);
      --internal-selectionIconForeground: var(
        --vscode-icon-foreground,
        #cccccc
      );
      --internal-defaultIndentGuideDisplay: none;
      --internal-highlightedIndentGuideDisplay: block;

      display: block;
    }

    :host(:hover) {
      --internal-defaultIndentGuideDisplay: block;
      --internal-highlightedIndentGuideDisplay: block;
    }

    :host(:focus-within) {
      --internal-selectionBackground: var(
        --vscode-list-activeSelectionBackground,
        #04395e
      );
      --internal-selectionForeground: var(
        --vscode-list-activeSelectionForeground,
        #ffffff
      );
      --internal-selectionIconForeground: var(
        --vscode-list-activeSelectionIconForeground,
        #ffffff
      );
    }

    :host([hide-arrows]) {
      --vsc-tree-item-arrow-display: none;
    }

    :host([indent-guides='none']),
    :host([indent-guides='none']:hover) {
      --internal-defaultIndentGuideDisplay: none;
      --internal-highlightedIndentGuideDisplay: none;
    }

    :host([indent-guides='always']),
    :host([indent-guides='always']:hover) {
      --internal-defaultIndentGuideDisplay: block;
      --internal-highlightedIndentGuideDisplay: block;
    }
  `,
  ],
  H_ = mw;
var su = "vscode-list",
  ru = Symbol("configContext");
var rn = (t) => t instanceof Element && t.matches("vscode-tree-item"),
  vw = (t) => t instanceof Element && t.matches("vscode-tree"),
  cu = (t, e) => {
    let o = e.length,
      i = vw(t) ? -1 : t.level;
    ("branch" in t && (t.branch = o > 0),
      e.forEach((n, l) => {
        ("path" in t ? (n.path = [...t.path, l]) : (n.path = [l]),
          (n.level = i + 1),
          (n.dataset.path = n.path.join(".")));
      }));
  },
  U_ = (t) => {
    let e = t.lastElementChild;
    return !e || !rn(e) ? t : e.branch && e.open ? U_(e) : e;
  },
  Ff = (t) => {
    if (!t.parentElement || !rn(t.parentElement)) return null;
    let e = Xf(t.parentElement);
    return e || Ff(t.parentElement);
  },
  Xf = (t) => {
    let e = t.nextElementSibling;
    for (; e && !rn(e);) e = e.nextElementSibling;
    return e;
  },
  L_ = (t) => {
    let { parentElement: e } = t;
    if (!e || !rn(t)) return null;
    let o;
    if (t.branch && t.open) {
      let i = t.querySelector("vscode-tree-item");
      i ? (o = i) : ((o = Xf(t)), o || (o = Ff(t)));
    } else ((o = Xf(t)), o || (o = Ff(t)));
    return o || t;
  },
  q_ = (t) => {
    let { parentElement: e } = t;
    if (!e || !rn(t)) return null;
    let o = t.previousElementSibling;
    for (; o && !rn(o);) o = o.previousElementSibling;
    return !o && rn(e) ? e : o && o.branch && o.open ? U_(o) : o;
  };
function Pf(t) {
  return !t.parentElement || !rn(t.parentElement) ? null : t.parentElement;
}
var bi = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Qf = { singleClick: "singleClick", doubleClick: "doubleClick" },
  uu = { none: "none", onHover: "onHover", always: "always" },
  gw = [
    " ",
    "ArrowDown",
    "ArrowUp",
    "ArrowLeft",
    "ArrowRight",
    "Enter",
    "Escape",
    "Shift",
  ],
  so = class extends R {
    constructor() {
      (super(),
        (this.expandMode = "singleClick"),
        (this.hideArrows = !1),
        (this.indent = 8),
        (this.indentGuides = "onHover"),
        (this.multiSelect = !1),
        (this._treeContextState = {
          isShiftPressed: !1,
          activeItem: null,
          selectedItems: new Set(),
          hoveredItem: null,
          allItems: null,
          itemListUpToDate: !1,
          focusedItem: null,
          prevFocusedItem: null,
          hasBranchItem: !1,
          rootElement: this,
          highlightedItems: new Set(),
          highlightIndentGuides: () => {
            this._highlightIndentGuides();
          },
          emitSelectEvent: () => {
            this._emitSelectEvent();
          },
        }),
        (this._configContext = {
          hideArrows: this.hideArrows,
          expandMode: this.expandMode,
          indent: this.indent,
          indentGuides: this.indentGuides,
          multiSelect: this.multiSelect,
        }),
        (this._handleComponentKeyDown = (e) => {
          let o = e.key;
          switch (
            (gw.includes(o) && (e.stopPropagation(), e.preventDefault()), o)
          ) {
            case " ":
            case "Enter":
              this._handleEnterPress();
              break;
            case "ArrowDown":
              this._handleArrowDownPress();
              break;
            case "ArrowLeft":
              this._handleArrowLeftPress(e);
              break;
            case "ArrowRight":
              this._handleArrowRightPress();
              break;
            case "ArrowUp":
              this._handleArrowUpPress();
              break;
            case "Shift":
              this._handleShiftPress();
              break;
            default:
          }
        }),
        (this._handleComponentKeyUp = (e) => {
          e.key === "Shift" && (this._treeContextState.isShiftPressed = !1);
        }),
        (this._handleSlotChange = () => {
          ((this._treeContextState.itemListUpToDate = !1),
            cu(this, this._assignedTreeItems),
            this.updateComplete.then(() => {
              if (this._treeContextState.activeItem === null) {
                let e = this.querySelector(":scope > vscode-tree-item");
                e && (e.active = !0);
              }
            }));
        }),
        this.addEventListener("keyup", this._handleComponentKeyUp),
        this.addEventListener("keydown", this._handleComponentKeyDown));
    }
    connectedCallback() {
      (super.connectedCallback(), (this.role = "tree"));
    }
    willUpdate(e) {
      (this._updateConfigContext(e),
        e.has("multiSelect") &&
          (this.ariaMultiSelectable = this.multiSelect ? "true" : "false"));
    }
    expandAll() {
      this.querySelectorAll("vscode-tree-item").forEach((o) => {
        o.branch && (o.open = !0);
      });
    }
    collapseAll() {
      this.querySelectorAll("vscode-tree-item").forEach((o) => {
        o.branch && (o.open = !1);
      });
    }
    updateHasBranchItemFlag() {
      let e = this._assignedTreeItems.some((o) => o.branch);
      this._treeContextState = { ...this._treeContextState, hasBranchItem: e };
    }
    _emitSelectEvent() {
      let e = new CustomEvent("vsc-tree-select", {
        detail: Array.from(this._treeContextState.selectedItems),
      });
      this.dispatchEvent(e);
    }
    _highlightIndentGuideOfItem(e) {
      if (e.branch && e.open)
        ((e.highlightedGuides = !0),
          this._treeContextState.highlightedItems?.add(e));
      else {
        let o = Pf(e);
        o &&
          ((o.highlightedGuides = !0),
          this._treeContextState.highlightedItems?.add(o));
      }
    }
    _highlightIndentGuides() {
      this.indentGuides !== uu.none &&
        (this._treeContextState.highlightedItems?.forEach(
          (e) => (e.highlightedGuides = !1),
        ),
        this._treeContextState.highlightedItems?.clear(),
        this._treeContextState.activeItem &&
          this._highlightIndentGuideOfItem(this._treeContextState.activeItem),
        this._treeContextState.selectedItems.forEach((e) => {
          this._highlightIndentGuideOfItem(e);
        }));
    }
    _updateConfigContext(e) {
      let {
        hideArrows: o,
        expandMode: i,
        indent: n,
        indentGuides: l,
        multiSelect: a,
      } = this;
      (e.has("hideArrows") &&
        (this._configContext = { ...this._configContext, hideArrows: o }),
        e.has("expandMode") &&
          (this._configContext = { ...this._configContext, expandMode: i }),
        e.has("indent") &&
          (this._configContext = { ...this._configContext, indent: n }),
        e.has("indentGuides") &&
          (this._configContext = { ...this._configContext, indentGuides: l }),
        e.has("multiSelect") &&
          (this._configContext = { ...this._configContext, multiSelect: a }));
    }
    _focusItem(e) {
      ((e.active = !0),
        e.updateComplete.then(() => {
          (e.focus(), this._highlightIndentGuides());
        }));
    }
    _focusPrevItem() {
      if (this._treeContextState.focusedItem) {
        let e = q_(this._treeContextState.focusedItem);
        e &&
          (this._focusItem(e),
          this._treeContextState.isShiftPressed &&
            this.multiSelect &&
            ((e.selected = !e.selected), this._emitSelectEvent()));
      }
    }
    _focusNextItem() {
      if (this._treeContextState.focusedItem) {
        let e = L_(this._treeContextState.focusedItem);
        e &&
          (this._focusItem(e),
          this._treeContextState.isShiftPressed &&
            this.multiSelect &&
            ((e.selected = !e.selected), this._emitSelectEvent()));
      }
    }
    _handleArrowRightPress() {
      if (!this._treeContextState.focusedItem) return;
      let { focusedItem: e } = this._treeContextState;
      e.branch && (e.open ? this._focusNextItem() : (e.open = !0));
    }
    _handleArrowLeftPress(e) {
      if (e.ctrlKey) {
        this.collapseAll();
        return;
      }
      if (!this._treeContextState.focusedItem) return;
      let { focusedItem: o } = this._treeContextState,
        i = Pf(o);
      o.branch
        ? o.open
          ? (o.open = !1)
          : i && i.branch && this._focusItem(i)
        : i && i.branch && this._focusItem(i);
    }
    _handleArrowDownPress() {
      this._treeContextState.focusedItem
        ? this._focusNextItem()
        : this._focusItem(this._assignedTreeItems[0]);
    }
    _handleArrowUpPress() {
      this._treeContextState.focusedItem
        ? this._focusPrevItem()
        : this._focusItem(this._assignedTreeItems[0]);
    }
    _handleEnterPress() {
      let { focusedItem: e } = this._treeContextState;
      e &&
        (this._treeContextState.selectedItems.forEach((o) => (o.selected = !1)),
        this._treeContextState.selectedItems.clear(),
        this._highlightIndentGuides(),
        (e.selected = !0),
        this._emitSelectEvent(),
        e.branch && (e.open = !e.open));
    }
    _handleShiftPress() {
      this._treeContextState.isShiftPressed = !0;
    }
    render() {
      return y`<div>
      <slot @slotchange=${this._handleSlotChange}></slot>
    </div>`;
    }
  };
so.styles = H_;
bi(
  [u({ type: String, attribute: "expand-mode" })],
  so.prototype,
  "expandMode",
  void 0,
);
bi(
  [u({ type: Boolean, reflect: !0, attribute: "hide-arrows" })],
  so.prototype,
  "hideArrows",
  void 0,
);
bi([u({ type: Number, reflect: !0 })], so.prototype, "indent", void 0);
bi(
  [
    u({
      type: String,
      attribute: "indent-guides",
      useDefault: !0,
      reflect: !0,
    }),
  ],
  so.prototype,
  "indentGuides",
  void 0,
);
bi(
  [u({ type: Boolean, reflect: !0, attribute: "multi-select" })],
  so.prototype,
  "multiSelect",
  void 0,
);
bi([lu({ context: su })], so.prototype, "_treeContextState", void 0);
bi([lu({ context: ru })], so.prototype, "_configContext", void 0);
bi(
  [Se({ selector: "vscode-tree-item" })],
  so.prototype,
  "_assignedTreeItems",
  void 0,
);
so = bi([A("vscode-tree")], so);
var DB = T({
  tagName: "vscode-tree",
  elementClass: so,
  react: $_.default,
  displayName: "VscodeTree",
  events: { onVscTreeSelect: "vsc-tree-select" },
});
var G_ = M(I(), 1);
var bw = [
    z,
    O`
    :host {
      --hover-outline-color: transparent;
      --hover-outline-style: solid;
      --hover-outline-width: 0;

      --selected-outline-color: transparent;
      --selected-outline-style: solid;
      --selected-outline-width: 0;

      cursor: pointer;
      display: block;
      user-select: none;
    }

    ::slotted(vscode-icon) {
      display: block;
    }

    .root {
      display: block;
    }

    .wrapper {
      align-items: flex-start;
      color: var(--vscode-foreground, #cccccc);
      display: flex;
      flex-wrap: nowrap;
      font-family: var(--vscode-font-family, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      font-weight: var(--vscode-font-weight, normal);
      line-height: 22px;
      min-height: 22px;
      outline-offset: -1px;
      padding-right: 12px;
    }

    .wrapper:hover {
      background-color: var(--vscode-list-hoverBackground, #2a2d2e);
      color: var(
        --vscode-list-hoverForeground,
        var(--vscode-foreground, #cccccc)
      );
    }

    :host([selected]) .wrapper {
      color: var(--internal-selectionForeground);
      background-color: var(--internal-selectionBackground);
    }

    :host([selected]) ::slotted(vscode-icon) {
      color: var(--internal-selectionForeground);
    }

    :host(:focus) {
      outline: none;
    }

    :host(:focus) .wrapper.active {
      outline-color: var(
        --vscode-list-focusAndSelectionOutline,
        var(--vscode-list-focusOutline, #0078d4)
      );
      outline-style: solid;
      outline-width: 1px;
    }

    .arrow-container {
      align-items: center;
      display: var(--vsc-tree-item-arrow-display);
      height: 22px;
      justify-content: center;
      padding-left: 8px;
      padding-right: 6px;
      width: 16px;
    }

    .arrow-container svg {
      display: block;
      fill: var(--vscode-icon-foreground, #cccccc);
    }

    .arrow-container.icon-rotated svg {
      transform: rotate(90deg);
    }

    :host([selected]) .arrow-container svg {
      fill: var(--internal-selectionIconForeground);
    }

    .icon-container {
      align-items: center;
      display: flex;
      justify-content: center;
      margin-right: 3px;
      min-height: 22px;
      overflow: hidden;
    }

    .icon-container slot {
      display: block;
    }

    .icon-container.has-icon {
      min-width: 22px;
      max-width: 22px;
      max-height: 22px;
    }

    :host(:is(:--show-actions, :state(show-actions))) .icon-container {
      overflow: visible;
    }

    .children {
      position: relative;
    }

    .children.guide:before {
      background-color: var(
        --vscode-tree-inactiveIndentGuidesStroke,
        rgba(88, 88, 88, 0.4)
      );
      content: '';
      display: none;
      height: 100%;
      left: var(--indentation-guide-left);
      pointer-events: none;
      position: absolute;
      width: 1px;
      z-index: 1;
    }

    .children.guide.default-guide:before {
      display: var(--internal-defaultIndentGuideDisplay);
    }

    .children.guide.highlighted-guide:before {
      display: var(--internal-highlightedIndentGuideDisplay);
      background-color: var(--vscode-tree-indentGuidesStroke, #585858);
    }

    .content {
      display: flex;
      align-items: center;
      flex-wrap: nowrap; /* prevent wrapping; allow ellipses via min-width: 0 */
      min-width: 0;
      width: 100%;
      line-height: 22px;
    }

    .label {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      flex: 0 1 auto;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .description {
      color: var(--vscode-foreground, #cccccc);
      opacity: 0.7;
      display: none;
      flex: 0 1 auto;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .content.has-description .description {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      flex: 1 1 0%; /* description takes remaining space, yields first when shrinking */
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      margin-left: 0.5em;
    }

    .content.has-description .label {
      flex: 0 1 auto; /* label only grows when description missing */
    }

    .content:not(.has-description) .label {
      flex: 1 1 auto;
    }

    .label ::slotted(*) {
      display: inline-block;
      max-width: 100%;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .description ::slotted(*) {
      display: inline-block;
      max-width: 100%;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .actions {
      align-items: center;
      align-self: center;
      display: none;
      flex: 0 0 auto;
      gap: 2px;
      margin-left: auto;
      min-height: 22px;
      color: inherit;
    }

    .actions ::slotted(*) {
      align-items: center;
      display: inline-flex;
      height: 22px;
    }

    .actions ::slotted(button) {
      cursor: pointer;
    }

    .actions ::slotted([hidden]) {
      display: none !important;
    }

    :host(
        :is(
          :--has-actions:--show-actions,
          :--has-actions:state(show-actions),
          :state(has-actions):--show-actions,
          :state(has-actions):state(show-actions)
        )
      )
      .actions {
      display: inline-flex;
    }

    .decoration {
      align-items: center;
      align-self: center;
      color: inherit;
      display: none;
      flex: 0 0 auto;
      gap: 4px;
      margin-left: auto;
      min-height: 22px;
    }

    :host(:is(:--has-decoration, :state(has-decoration))) .decoration {
      display: inline-flex;
    }

    :host(:is(:--show-actions, :state(show-actions))) .decoration {
      margin-left: 6px;
    }

    :host([selected]) ::slotted([slot='decoration']),
    :host([selected]) ::slotted([slot='decoration']) * {
      color: inherit !important;
    }

    :host([selected]) .description {
      color: var(--internal-selectionForeground, #ffffff);
      opacity: 0.8;
    }

    :host([selected]) :is(:state(focus-visible), :--focus-visible) .description,
    :host([selected]:focus-within) .description {
      opacity: 0.95;
    }

    :host([branch]) ::slotted(vscode-tree-item) {
      display: none;
    }

    :host([branch][open]) ::slotted(vscode-tree-item) {
      display: block;
    }
  `,
  ],
  I_ = bw;
var He = function (t, e, o, i) {
    var n = arguments.length,
      l =
        n < 3
          ? e
          : i === null
            ? (i = Object.getOwnPropertyDescriptor(e, o))
            : i,
      a;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
      l = Reflect.decorate(t, e, o, i);
    else
      for (var s = t.length - 1; s >= 0; s--)
        (a = t[s]) && (l = (n < 3 ? a(l) : n > 3 ? a(e, o, l) : a(e, o)) || l);
    return (n > 3 && l && Object.defineProperty(e, o, l), l);
  },
  Zf,
  j_ = 3,
  yw = 30,
  _w = y`<svg
  width="16"
  height="16"
  viewBox="0 0 16 16"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    fill-rule="evenodd"
    clip-rule="evenodd"
    d="M10.072 8.024L5.715 3.667l.618-.62L11 7.716v.618L6.333 13l-.618-.619 4.357-4.357z"
  />
</svg>`;
function xw(t) {
  return !t.parentElement || !(t.parentElement instanceof ge)
    ? null
    : t.parentElement;
}
var ge = (Zf = class extends R {
  set selected(e) {
    ((this._selected = e),
      e
        ? this._treeContextState.selectedItems.add(this)
        : this._treeContextState.selectedItems.delete(this),
      (this.ariaSelected = e ? "true" : "false"),
      this._updateActionsVisibility());
  }
  get selected() {
    return this._selected;
  }
  set path(e) {
    this._path = e;
  }
  get path() {
    return this._path;
  }
  constructor() {
    (super(),
      (this.active = !1),
      (this.branch = !1),
      (this.hasActiveItem = !1),
      (this.hasSelectedItem = !1),
      (this.highlightedGuides = !1),
      (this.open = !1),
      (this.level = 0),
      (this._selected = !1),
      (this._path = []),
      (this._hasBranchIcon = !1),
      (this._hasBranchOpenedIcon = !1),
      (this._hasLeafIcon = !1),
      (this._hasDescriptionSlotContent = !1),
      (this._hasActionsSlotContent = !1),
      (this._hasDecorationSlotContent = !1),
      (this._treeContextState = {
        isShiftPressed: !1,
        selectedItems: new Set(),
        hoveredItem: null,
        allItems: null,
        itemListUpToDate: !1,
        focusedItem: null,
        prevFocusedItem: null,
        hasBranchItem: !1,
        rootElement: null,
        activeItem: null,
      }),
      (this._isPointerInside = !1),
      (this._hasKeyboardFocus = !1),
      (this._handleMainSlotChange = () => {
        (this._mainSlotChange(),
          (this._treeContextState.itemListUpToDate = !1));
      }),
      (this._handleComponentFocus = () => {
        (this._treeContextState.focusedItem &&
          this._treeContextState.focusedItem !== this &&
          (this._treeContextState.isShiftPressed ||
            (this._treeContextState.prevFocusedItem =
              this._treeContextState.focusedItem),
          (this._treeContextState.focusedItem = null)),
          (this._treeContextState.focusedItem = this));
      }),
      (this._handlePointerEnter = () => {
        ((this._isPointerInside = !0), this._claimHover());
      }),
      (this._handlePointerLeave = (e) => {
        ((this._isPointerInside = !1),
          this._treeContextState.hoveredItem === this &&
            (this._treeContextState.hoveredItem = null),
          this._clearHoverState());
        let o = e.relatedTarget;
        if (o instanceof Element) {
          let i = o.closest("vscode-tree-item");
          i && i !== this && i.isConnected && i._adoptHoverFromSibling();
        }
      }),
      (this._handleFocusIn = () => {
        this._updateFocusState();
      }),
      (this._handleFocusOut = () => {
        this._updateFocusState();
      }),
      (this._internals = this.attachInternals()),
      this.addEventListener("focus", this._handleComponentFocus),
      this.addEventListener("pointerenter", this._handlePointerEnter),
      this.addEventListener("pointerleave", this._handlePointerLeave),
      this.addEventListener("focusin", this._handleFocusIn),
      this.addEventListener("focusout", this._handleFocusOut));
  }
  connectedCallback() {
    (super.connectedCallback(),
      this._mainSlotChange(),
      (this.role = "treeitem"),
      (this.ariaDisabled = "false"));
  }
  firstUpdated(e) {
    (super.firstUpdated(e),
      this._refreshDescriptionSlotState(),
      this._refreshActionsSlotState(),
      this._refreshDecorationSlotState(),
      this.matches(":hover")
        ? ((this._isPointerInside = !0), this._claimHover())
        : this._updateActionsVisibility());
  }
  willUpdate(e) {
    (e.has("active") && this._toggleActiveState(),
      (e.has("open") || e.has("branch")) && this._setAriaExpanded());
  }
  _setAriaExpanded() {
    this.branch
      ? (this.ariaExpanded = this.open ? "true" : "false")
      : (this.ariaExpanded = null);
  }
  _setHasActiveItemFlagOnParent(e, o) {
    let i = xw(e);
    i && (i.hasActiveItem = o);
  }
  _refreshDescriptionSlotState() {
    let e = (this._descriptionSlotElements?.length ?? 0) > 0;
    ((this._hasDescriptionSlotContent = e),
      this._setCustomState("has-description", e));
  }
  _refreshActionsSlotState() {
    let e = (this._actionsSlotElements?.length ?? 0) > 0;
    ((this._hasActionsSlotContent = e),
      this._setCustomState("has-actions", e),
      this._updateActionsVisibility());
  }
  _refreshDecorationSlotState() {
    let e = (this._decorationSlotElements?.length ?? 0) > 0,
      o = this._hasDecorationSlotContent;
    ((this._hasDecorationSlotContent = e),
      this._setCustomState("has-decoration", e),
      o !== e && this.requestUpdate());
  }
  _setCustomState(e, o) {
    if (this._internals?.states)
      try {
        o ? this._internals.states.add(e) : this._internals.states.delete(e);
      } catch {
        o
          ? this._internals.states.add(`--${e}`)
          : this._internals.states.delete(`--${e}`);
      }
  }
  _getActiveElement() {
    let e = this.getRootNode({ composed: !0 });
    return (e instanceof Document || e instanceof ShadowRoot) &&
      e.activeElement instanceof Element
      ? e.activeElement
      : null;
  }
  _isActiveElementInActions(e) {
    return e
      ? (this._actionsSlotElements ?? []).some((o) => o === e || o.contains(e))
      : !1;
  }
  _updateActionsVisibility() {
    if (!this._hasActionsSlotContent) {
      this._setCustomState("show-actions", !1);
      return;
    }
    let e = this._getActiveElement(),
      o = this._isActiveElementInActions(e),
      i = this.selected || this._isPointerInside || this._hasKeyboardFocus || o;
    this._setCustomState("show-actions", i);
  }
  _updateFocusState() {
    let e = this.matches(":focus-visible");
    this._setCustomState("focus-visible", e);
    let o = this._getActiveElement(),
      i = null;
    if (o instanceof Element && ((i = o.closest("vscode-tree-item")), !i)) {
      let l = o.getRootNode();
      l instanceof ShadowRoot && l.host instanceof Zf && (i = l.host);
    }
    let n = i === this;
    ((this._hasKeyboardFocus = n),
      this._setCustomState("keyboard-focus", n),
      this._updateActionsVisibility());
  }
  _clearHoverState() {
    ((this._isPointerInside = !1),
      this._setCustomState("hover", !1),
      this._updateActionsVisibility());
  }
  _adoptHoverFromSibling() {
    ((this._isPointerInside = !0), this._claimHover());
  }
  _claimHover() {
    let e = this._treeContextState;
    (e.hoveredItem &&
      e.hoveredItem !== this &&
      e.hoveredItem._clearHoverState(),
      (e.hoveredItem = this),
      this._setCustomState("hover", !0),
      this._updateActionsVisibility());
  }
  _toggleActiveState() {
    this.active
      ? (this._treeContextState.activeItem &&
          ((this._treeContextState.activeItem.active = !1),
          this._setHasActiveItemFlagOnParent(
            this._treeContextState.activeItem,
            !1,
          )),
        (this._treeContextState.activeItem = this),
        this._setHasActiveItemFlagOnParent(this, !0),
        (this.tabIndex = 0),
        this._setCustomState("active", !0))
      : (this._treeContextState.activeItem === this &&
          ((this._treeContextState.activeItem = null),
          this._setHasActiveItemFlagOnParent(this, !1)),
        (this.tabIndex = -1),
        this._setCustomState("active", !1));
  }
  _selectItem(e) {
    let { selectedItems: o } = this._treeContextState,
      { multiSelect: i } = this._configContext,
      n = new Set(o);
    i && e
      ? (this.selected = !this.selected)
      : (Array.from(o).forEach((a) => {
          a !== this && (a.selected = !1);
        }),
        o.clear(),
        (this.selected = !0));
    let l = new Set([...n, ...o]);
    (l.add(this), l.forEach((a) => a._updateActionsVisibility()));
  }
  _selectRange() {
    let e = this._treeContextState.prevFocusedItem;
    if (!e || e === this) return;
    let o = new Set(this._treeContextState.selectedItems);
    this._treeContextState.itemListUpToDate ||
      ((this._treeContextState.allItems =
        this._treeContextState.rootElement.querySelectorAll(
          "vscode-tree-item",
        )),
      this._treeContextState.allItems &&
        this._treeContextState.allItems.forEach((a, s) => {
          a.dataset.score = s.toString();
        }),
      (this._treeContextState.itemListUpToDate = !0));
    let i = +(e.dataset.score ?? -1),
      n = +(this.dataset.score ?? -1);
    (i > n && ([i, n] = [n, i]),
      Array.from(this._treeContextState.selectedItems).forEach(
        (a) => (a.selected = !1),
      ),
      this._treeContextState.selectedItems.clear(),
      this._selectItemsAndAllVisibleDescendants(i, n));
    let l = new Set([...o, ...this._treeContextState.selectedItems]);
    (l.add(this), l.forEach((a) => a._updateActionsVisibility()));
  }
  _selectItemsAndAllVisibleDescendants(e, o) {
    let i = e;
    for (; i <= o;)
      if (this._treeContextState.allItems) {
        let n = this._treeContextState.allItems[i];
        if (n.branch && !n.open) {
          n.selected = !0;
          let l = n.querySelectorAll("vscode-tree-item").length;
          i += l;
        } else
          n.branch && n.open
            ? ((n.selected = !0),
              (i += this._selectItemsAndAllVisibleDescendants(i + 1, o)))
            : ((n.selected = !0), (i += 1));
      }
    return i;
  }
  _mainSlotChange() {
    this._initiallyAssignedTreeItems.forEach((e) => {
      e.setAttribute("slot", "children");
    });
  }
  _handleChildrenSlotChange() {
    (cu(this, this._childrenTreeItems),
      this._treeContextState.rootElement &&
        this._treeContextState.rootElement.updateHasBranchItemFlag());
  }
  _handleDescriptionSlotChange() {
    this._refreshDescriptionSlotState();
  }
  _handleActionsSlotChange() {
    this._refreshActionsSlotState();
  }
  _handleDecorationSlotChange() {
    this._refreshDecorationSlotState();
  }
  _handleContentClick(e) {
    e.stopPropagation();
    let o = e.ctrlKey || e.metaKey,
      i = e.shiftKey;
    (i && this._configContext.multiSelect
      ? (this._selectRange(),
        this._treeContextState.emitSelectEvent?.(),
        this.updateComplete.then(() => {
          this._treeContextState.highlightIndentGuides?.();
        }))
      : (this._selectItem(o),
        this._treeContextState.emitSelectEvent?.(),
        this.updateComplete.then(() => {
          this._treeContextState.highlightIndentGuides?.();
        }),
        this._configContext.expandMode === Qf.singleClick &&
          this.branch &&
          !(this._configContext.multiSelect && o) &&
          (this.open = !this.open)),
      (this.active = !0),
      i || (this._treeContextState.prevFocusedItem = this));
  }
  _handleDoubleClick(e) {
    this._configContext.expandMode === Qf.doubleClick &&
      this.branch &&
      !(this._configContext.multiSelect && (e.ctrlKey || e.metaKey)) &&
      (this.open = !this.open);
  }
  _handleIconSlotChange(e) {
    let o = e.target,
      i = o.assignedElements().length > 0;
    switch (o.name) {
      case "icon-branch":
        this._hasBranchIcon = i;
        break;
      case "icon-branch-opened":
        this._hasBranchOpenedIcon = i;
        break;
      case "icon-leaf":
        this._hasLeafIcon = i;
        break;
      default:
    }
  }
  render() {
    let { hideArrows: e, indent: o, indentGuides: i } = this._configContext,
      { hasBranchItem: n } = this._treeContextState,
      l = j_ + this.level * o,
      a = e ? 3 : 13,
      s = j_ + this.level * o + a;
    !this.branch && !e && n && (l += yw);
    let r =
        (this._hasBranchIcon && this.branch) ||
        (this._hasBranchOpenedIcon && this.branch && this.open) ||
        (this._hasLeafIcon && !this.branch),
      c = {
        wrapper: !0,
        active: this.active,
        "has-description": this._hasDescriptionSlotContent,
        "has-actions": this._hasActionsSlotContent,
        "has-decoration": this._hasDecorationSlotContent,
      },
      m = {
        children: !0,
        guide: i !== uu.none,
        "default-guide": i !== uu.none,
        "highlighted-guide": this.highlightedGuides,
      },
      v = { "icon-container": !0, "has-icon": r },
      h = {
        content: !0,
        "has-description": this._hasDescriptionSlotContent,
        "has-decoration": this._hasDecorationSlotContent,
      };
    return y` <div class="root">
      <div
        class=${$(c)}
        part="wrapper"
        @click=${this._handleContentClick}
        @dblclick=${this._handleDoubleClick}
        .style=${ze({ paddingLeft: `${l}px` })}
      >
        ${
          this.branch && !e
            ? y`<div
              class=${$({ "arrow-container": !0, "icon-rotated": this.open })}
              part="arrow-icon-container"
            >
              ${_w}
            </div>`
            : k
        }
        <div class=${$(v)} part="icon-container">
          ${
            this.branch && !this.open
              ? y`<slot
                name="icon-branch"
                @slotchange=${this._handleIconSlotChange}
              ></slot>`
              : k
          }
          ${
            this.branch && this.open
              ? y`<slot
                name="icon-branch-opened"
                @slotchange=${this._handleIconSlotChange}
              ></slot>`
              : k
          }
          ${
            this.branch
              ? k
              : y`<slot
                name="icon-leaf"
                @slotchange=${this._handleIconSlotChange}
              ></slot>`
          }
        </div>
        <div class=${$(h)} part="content">
          <span class="label" part="label">
            <slot @slotchange=${this._handleMainSlotChange}></slot>
          </span>
          <span
            class="description"
            part="description"
            ?hidden=${!this._hasDescriptionSlotContent}
          >
            <slot
              name="description"
              @slotchange=${this._handleDescriptionSlotChange}
            ></slot>
          </span>
          <div class="actions" part="actions">
            <slot
              name="actions"
              @slotchange=${this._handleActionsSlotChange}
            ></slot>
          </div>
          <div class="decoration" part="decoration">
            <slot
              name="decoration"
              @slotchange=${this._handleDecorationSlotChange}
            ></slot>
          </div>
        </div>
      </div>
      <div
        class=${$(m)}
        .style=${ze({ "--indentation-guide-left": `${s}px` })}
        role="group"
        part="children"
      >
        <slot
          name="children"
          @slotchange=${this._handleChildrenSlotChange}
        ></slot>
      </div>
    </div>`;
  }
});
ge.styles = I_;
He([u({ type: Boolean })], ge.prototype, "active", void 0);
He([u({ type: Boolean, reflect: !0 })], ge.prototype, "branch", void 0);
He([u({ type: Boolean })], ge.prototype, "hasActiveItem", void 0);
He([u({ type: Boolean })], ge.prototype, "hasSelectedItem", void 0);
He([u({ type: Boolean })], ge.prototype, "highlightedGuides", void 0);
He([u({ type: Boolean, reflect: !0 })], ge.prototype, "open", void 0);
He([u({ type: Number, reflect: !0 })], ge.prototype, "level", void 0);
He([u({ type: Boolean, reflect: !0 })], ge.prototype, "selected", null);
He([U()], ge.prototype, "_hasBranchIcon", void 0);
He([U()], ge.prototype, "_hasBranchOpenedIcon", void 0);
He([U()], ge.prototype, "_hasLeafIcon", void 0);
He([U()], ge.prototype, "_hasDescriptionSlotContent", void 0);
He([U()], ge.prototype, "_hasActionsSlotContent", void 0);
He([U()], ge.prototype, "_hasDecorationSlotContent", void 0);
He(
  [au({ context: su, subscribe: !0 })],
  ge.prototype,
  "_treeContextState",
  void 0,
);
He(
  [au({ context: ru, subscribe: !0 })],
  ge.prototype,
  "_configContext",
  void 0,
);
He(
  [Se({ selector: "vscode-tree-item" })],
  ge.prototype,
  "_initiallyAssignedTreeItems",
  void 0,
);
He(
  [Se({ selector: "vscode-tree-item", slot: "children" })],
  ge.prototype,
  "_childrenTreeItems",
  void 0,
);
He(
  [Se({ slot: "description", flatten: !0 })],
  ge.prototype,
  "_descriptionSlotElements",
  void 0,
);
He(
  [Se({ slot: "actions", flatten: !0 })],
  ge.prototype,
  "_actionsSlotElements",
  void 0,
);
He(
  [Se({ slot: "decoration", flatten: !0 })],
  ge.prototype,
  "_decorationSlotElements",
  void 0,
);
ge = Zf = He([A("vscode-tree-item")], ge);
var JB = T({
  tagName: "vscode-tree-item",
  elementClass: ge,
  react: G_.default,
  displayName: "VscodeTreeItem",
});
var $s = "/";
function du() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}
var Sw = "abcdefghijkmnopqrstuvwxyz",
  Cw = "ABCDEFGHJKLMNPQRSTUVWXYZ",
  Ew = "23456789",
  ww = "!@#$%^&*-_=+?";
function Y_(t) {
  let e = Math.max(8, Math.min(t.length, 128)),
    o = [Sw, Cw, Ew];
  t.symbols && o.push(ww);
  let i = o.join(""),
    n = o.map((l) => l[Kf(l.length)]);
  for (; n.length < e;) n.push(i[Kf(i.length)]);
  for (let l = n.length - 1; l > 0; l--) {
    let a = Kf(l + 1);
    [n[l], n[a]] = [n[a], n[l]];
  }
  return n.join("");
}
function Kf(t) {
  let e = Math.floor(4294967296 / t) * t,
    o = new Uint32Array(1),
    i = 0;
  do (crypto.getRandomValues(o), (i = o[0]));
  while (i >= e);
  return i % t;
}
function F_(t, e) {
  return [...t, e];
}
function X_(t, e) {
  return t.map((o) => (o.id === e.id ? e : o));
}
function P_(t, e) {
  return t.map((o) => (o.id === e ? { ...o, deletedAt: Date.now() } : o));
}
function Q_(t, e, o) {
  return t.map((i) => {
    if (i.id !== e) return i;
    if (o) return { ...i, folder: o };
    let n = { ...i };
    return (delete n.folder, n);
  });
}
function Z_(t, e) {
  let o = { id: t?.id ?? du(), name: e.name.trim() || "Untitled login" },
    i = e.description.trim(),
    n = e.url.trim(),
    l = e.username.trim(),
    a = e.fields.filter((s) => s.name.trim().length > 0 || s.value.length > 0);
  return (
    i && (o.description = i),
    e.icon && (o.icon = e.icon),
    n && (o.url = n),
    l && (o.username = l),
    e.password && (o.password = e.password),
    a.length > 0 && (o.fields = a),
    t?.folder && (o.folder = t.folder),
    o
  );
}
function K_(t, e, o) {
  let i = e.trim();
  if (!i) return t;
  if (o.regex) {
    let l;
    try {
      l = new RegExp(i, o.caseSensitive ? "" : "i");
    } catch {
      return t;
    }
    return t.filter((a) =>
      l.test(`${a.name} ${a.url ?? ""} ${a.username ?? ""}`),
    );
  }
  let n = o.caseSensitive ? i : i.toLowerCase();
  return t.filter((l) => {
    let a = `${l.name} ${l.url ?? ""} ${l.username ?? ""}`;
    return (o.caseSensitive ? a : a.toLowerCase()).includes(n);
  });
}
function J_(t, e, o) {
  return [...t].sort((i, n) => {
    let l =
        e === "name"
          ? i.name
          : e === "url"
            ? (i.url ?? "")
            : (i.username ?? ""),
      a =
        e === "name"
          ? n.name
          : e === "url"
            ? (n.url ?? "")
            : (n.username ?? ""),
      s = l.localeCompare(a, void 0, { sensitivity: "base" });
    return o === "asc" ? s : -s;
  });
}
function W_(t, e) {
  t.children.sort(e);
  for (let o of t.children) W_(o, e);
  t.count = t.entries.length + t.children.reduce((o, i) => o + i.count, 0);
}
function ex(t, e, o) {
  let i = new Map();
  for (let a of t)
    if (!i.has(a)) {
      let s = a.lastIndexOf($s);
      i.set(a, {
        path: a,
        name: s >= 0 ? a.slice(s + 1) : a,
        entries: [],
        children: [],
        count: 0,
      });
    }
  for (let a of e) {
    let s = a.folder ? i.get(a.folder) : void 0;
    s && s.entries.push(a);
  }
  let n = [];
  for (let a of i.values()) {
    let s = a.path.lastIndexOf($s),
      r = s >= 0 ? i.get(a.path.slice(0, s)) : void 0;
    r ? r.children.push(a) : n.push(a);
  }
  let l = (a, s) => {
    let r = a.name.localeCompare(s.name, void 0, { sensitivity: "base" });
    return o === "asc" ? r : -r;
  };
  n.sort(l);
  for (let a of n) W_(a, l);
  return n;
}
async function tx(t, e) {
  let o = await Tw(t),
    i = await Ow(o),
    n = document.createElement("canvas");
  ((n.width = e), (n.height = e));
  let l = n.getContext("2d");
  if (!l) throw new Error("Canvas 2D context is unavailable");
  let a = Math.min(e / i.width, e / i.height, 1),
    s = i.width * a,
    r = i.height * a;
  return (
    (l.imageSmoothingEnabled = !0),
    (l.imageSmoothingQuality = "high"),
    l.drawImage(i, (e - s) / 2, (e - r) / 2, s, r),
    n.toDataURL("image/png")
  );
}
function Tw(t) {
  return new Promise((e, o) => {
    let i = new FileReader();
    ((i.onload = () => e(typeof i.result == "string" ? i.result : "")),
      (i.onerror = () => o(new Error("Could not read the image file"))),
      i.readAsDataURL(t));
  });
}
function Ow(t) {
  return new Promise((e, o) => {
    let i = new Image();
    ((i.onload = () => e(i)),
      (i.onerror = () => o(new Error("Could not decode that image"))),
      (i.src = t));
  });
}
var we = {
  form: "o",
  heading: "x",
  error: "u",
  helper: "d",
  iconRow: "f",
  iconPreview: "m",
  iconPreviewImage: "h",
  iconFileInput: "b",
  generator: "n",
  length: "w",
  fieldRow: "y",
  fieldRowHeader: "k",
  fieldName: "F",
  fieldType: "z",
  fieldIconButton: "a",
  fieldActions: "B",
  actions: "j",
  delete: "O",
  passkeyRow: "V",
  passkeyName: "W",
  passkeyDelete: "t",
};
var D = M(We()),
  Vw = 32;
function lx({ heading: t, initial: e, onSubmit: o, onDelete: i, onCancel: n }) {
  let l = (0, et.useRef)(null),
    a = (0, et.useRef)(null),
    s = (0, et.useRef)(null),
    r = (0, et.useRef)(null),
    c = (0, et.useRef)(null),
    m = (0, et.useRef)(null),
    v = (0, et.useRef)(null),
    h = (0, et.useRef)(null),
    [d, _] = (0, et.useState)(!1),
    [S, H] = (0, et.useState)(),
    [f, p] = (0, et.useState)(e?.icon),
    [g, b] = (0, et.useState)(),
    [E, L] = (0, et.useState)(
      (e?.fields ?? []).filter((C) => C.type !== "passkey"),
    ),
    [w, B] = (0, et.useState)(
      (e?.fields ?? []).filter((C) => C.type === "passkey"),
    ),
    [se, j] = (0, et.useState)(new Set());
  (0, et.useEffect)(() => {
    (e &&
      (l.current && (l.current.value = e.name),
      a.current && (a.current.value = e.description ?? ""),
      s.current && (s.current.value = e.url ?? ""),
      r.current && (r.current.value = e.username ?? ""),
      c.current && (c.current.value = e.password ?? "")),
      p(e?.icon),
      b(void 0),
      L((e?.fields ?? []).filter((C) => C.type !== "passkey")),
      B((e?.fields ?? []).filter((C) => C.type === "passkey")),
      j(new Set()),
      l.current?.focus());
  }, [e]);
  async function st(C) {
    let G = C.target.files?.[0];
    if (((C.target.value = ""), !!G))
      try {
        let J = await tx(G, Vw);
        (p(J), b(void 0));
      } catch (J) {
        b(J instanceof Error ? J.message : "Could not load that image");
      }
  }
  function St() {
    L((C) => [...C, { id: du(), name: "", value: "", type: "text" }]);
  }
  function It(C) {
    (L((G) => G.filter((J) => J.id !== C)),
      j((G) => {
        if (!G.has(C)) return G;
        let J = new Set(G);
        return (J.delete(C), J);
      }));
  }
  function dn(C, G) {
    L((J) => J.map((rt) => (rt.id === C ? { ...rt, ...G } : rt)));
  }
  function N(C) {
    j((G) => {
      let J = new Set(G);
      return (J.has(C) ? J.delete(C) : J.add(C), J);
    });
  }
  function Xe() {
    let C = Number(m.current?.value) || 20,
      G = v.current?.checked ?? !0;
    c.current && ((c.current.value = Y_({ length: C, symbols: G })), _(!0));
  }
  function zo(C) {
    C.preventDefault();
    let G = l.current?.value.trim() ?? "";
    if (!G) {
      H("Enter a name for this login.");
      return;
    }
    o(
      Z_(e, {
        name: G,
        description: a.current?.value ?? "",
        icon: f,
        url: s.current?.value ?? "",
        username: r.current?.value ?? "",
        password: c.current?.value ?? "",
        fields: [...E, ...w],
      }),
    );
  }
  return (0, D.jsxs)("form", {
    className: we.form,
    onSubmit: zo,
    children: [
      (0, D.jsx)("h2", { className: we.heading, children: t }),
      (0, D.jsxs)(to, {
        variant: "vertical",
        children: [
          (0, D.jsx)(oo, { htmlFor: "entry-name", children: "Name" }),
          (0, D.jsx)(Rt, {
            id: "entry-name",
            ref: l,
            placeholder: "GitHub",
            invalid: !!S,
            onInput: () => H(void 0),
          }),
          S && (0, D.jsx)("p", { className: we.error, children: S }),
        ],
      }),
      (0, D.jsxs)(to, {
        variant: "vertical",
        children: [
          (0, D.jsx)(oo, {
            htmlFor: "entry-description",
            children: "Description",
          }),
          (0, D.jsx)(Rt, {
            id: "entry-description",
            ref: a,
            placeholder: "Personal account",
          }),
        ],
      }),
      (0, D.jsxs)(to, {
        variant: "vertical",
        children: [
          (0, D.jsx)(oo, { children: "Icon" }),
          (0, D.jsxs)("div", {
            className: we.iconRow,
            children: [
              (0, D.jsx)("div", {
                className: we.iconPreview,
                children: f
                  ? (0, D.jsx)("img", {
                      className: we.iconPreviewImage,
                      src: f,
                      alt: "",
                    })
                  : (0, D.jsx)("span", {
                      className: "codicon codicon-globe",
                      "aria-hidden": "true",
                    }),
              }),
              (0, D.jsx)(qt, {
                secondary: !0,
                type: "button",
                icon: "folder-opened",
                onClick: () => h.current?.click(),
                children: "Choose...",
              }),
              f &&
                (0, D.jsx)(qt, {
                  secondary: !0,
                  type: "button",
                  icon: "close",
                  onClick: () => {
                    (p(void 0), b(void 0));
                  },
                  children: "Clear",
                }),
              (0, D.jsx)("input", {
                ref: h,
                className: we.iconFileInput,
                type: "file",
                accept: "image/*",
                onChange: (C) => {
                  st(C);
                },
              }),
            ],
          }),
          g && (0, D.jsx)("p", { className: we.error, children: g }),
        ],
      }),
      (0, D.jsxs)(to, {
        variant: "vertical",
        children: [
          (0, D.jsx)(oo, { htmlFor: "entry-url", children: "Website" }),
          (0, D.jsx)(Rt, {
            id: "entry-url",
            ref: s,
            placeholder: "https://github.com",
          }),
        ],
      }),
      (0, D.jsxs)(to, {
        variant: "vertical",
        children: [
          (0, D.jsx)(oo, { htmlFor: "entry-username", children: "Username" }),
          (0, D.jsx)(Rt, {
            id: "entry-username",
            ref: r,
            placeholder: "you@example.com",
          }),
        ],
      }),
      (0, D.jsxs)(to, {
        variant: "vertical",
        children: [
          (0, D.jsx)(oo, { htmlFor: "entry-password", children: "Password" }),
          (0, D.jsx)(Rt, {
            id: "entry-password",
            ref: c,
            type: d ? "text" : "password",
          }),
          (0, D.jsxs)("div", {
            className: we.generator,
            children: [
              (0, D.jsx)(qt, {
                secondary: !0,
                type: "button",
                icon: "refresh",
                onClick: Xe,
                children: "Generate",
              }),
              (0, D.jsx)(qt, {
                secondary: !0,
                type: "button",
                icon: d ? "eye-closed" : "eye",
                onClick: () => _((C) => !C),
                children: d ? "Hide" : "Show",
              }),
              (0, D.jsx)(Rt, {
                ref: m,
                className: we.length,
                type: "number",
                min: 8,
                max: 128,
                value: "20",
                title: "Generated password length",
              }),
              (0, D.jsx)(Vs, {
                ref: v,
                checked: !0,
                title: "Include symbols in generated passwords",
                children: "Symbols",
              }),
            ],
          }),
        ],
      }),
      (0, D.jsxs)(to, {
        variant: "vertical",
        children: [
          (0, D.jsx)(oo, { children: "Extra fields" }),
          E.length === 0 &&
            (0, D.jsx)("p", {
              className: we.helper,
              children:
                "Add fields for two-factor secrets, recovery codes, API keys, or anything else worth keeping with this login.",
            }),
          E.map((C) =>
            (0, D.jsx)(
              Nw,
              {
                field: C,
                revealed: se.has(C.id),
                onChange: (G) => dn(C.id, G),
                onRemove: () => It(C.id),
                onToggleReveal: () => N(C.id),
              },
              C.id,
            ),
          ),
          (0, D.jsx)("div", {
            className: we.fieldActions,
            children: (0, D.jsx)(qt, {
              secondary: !0,
              type: "button",
              icon: "add",
              onClick: St,
              children: "Add field",
            }),
          }),
        ],
      }),
      w.length > 0 &&
        (0, D.jsxs)(to, {
          variant: "vertical",
          children: [
            (0, D.jsx)(oo, { children: "Passkeys" }),
            (0, D.jsx)("p", {
              className: we.helper,
              children:
                "Passkeys are added by signing up on a site - they can be removed here, but not edited.",
            }),
            w.map((C) =>
              (0, D.jsxs)(
                "div",
                {
                  className: we.passkeyRow,
                  children: [
                    (0, D.jsx)("span", {
                      className: "codicon codicon-key",
                      "aria-hidden": "true",
                    }),
                    (0, D.jsx)("span", {
                      className: we.passkeyName,
                      children: C.name,
                    }),
                    (0, D.jsx)("button", {
                      className: we.passkeyDelete,
                      type: "button",
                      title: "Delete passkey",
                      onClick: () => B((G) => G.filter((J) => J.id !== C.id)),
                      children: (0, D.jsx)("span", {
                        className: "codicon codicon-trash",
                        "aria-hidden": "true",
                      }),
                    }),
                  ],
                },
                C.id,
              ),
            ),
          ],
        }),
      (0, D.jsxs)("div", {
        className: we.actions,
        children: [
          (0, D.jsx)(qt, {
            type: "submit",
            children: e ? "Save" : "Add login",
          }),
          (0, D.jsx)(qt, {
            secondary: !0,
            type: "button",
            onClick: n,
            children: "Cancel",
          }),
          i &&
            (0, D.jsx)(qt, {
              secondary: !0,
              type: "button",
              icon: "trash",
              className: we.delete,
              onClick: i,
              children: "Delete",
            }),
        ],
      }),
    ],
  });
}
function Nw({
  field: t,
  revealed: e,
  onChange: o,
  onRemove: i,
  onToggleReveal: n,
}) {
  return (0, D.jsxs)("div", {
    className: we.fieldRow,
    children: [
      (0, D.jsxs)("div", {
        className: we.fieldRowHeader,
        children: [
          (0, D.jsx)(Rt, {
            className: we.fieldName,
            placeholder: "Field name",
            value: t.name,
            onInput: (l) => o({ name: l.target.value }),
          }),
          (0, D.jsxs)($f, {
            className: we.fieldType,
            value: t.type,
            onChange: (l) => o({ type: l.target.value }),
            children: [
              (0, D.jsx)(ks, { value: "text", children: "Text" }),
              (0, D.jsx)(ks, { value: "password", children: "Password" }),
              (0, D.jsx)(ks, { value: "mfa", children: "MFA code" }),
            ],
          }),
          t.type === "password" &&
            (0, D.jsx)("button", {
              className: we.fieldIconButton,
              type: "button",
              title: e ? "Hide value" : "Show value",
              onClick: n,
              children: (0, D.jsx)("span", {
                className: `codicon codicon-${e ? "eye-closed" : "eye"}`,
                "aria-hidden": "true",
              }),
            }),
          (0, D.jsx)("button", {
            className: we.fieldIconButton,
            type: "button",
            title: "Remove field",
            onClick: i,
            children: (0, D.jsx)("span", {
              className: "codicon codicon-trash",
              "aria-hidden": "true",
            }),
          }),
        ],
      }),
      t.type === "text"
        ? (0, D.jsx)(Gf, {
            value: t.value,
            rows: 2,
            onInput: (l) => o({ value: l.target.value }),
          })
        : (0, D.jsx)(Rt, {
            type: t.type === "password" && !e ? "password" : "text",
            value: t.value,
            placeholder:
              t.type === "mfa" ? "JBSWY3DPEHPK3PXP or otpauth://..." : "",
            onInput: (l) => o({ value: l.target.value }),
          }),
    ],
  });
}
var _i = M(I());
var fu = M(I());
var ga = { menu: "S", item: "e", itemDanger: "c", label: "L", divider: "q" };
var Zn = M(We());
function ba({ x: t, y: e, onClose: o, children: i }) {
  let n = (0, fu.useRef)(null);
  return (
    (0, fu.useLayoutEffect)(() => {
      let l = n.current;
      if (l) {
        let r = l.getBoundingClientRect();
        ((l.style.left = `${Math.max(4, Math.min(t, window.innerWidth - r.width - 4))}px`),
          (l.style.top = `${Math.max(4, Math.min(e, window.innerHeight - r.height - 4))}px`),
          (l.style.visibility = "visible"));
      }
      function a(r) {
        r.target instanceof Node &&
          n.current &&
          !n.current.contains(r.target) &&
          o();
      }
      function s(r) {
        r.key === "Escape" && o();
      }
      return (
        document.addEventListener("mousedown", a, !0),
        document.addEventListener("keydown", s, !0),
        window.addEventListener("scroll", o, !0),
        window.addEventListener("resize", o),
        () => {
          (document.removeEventListener("mousedown", a, !0),
            document.removeEventListener("keydown", s, !0),
            window.removeEventListener("scroll", o, !0),
            window.removeEventListener("resize", o));
        }
      );
    }, [t, e, o]),
    (0, Zn.jsx)("div", {
      ref: n,
      className: ga.menu,
      style: { left: t, top: e, visibility: "hidden" },
      role: "menu",
      children: i,
    })
  );
}
function at({
  icon: t,
  label: e,
  disabled: o,
  danger: i,
  checked: n,
  onClick: l,
}) {
  return (0, Zn.jsxs)("button", {
    className: `${ga.item} ${i ? ga.itemDanger : ""}`,
    type: "button",
    role: "menuitem",
    disabled: o,
    onClick: l,
    children: [
      (0, Zn.jsx)("span", {
        className: `codicon codicon-${n ? "check" : (t ?? "blank")}`,
        "aria-hidden": "true",
      }),
      (0, Zn.jsx)("span", { className: ga.label, children: e }),
    ],
  });
}
function Kn() {
  return (0, Zn.jsx)("div", { className: ga.divider, role: "separator" });
}
var pu = { empty: "A", glyph: "C", message: "D" };
var ya = M(We());
function ax({ onAdd: t }) {
  return (0, ya.jsxs)("div", {
    className: pu.empty,
    children: [
      (0, ya.jsx)("span", {
        className: `codicon codicon-key ${pu.glyph}`,
        "aria-hidden": "true",
      }),
      (0, ya.jsx)("p", {
        className: pu.message,
        children:
          "No logins saved yet. Add one here, or sign in to a site in the Integrated Browser and you'll be asked whether to save it.",
      }),
      (0, ya.jsx)(qt, { icon: "add", onClick: t, children: "Add login" }),
    ],
  });
}
var cn = M(I());
var q = {
  row: "s",
  header: "E",
  favicon: "G",
  glyph: "H",
  titles: "I",
  name: "J",
  username: "K",
  actions: "M",
  field: "N",
  fieldValue: "P",
  mono: "Q",
  code: "R",
  countdown: "T",
  invalid: "U",
  fieldLabel: "X",
  iconButton: "p",
  iconButtonDanger: "l",
  passkeyBadge: "Y",
  passkeySection: "Z",
  passkeyHeading: "_",
  passkeyRow: "ee",
  passkeyMeta: "oe",
  passkeyName: "re",
  passkeySubtitle: "ie",
};
var V = M(We());
function kw(t) {
  try {
    let e = JSON.parse(t);
    return typeof e.credentialId != "string" || typeof e.rpId != "string"
      ? void 0
      : e;
  } catch {
    return;
  }
}
function sx(t, e) {
  let o = Math.max(0, e - t);
  return o < 6e4
    ? "just now"
    : o < 36e5
      ? `${Math.round(o / 6e4)}m ago`
      : o < 864e5
        ? `${Math.round(o / 36e5)}h ago`
        : `${Math.round(o / 864e5)}d ago`;
}
function Uw(t, e) {
  if (t.type !== "mfa") return t.value;
  let o = e.find((i) => i.fieldId === t.id);
  return o ? o.code.replace(/\s+/g, "") : "";
}
function mu({
  entry: t,
  totp: e,
  now: o,
  draggable: i,
  indent: n,
  onEdit: l,
  onTrash: a,
  onOpen: s,
  onCopy: r,
  onDeletePasskey: c,
}) {
  let [m, v] = (0, cn.useState)(!1),
    [h, d] = (0, cn.useState)(new Set()),
    [_, S] = (0, cn.useState)(!1),
    [H, f] = (0, cn.useState)(!1),
    [p, g] = (0, cn.useState)(),
    b = t.icon,
    E = (t.fields ?? []).filter((N) => N.type !== "passkey"),
    L = (t.fields ?? [])
      .filter((N) => N.type === "passkey")
      .map((N) => ({ field: N, record: kw(N.value) }))
      .filter((N) => N.record),
    w = E.find((N) => N.type === "mfa"),
    B = w ? e.find((N) => N.fieldId === w.id) : void 0,
    se = w ? E.filter((N) => N.id !== w.id) : E,
    j = B ? Math.max(0, Math.ceil((B.validUntil - o) / 1e3)) : 0;
  function st(N) {
    (N.preventDefault(), g({ x: N.clientX, y: N.clientY }));
  }
  let St = (0, cn.useCallback)(() => g(void 0), []);
  function It(N) {
    (St(), N());
  }
  function dn(N) {
    d((Xe) => {
      let zo = new Set(Xe);
      return (zo.has(N) ? zo.delete(N) : zo.add(N), zo);
    });
  }
  return (0, V.jsxs)("li", {
    className: q.row,
    style: { paddingLeft: n },
    onContextMenu: st,
    draggable: i,
    onDragStart: i
      ? (N) => {
          (N.dataTransfer.setData("text/plain", t.id),
            (N.dataTransfer.effectAllowed = "move"));
        }
      : void 0,
    children: [
      (0, V.jsxs)("div", {
        className: q.header,
        role: "button",
        tabIndex: 0,
        "aria-expanded": _,
        onClick: () => S((N) => !N),
        onKeyDown: (N) => {
          (N.key === "Enter" || N.key === " ") &&
            (N.preventDefault(), S((Xe) => !Xe));
        },
        children: [
          b && !H
            ? (0, V.jsx)("img", {
                className: q.favicon,
                src: b,
                alt: "",
                onError: () => f(!0),
              })
            : (0, V.jsx)("span", {
                className: `codicon codicon-key ${q.glyph}`,
                "aria-hidden": "true",
              }),
          (0, V.jsxs)("div", {
            className: q.titles,
            children: [
              (0, V.jsxs)("div", {
                className: q.name,
                children: [
                  t.name,
                  L.length > 0 &&
                    (0, V.jsx)("span", {
                      className: `codicon codicon-key ${q.passkeyBadge}`,
                      title: `${L.length} passkey${L.length === 1 ? "" : "s"} saved`,
                      "aria-hidden": "true",
                    }),
                ],
              }),
              (t.description || t.username) &&
                (0, V.jsx)("div", {
                  className: q.username,
                  children: t.description ?? t.username,
                }),
            ],
          }),
          (0, V.jsxs)("div", {
            className: q.actions,
            children: [
              t.url &&
                (0, V.jsx)("button", {
                  className: q.iconButton,
                  type: "button",
                  title: "Open in the Integrated Browser",
                  onClick: (N) => {
                    (N.stopPropagation(), s());
                  },
                  children: (0, V.jsx)("span", {
                    className: "codicon codicon-globe",
                    "aria-hidden": "true",
                  }),
                }),
              (0, V.jsx)("button", {
                className: q.iconButton,
                type: "button",
                title: _ ? "Collapse" : "Expand",
                onClick: (N) => {
                  (N.stopPropagation(), S((Xe) => !Xe));
                },
                children: (0, V.jsx)("span", {
                  className: `codicon codicon-chevron-${_ ? "down" : "right"}`,
                  "aria-hidden": "true",
                }),
              }),
            ],
          }),
        ],
      }),
      _ &&
        t.username &&
        (0, V.jsxs)("div", {
          className: q.field,
          children: [
            (0, V.jsx)("span", {
              className: q.fieldValue,
              children: t.username,
            }),
            (0, V.jsx)("button", {
              className: q.iconButton,
              type: "button",
              title: "Copy username",
              onClick: () => r(t.username ?? "", "username"),
              children: (0, V.jsx)("span", {
                className: "codicon codicon-copy",
                "aria-hidden": "true",
              }),
            }),
          ],
        }),
      _ &&
        t.password !== void 0 &&
        (0, V.jsxs)("div", {
          className: q.field,
          children: [
            (0, V.jsx)("span", {
              className: `${q.fieldValue} ${q.mono}`,
              children: m
                ? t.password
                : "\u2022".repeat(Math.min(12, t.password.length || 8)),
            }),
            (0, V.jsx)("button", {
              className: q.iconButton,
              type: "button",
              title: m ? "Hide password" : "Show password",
              onClick: () => v((N) => !N),
              children: (0, V.jsx)("span", {
                className: `codicon codicon-${m ? "eye-closed" : "eye"}`,
                "aria-hidden": "true",
              }),
            }),
            (0, V.jsx)("button", {
              className: q.iconButton,
              type: "button",
              title: "Copy password",
              onClick: () => r(t.password ?? "", "password"),
              children: (0, V.jsx)("span", {
                className: "codicon codicon-copy",
                "aria-hidden": "true",
              }),
            }),
          ],
        }),
      _ &&
        w &&
        (B
          ? (0, V.jsxs)("div", {
              className: q.field,
              children: [
                (0, V.jsx)("span", {
                  className: `${q.fieldValue} ${q.mono} ${q.code}`,
                  children: B.code,
                }),
                (0, V.jsxs)("span", {
                  className: q.countdown,
                  title: `Refreshes in ${j} second${j === 1 ? "" : "s"}`,
                  children: [j, "s"],
                }),
                (0, V.jsx)("button", {
                  className: q.iconButton,
                  type: "button",
                  title: `Copy ${w.name}`,
                  onClick: () => r(B.code.replace(/\s+/g, ""), "one-time code"),
                  children: (0, V.jsx)("span", {
                    className: "codicon codicon-copy",
                    "aria-hidden": "true",
                  }),
                }),
              ],
            })
          : (0, V.jsxs)("div", {
              className: `${q.field} ${q.invalid}`,
              children: ['"', w.name, `" can't be read`],
            })),
      _ &&
        se.map((N) =>
          (0, V.jsx)(
            Lw,
            {
              field: N,
              code:
                N.type === "mfa" ? e.find((Xe) => Xe.fieldId === N.id) : void 0,
              now: o,
              revealed: h.has(N.id),
              onToggleReveal: () => dn(N.id),
              onCopy: r,
            },
            N.id,
          ),
        ),
      _ &&
        L.length > 0 &&
        (0, V.jsxs)("div", {
          className: q.passkeySection,
          children: [
            (0, V.jsx)("div", {
              className: q.passkeyHeading,
              children: "Passkeys",
            }),
            L.map(({ field: N, record: Xe }) =>
              (0, V.jsxs)(
                "div",
                {
                  className: q.passkeyRow,
                  children: [
                    (0, V.jsx)("span", {
                      className: `codicon codicon-key ${q.glyph}`,
                      "aria-hidden": "true",
                    }),
                    (0, V.jsxs)("div", {
                      className: q.passkeyMeta,
                      children: [
                        (0, V.jsx)("div", {
                          className: q.passkeyName,
                          children: N.name,
                        }),
                        (0, V.jsxs)("div", {
                          className: q.passkeySubtitle,
                          children: [
                            "Saved ",
                            sx(Xe.createdAt, o),
                            Xe.lastUsedAt
                              ? ` - used ${sx(Xe.lastUsedAt, o)}`
                              : "",
                          ],
                        }),
                      ],
                    }),
                    (0, V.jsx)("button", {
                      className: `${q.iconButton} ${q.iconButtonDanger}`,
                      type: "button",
                      title: "Delete passkey",
                      onClick: () => c(N.id),
                      children: (0, V.jsx)("span", {
                        className: "codicon codicon-trash",
                        "aria-hidden": "true",
                      }),
                    }),
                  ],
                },
                N.id,
              ),
            ),
          ],
        }),
      p &&
        (0, V.jsxs)(ba, {
          x: p.x,
          y: p.y,
          onClose: St,
          children: [
            (0, V.jsx)(at, {
              icon: "globe",
              label: "Open Website",
              disabled: !t.url,
              onClick: () => It(s),
            }),
            (0, V.jsx)(Kn, {}),
            (0, V.jsx)(at, {
              icon: "copy",
              label: "Copy Username",
              disabled: !t.username,
              onClick: () => It(() => r(t.username ?? "", "username")),
            }),
            (0, V.jsx)(at, {
              icon: "copy",
              label: "Copy Password",
              disabled: t.password === void 0,
              onClick: () => It(() => r(t.password ?? "", "password")),
            }),
            E.map((N) =>
              (0, V.jsx)(
                at,
                {
                  icon: "copy",
                  label: `Copy ${N.name}`,
                  disabled:
                    N.type === "mfa"
                      ? !e.find((Xe) => Xe.fieldId === N.id)
                      : N.value.length === 0,
                  onClick: () => It(() => r(Uw(N, e), N.name)),
                },
                N.id,
              ),
            ),
            L.map(({ field: N }) =>
              (0, V.jsx)(
                at,
                {
                  icon: "trash",
                  danger: !0,
                  label: `Delete passkey "${N.name}"`,
                  onClick: () => It(() => c(N.id)),
                },
                N.id,
              ),
            ),
            (0, V.jsx)(Kn, {}),
            (0, V.jsx)(at, {
              icon: "edit",
              label: "Edit",
              onClick: () => It(l),
            }),
            (0, V.jsx)(at, {
              icon: "trash",
              label: "Delete",
              danger: !0,
              onClick: () => It(a),
            }),
          ],
        }),
    ],
  });
}
function Lw({
  field: t,
  code: e,
  now: o,
  revealed: i,
  onToggleReveal: n,
  onCopy: l,
}) {
  let a = e ? Math.max(0, Math.ceil((e.validUntil - o) / 1e3)) : 0,
    s = t.name;
  return (0, V.jsxs)("div", {
    className: q.field,
    children: [
      (0, V.jsx)("span", {
        className: q.fieldLabel,
        title: t.name,
        children: t.name,
      }),
      t.type === "mfa" &&
        (e
          ? (0, V.jsxs)(V.Fragment, {
              children: [
                (0, V.jsx)("span", {
                  className: `${q.fieldValue} ${q.mono} ${q.code}`,
                  children: e.code,
                }),
                (0, V.jsxs)("span", {
                  className: q.countdown,
                  title: `Refreshes in ${a} second${a === 1 ? "" : "s"}`,
                  children: [a, "s"],
                }),
                (0, V.jsx)("button", {
                  className: q.iconButton,
                  type: "button",
                  title: `Copy ${s}`,
                  onClick: () => l(e.code.replace(/\s+/g, ""), "one-time code"),
                  children: (0, V.jsx)("span", {
                    className: "codicon codicon-copy",
                    "aria-hidden": "true",
                  }),
                }),
              ],
            })
          : (0, V.jsx)("span", {
              className: `${q.fieldValue} ${q.invalid}`,
              children: "Can't be read",
            })),
      t.type === "password" &&
        (0, V.jsxs)(V.Fragment, {
          children: [
            (0, V.jsx)("span", {
              className: `${q.fieldValue} ${q.mono}`,
              children: i
                ? t.value
                : "\u2022".repeat(Math.min(12, t.value.length || 8)),
            }),
            (0, V.jsx)("button", {
              className: q.iconButton,
              type: "button",
              title: i ? "Hide value" : "Show value",
              onClick: n,
              children: (0, V.jsx)("span", {
                className: `codicon codicon-${i ? "eye-closed" : "eye"}`,
                "aria-hidden": "true",
              }),
            }),
            (0, V.jsx)("button", {
              className: q.iconButton,
              type: "button",
              title: `Copy ${s}`,
              onClick: () => l(t.value, s),
              children: (0, V.jsx)("span", {
                className: "codicon codicon-copy",
                "aria-hidden": "true",
              }),
            }),
          ],
        }),
      t.type === "text" &&
        (0, V.jsxs)(V.Fragment, {
          children: [
            (0, V.jsx)("span", {
              className: q.fieldValue,
              children: t.value || "\xA0",
            }),
            (0, V.jsx)("button", {
              className: q.iconButton,
              type: "button",
              title: `Copy ${s}`,
              disabled: t.value.length === 0,
              onClick: () => l(t.value, s),
              children: (0, V.jsx)("span", {
                className: "codicon codicon-copy",
                "aria-hidden": "true",
              }),
            }),
          ],
        }),
    ],
  });
}
var Is = M(I());
var yi = {
  group: "de",
  header: "g",
  headerDragOver: "ne",
  chevron: "ae",
  icon: "te",
  name: "ce",
  count: "se",
  items: "pe",
};
var xt = M(We()),
  $w = 12,
  Iw = 14,
  rx = "application/x-ibp-folder";
function vu({ node: t, depth: e, context: o }) {
  let [i, n] = (0, Is.useState)(!1),
    [l, a] = (0, Is.useState)(),
    s = (0, Is.useCallback)(() => a(void 0), []),
    r = t.path === "",
    c = o.isExpanded(t.path),
    m = $w + e * Iw,
    v = t.children.filter((f) => !o.searching || f.count > 0),
    h = t.entries.length > 0 || v.length > 0,
    d =
      o.draggedFolder === void 0 ||
      (t.path !== o.draggedFolder &&
        !t.path.startsWith(`${o.draggedFolder}${$s}`));
  function _(f) {
    (f.preventDefault(), a({ x: f.clientX, y: f.clientY }));
  }
  function S(f) {
    (s(), f());
  }
  function H(f) {
    (f.preventDefault(), n(!1));
    let p = f.dataTransfer.getData(rx);
    if (p) {
      o.onMoveFolder(p, r ? "" : t.path);
      return;
    }
    let g = f.dataTransfer.getData("text/plain");
    g && o.onMoveEntry(g, r ? void 0 : t.path);
  }
  return (0, xt.jsxs)("li", {
    className: yi.group,
    children: [
      (0, xt.jsxs)("button", {
        className: `${yi.header} ${i ? yi.headerDragOver : ""}`,
        type: "button",
        style: { paddingLeft: m },
        draggable: !r,
        onClick: () => o.onToggle(t.path),
        onContextMenu: _,
        onDragStart: r
          ? void 0
          : (f) => {
              (f.dataTransfer.setData(rx, t.path),
                (f.dataTransfer.effectAllowed = "move"),
                o.onFolderDragStart(t.path));
            },
        onDragEnd: r ? void 0 : () => o.onFolderDragEnd(),
        onDragEnter: () => {
          d && n(!0);
        },
        onDragOver: (f) => {
          d && (f.preventDefault(), (f.dataTransfer.dropEffect = "move"));
        },
        onDragLeave: (f) => {
          f.currentTarget.contains(f.relatedTarget) || n(!1);
        },
        onDrop: H,
        children: [
          (0, xt.jsx)("span", {
            className: `codicon codicon-chevron-${c ? "down" : "right"} ${yi.chevron}`,
            "aria-hidden": "true",
          }),
          (0, xt.jsx)("span", {
            className: `codicon codicon-${r ? "inbox" : "folder"} ${yi.icon}`,
            "aria-hidden": "true",
          }),
          (0, xt.jsx)("span", { className: yi.name, children: t.name }),
          (0, xt.jsx)("span", { className: yi.count, children: t.count }),
        ],
      }),
      c &&
        h &&
        (0, xt.jsxs)("ul", {
          className: yi.items,
          children: [
            t.entries.map((f) =>
              (0, xt.jsx)(
                mu,
                {
                  entry: f,
                  totp: o.totp.filter((p) => p.entryId === f.id),
                  now: o.now,
                  draggable: !0,
                  indent: m,
                  onEdit: () => o.onEdit(f),
                  onTrash: () => o.onTrash(f.id),
                  onOpen: () => f.url && o.onOpen(f.url),
                  onCopy: o.onCopy,
                  onDeletePasskey: (p) => o.onDeletePasskey(f.id, p),
                },
                f.id,
              ),
            ),
            v.map((f) =>
              (0, xt.jsx)(
                vu,
                { node: f, depth: e + 1, context: o },
                `folder:${f.path}`,
              ),
            ),
          ],
        }),
      l &&
        (0, xt.jsxs)(ba, {
          x: l.x,
          y: l.y,
          onClose: s,
          children: [
            (0, xt.jsx)(at, {
              icon: "edit",
              label: "Rename Folder",
              onClick: () =>
                S(r ? o.onRenameGeneral : () => o.onRenameFolder(t.path)),
            }),
            !r &&
              (0, xt.jsx)(at, {
                icon: "new-folder",
                label: "New Subfolder",
                onClick: () => S(() => o.onNewSubfolder(t.path)),
              }),
            !r && (0, xt.jsx)(Kn, {}),
            !r &&
              (0, xt.jsx)(at, {
                icon: "trash",
                label: "Delete Folder",
                danger: !0,
                onClick: () => S(() => o.onDeleteFolder(t.path)),
              }),
          ],
        }),
    ],
  });
}
var gt = {
  list: "le",
  notice: "ge",
  toolbar: "ve",
  toolButton: "v",
  toolButtonActive: "xe",
  pushRight: "ue",
  searchInput: "fe",
  fieldToggle: "r",
  fieldToggleActive: "me",
  items: "he",
  noMatches: "be",
};
var ee = M(We());
function cx(t) {
  let {
      entries: e,
      folders: o,
      generalName: i,
      collapsedFolders: n,
      totp: l,
      now: a,
      search: s,
      searchOpen: r,
      regexSearch: c,
      caseSensitive: m,
      sortField: v,
      sortDir: h,
      onSearch: S,
      onToggleSearch: H,
      onToggleRegex: f,
      onToggleCase: p,
      onSetSortField: g,
      onSetSortDir: b,
      onAdd: w,
      onEdit: B,
      onTrash: se,
      onOpen: j,
      onCopy: st,
      onDeletePasskey: St,
      onToggleFolder: It,
      onMoveToFolder: dn,
      onMoveFolder: N,
      onRenameFolder: Xe,
      onRenameGeneralFolder: zo,
      onNewSubfolder: C,
      onDeleteFolder: G,
    } = t,
    J = (0, _i.useRef)(null),
    [rt, js] = (0, _i.useState)(),
    [yx, ep] = (0, _i.useState)(),
    _x = (0, _i.useCallback)(() => js(void 0), []);
  (0, _i.useEffect)(() => {
    if (!r) return;
    let te = requestAnimationFrame(() => J.current?.focus());
    return () => cancelAnimationFrame(te);
  }, [r]);
  let bu = r ? s : "",
    Gs = K_(e, bu, { regex: c, caseSensitive: m }),
    Ys = bu.trim().length > 0,
    xx = o.length > 0,
    Sx = new Set(n),
    yu = Gs.filter((te) => !te.folder),
    Cx = ex(o, Gs, h),
    tp = {
      totp: l,
      now: a,
      searching: Ys,
      draggedFolder: yx,
      isExpanded: (te) => Ys || !Sx.has(te),
      onToggle: It,
      onFolderDragStart: ep,
      onFolderDragEnd: () => ep(void 0),
      onMoveEntry: dn,
      onMoveFolder: N,
      onRenameFolder: Xe,
      onNewSubfolder: C,
      onDeleteFolder: G,
      onRenameGeneral: zo,
      onEdit: B,
      onTrash: se,
      onOpen: j,
      onCopy: st,
      onDeletePasskey: St,
    };
  function _u(te) {
    (js(void 0), g(te));
  }
  function op(te) {
    (js(void 0), b(te));
  }
  return (0, ee.jsxs)("div", {
    className: gt.list,
    children: [
      (0, ee.jsx)("p", {
        className: gt.notice,
        children: "Vault only. Open saved sites in your regular browser.",
      }),
      e.length === 0
        ? (0, ee.jsx)(ax, { onAdd: w })
        : (0, ee.jsxs)(ee.Fragment, {
            children: [
              (0, ee.jsxs)("div", {
                className: gt.toolbar,
                children: [
                  r &&
                    (0, ee.jsxs)(Rt, {
                      ref: J,
                      className: gt.searchInput,
                      value: s,
                      placeholder: "Search logins",
                      onInput: (te) => S(te.target.value),
                      children: [
                        (0, ee.jsx)("button", {
                          slot: "content-after",
                          className: `${gt.fieldToggle} ${m ? gt.fieldToggleActive : ""}`,
                          type: "button",
                          title: "Match case",
                          onClick: p,
                          children: (0, ee.jsx)("span", {
                            className: "codicon codicon-case-sensitive",
                            "aria-hidden": "true",
                          }),
                        }),
                        (0, ee.jsx)("button", {
                          slot: "content-after",
                          className: `${gt.fieldToggle} ${c ? gt.fieldToggleActive : ""}`,
                          type: "button",
                          title: "Use regular expression",
                          onClick: f,
                          children: (0, ee.jsx)("span", {
                            className: "codicon codicon-regex",
                            "aria-hidden": "true",
                          }),
                        }),
                      ],
                    }),
                  (0, ee.jsx)("button", {
                    className: `${gt.toolButton} ${r ? gt.toolButtonActive : gt.pushRight}`,
                    type: "button",
                    title: r ? "Hide search" : "Search logins",
                    onClick: H,
                    children: (0, ee.jsx)("span", {
                      className: "codicon codicon-search",
                      "aria-hidden": "true",
                    }),
                  }),
                  (0, ee.jsx)("button", {
                    className: gt.toolButton,
                    type: "button",
                    title: "Sort logins",
                    onClick: (te) => js({ x: te.clientX, y: te.clientY }),
                    children: (0, ee.jsx)("span", {
                      className: "codicon codicon-list-filter",
                      "aria-hidden": "true",
                    }),
                  }),
                ],
              }),
              Gs.length === 0
                ? (0, ee.jsxs)("p", {
                    className: gt.noMatches,
                    children: ['No logins match "', bu, '".'],
                  })
                : xx
                  ? (0, ee.jsxs)("ul", {
                      className: gt.items,
                      children: [
                        (!Ys || yu.length > 0) &&
                          (0, ee.jsx)(
                            vu,
                            {
                              node: {
                                path: "",
                                name: i,
                                entries: yu,
                                children: [],
                                count: yu.length,
                              },
                              depth: 0,
                              context: tp,
                            },
                            "folder:",
                          ),
                        Cx.filter((te) => !Ys || te.count > 0).map((te) =>
                          (0, ee.jsx)(
                            vu,
                            { node: te, depth: 0, context: tp },
                            `folder:${te.path}`,
                          ),
                        ),
                      ],
                    })
                  : (0, ee.jsx)("ul", {
                      className: gt.items,
                      children: Gs.map((te) =>
                        (0, ee.jsx)(
                          mu,
                          {
                            entry: te,
                            totp: l.filter((xu) => xu.entryId === te.id),
                            now: a,
                            onEdit: () => B(te),
                            onTrash: () => se(te.id),
                            onOpen: () => te.url && j(te.url),
                            onCopy: st,
                            onDeletePasskey: (xu) => St(te.id, xu),
                          },
                          te.id,
                        ),
                      ),
                    }),
              rt &&
                (0, ee.jsxs)(ba, {
                  x: rt.x,
                  y: rt.y,
                  onClose: _x,
                  children: [
                    (0, ee.jsx)(at, {
                      label: "Sort by name",
                      checked: v === "name",
                      onClick: () => _u("name"),
                    }),
                    (0, ee.jsx)(at, {
                      label: "Sort by website",
                      checked: v === "url",
                      onClick: () => _u("url"),
                    }),
                    (0, ee.jsx)(at, {
                      label: "Sort by username",
                      checked: v === "username",
                      onClick: () => _u("username"),
                    }),
                    (0, ee.jsx)(Kn, {}),
                    (0, ee.jsx)(at, {
                      label: "Ascending",
                      checked: h === "asc",
                      onClick: () => op("asc"),
                    }),
                    (0, ee.jsx)(at, {
                      label: "Descending",
                      checked: h === "desc",
                      onClick: () => op("desc"),
                    }),
                  ],
                }),
            ],
          }),
    ],
  });
}
var un = M(I());
var Jn = {
  screen: "i",
  glyph: "we",
  heading: "ye",
  intro: "ke",
  remember: "Fe",
  error: "ze",
};
var zt = M(We());
function ux({ mode: t, error: e, onSubmit: o }) {
  let i = (0, un.useRef)(null),
    n = (0, un.useRef)(null),
    l = (0, un.useRef)(null),
    [a, s] = (0, un.useState)();
  (0, un.useEffect)(() => {
    i.current?.focus();
  }, []);
  function r(m) {
    (m.preventDefault(), s(void 0));
    let v = i.current?.value ?? "";
    if (t === "create") {
      if (v.length < 8) {
        s("Choose a master password of at least 8 characters.");
        return;
      }
      if (v !== (n.current?.value ?? "")) {
        s("The two passwords do not match.");
        return;
      }
      o(v, !0);
      return;
    }
    if (!v) {
      s("Enter your master password.");
      return;
    }
    o(v, !!l.current?.checked);
  }
  let c = a ?? e;
  return (0, zt.jsxs)("form", {
    className: Jn.screen,
    onSubmit: r,
    children: [
      (0, zt.jsx)("span", {
        className: `codicon codicon-${t === "create" ? "key" : "lock"} ${Jn.glyph}`,
        "aria-hidden": "true",
      }),
      (0, zt.jsx)("h2", {
        className: Jn.heading,
        children:
          t === "create" ? "Create your password vault" : "Unlock your vault",
      }),
      (0, zt.jsx)("p", {
        className: Jn.intro,
        children:
          t === "create"
            ? "Pick a master password. It encrypts every login on this device and is never stored or synced, so it cannot be recovered if you forget it."
            : "Enter your master password to decrypt the saved logins for this session.",
      }),
      (0, zt.jsxs)(to, {
        variant: "vertical",
        children: [
          (0, zt.jsx)(oo, {
            htmlFor: "master-password",
            children: "Master password",
          }),
          (0, zt.jsx)(Rt, {
            id: "master-password",
            label: "Master password",
            ref: i,
            type: "password",
            placeholder: "Master password",
            onInput: () => s(void 0),
          }),
        ],
      }),
      t === "create" &&
        (0, zt.jsxs)(to, {
          variant: "vertical",
          children: [
            (0, zt.jsx)(oo, {
              htmlFor: "master-confirm",
              children: "Confirm password",
            }),
            (0, zt.jsx)(Rt, {
              id: "master-confirm",
              label: "Confirm password",
              ref: n,
              type: "password",
              placeholder: "Confirm master password",
              onInput: () => s(void 0),
            }),
          ],
        }),
      t === "unlock" &&
        (0, zt.jsx)(Vs, {
          ref: l,
          className: Jn.remember,
          children: "Keep unlocked on this device until I lock it",
        }),
      c && (0, zt.jsx)("p", { className: Jn.error, role: "alert", children: c }),
      (0, zt.jsx)(qt, {
        type: "submit",
        children: t === "create" ? "Create vault" : "Unlock",
      }),
    ],
  });
}
var Jf = acquireVsCodeApi();
function $t(t) {
  Jf.postMessage(t);
}
function dx(t) {
  let e = (o) => {
    t(o.data);
  };
  return (
    window.addEventListener("message", e),
    () => {
      window.removeEventListener("message", e);
    }
  );
}
function hx() {
  return Jf.getState();
}
function fx(t) {
  Jf.setState(t);
}
var px = {
  status: "locked",
};
var gu = { app: "Be" };
var Wn = M(We());
function mx() {
  let t = (0, Ue.useMemo)(() => hx(), []),
    [e, o] = (0, Ue.useState)(px),
    [i, n] = (0, Ue.useState)({ kind: "list" }),
    [l, a] = (0, Ue.useState)(),
    [s, r] = (0, Ue.useState)(t?.search ?? ""),
    [c, m] = (0, Ue.useState)(t?.searchOpen ?? (t?.search ?? "") !== ""),
    [v, h] = (0, Ue.useState)(t?.regexSearch ?? !1),
    [d, _] = (0, Ue.useState)(t?.caseSensitive ?? !1),
    [S, H] = (0, Ue.useState)(t?.sortField ?? "name"),
    [f, p] = (0, Ue.useState)(t?.sortDir ?? "asc"),
    [g, b] = (0, Ue.useState)(t?.collapsedFolders ?? []),
    [E, L] = (0, Ue.useState)(() => Date.now()),
    w = e.entries ?? [],
    B = e.folders ?? [],
    se = e.generalName ?? "General",
    j = (0, Ue.useMemo)(() => w.filter((C) => !C.deletedAt), [w]),
    st = (0, Ue.useMemo)(() => J_(j, S, f), [j, S, f]);
  ((0, Ue.useEffect)(() => {
    let C = dx((G) => {
      switch (G.type) {
        case "state": {
          if ((o(G.state), G.state.status !== "unlocked")) {
            n({ kind: "list" });
            break;
          }
          (a(void 0),
            n((J) =>
              J.kind === "edit" &&
              !(G.state.entries ?? []).some(
                (rt) => rt.id === J.entry.id && !rt.deletedAt,
              )
                ? { kind: "list" }
                : J,
            ));
          break;
        }
        case "unlockError": {
          a(G.message);
          break;
        }
        case "beginAdd": {
          n({ kind: "add" });
          break;
        }
      }
    });
    return ($t({ type: "ready" }), C);
  }, []),
    (0, Ue.useEffect)(() => {
      let C = window.setInterval(() => L(Date.now()), 1e3);
      return () => window.clearInterval(C);
    }, []),
    (0, Ue.useEffect)(() => {
      function C(G) {
        let J = G.target;
        if (J instanceof HTMLElement) {
          let rt = J.tagName;
          if (
            rt === "INPUT" ||
            rt === "TEXTAREA" ||
            rt === "VSCODE-TEXTFIELD" ||
            rt === "VSCODE-TEXTAREA" ||
            J.isContentEditable
          )
            return;
        }
        G.preventDefault();
      }
      return (
        document.addEventListener("contextmenu", C),
        () => document.removeEventListener("contextmenu", C)
      );
    }, []),
    (0, Ue.useEffect)(() => {
      c || r("");
    }, [c]),
    (0, Ue.useEffect)(() => {
      fx({
        search: s,
        searchOpen: c,
        regexSearch: v,
        caseSensitive: d,
        sortField: S,
        sortDir: f,
        collapsedFolders: g,
      });
    }, [s, c, v, d, S, f, g]));
  function St(C) {
    (o((G) => ({ ...G, entries: C })), $t({ type: "saveEntries", entries: C }));
  }
  function It(C, G) {
    C && $t({ type: "copy", value: C, label: G });
  }
  function dn(C) {
    (i.kind === "edit" ? St(X_(w, C)) : St(F_(w, C)), n({ kind: "list" }));
  }
  function N(C) {
    (St(P_(w, C)),
      i.kind === "edit" && i.entry.id === C && n({ kind: "list" }));
  }
  function Xe(C, G) {
    St(Q_(w, C, G));
  }
  function zo(C) {
    b((G) => (G.includes(C) ? G.filter((J) => J !== C) : [...G, C]));
  }
  return e.status === "setup" || e.status === "locked"
    ? (0, Wn.jsx)("div", {
        className: gu.app,
        children: (0, Wn.jsx)(ux, {
          mode: e.status === "setup" ? "create" : "unlock",
          error: l,
          onSubmit: (C, G) => {
            (a(void 0),
              e.status === "setup"
                ? $t({ type: "createVault", masterPassword: C })
                : $t({ type: "unlock", masterPassword: C, remember: G }));
          },
        }, e.status),
      })
    : i.kind === "add" || i.kind === "edit"
      ? (0, Wn.jsx)("div", {
          className: gu.app,
          children: (0, Wn.jsx)(lx, {
            heading: i.kind === "edit" ? "Edit login" : "Add login",
            initial: i.kind === "edit" ? i.entry : void 0,
            onSubmit: dn,
            onDelete: i.kind === "edit" ? () => N(i.entry.id) : void 0,
            onCancel: () => n({ kind: "list" }),
          }),
        })
      : (0, Wn.jsx)("div", {
          className: gu.app,
          children: (0, Wn.jsx)(cx, {
            entries: st,
            folders: B,
            generalName: se,
            collapsedFolders: g,
            totp: e.totp ?? [],
            now: E,
            search: s,
            searchOpen: c,
            regexSearch: v,
            caseSensitive: d,
            sortField: S,
            sortDir: f,
            onSearch: r,
            onToggleSearch: () => m((C) => !C),
            onToggleRegex: () => h((C) => !C),
            onToggleCase: () => _((C) => !C),
            onSetSortField: H,
            onSetSortDir: p,
            onAdd: () => n({ kind: "add" }),
            onEdit: (C) => n({ kind: "edit", entry: C }),
            onTrash: N,
            onOpen: (C) => $t({ type: "openInBrowser", url: C }),
            onCopy: It,
            onDeletePasskey: (C, G) =>
              St(
                w.map((J) =>
                  J.id === C
                    ? {
                        ...J,
                        fields: (J.fields ?? []).filter((rt) => rt.id !== G),
                      }
                    : J,
                ),
              ),
            onToggleFolder: zo,
            onMoveToFolder: Xe,
            onMoveFolder: (C, G) =>
              $t({ type: "moveFolder", folder: C, parent: G }),
            onRenameFolder: (C) => $t({ type: "renameFolder", name: C }),
            onRenameGeneralFolder: () => $t({ type: "renameGeneralFolder" }),
            onNewSubfolder: (C) => $t({ type: "newSubfolder", parent: C }),
            onDeleteFolder: (C) => $t({ type: "deleteFolder", name: C }),
          }),
        });
}
var Wf = M(We()),
  vx = document.getElementById("root");
vx &&
  (0, bx.createRoot)(vx).render(
    (0, Wf.jsx)(gx.StrictMode, { children: (0, Wf.jsx)(mx, {}) }),
  );
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

@lit/react/create-component.js:
lit-html/directives/class-map.js:
lit-html/directives/if-defined.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
lit-html/directives/repeat.js:
@lit/context/lib/decorators/provide.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
@lit/context/lib/decorators/consume.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
lit-html/directives/when.js:
@lit/context/lib/context-request-event.js:
@lit/context/lib/create-context.js:
@lit/context/lib/controllers/context-consumer.js:
@lit/context/lib/value-notifier.js:
@lit/context/lib/controllers/context-provider.js:
@lit/context/lib/context-root.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
