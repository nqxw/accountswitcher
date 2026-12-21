(()=>{function _assert_this_initialized(self) {
    if (self === void 0) {
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return self;
}
function _call_super(_this, derived, args) {
    derived = _get_prototype_of(derived);
    return _possible_constructor_return(_this, _is_native_reflect_construct() ? Reflect.construct(derived, args || [], _get_prototype_of(_this).constructor) : derived.apply(_this, args));
}
function _class_call_check(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
        throw new TypeError("Cannot call a class as a function");
    }
}
function _defineProperties(target, props) {
    for(var i = 0; i < props.length; i++){
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, descriptor.key, descriptor);
    }
}
function _create_class(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    return Constructor;
}
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}
function _get_prototype_of(o) {
    _get_prototype_of = Object.setPrototypeOf ? Object.getPrototypeOf : function getPrototypeOf(o) {
        return o.__proto__ || Object.getPrototypeOf(o);
    };
    return _get_prototype_of(o);
}
function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
        throw new TypeError("Super expression must either be null or a function");
    }
    subClass.prototype = Object.create(superClass && superClass.prototype, {
        constructor: {
            value: subClass,
            writable: true,
            configurable: true
        }
    });
    if (superClass) _set_prototype_of(subClass, superClass);
}
function _object_spread(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = arguments[i] != null ? arguments[i] : {};
        var ownKeys = Object.keys(source);
        if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
                return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
        }
        ownKeys.forEach(function(key) {
            _define_property(target, key, source[key]);
        });
    }
    return target;
}
function ownKeys(object, enumerableOnly) {
    var keys = Object.keys(object);
    if (Object.getOwnPropertySymbols) {
        var symbols = Object.getOwnPropertySymbols(object);
        if (enumerableOnly) {
            symbols = symbols.filter(function(sym) {
                return Object.getOwnPropertyDescriptor(object, sym).enumerable;
            });
        }
        keys.push.apply(keys, symbols);
    }
    return keys;
}
function _object_spread_props(target, source) {
    source = source != null ? source : {};
    if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
    } else {
        ownKeys(Object(source)).forEach(function(key) {
            Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        });
    }
    return target;
}
function _possible_constructor_return(self, call) {
    if (call && (_type_of(call) === "object" || typeof call === "function")) {
        return call;
    }
    return _assert_this_initialized(self);
}
function _set_prototype_of(o, p) {
    _set_prototype_of = Object.setPrototypeOf || function setPrototypeOf(o, p) {
        o.__proto__ = p;
        return o;
    };
    return _set_prototype_of(o, p);
}
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
function _is_native_reflect_construct() {
    try {
        var result = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
    } catch (_) {}
    return (_is_native_reflect_construct = function() {
        return !!result;
    })();
}
var accountSwitcher = (()=>{
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __defNormalProp = (obj, key, value)=>key in obj ? __defProp(obj, key, {
            enumerable: true,
            configurable: true,
            writable: true,
            value
        }) : obj[key] = value;
    var __export = (target, all)=>{
        for(var name in all)__defProp(target, name, {
            get: all[name],
            enumerable: true
        });
    };
    var __copyProps = (to, from, except, desc)=>{
        if (from && typeof from === "object" || typeof from === "function") {
            var _loop = function(key) {
                if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
                    get: ()=>from[key],
                    enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
                });
            };
            for (var key of __getOwnPropNames(from))_loop(key);
        }
        return to;
    };
    var __toCommonJS = (mod)=>__copyProps(__defProp({}, "__esModule", {
            value: true
        }), mod);
    var __publicField = (obj, key, value)=>__defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
    // src/index.tsx
    var index_exports = {};
    __export(index_exports, {
        default: ()=>index_default
    });
    var bunny = window.bunny;
    var { React, ReactNative } = bunny.metro.common;
    var RN = ReactNative;
    var parts = bunny.metro.common.components;
    var unwrap = function(c) {
        var depth = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
        if (!c || depth > 4) return null;
        if (typeof c === "string") return c;
        var tag = c.$$typeof;
        if (!tag) return typeof c.call === "function" && typeof c.apply === "function" ? c : null;
        var _tag_description;
        var name = String((_tag_description = tag === null || tag === void 0 ? void 0 : tag.description) !== null && _tag_description !== void 0 ? _tag_description : tag);
        if (name.includes("forward_ref")) return typeof c.render === "function" ? React.forwardRef(c.render) : null;
        if (name.includes("memo")) {
            var inner = unwrap(c.type, depth + 1);
            return inner ? React.memo(inner, c.compare) : null;
        }
        return null;
    };
    var resolved = {};
    function part(name, fallback) {
        if (name in resolved) return resolved[name];
        var real2 = null;
        try {
            real2 = unwrap(parts === null || parts === void 0 ? void 0 : parts[name]);
        } catch (e) {
            var _vendetta_logger_warn, _vendetta_logger;
            (_vendetta_logger_warn = (_vendetta_logger = vendetta.logger).warn) === null || _vendetta_logger_warn === void 0 ? void 0 : _vendetta_logger_warn.call(_vendetta_logger, "Account Switcher: ".concat(name, " unavailable"), e);
        }
        return resolved[name] = real2 !== null && real2 !== void 0 ? real2 : fallback;
    }
    var fbText = (p)=>{
        var _p_variant_startsWith, _p_variant, _p_variant_includes, _p_variant1, _p_variant_includes1, _p_variant2;
        return /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#dbdee1",
                fontSize: ((_p_variant = p.variant) === null || _p_variant === void 0 ? void 0 : (_p_variant_startsWith = _p_variant.startsWith) === null || _p_variant_startsWith === void 0 ? void 0 : _p_variant_startsWith.call(_p_variant, "heading")) ? 20 : 14,
                fontWeight: ((_p_variant1 = p.variant) === null || _p_variant1 === void 0 ? void 0 : (_p_variant_includes = _p_variant1.includes) === null || _p_variant_includes === void 0 ? void 0 : _p_variant_includes.call(_p_variant1, "bold")) || ((_p_variant2 = p.variant) === null || _p_variant2 === void 0 ? void 0 : (_p_variant_includes1 = _p_variant2.includes) === null || _p_variant_includes1 === void 0 ? void 0 : _p_variant_includes1.call(_p_variant2, "semibold")) ? "600" : "400"
            },
            selectable: p.selectable
        }, p.children);
    };
    var fbStack = (p)=>{
        var _p_spacing;
        return /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                gap: (_p_spacing = p.spacing) !== null && _p_spacing !== void 0 ? _p_spacing : 8
            }
        }, p.children);
    };
    var fbGroup = (p)=>/* @__PURE__ */ React.createElement(RN.View, {
            style: {
                marginVertical: 8
            }
        }, p.title ? /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#949ba4",
                fontSize: 12,
                marginBottom: 4,
                marginHorizontal: 16
            }
        }, p.title) : null, p.children);
    var fbRow = (p)=>/* @__PURE__ */ React.createElement(RN.Pressable, {
            onPress: p.onPress,
            style: {
                padding: 14
            }
        }, /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#f2f3f5",
                fontSize: 16
            }
        }, p.label), p.subLabel ? /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#949ba4",
                fontSize: 12
            }
        }, p.subLabel) : null);
    var fbSwitch = (p)=>/* @__PURE__ */ React.createElement(RN.View, {
            style: {
                padding: 14,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between"
            }
        }, /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                flex: 1,
                paddingRight: 8
            }
        }, /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#f2f3f5",
                fontSize: 16
            }
        }, p.label), p.subLabel ? /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#949ba4",
                fontSize: 12
            }
        }, p.subLabel) : null), /* @__PURE__ */ React.createElement(RN.Switch, {
            value: !!p.value,
            onValueChange: p.onValueChange
        }));
    var fbInput = (p)=>/* @__PURE__ */ React.createElement(RN.TextInput, {
            value: p.value,
            onChangeText: p.onChange,
            style: {
                color: "#f2f3f5",
                backgroundColor: "#1e1f22",
                borderRadius: 8,
                padding: 10
            },
            placeholderTextColor: "#949ba4",
            autoCapitalize: "none",
            autoCorrect: false
        });
    function wrap(name, fallback) {
        var Wrapped = (props)=>{
            var C2 = part(name, fallback);
            return /* @__PURE__ */ React.createElement(C2, _object_spread({}, props));
        };
        Wrapped.displayName = "AccountSwitcher".concat(name);
        return Wrapped;
    }
    var Text = wrap("Text", fbText);
    var Stack = wrap("Stack", fbStack);
    var TableRowGroup = wrap("TableRowGroup", fbGroup);
    var TableRow = wrap("TableRow", fbRow);
    var TableSwitchRow = wrap("TableSwitchRow", fbSwitch);
    var TextInput = wrap("TextInput", fbInput);
    var BUILD = "build 2026-12-20 e";
    var { after } = bunny.api.patcher;
    var clipboard = bunny.metro.common.clipboard;
    var toast = (text)=>{
        try {
            var _bunny_ui_toasts_showToast, _bunny_ui_toasts, _bunny_ui;
            (_bunny_ui = bunny.ui) === null || _bunny_ui === void 0 ? void 0 : (_bunny_ui_toasts = _bunny_ui.toasts) === null || _bunny_ui_toasts === void 0 ? void 0 : (_bunny_ui_toasts_showToast = _bunny_ui_toasts.showToast) === null || _bunny_ui_toasts_showToast === void 0 ? void 0 : _bunny_ui_toasts_showToast.call(_bunny_ui_toasts, text);
        } catch (e) {}
    };
    var copy = (text)=>{
        try {
            clipboard.setString(text);
            toast("Copied");
        } catch (e) {
            vendetta.logger.warn("Account Switcher: couldn't copy", e);
        }
    };
    var find = (name)=>{
        try {
            return bunny.metro.findByStoreName(name);
        } catch (e) {
            return void 0;
        }
    };
    var findProps = function() {
        for(var _len = arguments.length, names = new Array(_len), _key = 0; _key < _len; _key++){
            names[_key] = arguments[_key];
        }
        try {
            return bunny.metro.findByProps(...names);
        } catch (e) {
            return void 0;
        }
    };
    var store = vendetta.plugin.storage;
    var MAX_LABEL = 32;
    function readLabels() {
        try {
            var v = JSON.parse(store.labels || "{}");
            return v && typeof v === "object" && !Array.isArray(v) ? v : {};
        } catch (e) {
            return {};
        }
    }
    function setLabel(id, text) {
        var all = readLabels();
        var clean = String(text !== null && text !== void 0 ? text : "").replace(/\s+/g, " ").slice(0, MAX_LABEL);
        if (clean.trim()) all[id] = clean;
        else delete all[id];
        store.labels = JSON.stringify(all);
    }
    var GATE = /^(get)?[Cc]an[A-Z]\w*MultiAccount\w*$/;
    var KNOWN_METHOD = "getCanUseMultiAccountMobile";
    var KNOWN_PROP = "canUseMultiAccountNotifications";
    var undo = [];
    var unlocked = [];
    var gates = [];
    var notes = [];
    var real = false;
    var accountStore = ()=>{
        var _find;
        return (_find = find("MultiAccountStore")) !== null && _find !== void 0 ? _find : find("MultiAccount");
    };
    var isNotifs = (name)=>/notification/i.test(name);
    var wanted = (name)=>isNotifs(name) ? store.notifs !== false : store.on !== false;
    function gateNames(target) {
        var methods = /* @__PURE__ */ new Set(), props = /* @__PURE__ */ new Set();
        for(var o = target; o && o !== Object.prototype; o = Object.getPrototypeOf(o)){
            for (var name of Object.getOwnPropertyNames(o)){
                if (!GATE.test(name)) continue;
                var d = void 0;
                try {
                    d = Object.getOwnPropertyDescriptor(o, name);
                } catch (e) {
                    continue;
                }
                if (!d) continue;
                if (typeof d.value === "function") methods.add(name);
                else if (typeof d.get === "function" || typeof d.value === "boolean" || d.value == null) props.add(name);
            }
        }
        return {
            methods: [
                ...methods
            ],
            props: [
                ...props
            ]
        };
    }
    function targets() {
        var out = [];
        var accounts = accountStore();
        if (accounts) out.push({
            label: "MultiAccountStore",
            obj: accounts
        });
        try {
            var _loop = function(m) {
                if (m && !out.some((t)=>t.obj === m)) out.push({
                    label: "a Discord module",
                    obj: m
                });
            };
            var metro = bunny.metro;
            var more = metro.findByPropsAll ? metro.findByPropsAll(KNOWN_METHOD) : [];
            for (var m of Array.isArray(more) ? more : [])_loop(m);
        } catch (e) {
            vendetta.logger.warn("Account Switcher: the module search failed", e);
        }
        return out;
    }
    function lockProperty(target, label, name) {
        var own = Object.getOwnPropertyDescriptor(target, name);
        if (own && own.configurable === false) {
            notes.push("".concat(name, " can't be changed on ").concat(label, "."));
            return;
        }
        var inherited = own;
        for(var o = Object.getPrototypeOf(target); o && !inherited; o = Object.getPrototypeOf(o))inherited = Object.getOwnPropertyDescriptor(o, name);
        var held = inherited === null || inherited === void 0 ? void 0 : inherited.value;
        var original = ()=>(inherited === null || inherited === void 0 ? void 0 : inherited.get) ? inherited.get.call(target) : held;
        var _inherited_enumerable;
        Object.defineProperty(target, name, {
            configurable: true,
            enumerable: (_inherited_enumerable = inherited === null || inherited === void 0 ? void 0 : inherited.enumerable) !== null && _inherited_enumerable !== void 0 ? _inherited_enumerable : true,
            get: ()=>!real && wanted(name) ? true : original(),
            set: (v)=>{
                if (inherited === null || inherited === void 0 ? void 0 : inherited.set) inherited.set.call(target, v);
                else held = v;
            }
        });
        undo.push(()=>{
            if (own) Object.defineProperty(target, name, own.get || own.set ? own : _object_spread_props(_object_spread({}, own), {
                value: held
            }));
            else delete target[name];
        });
        unlocked.push("".concat(label, ".").concat(name, " (a property)"));
        gates.push({
            label,
            obj: target,
            name,
            kind: "property"
        });
    }
    function install() {
        uninstall();
        notes = [];
        var list = targets();
        if (!list.length) {
            notes.push("Discord's account store wasn't found. This version of Discord may not have multi-account support.");
            return;
        }
        var haveMethod = false;
        for (var { label, obj } of list){
            var _loop = function(name) {
                try {
                    undo.push(after(name, obj, (_args, result)=>!real && wanted(name) ? true : result));
                    unlocked.push("".concat(label, ".").concat(name, "()"));
                    gates.push({
                        label,
                        obj,
                        name,
                        kind: "method"
                    });
                    if (name === KNOWN_METHOD) haveMethod = true;
                } catch (e) {
                    var _e_message;
                    notes.push("".concat(name, " couldn't be changed: ").concat(String((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e)));
                }
            };
            var found = gateNames(obj);
            if (label === "MultiAccountStore" && !found.props.includes(KNOWN_PROP)) found.props.push(KNOWN_PROP);
            for (var name of found.methods)_loop(name);
            for (var name1 of found.props){
                try {
                    lockProperty(obj, label, name1);
                } catch (e) {
                    var _e_message;
                    notes.push("".concat(name1, " couldn't be changed: ").concat(String((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e)));
                }
            }
        }
        if (!haveMethod) {
            var _list_find;
            var accounts = (_list_find = list.find((t)=>t.label === "MultiAccountStore")) === null || _list_find === void 0 ? void 0 : _list_find.obj;
            if (accounts) {
                try {
                    var had = Object.getOwnPropertyDescriptor(accounts, KNOWN_METHOD);
                    accounts[KNOWN_METHOD] = ()=>wanted(KNOWN_METHOD);
                    undo.push(()=>{
                        if (had) Object.defineProperty(accounts, KNOWN_METHOD, had);
                        else delete accounts[KNOWN_METHOD];
                    });
                    unlocked.push("MultiAccountStore.".concat(KNOWN_METHOD, "() (added)"));
                    notes.push("Discord's ".concat(KNOWN_METHOD, " wasn't found in this version, so it was added to the store."));
                } catch (e) {
                    var _e_message1;
                    notes.push("".concat(KNOWN_METHOD, " couldn't be added: ").concat(String((_e_message1 = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message1 !== void 0 ? _e_message1 : e)));
                }
            }
        }
        redraw();
    }
    function uninstall() {
        while(undo.length){
            try {
                undo.pop()();
            } catch (e) {}
        }
        unlocked.length = 0;
        gates = [];
        redraw();
    }
    function redraw() {
        try {
            var _accountStore_emitChange, _accountStore;
            (_accountStore = accountStore()) === null || _accountStore === void 0 ? void 0 : (_accountStore_emitChange = _accountStore.emitChange) === null || _accountStore_emitChange === void 0 ? void 0 : _accountStore_emitChange.call(_accountStore);
        } catch (e) {}
    }
    function discordsAnswers() {
        real = true;
        try {
            return gates.map((g)=>{
                try {
                    var v = g.kind === "method" ? g.obj[g.name]() : g.obj[g.name];
                    return [
                        "".concat(g.label, ".").concat(g.name),
                        v === true ? "on" : v === false || v == null ? "off" : String(v)
                    ];
                } catch (e) {
                    return [
                        "".concat(g.label, ".").concat(g.name),
                        "couldn't be read"
                    ];
                }
            });
        } finally{
            real = false;
        }
    }
    function avatarOf(user) {
        try {
            var _user_getAvatarSource;
            var src = user === null || user === void 0 ? void 0 : (_user_getAvatarSource = user.getAvatarSource) === null || _user_getAvatarSource === void 0 ? void 0 : _user_getAvatarSource.call(user, void 0, false, 64);
            if (src) return src;
        } catch (e) {}
        try {
            var _findProps_getUserAvatarURL, _findProps;
            var r = (_findProps = findProps("getUserAvatarURL")) === null || _findProps === void 0 ? void 0 : (_findProps_getUserAvatarURL = _findProps.getUserAvatarURL) === null || _findProps_getUserAvatarURL === void 0 ? void 0 : _findProps_getUserAvatarURL.call(_findProps, user, false, 80);
            var uri = typeof r === "string" ? r : r === null || r === void 0 ? void 0 : r.uri;
            if (uri) return uri.startsWith("//") ? "https:".concat(uri) : uri;
        } catch (e) {}
        return (user === null || user === void 0 ? void 0 : user.id) && (user === null || user === void 0 ? void 0 : user.avatar) ? "https://cdn.discordapp.com/avatars/".concat(user.id, "/").concat(user.avatar, ".png?size=80") : void 0;
    }
    function listAccounts() {
        var out = [];
        var seen = /* @__PURE__ */ new Set();
        var me;
        try {
            var _find_getCurrentUser, _find;
            me = (_find = find("UserStore")) === null || _find === void 0 ? void 0 : (_find_getCurrentUser = _find.getCurrentUser) === null || _find_getCurrentUser === void 0 ? void 0 : _find_getCurrentUser.call(_find);
        } catch (e) {}
        var accounts = accountStore();
        var all = [];
        var valid;
        try {
            var _accounts_getUsers;
            var l = accounts === null || accounts === void 0 ? void 0 : (_accounts_getUsers = accounts.getUsers) === null || _accounts_getUsers === void 0 ? void 0 : _accounts_getUsers.call(accounts);
            if (Array.isArray(l)) all = l;
        } catch (e) {}
        try {
            var _accounts_getValidUsers;
            var l1 = accounts === null || accounts === void 0 ? void 0 : (_accounts_getValidUsers = accounts.getValidUsers) === null || _accounts_getValidUsers === void 0 ? void 0 : _accounts_getValidUsers.call(accounts);
            if (Array.isArray(l1)) valid = new Set(l1.map((u)=>String(u === null || u === void 0 ? void 0 : u.id)));
        } catch (e) {}
        if ((me === null || me === void 0 ? void 0 : me.id) && !all.some((u)=>(u === null || u === void 0 ? void 0 : u.id) === me.id)) all = [
            me,
            ...all
        ];
        for (var user of all){
            var _user_id;
            var id = String((_user_id = user === null || user === void 0 ? void 0 : user.id) !== null && _user_id !== void 0 ? _user_id : "");
            if (!id || seen.has(id)) continue;
            seen.add(id);
            var _user_username;
            var username = String((_user_username = user.username) !== null && _user_username !== void 0 ? _user_username : "unknown");
            var current = id === (me === null || me === void 0 ? void 0 : me.id);
            var _user_globalName, _ref;
            out.push({
                id,
                username,
                current,
                name: String((_ref = (_user_globalName = user.globalName) !== null && _user_globalName !== void 0 ? _user_globalName : user.global_name) !== null && _ref !== void 0 ? _ref : username),
                avatar: avatarOf(user),
                signedOut: !!valid && !valid.has(id) && !current
            });
        }
        return out.sort((a, b)=>Number(b.current) - Number(a.current));
    }
    var STATUS_COLORS = {
        online: "#23a55a",
        idle: "#f0b232",
        dnd: "#f23f43",
        offline: "#80848e",
        invisible: "#80848e"
    };
    var STATUS_WORDS = {
        online: "Online",
        idle: "Idle",
        dnd: "Do Not Disturb",
        offline: "Offline",
        invisible: "Invisible"
    };
    function statusOf(account) {
        if (!account.current) return void 0;
        try {
            var _find_getStatus, _find;
            var s = (_find = find("PresenceStore")) === null || _find === void 0 ? void 0 : (_find_getStatus = _find.getStatus) === null || _find_getStatus === void 0 ? void 0 : _find_getStatus.call(_find, account.id);
            return typeof s === "string" ? s : void 0;
        } catch (e) {
            return void 0;
        }
    }
    var displayName = (a)=>readLabels()[a.id] || a.name;
    var openers;
    var SHEET = "showYouAccountActionSheet";
    var SHEET_FILE = "modules/main_tabs_v2/native/tabs/you/YouAccountActionSheet.tsx";
    var SHEET_KEY = "YOU_ACCOUNT_ACTION_SHEET_KEY";
    var MANAGE_FILE = "modules/multi_account/native/openManageAccountsModal.tsx";
    function scan() {
        var found = /* @__PURE__ */ new Map();
        var sheet = findProps(SHEET);
        if (typeof (sheet === null || sheet === void 0 ? void 0 : sheet[SHEET]) === "function") found.set(SHEET, {
            name: SHEET,
            kind: "switcher",
            run: ()=>sheet[SHEET]()
        });
        try {
            var _bunny_metro_findByFilePath, _bunny_metro_findByFilePath1, _bunny_metro, _findProps;
            var Sheet = (_bunny_metro_findByFilePath1 = (_bunny_metro = bunny.metro).findByFilePath) === null || _bunny_metro_findByFilePath1 === void 0 ? void 0 : (_bunny_metro_findByFilePath = _bunny_metro_findByFilePath1.call(_bunny_metro, SHEET_FILE)) === null || _bunny_metro_findByFilePath === void 0 ? void 0 : _bunny_metro_findByFilePath.default;
            var key = (_findProps = findProps(SHEET_KEY)) === null || _findProps === void 0 ? void 0 : _findProps[SHEET_KEY];
            var actions = findProps("openLazy", "hideActionSheet");
            if (Sheet && typeof key === "string" && typeof (actions === null || actions === void 0 ? void 0 : actions.openLazy) === "function") {
                found.set("YouAccountActionSheet", {
                    name: "YouAccountActionSheet",
                    kind: "switcher",
                    run: ()=>actions.openLazy(Promise.resolve({
                            default: Sheet
                        }), key, {})
                });
            }
        } catch (e) {}
        try {
            var _bunny_metro_findByFilePath2, _bunny_metro1;
            var mod = (_bunny_metro_findByFilePath2 = (_bunny_metro1 = bunny.metro).findByFilePath) === null || _bunny_metro_findByFilePath2 === void 0 ? void 0 : _bunny_metro_findByFilePath2.call(_bunny_metro1, MANAGE_FILE);
            var _mod_openManageAccountsModal;
            var open = (_mod_openManageAccountsModal = mod === null || mod === void 0 ? void 0 : mod.openManageAccountsModal) !== null && _mod_openManageAccountsModal !== void 0 ? _mod_openManageAccountsModal : mod === null || mod === void 0 ? void 0 : mod.default;
            if (typeof open === "function") found.set("openManageAccountsModal", {
                name: "openManageAccountsModal",
                kind: "manage",
                run: ()=>open()
            });
        } catch (e) {}
        return [
            ...found.values()
        ];
    }
    function tryOpen(list) {
        var _loop = function(opener) {
            try {
                var result = opener.run();
                if (result && typeof result.catch === "function") result.catch((e)=>{
                    var _e_message;
                    return toast("".concat(opener.name, ": ").concat(String((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e)));
                });
                return {
                    v: null
                };
            } catch (e) {
                var _e_message;
                problem = "".concat(opener.name, ": ").concat(String((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e));
            }
        };
        var problem = "";
        for (var opener of list){
            var _ret = _loop(opener);
            if (_type_of(_ret) === "object") return _ret.v;
        }
        return problem || "nothing to open";
    }
    function openNative(kind) {
        if (!openers) openers = scan();
        var direct = openers.filter((o)=>o.kind === kind);
        if (direct.length) {
            var problem = tryOpen(direct);
            if (problem === null) return "";
            return "It didn't open (".concat(problem, "). Try it from Discord's own screens.");
        }
        var other = openers.filter((o)=>o.kind !== kind);
        if (other.length && tryOpen(other) === null) {
            return kind === "manage" ? "I couldn't find a direct Manage Accounts screen in this version, so I opened Discord's account sheet instead." : "I couldn't find Discord's account sheet in this version, so I opened Manage Accounts instead.";
        }
        return kind === "manage" ? "I couldn't find Discord's Manage Accounts screen in this version. Look for it in Discord's own screens." : "I couldn't find Discord's account sheet in this version. Look for it in Discord's own screens.";
    }
    var C = {
        card: "rgba(128,128,128,0.14)",
        line: "rgba(128,128,128,0.35)",
        accent: "#5865f2",
        chip: "#4e5058"
    };
    function useStores(names) {
        var [, again] = React.useState(0);
        React.useEffect(()=>{
            var bump = ()=>again((n)=>n + 1);
            var stores = names.map(find).filter((s)=>typeof (s === null || s === void 0 ? void 0 : s.addChangeListener) === "function");
            stores.forEach((s)=>s.addChangeListener(bump));
            return ()=>stores.forEach((s)=>{
                    try {
                        s.removeChangeListener(bump);
                    } catch (e) {}
                });
        }, []);
    }
    function Avatar(param) {
        var { account } = param;
        var [failed, setFailed] = React.useState(false);
        var status = statusOf(account);
        var size = 44;
        var initial = (displayName(account).trim()[0] || "?").toUpperCase();
        var _STATUS_WORDS_status, _STATUS_COLORS_status;
        return /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                width: size,
                height: size
            }
        }, account.avatar && !failed ? /* @__PURE__ */ React.createElement(RN.Image, {
            source: typeof account.avatar === "string" ? {
                uri: account.avatar
            } : account.avatar,
            onError: ()=>setFailed(true),
            style: {
                width: size,
                height: size,
                borderRadius: size / 2,
                backgroundColor: C.chip
            }
        }) : /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                width: size,
                height: size,
                borderRadius: size / 2,
                backgroundColor: C.accent,
                alignItems: "center",
                justifyContent: "center"
            }
        }, /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#ffffff",
                fontSize: 20,
                fontWeight: "700"
            }
        }, initial)), status ? /* @__PURE__ */ React.createElement(RN.View, {
            accessibilityLabel: (_STATUS_WORDS_status = STATUS_WORDS[status]) !== null && _STATUS_WORDS_status !== void 0 ? _STATUS_WORDS_status : status,
            style: {
                position: "absolute",
                right: -2,
                bottom: -2,
                width: 16,
                height: 16,
                borderRadius: 8,
                backgroundColor: (_STATUS_COLORS_status = STATUS_COLORS[status]) !== null && _STATUS_COLORS_status !== void 0 ? _STATUS_COLORS_status : STATUS_COLORS.offline,
                borderWidth: 3,
                borderColor: "#1e1f22"
            }
        }) : null);
    }
    function Button(param) {
        var { label, onPress, disabled, primary } = param;
        return /* @__PURE__ */ React.createElement(RN.Pressable, {
            accessibilityRole: "button",
            accessibilityLabel: label,
            disabled,
            hitSlop: 6,
            onPress,
            style: {
                alignSelf: "flex-start",
                paddingVertical: 8,
                paddingHorizontal: 14,
                borderRadius: 8,
                backgroundColor: primary ? C.accent : C.chip,
                opacity: disabled ? 0.4 : 1
            }
        }, /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#ffffff",
                fontSize: 14,
                fontWeight: "600"
            }
        }, label));
    }
    function LabelField(param) {
        var { value, onChange } = param;
        var [text, setText] = React.useState(value);
        var mine = React.useRef(value);
        React.useEffect(()=>{
            if (value !== mine.current) {
                mine.current = value;
                setText(value);
            }
        }, [
            value
        ]);
        return /* @__PURE__ */ React.createElement(Stack, {
            spacing: 4
        }, /* @__PURE__ */ React.createElement(Text, {
            variant: "text-sm/semibold"
        }, "Your own name for this account (", MAX_LABEL, " letters at most)"), /* @__PURE__ */ React.createElement(TextInput, {
            value: text,
            onChange: (v)=>{
                var next = String(v).slice(0, MAX_LABEL);
                mine.current = next;
                setText(next);
                onChange(next);
            }
        }), /* @__PURE__ */ React.createElement(Button, {
            label: "Clear",
            disabled: !text,
            onPress: ()=>{
                mine.current = "";
                setText("");
                onChange("");
            }
        }));
    }
    function AccountRow(param) {
        var { account, open, onToggle, onSaved } = param;
        var status = statusOf(account);
        var _readLabels_account_id;
        var label = (_readLabels_account_id = readLabels()[account.id]) !== null && _readLabels_account_id !== void 0 ? _readLabels_account_id : "";
        var [message, setMessage] = React.useState("");
        var _STATUS_WORDS_status;
        var sub = [
            "@".concat(account.username),
            account.current ? status ? (_STATUS_WORDS_status = STATUS_WORDS[status]) !== null && _STATUS_WORDS_status !== void 0 ? _STATUS_WORDS_status : status : "Signed in" : null,
            account.signedOut ? "Signed out" : null
        ].filter(Boolean).join(" \xB7 ");
        return /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                borderRadius: 12,
                backgroundColor: account.current ? "rgba(88,101,242,0.16)" : C.card,
                borderWidth: 1,
                borderColor: account.current ? C.accent : C.line,
                overflow: "hidden"
            }
        }, /* @__PURE__ */ React.createElement(RN.Pressable, {
            accessibilityRole: "button",
            accessibilityLabel: "".concat(displayName(account), ", ").concat(sub),
            onPress: onToggle,
            style: {
                flexDirection: "row",
                alignItems: "center",
                padding: 12,
                gap: 12
            }
        }, /* @__PURE__ */ React.createElement(Avatar, {
            account
        }), /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                flex: 1
            }
        }, /* @__PURE__ */ React.createElement(Text, {
            variant: "text-md/semibold"
        }, displayName(account)), /* @__PURE__ */ React.createElement(Text, {
            variant: "text-sm/medium",
            color: "text-muted"
        }, sub)), /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                width: 22,
                height: 22,
                borderRadius: 11,
                borderWidth: 2,
                borderColor: account.current ? C.accent : C.line,
                alignItems: "center",
                justifyContent: "center"
            }
        }, account.current ? /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: C.accent
            }
        }) : null)), open ? /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                padding: 12,
                paddingTop: 0,
                gap: 10
            }
        }, /* @__PURE__ */ React.createElement(LabelField, {
            value: label,
            onChange: (v)=>{
                setLabel(account.id, v);
                onSaved();
            }
        }), /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                flexDirection: "row",
                gap: 8,
                flexWrap: "wrap"
            }
        }, !account.current ? /* @__PURE__ */ React.createElement(Button, {
            primary: true,
            label: account.signedOut ? "Sign in again" : "Switch to this account",
            onPress: ()=>setMessage(openNative("switcher") || "Pick this account in Discord's switcher.")
        }) : null, /* @__PURE__ */ React.createElement(Button, {
            label: "Copy ID",
            onPress: ()=>copy(account.id)
        })), message ? /* @__PURE__ */ React.createElement(Text, {
            variant: "text-sm/medium",
            color: "text-muted"
        }, message) : null) : null);
    }
    function Settings() {
        vendetta.storage.useProxy(store);
        useStores([
            "MultiAccountStore",
            "UserStore",
            "PresenceStore"
        ]);
        var [, again] = React.useState(0);
        var [openId, setOpenId] = React.useState(null);
        var [message, setMessage] = React.useState("");
        var refresh = ()=>{
            redraw();
            again((n)=>n + 1);
        };
        var accounts = listAccounts();
        var answers = discordsAnswers();
        var diagnostics = ()=>[
                "Account Switcher ".concat(BUILD),
                "Accounts counted: ".concat(accounts.length),
                "Discord's own answers: ".concat(answers.map((param)=>{
                    var [n, v] = param;
                    return "".concat(n, "=").concat(v);
                }).join(", ") || "none"),
                "Changed by the plugin: ".concat(unlocked.join(", ") || "nothing"),
                "Screens found: ".concat(openers ? openers.map((o)=>o.name).join(", ") || "none" : "not searched yet"),
                notes.length ? "Notes: ".concat(notes.join(" ")) : ""
            ].filter(Boolean).join("\n");
        return /* @__PURE__ */ React.createElement(RN.ScrollView, {
            contentContainerStyle: {
                padding: 16
            }
        }, /* @__PURE__ */ React.createElement(Stack, {
            spacing: 16
        }, /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Account Switcher \xb7 ".concat(BUILD)
        }, /* @__PURE__ */ React.createElement(TableSwitchRow, {
            label: "Turn on Discord's account switcher",
            subLabel: "Shows Discord's own switcher and Manage Accounts on this phone. Your sign-ins stay in Discord's own storage.",
            value: store.on !== false,
            onValueChange: (v)=>{
                store.on = v;
                refresh();
            }
        }), /* @__PURE__ */ React.createElement(TableSwitchRow, {
            label: "Turn on notifications for other accounts",
            subLabel: "Lets Discord's switcher use notifications for the accounts you aren't using.",
            value: store.notifs !== false,
            onValueChange: (v)=>{
                store.notifs = v;
                refresh();
            }
        })), /* @__PURE__ */ React.createElement(Text, {
            variant: "text-sm/medium",
            color: "text-muted"
        }, "After turning it on, close Discord's account menu and open it again (or restart the app). Another mod reports that on iOS you reach the switcher by tapping your avatar on the You tab, then your avatar again where you edit your status."), /* @__PURE__ */ React.createElement(Stack, {
            spacing: 8
        }, /* @__PURE__ */ React.createElement(Text, {
            variant: "text-sm/semibold",
            color: "text-muted"
        }, "ACCOUNTS ON THIS PHONE \xB7 ", accounts.length), accounts.map((a)=>/* @__PURE__ */ React.createElement(AccountRow, {
                key: a.id,
                account: a,
                open: openId === a.id,
                onToggle: ()=>setOpenId(openId === a.id ? null : a.id),
                onSaved: refresh
            })), accounts.length < 2 ? /* @__PURE__ */ React.createElement(Text, {
            variant: "text-sm/medium",
            color: "text-muted"
        }, 'Only one account is signed in. Add another with Discord\'s own sign-in (see "Add an account" below), then it shows up here.') : null), /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Discord's own screens"
        }, /* @__PURE__ */ React.createElement(TableRow, {
            label: "Open Discord's account sheet",
            subLabel: "Where you pick the account to use",
            onPress: ()=>setMessage(openNative("switcher") || "")
        }), /* @__PURE__ */ React.createElement(TableRow, {
            label: "Manage accounts",
            subLabel: "Sign in to another account, or sign one out",
            onPress: ()=>setMessage(openNative("manage") || "")
        }), /* @__PURE__ */ React.createElement(TableRow, {
            label: "Add an account",
            subLabel: "Opens Discord's own screen. Accounts are added there with Discord's normal sign-in",
            onPress: ()=>setMessage(openNative("manage") || "")
        }), message ? /* @__PURE__ */ React.createElement(TableRow, {
            label: message
        }) : null), /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "What is happening"
        }, /* @__PURE__ */ React.createElement(TableRow, {
            label: answers.length ? "Discord itself says: ".concat(answers.map((param)=>{
                var [n, v] = param;
                return "".concat(n.split(".").pop(), " ").concat(v);
            }).join(", ")) : "Discord's settings for this weren't found",
            subLabel: unlocked.length ? "Changed by this plugin: ".concat(unlocked.join(", ")) : "Nothing is being changed right now"
        }), notes.length ? /* @__PURE__ */ React.createElement(TableRow, {
            label: notes.join(" ")
        }) : null, /* @__PURE__ */ React.createElement(TableRow, {
            label: "Check again",
            subLabel: "Looks for Discord's switcher settings and screens again",
            onPress: ()=>{
                openers = void 0;
                install();
                refresh();
            }
        }), /* @__PURE__ */ React.createElement(TableRow, {
            label: "Copy the details",
            subLabel: "Handy if something doesn't show up",
            onPress: ()=>copy(diagnostics())
        })), /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Privacy"
        }, /* @__PURE__ */ React.createElement(TableRow, {
            label: "Your sign-ins aren't touched",
            subLabel: "This plugin never reads, saves or sends the sign-in of any account. It only keeps the switches and the names you type here, on this phone."
        }))));
    }
    var ReactComponent = React.Component;
    var Guard = /*#__PURE__*/ function(ReactComponent) {
        "use strict";
        _inherits(Guard, ReactComponent);
        function Guard() {
            _class_call_check(this, Guard);
            var _this;
            _this = _call_super(this, Guard, arguments);
            __publicField(_this, "state", {
                error: null
            });
            return _this;
        }
        _create_class(Guard, [
            {
                key: "render",
                value: function render() {
                    var { error } = this.state;
                    if (!error) return this.props.children;
                    var _error_name, _error_message, _error_stack;
                    var text = "".concat((_error_name = error === null || error === void 0 ? void 0 : error.name) !== null && _error_name !== void 0 ? _error_name : "Error", ": ").concat((_error_message = error === null || error === void 0 ? void 0 : error.message) !== null && _error_message !== void 0 ? _error_message : error, "\n\n").concat(String((_error_stack = error === null || error === void 0 ? void 0 : error.stack) !== null && _error_stack !== void 0 ? _error_stack : "").split("\n").slice(0, 12).join("\n"));
                    return /* @__PURE__ */ React.createElement(RN.ScrollView, {
                        contentContainerStyle: {
                            padding: 16
                        }
                    }, /* @__PURE__ */ React.createElement(Stack, {
                        spacing: 12
                    }, /* @__PURE__ */ React.createElement(Text, {
                        variant: "heading-lg/bold"
                    }, "Account Switcher's settings hit a problem"), /* @__PURE__ */ React.createElement(Text, {
                        variant: "text-sm/medium",
                        selectable: true
                    }, text), /* @__PURE__ */ React.createElement(TableRowGroup, {
                        title: "Try this"
                    }, /* @__PURE__ */ React.createElement(TableRow, {
                        label: "Open the settings again",
                        onPress: ()=>this.setState({
                                error: null
                            })
                    }))));
                }
            }
        ], [
            {
                key: "getDerivedStateFromError",
                value: function getDerivedStateFromError(error) {
                    return {
                        error
                    };
                }
            }
        ]);
        return Guard;
    }(ReactComponent);
    var unregister;
    function accountsMessage() {
        var list = listAccounts();
        var lines = list.map((a)=>"".concat(a.current ? "\u25B6" : "\u2022", " ").concat(displayName(a), " (@").concat(a.username, ")").concat(a.current ? " \xB7 signed in now" : "").concat(a.signedOut ? " \xB7 signed out" : ""));
        return "**Accounts on this phone (".concat(list.length, ")**\n").concat(lines.join("\n"), "\nOpen Account Switcher's settings to switch.");
    }
    var index_default = {
        onLoad () {
            if (store.on === void 0) store.on = true;
            if (store.notifs === void 0) store.notifs = true;
            try {
                install();
            } catch (e) {
                vendetta.logger.error("Account Switcher couldn't start", e);
            }
            try {
                unregister = bunny.api.commands.registerCommand({
                    name: "accounts",
                    description: "Lists the accounts on this phone (only you see it)",
                    options: [],
                    execute: (_args, ctx)=>{
                        try {
                            var _ctx_channel, _find_getChannelId, _find;
                            var _ctx_channel_id;
                            var channelId = (_ctx_channel_id = ctx === null || ctx === void 0 ? void 0 : (_ctx_channel = ctx.channel) === null || _ctx_channel === void 0 ? void 0 : _ctx_channel.id) !== null && _ctx_channel_id !== void 0 ? _ctx_channel_id : (_find = find("SelectedChannelStore")) === null || _find === void 0 ? void 0 : (_find_getChannelId = _find.getChannelId) === null || _find_getChannelId === void 0 ? void 0 : _find_getChannelId.call(_find);
                            bunny.metro.common.messageUtil.sendBotMessage(channelId, accountsMessage());
                        } catch (e) {
                            vendetta.logger.warn("Account Switcher: couldn't show the list", e);
                        }
                    }
                });
            } catch (e) {
                vendetta.logger.error("Account Switcher couldn't add its /accounts command", e);
            }
        },
        onUnload () {
            try {
                unregister === null || unregister === void 0 ? void 0 : unregister();
            } catch (e) {}
            unregister = void 0;
            try {
                uninstall();
            } catch (e) {
                vendetta.logger.error("Account Switcher couldn't stop", e);
            }
            openers = void 0;
        },
        settings: ()=>{
            var View = Guard;
            return /* @__PURE__ */ React.createElement(View, null, /* @__PURE__ */ React.createElement(Settings, null));
        }
    };
    return __toCommonJS(index_exports);
})();

return accountSwitcher;})()